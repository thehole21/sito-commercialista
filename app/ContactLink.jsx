'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';

export default function ContactLink(){
 const local=usePathname()==='/contatti';
 return <Link className="contact-float" href={local?'#richiesta':'/contatti#richiesta'}>
   Richiedi un contatto <span aria-hidden="true">↗</span>
 </Link>;
}