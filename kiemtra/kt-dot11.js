/* Đợt 11 (Vy duyệt phác thảo 11 / 11b, 01/12/2026):
   1. Chuỗi BIDV: hai khoản cùng phút xếp theo số dư; số dư A.I đọc sai → nút sửa (chỉ khi sửa xong mốc sau khớp).
   2. Tháng đã chốt "chưa đối chiếu lại" → Vy xác nhận số hiện tại khớp thực tế → xanh.
   3. Dải số dư theo tháng đang xem (tháng đã qua = cuối tháng), xổ từng nguồn, Ví / Tiền mặt xổ cấp 2.
   4. Khoản cố định: tự nhận theo mục con; Vy chọn giao dịch; "tháng này không trả".
   5. Quỹ phòng PCN: tiền góp Vy giữ hộ = khoản phải trả cho quỹ; Số dư − Tiền quỹ = Của Vy.
   6. Chốt sổ bước 5: nhóm vượt hạn mức — bù (gõ số từng nhóm) hay trừ sang tháng sau, dồn tiếp nếu trừ không hết.
   Số liệu là số GIẢ (kho công khai). */
const fs=require('fs'), path=require('path'), vm=require('vm');
let code=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
code=code.slice(0,code.indexOf("try{\n  const mf="));
code+=`
globalThis.__set=(db,cur)=>{DB=db;cursor=cur;tab='home';open={};msg='';pending=null;vhChon={};memoClear();};
globalThis.__f={chainGaps,chainSuaB,chainPanel,chotLan,chotDoiChieu,khoiDoiChieuLai,khoiSoDu,nguonThang,balSrcAt,balances,
  fixedPaid,fixedOfGroup,dongCoDinh,fxChon,fxKhongL,bangTien,quyGiu,quyNguoi,khoiQuyBao,khoiQuy,nguoiNo,debtTotals,quyBoLuu,quyGopLuu,
  vhNhom,vhXem,vhXong,vhK,vhGo,khoiVuot,vhChonNguon,giuChot,layChot,noVuot,truVuot,avail,spentOf,vHome,alerts,thanhKhoan,khoiChot,chotCan};
globalThis.__chain=k=>{open.chain=k;};
globalThis.__vh=()=>vhChon;globalThis.__vhDat=v=>{vhChon=v;};globalThis.__xn=(v,b)=>{if(v!==undefined){chotXN=v;chotXNB=b;}return chotXN;};globalThis.__msg=()=>msg;globalThis.__db=()=>DB;`;
let HOM='2026-12-01';
const R=Date, FD=class extends R{constructor(...a){if(!a.length)super(HOM+'T10:00:00');else super(...a);}
  static now(){return new R(HOM+'T10:00:00').getTime();}};
const el0={innerHTML:'',scrollIntoView(){},appendChild(){},click(){},remove(){},style:{},dataset:{},value:'',checked:false,setAttribute(){},getAttribute(){return '0';},classList:{toggle(){},add(){},remove(){},contains(){return false;}}};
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
const T10=new Date(2026,9,1), T11=new Date(2026,10,1), T12=new Date(2026,11,1);
const goc=(txns,them)=>Object.assign({v:15,txns,debts:[],budgets:{},bm:{},goals:[],fixedItems:[],roll:{},offsets:[],draws:[],income:0,rules:{},
  opens:{bidv:1000000,vi:0,tm:0},checks:{},opts:{},chainOK:{},goalPlan:{},payDays:{k1:[5,10],k2:[15,25]},
  ngayOK:{},chot:{},chotLS:[],nsChot:{},lichThu:{},batDau:'2026-09-01'},them||{});

console.log('\n1 · Chuỗi BIDV');
let db=goc([
  {id:1,d:'2026-11-19',tm:'08:32',t:'thu',a:5000000,c:'luong',s:'bidv',b:6000000,n:'Lương'},
  /* cùng phút: sổ ghi 1.500.000 trước nhưng số dư cho thấy 1.800.000 mới là khoản trước */
  {id:2,d:'2026-11-19',tm:'08:48',t:'chi',a:1500000,c:'an',s:'bidv',b:2700000,n:'Tiền ăn'},
  {id:3,d:'2026-11-19',tm:'08:48',t:'chi',a:1800000,c:'trano_gop',s:'bidv',b:4200000,n:'Trả góp'},
  {id:4,d:'2026-11-25',tm:'20:45',t:'chi',a:260000,c:'di',s:'bidv',b:2440000,n:'Xe 1'},
  /* A.I đọc nhầm số dư: đúng là 2.377.000, sổ ghi 2.326.000 */
  {id:5,d:'2026-11-25',tm:'21:15',t:'chi',a:63000,c:'di',s:'bidv',b:2326000,n:'Xe 2'},
  {id:6,d:'2026-11-26',tm:'13:25',t:'chi',a:15000,c:'an',s:'bidv',b:2362000,n:'Trà'}]);
ctx.__set(db,T11);
let g=F.chainGaps();
ok(!g.some(x=>x.d==='2026-11-19'),'hai khoản cùng phút 08:48 — xếp theo số dư, KHÔNG còn báo đứt');
const sd=g.find(x=>x.d==='2026-11-25');
ok(sd&&sd.why==='sodu'&&sd.dung===2377000,'25/11 21:15: nhận ra số dư đọc sai, đúng là 2.377.000');
ok(g.find(x=>x.d==='2026-11-26').mirror,'mốc 26/11 là lệch đi kèm — không báo riêng');
ok(F.chainPanel(sd.key).includes('Sửa số dư thành 2.377.000'),'khung soi chuỗi có nút "Sửa số dư thành 2.377.000"');
ok(F.alerts().some(a=>a.t.includes('Số dư ngân hàng 25/11 21:15 có thể bị đọc sai')),'cảnh báo ghi rõ "có thể bị đọc sai"');
/* Vy 02/12: sang tháng 12 (chưa có giao dịch) thì cảnh báo tháng 11 không còn hiện — khối chốt sổ phải dẫn thẳng tới nút sửa */
ctx.__set(db,T12);
ok(F.khoiChot().includes("jump('chain:"+sd.key+"')"),'khối chốt sổ: nút "Xem chỗ đứt 25/11 21:15" mở đúng khung soi chuỗi (không chỉ cuộn tới dải số dư)');
ctx.__chain(sd.key); {const hh=F.vHome();
  eq(hh.split('Sửa số dư thành 2.377.000').length-1,1,'tháng 12 chưa có giao dịch: khung soi + nút sửa hiện đúng MỘT lần, ngay dưới khối chốt');
  ok(hh.indexOf('sec-chain')>hh.indexOf('Xem chỗ đứt'),'khung soi nằm sau khối chốt sổ');}
ctx.__set(db,T11);
F.chainSuaB(sd.key); db=ctx.__db(); ctx.__set(db,T11);
eq([db.txns[4].b,db.txns[4].a],[2377000,63000],'sửa xong: chỉ đổi số dư, số tiền giữ nguyên');
eq(F.chainGaps().length,0,'chuỗi tháng 11 khớp hết');
/* phủ định: lệch thật (thiếu một khoản) → không có nút sửa số dư */
db=goc([{id:1,d:'2026-11-20',tm:'08:00',t:'chi',a:100000,c:'an',s:'bidv',b:900000,n:'A'},
        {id:2,d:'2026-11-20',tm:'09:00',t:'chi',a:50000,c:'an',s:'bidv',b:800000,n:'B'}]); ctx.__set(db,T11);
g=F.chainGaps(); ok(g.length===1&&g[0].why!=='sodu'&&!F.chainPanel(g[0].key).includes('Sửa số dư'),'thiếu giao dịch thật (lệch một chiều) → KHÔNG có nút sửa số dư');

console.log('\n2 · Tháng đã chốt — đối chiếu lại');
db=goc([{id:1,d:'2026-09-10',t:'chi',a:100000,c:'an',s:'tm',n:'Cà phê ghi sau khi chốt'}],
  {opens:{bidv:500000,vi:5000,tm:300000},
   chot:{'2026-09':{luc:1,bidv:500000,vi:5000,tm:200000,tong:705000,goc:{luc:1,bidv:500000,vi:5000,tm:300000,tong:805000}}},
   chotLS:[{luc:2,viec:[],th:{'2026-09':{bidv:500000,vi:5000,tm:200000,tong:705000}}}]});
const T9=new Date(2026,8,1); ctx.__set(db,T9);
eq(F.chotLan('2026-09').map(l=>l.dc),[true,false],'lần 2 khác lần 1 → "chưa đối chiếu lại"');
let h=F.khoiDoiChieuLai('2026-09');
ok(h.includes('Tiền mặt 300.000 → 200.000')&&h.includes('đối chiếu lại'),'hiện chỗ khác (Tiền mặt 300.000 → 200.000) + nút đối chiếu lại');
F.chotDoiChieu('2026-09'); db=ctx.__db(); ctx.__set(db,T9);
eq(F.chotLan('2026-09').map(l=>l.dc),[true,true],'xác nhận → lần 2 "đã đối chiếu"');
eq(F.khoiDoiChieuLai('2026-09'),'','hết nút');
ok(F.vHome().includes('✓ Đã chốt sổ')&&!F.vHome().includes('chưa đối chiếu lại'),'Tổng kết tháng 9 thành "✓ Đã chốt sổ"');
db.txns.push({id:2,d:'2026-09-12',t:'chi',a:5000,c:'an',s:'tm',n:'thêm'}); db.chot['2026-09']=Object.assign({},db.chot['2026-09']); delete db.chot['2026-09'].dcLai; ctx.__set(db,T9);
eq(F.khoiDoiChieuLai('2026-09'),'','sổ đang lệch cả với lần chốt đang dùng → KHÔNG cho xác nhận (phải qua hỏi chốt)');

console.log('\n3 · Dải số dư theo tháng');
db=goc([{id:1,d:'2026-10-05',t:'thu',a:2000000,c:'luong',s:'bidv',n:'Lương'},
  {id:2,d:'2026-10-07',t:'mv',a:500000,s:'bidv',s2:'tm',n:'Rút ATM'},
  {id:3,d:'2026-10-09',t:'chi',a:120000,c:'an',s:'tm',n:'Bún bò'},
  {id:4,d:'2026-11-03',t:'chi',a:30000,c:'an',s:'tm',n:'Trà'}],{opens:{bidv:1000000,vi:0,tm:50000}});
ctx.__set(db,T10);
const f=F.nguonThang(T10,'tm');
eq([f.dau,f.vao,f.ra,f.cuoi,f.ds.length],[50000,500000,120000,430000,2],'Tiền mặt tháng 10: đầu 50.000 + 500.000 − 120.000 = 430.000, 2 khoản');
eq(F.balSrcAt(T10).tm,f.cuoi,'cuối tháng = số dư cuối tháng 10 (không lấy khoản tháng 11)');
h=F.khoiSoDu(T10,false,null,null);
ok(h.includes('Tiền để chi cuối tháng · 31/10')&&h.includes('Tiền mặt <b>430.000</b>')&&!h.includes('reconcile('),'tháng 10 (đã qua): "Tiền để chi cuối tháng · 31/10", số của 31/10, không nút đối chiếu');
ok(h.includes('data-k="ngtmc"')&&h.includes('Bún bò')&&h.includes('data-k="ngbidv"'),'mọi nguồn xổ cùng một kiểu: Đã chi của Tiền mặt ra từng khoản, BIDV cũng xổ được');
HOM='2026-11-20'; ctx.__set(db,T11);
h=F.vHome(); ok(h.includes('id="sec-bal"')&&h.includes('reconcile(')&&!h.includes('Số dư cuối tháng ·'),'tháng đang chạy: số hôm nay, còn nút đối chiếu');

console.log('\n4 · Khoản cố định');
HOM='2026-11-28';
db=goc([{id:1,d:'2026-11-24',tm:'17:01',t:'chi',a:554444,c:'hd_ai',s:'vi',n:'Chi phí A.I (MoMo)'},
  {id:2,d:'2026-11-11',t:'chi',a:550000,c:'sk',s:'bidv',p:'999',n:'Học phí yoga'},
  {id:3,d:'2026-11-15',t:'chi',a:80000,c:'sk_thuoc',s:'bidv',n:'Thuốc'},
  {id:4,d:'2026-11-21',t:'chi',a:520000,c:'qa',s:'bidv',n:'Dây chuyền'}],
  {fixedItems:[{id:'fa',name:'Chi phí A.I',a:555000,code:'hd_ai',day:24,ma:1},
               {id:'fy',name:'Học phí yoga',a:550000,code:'sk',mp:'999',ma:1},
               {id:'ft',name:'Tiền nhà',a:500000,code:'gd'}]});
ctx.__set(db,T11);
eq(F.fixedPaid(db.fixedItems[0],T11).tien,554444,'A.I (mục con hd_ai, không có mã tài khoản) → tự nhận 554.444');
ok(F.dongCoDinh(db.fixedItems[0]).includes('cdx-o cdx-ok')&&F.dongCoDinh(db.fixedItems[0]).includes('24/11'),'hiện ✓ và "24/11"');
eq(F.fixedPaid(db.fixedItems[1],T11).rows.map(t=>t.id),[2],'yoga (Sức khỏe, mã tài khoản) → tự nhận 11/11; thuốc Sức khỏe KHÔNG bị nhận nhầm');
ok(F.dongCoDinh(db.fixedItems[2]).includes('Chọn giao dịch đã trả')&&F.dongCoDinh(db.fixedItems[2]).includes('Dây chuyền'),'Tiền nhà chưa nhận được → nút chọn, gợi ý khoản gần số tiền');
F.fxChon('ft','4'); db=ctx.__db(); ctx.__set(db,T11);
eq([db.txns[3].fx,db.txns[3].c],['ft','gd'],'Vy chọn → gắn khoản cố định, đổi sang nhóm của nó (tránh đếm hai lần)');
eq(F.fixedOfGroup('gd',T11).da,500000,'Tiền nhà tính là đã trả');
ok(F.dongCoDinh(db.fixedItems[2]).includes('Vy chọn'),'ghi "Vy chọn"');
const b0=F.bangTien(T11).tongRa;
delete db.txns[3].fx; db.txns[3].c='qa'; ctx.__set(db,T11);
F.fxKhongL('ft',1); db=ctx.__db(); ctx.__set(db,T11);
eq(F.fixedOfGroup('gd',T11).plan,0,'"tháng này không trả" → không giữ chỗ 500.000');
ok(F.dongCoDinh(db.fixedItems[2]).includes('tháng này không trả'),'ghi "tháng này không trả"');
HOM='2026-12-05'; ctx.__set(db,T12); eq(F.fixedOfGroup('gd',T12).plan,500000,'chỉ tháng 11 — tháng 12 lại giữ chỗ bình thường');

console.log('\n5 · Quỹ phòng PCN (ví dụ Vy duyệt: người A 1.000.000 + người B 200.000)');
HOM='2026-12-01';
db=goc([{id:1,d:'2026-10-14',tm:'16:28',t:'thu',a:600000,c:'divay',s:'bidv',n:'Nhận tiền từ Le Van A'}],
  {opens:{bidv:486048,vi:0,tm:0},
   debts:[{id:'dT',name:'Nhận tiền từ Le Van A',nguoi:'Lê Văn A',kind:'no',mode:'quy',principal:600000,start:'2026-10-14'},
          {id:'dT0',name:'Lê Văn A',nguoi:'Lê Văn A',kind:'no',mode:'quy',principal:400000,start:''},
          {id:'dH',name:'Trần Thị B',nguoi:'Trần Thị B',kind:'no',mode:'quy',principal:200000,start:''},
          {id:'dL',name:'Vay mua laptop',kind:'no',mode:'canhan',principal:300000,start:'2026-09-02'}]});
ctx.__set(db,T12);
const tong=Object.values(F.balances()).reduce((s,x)=>s+x,0);
eq([tong,F.quyGiu(),tong-F.quyGiu()],[1086048,1200000,-113952],'1.086.048 − 1.200.000 = −113.952');
h=F.khoiQuyBao(tong);
ok(h.includes('Số dư hiện tại</small><b class="">1.086.048<')&&h.includes('Quỹ chưa chuyển</small><b class="">1.200.000<')&&h.includes('<b class="am">−113.952<'),'dải cảnh báo: 1.086.048 − 1.200.000 = −113.952 (đỏ)');
eq(F.quyNguoi().map(p=>[p.ten,p.tong]),[['Lê Văn A',1000000],['Trần Thị B',200000]],'người góp: người A 1.000.000, người B 200.000');
ok(/Trước 01\/09<\/span><b>400\.000/.test(F.khoiQuy())&&/14\/10<\/span><b>600\.000/.test(F.khoiQuy()),'xổ người góp ra từng lần: Trước 01/09 400.000 · 14/10 600.000');
ok(!F.nguoiNo().some(p=>/Lê Văn A|Trần Thị B/.test(p.ten))&&F.debtTotals().no===300000,'tab Nợ KHÔNG còn tiền quỹ; chỉ laptop 300.000');
{const a=F.thanhKhoan(T12).conDuoc; db.debts.forEach(d=>{if(d.mode==='quy')d.mode='canhan';}); ctx.__set(db,T12);
 const b=F.thanhKhoan(T12).conDuoc; db.debts.forEach(d=>{if(d.id!=='dL')d.mode='quy';}); ctx.__set(db,T12);
 eq(a,b,'đánh dấu tiền quỹ KHÔNG đổi "Số tiền còn lại được dùng để chi" (công thức giữ nguyên)');}
const t10=F.bangTien(T10);
els['qb-a']={value:'300.000'}; els['qb-s']={value:'bidv'}; els['qb-d']={value:'01/12/26'};
F.quyBoLuu(); db=ctx.__db(); ctx.__set(db,T12);
eq(F.quyGiu(),900000,'phòng chi 300.000 từ quỹ → còn giữ 900.000');
eq(db.txns.filter(t=>t.quy).map(t=>t.a).reduce((s,x)=>s+x,0),300000,'ghi khoản Trả nợ 300.000 (gắn khoản quỹ)');
eq(F.bangTien(T12).vayRong,300000,'(5) Tiền vay mượn tháng 12 = 300.000 — bảng vẫn cộng về số dư');
eq(F.bangTien(T12).cuoi,tong-300000,'số dư giảm đúng 300.000');
eq(F.bangTien(T10).cuoi,t10.cuoi,'tháng 10 không đổi');
els['qb-a']={value:'2.000.000'}; F.quyBoLuu(); eq(ctx.__db().txns.filter(t=>t.quy).length,db.txns.filter(t=>t.quy).length,'chi nhiều hơn số đang giữ → không ghi');
els['qg-ten']={value:'Lê Văn An'}; els['qg-a']={value:'150.000'}; els['qg-truoc']={checked:false}; els['qg-d']={value:'01/12/26'}; els['qg-s']={value:'bidv'};
F.quyGopLuu(); db=ctx.__db(); ctx.__set(db,T12);
eq([F.quyGiu(),db.txns[db.txns.length-1].c],[1050000,'divay'],'ghi góp có ngày: +150.000 giữ hộ, giao dịch Đi vay');
els['qg-ten']={value:'Trần Bình'}; els['qg-a']={value:'50.000'}; els['qg-truoc']={checked:true};
const n0=db.txns.length; F.quyGopLuu(); db=ctx.__db(); ctx.__set(db,T12);
eq([F.quyGiu(),db.txns.length],[1100000,n0],'ghi góp trước khi theo dõi: +50.000 giữ hộ, KHÔNG thêm giao dịch');

console.log('\n6 · Chốt sổ bước 5 — nhóm vượt hạn mức');
HOM='2026-12-01';
db=goc([{id:1,d:'2026-11-03',t:'chi',a:900000,c:'qa',s:'bidv',n:'Áo'},
  {id:2,d:'2026-11-04',t:'chi',a:300000,c:'an',s:'bidv',n:'Ăn'},
  {id:3,d:'2026-11-05',t:'chi',a:100000,c:'di',s:'bidv',n:'Xăng'},
  {id:4,d:'2026-11-06',t:'chi',a:2500000,c:'gd',s:'bidv',n:'Đám cưới'}],
  {budgets:{qa:500000,an:1000000,di:500000,gd:500000},batDau:'2026-11-01',opens:{bidv:9000000,vi:0,tm:0}});
ctx.__set(db,T12);
let q=F.vhNhom(T11);
eq(q.vuot.map(x=>[x.id,x.v]),[['qa',400000],['gd',2000000]],'nhóm vượt: Quần áo 400.000, Gia đình 2.000.000');
eq(q.du.map(x=>[x.id,x.a]).sort(),[['an',700000],['di',400000]].sort(),'nhóm còn dư: Ăn uống 700.000, Di chuyển 400.000');
ok(!F.vhXong(T11),'chưa chọn → chưa chốt được');
let x=F.vhXem(T11);
eq([x.gd.no,x.gd.tru],[2000000,500000],'không bù: Gia đình tháng 12 trừ được 500.000 (hết hạn mức), dồn tiếp 1.500.000');
F.vhK('qa','bu'); F.vhGo('qa','di','200.000'); F.vhGo('qa','an','50.000');
ok(!F.vhXong(T11),'mới quyết Quần áo → chưa đủ');
x=F.vhXem(T11); eq(x.qa.no,150000,'bù 200.000 từ Di chuyển + 50.000 từ Ăn uống → Quần áo còn 150.000 trừ vào tháng 12');
F.vhK('gd','tru'); ok(F.vhXong(T11),'quyết đủ cả hai nhóm → chốt được');
ok(F.khoiVuot(T11).includes('Dồn tiếp sang tháng sau nữa')&&F.khoiVuot(T11).includes('1.500.000'),'hiện "dồn tiếp sang tháng sau nữa 1.500.000"');
F.vhGo('gd','an','800.000'); ctx.__vh().gd.k='bu';
ok(!F.vhXong(T11),'gõ 800.000 từ Ăn uống (chỉ còn 650.000 sau khi Quần áo lấy 50.000) → báo lỗi, khóa chốt');
ok(F.khoiVuot(T11).includes('class="loi"'),'ô nhập đỏ');
F.vhK('gd','tru');
eq(ctx.__db().offsets.length,0,'tính thử KHÔNG ghi gì vào sổ');
/* ghi như chotSo làm */
const vh=ctx.__vh(); Object.entries(vh).forEach(([gg,c])=>{if(c.k==='bu')Object.entries(c.ds).forEach(([tu,a])=>db.offsets.push({m:'2026-11',from:tu,to:gg,a}));});
ctx.__set(db,T12);
eq([F.noVuot('qa',T12),F.noVuot('gd',T12),F.truVuot('gd',T12)],[150000,2000000,500000],'sau khi chốt: tháng 12 trừ Quần áo 150.000, Gia đình trừ 500.000 / còn dồn');
const T1=new Date(2027,0,1); eq(F.noVuot('gd',T1)>0,true,'Gia đình tháng 12 trừ không hết → dồn tiếp sang tháng 1');

console.log('\n7 · Bước 5 bản 12b (Vy 04/12/2026)');
db=goc([{id:1,d:'2026-11-03',t:'chi',a:900000,c:'qa',s:'bidv',n:'Áo'},
  {id:2,d:'2026-11-04',t:'chi',a:300000,c:'an',s:'bidv',n:'Ăn'},
  {id:3,d:'2026-11-05',t:'chi',a:100000,c:'di',s:'bidv',n:'Xăng'},
  {id:4,d:'2026-11-06',t:'chi',a:2500000,c:'gd',s:'bidv',n:'Đám cưới'}],
  {budgets:{qa:500000,an:1000000,di:500000,gd:500000,tk:2000000},batDau:'2026-11-01',opens:{bidv:9000000,vi:0,tm:0}});
ctx.__set(db,T12); ctx.__vhDat({});
q=F.vhNhom(T11);
ok(!q.du.some(x=>x.id==='tk'),'Tiết kiệm (chưa chuyển 2.000.000) KHÔNG nằm trong nhóm còn dư để bù');
F.vhChonNguon('qa','an'); eq(ctx.__vh().qa.ds,{an:400000},'chạm Ăn uống cho Quần áo → tự điền 400.000 (đủ phần vượt, nhỏ hơn 700.000 còn dư)');
{const h=F.khoiVuot(T11); ok(!h.includes('NaN'),'Quần áo bù đủ → dòng tổng KHÔNG còn NaN');
  ok(h.includes('Đã bù đủ phần vượt'),'hiện "Đã bù đủ phần vượt"');
  ok(/class="t"><b>Gia đình[^<]*<\/b><small class="cho">chưa chọn/.test(h),'dòng thu gọn của nhóm chưa chọn ghi "chưa chọn"');
  ok(h.includes('data-xo="vhmgd" data-open="0"'),'mỗi nhóm vượt thu gọn mặc định');}
F.vhChonNguon('gd','an'); eq(ctx.__vh().gd.ds,{an:300000},'chạm Ăn uống cho Gia đình → chỉ còn 300.000 (700.000 − 400.000 Quần áo đã lấy)');
F.vhChonNguon('gd','di'); eq(ctx.__vh().gd.ds,{an:300000,di:400000},'chạm thêm Di chuyển → điền 400.000, bù tiếp');
F.vhChonNguon('gd','an'); eq(ctx.__vh().gd.ds,{di:400000},'chạm Ăn uống lần nữa → bỏ chọn');
F.vhChonNguon('qa','di'); eq(ctx.__vh().qa.ds,{an:400000},'phủ định: Quần áo đã bù đủ → chạm thêm nhóm khác không điền gì');
/* giữ lựa chọn khi thoát app */
const kho={}; ctx.localStorage={getItem:k=>k in kho?kho[k]:null,setItem:(k,v)=>{kho[k]=String(v);},removeItem:k=>{delete kho[k];}};
const bs=F.chotCan().bs;
ctx.__xn({bidv:'y',vi:'y',tm:'y'},{bidv:bs.bidv,vi:bs.vi||0,tm:999});
F.giuChot(); ok(!!kho['sochi:chot'],'lựa chọn chốt sổ được ghi vào bộ nhớ máy');
ctx.__vhDat({}); ctx.__xn({},{}); F.layChot();
eq(ctx.__vh(),{qa:{k:'bu',ds:{an:400000}},gd:{k:'bu',ds:{di:400000}}},'mở lại app: lựa chọn bù vẫn còn');
eq(ctx.__xn(),{bidv:'y',vi:'y'},'"Khớp" của Tiền mặt bị bỏ vì số dư đã khác lúc bấm — phải bấm lại');
eq(ctx.__db().offsets.length,0,'giữ lựa chọn KHÔNG ghi gì vào sổ');
ctx.localStorage={getItem:()=>null,setItem(){},removeItem(){}};

console.log('\n8 · Số vượt trên dòng thu gọn = phần còn lại sau khi bù (Vy 04/12/2026)');
ctx.__set(db,T12); ctx.__vhDat({gd:{k:'bu',ds:{di:400000}},qa:{k:'bu',ds:{an:400000}}});
{const h=F.khoiVuot(T11);
  ok(/class="t"><b>Gia đình[\s\S]*?<\/span><span class="am">vượt 1\.600\.000<\/span>/.test(h),'Gia đình vượt 2.000.000, bù 400.000 → dòng thu gọn ghi "vượt 1.600.000"');
  ok(!/class="t"><b>Gia đình[\s\S]*?<\/span><span class="am">vượt 2\.000\.000<\/span>/.test(h),'phủ định: KHÔNG còn ghi vượt 2.000.000 ở dòng thu gọn');
  ok(h.includes('vượt ban đầu 2.000.000'),'phần xổ ra vẫn ghi "vượt ban đầu 2.000.000"');
  ok(/class="t"><b>Quần áo[\s\S]*?<span class="vh-het">hết vượt<\/span>/.test(h),'Quần áo bù đủ → "hết vượt"');}
ctx.__vhDat({});

console.log('\n'+(loi?'✗ '+loi+' LỖI':'✓ ĐẠT HẾT'));
process.exit(loi?1:0);
