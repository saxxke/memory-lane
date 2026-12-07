'use client'
import dynamic from 'next/dynamic'
import {useEffect,useState} from 'react'
import {Moon,Sun,Plus,Play,ArrowLeft,ArrowRight,X,MapPin,Camera} from 'lucide-react'
import {archive} from '../data'
import type {Entry} from '../types'
import {sample} from '../lib/colorExtractor'
import Print from '../components/Print'
import Rain from '../components/Rain'
import Drawer from '../components/Drawer'
const Route=dynamic(()=>import('../components/Route'),{ssr:false})
const num=(n:number)=>String(n).padStart(2,'0')
const date=(e:Entry)=>new Date(e.date+'T12:00').toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})
export default function Page(){
const [items,update]=useState(archive),[index,focus]=useState(0),[dark,theme]=useState(false),[slide,show]=useState(-1),[drawer,add]=useState(false)
const current=items[index]||items[0],go=(i:number)=>document.getElementById('stop'+i)?.scrollIntoView({behavior:'smooth',block:'center'})
useEffect(()=>{try{const saved=localStorage.getItem('lane');if(saved)update(JSON.parse(saved))}catch{}},[])
useEffect(()=>{const img=new Image();img.onload=()=>document.body.style.setProperty('--wash',sample(img));img.src=current.photo;return()=>{img.onload=null}},[current])
useEffect(()=>{function scroll(){let i=0;document.querySelectorAll('article').forEach((a,j)=>{if(a.getBoundingClientRect().top<innerHeight*.52)i=j});focus(i);document.body.style.setProperty('--progress',Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))*100+'%')}scroll();window.addEventListener('scroll',scroll);return()=>window.removeEventListener('scroll',scroll)},[items])
function step(d:number){show((slide+d+items.length)%items.length)}
useEffect(()=>{if(slide<0)return;function key(e:KeyboardEvent){if(e.key==='Escape')show(-1);if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)}window.addEventListener('keydown',key);const timer=setTimeout(()=>step(1),8500);return()=>{clearTimeout(timer);window.removeEventListener('keydown',key)}},[slide,items])
function save(e:Entry){const next=[...items,e].sort((a,b)=>a.date.localeCompare(b.date));try{localStorage.setItem('lane',JSON.stringify(next))}catch{return alert('Browser storage is full. Try a smaller photo.')};update(next);add(false);setTimeout(()=>go(next.indexOf(e)),100)}
return <main className={dark?'darkroom':''}><header><nav><strong>Memory Lane</strong><small>Vol. 01 — Monsoon Archive</small><div className="avatars">{Array.from(new Set(items.map(e=>e.author))).slice(0,4).map(a=><span key={a} title={a}>{a.split(' ').map(w=>w[0]).join('').slice(0,2)}</span>)}</div><button aria-label="Toggle darkroom" onClick={()=>theme(!dark)}>{dark?<Sun/>:<Moon/>}<b>{dark?'Daylight':'Darkroom'}</b></button><button aria-label="Slideshow" onClick={()=>show(index)}><Play/><b>Slideshow</b></button><button className="solid" onClick={()=>add(true)}><Plus/>Add Entry</button></nav></header>
<section className="hero"><div><small className="kicker"><i/> Kerala, India &nbsp; / &nbsp; July 2025</small><h1>Monsoon Roads <em>&amp;<br/>Late Night Chai</em></h1><p>Seven days in the Western Ghats. We followed the rain from one tea stall to the next.</p><Rain/></div>
<dl>{[['Dates','12 – 18 Jul 2025'],['Stops',num(new Set(items.map(e=>e.place)).size)+' places'],['Distance','148 km'],['Contributors',num(new Set(items.map(e=>e.author)).size)+' travellers']].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></section>
<section className="spread"><div><div className="bar"><Camera/> Photo journal <span>{num(items.length)} entries</span></div>
<div className="feed">{items.map((e,i)=><article id={'stop'+i} key={e.date+e.title+i}><small className={i===index?'number selected':'number'}>{num(i+1)}</small><div className="line"><small>{e.place}, {i===0?'Kerala':'India'}</small><small>{date(e)}</small></div><Print e={e} open={()=>show(i)}/>{(i===0||i===2)&&<blockquote>{i===0?'“By the third bend, the windows had fogged up again.”':'“Two teas, one glass. We took turns warming our hands.”'}</blockquote>}</article>)}</div></div>
<aside><div className="bar"><MapPin/>Journey route <span>{num(index+1)} / {num(items.length)}</span></div><div className="map"><Route items={items} index={index} dark={dark} go={go}/><div className="credit">© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> © <a href="https://carto.com/attributions">CARTO</a></div></div><div className="line"><h2>{current.place}</h2><small>{current.point.map((v,i)=>Math.abs(v).toFixed(4)+'°'+(i?v<0?'W':'E':v<0?'S':'N')).join('  ')}</small></div></aside></section>
<footer><button onClick={()=>{if(confirm('Remove all added entries from this browser?')){localStorage.removeItem('lane');focus(0);update(archive)}}}>Reset Archive</button></footer>
{drawer&&<Drawer close={()=>add(false)} save={save}/>}
{slide>=0&&<div className="theater" role="dialog" aria-label="Slideshow"><img key={slide} className="moving" src={items[slide].photo} alt={items[slide].title}/><button aria-label="Close" onClick={()=>show(-1)}><X/></button><div><button aria-label="Previous" onClick={()=>step(-1)}><ArrowLeft/></button><h2>{items[slide].title}</h2><button aria-label="Next" onClick={()=>step(1)}><ArrowRight/></button></div></div>}</main>}
