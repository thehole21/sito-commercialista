import Link from 'next/link';
import {photos} from './data';

export default function Home(){
 return <><section className="front">
  <img src={photos.sede} width="2000" height="600" alt="Palazzo Fontana, ingresso dello studio a Roma" fetchPriority="high"/>
  <div className="front-copy">
   <p>Roma · Dal 1988</p>
   <h1>Studio Di Gregorio<br/><em>& Associati</em></h1>
   <p>Commercialisti, revisori legali e consulenti del lavoro.</p>
   <div className="hero-actions"><Link href="/studio">Scopri lo studio</Link><Link href="/attivita">Aree di attività <span aria-hidden="true">→</span></Link></div>
  </div>
 </section>
 <section className="first-meeting">
   <div><small>Il primo incontro</small><h2>Da dove iniziamo?</h2></div>
   <div><p>Stai avviando una società, hai ricevuto una comunicazione fiscale o vuoi assumere la prima persona? Raccontaci il tuo progetto e indica se c’è una scadenza vicina.</p>
   <p>La segreteria ti metterà in contatto con il professionista che segue la tua pratica.</p>
   <Link href="/contatti#richiesta">Scrivi alla segreteria</Link></div>
 </section></>;
}