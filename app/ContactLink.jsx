'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useState} from 'react';
export default function ContactLink(){
 const [atFooter,setAtFooter]=useState(false);
 const path=usePathname();
 useEffect(()=>{
  const observer=new IntersectionObserver(([entry])=>setAtFooter(entry.isIntersecting),{rootMargin:'0px 0px 4px'});
  observer.observe(document.querySelector('footer'));
  return ()=>observer.disconnect();
 },[]);
 if(path==='/contatti'||atFooter) return null;
 return <Link className="contact-float" href="/contatti#richiesta">Richiedi un contatto ↗</Link>
}