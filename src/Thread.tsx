import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { BufferGeometry, Color, DoubleSide, Group, Line, LineBasicMaterial, LineSegments, MathUtils, SRGBColorSpace, TextureLoader, Vector3 } from 'three'
import chapters from './chapters.json'

export const records = chapters.flatMap(chapter =>
  Array.from({ length: chapter.count }, (_, j) => {
    const id = chapter.start + j
    return { id, chapter, poster: `/demo/${id}.jpg`, video: `/demo/${id}.mp4` }
  })
)
const tau = 2 * Math.PI
const angle = (i: number) => (i - 3) * tau / 16
function point(i: number, offset = 0) {
  const a = angle(i)
  const r = 4.8 + .35 * Math.sin(a * .6) + offset
  const x = r * Math.sin(a)
  return new Vector3(x, 2.84 - i * .14 - .68 * Math.cos(a) + x * .13 + offset, r * .62 * Math.cos(a))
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
}

function Sculpture({selected, zoom, rotation, tilt, select, hover, reduced}: Props) {
  const textures = useLoader(TextureLoader, records.map(r => r.poster))
  const thread = useMemo(makeThread, [])
  const root = useRef<Group>(null)
  const first = useRef(true)
  const requestFrame = useThree(state => state.invalidate)
  useEffect(() => requestFrame(), [requestFrame, selected, rotation, tilt, zoom, reduced])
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
    const yaw = along ? -angle(selected) + .24 : rotation
    const turn = Math.atan2(Math.sin(yaw - group.rotation.y), Math.cos(yaw - group.rotation.y))
    group.rotation.y += turn * ease
    group.rotation.x = MathUtils.lerp(group.rotation.x, along ? 0 : tilt, ease)
    if (along) {
      target.copy(active).applyEuler(group.rotation).negate()
      target.z -= 1.6
    } else target.set(0,0,0)
    group.position.lerp(target, ease)
    const distance = along ? Math.max(5, 3.35 / aspect) : Math.max(15, 18 / aspect)
    camera.position.z = MathUtils.lerp(camera.position.z, distance / zoom, ease)
    let moving = Math.abs(turn) > .001 || Math.abs(group.rotation.x - (along ? 0 : tilt)) > .001 ||
      group.position.distanceTo(target) > .001 || Math.abs(camera.position.z-distance/zoom) > .001
    group.children.slice(1).forEach((frame,i) => {
      const focused = i === selected
      const y = angle(i)
      // Pull the selected still clear of the wire and adjacent frames.
      const destination = point(i)
      if(focused) destination.add(new Vector3(1.6*Math.sin(y-.24),0,1.6*Math.cos(y-.24)))
      frame.position.lerp(destination,ease)
      if(frame.position.distanceTo(destination) > .001) moving = true
      frame.rotation.y = MathUtils.lerp(frame.rotation.y, focused ? y - .24 : y + .22 * Math.sin(i*3), ease)
      frame.rotation.z = MathUtils.lerp(frame.rotation.z, focused ? 0 : .13 + .09 * Math.sin(i*5), ease)
      frame.scale.setScalar(MathUtils.lerp(frame.scale.x, focused ? 1.45 : 1, ease))
    })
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
            color={active && i !== selected ? dim : white}/>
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
  return <Canvas frameloop="demand" dpr={[1,1.75]} camera={{fov:36,position:[0,0,15],far:120}}
    gl={{antialias:true,alpha:true}} fallback={<span>WebGL indisponible · Index / الفهرس</span>}>
    <Sculpture {...props}/>
  </Canvas>
}
