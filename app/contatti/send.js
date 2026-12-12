'use server';
export async function send(data){
 const [name,email,subject,message]=['name','email','subject','message'].map(k=>String(data.get(k)||'').trim());
 if(!name||name.length>90||email.length>200||!/^\S+@[^\s@]+\.[^\s@]+$/.test(email)||subject.length>120||message.length>900||/[\r\n]/.test(subject+email))return false;
 if(!process.env.RESEND_API_KEY||!process.env.CONTACT_FROM)return false;
 const response=await fetch('https://api.resend.com/emails',{
  method:'POST',
  headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},
  body:JSON.stringify({from:process.env.CONTACT_FROM,to:['info@studiodigregorio.it'],reply_to:email,subject:subject||'Nuovo contatto',text:[name,email,message].join('\n')})
 });
 return response.ok;
}