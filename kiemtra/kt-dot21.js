/* Đợt 21 (Vy 17/12/2026): lập lại ngân sách SAU ngày trả hóa đơn SPayLater vẫn phải theo quy tắc v=49 — hóa đơn có hạn trong
   tháng, dù đã trả sớm, vẫn nằm trong hạn mức nhóm (hạn mức ≥ khấu trừ + SPayLater); Nợ đến hạn không trừ lần nữa.
   Số liệu là số GIẢ (kho công khai). */
const fs=require('fs'), path=require('path'), vm=require('vm');
let code=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
code=code.slice(0,code.indexOf("try{\n  const mf="));
code+=`
globalThis.__set=(db,cur)=>{DB=db;cursor=cur;tab='home';open={};msg='';pending=null;NS=null;nsHop=null;bTab='plan';memoClear();};
globalThis.__E=s=>eval(s);`;
let HOM='2026-12-17';
const R=Date, FD=class extends R{constructor(...a){if(!a.length)super(HOM+'T10:00:00');else super(...a);}
  static now(){return new R(HOM+'T10:00:00').getTime();}};
const kho={};
const mkEl=()=>({innerHTML:'',querySelector:()=>null,scrollIntoView(){},appendChild(){},click(){},remove(){},style:{},dataset:{},value:'',checked:false,
  setAttribute(){},getAttribute(){return '0';},classList:{toggle(){},add(){},remove(){},contains(){return false;}}});
const els={}, el0=mkEl();
const ctx={console,Intl,Date:FD,Math,JSON,Object,Array,String,Number,Set,isNaN,parseInt,parseFloat,
  setTimeout:()=>0,clearTimeout(){},requestAnimationFrame:()=>0,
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
const tx=(d,a,c,n,them)=>Object.assign({id:nid++,d,t:'chi',a,c,s:'bidv',n:n||c},them||{});
const nap=(db,cur)=>{E('migrate')(db); ctx.__set(db,cur||new Date(2026,11,1)); return db;};
/* Số GIẢ. Hóa đơn T11 1.000.000 hạn 10/12, ĐÃ trả 07/12: Làm đẹp 600.000, Gia dụng 300.000, một món không nhóm 100.000.
   Hóa đơn T12 500.000 hạn 11/01, chưa trả: Làm đẹp 400.000, một món không nhóm 100.000. Trả góp 2.000.000 hạn 25/12. */
const so=()=>({v:16,txns:[
    {id:nid++,d:'2026-12-01',t:'thu',a:10000000,c:'luong',s:'bidv',n:'Lương'},
    tx('2026-12-07',600000,'ld','Thanh toán SPayLater',{spl:'2026-11'}),
    tx('2026-12-07',300000,'gdu','Thanh toán SPayLater',{spl:'2026-11'}),
    tx('2026-12-07',100000,'an','Thanh toán SPayLater',{spl:'2026-11'})],
  debts:[{id:'d1',name:'Trả góp máy',kind:'no',mode:'gop',per:2000000,periods:6,principal:12000000,start:'2026-12-25'}],
  budgets:{an:1000000},bm:{},goals:[],
  fixedItems:[],roll:{},offsets:[],draws:[],income:10000000,rules:{},opens:{bidv:5000000,vi:0,tm:0},checks:{},opts:{},chainOK:{},
  goalPlan:{mode:'auto',a:0},efTarget:0,payDays:{k1:[1,5],k2:[15,25]},ngayOK:{},chot:{},chotLS:[],nsChot:{},lichThu:{},batDau:'2026-11-01',
  spl:[{k:'2026-11',han:'2026-12-10',tong:1000000,tra:{d:'2026-12-07',id:'x'},mon:[{n:'Son',a:600000,c:'ld'},{n:'Khăn',a:300000,c:'gdu'},{n:'Quà',a:100000,c:''}]},
       {k:'2026-12',han:'2027-01-11',tong:500000,tra:null,mon:[{n:'Kem',a:400000,c:'ld'},{n:'Móc khóa',a:100000,c:''}]}]});
const T12='new Date(2026,11,1)', T1='new Date(2027,0,1)';

console.log('1 · Lập lại ngân sách tháng 12 sau ngày trả hóa đơn T11');
nap(so());
const ca=E('splHan('+T12+',1)');
eq(ca.nh,{ld:600000,gdu:300000},'hạn mức nhóm vẫn thấy SPayLater đã trả: Làm đẹp 600.000, Gia dụng 300.000');
eq(ca.coNhom,900000,'cộng các nhóm 900.000');
eq(ca.chua.length,0,'món không nhóm của hóa đơn ĐÃ trả không bắt chọn nhóm');
eq(E('splHan('+T12+').coNhom'),0,'bản chưa trả (Tổng quan) không đổi: 0');
const nd=E('debtDue('+T12+').tong');
ok(nd===2000000,'Nợ đến hạn tháng 12 chỉ có trả góp 2.000.000','được '+nd); eq(E('noLapNS('+T12+')'),nd,'Nợ đến hạn không trừ hóa đơn đã trả lần nữa (= '+M(nd)+')');
E('nsNhap0()');
ok(E('nsDsHM('+T12+')').some(g=>g.id==='ld'),'nhóm Làm đẹp có trong danh sách lập hạn mức dù chưa có hạn mức');
eq(E("nsGanh('ld',"+T12+")"),600000,'Làm đẹp phải gánh 600.000');
E("NS.hm.ld=500000; NS.hm.gdu=300000"); E('memoClear()');
ok(E("nsThapHon('ld',"+T12+")"),'hạn mức Làm đẹp 500.000 < 600.000 → báo thấp hơn');
ok(!E("nsThapHon('gdu',"+T12+")"),'Gia dụng 300.000 = 300.000 → không báo');
let l=E('nsLuuChu('+T12+')');
ok(l[0]===1&&l[1].includes('số phải gánh'),'nút Lưu khóa: "… thấp hơn số phải gánh"',JSON.stringify(l));
let h=E('nsHopHM()');
ok(h.includes('SPayLater −'+M(600000)),'hộp hạn mức có dòng SPayLater −600.000 ở Làm đẹp');
ok(h.includes('Hạn mức phải ít nhất bằng số SPayLater phải trả '+M(600000)),'dòng lỗi: ít nhất bằng 600.000');
ok(h.includes('trong đó SPayLater · đã tính ở đây')&&h.includes(M(900000)),'tóm tắt: trong đó SPayLater 900.000');
ok(!h.includes('Quà'),'món không nhóm của hóa đơn đã trả không hiện ở khung chọn nhóm');
E("NS.hm.ld=600000"); E('memoClear()');
eq(E('nsLuuChu('+T12+')')[0],0,'đặt 600.000 → được lưu');

console.log('2 · Tháng 1: hóa đơn T12 chưa trả, giữ như v=49');
nap(so(),new Date(2027,0,1));
const c1=E('splHan('+T1+',1)'), u1=E('splHan('+T1+')');
eq(c1.nh,u1.nh,'chưa trả: bản lập ngân sách = bản chưa trả');
eq(c1.chua.length,1,'món chưa có nhóm vẫn phải chọn');
eq(E('noLapNS('+T1+')'),E('debtDue('+T1+').tong')-400000,'Nợ đến hạn bớt phần đã có nhóm 400.000');

console.log(loi?'\n✗ '+loi+' điểm sai':'\n✓ tất cả đạt');
process.exitCode=loi?1:0;
