import Link from 'next/link';
import {photos} from './data';

export default function Home(){
 return <section className="front">
  <img src={photos.sede} width="2000" height="600" alt="Palazzo Fontana, ingresso dello studio a Roma" fetchPriority="high"/>
  <div className="front-copy">
   <p>Roma · Dal 1988</p>
   <h1>Studio Di Gregorio<br/><em>& Associati</em></h1>
   <p>Commercialisti, revisori legali e consulenti del lavoro.</p>
   <div><Link href="/studio">Scopri lo studio</Link><Link href="/attivita">Aree di attività →</Link></div>
  </div>
 </section>;
}