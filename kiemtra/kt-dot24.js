/* Đợt 24 (Vy 19/12/2026, v=64): tải lại trang vẫn ở đúng tab; ghi sổ ngay khi trang sắp đóng; sw.js mở app khi mất mạng.
   Số liệu là số GIẢ. Phần chạy thật của sw.js thử bằng trình duyệt, ở đây chỉ canh các điều kiện không được gãy. */
const fs=require('fs'), path=require('path'), vm=require('vm');
let code=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
code=code.slice(0,code.indexOf("try{\n  const mf="));
code+=`
globalThis.__set=(db,cur)=>{DB=db;cursor=cur;tab='home';open={};msg='';pending=null;NS=null;nsHop=null;bTab='plan';memoClear();};
globalThis.__E=s=>eval(s);`;
let HOM='2026-12-17';
const R=Date, FD=class extends R{constructor(...a){if(!a.length)super(HOM+'T10:00:00');else super(...a);}
  static now(){return new R(HOM+'T10:00:00').getTime();}};
const kho={}, phien={};
const mkEl=()=>({innerHTML:'',querySelector:()=>null,scrollIntoView(){},appendChild(){},click(){},remove(){},style:{},dataset:{},value:'',checked:false,
  setAttribute(){},getAttribute(){return '0';},classList:{toggle(){},add(){},remove(){},contains(){return false;}}});
const els={}, el0=mkEl();
const ctx={console,Intl,Date:FD,Math,JSON,Object,Array,String,Number,Set,isNaN,parseInt,parseFloat,
  setTimeout:()=>0,clearTimeout(){},requestAnimationFrame:()=>0,
  sessionStorage:{getItem:k=>k in phien?phien[k]:null,setItem(k,v){phien[k]=String(v);},removeItem(k){delete phien[k];}},
  localStorage:{getItem:k=>k in kho?kho[k]:null,setItem(k,v){kho[k]=String(v);},removeItem(k){delete kho[k];}},navigator:{},
  Blob:function(){},File:function(){},URL:{createObjectURL:()=>'x',revokeObjectURL(){}},confirm:()=>true,prompt:()=>null,
  document:{getElementById:id=>els[id]||(els[id]=mkEl()),createElement:()=>mkEl(),querySelector:()=>null,querySelectorAll:()=>[],head:el0,body:el0,documentElement:el0}};
ctx.window=ctx; ctx.globalThis=ctx;
ctx.window.matchMedia=()=>({matches:false,addEventListener(){},addListener(){}});
ctx.window.scrollTo=()=>{}; ctx.window.scrollBy=()=>{}; ctx.window.scrollY=0;
vm.createContext(ctx); vm.runInContext(code,ctx,{filename:'app.js'});
const E=ctx.__E;
let loi=0;
const ok=(dk,t,them)=>{if(dk)console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+(them?'\n      → '+them:''));}};
const eq=(a,b,t)=>ok(JSON.stringify(a)===JSON.stringify(b),t,'được '+JSON.stringify(a)+', cần '+JSON.stringify(b));
const M=n=>n.toLocaleString('vi-VN');
let nid=1;
const thu=(d,a,c,n,them)=>Object.assign({id:nid++,d,t:'thu',a,c,s:'bidv',n:n||c},them||{});
const chi=(d,a,c,n,them)=>Object.assign({id:nid++,d,t:'chi',a,c,s:'bidv',n:n||c},them||{});
const nap=(db,cur)=>{E('migrate')(db); ctx.__set(db,cur||new Date(2026,11,1)); return db;};

const so=()=>({v:16,txns:[chi('2026-12-08',30000,'an','Phở')],debts:[],budgets:{an:1000000},bm:{},goals:[],fixedItems:[],roll:{},offsets:[],draws:[],
  income:1,rules:{},opens:{bidv:100000,vi:0,tm:0},checks:{},opts:{},chainOK:{},goalPlan:{mode:'auto',a:0},efTarget:0,payDays:{k1:[5,10],k2:[15,25]},
  ngayOK:{},chot:{'2026-11':{luc:1,bidv:0,vi:0,tm:0,tong:0}},chotLS:[],nsChot:{},lichThu:{},batDau:'2026-09-01',spl:[]});
/* tải lại: biến về mặc định như lúc app.js vừa chạy, rồi layTab() */
const taiLai=()=>{E("tab='home';bTab='plan';cursor=new Date();layTab()");E('render()');return [E('tab'),E('bTab'),E('ym(cursor)')];};
console.log('1 · Tải lại vẫn đúng tab');
nap(so());
for(const t of ['home','add','list','debt','budget','goal']){E("goTab('"+t+"')");eq(taiLai()[0],t,'đang ở '+t+' → tải lại vẫn '+t);}
E("go('set')");eq(taiLai()[0],'set','Cài đặt → vẫn Cài đặt');
E("goTab('budget');setBTab('run')");eq(taiLai(),['budget','run','2026-12'],'Ngân sách › Tình hình thực hiện → vẫn đúng mục con');
E("goTab('home');move(-2)");eq(taiLai(),['home','run','2026-10'],'đang xem tháng 10 → vẫn tháng 10');
console.log('2 · Phủ định');
delete phien['sochi-tab'];eq(taiLai(),['home','plan','2026-12'],'tắt hẳn app rồi mở lại (phiên mới) → Tổng quan, tháng này');
phien['sochi-tab']='{"tab":"khongco","bTab":"x","thang":"2027-05"}';eq(taiLai(),['home','plan','2026-12'],'tab lạ, tháng tương lai → bỏ qua');
phien['sochi-tab']='{hỏng';eq(taiLai()[0],'home','dữ liệu hỏng → không gãy');
phien['sochi-tab']='{"tab":"list","bTab":"plan","thang":"2026-11"}';eq(taiLai()[0],'home','tháng đã chốt sổ chỉ xem → vẫn chỉ Tổng quan');
console.log('3 · Ghi sổ ngay khi trang sắp đóng');
nap(so());delete kho['sochi:data'];E("DB.txns[0].n='Bún';save()");
ok(!kho['sochi:data'],'vừa bấm lưu: còn chờ 0,2 giây, chưa ghi');
E('ghiNgay()');ok(/Bún/.test(kho['sochi:data']||''),'trang sắp đóng → ghi ngay');
delete kho['sochi:data'];E('ghiNgay()');ok(!kho['sochi:data'],'phủ định: không có gì chờ thì không ghi lại');
ok(/addEventListener\('pagehide',ghiNgay\)/.test(fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8')),'app gắn ghiNgay vào lúc rời trang');
console.log('4 · sw.js');
const sw=fs.readFileSync(path.join(__dirname,'..','sw.js'),'utf8'), html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8'), css=fs.readFileSync(path.join(__dirname,'..','style.css'),'utf8');
const tep=[...html.matchAll(/(?:src|href)="((?:app\.js|style\.css)\?v=(\d+))"/g)];
eq(tep.length,2,'index.html ghi app.js và style.css đúng kiểu sw.js đọc được');
eq(tep[0][2],tep[1][2],'hai file cùng một số phiên bản');
for(const m of css.matchAll(/url\("([^"]+\.jpg)"\)/g))ok(sw.includes("'"+m[1]+"'"),'ảnh nền "'+m[1]+'" có trong danh sách giữ');
ok(!/localStorage\.|indexedDB/.test(sw.slice(sw.indexOf('*/'))),'phủ định: sw.js không đụng tới sổ');
console.log(loi?'\n✗ '+loi+' điểm sai':'\n✓ tất cả đạt');
process.exitCode=loi?1:0;
