import Link from 'next/link';
import {servizi,slugs} from './data';
export default function Services(){
 return <div className="services">{servizi.map(([name,description],i)=>
  <Link key={name} href={'/attivita/'+slugs[i]}>
    <strong>{name}</strong><span>{description}</span><b aria-hidden="true">↗</b>
  </Link>)}</div>
}