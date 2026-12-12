import Request from './Request';
import {slugs} from '../data';
export const metadata={title:'Contatti'};
export default async function Contacts({searchParams}){
 const {area}=await searchParams;
 return <article>
  <div className="split contact">
   <div><small>Studio Di Gregorio & Associati</small><h1>Contatti</h1>
   <a className="direct" href="tel:+39068540195">06 854 0195</a>
   <a className="direct" href="mailto:info@studiodigregorio.it">info@studiodigregorio.it</a>
   <h2>Orari di segreteria</h2><p>Dal lunedì al venerdì<br/>09:00 – 13:00 · 15:00 – 19:00</p>
   <h2>Palazzo Fontana</h2><p>Via Nomentana 761, 00137 Roma</p>
   <a href="https://www.google.com/maps/search/?api=1&query=Via+Nomentana+761+Roma">Apri in Google Maps ↗</a></div>
   <Request enabled={Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM)} key={area} area={slugs.includes(area)?area:''}/>
  </div>
 </article>
}