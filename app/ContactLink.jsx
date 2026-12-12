import Link from 'next/link';
export default function ContactLink(){
 return <Link className="contact-dock" href="/contatti#richiesta" aria-label="Richiedi un contatto">
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="m3 7 9 6 9-6"/></svg>
  <span>Richiedi un contatto</span>
 </Link>
}