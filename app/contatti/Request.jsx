'use client';
import {useState} from 'react';
import {servizi,slugs} from '../data';
import {send} from './send';

export default function Request({area,enabled}){
 const [status,setStatus]=useState('');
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
   form.reset();setStatus('Richiesta inoltrata al servizio di posta.');
  }catch{setStatus('Invio non riuscito. Riprova o scrivi a info@studiodigregorio.it.')}
  finally{setBusy(false)}
 }
 return <form id="richiesta" onSubmit={submit}>
  <small>Nuovi clienti</small><h2>Parliamo della tua richiesta</h2>
  <div className="pair">
   <label>Nome *<input name="name" required autoComplete="name" maxLength={90} pattern=".*\S.*"/></label>
   <label>Email *<input type="email" name="email" required autoComplete="email" spellCheck={false} maxLength={200}/></label>
  </div>
  <label>Oggetto<input name="subject" defaultValue={subject} maxLength={120} list="topics"/></label>
  <datalist id="topics">{servizi.map(([name])=><option key={name} value={name}/>)}</datalist>
  <label>Messaggio<textarea name="message" rows={5} maxLength={900} placeholder="In quale fase della tua attività possiamo aiutarti?"/></label>
  <p>* Campi obbligatori · <a href="/privacy">Informativa privacy</a></p>
  <button className="action" disabled={busy}>{busy?'Invio…':enabled?'Invia richiesta →':'Apri la bozza email →'}</button>
  <div role="status">{status}</div>
 </form>
}