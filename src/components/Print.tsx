import {motion,useMotionValue,useSpring} from 'framer-motion'
import {useState} from 'react'
import {RotateCw,Play,Maximize2} from 'lucide-react'
import type {Entry} from '../types'
export default function Print({e,open}:{e:Entry,open:()=>void}){
const [back,flip]=useState(false),[live,set]=useState(''),[preset,choose]=useState('Slow Dolly In')
const x=useMotionValue(0),y=useMotionValue(0),rotateX=useSpring(x),rotateY=useSpring(y)
async function animate(){
set('wait')
try{
if(e.photo.startsWith('/')){
const res=await fetch('/api/higgsfield/animate',{method:'POST',body:JSON.stringify({imageUrl:location.origin+e.photo,cameraPreset:preset})})
const {requestId}=await res.json()
if(requestId)for(let i=0;i<60;i++){
await new Promise(r=>setTimeout(r,3000))
const job=await (await fetch('/api/higgsfield/status/'+encodeURIComponent(requestId))).json()
if(job.videoUrl){set(job.videoUrl);flip(false);return}
if(!job.status||job.status==='failed')break
}
}
}catch{}
await new Promise(r=>setTimeout(r,2000));set('local');flip(false)
}
return <motion.div className="print" style={{rotateX,rotateY,transformPerspective:1200}} onMouseMove={ev=>{const r=ev.currentTarget.getBoundingClientRect();x.set(3*(.5-(ev.clientY-r.top)/r.height));y.set(3*((ev.clientX-r.left)/r.width-.5))}} onMouseLeave={()=>{x.set(0);y.set(0)}}>
<div className={'turn '+(back?'turned':'')} onDoubleClick={()=>flip(!back)}>
<div className="front" inert={back}><div className="photo">
{live.startsWith('https')?<video src={live} muted autoPlay loop playsInline/>:<img className={live==='local'?'moving':''} src={e.photo} alt={e.title}/>}
<button className="expand" aria-label="View photograph" onClick={open}><Maximize2/></button>
{live&&live!=='wait'&&<button className="tag" onClick={()=>set('')}>MOTION • ON</button>}</div></div>
<div className="back" inert={!back}><small>{e.date} / {e.weather}</small><h3>{e.note}</h3><small>{e.point.join(', ')}</small><div className="flex gap-3 flex-wrap"><select value={preset} onChange={a=>choose(a.target.value)}>{['Slow Dolly In','Subtle Breeze','Steady Pan'].map(p=><option key={p}>{p}</option>)}</select><button disabled={live==='wait'} onClick={animate}><Play/>{live==='wait'?'Developing motion frame…':'Animate Frame'}</button></div></div></div>
<div className="caption"><div><small>{e.place} · {e.author}</small><h2>{e.title}</h2></div><button onClick={()=>flip(!back)}><RotateCw/>{back?'View print':'Flip to Note'}</button></div></motion.div>}
