import {archive} from '../data'
import {useState} from 'react'
import type {Entry} from '../types'
export default function Drawer({close,save}:{close:()=>void,save:(e:Entry)=>void}){
const [p,set]=useState(0),[photo,load]=useState('')
return <dialog ref={d=>{if(d&&!d.open)d.showModal()}} onCancel={close}><form onSubmit={ev=>{ev.preventDefault();const data=new FormData(ev.currentTarget),get=(s:string)=>String(data.get(s)||'').trim();save({title:get('title'),note:get('note'),author:get('author'),date:get('date'),weather:get('weather')||'Weather unrecorded',photo,place:archive[p]?.place||get('place'),point:archive[p]?.point||[+get('lat'),+get('lng')]})}}>
<button type="button" className="float-right" onClick={close}>Close ×</button><h2>Add Entry</h2>
<label>Photograph<input required type="file" accept="image/*" onChange={ev=>{load('');const f=ev.target.files?.[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),k=Math.min(1,1600/Math.max(im.width,im.height));c.width=im.width*k;c.height=im.height*k;c.getContext('2d')!.drawImage(im,0,0,c.width,c.height);load(c.toDataURL('image/jpeg',.8))};im.onerror=()=>alert('Choose a readable image.');im.src=String(r.result)};r.readAsDataURL(f)}}/></label>
<label>Title<input required name="title"/></label><label>Postcard note<textarea required name="note"/></label><label>Location<select onChange={e=>set(+e.target.value)}>{archive.map((e,i)=><option key={i} value={i}>{e.place}</option>)}<option value="-1">Custom</option></select></label>
{p<0&&<><input name="place" required placeholder="Place"/>{['lat','lng'].map((n,i)=><input key={n} name={n} required type="number" step="any" min={i?-180:-90} max={i?180:90} placeholder={i?'Longitude':'Latitude'}/>)}</>}
<label>Date<input required type="date" name="date"/></label><label>Author<input required name="author"/></label><label>Weather (optional)<input name="weather"/></label><button className="solid" disabled={!photo}>Save entry</button></form></dialog>}
