import Link from 'next/link';
import {notFound} from 'next/navigation';
import {servizi,slugs} from '../../data';
export function generateStaticParams(){return slugs.map(slug=>({slug}))}
export default async function Servizio({params}){const {slug}=await params;const item=servizi[slugs.indexOf(slug)];if(!item)notFound();return <article><Link href="/attivita">← Aree di attività</Link><h1>{item[0]}</h1><p className="opening">{item[1]}</p><a className="action" href={'mailto:info@studiodigregorio.it?subject='+encodeURIComponent(item[0])}>Richiedi una consulenza ↗</a></article>}