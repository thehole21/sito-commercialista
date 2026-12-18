'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect, useRef, useState} from 'react';

const links = [
  ['Home', '/'],
  ['Lo studio', '/studio'],
  ['Aree di attività', '/attivita'],
  ['Link utili', '/risorse'],
  ['Contatti', '/contatti'],
  ['Area riservata', '/area-riservata']
];

export default function Nav() {
  const path = usePathname();
  const panel = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1101px)');
    function closeOnResize() {
      if (wide.matches) panel.current?.close();
    }
    wide.addEventListener('change', closeOnResize);
    return () => wide.removeEventListener('change', closeOnResize);
  }, []);

  useEffect(() => { panel.current?.close(); }, [path]);

  function items() {
    return links.map(([label, url]) => {
      const current = path === url || (url !== '/' && path.startsWith(url + '/'));
      const reserved = url === '/area-riservata';
      return <Link key={url} className={reserved ? 'private-entry' : undefined} href={url} aria-current={current ? 'page' : undefined}
        onClick={() => panel.current?.close()}>
        {reserved && <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 13a6 6 0 1 0-3-3L3 18v4h4v-3h3v-2z"/><circle cx="17" cy="7" r="1"/>
        </svg>}
        <span className="nav-label"><span>{label}</span><span aria-hidden="true">{label}</span></span>
      </Link>;
    });
  }

  return <div className="navigation">
    <nav className="desktop-links" aria-label="Navigazione principale">{items()}</nav>
    <button className="nav-icon" type="button" aria-label="Apri navigazione"
      aria-haspopup="dialog" aria-controls="mobile-nav" aria-expanded={open}
      onClick={() => { panel.current.showModal(); setOpen(true); }}>
      <span/><span/><span/>
    </button>
    <dialog id="mobile-nav" ref={panel} aria-label="Navigazione" onClose={() => setOpen(false)}
      onClick={event => { if (event.target === panel.current) panel.current.close(); }}>
      <div className="sheet">
        <div className="sheet-head">
          <button type="button" className="nav-icon close-icon" aria-label="Chiudi navigazione"
            onClick={() => panel.current.close()}><span/><span/></button>
          <Link href="/" aria-label="Home dello studio" onClick={() => panel.current.close()}>
            <img width="400" height="76" src="https://www.studiodigregorio.it/wordpress/wp-content/uploads/2015/05/logo-studio-di-gregorio11.png" alt="Studio Di Gregorio"/>
          </Link>
        </div>
        <nav aria-label="Pagine del sito">{items()}</nav>
      </div>
    </dialog>
  </div>;
}
