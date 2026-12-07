import {useRef,useState,useEffect} from 'react'
import {Play,Pause} from 'lucide-react'
export default function Rain(){
const ctx=useRef<AudioContext|null>(null),[on,toggle]=useState(false)
useEffect(()=>()=>{ctx.current?.close()},[])
function play(){if(!ctx.current){const c=ctx.current=new AudioContext(),b=c.createBuffer(1,c.sampleRate*8,c.sampleRate),a=b.getChannelData(0)
for(let i=0;i<a.length;i++)a[i]=(Math.random()-.5)*.25
const s=c.createBufferSource(),f=c.createBiquadFilter();f.frequency.value=1100;s.buffer=b;s.loop=true;s.connect(f).connect(c.destination);s.start()}
if(on)ctx.current.suspend();else ctx.current.resume();toggle(!on)}
return <button className={'audio '+(on?'playing':'')} onClick={play}><span>{on?<Pause/>:<Play/>}</span><div>{Array.from({length:48},(_,i)=><i key={i} style={{height:4+Math.abs(Math.sin(i*1.8)*Math.cos(i*.24))*20}}/>)}</div>Rain in Munnar</button>}
