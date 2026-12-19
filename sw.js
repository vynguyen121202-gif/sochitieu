/* Mở app khi không có mạng (Vy 19/12/2026).
   Chỉ giữ bản sao của TRANG APP (html, js, css, ảnh nền, phông chữ). Không chứa và không đụng tới sổ: sổ nằm ở localStorage.
   - Có mạng: luôn hỏi bản mới trước, nên vừa đẩy bản mới là điện thoại nhận được như cũ.
   - Mất mạng, hoặc mạng quá 4 giây không trả lời: mở bản đã giữ.
   - Bản mới chỉ thay bản cũ khi đã tải ĐỦ js + css của nó, nên không bao giờ giữ nửa cũ nửa mới. */
const KHO='sochi-trang', PHONG='sochi-phong', CHO=4000;
const GOC=new URL('./',self.location).href;
const ANH=['Background app.jpg','Background dark.jpg'].map(x=>new URL(x,GOC).href);
/* app.js?v=N, style.css?v=N ghi trong trang */
function tepCua(html){
  return [...html.matchAll(/(?:src|href)="((?:app\.js|style\.css)\?v=\d+)"/g)].map(m=>new URL(m[1],GOC).href);
}
async function giuTrang(res){
  const html=await res.clone().text(), moi=tepCua(html);
  if(moi.length<2)return;                       /* trang đăng nhập wifi công cộng… không phải app: bỏ qua */
  const kho=await caches.open(KHO);
  for(const u of moi){ if(await kho.match(u))continue;
    const r=await fetch(u); if(!r.ok)return; await kho.put(u,r); }
  const cu=await kho.match(GOC), giu=new Set(moi.concat(cu?tepCua(await cu.text()):[]));
  await kho.put(GOC,new Response(html,{headers:{'Content-Type':'text/html; charset=utf-8'}}));
  /* giữ bản mới + đúng một bản liền trước (trang đang mở có thể còn dùng), dọn phần cũ hơn */
  for(const r of await kho.keys())if(/(app\.js|style\.css)\?v=/.test(r.url)&&!giu.has(r.url))await kho.delete(r);
}
async function giuAnh(){ const kho=await caches.open(KHO);
  await Promise.all(ANH.map(async u=>{ if(!await kho.match(u)){const r=await fetch(u); if(r.ok)await kho.put(u,r);} })); }
async function giuPhong(){
  const html=await (await fetch(GOC,{cache:'no-cache'})).text();
  const m=html.match(/https:\/\/fonts\.googleapis\.com\/css2[^"]+/); if(!m)return;
  const kho=await caches.open(PHONG), u=m[0].replace(/&amp;/g,'&'), r=await fetch(u); if(!r.ok)return;
  const css=await r.clone().text(); await kho.put(u,r);
  await Promise.all([...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)].map(async x=>{
    if(!await kho.match(x[1])){const f=await fetch(x[1]); if(f.ok)await kho.put(x[1],f);} }));
}
self.addEventListener('install',e=>{ self.skipWaiting();
  e.waitUntil((async()=>{
    const r=await fetch(GOC,{cache:'no-cache'}); if(!r.ok)throw new Error('khong tai duoc trang');
    await giuTrang(r); await Promise.allSettled([giuAnh(),giuPhong()]); })()); });
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));

function moTrang(e){
  const mang=fetch(GOC,{cache:'no-cache'}).then(r=>{ if(!r.ok)throw new Error('loi '+r.status); return r; });
  e.waitUntil(mang.then(r=>giuTrang(r.clone())).catch(()=>{}));
  const doi=new Promise((_,x)=>setTimeout(()=>x(new Error('cham')),CHO));
  return Promise.race([mang.then(r=>r.clone()),doi]).catch(async()=>{
    const cu=await (await caches.open(KHO)).match(GOC); return cu||mang; });
}
async function tuKho(kho,rq){
  const c=await caches.open(kho), cu=await c.match(rq.url); if(cu)return cu;
  const r=await fetch(rq); if(r.ok)await c.put(rq.url,r.clone()); return r;
}
self.addEventListener('fetch',e=>{
  const rq=e.request; if(rq.method!=='GET')return;
  const u=new URL(rq.url);
  if(rq.mode==='navigate'){ if(u.origin+u.pathname===GOC||u.origin+u.pathname===GOC+'index.html')e.respondWith(moTrang(e)); return; }
  if(u.href.startsWith(GOC)&&(/\/(app\.js|style\.css)$/.test(u.pathname)&&u.search||ANH.includes(u.href))){e.respondWith(tuKho(KHO,rq));return;}
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com')e.respondWith(tuKho(PHONG,rq));
});
