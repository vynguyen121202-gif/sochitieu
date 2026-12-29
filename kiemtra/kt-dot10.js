/* Phác thảo đợt 10 (Vy duyệt 30/11/2026) — ứng trước, nhận lại, đổi lại dòng chuyển tiền, tách nhiều mục.
   Ví dụ số Vy duyệt:
   · Nhận lại nhiều khoản, khoản cũ trước: ứng A 200.000 (05/11), B 150.000 (08/11), nhận 300.000 chọn A+B
     → A đủ, B nhận 100.000 còn chờ 50.000; (4) = 350.000 − 300.000 = 50.000; Thực thu không đổi.
   · Nhận nhiều hơn tổng còn chờ → Vy bấm "Thu khác", app tự điền phần dư (2 dòng).
   · Không nhận lại nữa: ứng 150.000, đã nhận 100.000, 50.000 vào Giải trí → (4) −50.000, (3) +50.000,
     số dư không đổi, tính vào tháng bấm xác nhận. "Vẫn chờ nhận" tắt nhắc 3 ngày.
   Số liệu là số GIẢ (kho công khai). */
const fs=require('fs'), path=require('path'), vm=require('vm');
let code=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
code=code.slice(0,code.indexOf("try{\n  const mf="));
code+=`
globalThis.__set=(db,cur)=>{DB=db;cursor=cur;tab='home';open={};msg='';pending=null;splCho=[];rowOpen='';memoClear();};
globalThis.__pend=p=>{pending=p;};
globalThis.__f={commit,vImport,vHome,vList,needUng,ungP,ungCon,ungChonP,ungDuP,ungNhac,alerts,ungCho,ungBoLuu,khoiUngNhac,
  ungTMLuu,khoiUngL,khoiMvVe,mvVeLuu,mvLoai,openPicker,pickCode,ungTMP,boUngTMP,bangTien,balances,del,coTach};
globalThis.__boC=()=>ungBoC;globalThis.__mvC=()=>mvVeC;globalThis.__msg=()=>msg;globalThis.__db=()=>DB;globalThis.__pd=()=>pending;`;
let HOM='2026-11-12';
const R=Date, FD=class extends R{constructor(...a){if(!a.length)super(HOM+'T10:00:00');else super(...a);}
  static now(){return new R(HOM+'T10:00:00').getTime();}};
const el0={innerHTML:'',scrollIntoView(){},appendChild(){},click(){},remove(){},style:{},dataset:{},value:'',classList:{toggle(){},add(){},remove(){}}};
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
const T10=new Date(2026,9,1), T11=new Date(2026,10,1);
const so=()=>({v:15,txns:[
    {id:1,d:'2026-11-01',t:'thu',a:9000000,c:'luong',s:'bidv',n:'Lương'},
    {id:2,d:'2026-11-05',t:'chi',a:200000,c:'muon_ung',s:'bidv',n:'Ăn tối · ứng cho Lan'},
    {id:3,d:'2026-11-08',t:'chi',a:150000,c:'muon_ung',s:'bidv',n:'Vé phim cho Lan'}],
  debts:[],budgets:{},bm:{},goals:[],fixedItems:[],roll:{},offsets:[],draws:[],income:0,rules:{},
  opens:{bidv:1000000,vi:0,tm:500000},checks:{},opts:{},chainOK:{},goalPlan:{},payDays:{k1:[5,10],k2:[15,25]},
  ngayOK:{},chot:{},chotLS:[],nsChot:{},lichThu:{},batDau:'2026-10-01'});
const nhan=a=>({d:'2026-11-12',tm:'09:12',t:'thu',a,c:'thuno_ung',s:'bidv',n:'Nhận tiền - Lan',b:1234567,keep:true});

console.log('\nA · Nhận 300.000 cho hai khoản ứng — khoản cũ trước (ví dụ Vy duyệt)');
let db=so(); ctx.__set(db,T11);
eq(F.bangTien(T11).choRong,350000,'trước khi nhận: (4) = 200.000 + 150.000 = 350.000');
let p=[nhan(300000)]; ctx.__pend(p);
ok(F.needUng(p[0]),'chưa chọn khoản nào → khóa Lưu');
F.ungChonP(0,'3'); F.ungChonP(0,'2');   /* chọn B trước rồi A — vẫn phải chia cho A trước */
eq(F.ungP(p[0]).ds.map(o=>[o.v,o.a]),[['2',200000],['3',100000]],'chia: A (05/11) đủ 200.000, B (08/11) nhận 100.000 — không phụ thuộc thứ tự bấm');
ok(!F.needUng(p[0]),'đủ khoản → mở Lưu');
let h=F.vImport();
ok(h.includes('nhận 200.000</b><i>đủ ✓')&&h.includes('nhận 100.000</b><i>còn chờ 50.000'),'hộp ghi "nhận 200.000 · đủ ✓" và "nhận 100.000 · còn chờ 50.000"');
ok(!h.includes('Phần dư'),'không dư → không hỏi Thu khác');
F.commit(); db=ctx.__db(); ctx.__set(db,T11);
const r=db.txns.find(x=>x.n==='Nhận tiền - Lan');
eq(r.ungDs,[{id:'2',a:200000},{id:'3',a:100000}],'lưu: ungDs ghi phần tiền cho từng khoản');
eq([F.ungCon(db.txns[1]),F.ungCon(db.txns[2])],[0,50000],'A còn 0, B còn chờ 50.000');
let b=F.bangTien(T11);
eq(b.choRong,50000,'(4) = 350.000 − 300.000 = 50.000');
eq(b.tongVao,9000000,'(2) Thực thu không đổi');
eq(b.cuoi,F.balances().bidv+F.balances().vi+F.balances().tm,'bảng vẫn cộng về đúng số dư');

console.log('\nB · Nhận 400.000 cho hai khoản còn chờ 350.000 → phần dư Thu khác');
db=so(); ctx.__set(db,T11); p=[nhan(400000)]; ctx.__pend(p);
F.ungChonP(0,'2'); F.ungChonP(0,'3');
eq([F.ungP(p[0]).dung,F.ungP(p[0]).du],[350000,50000],'trả 350.000, dư 50.000');
ok(F.needUng(p[0]),'dư mà chưa chọn → khóa Lưu');
ok(F.vImport().includes('Phần dư <b>50.000</b> là gì?'),'hỏi "Phần dư 50.000 là gì?"');
let n0=db.txns.length; F.commit(); eq(db.txns.length,n0,'chưa chọn Thu khác → KHÔNG lưu');
F.ungDuP(0); ok(!F.needUng(p[0]),'bấm Thu khác → mở Lưu');
ok(F.vImport().includes('<span>Thu khác</span><b class="du-vao">+50.000</b>'),'app tự điền Thu khác +50.000');
F.commit(); db=ctx.__db(); ctx.__set(db,T11);
const hai=db.txns.filter(x=>x.d==='2026-11-12');
eq(hai.map(x=>[x.c,x.a]).sort(),[['thuno_ung',350000],['tkhac',50000]],'lưu thành 2 dòng: nhận lại tiền ứng 350.000 + Thu khác 50.000');
ok(hai[0].sg&&hai[0].sg===hai[1].sg&&hai.every(x=>x.tm==='09:12'&&x.b===1234567),'2 dòng chung sg, cùng giờ, cùng số dư BIDV');
b=F.bangTien(T11);
eq([b.choRong,b.tongVao],[0,9050000],'(4) về 0; (2) Thực thu +50.000 (chỉ phần Thu khác)');

console.log('\nC · Không nhận lại nữa (ví dụ Vy duyệt: còn 50.000, vào Giải trí)');
db=so(); db.txns[2].d='2026-11-08';
db.txns.push({id:4,d:'2026-11-09',t:'thu',a:100000,c:'thuno_ung',s:'tm',n:'Lan trả 100k',ung:'3'});  /* sổ cũ: t.ung một khoản */
HOM='2026-11-30'; ctx.__set(db,T11);
eq(F.ungCon(db.txns[2]),50000,'dữ liệu cũ (t.ung) vẫn đếm: B còn 50.000');
const bal0=F.balances(), b0=F.bangTien(T11);
const al=F.ungNhac(); ok(al.length===2&&al.every(a=>a.k==='ung'),'hai lời nhắc, bấm vào là mở khối ngay dưới (k:ung)');
ok(/data-xo="ung_[^"]+"/.test(F.vHome()),'Tổng quan: khối ứng trước xổ ngay dưới dòng nhắc (v=68)');
ok(F.khoiUngNhac().includes('Vẫn chờ nhận')&&F.khoiUngNhac().includes('Không nhận lại nữa'),'mỗi khoản có hai nút');
F.ungBoLuu('3'); eq(ctx.__db().txns.length,4,'chưa chọn nhóm → không ghi gì');
F.openPicker('ungbo','3','chi'); F.pickCode('gt');
ok(F.khoiUngNhac().includes('(3) Thực chi · Giải trí')&&F.khoiUngNhac().includes('không đổi'),'xem trước: (3) Thực chi · Giải trí, số dư không đổi');
F.ungBoLuu('3'); db=ctx.__db(); ctx.__set(db,T11);
const bal1=F.balances(), b1=F.bangTien(T11);
eq([bal1.bidv-bal0.bidv,bal1.vi-bal0.vi,bal1.tm-bal0.tm],[0,0,0],'số dư mọi nguồn không đổi');
eq(b0.choRong-b1.choRong,50000,'(4) giảm 50.000');
eq(b1.tongRa-b0.tongRa,50000,'(3) Thực chi tăng 50.000');
eq(F.ungCon(db.txns[2]),0,'khoản ứng B đã khép');
ok(!F.ungNhac().some(a=>a.x.id===3),'hết nhắc khoản B');
const cap=db.txns.filter(x=>x.xoa);
eq(cap.map(x=>[x.t,x.c,x.a,x.d,x.s]).sort(),[['chi','gt',50000,'2026-11-30','tm'],['thu','thuno_ung',50000,'2026-11-30','tm']].sort(),'một cặp dòng ngày 30/11 (tháng bấm xác nhận)');
const ds=F.vList();
ok(ds.includes('không nhận lại khoản ứng 08/11 · số dư không đổi')&&(ds.match(/Không nhận lại · Vé phim/g)||[]).length===1,'tab Giao dịch hiện MỘT dòng, không hiện dòng "nhận lại" đi kèm');
ok(!F.coTach(cap[0]),'dòng không nhận lại không tách được');
F.del(String(cap.find(x=>x.t==='chi').id)); db=ctx.__db(); ctx.__set(db,T11);
ok(!db.txns.some(x=>x.xoa)&&F.ungCon(db.txns[2])===50000,'xóa dòng chi → xóa cả cặp, khoản ứng trở lại còn chờ 50.000');

console.log('\nC2 · Khoản ứng thuộc tháng đã qua: tháng đó giữ nguyên số');
db=so(); db.txns.push({id:5,d:'2026-10-20',t:'chi',a:80000,c:'muon_ung',s:'bidv',n:'Ứng tháng 10'});
HOM='2026-11-30'; ctx.__set(db,T11);
const t10=F.bangTien(T10);
F.openPicker('ungbo','5','chi'); F.pickCode('an'); F.ungBoLuu('5'); db=ctx.__db(); ctx.__set(db,T11);
const t10b=F.bangTien(T10);
eq([t10b.tongRa,t10b.choRong,t10b.cuoi],[t10.tongRa,t10.choRong,t10.cuoi],'tháng 10 không đổi một đồng');

console.log('\nD · Vẫn chờ nhận → tắt nhắc 3 ngày');
db=so(); HOM='2026-11-20'; ctx.__set(db,T11);
F.ungCho('2'); db=ctx.__db();
eq(db.txns[1].ungHen,'2026-11-23','hẹn nhắc lại 23/11');
ok(ctx.__msg().includes('Đã tắt nhắc 3 ngày — 23/11'),'báo "Đã tắt nhắc 3 ngày — 23/11 nhắc lại…"');
for(const [d,co] of [['2026-11-20',0],['2026-11-21',0],['2026-11-22',0],['2026-11-23',1]]){
  HOM=d; ctx.__set(db,T11);
  eq(F.ungNhac().some(a=>a.x.id===2),!!co,d+(co?': nhắc lại':': im'));}
ok(F.ungNhac().some(a=>a.x.id===3),'khoản khác vẫn nhắc như thường');

console.log('\nE · Ghi nhận lại tiền mặt ngay trên khoản ứng');
db=so(); HOM='2026-11-12'; ctx.__set(db,T11);
const tm0=F.balances().tm;
ok(F.khoiUngL(db.txns[1]).includes('Ghi nhận lại tiền mặt'),'khoản ứng còn chờ có ô Ghi nhận lại tiền mặt');
els['utm-a-2']={value:'250.000'}; els['utm-d-2']={value:'07/11/26'};
F.ungTMLuu('2'); eq(ctx.__db().txns.length,3,'nhận 250.000 > còn chờ 200.000 → không ghi');
els['utm-a-2']={value:'120.000'};
F.ungTMLuu('2'); db=ctx.__db(); ctx.__set(db,T11);
const tmr=db.txns[3];
eq([tmr.t,tmr.c,tmr.s,tmr.a,tmr.d,tmr.ungDs],['thu','thuno_ung','tm',120000,'2026-11-07',[{id:'2',a:120000}]],'ghi thu tiền mặt 120.000 ngày 07/11, gắn khoản ứng');
eq([F.balances().tm-tm0,F.ungCon(db.txns[1])],[120000,80000],'Tiền mặt +120.000, khoản ứng còn chờ 80.000');
els['utm-a-2']={value:'80.000'}; F.ungTMLuu('2'); db=ctx.__db(); ctx.__set(db,T11);
eq(F.ungCon(db.txns[1]),0,'nhận nốt 80.000 → đủ');
ok(F.khoiUngL(db.txns[1])==='','nhận đủ rồi thì không còn ô ghi nhận lại');

console.log('\nF · Tab Nhập: nút "Ứng trước" chỉ đánh dấu chờ nhận lại');
db=so(); ctx.__set(db,T11);
p=[{d:'2026-11-12',t:'chi',a:150000,c:'gt',s:'bidv',n:'Vé phim',keep:true},{d:'2026-11-12',t:'thu',a:50000,c:'tkhac',s:'bidv',n:'Thu',keep:true}];
ctx.__pend(p); h=F.vImport();
ok(h.includes('onclick="ungTMP(0)">Ứng trước</button>')&&!h.includes('ứng trước · nhận lại tiền mặt'),'dòng chi: nút "Ứng trước", không còn "ứng trước · nhận lại tiền mặt"');
ok(h.includes('onclick="doiTMP(1)">đổi tiền mặt</button>'),'dòng thu vẫn có "đổi tiền mặt"');
F.ungTMP(0); eq([p[0].c,p[0].t],['muon_ung','chi'],'bấm → Cho mượn › Ứng trước, vẫn là khoản chi');
h=F.vImport();
ok(h.includes('Ứng trước · chờ nhận lại 150.000')&&!h.includes('Dự kiến thu lại ngày'),'hiện "chờ nhận lại 150.000", không hỏi ngày hẹn như cho mượn');
F.boUngTMP(0); eq(p[0].c,'gt','"không phải ứng trước" → trả về nhóm cũ');

console.log('\nG · Dòng chuyển tiền bấm nhầm → đổi lại');
db=so();
db.txns.push({id:6,d:'2026-11-20',tm:'14:02',t:'mv',a:350000,s:'bidv',s2:'tm',doi:1,b:777000,n:'Highlands'});
db.txns.push({id:7,d:'2026-11-21',t:'mv',a:200000,s:'tm',s2:'bidv',doi:1,n:'Bạn nhờ rút tiền mặt'});
db.txns.push({id:8,d:'2026-11-21',t:'mv',a:100000,s:'bidv',s2:'vi',n:'Nạp ví'});
HOM='2026-11-22'; ctx.__set(db,T11);
eq([F.mvLoai(db.txns[3]),F.mvLoai(db.txns[4]),F.mvLoai(db.txns[5])],['chi','thu',''],'BIDV→Tiền mặt: về chi · Tiền mặt→BIDV (đổi tiền mặt): về thu · nạp ví: không có nút');
ok(F.khoiMvVe(db.txns[3]).includes('ứng trước · chờ nhận lại</button>')&&!/[Ứứ]ng trước/.test(F.khoiMvVe(db.txns[4])),'chỉ dòng BIDV→Tiền mặt có lựa chọn Ứng trước');
let tmA=F.balances().tm;
F.openPicker('mvve','6','chi'); F.pickCode('an_cafe'); F.mvVeLuu('6','c'); db=ctx.__db(); ctx.__set(db,T11);
const v6=db.txns.find(x=>x.id===6);
eq([v6.t,v6.c,v6.s,v6.s2,v6.doi,v6.tm,v6.b],['chi','an_cafe','bidv',undefined,undefined,'14:02',777000],'về khoản chi BIDV Cà phê, giữ id, giờ, số dư BIDV');
eq(F.balances().tm-tmA,-350000,'Tiền mặt trong sổ −350.000');
tmA=F.balances().tm; F.openPicker('mvve','7','thu'); F.pickCode('tkhac'); F.mvVeLuu('7','c'); db=ctx.__db(); ctx.__set(db,T11);
const v7=db.txns.find(x=>x.id===7);
eq([v7.t,v7.c,v7.s],['thu','tkhac','bidv'],'đổi tiền mặt bên thu → khoản thu BIDV');
eq(F.balances().tm-tmA,200000,'Tiền mặt trong sổ +200.000');
db.txns.push({id:9,d:'2026-11-22',t:'mv',a:60000,s:'bidv',s2:'tm',n:'Rút nhầm'}); ctx.__set(db,T11);
const cr=F.bangTien(T11).choRong; F.mvVeLuu('9','u'); db=ctx.__db(); ctx.__set(db,T11);
eq([db.txns.find(x=>x.id===9).c,F.bangTien(T11).choRong-cr],['muon_ung',60000],'"Đây là Ứng trước" → muon_ung, (4) +60.000');

console.log('\n'+(loi?'✗ '+loi+' LỖI':'✓ ĐẠT HẾT'));
process.exit(loi?1:0);
