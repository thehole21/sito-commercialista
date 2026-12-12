import Link from 'next/link';
import {servizi,slugs} from './data';
const icons=[
 'M5 2h14v20l-4-2-3 2-3-2-4 2z M8 6h8 M8 10h8 M8 14h4',
 'M3 3v18h18 M7 16v-4 M12 16V5 M17 16V9',
 'M3 7h18v13H3z M9 7V4h6v3 M3 12h18 M12 11v3',
 'M9 2h6v5H9z M12 7v5 M5 16v-4h14v4 M2 16h6v5H2z M16 16h6v5h-6z',
 'M12 3H4v18h16v-8 M9 16l1-4L19 3l3 3-9 9z',
 'M16 16l6 6 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M6 10l3 3 5-6',
 'M2 9l10-6 10 6H2z M5 12v6 M12 12v6 M19 12v6 M2 21h20',
 'M12 2v19 M8 21h8 M3 6h18 M6 6l-4 9q4 4 8 0z M18 6l-4 9q4 4 8 0z'
];
export default function Services(){
 return <div className="practices">{servizi.map(([name,description],i)=>
  <Link key={name} href={'/attivita/'+slugs[i]}>
   <svg width="32" height="32" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.45" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={icons[i]}/></svg>
   <h2>{name}</h2><p>{description}</p>
  </Link>)}</div>
}