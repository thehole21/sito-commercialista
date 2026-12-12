'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
export default function Nav(){
 const path=usePathname();
 return <nav aria-label="Navigazione principale">{[['Lo studio','/studio'],['Competenze','/attivita'],['Risorse','/risorse'],['Contatti','/contatti']].map(([label,url])=><Link key={url} href={url} aria-current={path.startsWith(url)?'page':undefined}>{label}</Link>)}</nav>
}