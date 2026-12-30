import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { BufferGeometry, Color, DoubleSide, Group, Line, LineBasicMaterial, LineSegments, MathUtils, SRGBColorSpace, TextureLoader, Vector3 } from 'three'
import chapters from './chapters.json'

export const records = chapters.flatMap(chapter =>
  Array.from({ length: chapter.count }, (_, j) => {
    const id = chapter.start + j
    return { id, chapter, poster: `/demo/${id}.jpg`, video: `/demo/${id}.mp4` }
  })
)
const tau = 2 * Math.PI
const boundaries = chapters.map(c => c.start - .5)
const jump = boundaries[1]!
const bend = boundaries[2]!
// Expose the thread at the time jump, then gather it into a closer fold in Tunis.
const angle = (i: number) => (i - 3 + 1.5 * MathUtils.smoothstep(i,jump-.5,jump+.5)) * tau / 16
function point(i: number, offset = 0) {
  const a = angle(i)
  const fold = Math.exp(-Math.pow((i-bend)/2.7, 2))
  const r = 4.8 + .35 * Math.sin(a * .6) + offset - .8 * fold
  const x = r * Math.sin(a)
  return new Vector3(x, 2.84 - i * .14 - .68 * Math.cos(a) + x * .13 + offset + .56 * fold, r * .62 * Math.cos(a))
}

function makeThread() {
  const group = new Group()
  const add = (points: Vector3[], color: string, opacity: number, segments = false) => {
    const geometry = new BufferGeometry().setFromPoints(points)
    const material = new LineBasicMaterial({color, transparent:true, opacity, depthWrite:false})
    group.add(segments ? new LineSegments(geometry, material) : new Line(geometry, material))
  }
  for (let k = -3; k <= 3; k++) {
    add(Array.from({length: 1301}, (_, j) => {
      const i = j / 28 - 2.5
      return point(i, k * (.115 + .048 * Math.sin(i * 1.2 + k)))
    }), k === 0 ? '#ff5033' : k % 2 ? '#e34e32' : '#ce9873', k === 0 ? 1 : .48)
  }
  const ticks = []
  for(let j = -20; j <= 430; j++) {
    const h = j % 10 === 0 ? .66 : .43
    ticks.push(point(j / 10, -h), point(j / 10, h))
  }
  add(ticks, '#f29871', .32, true)
  return group
}

type Props = {
  selected: number | null
  zoom: number
  rotation: number
  tilt: number
  select: (id: number) => void
  hover: (id: number | null) => void
  reduced: boolean
  lang: 'fr' | 'ar'
}

const anchors = [point(2), point(jump), point(bend)]

function Sculpture({selected, zoom, rotation, tilt, select, hover, reduced, lang, labels}: Props & {
  labels: RefObject<HTMLDivElement|null>
}) {
  const textures = useLoader(TextureLoader, records.map(r => r.poster))
  const thread = useMemo(makeThread, [])
  const root = useRef<Group>(null)
  const first = useRef(true)
  const requestFrame = useThree(state => state.invalidate)
  useEffect(() => requestFrame(), [requestFrame, selected, rotation, tilt, zoom, reduced, lang])
  const approach = useRef(0)
  const active = selected === null ? null : point(selected)
  const target = new Vector3()
  const white = new Color('white')
  const dim = new Color('#686462')
  useFrame(({camera, size, invalidate}, dt) => {
    const group = root.current!
    const ease = first.current || reduced ? 1 : 1 - Math.exp(-7 * Math.min(dt,.05))
    first.current = false
    const aspect = size.width / size.height
    const along = selected !== null && active
    approach.current = MathUtils.lerp(approach.current, along ? 1 : 0, ease)
    const lift = MathUtils.smoothstep(approach.current,.76,1)
    const yaw = along ? -angle(selected) + .28 + .42*(1-lift) : rotation
    const turn = Math.atan2(Math.sin(yaw - group.rotation.y), Math.cos(yaw - group.rotation.y))
    group.rotation.y += turn * ease
    group.rotation.x = MathUtils.lerp(group.rotation.x, along ? 0 : tilt, ease)
    if (along) {
      target.copy(active).applyEuler(group.rotation).negate()
      target.z -= 1.6 * lift
    } else target.set(0,0,0)
    group.position.lerp(target, ease)
    const distance = along ? Math.max(5.4, 3.9 / aspect) + 2*(1-lift) : Math.max(15, 18 / aspect)
    camera.position.z = MathUtils.lerp(camera.position.z, distance / zoom, ease)
    let moving = Math.abs(turn) > .001 || Math.abs(group.rotation.x - (along ? 0 : tilt)) > .001 ||
      group.position.distanceTo(target) > .001 || Math.abs(camera.position.z-distance/zoom) > .001
    group.children.slice(1).forEach((frame,i) => {
      const focused = i === selected
      const y = angle(i)
      // Pull the selected still clear of the wire and adjacent frames.
      const destination = point(i)
      if(selected !== null && active && Math.abs(i-selected)<=2) {
        // Fan the adjacent viewpoints out along the camera's horizontal axis.
        const offset = i-selected
        const direction = angle(selected)-.28
        const dx = offset * 1.92
        const dz = focused ? 1.6 : .55 - Math.abs(offset)*.22
        const panel = new Vector3(
          dx*Math.cos(direction)+dz*Math.sin(direction),
          -.22*offset,
          dz*Math.cos(direction)-dx*Math.sin(direction)
        )
        destination.lerp(panel.add(active), lift)
      }
      frame.position.lerp(destination,ease)
      if(frame.position.distanceTo(destination) > .001) moving = true
      frame.rotation.y = MathUtils.lerp(frame.rotation.y, focused ? y - .28 : y + .22 * Math.sin(i*3), ease)
      frame.rotation.z = MathUtils.lerp(frame.rotation.z, focused ? 0 : .13 + .09 * Math.sin(i*5), ease)
      frame.scale.setScalar(MathUtils.lerp(frame.scale.x, focused ? 1 + .45*lift : 1, ease))
    })
    if (!along && labels.current) {
      camera.updateMatrixWorld()
      const {width,height} = size
      const placed: {x:number,y:number}[] = []
      const markers = labels.current.children
      anchors.map((p,i) => ({
        marker: markers[i] as HTMLElement,
        pos: p.clone().applyEuler(group.rotation).add(group.position).project(camera)
      })).sort((a,b)=>a.pos.z-b.pos.z).forEach(({marker,pos})=>{
        const x = (1+pos.x)*width/2
        const y = (1-pos.y)*height/2
        const nearest = placed.length===0
        const margin = nearest ? 72 : 48
        const compact = width < 600
        const gap = compact ? 52 : 90
        const center = [y-gap/2,y+gap/2].find(c=>
          c >= gap/2 && c <= height-gap/2 &&
          placed.every(p=>Math.abs(x-p.x)>=125 || Math.abs(c-p.y)>=gap)
        )
        const blocked = x < margin || x > width-margin || center === undefined
        marker.hidden = blocked
        if(blocked) return
        marker.classList.toggle('nearest',nearest)
        marker.classList.toggle('lower',center>y)
        marker.style.transform = `translate(${x}px,${y}px)`
        placed.push({x,y:center})
      })
    }
    if(moving && !reduced) invalidate()
  })
  return <group ref={root}>
    <primitive object={thread}/>
    {textures.map((texture, i) => {
      texture.colorSpace = SRGBColorSpace
      texture.anisotropy = 4
      return <group key={i} rotation={[0,angle(i),.13]}>
        <mesh onPointerOver={e => {e.stopPropagation(); hover(i)}}
          onPointerOut={() => hover(null)}
          onClick={e => {e.stopPropagation(); if(e.delta < 5) select(i)}}>
          <planeGeometry args={[1.26,.7875]}/>
          <meshBasicMaterial map={texture} side={DoubleSide} toneMapped={false}
            color={selected !== null && Math.abs(i-selected)>2 ? dim : white}/>
        </mesh>
        <mesh position={[0,0,-.009]}>
          <planeGeometry args={[1.31,.844]}/>
          <meshBasicMaterial color={selected === i ? '#ff5939' : '#322d29'}/>
        </mesh>
      </group>
    })}
  </group>
}

export default function Thread(props: Props) {
  const labels = useRef<HTMLDivElement>(null)
  return <><Canvas frameloop="demand" dpr={[1,1.75]} camera={{fov:36,position:[0,0,15],far:120}}
    gl={{antialias:true,alpha:true}} fallback={<span>WebGL indisponible · Index / الفهرس</span>}>
    <Sculpture {...props} labels={labels}/>
  </Canvas>
  <div className="markers" ref={labels} hidden={props.selected!==null} aria-hidden="true">
    {chapters.map(c=><div key={c.start} className="marker">
      <div>{c.date}<small dir="auto">{c[props.lang]} · {c.count}</small></div>
    </div>)}
  </div></>
}
