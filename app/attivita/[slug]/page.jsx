import Link from 'next/link';
import {notFound} from 'next/navigation';
import {servizi,slugs} from '../../data';
import {details} from '../../details';

export function generateStaticParams(){ return slugs.map(slug=>({slug})); }
export async function generateMetadata({params}){
 const index=slugs.indexOf((await params).slug);
 if(index<0) notFound();
 return {title:servizi[index][0], description:servizi[index][1]};
}
export default async function Area({params}){
 const {slug}=await params;
 const index=slugs.indexOf(slug);
 if(index<0) notFound();
 const [title,intro]=servizi[index];
 const [first,body,second,more,note]=details[index];
 return <article className="index-page detail-page"><h1 className="page-heading">{title}</h1><Link href="/attivita">← Tutte le aree</Link><p className="opening">{intro}</p>
   <div className="split">
     <div><h2>{first}</h2><p>{body}</p><h2>{second}</h2><p>{more}</p></div>
     <aside><h2>Primo colloquio</h2><p>{note}</p>
       <Link className="action" href={'/contatti?area='+slug}>Contatta lo studio →</Link>
     </aside>
   </div>
   <nav className="related" aria-label="Altre aree">{slugs.map((s,i)=>s!==slug&&<Link key={s} href={'/attivita/'+s}>{servizi[i][0]}</Link>)}</nav>
 </article>
}