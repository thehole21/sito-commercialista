import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Lo studio',
  description: 'La famiglia Di Gregorio, i professionisti e i riferimenti della sede di via Nomentana a Roma.'
};

const team = [
  ['Titolare', 'Dott. Marco Di Gregorio', 'mdg', 'Bilanci, diritto tributario e societario, valutazioni e cessioni d’azienda.'],
  ['Responsabile segreteria', 'Dott.ssa Enrica Liberatoscioli', 'info', 'Appuntamenti, comunicazioni e richieste per i professionisti dello studio.'],
  ['Responsabile contabilità', 'Anna Maria Polidori', 'info4', 'Registrazioni periodiche e gestione della documentazione contabile.']
];

function Scene({library = false}) {
  return <div className={library ? 'scene library' : 'scene'}>
    <Image src="/studio-editoriale.png" width={1254} height={1254}
      sizes="(max-width: 760px) 100vw, 65vw" loading={library ? 'lazy' : 'eager'}
      alt={library ? 'Immagine illustrativa di una sala riunioni con biblioteca' : 'Immagine illustrativa di due professionisti che esaminano un bilancio'}/>
  </div>;
}

export default function Studio() {
  return <div className="firm"><h1 className="page-heading">Lo studio</h1>
    <section className="firm-intro">
      <div>
        <small>Lo studio · Roma, 1988</small>
        <h2>Di padre <em>in figlio.</em></h2>
        <p>La famiglia Di Gregorio esercita la professione a Roma dal 1988. Oggi, a Palazzo Fontana, due generazioni condividono il lavoro quotidiano accanto a imprenditori e professionisti.</p>
        <a href="#referenti">Trova il tuo referente <span aria-hidden="true">↓</span></a>
      </div>
      <Scene/>
    </section>
    <section id="referenti" className="roster">
      <small>Contatti diretti</small>
      <h2>Le persone dello studio</h2>
      <div className="team-grid">
        {team.map(([role,name,user,bio]) =>
          <section key={user}>
            <p className="role">{role}</p>
            <h3>{name}</h3>
            <p>{bio}</p>
            <a href={'mailto:'+user+'@studiodigregorio.it'}>{user}@studiodigregorio.it</a>
          </section>
        )}
      </div>
    </section>
    <section className="firm-life">
      <Scene library/>
      <div>
        <small>Via Nomentana 761</small>
        <h2>Da Palazzo Fontana</h2>
        <p>Nel palazzo che fu residenza di Peppino De Filippo, commercialisti e consulenti del lavoro collaborano con la segreteria, il personale amministrativo e il centro di elaborazione dati interno.</p>
        <h3>Formazione e professione</h3>
        <p>Marco Di Gregorio è iscritto all’Ordine dei Commercialisti di Roma, è revisore legale e ricopre incarichi di sindaco in società di capitali. Nel 2007 ha ottenuto il riconoscimento di cultore della materia in diritto tributario e revisione aziendale.</p>
        <p>Il gruppo aggiorna la propria preparazione con corsi, seminari e convegni.</p>
        <h3>Collaborazioni in Italia e all’estero</h3>
        <p>Per le pratiche specialistiche lo studio coinvolge avvocati, notai e docenti universitari. La collaborazione con una società inglese consente di assistere anche le imprese che lavorano oltreconfine.</p>
        <Link href="/contatti">Organizza un incontro</Link>
      </div>
    </section>
  </div>;
}
