import MapPreview from './Map';
import Request from './Request';
import {slugs} from '../data';
export const metadata={title:'Contatti'};

export default async function Contacts({searchParams}){
 const {area}=await searchParams;
 return <div className="contact-page"><article className="reach">
  <section className="desk">
   <small>Studio Di Gregorio & Associati</small>
   <h1>Come possiamo aiutarti?</h1>
   <p>Per fissare un appuntamento a Roma o parlare di una pratica, rivolgiti alla segreteria.</p>
   <div className="channels">
    <a href="tel:+39068540195"><span>Telefono</span>06 854 0195</a>
    <a href="mailto:info@studiodigregorio.it"><span>Email</span>info@studiodigregorio.it</a>
   </div>
   <div className="visit">
    <h2>Palazzo Fontana</h2>
    <p>Via Nomentana 761, 00137 Roma</p>
    <p>Lunedì – venerdì<br/><strong>09:00 – 13:00 &nbsp; / &nbsp; 15:00 – 19:00</strong></p>
    <MapPreview/>
    <a href="https://www.google.com/maps/search/?api=1&query=Via+Nomentana+761+Roma">Indicazioni stradali ↗</a>
   </div>
  </section>
  <Request enabled={Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM)} key={area} area={slugs.includes(area)?area:''}/>
 </article></div>
}