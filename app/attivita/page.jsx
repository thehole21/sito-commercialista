import Link from 'next/link';
import {servizi,slugs} from '../data';
export const metadata={title:'Aree di attività'};
export default function Attivita(){return <article><h1>Aree di attività</h1><div className="directory">{servizi.map(([n,d],i)=><Link key={n} href={'/attivita/'+slugs[i]}><h2>{n}</h2><p>{d}</p><b aria-hidden="true">↗</b></Link>)}</div></article>}