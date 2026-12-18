import fs from 'node:fs';
const LIVE='https://www.syntecho.com', LOCAL='http://localhost:3211';
const sm = await fetch(LOCAL+'/sitemap.xml').then(r=>r.text());
const paths=[...new Set([...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname))];
const strip = h => h.replace(/<script[\s\S]*?<\/script>/gi,' ').replace(/<style[\s\S]*?<\/style>/gi,' ').replace(/<(header|footer|nav)\b[\s\S]*?<\/\1>/gi,' ')
  .replace(/<br\s*\/?>/gi,' ').replace(/<\/(p|h\d|li|div|span|a|button|dt|dd|td|th|label)>/gi,'\n').replace(/<[^>]+>/g,' ')
  .replace(/&#x27;|&#39;|&apos;|’|‘/g,"'").replace(/&quot;|“|”/g,'"').replace(/&amp;/g,'&').replace(/&nbsp;|&#160;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/—|–/g,'-');
const units = t => [...new Set(t.split(/\n|(?<=[.!?])\s+/).map(s=>s.replace(/\s+/g,' ').trim()).filter(s=>s.split(' ').length>=3))];
const loose = s => s.toLowerCase().replace(/[^a-z0-9$%]+/g,' ').replace(/\b(and|the|a)\b/g,' ').replace(/\s+/g,' ').trim();
const res=[]; let i=0;
async function work(){ while(i<paths.length){ const p=paths[i++];
  try{ const [ra,rb]=await Promise.all([LIVE,LOCAL].map(o=>fetch(o+p,{redirect:'follow'})));
    const a=strip(await ra.text()), b=strip(await rb.text());
    const fb=b.replace(/\s+/g,' '), lb=loose(b);
    const A=units(a); const lost=A.filter(s=>!fb.includes(s)); const reworded=lost.filter(s=>!lb.includes(loose(s)));
    res.push({p,live:ra.status,local:rb.status,total:A.length,lost:lost.length,reworded});
  }catch(e){res.push({p,err:String(e)})} } }
await Promise.all([work(),work(),work(),work()]);
fs.writeFileSync('scripts/.cache/sitetext.json',JSON.stringify(res,null,1));
const bad=res.filter(r=>r.reworded?.length);
console.log('pages',res.length,'errors',res.filter(r=>r.err).length,'live!=200',res.filter(r=>r.live!==200).length);
console.log('pages with only case/punct diffs',res.filter(r=>r.lost&&!r.reworded.length).length,'pages with reworded/missing',bad.length);
bad.sort((x,y)=>y.reworded.length-x.reworded.length).forEach(r=>console.log(r.reworded.length,r.p));
