// Binary streams stay in Blobs. PDF offsets are byte counts, never character indices.
export function makePdf(pages) {
  const parts = [], offsets = [0];
  let size = 0;
  function append(value) {
    const blob = value instanceof Blob ? value : new Blob([value]);
    parts.push(blob);
    size += blob.size;
  }
  function object(id, value, stream) {
    offsets[id] = size;
    append(id+' 0 obj\n<< '+value+(stream?' /Length '+stream.size:'')+' >>\n');
    if (stream) {
      append('stream\n');
      append(stream);
      append('\nendstream\n');
    }
    append('endobj\n');
  }
  append('%PDF-1.4\n%âãÏÓ\n');
  object(1,'/Type /Catalog /Pages 2 0 R');
  object(2,'/Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+']');
  pages.forEach(({width,height,blob},i)=>{
    const id = 3+i*3;
    const [w,h] = width>height ? [842,595] : [595,842];
    const scale = Math.min(w/width,h/height);
    const x = Math.round(width*scale), y = Math.round(height*scale);
    object(id,'/Type /Page /Parent 2 0 R /MediaBox [0 0 '+w+' '+h+'] /Resources << /XObject << /Photo '+(id+1)+' 0 R >> >> /Contents '+(id+2)+' 0 R');
    object(id+1,'/Type /XObject /Subtype /Image /Width '+width+' /Height '+height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode',blob);
    object(id+2,'',new Blob(['q '+x+' 0 0 '+y+' '+(w-x)/2+' '+(h-y)/2+' cm /Photo Do Q']));
  });
  const start = size;
  append('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
  offsets.slice(1).forEach(n=>append(String(n).padStart(10,'0')+' 00000 n \n'));
  append('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n');
  return new Blob(parts,{type:'application/pdf'});
}