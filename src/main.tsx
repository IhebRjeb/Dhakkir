import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowLeft, ArrowRight, ArrowUpRight, CircleHelp, Grab, Link2, List, Minus, Mouse, MoveHorizontal, Network, Play, Plus, Scan, X } from 'lucide-react'
import Constellation from './Constellation'
import {chapters,records,perspectives} from './catalog'
import '@fontsource/lalezar/arabic-400.css'
import '@fontsource/barlow-condensed/latin-800.css'
import '@fontsource/ibm-plex-sans/latin-400.css'
import '@fontsource/ibm-plex-sans/latin-600.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css'
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css'
import './style.css'

const num = (n:number) => String(n).padStart(2,'0')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
function App() {
  const [ar,setAr] = useState(false)
  const text = (fr:string, arabic:string) => ar ? arabic : fr
  const lang = ar ? 'ar' : 'fr'
  const [index,setIndex] = useState(false)
  const [selected,setSelected] = useState<number|null>(null)
  const [hovered,hover] = useState<number|null>(null)
  const [chapterStart,highlightChapter] = useState<number|null>(null)
  const [mode,setMode] = useState<'help'|'video'|null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const times = useRef(new Map<number,{time:number,paused:boolean}>())
  const player = useRef<HTMLVideoElement>(null)
  const [rotation,rotate] = useState(0)
  const [tilt,setTilt] = useState(0)
  const [overviewZoom,setOverviewZoom] = useState(1)
  const [detailZoom,setDetailZoom] = useState(1)
  const origin = useRef<HTMLButtonElement|null>(null)
  const fromIndex = useRef(false)
  const catalog = useRef<HTMLElement>(null)
  const indexButton = useRef<HTMLButtonElement>(null)
  const play = useRef<HTMLButtonElement>(null)
  const scene = useRef<HTMLElement>(null)
  const restore = useRef<HTMLElement|null>(null)
  const [reduced,setReduced] = useState(motion.matches)
  const drag = useRef<{x:number,y:number,rotation:number,tilt:number}|null>(null)
  const record = selected === null ? null : records[selected]
  const inspecting = selected !== null && !index
  const preview = hovered === null ? null : records[hovered]
  const linked = record && perspectives.includes(record)
  const comparisonLabel = text('Trois regards sur une même scène fictive','ثلاث زوايا لمشهد تخيّلي واحد')
  function rememberPlayback() {
    const video = player.current
    if(record && video && video.readyState >= 1) {
      times.current.set(record.id, {
        time:video.ended ? 0 : video.currentTime,
        paused:video.paused && !video.ended
      })
    }
  }
  function select(i:number, button?:HTMLButtonElement) {
    highlightChapter(null)
    if(index || selected===null) {
      origin.current = button ?? null
      fromIndex.current = index
    }
    setIndex(false)
    setSelected(i)
    hover(null)
    setDetailZoom(1)
  }
  function back() {
    if(index) {
      setIndex(false)
      restore.current = indexButton.current
    } else if(selected!==null) {
      setSelected(null)
      setIndex(fromIndex.current)
      restore.current = origin.current ?? scene.current
      hover(null)
    }
  }
  useLayoutEffect(()=>{
    const target = restore.current
    if(target) target.focus({preventScroll:true})
    else if(inspecting) play.current?.focus({preventScroll:true})
    restore.current = null
  },[index,inspecting])
  function reset() {
    highlightChapter(null)
    setIndex(false)
    setSelected(null)
    hover(null)
    setOverviewZoom(1)
    if(catalog.current) catalog.current.scrollTop = 0
    rotate(0)
    setTilt(0)
  }
  function step(delta:number) {
    if(selected !== null && records[selected+delta]) select(selected+delta)
  }
  function scale(delta:number) {
    const setZoom = record ? setDetailZoom : setOverviewZoom
    setZoom(z => Math.max(.7,Math.min(record ? 1.45 : 2,z+delta)))
  }
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = ar ? 'rtl' : 'ltr'
  },[ar,lang])
  useEffect(() => {
    const update = () => setReduced(motion.matches)
    motion.addEventListener('change',update)
    return () => motion.removeEventListener('change',update)
  },[])
  useEffect(() => {
    if(mode) dialog.current?.showModal()
  },[mode])
  useEffect(() => {
    function keyboard(e:KeyboardEvent) {
      if(mode) return
      if(e.key === 'Escape') back()
      if(index) return
      if(e.key === 'ArrowLeft') step(-1)
      if(e.key === 'ArrowRight') step(1)
    }
    window.addEventListener('keydown',keyboard)
    return () => window.removeEventListener('keydown',keyboard)
  })
  const overview = text('Vue d’ensemble','نظرة عامة')
  const help = text('Guide de navigation','دليل التصفح')
  const demo = text('Images de synthèse · Démonstration','صور اصطناعية · عرض تجريبي')
  const hints = <>
    <span><Grab/> {text('Glisser pour tourner','اسحب للتدوير')}</span>
    <span><Mouse/> {text('Défiler pour zoomer','مرّر للتقريب')}</span>
    <span><MoveHorizontal/> {text('Flèches pour parcourir','الأسهم للتنقل')}</span>
  </>
  return <main>
    <header>
      <button className="brand" onClick={reset} aria-label={overview} dir="ltr">
        <img src="/favicon.svg" alt=""/>
        <span>Dhakkir</span><b lang="ar">ذكِّر</b>
      </button>
      <nav>
        <button className={!index?'active':''} onClick={()=>{setIndex(false);setSelected(null);hover(null)}}><Network/>{text('Constellation','الكوكبة')}</button>
        <button ref={indexButton} className={index?'active':''} onClick={()=>{setIndex(!index);hover(null)}}><List/>{text('Index','الفهرس')}</button>
      </nav>
      <div className="tools">
        <button onClick={()=>setAr(!ar)}>{ar?'FR':'العربية'}</button>
        <button aria-label={help} onClick={()=>setMode('help')}><CircleHelp/></button>
      </div>
    </header>
    <section className={`scene ${record?'inspecting':''}`} hidden={index} dir="ltr" ref={scene} tabIndex={-1} aria-label={overview}
      style={{cursor:preview?'pointer':'grab'}}
      onWheel={e=>scale(-Math.sign(e.deltaY)*.08)}
      onPointerDown={e=>{if(e.button===0) drag.current={x:e.clientX,y:e.clientY,rotation,tilt}}}
      onPointerMove={e=>{
        const d=drag.current
        if(!d || !e.buttons || record) return
        rotate(d.rotation+(e.clientX-d.x)*.008)
        setTilt(Math.max(-.65,Math.min(.65,d.tilt+(e.clientY-d.y)*.004)))
      }}
      onPointerUp={e=>{
        const d=drag.current
        if(record && d && Math.abs(e.clientX-d.x)>45) step(e.clientX<d.x?1:-1)
        drag.current=null
      }} onPointerLeave={()=>{drag.current=null;hover(null)}}>
      <Constellation {...{selected,hovered,chapterStart,rotation,tilt,select,hover,reduced}} lang={lang} zoom={record ? detailZoom : overviewZoom}/>
    </section>
    <section className="catalog" hidden={!index} ref={catalog}>
      <h1>{text('Index des fragments','فهرس المقاطع')} <small>{records.length}</small></h1>
      {records.map(item=><button key={item.id} onClick={e=>select(item.position,e.currentTarget)}>
        <small>{num(item.id)}</small><img src={item.poster} alt=""/><bdi>{item.chapter.date}</bdi>
        <span>{item.chapter[lang]}</span><span>{item.label[lang]}
          {perspectives.includes(item) && <Link2 className="linked" aria-label={comparisonLabel}/>}
        </span><ArrowUpRight/>
      </button>)}
    </section>
      <aside hidden={index || !!record}>
        <small className="eyebrow">{text('Archive audiovisuelle','أرشيف سمعي بصري')}</small>
        <h1><span lang="ar" dir="rtl">تونس</span><span lang="fr">Tunisie</span><bdi>2008—2011</bdi></h1>
        <p><bdi>{ar?'٤٢':'42'}</bdi> {text('fragments · 3 chapitres','مقطعًا · ٣ فصول')}</p>
        <div className="chapters">
          {chapters.map((c,i)=><button key={c.start} onClick={e=>select(c.start,e.currentTarget)}
            onMouseEnter={()=>highlightChapter(c.start)} onMouseLeave={()=>highlightChapter(null)}
            onFocus={e=>{if(e.currentTarget.matches(':focus-visible'))highlightChapter(c.start)}} onBlur={()=>highlightChapter(null)}>
            <small>{num(i+1)}</small>
            <span>{c[lang]}<bdi>{c.date}</bdi></span>
            <small className="count">{num(c.count)}</small><ArrowUpRight/>
          </button>)}
        </div>
        <div className="legend">
          <small>{text('Même chapitre','الفصل نفسه')}</small>
          <small>{text('Scène fictive liée','مشهد تخيّلي مشترك')}</small>
        </div>
      </aside>
    {!index && <>
      {record && <section className="focus">
        <button className="back" onClick={back}><ArrowLeft/>{fromIndex.current ? text('Index','الفهرس') : overview}</button>
        <div aria-live="polite"><small className="eyebrow">{record.chapter[lang]} · <bdi>{record.chapter.date}</bdi></small>
          <h1>{record.label[lang]}</h1>
          {linked && <span className="connection"><Link2/>{comparisonLabel}</span>}
        </div>
        <div className="transport" dir="ltr">
          <button aria-label={text('Précédent','السابق')} disabled={!record.position} onClick={()=>step(-1)}><ArrowLeft/></button>
          <button className="play" ref={play} onClick={()=>setMode('video')}><Play fill="currentColor"/>{text('Visionner','مشاهدة')} · {num(record.id)}/{records.length}</button>
          <button aria-label={text('Suivant','التالي')} disabled={record.position===records.length-1} onClick={()=>step(1)}><ArrowRight/></button>
        </div>
      </section>}
      <div className="zoom">
        <button aria-label={text('Agrandir','تقريب')} onClick={()=>scale(.15)}><Plus/></button>
        <button aria-label={text('Réduire','إبعاد')} onClick={()=>scale(-.15)}><Minus/></button>
        <button aria-label={text('Réinitialiser la vue','إعادة ضبط العرض')} onClick={reset}><Scan/></button>
      </div>
      {preview && !record && <output>{num(preview.id)} / {preview.chapter[lang]} · {preview.label[lang]}</output>}
    </>}
    <footer><div>{hints}</div><small>{demo}</small></footer>
    <dialog ref={dialog} aria-labelledby="dialog-title" onClose={()=>{rememberPlayback();setMode(null)}}>
      <button className="close" aria-label={text('Fermer','إغلاق')} onClick={()=>dialog.current?.close()}><X/></button>
      {mode==='video' && record ? <>
        <h2 id="dialog-title" aria-live="polite">{record.chapter[lang]} · {record.label[lang]}</h2>
        <video key={record.id} ref={player} controls playsInline muted
          autoPlay={!times.current.get(record.id)?.paused}
          src={record.video} poster={record.poster}
          onLoadedMetadata={e=>{e.currentTarget.currentTime=times.current.get(record.id)?.time??0}}/>
        <p className="source"><bdi>DHK–{num(record.id)}</bdi> · <bdi>{record.chapter.date}</bdi> · {demo} · {text('Sans son','صامت')}</p>
        {linked && <section className="comparison" aria-label={comparisonLabel}>
          <h3><Link2/>{comparisonLabel}</h3>
          <div>
            {perspectives.map(item=><button key={item.id} aria-pressed={record===item}
              onClick={()=>{
                if(item===record) return
                rememberPlayback()
                select(item.position)
              }}>
              <img src={item.poster} alt=""/>
              <span><small>DHK–{num(item.id)}</small>{item.label[lang]}</span>
            </button>)}
          </div>
        </section>}
      </> : mode==='help' && <>
        <h2 id="dialog-title">{help}</h2>{hints}
        <p>{text('Choisissez un chapitre ou une image, puis sélectionnez Visionner. Échap revient à la vue précédente.','اختر فصلًا أو صورة ثم اختر مشاهدة. اضغط Esc للعودة.')}</p>
        <p>{text('Chaque image est un fragment. Les pointillés indiquent le chapitre. Les traits rouges relient les trois vues d’une scène fictive. Les distances ne mesurent ni le temps ni la géographie.','كل صورة مقطع. تجمع الخطوط المتقطعة مقاطع كل فصل. تربط الخطوط الحمراء ثلاث زوايا لمشهد تخيّلي. المسافات لا تمثّل الزمن أو الجغرافيا.')}</p>
        <p>{text('Ces 42 illustrations animées sont fictives. Leur nombre ne mesure pas l’ampleur des mobilisations.','هذه المقاطع الـ٤٢ رسوم متحركة تخيّلية. عددها لا يعكس حجم التحركات.')}</p>
      </>}
    </dialog>
  </main>
}
createRoot(document.getElementById('root')!).render(<App/>)
