export function auth(){const {HIGGSFIELD_API_KEY:k,HIGGSFIELD_API_SECRET:s}=process.env;return k&&s?{Authorization:'Key '+k+':'+s,'Content-Type':'application/json'}:null}
