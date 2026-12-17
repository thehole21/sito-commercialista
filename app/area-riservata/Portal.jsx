'use client';
import {useState,useEffect} from 'react';
import Scanner from './Scanner';
import {customers,createDemo} from './demo';
import {createClient} from '@supabase/supabase-js';

const icons={
 folder:'M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z M3 10h18',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
 refresh:'M20 10a8 8 0 1 0-1 6 M20 4v6h-6',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
 exit:'M10 4H4v16h6 M9 12h12m-5-5 5 5-5 5',
 upload:'M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4'
};
function Icon({name}){
 return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]}/></svg>
}

const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const studioFolders={
 amministrazione:'Amministrazione', contratti:'Contratti e incarichi',
 fatture:'Fatture e spese', personale:'Personale dello studio',
 verbali:'Verbali e delibere', procedure:'Modelli e procedure', altro:'Altri documenti'
};
const clientFolders={
 revisione:'Revisione contabile', redditi:'Dichiarazioni dei redditi',
 bilanci:'Bilanci', versamenti:'F24 e versamenti', iva:'IVA',
 personale:'Personale e paghe', societa:'Atti societari', altro:'Altri documenti'
};

export default function Portal(){
 const [db]=useState(()=>url&&key?createClient(url,key,{auth:{persistSession:false,detectSessionInUrl:false}}):null);
 const [demo]=useState(createDemo);
 const [demoUser,setDemoUser]=useState(null);
 const [manager,setManager]=useState(false);
 const [account,setAccount]=useState(null);
 const [clients,setClients]=useState([]);
 const [message,setMessage]=useState('');
 const [busy,setBusy]=useState(false);
 async function login(event){
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  setBusy(true);
  setMessage('');
  try{
   const {data:auth,error}=await db.auth.signInWithPassword({email:data.get('email').trim(),password:data.get('password')});
   if(error) throw error;
   const {data:profile,error:failure}=await db.from('profili').select('*').eq('id',auth.user.id).single();
   if(failure||profile.direzione!==manager) throw new Error();
   if(manager){
    const result=await db.from('profili').select('*').eq('direzione',false).order('nome');
    if(result.error) throw result.error;
    setClients(result.data);
   }
   setAccount(profile);
  }catch{
   await db.auth.signOut({scope:'local'}).catch(()=>{});
   setMessage('Accesso non riuscito. Verifica le credenziali e il tipo di accesso.');
  }finally{setBusy(false)}
 }

 const [selected,setSelected]=useState(customers[0].id);
 const user=demoUser||account;
 async function logout(){
  if(demoUser){setDemoUser(null);return}
  await db.auth.signOut({scope:'local'});
  setAccount(null);setClients([]);
 }
 if(user)return <div className="workspace">
  <div className="workbar">
   <div><small>{demoUser?'Demo locale · ':'Area riservata · '}{user.direzione?'Direzione':'Cliente'}</small>
   <h1>{user.direzione?'Gestione documenti':'Buongiorno, '+user.nome}</h1></div>
   <button onClick={logout}><Icon name="exit"/>{demoUser?'Cambia profilo':'Esci'}</button>
  </div>
  <Archive key={user.id} db={demoUser?demo:db} account={user} clients={demoUser?customers:clients}/>
  {demoUser&&<p className="demo-note">Solo documenti di prova. I file restano disponibili cambiando profilo e si cancellano al ricaricamento della pagina.</p>}
 </div>;
 function enterDemo(event){
  event.preventDefault();
  setDemoUser(manager ? {id:'staff',direzione:true} : customers.find(c=>c.id===selected));
 }
 return <div className="access">
  <h1 className="page-heading">Area riservata</h1><div className="gateway">
   <div className="gateway-photo" aria-hidden="true">
    <img src="/studio-editoriale.png" width="1254" height="1254" alt=""/>
    <div><span>Studio Di Gregorio & Associati</span>
     <p key={String(manager)}>{manager?'Gestione clienti':'Archivio personale'}</p>
    </div>
   </div>
   <div className="credentials">
    <small>{db?'Studio Di Gregorio & Associati':'Modalità demo · Dati fittizi'}</small>
    <h2>{manager?'Accesso direzione':'Accesso clienti'}</h2>
    <div role="group" aria-label="Tipo di accesso" className="switch-role" data-manager={manager}>
     {['Cliente','Direzione'].map((role,index)=>
      <button key={role} type="button" disabled={busy} aria-pressed={manager===Boolean(index)}
       onClick={()=>{setManager(Boolean(index));setMessage('')}}>{role}</button>)}
    </div>
    <form key={String(manager)} onSubmit={db?login:enterDemo}>
     <p>{manager?'Seleziona un cliente e condividi i documenti nella sua cartella.':'Consulta i documenti preparati dallo studio e scarica le tue copie.'}</p>
     {db ? <>
      <label>Email<input type="email" name="email" autoComplete="username" required/></label>
      <label>Password<input type="password" name="password" autoComplete="current-password" required/></label>
     </> : manager ?
      <div className="demo-staff"><strong>Direzione dello studio</strong><span>{customers.length} clienti di prova</span></div> :
      <label>Profilo di prova<select value={selected} onChange={event=>setSelected(event.target.value)}>
       {customers.map(c=><option key={c.id} value={c.id}>{c.nome}</option>)}
      </select></label>}
     <button className="action" disabled={busy}>
      {busy?'Accesso in corso…':manager?'Accedi alla direzione':'Accedi all’archivio'} <span aria-hidden="true">→</span>
     </button>
     <div role="status">{message}</div>
    </form>
    {db?<a href="mailto:info@studiodigregorio.it?subject=Assistenza%20accesso">Assistenza per l’accesso</a>:
     <p className="demo-info">Usa solo file di prova. Ricaricando la pagina, i caricamenti vengono cancellati.</p>}
   </div>
  </div>
 </div>;
}
function Archive({db,account,clients}){
 const [internal,setInternal]=useState(false);
 const studio=account.direzione && internal;
 const folders=studio?studioFolders:clientFolders;
 const [clientId,setId]=useState(account.direzione?(clients[0]?.id||''):account.id);
 const [folder,setFolder]=useState('revisione');
 const [files,setFiles]=useState([]);
 const [notice,setNotice]=useState('');
 const [version,refresh]=useState(0);
 const [busy,setBusy]=useState(false);
 const [loading,setLoading]=useState(false);
 const [updated,setUpdated]=useState('');
 const id=studio?'studio':clientId;
 const path=id+'/'+folder;
 const storage=db.storage.from('documenti');
 useEffect(()=>{
  if(!id)return;
  let active=true;
  setLoading(true);setUpdated('');
  async function load(){
   const all=[];
   try{
    while(active){
     const {data,error}=await db.storage.from('documenti').list(path,{limit:100,offset:all.length,sortBy:{column:'created_at',order:'desc'}});
     if(error)throw error;
     all.push(...data);
     if(data.length<100)break;
    }
    if(active){
     setFiles(all);
     setUpdated(new Date().toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit',second:'2-digit'}));
    }
   }catch{if(active)setNotice('Archivio non disponibile. Riprova.')}
   finally{if(active)setLoading(false)}
  }
  load();
  return ()=>{active=false};
 },[db,id,path,version]);
 function change(set,value){setQuery("");setAdding(false);if(value===folder&&set===setFolder)return;setFiles([]);setNotice('');set(value)}
 async function upload(event){
  event.preventDefault();
  const form=event.currentTarget;
  return saveFile(form.elements.documento.files[0],form);
 }
 async function saveFile(file,form){
  if(!account.direzione||!id||!Object.hasOwn(folders,folder))return false;
  setBusy(true);
  try{
   const bytes=new Uint8Array(await file.slice(0,8).arrayBuffer());
   const formats={'application/pdf':[[37,80,68,70,45],/\.pdf$/i],'image/png':[[137,80,78,71,13,10,26,10],/\.png$/i],'image/jpeg':[[255,216,255],/\.jpe?g$/i]};
   const fmt=formats[file.type];
   if(!fmt||!fmt[1].test(file.name)||!fmt[0].every((v,i)=>bytes[i]===v)||file.size>10485760){
    setNotice('Scegli un PDF, PNG o JPEG valido fino a 10 MB.');return;
   }
   const name=crypto.randomUUID()+'_'+file.name.replace(/[^a-zA-Z0-9._-]/g,'-');
   const {error}=await storage.upload(path+'/'+name,file,{upsert:false,contentType:file.type});
   if(error)throw error;
   form?.reset();setAdding(false);setQuery('');setNotice('Documento caricato.');refresh(v=>v+1);return true;
  }catch{setNotice('Caricamento non riuscito. Verifica il file e la connessione.')}
  finally{setBusy(false)}
 }
 async function download(file){
  setBusy(true);
  try{
   const {data,error}=await storage.download(path+'/'+file.name);
   if(error)throw error;
   const link=document.createElement('a');
   link.href=URL.createObjectURL(data);link.download=file.name.slice(37);link.click();
   setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  }catch{setNotice('Download non riuscito. Riprova.')}
  finally{setBusy(false)}
 }

 const [query,setQuery]=useState('');
 const [adding,setAdding]=useState(false);
 const [ascending,setAscending]=useState(false);
 const rows=files.filter(file=>file.name.slice(37).toLowerCase().includes(query.toLowerCase().trim()));
 if(ascending)rows.reverse();
 const current=studio?{nome:'Archivio dello studio'}:clients.find(c=>c.id===id);
 const destination=[current?.nome,current?.codice].filter(Boolean).join(' · ')+' / '+folders[folder];
 function switchArchive(next){
  if(!account.direzione||busy||next===studio)return;
  setInternal(next);
  setFolder(next?'amministrazione':'revisione');
  setFiles([]);setAdding(false);setNotice('');setQuery('');setAscending(false);
 }
 return <>
  {account.direzione&&<div className="archive-switch" role="group" aria-label="Sezione della direzione">
   <button type="button" disabled={busy} aria-pressed={!studio} onClick={()=>switchArchive(false)}>Documenti clienti</button>
   <button type="button" disabled={busy} aria-pressed={studio} onClick={()=>switchArchive(true)}>Archivio dello studio</button>
  </div>}
  {studio&&<p className="archive-note">Solo la direzione può consultare e caricare i documenti di questo archivio.</p>}
  <div className="cabinet">
  <div className="rail">
   {account.direzione&&!studio&&<label>Cliente<select value={id} disabled={busy} onChange={e=>change(setId,e.target.value)}>{clients.map(c=><option key={c.id} value={c.id}>{c.nome} · {c.codice}</option>)}</select></label>}
   <label className="folder-select">Cartella<select value={folder} disabled={busy} onChange={e=>change(setFolder,e.target.value)}>{Object.entries(folders).map(([v,n])=><option key={v} value={v}>{n}</option>)}</select></label>
   <strong>Cartelle</strong>
   <div>{Object.entries(folders).map(([v,n])=><button key={v} disabled={busy} aria-pressed={folder===v} onClick={()=>change(setFolder,v)}><Icon name="folder"/>{n}</button>)}</div>
  </div>
  <section className="file-pane">
   {!id?<p>Nessun cliente registrato.</p>:<>
   <div className="file-head"><div><small>{studio?'Archivio dello studio':account.direzione?[current?.nome,current?.codice].filter(Boolean).join(' · '):'I miei documenti'}</small><h2 key={path}>{folders[folder]}</h2></div>
   {account.direzione&&<button className="action" aria-expanded={adding} disabled={busy} onClick={()=>setAdding(!adding)}>{!adding&&<Icon name="upload"/>}{adding?'Annulla':'Carica documento'}</button>}</div>
   {account.direzione&&adding&&<form key={path} onSubmit={upload}>
    <Scanner destination={destination} save={saveFile} busy={busy}/>
    <label>Destinazione · {destination}<input name="documento" type="file" accept=".pdf,.png,.jpeg,.jpg" required disabled={busy}/></label>
    <p>PDF, PNG o JPEG · massimo 10 MB</p><button className="action" disabled={busy}>{busy?'Caricamento…':'Conferma caricamento'}</button>
   </form>}
   <div className="tools">
    <div className="doc-search"><Icon name="search"/><input type="search" aria-label="Cerca nella cartella" placeholder="Cerca per nome" value={query} onChange={e=>setQuery(e.target.value)}/></div>
    <button className="doc-refresh" type="button" aria-label="Aggiorna elenco documenti" title="Aggiorna elenco documenti" aria-busy={loading} disabled={busy||loading} onClick={()=>{setNotice('');refresh(v=>v+1)}}><Icon name="refresh"/><span>Aggiorna</span></button>
   </div>
   <div className="doc-summary" role="status">
    <span>{loading?'Aggiornamento…':query.trim()?rows.length+' di '+files.length+' documenti':files.length===1?'1 documento':files.length+' documenti'}</span>
    {updated&&!loading&&<span>Aggiornato alle {updated}</span>}
   </div>
   {notice&&<p className="doc-notice" role="status">{notice}</p>}
   {rows.length>0?<table aria-label={folders[folder]} aria-busy={loading}>
    <thead><tr><th>Documento</th><th aria-sort={ascending?'ascending':'descending'}><button onClick={()=>setAscending(!ascending)}>Data {ascending?'↑':'↓'}</button></th><th>Azioni</th></tr></thead>
    <tbody>{rows.map(file=>{
     const name=file.name.slice(37);
     const ext=name.split('.').pop().toLowerCase();
     return <tr key={file.name}>
      <td><div className="doc-name"><span className="doc-type" data-pdf={ext==='pdf'} aria-hidden="true">{ext==='jpeg'?'jpg':ext.slice(0,3)}</span><span>{name}</span></div></td>
      <td>{new Date(file.created_at).toLocaleDateString('it-IT')}</td>
      <td><button className="doc-download" disabled={busy} aria-label={'Scarica '+name} onClick={()=>download(file)}><Icon name="download"/>Scarica</button></td>
     </tr>
    })}</tbody>
   </table>:!loading&&updated&&<div className="doc-empty"><Icon name="folder"/>
    <strong>{query.trim()?'Nessun risultato':'Cartella vuota'}</strong>
    {query.trim()?<button onClick={()=>setQuery('')}>Mostra tutti i documenti</button>:<span>{account.direzione?'Usa “Carica documento” per aggiungere il primo file.':'Qui troverai i documenti condivisi dallo studio.'}</span>}
   </div>}
   </>}
  </section>
 </div></>
}
