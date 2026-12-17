export const customers=[
 {id:'alba',nome:'Alba Design Srl',codice:'D01'},
 {id:'luca',nome:'Luca Ferri',codice:'D02'},
 {id:'nora',nome:'Nora Verde',codice:'D03'}
];

function samplePdf(title,customer){
 const content='BT /F1 17 Tf 48 750 Td (STUDIO DI GREGORIO - DEMO) Tj 0 -52 Td ('+title+') Tj 0 -30 Td ('+customer+') Tj 0 -60 Td /F1 12 Tf (Documento fittizio per la prova del portale.) Tj ET';
 const parts=[
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  '<< /Length '+content.length+' >>\nstream\n'+content+'\nendstream'
 ];
 let pdf='%PDF-1.4\n';
 let table='xref\n0 6\n0000000000 65535 f \n';
 parts.forEach((part,i)=>{
  table+=String(pdf.length).padStart(10,'0')+' 00000 n \n';
  pdf+=(i+1)+' 0 obj\n'+part+'\nendobj\n';
 });
 return new Blob([pdf+table+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+pdf.length+'\n%%EOF'],{type:'application/pdf'});
}

export function createDemo(){
 const files=new Map();
 function add(path,blob,date=new Date().toISOString()){
  files.set(path,{name:path.split('/').pop(),created_at:date,blob});
 }
 for(const customer of customers){
  for(const [folder,title] of Object.entries({revisione:'Revisione contabile',redditi:'Dichiarazione redditi',bilanci:'Bilancio',versamenti:'F24',iva:'Prospetto IVA',personale:'Riepilogo paghe',societa:'Verbale assemblea',altro:'Comunicazione'})){
   add(customer.id+'/'+folder+'/'+'0'.repeat(36)+'_'+title+' - '+customer.codice+'.pdf',samplePdf(title,customer.nome),'2026-10-12T10:00:00Z');
  }
 }
 for(const [folder,title] of Object.entries({amministrazione:'Riepilogo amministrativo',contratti:'Contratto di fornitura',fatture:'Spese di sede',personale:'Piano ferie',verbali:'Riunione di studio',procedure:'Procedura di archiviazione'})){
  add('studio/'+folder+'/'+'0'.repeat(36)+'_'+title+'.pdf',samplePdf(title,'Studio Di Gregorio'),'2026-10-12T10:00:00Z');
 }
 const bucket={
  async list(path,{offset,limit}){
   const data=Array.from(files).filter(([key])=>key.startsWith(path+'/')).reverse().slice(offset,offset+limit).map(([,file])=>file);
   return {data};
  },
  async upload(path,file){add(path,file);return {error:null}},
  async download(path){return {data:files.get(path)?.blob}}
 };
 return {storage:{from:()=>bucket}};
}