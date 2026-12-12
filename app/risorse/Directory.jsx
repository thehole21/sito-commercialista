'use client';
import {useState} from 'react';

const groups=[
 {name:'Servizi fiscali',photo:'1450101499163-c8848c66ca85',items:[
 ['Scadenzario fiscale','Cerca un adempimento per data o contribuente.','www1.agenziaentrate.gov.it/servizi/scadenzario/main.php'],
 ['Agenzia delle Entrate','Dichiarazioni, rimborsi e servizi telematici.','www.agenziaentrate.gov.it'],
 ['Ordine dei Commercialisti di Roma','Consulta l’albo e gli avvisi dell’Ordine.','www.odcec.roma.it']]},
 {name:'Economia e mercati',photo:'1611974789855-9c2a0a7236a3',items:[
 ['Borsa Italiana','Quotazioni, indici e comunicazioni delle società.','www.borsaitaliana.it'],
 ['Il Sole 24 Ore','Approfondimenti su imprese, tributi e lavoro.','www.ilsole24ore.com'],
 ['ANSA','Notizie italiane e internazionali.','www.ansa.it']]},
 {name:'Norme e professione',photo:'1507842217343-583bb7270b66',items:[
 ['Normattiva','Consulta il testo vigente delle norme italiane.','www.normattiva.it'],
 ['ItaliaOggi','Novità giuridiche e fiscali per le imprese.','www.italiaoggi.it'],
 ['Commercialista Telematico','Analisi operative e aggiornamenti tributari.','www.commercialistatelematico.com']]}
];

export default function Directory(){
 const [query,setQuery]=useState('');
 const needle=query.trim().toLocaleLowerCase('it');
 const results=groups.map(group=>({...group,items:group.items.filter(item=>[group.name,...item].join(' ').toLocaleLowerCase('it').includes(needle))})).filter(g=>g.items.length);
 return <>
  <div className="searchbox"><label htmlFor="find">Cerca tra le risorse</label>
   <input id="find" type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Es. scadenze, albo, lavoro…"/>
  </div>
  <div className="shelf">{results.map(group=><section key={group.name}>
   <img width="720" height="450" alt="" src={'https://images.unsplash.com/photo-'+group.photo+'?auto=format&fit=crop&w=800&q=82'}/>
   <h2>{group.name}</h2>
   {group.items.map(([title,text,url])=><a href={'https://'+url} key={url}><strong>{title} ↗</strong><span>{text}</span></a>)}
  </section>)}</div>
  <div role="status">{!results.length&&<>Nessuna risorsa trovata. <button className="action" onClick={()=>setQuery('')}>Mostra tutte</button></>}</div>
 </>;
}