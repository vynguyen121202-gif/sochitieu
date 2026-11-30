/* Vy 30/11/2026: chọn NHIỀU khoản ứng cả ở tab Giao dịch (gắn khoản nhận lại đã lưu) và ở Ghi tay —
   cùng cách chia với tab Nhập: khoản ứng cũ trước, dư thì Vy chọn "Thu khác".
   Ví dụ (cùng số Vy duyệt ở đợt 10): ứng A 200.000 (05/11), B 150.000 (08/11).
   Số liệu là số GIẢ (kho công khai). */
const fs=require('fs'), path=require('path'), vm=require('vm');
let code=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
code=code.slice(0,code.indexOf("try{\n  const mf="));
code+=`
globalThis.__set=(db,cur)=>{DB=db;cursor=cur;tab='list';open={};msg='';pending=null;splCho=[];rowOpen='';manualCode='';
  mNhap={a:'',n:'',s:'',d:'',han:''};for(const k in ungGan)delete ungGan[k];memoClear();};
globalThis.__mn=o=>{Object.assign(mNhap,o);};globalThis.__mc=c=>{manualCode=c;};
globalThis.__f={khoiUngL,ungGanChon,ungGanDu,ungGanLuu,khoiUngTay,mUng,mUngDu,addManual,ungCon,bangTien,balances,chiaUng};
globalThis.__msg=()=>msg;globalThis.__db=()=>DB;`;
const HOM='2026-11-12';
const R=Date, FD=class extends R{constructor(...a){if(!a.length)super(HOM+'T10:00:00');else super(...a);}
  static now(){return new R(HOM+'T10:00:00').getTime();}};
const el0={innerHTML:'',scrollIntoView(){},appendChild(){},click(){},remove(){},style:{},dataset:{},value:''};
const els={};
const ctx={console,Intl,Date:FD,Math,JSON,Object,Array,String,Number,isNaN,parseInt,parseFloat,
  setTimeout:()=>0,clearTimeout(){},localStorage:{getItem:()=>null,setItem(){},removeItem(){}},navigator:{},
  Blob:function(){},File:function(){},URL:{createObjectURL:()=>'x',revokeObjectURL(){}},confirm:()=>true,prompt:()=>null,
  document:{getElementById:id=>els[id]||el0,createElement:()=>el0,querySelector:()=>null,querySelectorAll:()=>[],head:el0,body:el0,documentElement:el0}};
ctx.window=ctx; ctx.globalThis=ctx;
ctx.window.matchMedia=()=>({matches:false,addEventListener(){},addListener(){}});
ctx.window.scrollTo=()=>{}; ctx.window.scrollBy=()=>{}; ctx.window.scrollY=0;
vm.createContext(ctx); vm.runInContext(code,ctx,{filename:'app.js'});
const F=ctx.__f;
let loi=0;
const ok=(dk,t,them)=>{if(dk)console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+(them?'\n      → '+them:''));}};
const eq=(a,b,t)=>ok(JSON.stringify(a)===JSON.stringify(b),t,'được '+JSON.stringify(a)+', cần '+JSON.stringify(b));
const T11=new Date(2026,10,1);
const so=them=>({v:15,txns:[
    {id:1,d:'2026-11-01',t:'thu',a:9000000,c:'luong',s:'bidv',n:'Lương'},
    {id:2,d:'2026-11-05',t:'chi',a:200000,c:'muon_ung',s:'bidv',n:'Ăn tối · ứng cho Lan'},
    {id:3,d:'2026-11-08',t:'chi',a:150000,c:'muon_ung',s:'bidv',n:'Vé phim cho Lan'}].concat(them||[]),
  debts:[],budgets:{},bm:{},goals:[],fixedItems:[],roll:{},offsets:[],draws:[],income:0,rules:{},
  opens:{bidv:1000000,vi:0,tm:500000},checks:{},opts:{},chainOK:{},goalPlan:{},payDays:{k1:[5,10],k2:[15,25]},
  ngayOK:{},chot:{},chotLS:[],nsChot:{},lichThu:{},batDau:'2026-10-01'});

console.log('\nA · Tab Giao dịch: khoản nhận lại 300.000 đã lưu chưa gắn → chọn hai khoản');
let db=so([{id:9,d:'2026-11-12',tm:'09:12',t:'thu',a:300000,c:'thuno_ung',s:'bidv',b:1234567,n:'Nhận tiền - Lan'}]); ctx.__set(db,T11);
let h=F.khoiUngL(db.txns[3]);
ok(h.includes('chọn được nhiều')&&h.includes('Ăn tối · ứng cho Lan')&&h.includes('Vé phim cho Lan'),'liệt kê CẢ HAI khoản (trước đây chỉ khoản còn chờ đủ 300.000 — không khoản nào)');
ok(!h.includes('Gắn vào'),'chưa chọn → chưa có nút Gắn');
F.ungGanChon('9','3'); F.ungGanChon('9','2');
h=F.khoiUngL(db.txns[3]);
ok(h.includes('nhận 200.000</b><i>đủ ✓')&&h.includes('nhận 100.000</b><i>còn chờ 50.000'),'chia khoản cũ trước: A đủ 200.000, B 100.000 còn chờ 50.000');
ok(h.includes('Gắn vào 2 khoản ứng')&&!/disabled onclick="event.stopPropagation\(\);ungGanLuu/.test(h),'nút "Gắn vào 2 khoản ứng" bấm được');
F.ungGanLuu('9'); db=ctx.__db(); ctx.__set(db,T11);
eq(db.txns[3].ungDs,[{id:'2',a:200000},{id:'3',a:100000}],'lưu ungDs');
eq([F.ungCon(db.txns[1]),F.ungCon(db.txns[2]),F.bangTien(T11).choRong],[0,50000,50000],'A còn 0, B còn 50.000, (4) = 50.000');
ok(F.khoiUngL(db.txns[3]).includes('Nhận lại cho:')&&F.khoiUngL(db.txns[3]).includes('Bỏ gắn'),'đã gắn → hiện danh sách + Bỏ gắn');

console.log('\nB · Tab Giao dịch: nhận 400.000 > còn chờ 350.000 → Thu khác, tách dòng đã lưu');
db=so([{id:9,d:'2026-11-12',tm:'09:12',t:'thu',a:400000,c:'thuno_ung',s:'bidv',b:1234567,n:'Nhận tiền - Lan'}]); ctx.__set(db,T11);
const bal0=F.balances();
F.ungGanChon('9','2'); F.ungGanChon('9','3');
h=F.khoiUngL(db.txns[3]);
ok(h.includes('Phần dư <b>50.000</b> là gì?')&&/disabled onclick="event.stopPropagation\(\);ungGanLuu/.test(h),'hỏi phần dư 50.000, khóa nút Gắn');
F.ungGanLuu('9'); eq(ctx.__db().txns.length,4,'chưa chọn Thu khác → không lưu');
F.ungGanDu('9'); F.ungGanLuu('9'); db=ctx.__db(); ctx.__set(db,T11);
const hai=db.txns.filter(x=>x.d==='2026-11-12');
eq(hai.map(x=>[x.c,x.a]).sort(),[['thuno_ung',350000],['tkhac',50000]],'tách thành nhận lại 350.000 + Thu khác 50.000');
ok(hai.some(x=>x.id===9)&&hai[0].sg===hai[1].sg&&hai.every(x=>x.tm==='09:12'&&x.b===1234567),'giữ id dòng đầu, chung sg, cùng giờ + số dư');
const bal1=F.balances(); eq(bal1.bidv-bal0.bidv,0,'số dư không đổi');
eq([F.bangTien(T11).choRong,F.bangTien(T11).tongVao],[0,9050000],'(4) = 0, Thực thu +50.000');

console.log('\nC · Ghi tay: nhận 300.000 tiền mặt cho hai khoản');
db=so(); ctx.__set(db,T11); ctx.__mc('thuno_ung'); ctx.__mn({a:'300.000'});
F.mUng('3'); F.mUng('2');
h=F.khoiUngTay();
ok(h.includes('chọn được nhiều')&&h.includes('nhận 200.000</b><i>đủ ✓')&&h.includes('nhận 100.000</b><i>còn chờ 50.000'),'Ghi tay: chọn hai khoản, chia khoản cũ trước');
Object.assign(els,{mt:{value:'thu'},ma:{value:'300.000'},mn:{value:'Lan trả tiền mặt'},md:{value:'12/11/26'},msrc:{value:'tm'}});
F.addManual(); db=ctx.__db(); ctx.__set(db,T11);
const g=db.txns.find(x=>x.n==='Lan trả tiền mặt');
eq([g.s,g.a,g.ungDs],['tm',300000,[{id:'2',a:200000},{id:'3',a:100000}]],'lưu tiền mặt 300.000, ungDs đúng');
eq(F.bangTien(T11).choRong,50000,'(4) = 50.000');

console.log('\nD · Ghi tay: nhận 400.000 → phải chọn Thu khác');
db=so(); ctx.__set(db,T11); ctx.__mc('thuno_ung'); ctx.__mn({a:'400.000'});
F.mUng('2'); F.mUng('3'); els.ma={value:'400.000'};
F.addManual(); eq(ctx.__db().txns.length,3,'chưa chọn Thu khác → không lưu');
ok(ctx.__msg().includes('chọn "Thu khác" cho phần dư'),'báo cần chọn Thu khác');
ctx.__mn({a:'400.000'}); F.mUngDu(); F.addManual(); db=ctx.__db(); ctx.__set(db,T11);
const moi=db.txns.slice(3);
eq(moi.map(x=>[x.c,x.a,x.s]).sort(),[['thuno_ung',350000,'tm'],['tkhac',50000,'tm']],'2 dòng tiền mặt: nhận lại 350.000 + Thu khác 50.000');
ok(moi[0].sg&&moi[0].sg===moi[1].sg,'chung sg');
eq(F.balances().tm-500000,400000,'Tiền mặt +400.000 (đủ số thật nhận)');

console.log('\nE · Phủ định');
db=so(); ctx.__set(db,T11); ctx.__mc('thuno_ung'); ctx.__mn({a:'100.000'}); els.ma={value:'100.000'};
F.addManual(); eq(ctx.__db().txns.length,3,'Ghi tay chưa chọn khoản nào → không lưu');
db=so([{id:9,d:'2026-11-12',t:'thu',a:100000,c:'thuno_ung',s:'bidv',n:'X'}]); ctx.__set(db,T11);
ok(!F.khoiUngL(db.txns[3]).includes('>X<'),'không tự liệt kê chính dòng nhận lại');
eq(F.chiaUng(100000,['1']).ds,[],'id không phải khoản ứng thì bỏ qua');

console.log('\n'+(loi?'✗ '+loi+' LỖI':'✓ ĐẠT HẾT'));
process.exit(loi?1:0);
