/* Đợt 25 (Vy duyệt phác thảo 38, 19/12/2026, v=65): đồng bộ Google Drive. Drive GIẢ trong bộ nhớ, hai máy giả A và B. Số liệu GIẢ. */
const fs=require('fs'), path=require('path'), vm=require('vm');
let code=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
code=code.slice(0,code.indexOf("try{\n  const mf=")).replace(/const GG_ID='[^']*'/,"const GG_ID='ma-gia'");
code+="\nglobalThis.__E=s=>eval(s);";
let gio=new Date('2026-12-19T10:00:00').getTime(), loi=0, so=0;
const ok=(dk,t,them)=>{if(dk)console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+(them?'\n      → '+them:''));}};
const eq=(a,b,t)=>ok(JSON.stringify(a)===JSON.stringify(b),t,'được '+JSON.stringify(a)+', cần '+JSON.stringify(b));
/* ---------- Drive giả ---------- */
const D={ds:[],goi:[],mang:true,hetHan:false,truocGhi:null};
const tra=(s,o)=>({ok:s<400,status:s,json:async()=>o,text:async()=>typeof o==='string'?o:JSON.stringify(o)});
const md5=x=>require('crypto').createHash('md5').update(x).digest('hex');
const ra=f=>({id:f.id,md5Checksum:md5(f.than||''),modifiedTime:new Date(f.luc).toISOString(),parents:f.parents,appProperties:f.appProperties||{}});
async function driveGia(url,o){
  o=o||{}; const u=new URL(url), p=u.pathname, m=o.method||'GET'; D.goi.push(m+' '+p);
  if(!D.mang)throw new TypeError('mang');
  if(D.hetHan||!/^Bearer tok/.test((o.headers||{}).Authorization||''))return tra(401,{});
  if(p==='/drive/v3/about')return tra(200,{user:{emailAddress:D.em||'vy.mau@gmail.com'}});
  if(p==='/drive/v3/files'&&m==='GET'){const q=u.searchParams.get('q'), n=(q.match(/name='([^']+)'/)||[])[1];
    let x=D.ds.filter(f=>!f.trashed&&(n?f.name===n:(f.appProperties||{}).ban==='1')).sort((a,b)=>b.luc-a.luc); return tra(200,{files:x.map(ra)});}
  if(p==='/drive/v3/files'&&m==='POST'){const f=Object.assign({id:'f'+(++so),luc:gio},JSON.parse(o.body));D.ds.push(f);return tra(200,ra(f));}
  let x=p.match(/^\/drive\/v3\/files\/([^/]+)\/copy$/); const tim=i=>D.ds.find(f=>f.id===i);
  if(x){const f=Object.assign({},tim(x[1]),{id:'f'+(++so),luc:gio},JSON.parse(o.body));D.ds.push(f);return tra(200,ra(f));}
  x=p.match(/^\/drive\/v3\/files\/([^/]+)$/);
  if(x&&m==='PATCH'){Object.assign(tim(x[1]),JSON.parse(o.body));return tra(200,{});}
  if(x)return tra(200,tim(x[1]).than);
  x=p.match(/^\/upload\/drive\/v3\/files(?:\/([^/]+))?$/);
  if(x){const v=o.headers['Content-Type'].split('boundary=')[1], pp=o.body.split('--'+v), than=i=>pp[i].slice(pp[i].indexOf('\r\n\r\n')+4,-2), meta=JSON.parse(than(1));
    if(D.truocGhi){const f=D.truocGhi;D.truocGhi=null;f();}
    let f=x[1]&&tim(x[1]); if(!f){f={id:'f'+(++so)};D.ds.push(f);} Object.assign(f,meta,{than:than(2),luc:gio,appProperties:Object.assign({},f.appProperties,meta.appProperties)});return tra(200,ra(f));}
  return tra(404,{});
}
/* ---------- máy giả ---------- */
function may(kho){
  kho=kho||{}; const els={}, el=()=>({innerHTML:'',querySelector:()=>null,appendChild(){},remove(){},style:{},dataset:{},setAttribute(){},getAttribute(){return '0';},classList:{toggle(){},add(){},remove(){},contains(){return false;}}});
  const R=Date; class FD extends R{constructor(...a){if(!a.length)super(gio);else super(...a);} static now(){return gio;}}
  const st=k=>({getItem:x=>x in k?k[x]:null,setItem(x,v){k[x]=String(v);},removeItem(x){delete k[x];}});
  const nav={onLine:true}, loc={origin:'https://vi-du.github.io',pathname:'/so/',hash:'',di:'',assign(u){this.di=u;}};
  const c={console,Intl,Date:FD,Math,JSON,Object,Array,String,Number,Set,URL,isNaN,parseInt,parseFloat,fetch:driveGia,AbortSignal,encodeURIComponent,decodeURIComponent,
    setTimeout:()=>0,clearTimeout(){},requestAnimationFrame:()=>0,localStorage:st(kho),sessionStorage:st({}),navigator:nav,location:loc,history:{replaceState(){loc.hash='';}},
    confirm:()=>true,prompt:()=>null,document:{getElementById:i=>els[i]||(els[i]=el()),createElement:el,querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},head:el(),body:el(),documentElement:el()}};
  c.window=c;c.globalThis=c;c.matchMedia=()=>({matches:false,addEventListener(){}});c.scrollTo=()=>{};c.scrollBy=()=>{};c.addEventListener=()=>{};
  vm.createContext(c);vm.runInContext(code,c,{filename:'app.js'});
  const E=c.__E; return {E,kho,nav,loc,n:()=>E('DB.txns.length'),ten:()=>E('DB.txns.map(t=>t.n).join()'),
    mo:async()=>{await E('load()');E('ggMo();render()');},
    /* Google trả mã về đúng cách: cùng state */
    dn:async(tk,quyen)=>{E('ggXin()');const s=new URL(loc.di).searchParams.get('state');loc.hash='#state='+s+'&access_token='+(tk||'tok1')+'&expires_in=3600&scope='+encodeURIComponent(quyen||'https://www.googleapis.com/auth/drive.file');E('ggMo()');},
    them:(n,a)=>{E("DB.txns.push({id:"+(++so*1000)+",d:'2026-12-19',t:'chi',a:"+a+",c:'an',s:'bidv',n:'"+n+"'});save();ghiNgay()");},
    dong:async()=>{await E('ggDong(true)');},tt:()=>E('GG?ggTrangThai().join("|"):"-"'),hop:()=>E('ggHop?khoiGGHop(ggHop):""')};
}
const sinh=()=>({v:16,txns:[{id:1,d:'2026-12-01',t:'chi',a:30000,c:'an',s:'bidv',n:'Phở'}],debts:[],budgets:{an:1000000},bm:{},goals:[],fixedItems:[],roll:{},offsets:[],draws:[],income:1,rules:{},opens:{bidv:100000},checks:{},opts:{},chainOK:{},goalPlan:{mode:'auto',a:0},efTarget:0,chot:{},chotLS:[],nsChot:{},lichThu:{},batDau:'2026-09-01',spl:[]});
const chinh=()=>D.ds.find(f=>f.name==='so-chi-tieu.json'), soDrive=()=>JSON.parse(chinh().than), ban=()=>D.ds.filter(f=>(f.appProperties||{}).ban==='1'&&!f.trashed);
(async()=>{
console.log('1 · Nối lần đầu');
const A=may({'sochi:data':JSON.stringify(sinh())}); await A.mo();
ok(A.E('khoiGG()').includes('Đăng nhập bằng Google'),'chưa nối: nút Đăng nhập bằng Google');
A.E('ggXin()'); let u=new URL(A.loc.di);
eq([u.origin+u.pathname,u.searchParams.get('client_id'),u.searchParams.get('redirect_uri'),u.searchParams.get('scope')],['https://accounts.google.com/o/oauth2/v2/auth','ma-gia','https://vi-du.github.io/so/','https://www.googleapis.com/auth/drive.file'],'xin đúng một quyền drive.file, quay về đúng địa chỉ');
A.loc.hash='#state=kequa&access_token=tokX&expires_in=3600&scope=x'; A.E('ggMo()'); eq(A.E('GG'),null,'phủ định: mã về không đúng state → bỏ');
await A.dn('tok1','openid'); eq([A.E('GG'),A.E('ggLoi')],[null,'tick'],'không tick ô cho phép → báo rõ, không nối');
await A.dn(); eq(A.loc.hash,'','mã được xóa khỏi thanh địa chỉ'); eq(A.E('tab'),'set','quay về đúng Cài đặt');
await A.dong(); eq([soDrive().txns.length,A.E('GG.em'),A.tt()],[1,'vy.mau@gmail.com','xong|Đã đồng bộ 10:00 hôm nay'],'sổ lên Drive, trạng thái đã đồng bộ');
ok(D.ds.some(f=>f.name==='Sổ chi tiêu (app tự lưu)')&&chinh().parents[0]===D.ds.find(f=>f.mimeType).id,'nằm trong thư mục nhìn thấy được');
ok(!/tok1|access/.test(chinh().than),'phủ định: mã đăng nhập không nằm trong sổ');
console.log('2 · Dùng hằng ngày');
A.them('Cà phê',20000); ok(A.tt().startsWith('cho|Chờ gửi · 1 thay đổi'),'thêm khoản: chờ gửi · 1 thay đổi'); await A.dong(); eq(soDrive().txns.length,2,'đã gửi lên');
const g=D.goi.length; await A.dong(); ok(!D.goi.slice(g).some(x=>/upload/.test(x)),'phủ định: không đổi gì thì không gửi lại');
eq(ban().length,0,'cùng ngày: chưa cần cất bản cũ');
A.nav.onLine=false; A.them('Trà',15000); A.them('Bún',35000); await A.dong(); eq([soDrive().txns.length,A.tt()],[2,'cho|Chờ mạng · 2 thay đổi'],'mất mạng: chờ, không mất');
A.nav.onLine=true; await A.dong(); eq(soDrive().txns.length,4,'có mạng lại: gửi đủ');
D.mang=false; A.them('Xôi',10000); await A.dong(); ok(A.n()===5&&/Chưa kết nối được/.test(A.tt()),'máy báo có mạng mà Google không tới được: sổ trên máy còn nguyên'); D.mang=true; await A.dong();
gio+=864e5; A.them('Phở 2',40000); await A.dn(); await A.dong(); eq([ban().length,JSON.parse(ban()[0].than).txns.length,soDrive().txns.length],[1,5,6],'sang ngày mới: cất bản hôm trước (5 khoản) rồi gửi bản mới (6 khoản)');
D.truocGhi=()=>A.them('Thêm lúc đang gửi',5000); A.them('X',1000); await A.dong(); ok(A.E('GG.doi')>0,'sửa đúng lúc đang gửi → vẫn tính là chưa gửi'); await A.dong(); eq(soDrive().txns.length,A.n(),'lần sau gửi nốt');
console.log('3 · Máy mới');
const B=may(); await B.mo(); await B.dn(); await B.dong();
ok(B.hop().includes('Đã tìm thấy sổ trên Google')&&B.hop().includes(A.n()+' giao dịch'),'hỏi trước khi lấy về'); eq(soDrive().txns.length,A.n(),'phủ định: sổ trống của máy mới KHÔNG ghi đè Drive');
B.E('ggDeSau()'); await B.E('ggDong()'); eq([B.n(),B.hop()],[0,''],'Để sau: không hỏi đi hỏi lại'); await B.dong(); await B.E('ggHopLam()'); eq(B.ten(),A.ten(),'lấy về đủ, đúng từng khoản');
eq(B.tt().split('|')[0],'xong','máy mới đã đồng bộ'); const g2=D.goi.length; await B.dong(); ok(!D.goi.slice(g2).some(x=>/upload/.test(x)),'phủ định: lấy về xong không gửi ngược');
const B2=may(B.kho); await B2.mo(); eq(B2.E('ggBam(DB)===GG.bam'),true,'mở lại app: không tự coi là có thay đổi');
console.log('4 · Hai máy');
B.them('Xăng',50000); await B.dong(); await A.dong(); eq(A.ten(),B.ten(),'chỉ B sửa → A tự lấy về, không hỏi');
B.them('Vé phim',90000); await B.dong(); A.E("pending=[{}]"); await A.dong(); ok(!A.ten().includes('Vé phim'),'A đang nhập dở → chưa thay sổ dưới tay'); A.E("pending=null"); await A.dong(); ok(A.ten().includes('Vé phim'),'nhập xong → lấy về');
A.them('Mì',25000); B.them('Kem',12000); await B.dong(); await A.dong(); let h=A.hop();
ok(h.includes('khác nhau')&&h.includes('thêm: Mì 25.000')&&h.includes('thêm: Kem 12.000'),'cùng sửa → hỏi, ghi rõ mỗi bên thêm gì'); ok(!soDrive().txns.some(t=>t.n==='Mì'),'phủ định: chưa chọn thì chưa ghi đè');
let nb=ban().length; await A.E('ggHopLam()'); ok(soDrive().txns.some(t=>t.n==='Mì')&&ban().length===nb+1&&ban().some(b=>/Kem/.test(b.than)),'chọn sổ trên máy: Drive theo A, bản có Kem được cất');
B.them('Chè',9000); await B.dong(); B.E("ggChon='gg'"); nb=ban().length; await B.E('ggHopLam()'); ok(B.ten()===A.ten()&&ban().some(b=>/Chè/.test(b.than)),'chọn sổ trên Google: B theo Drive, bản có Chè được cất');
A.them('M1',1);B.them('M2',2);await B.dong();await A.dong(); B.them('M3',3);await B.dong(); await A.E('ggHopLam()'); await new Promise(r=>setImmediate(r)); for(let i=0;i<40;i++)await null; await new Promise(r=>setImmediate(r));
ok(soDrive().txns.some(t=>t.n==='M3')&&A.hop().includes('M3'),'Drive đổi tiếp lúc hộp đang mở → hỏi lại với bản mới, không ghi đè M3'); await A.E('ggHopLam()'); await B.dong();
console.log('5 · Xóa hết, hết hạn, lỗi');
nb=soDrive().txns.length; A.E('wipe();ghiNgay()'); await A.dong(); ok(soDrive().txns.length===nb&&A.hop(),'xóa hết trên máy: KHÔNG tự xóa Drive, phải hỏi'); A.E("ggChon='gg'"); await A.E('ggHopLam()'); eq(A.n(),nb,'lấy lại được từ Drive');
gio+=2*3600e3; A.them('Sau khi hết hạn',7000); await A.dong(); ok(/Cần nối lại/.test(A.tt())&&A.E('khoiGG()').includes('Nối lại Google'),'mã hết hạn: hiện nút Nối lại Google'); ok(A.ten().includes('Sau khi hết hạn'),'sổ trên máy vẫn đủ');
await A.dn('tok2'); await A.dong(); ok(soDrive().txns.some(t=>t.n==='Sau khi hết hạn')&&!A.hop(),'nối lại → gửi nốt, không hỏi lại từ đầu');
A.E('ggXin(1)'); u=new URL(A.loc.di); eq([u.searchParams.get('prompt'),u.searchParams.get('login_hint')],['none','vy.mau@gmail.com'],'nối lại lặng lẽ: đúng tài khoản cũ');
A.loc.hash='#state='+u.searchParams.get('state')+'&error=interaction_required'; A.E("tab='list';ggMo()"); eq([A.E('GG.hong'),A.E('tab')],[1,'list'],'Google không cho nối lặng lẽ → thôi, không lặp, vẫn ở tab cũ');
const c16=chinh().than; chinh().than=JSON.stringify(Object.assign(soDrive(),{v:99})); await A.dong(); ok(/mới hơn bản app/.test(A.tt())&&A.n()>1,'sổ do bản app mới hơn ghi → không đụng, báo cập nhật'); chinh().than='{hỏng'; await A.dong(); ok(A.n()>1,'file trên Drive hỏng → sổ trên máy còn nguyên'); chinh().than=c16;
D.em='khac@gmail.com'; await A.dn('tok3'); chinh().than=JSON.stringify(sinh()); await A.dong(); ok(A.hop().includes('khác nhau'),'đổi sang tài khoản khác → coi như nối mới, hỏi trước'); A.E('ggDeSau()');
console.log('6 · Bản cũ');
D.em='vy.mau@gmail.com'; await A.E('ggMoBan()'); const i=A.E("ggBanDs.findIndex(b=>1)"); ok(i===0&&A.E('khoiGG()').includes('Dùng lại bản này'),'liệt kê bản cũ'); nb=ban().length; const n0=A.n(); await A.E('ggDungBan(ggBanDs.length-1)');
eq(A.n(),5,'dùng lại bản cũ nhất (5 khoản)'); ok(ban().some(b=>JSON.parse(b.than).txns.length===n0),'sổ trước khi thay được cất');
for(let k=0;k<14;k++)D.ds.push({id:'z'+k,name:'x',than:'{}',luc:gio-(40+k)*864e5,appProperties:{ban:'1',luc:new Date(gio-(40+k)*864e5).toISOString()}});
await A.E('ggDon()'); const cu=D.ds.filter(f=>/^z/.test(f.id)); ok(cu.some(f=>f.trashed)&&ban().length>=10&&!D.ds.some(f=>f.trashed&&!/^z/.test(f.id)),'dọn bản quá 30 ngày vào thùng rác, luôn giữ ít nhất 10, không đụng bản mới');
console.log('7 · Đã nối Google thì không tải file sao lưu (phác thảo 39, v=66)');
const SL=()=>{const h=A.E('memoClear();vSet()');return h.slice(h.indexOf('<h2>Sao lưu</h2>'),h.indexOf('<h2>Giao diện</h2>'));}, nhac=()=>A.E("memoClear();alerts().filter(a=>a.k==='backup').map(a=>a.t).join()");
A.E("globalThis.taiFile=0;runBackup=()=>{globalThis.taiFile++};DB.opts=Object.assign({},DB.opts,{ab:'file'});DB.lastBackup=Date.now()-34*864e5;while(DB.txns.length<12)DB.txns.push(Object.assign({},DB.txns[0],{id:9e6+DB.txns.length}));GG.luc=Date.now()-5*864e5;autoBackup()");
eq(A.E('globalThis.taiFile'),0,'đã nối: lưu giao dịch không tải file về');
ok(SL().includes('Tự lưu lên Google Drive')&&SL().includes('File sao lưu gần nhất')&&!SL().includes('setAB(')&&!SL().includes('--amber'),'Sao lưu: ẩn ô chọn, không tô cam');
ok(SL().includes('Sao lưu ngay')&&SL().includes('Khôi phục từ file'),'vẫn giữ Sao lưu ngay và Khôi phục');
eq(nhac(),'','đồng bộ 5 ngày trước: không nhắc, dù file sao lưu đã 34 ngày');
A.E('GG.luc=Date.now()-30*864e5'); eq(nhac(),'','đúng 30 ngày: chưa nhắc');
A.E('GG.luc=Date.now()-31*864e5'); eq(nhac(),'Đã 31 ngày chưa đồng bộ Google','quá 30 ngày: nhắc đồng bộ');
A.E('GG.luc=0;autoBackup()'); ok(A.E('globalThis.taiFile')===1&&SL().includes('setAB('),'đăng nhập mà chưa gửi được lần nào: vẫn sao lưu như cũ');
A.E('GG.luc=Date.now()');
A.E('ggThoat();autoBackup()'); ok(A.E('globalThis.taiFile')===2&&SL().includes('setAB(')&&SL().includes('--amber')&&nhac()==='Đã 34 ngày chưa sao lưu','đăng xuất: ô chọn, tự tải và lời nhắc cũ trở lại');
ok(A.n()>0&&chinh()&&!A.kho['sochi:gg'],'đăng xuất: sổ trên máy và trên Drive còn nguyên, mã đăng nhập đã xóa');
console.log(loi?'\n✗ '+loi+' điểm sai':'\n✓ tất cả đạt'); process.exitCode=loi?1:0;
})().catch(e=>{console.log('  ✗ gãy: ',e);console.log('✗ 1 điểm sai');process.exitCode=1;});
