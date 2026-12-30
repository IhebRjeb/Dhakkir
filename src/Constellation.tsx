import { useEffect, useRef, type RefObject } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { Euler, Group, MathUtils, SRGBColorSpace, TextureLoader, Vector3 } from 'three'
import { chapters, perspectives, records } from './catalog'
import { branches, hubs, stars } from './sky'

type Props = {
  selected: number | null
  hovered: number | null
  chapterStart: number | null
  zoom: number
  rotation: number
  tilt: number
  select: (position:number) => void
  hover: (position:number|null) => void
  reduced: boolean
  lang: 'fr' | 'ar'
}

function Field({selected, hovered, chapterStart, zoom, rotation, tilt, reduced, select, hover, chart}: Props & {
  chart: RefObject<HTMLDivElement|null>
}) {
  const textures = useLoader(TextureLoader, records.map(r=>r.poster))
  const frames = useRef<Group>(null)
  const first = useRef(true)
  const invalidate = useThree(state=>state.invalidate)
  useEffect(()=>invalidate(),[invalidate,selected,hovered,zoom,rotation,tilt,reduced])
  const focus = selected === null ? null : stars[selected]
  const siblings = focus && perspectives.includes(focus.record)
    ? perspectives.filter(p=>p!==focus.record) : []

  useFrame(({camera,size},dt)=>{
    const overlay = chart.current
    const group = frames.current
    if(!overlay || !group) return
    const {width,height} = size
    const portrait = width < height
    const aspect = width / height
    const unit = Math.min(aspect/(portrait?70:106), 1/(portrait?108:72))
    const ease = first.current || reduced ? 1 : 1-Math.exp(-8*Math.min(dt,.06))
    first.current = false
    const orbit = new Euler(tilt,rotation,0,'YXZ')
    // At z=0 one world unit spans the viewport height. Turn the plate on
    // portrait screens, never the individual images or the reading direction.
    function location({x,y,z}:typeof hubs[number] | typeof stars[number]) {
      const v = portrait ? new Vector3(33-y,50-x,z*13) : new Vector3(x-50,33-y,z*13)
      // Preserve the plate's negative space in the initial perspective.
      v.multiplyScalar(unit)
      const compensation = 1-v.z/2
      v.x *= compensation
      v.y *= compensation
      return v.applyEuler(orbit).multiplyScalar(focus ? 1 : zoom)
    }
    let moving = false
    const points = new Map<number,Vector3>()
    const focusWidth = Math.min(.69,aspect*.62)*zoom
    stars.forEach((star,i)=>{
      const frame = group.children[i]!
      const target = location(star)
      const sibling = siblings.indexOf(star.record)
      let w = unit * (6.1 + star.z*1.85) * zoom
      if(focus) {
        if(star===focus) {
          target.set(0,0,0)
          w = focusWidth
        } else if(sibling!==-1) {
          const side = sibling===0 ? -1 : 1
          target.set(side*Math.min(aspect*.34,focusWidth*.86),portrait ? -.24 : side*.07,0)
          w = Math.min(aspect*.24,.28)
        } else {
          target.z -= .65
          w = unit*6
        }
      } else if(hovered===i) {
        w *= 1.35
        target.z += .05
      }
      frame.position.lerp(target,ease)
      frame.scale.setScalar(MathUtils.lerp(frame.scale.x,w,ease))
      if(frame.position.distanceTo(target)>.0001 || Math.abs(frame.scale.x-w)>.0001) moving=true
      const screen = frame.position.clone().project(camera)
      screen.set((screen.x+1)*width/2,(1-screen.y)*height/2,screen.z)
      points.set(star.record.id,screen)
    })
    if(!focus) {
      const placed: Vector3[] = []
      const headers = overlay.querySelectorAll<HTMLElement>('.hub')
      const centers = hubs.map((hub,i)=>{
        const v = location(hub).project(camera)
        v.set((v.x+1)*width/2,(1-v.y)*height/2,v.z)
        const label = headers[i]!
        label.hidden = v.x<54 || v.x>width-54 || v.y<38 || v.y>height-10 ||
          placed.some(p=>Math.abs(p.x-v.x)<(portrait?84:135) && Math.abs(p.y-v.y)<52)
        if(!label.hidden) placed.push(v)
        label.style.transform=`translate(${v.x}px,${v.y}px)`
        return v
      })
      const paths = overlay.querySelectorAll<SVGPathElement>('path')
      const pins = overlay.querySelectorAll<SVGCircleElement>('circle')
      branches.forEach(({star,parent},i)=>{
        const a = points.get(star.record.id)!
        const b = 'record' in parent ? points.get(parent.record.id)! : centers[hubs.indexOf(parent)]!
        paths[i]!.setAttribute('d',`M${a.x} ${a.y} L${b.x} ${b.y}`)
        const frame = group.children[i]!
        const half = frame.scale.x*height/(2-frame.position.z)
        const pin = pins[i]!
        pin.setAttribute('cx',String(a.x-half))
        pin.setAttribute('cy',String(a.y-half*.625))
      })
    }
    if(moving && !reduced) invalidate()
  })

  return <group ref={frames}>
    {textures.map((map,i)=>{
      const star = stars[i]!
      const highlighted = i===selected || i===hovered
      const related = siblings.includes(star.record)
      const faded = focus ? !related && focus!==star : chapterStart!==null && star.record.chapter.start!==chapterStart
      map.colorSpace=SRGBColorSpace
      return <group key={star.record.id}>
        <mesh onPointerOver={e=>{e.stopPropagation();hover(i)}} onPointerOut={()=>hover(null)}
          onClick={e=>{e.stopPropagation();if(e.delta<5)select(i)}}>
          <planeGeometry args={[1,.625]}/>
          <meshBasicMaterial map={map} toneMapped={false}
            transparent={Boolean(faded)} opacity={faded ? .14 : 1}
            color={highlighted||related?'white':star.z<0?'#e5dac5':'#fff9ee'}/>
        </mesh>
        <mesh position={[0,0,-.003]}>
          <planeGeometry args={[1.035,.66]}/>
          <meshBasicMaterial color={highlighted?'#c82d19':related?'#ba6612':faded?'#f5efdf':'#201e19'}/>
        </mesh>
      </group>
    })}
  </group>
}

export default function Constellation(props: Props) {
  const chart = useRef<HTMLDivElement>(null)
  return <>
    <div ref={chart} className="chart" hidden={props.selected!==null} aria-hidden="true">
      <svg width="100%" height="100%">
        {branches.map(({star,parent})=>{
          const linked = 'record' in parent && perspectives.includes(star.record) && perspectives.includes(parent.record)
          const dim = props.chapterStart!==null && props.chapterStart!==star.record.chapter.start
          return <g key={star.record.id} opacity={dim ? .15 : 1} data-chapter={chapters.indexOf(star.record.chapter)+1} className={linked?'relation':''}>
            <path/>
            <circle r={star.z+4}/>
          </g>
        })}
      </svg>
      {hubs.map(({chapter})=><div key={chapter.start} className="hub">
        <span><bdi>{chapter.date}</bdi><small dir="auto">{chapter[props.lang]} · {chapter.count}</small></span>
      </div>)}
    </div>
    <Canvas frameloop="demand" dpr={[1,1.75]} camera={{fov:2*Math.atan(.25)*180/Math.PI,position:[0,0,2],near:.01,far:12}}
      gl={{antialias:true,alpha:true}} fallback={<span>WebGL indisponible · Index / الفهرس</span>}>
      <Field {...props} chart={chart}/>
    </Canvas>
  </>
}
