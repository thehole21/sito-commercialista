import Services from '../Services';
import {photos} from '../data';
export const metadata={title:'Competenze'};
export default function Attivita(){return <article><h1>Aree di attività</h1><div className="strip">{['conti','contratti','lavoro'].map(p=><img key={p} src={photos[p]} alt=""/>)}</div><Services/></article>}