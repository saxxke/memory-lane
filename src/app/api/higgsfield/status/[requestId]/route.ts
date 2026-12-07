import {auth} from '../../../../../lib/higgs'
export async function GET(_:Request,{params}:{params:Promise<{requestId:string}>}){
const headers=auth(),{requestId}=await params
if(headers&&/^[\w-]+$/.test(requestId))try{
const r=await fetch('https://platform.higgsfield.ai/requests/'+requestId+'/status',{headers,cache:'no-store'})
const j=await r.json();return Response.json({status:j.status,videoUrl:j.video?.url||j.jobs?.[0]?.results?.raw?.url})
}catch{}
return Response.json({status:'failed'})}
