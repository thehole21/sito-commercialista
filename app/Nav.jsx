'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useState,useRef,useEffect} from 'react';
const links=[['Home','/'],['Lo studio','/studio'],['Aree di attività','/attivita'],['Link utili','/risorse'],['Area riservata','/area-riservata'],['Contatti','/contatti']];
export default function Nav(){
 const path=usePathname(), [open,setOpen]=useState(false), toggle=useRef(null);
 useEffect(()=>setOpen(false),[path]); return <div className="navigation" onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))setOpen(false)}} onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);toggle.current?.focus()}}}>
 <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="primary-menu" onClick={()=>setOpen(!open)}>{open?'Chiudi ×':'Menu ☰'}</button>
 <nav id="primary-menu" data-open={open} aria-label="Navigazione principale">{links.map(([label,url])=><Link key={url} href={url} onClick={()=>setOpen(false)} aria-current={(path===url||(url!=='/'&&path.startsWith(url+'/')))?'page':undefined}>{label}</Link>)}</nav></div>
}