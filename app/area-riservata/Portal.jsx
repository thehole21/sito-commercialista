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
 if(demoUser)return <article className="demo">
  <small>Demo locale · Solo file di prova</small>
  <div className="portal-head"><h1>{demoUser.direzione?'Direzione':'Buongiorno, '+demoUser.nome}</h1>
   <button className="action" onClick={()=>setDemoUser(null)}>Cambia accesso</button>
  </div>
  <p>I caricamenti restano nella pagina fino al ricaricamento o all’uscita dal portale.</p>
  <Archive key={demoUser.id} db={demo} account={demoUser} clients={customers}/>
 </article>;
 if(account) return <article>
  <div className="portal-head"><h1>{manager?'Direzione':'Buongiorno, '+account.nome}</h1>
   <button className="action" onClick={()=>{setAccount(null);setClients([]);db.auth.signOut({scope:'local'});window.location.reload()}}>Esci</button>
  </div>
  <Archive db={db} account={account} clients={clients}/>
 </article>;
 return <article className="split login">
  <div><img width="400" height="76" src="https://www.studiodigregorio.it/wordpress/wp-content/uploads/2015/05/logo-studio-di-gregorio11.png" alt="Studio Di Gregorio & Associati"/>
   <h1>{manager?'Accesso direzione':'I tuoi documenti, in un solo posto.'}</h1>
   <p>{manager?'Seleziona un cliente e organizza i documenti da condividere.':'Consulta le dichiarazioni, controlla i bilanci e scarica i documenti che lo studio ha preparato per te.'}</p>
  </div>
  <div><section className="try"><h2>Esplora la demo</h2>
   <p>Usa un profilo fittizio senza password.</p>
   <button className="action" onClick={()=>setDemoUser({id:"staff",direzione:true})}>Entra come direzione</button>
   {customers.map(c=><button type="button" className="pick" key={c.id} onClick={()=>setDemoUser(c)}>Cliente · {c.nome} ↗</button>)}
  </section>{db&&<form onSubmit={login}>
   <div className="modes">{['Cliente','Direzione'].map((name,i)=><button type="button" disabled={busy} key={name} aria-pressed={manager===Boolean(i)} onClick={()=>{setManager(Boolean(i));setMessage('')}}>{name}</button>)}</div>
   <label>Email<input type="email" autoComplete="username" name="email" required disabled={!db}/></label>
   <label>Password<input type="password" autoComplete="current-password" name="password" required disabled={!db}/></label>
   <button className="action" disabled={busy||!db}>{busy?'Accesso in corso…':'Accedi'}</button>
   <p role="status">{db?message:'Il portale è in fase di attivazione.'}</p>
   <a href="mailto:info@studiodigregorio.it?subject=Accesso%20area%20riservata">Assistenza per l’accesso</a>
  </form>}</div>
 </article>
}

function Archive({db,account,clients}){
 const [id,setId]=useState(account.direzione?'':account.id);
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
 function change(set,value){setFiles([]);setNotice('');set(value)}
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
   form.reset();setNotice('Documento caricato.');refresh(v=>v+1);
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
 return <div className="archive">
  {account.direzione&&<label>Cliente<select disabled={busy} value={id} onChange={e=>change(setId,e.target.value)}><option value="">Seleziona cliente</option>{clients.map(c=><option key={c.id} value={c.id}>{c.nome} · {c.codice}</option>)}</select></label>}
  {id&&<><label>Cartella<select value={folder} disabled={busy} onChange={e=>change(setFolder,e.target.value)}>{Object.entries(folders).map(([v,n])=><option key={v} value={v}>{n}</option>)}</select></label>
  {account.direzione&&<form key={path} onSubmit={upload}><label>Documento · PDF, PNG o JPEG fino a 10 MB<input type="file" name="documento" accept=".png,.jpeg,.jpg,.pdf" required disabled={busy}/></label><button className="action" disabled={busy}>Carica in {folders[folder]}</button></form>}
  <p role="status">{notice}</p><h2>{folders[folder]}</h2>
  {loading?<p>Caricamento…</p>:files.length?files.map(file=><button type="button" className="document" key={file.name} disabled={busy} onClick={()=>download(file)}><span>{file.name.slice(37)}</span> {new Date(file.created_at).toLocaleDateString('it-IT')} · Scarica ↓</button>):!notice&&<p>Questa cartella è vuota.</p>}
  </>}
 </div>
}