export const metadata={title:'Lo studio'};
const team=[
 ['Dott. Marco Di Gregorio','Titolare','mdg','Commercialista iscritto all’Ordine di Roma, revisore legale e sindaco di società di capitali. Segue bilanci, fiscalità e operazioni societarie, dalle valutazioni alle acquisizioni e cessioni d’azienda. Nel 2007 ha ottenuto il riconoscimento di cultore della materia in diritto tributario e revisione aziendale.'],
 ['Dott.ssa Enrica Liberatoscioli','Responsabile segreteria','info','Per appuntamenti, comunicazioni e richieste da indirizzare ai professionisti dello studio.'],
 ['Anna Maria Polidori','Responsabile contabilità','info4','Per la gestione dei documenti contabili e le richieste relative alle registrazioni periodiche.']
];
export default function Studio(){
 return <article>
  <small>Roma, dal 1988</small><h1>Lo studio</h1>
  <div className="story"><h2>Di padre in figlio</h2><p>La famiglia Di Gregorio esercita la professione a Palazzo Fontana, già residenza di Peppino De Filippo, sulla via Nomentana. Qui commercialisti e consulenti del lavoro collaborano con la segreteria, il personale amministrativo e il centro di elaborazione dati interno.</p></div>
  <h2>Persone e contatti</h2>
  <div className="people">{team.map(([name,role,user,bio])=>
   <section key={user}><div><small>{role}</small><h3>{name}</h3>
   <a href={'mailto:'+user+'@studiodigregorio.it'}>{user}@studiodigregorio.it</a></div><p>{bio}</p></section>)}</div>
  <div className="story"><h2>Collaborazioni e formazione</h2><div>
   <p>Per le pratiche che richiedono competenze legali o notarili, lo studio lavora con avvocati, notai e docenti universitari. La collaborazione con una società inglese permette di seguire anche le imprese che sviluppano rapporti con l’estero.</p>
   <p>I professionisti e i collaboratori aggiornano la propria preparazione con corsi, seminari e convegni, nel rispetto delle regole deontologiche della professione.</p>
  </div></div>
 </article>
}