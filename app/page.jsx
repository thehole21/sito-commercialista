import Link from 'next/link';
import {photos} from './data';
import Services from './Services';
export default function Home(){
 return <>
 <section className="hero">
   <div className="title"><div><small>Roma · Dal 1988</small><h1>Studio Di Gregorio <em>& Associati</em></h1></div>
   <p>Commercialisti, revisori legali e consulenti del lavoro per imprese e professionisti.</p></div>
   <div className="frame"><img src={photos.sede} width="2000" height="600" alt="Ingresso di Palazzo Fontana sulla via Nomentana" fetchPriority="high"/></div>
 </section>
 <article><div className="story"><h2>Di padre in figlio</h2><div><p>La nostra famiglia esercita la professione a Roma dal 1988. A Palazzo Fontana seguiamo le aziende nei passaggi che ne cambiano la storia, dalla prima assunzione all’ingresso di nuovi soci.</p><Link href="/studio">Conosci lo studio →</Link></div></div>
 <h2>Aree di attività</h2><Services/></article></>
}