import {MapContainer,Marker,Polyline,TileLayer,useMap} from 'react-leaflet'
import L from 'leaflet'
import {useEffect} from 'react'
import type {Entry} from '../types'
function Focus({point}:{point:Entry['point']}){const map=useMap();useEffect(()=>{map.flyTo(point,map.getZoom(),{duration:1})},[point,map]);return null}
export default function Route({items,index,dark,go}:{items:Entry[],index:number,dark:boolean,go:(i:number)=>void}){
const points=items.map(e=>e.point)
return <MapContainer center={points[index]} zoom={10} scrollWheelZoom={false} zoomControl={false} attributionControl={false}>
<TileLayer url={'https://basemaps.cartocdn.com/'+(dark?'dark_all':'light_all')+'/{z}/{x}/{y}.png'}/>
<Polyline positions={points} pathOptions={{color:dark?'#d47a5b':'#b85032',weight:1.5,dashArray:'5 5'}}/>
{items.map((e,i)=><Marker key={i} title={e.place} position={e.point} zIndexOffset={index===i?500:0} eventHandlers={{click:()=>go(i)}} icon={L.divIcon({className:'pin '+(index===i?'active':''),iconSize:[30,30],html:String(i+1).padStart(2,'0')})}/>)}
<Focus point={points[index]}/><Zoom/></MapContainer>}
function Zoom(){const map=useMap();return <div className="zoom" ref={el=>{if(el)L.DomEvent.disableClickPropagation(el)}}><button aria-label="Zoom in" onClick={()=>map.zoomIn()}>+</button><button aria-label="Zoom out" onClick={()=>map.zoomOut()}>−</button></div>}
