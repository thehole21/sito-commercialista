import MapPreview from './Map';
import Request from './Request';
import {slugs} from '../data';

export const metadata = {title:'Contatti'};

export default async function Contacts({searchParams}) {
  const {area} = await searchParams;
  return <div className="contact-page">
    <h1 className="page-heading">Contatti</h1><article className="contact-layout">
      <section className="office">
        <small>Segreteria · Roma</small>
        
        <div className="office-lines">
          <a href="tel:+39068540195"><span>Telefono</span>06 854 0195</a>
          <a href="mailto:info@studiodigregorio.it"><span>Email</span>info@studiodigregorio.it</a>
          <p><span>Lun – Ven</span>09:00 – 13:00 &nbsp; / &nbsp; 15:00 – 19:00</p>
        </div>
        <div className="location">
          <MapPreview/>
          <div className="address">
            <div><h2>Palazzo Fontana</h2><p>Via Nomentana 761, 00137 Roma</p></div>
            <a href="https://www.google.com/maps/dir/?api=1&destination=Via+Nomentana+761+Roma">Indicazioni ↗</a>
          </div>
        </div>
      </section>
      <Request enabled={Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM)}
        key={area} area={slugs.includes(area) ? area : ''}/>
    </article>
  </div>;
}
