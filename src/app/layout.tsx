import {Instrument_Serif,Plus_Jakarta_Sans,JetBrains_Mono} from 'next/font/google'
import 'leaflet/dist/leaflet.css'
import './style.css'
const s=Instrument_Serif({weight:'400',style:['normal','italic'],subsets:['latin'],variable:'--serif'})
const j=Plus_Jakarta_Sans({subsets:['latin'],variable:'--sans'})
const m=JetBrains_Mono({subsets:['latin'],variable:'--mono'})
export const metadata={title:'Memory Lane — Monsoon Roads & Late Night Chai'}
export default function Root({children}:{children:React.ReactNode}){return <html lang="en"><body className={[s.variable,j.variable,m.variable].join(' ')}>{children}</body></html>}
