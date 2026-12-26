/* Email sign-ups for the tools (aakarsh.design). One endpoint, one D1 table (workers/subscribe.sql).
   Setup: create a D1 database, run subscribe.sql on it, create a Worker from this file, bind the database as DB,
   then set SUBSCRIBE_URL in js/data.js to the Worker's URL.
   Only accepts POST from the site itself. It stores the email, where it came from, the time and the wording the
   person agreed to. A hidden field catches bots. To export: Cloudflare dashboard → D1 → your database → Console →
   SELECT email, source, created_at FROM subscribers; */
const ALLOW=['https://aakarsh.design','http://localhost:8765','http://localhost:8125'];
const CONSENT='v1: occasional emails about new tools, unsubscribe any time';
export default {
 async fetch(req,env){
  const origin=req.headers.get('origin')||'';
  const cors={'access-control-allow-origin':ALLOW.includes(origin)?origin:ALLOW[0],'access-control-allow-methods':'POST','access-control-allow-headers':'content-type','vary':'origin'};
  const out=(b,s=200)=>new Response(JSON.stringify(b),{status:s,headers:{...cors,'content-type':'application/json'}});
  if(req.method==='OPTIONS')return new Response(null,{headers:cors});
  if(req.method!=='POST')return out({error:'Only POST'},405);
  if(!ALLOW.includes(origin))return out({error:'Not allowed'},403);
  let b;try{b=await req.json()}catch(_){return out({error:'Bad request'},400)}
  if(b.website)return out({ok:true});            // honeypot: bots fill this in, people never see it
  const email=String(b.email||'').trim().toLowerCase();
  if(email.length>254||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return out({error:'Bad email'},400);
  const source=String(b.source||'').replace(/[^a-z0-9-]/gi,'').slice(0,40)||'site';
  await env.DB.prepare('INSERT OR IGNORE INTO subscribers (email, source, consent) VALUES (?, ?, ?)').bind(email,source,CONSENT).run();
  return out({ok:true});                          // same answer whether or not it was already there
 }
};
