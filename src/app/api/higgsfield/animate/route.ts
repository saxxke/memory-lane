import {auth} from '../../../../lib/higgs'
export async function POST(req:Request){
const headers=auth()
if(!headers)return Response.json({fallback:true})
try{
const {imageUrl,cameraPreset}=await req.json()
const u=new URL(imageUrl)
if(u.origin!==new URL(req.url).origin||!/^\/[01235]\.webp$/.test(u.pathname)||!['Slow Dolly In','Subtle Breeze','Steady Pan'].includes(cameraPreset))return Response.json({error:'Invalid frame'},{status:400})
const r=await fetch('https://platform.higgsfield.ai/v1/image2video/dop',{method:'POST',headers,body:JSON.stringify({model:'dop-turbo',prompt:cameraPreset+', gentle natural movement, preserve the original scene',input_images:[{type:'image_url',image_url:imageUrl}]})})
const j=await r.json();return Response.json({requestId:j.request_id||j.id})
}catch{return Response.json({fallback:true})}}
