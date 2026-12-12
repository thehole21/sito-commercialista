'use client';
import {useState,useEffect} from 'react';
import {customers,createDemo} from './demo';
import {createClient} from '@supabase/supabase-js';

const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const folders={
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
   <button onClick={logout}>{demoUser?'Cambia profilo':'Esci'}</button>
  </div>
  <Archive key={user.id} db={demoUser?demo:db} account={user} clients={demoUser?customers:clients}/>
  {demoUser&&<p className="demo-note">Solo documenti di prova. I file restano disponibili cambiando profilo e si cancellano al ricaricamento della pagina.</p>}
 </div>;
 return <div className="access"><div className="access-panel">
  <small>Studio Di Gregorio & Associati</small><h1>Area riservata</h1>
  {db?<form onSubmit={login}>
   <div className="modes">{['Cliente','Direzione'].map((name,i)=><button type="button" disabled={busy} key={name} aria-pressed={manager===Boolean(i)} onClick={()=>{setManager(Boolean(i));setMessage('')}}>{name}</button>)}</div>
   <label>Email<input type="email" autoComplete="username" name="email" required disabled={!db}/></label>
   <label>Password<input type="password" autoComplete="current-password" name="password" required disabled={!db}/></label>
   <button className="action" disabled={busy||!db}>{busy?'Accesso in corso…':'Accedi'}</button>
   <p role="status">{db?message:'Il portale è in fase di attivazione.'}</p>
   <a href="mailto:info@studiodigregorio.it?subject=Accesso%20area%20riservata">Assistenza per l’accesso</a>
  </form>:<>
   <p>Demo locale · Scegli il tuo profilo di prova.</p>
   <div className="modes">{['Cliente','Direzione'].map((name,i)=><button key={name} aria-pressed={manager===Boolean(i)} onClick={()=>setManager(Boolean(i))}>{name}</button>)}</div>
   {manager?<p>Gestisci le cartelle dei clienti e carica i documenti da condividere.</p>:
   <label>Profilo cliente<select value={selected} onChange={e=>setSelected(e.target.value)}>{customers.map(c=><option key={c.id} value={c.id}>{c.nome}</option>)}</select></label>}
   <button className="action" onClick={()=>setDemoUser(manager?{id:'staff',direzione:true}:customers.find(c=>c.id===selected))}>{manager?'Apri gestione clienti':'Apri il mio archivio'}</button>
  </>}
 </div></div>
}

function Archive({db,account,clients}){
 const [id,setId]=useState(account.direzione?(clients[0]?.id||''):account.id);
 const [folder,setFolder]=useState('revisione');
 const [files,setFiles]=useState([]);
 const [notice,setNotice]=useState('');
 const [version,refresh]=useState(0);
 const [busy,setBusy]=useState(false);
 const [loading,setLoading]=useState(false);
 const path=id+'/'+folder;
 const storage=db.storage.from('documenti');
 useEffect(()=>{
  if(!id)return;
  let active=true;
  setLoading(true);
  async function load(){
   const all=[];
   try{
    while(active){
     const {data,error}=await db.storage.from('documenti').list(path,{limit:100,offset:all.length,sortBy:{column:'created_at',order:'desc'}});
     if(error)throw error;
     all.push(...data);
     if(data.length<100)break;
    }
    if(active)setFiles(all);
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
  const file=form.elements.documento.files[0];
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
   form.reset();setAdding(false);setQuery('');setNotice('Documento caricato.');refresh(v=>v+1);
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
 const current=clients.find(c=>c.id===id);
 return <div className="cabinet">
  <div className="rail">
   {account.direzione&&<label>Cliente<select value={id} disabled={busy} onChange={e=>change(setId,e.target.value)}>{clients.map(c=><option key={c.id} value={c.id}>{c.nome} · {c.codice}</option>)}</select></label>}
   <strong>Cartelle</strong>
   <div>{Object.entries(folders).map(([v,n])=><button key={v} disabled={busy} aria-pressed={folder===v} onClick={()=>change(setFolder,v)}>{n}</button>)}</div>
  </div>
  <section className="file-pane">
   {!id?<p>Nessun cliente registrato.</p>:<>
   <div className="file-head"><div><small>{current?.nome||account.nome}</small><h2>{folders[folder]}</h2></div>
   {account.direzione&&<button className="action" aria-expanded={adding} disabled={busy} onClick={()=>setAdding(!adding)}>{adding?'Annulla':'+ Carica documento'}</button>}</div>
   {account.direzione&&adding&&<form key={path} onSubmit={upload}>
    <label>Destinazione · {current?.nome} / {folders[folder]}<input name="documento" type="file" accept=".pdf,.png,.jpeg,.jpg" required disabled={busy}/></label>
    <p>PDF, PNG o JPEG · massimo 10 MB</p><button className="action" disabled={busy}>{busy?'Caricamento…':'Conferma caricamento'}</button>
   </form>}
   <div className="tools"><input type="search" aria-label="Cerca nella cartella" placeholder="Cerca nella cartella…" value={query} onChange={e=>setQuery(e.target.value)}/>
    <button disabled={busy||loading} onClick={()=>{setNotice('');refresh(v=>v+1)}}>Aggiorna</button></div>
   <p role="status">{notice}</p>
   <table><thead><tr><th>Documento</th><th><button onClick={()=>setAscending(!ascending)}>Data {ascending?'↑':'↓'}</button></th><th>Azioni</th></tr></thead>
    <tbody>{rows.map(file=><tr key={file.name}><td>{file.name.slice(37)}</td><td>{new Date(file.created_at).toLocaleDateString('it-IT')}</td><td><button disabled={busy} aria-label={'Scarica '+file.name.slice(37)} onClick={()=>download(file)}>Scarica</button></td></tr>)}</tbody>
   </table>
   <p className="count">{loading?'Caricamento…':rows.length?rows.length===1?'1 documento':rows.length+' documenti':query?'Nessun risultato':'Nessun documento disponibile'}</p>
   </>}
  </section>
 </div>
}
