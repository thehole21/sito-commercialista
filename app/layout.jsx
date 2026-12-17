import Link from 'next/link';
import ContactLink from './ContactLink';
import Nav from './Nav';
import './style.css';
const logo='https://www.studiodigregorio.it/wordpress/wp-content/uploads/2015/05/logo-studio-di-gregorio11.png';
const favicon = 'https://www.studiodigregorio.it/wordpress/wp-content/uploads/2022/04/cropped-favicon-';
export const metadata={
  openGraph:{type:'website',locale:'it_IT',siteName:'Studio Di Gregorio & Associati',title:'Studio Di Gregorio & Associati | Roma',description:'Dal 1988, consulenza fiscale, societaria e del lavoro a Roma.'},
  twitter:{card:'summary_large_image'},
  icons: {
    icon: [
      {url: favicon + '32x32.png', sizes: '32x32', type: 'image/png'},
      {url: favicon + '192x192.png', sizes: '192x192', type: 'image/png'}
    ],
    apple: {url: favicon + '180x180.png', sizes: '180x180', type: 'image/png'}
  },title:{default:'Studio Di Gregorio & Associati | Roma',template:'%s | Studio Di Gregorio'},description:'Dal 1988, consulenza fiscale, societaria e del lavoro a Roma.'};
export default function Layout({children}){
 return <html lang="it"><body><a className="skip" href="#content">Vai al contenuto</a><header><div className="bar"><Link href="/" aria-label="Studio Di Gregorio, home"><img src={logo} width="400" height="76" alt="Studio Di Gregorio & Associati"/></Link><Nav/></div></header><main id="content">{children}</main><ContactLink/><footer><div className="foot"><div><Link href="/"><img className="footer-logo" src={logo} width="400" height="76" alt="Studio Di Gregorio & Associati, home"/></Link><span>Palazzo Fontana · Via Nomentana 761</span><span>00137 Roma (RM)</span></div><div><strong>Segreteria</strong><a href="mailto:info@studiodigregorio.it">info@studiodigregorio.it</a><span><a href="tel:+39068540195">06 8540195</a> · Fax 06 86896814</span></div><div><strong>Orari di studio</strong><span>Lun–Ven · 09:00–13:00 / 15:00–19:00</span><span>Sabato e domenica chiuso</span></div></div><div className="legal"><span>C.F. e P. IVA 07521741004</span><Link href="/privacy">Privacy policy</Link><Link href="/cookie">Cookie policy</Link></div></footer></body></html>
}