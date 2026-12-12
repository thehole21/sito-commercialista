import Link from 'next/link';
import Nav from './Nav';
import './style.css';
const logo='https://www.studiodigregorio.it/wordpress/wp-content/uploads/2015/05/logo-studio-di-gregorio11.png';
export const metadata={title:{default:'Studio Di Gregorio & Associati | Roma',template:'%s | Studio Di Gregorio'},description:'Dal 1988, consulenza fiscale, societaria e del lavoro a Roma.'};
export default function Layout({children}){
 return <html lang="it"><body><header><div className="bar"><Link href="/" aria-label="Studio Di Gregorio, home"><img src={logo} width="400" height="76" alt="Studio Di Gregorio & Associati"/></Link><Nav/></div></header><main>{children}</main><footer><div className="foot"><div><strong>Studio Di Gregorio & Associati</strong><span>Palazzo Fontana · Via Nomentana 761</span><span>00137 Roma (RM)</span></div><div><strong>Segreteria</strong><a href="mailto:info@studiodigregorio.it">info@studiodigregorio.it</a><span><a href="tel:+39068540195">06 8540195</a> · Fax 06 86896814</span></div><div><strong>Orari di studio</strong><span>Lun–Ven · 09:00–13:00 / 15:00–19:00</span><span>Sabato e domenica chiuso</span></div></div><div className="legal"><span>C.F. e P. IVA 07521741004</span><Link href="/privacy">Privacy policy</Link><Link href="/cookie">Cookie policy</Link></div></footer></body></html>
}