import {useEffect,useMemo,useRef,useState} from 'react';
import {makePdf} from './pdf';

async function photograph(file) {
  const img = new Image();
  img.src = URL.createObjectURL(file);
  const canvas = document.createElement('canvas');
  try {
    await img.decode();
    const scale = Math.min(1,1800/Math.max(img.naturalWidth,img.naturalHeight));
    const width = canvas.width = Math.round(img.naturalWidth*scale);
    const height = canvas.height = Math.round(img.naturalHeight*scale);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'white';
    ctx.fillRect(0,0,width,height);
    ctx.drawImage(img,0,0,width,height);
    const blob = await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',0.82));
    if(blob?.type!=='image/jpeg') throw Error();
    return {blob,width,height};
  } finally {
    URL.revokeObjectURL(img.src);
    canvas.width = canvas.height = 0;
  }
}

function Preview({blob,index}) {
  const ref = useRef(null);
  useEffect(()=>{
    const url = URL.createObjectURL(blob);
    ref.current.src = url;
    return ()=>URL.revokeObjectURL(url);
  },[blob]);
  return <img ref={ref} alt={'Pagina '+(index+1)}/>;
}

export default function Scanner({destination,save,busy}) {
  const dialog = useRef(null), camera = useRef(null), gallery = useRef(null);
  const [pages,setPages] = useState([]);
  const [working,setWorking] = useState(false);
  const [error,setError] = useState('');
  const [name,setName] = useState('Scansione-'+new Date().toISOString().slice(0,10));
  const pdf = useMemo(()=>pages.length ? makePdf(pages) : null,[pages]);
  const locked = working || busy;
  const tooBig = pdf?.size>10485760;
  async function add(event) {
    const files = Array.from(event.target.files);
    event.target.value = '';
    setWorking(true);
    setError('');
    try {
      for(const file of files) {
        const page = await photograph(file);
        setPages(prev=>[...prev,page]);
      }
    } catch {
      setError('Foto non leggibile. Riprova con una foto JPEG o PNG.');
    } finally { setWorking(false); }
  }
  function move(i,j) {
    const next = [...pages];
    next.splice(j,0,next.splice(i,1)[0]);
    setPages(next);
  }
  function close(){
    if(locked || (pages.length && !window.confirm('Eliminare le pagine acquisite?'))) return;
    dialog.current.close();
    setPages([]);
    setError('');
  }
  async function send(){
    const file = new File([pdf],name.trim().replace(/\.pdf$/i,'')+'.pdf',{type:'application/pdf'});
    if(!await save(file)) setError('Invio non riuscito. Controlla la connessione e riprova.');
  }
  return <>
    <button className="scan-open" type="button" disabled={busy} onClick={()=>{dialog.current.showModal();camera.current.click()}}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M2 7h5l2-3h6l2 3h5v13H2Z"/><circle cx="12" cy="13" r="4"/></svg>Scanner
    </button>
    <dialog className="scan" ref={dialog} aria-label="Scanner PDF" onCancel={e=>{e.preventDefault();close()}} onKeyDown={e=>{if(e.key==='Enter' && e.target.tagName==='INPUT')e.preventDefault()}}>
      <input hidden ref={camera} type="file" accept="image/*" capture="environment" onChange={add}/>
      <input hidden ref={gallery} type="file" accept="image/*" multiple onChange={add}/>
      <header><strong>Scanner PDF</strong><button type="button" disabled={locked} onClick={close}>Chiudi</button></header>
      <p>{destination}</p>
      <div className="scan-buttons">
        <button type="button" disabled={locked||tooBig} onClick={()=>camera.current.click()}>+ Scatta foto</button>
        <button type="button" disabled={locked||tooBig} onClick={()=>gallery.current.click()}>Galleria</button>
      </div>
      <ol>{pages.map((page,i)=><li key={i}>
        <Preview blob={page.blob} index={i}/>
        <div>Pagina {i+1}
          <div className="scan-buttons">
            <button type="button" aria-label="Sposta prima" disabled={locked||!i} onClick={()=>move(i,i-1)}>↑</button>
            <button type="button" aria-label="Sposta dopo" disabled={locked||i===pages.length-1} onClick={()=>move(i,i+1)}>↓</button>
            <button type="button" disabled={locked} onClick={()=>setPages(pages.filter(p=>p!==page))}>Elimina</button>
          </div>
        </div>
      </li>)}</ol>
      <label>Nome PDF<input value={name} disabled={locked} maxLength={90} onChange={e=>setName(e.target.value)}/></label>
      <p role="status">{working?'Preparazione foto…':tooBig?'Oltre 10 MB. Rimuovi alcune pagine e crea due PDF.':error}</p>
      <button className="action" type="button" disabled={locked||!pdf||tooBig||!name.trim()} onClick={send}>{busy?'Invio…':'Carica PDF'+(pdf?' · '+Math.ceil(pdf.size/1024)+' KB':'')}</button>
    </dialog>
  </>;
}