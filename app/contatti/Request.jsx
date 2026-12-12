'use client';
import {useState} from 'react';
import {servizi,slugs} from '../data';
import {send} from './send';

export default function Request({area,enabled}){
 const [status,setStatus]=useState('');
 const [length,setLength]=useState(0);
 const [busy,setBusy]=useState(false);
 const subject=servizi[slugs.indexOf(area)]?.[0]||'';
 async function submit(event){
  event.preventDefault();
  const form=event.currentTarget;
  const data=new FormData(form);
  if(!enabled){
   const text=[data.get('message'),data.get('name'),data.get('email')].join('\n');
   location.href='mailto:info@studiodigregorio.it?subject='+encodeURIComponent(data.get('subject')||'Primo contatto')+'&body='+encodeURIComponent(text);
   setStatus('Completa l’invio nell’app di posta. Se non si apre, scrivi a info@studiodigregorio.it.');
   return;
  }
  setBusy(true);setStatus('');
  try{
   if(!await send(data))throw new Error();
   form.reset();setLength(0);setStatus('Richiesta inoltrata al servizio di posta.');
  }catch{setStatus('Invio non riuscito. Riprova o scrivi a info@studiodigregorio.it.')}
  finally{setBusy(false)}
 }
 return <form id="richiesta" tabIndex={-1} onSubmit={submit}>
  <small>Nuovi clienti</small><h2>Scrivi allo studio</h2>
  <div className="pair">
   <label>Nome *<input name="name" placeholder="Nome e cognome" required autoComplete="name" maxLength={90} pattern=".*\S.*"/></label>
   <label>Email *<input type="email" placeholder="nome@azienda.it" name="email" required autoComplete="email" spellCheck={false} maxLength={200}/></label>
  </div>
  <label>Oggetto<input name="subject" placeholder="Seleziona un tema o scrivi qui" defaultValue={subject} maxLength={120} list="topics"/></label>
  <datalist id="topics">{servizi.map(([name])=><option key={name} value={name}/>)}</datalist>
  <label>Messaggio<textarea name="message" rows={4} onChange={event=>setLength(event.target.value.length)} maxLength={900} placeholder="In quale fase della tua attività possiamo aiutarti?"/><span className="counter">{length} / 900</span></label>
  <p>* Campi obbligatori · <a href="/privacy">Informativa privacy</a></p>
  <button className="action" disabled={busy}>{busy?'Invio…':enabled?'Invia richiesta →':'Apri la bozza email →'}</button>
  <div role="status">{status}</div>
 </form>
}