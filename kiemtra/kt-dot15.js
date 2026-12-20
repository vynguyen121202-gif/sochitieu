/* v=52: ★ chỉ ghi nhận; ra ngoài hạn mức cần thêm t.nhm — dữ liệu dưới đây gắn cả hai (như migrate v16).
   Đợt 15 (Vy duyệt 06/12/2026): ★ Thành tựu = khoản cho đi không nhận lại → KHÔNG tính vào hạn mức nhóm.
   Bỏ khỏi "đã chi" của hạn mức (vượt, khấu trừ tháng sau, nhịp tiêu, khoản chi biết trước), nhưng VẪN ở (3) Thực chi
   và số dư. Không áp cho Tiết kiệm, Cho mượn, Trả nợ. Số liệu là số GIẢ (kho công khai). */
const fs=require('fs'), path=require('path'), vm=require('vm');
let code=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
code=code.slice(0,code.indexOf("try{\n  const mf="));
code+=`
globalThis.__set=(db,cur)=>{DB=db;cursor=cur;tab='home';open={};msg='';pending=null;NS=null;nsHop=null;bTab='plan';memoClear();};
globalThis.__E=s=>eval(s);`;
let HOM='2026-12-06';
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
const T11=new Date(2026,10,1), D10="new Date(2026,9,1)", D11="new Date(2026,10,1)";
let nid=1;
const tx=(d,a,c,n,them)=>Object.assign({id:nid++,d,t:'chi',a,c,s:'bidv',n:n||c},them||{});
/* Gia đình hạn mức 500.000: tháng 10 chi thường 800.000 + 2.000.000 ★ cho em mua xe → vượt 300.000 (không phải 2.300.000) */
const goc=()=>({v:15,txns:[tx('2026-10-03',800000,'gd_qua','Quà'),tx('2026-10-20',2000000,'gd_ae','Chuyển tiền cho em mua xe',{tt:1,nhm:1}),
    tx('2026-10-05',1000000,'tk','Gửi tiết kiệm',{tt:1,nhm:1}),tx('2026-10-06',300000,'muon','Cho bạn mượn',{tt:1,nhm:1}),
    {id:nid++,d:'2026-10-01',t:'thu',a:9000000,c:'luong',s:'bidv',n:'Lương'}],
  debts:[],budgets:{gd:500000,an:500000},bm:{},goals:[],fixedItems:[],
  roll:{},offsets:[],draws:[],income:9000000,rules:{},opens:{bidv:1000000,vi:0,tm:0},checks:{},opts:{},chainOK:{},goalPlan:{mode:'auto',a:0},
  payDays:{k1:[5,10],k2:[15,25]},ngayOK:{},chot:{},chotLS:[],nsChot:{},lichThu:{},batDau:'2026-10-01',spl:[]});

console.log('\n1 · Hạn mức không tính khoản ★');
let db=goc(); ctx.__set(db,T11);
eq(E(`spentOf('gd',${D10})`),800000,'Gia đình tháng 10: đã chi của hạn mức = 800.000 (bỏ 2.000.000 ★)');
eq(E(`noVuot('gd',${D11})`),300000,'vượt chuyển sang tháng 11 = 800.000 − 500.000 = 300.000');
ok(E(`noVuot('gd',${D11})`)!==2300000,'KHÔNG phải 2.300.000');
eq(E(`tongKet(${D10}).vuot`).map(x=>[x.g.id,x.chenh]),[['gd',300000]],'Tổng kết tháng 10: Gia đình vượt 300.000');
eq(E(`pace(${D10}).daChi`),800000,'nhịp tiêu: đã chi linh hoạt 800.000');
eq(E(`pace(${D10}).bd.ttTong`),2000000,'rổ ★ Thành tựu 2.000.000');

console.log('\n2 · Tiền thật không đổi: vẫn ở (3) Thực chi và số dư');
const b=E(`bangTien(${D10})`);
const r=n=>(b.ra.find(x=>x.n===n)||{}).a;
eq(r('★ Ngoài hạn mức'),2000000,'(3) Thực chi có dòng "★ Ngoài hạn mức" 2.000.000');
eq(r('Chi linh hoạt'),800000,'dòng Chi linh hoạt 800.000');
eq(b.tongRa,3800000,'(3) Thực chi = 800.000 + ★ 2.000.000 + chuyển tiết kiệm 1.000.000 = 3.800.000 (cho mượn ở dòng (4))');
{ const d2=goc(); d2.txns.forEach(t=>delete t.tt); ctx.__set(d2,T11);
  const b2=E(`bangTien(${D10})`);
  eq([b2.tongRa,b2.cuoi],[b.tongRa,b.cuoi],'bỏ hết ★: Thực chi và số dư cuối tháng y hệt');
  ok(!b2.ra.some(x=>x.n==='★ Ngoài hạn mức'),'không có ★ thì KHÔNG có dòng "★ Ngoài hạn mức"');
  eq(E(`noVuot('gd',${D11})`),2300000,'không ★ thì vượt 2.300.000 như cũ');
  ctx.__set(db,T11); }

console.log('\n3 · Không áp cho Tiết kiệm, Cho mượn, Trả nợ');
eq(E(`spentOf('tk',${D10})`),1000000,'★ trên khoản gửi tiết kiệm: Tiết kiệm vẫn tính đủ 1.000.000');
eq(E(`spentOf('muon',${D10})`),300000,'★ trên khoản cho mượn: vẫn tính đủ 300.000');
eq(E(`pace(${D10}).bd.ttTong`),2000000,'rổ ★ chỉ gồm khoản Gia đình, không gồm tiết kiệm / cho mượn');

console.log('\n4 · Khoản chi biết trước không bị ★ ăn');
{ const d3=goc(); d3.nsChot={'2026-10':{luc:1,lh:0,dc:[{id:'x',ten:'Quà cho em',ma:'gd',a:2500000}]}}; ctx.__set(d3,T11);
  eq(E(`dcDung('gd',${D10})`),800000,'dành riêng 2.500.000 cho Gia đình: chỉ khoản thường 800.000 tính vào, ★ thì không');
  eq(E(`noVuot('gd',${D11})`),0,'không vượt (800.000 nằm trong phần dành riêng)');
  ctx.__set(db,T11); }

console.log('\n5 · Bấm / bỏ ★ đổi số ngay và báo rõ');
const id=String(db.txns[1].id);
E(`togNHM('${id}')`);
eq(E(`noVuot('gd',${D11})`),2300000,'bỏ ô ngoài hạn mức: khoản 2.000.000 tính lại vào hạn mức → vượt 2.300.000');
ok(E('msg').includes('tính lại vào hạn mức Gia đình tháng 10'),'báo "tính lại vào hạn mức Gia đình tháng 10"',E('msg'));
E(`togNHM('${id}')`);
eq(E(`noVuot('gd',${D11})`),300000,'tích lại: vượt 300.000');
ok(E('msg').includes('không còn tính vào hạn mức Gia đình tháng 10'),'báo "không còn tính vào hạn mức Gia đình tháng 10"',E('msg'));
E("msg=''"); E(`togTT('${String(db.txns[2].id)}')`);
ok(!E('msg').includes('hạn mức'),'bỏ ★ khoản Tiết kiệm: không báo gì về hạn mức',E('msg'));

/* ---- Góp trước nhập nhiều khoản một lần (Vy duyệt phác thảo 22 + thêm mục tiêu ngay trong hộp) ---- */
console.log('\n6 · Hộp Góp trước: mọi mục tiêu cùng lúc, thêm mục tiêu / khoản chi biết trước, lưu một lần');
const T12=new Date(2026,11,1);
const so6=()=>({v:15,txns:[tx('2026-11-03',100000,'an')],debts:[],budgets:{an:500000},bm:{},fixedItems:[],
  goals:[{id:'g1',name:'Học tiếng',target:2000000,due:'2027-01'},{id:'g2',name:'Mua máy ảnh',target:6000000,due:''}],
  roll:{},offsets:[],draws:[],income:5000000,rules:{},opens:{bidv:5000000,vi:0,tm:0},checks:{},opts:{},chainOK:{},goalPlan:{mode:'auto',a:0},efTarget:9000000,
  payDays:{k1:[5,10],k2:[15,25]},ngayOK:{},chot:{'2026-11':{luc:new Date('2026-12-02T20:00:00').getTime(),bidv:4900000,vi:0,tm:0,tong:4900000}},
  chotLS:[],nsChot:{},lichThu:{},batDau:'2026-10-01',spl:[]});
let d6=so6(); ctx.__set(d6,T12);
E("nsMo('gop')"); let h=E('nsHopGop()');
ok(['Quỹ dự phòng','Học tiếng','Mua máy ảnh'].every(t=>h.includes(t)),'cả ba mục tiêu hiện cùng lúc, không phải chọn từng cái');
ok(!h.includes('ns-loai')&&!h.includes('Chọn mục tiêu'),'KHÔNG còn hai tab "Mục tiêu / Khoản chi biết trước", không còn "Chọn mục tiêu"');
ok(h.includes('Chia đều tới hạn '+M(1000000))&&h.includes('Góp đủ '+M(2000000)),'Học tiếng (hạn 01/2027): Chia đều tới hạn 2.000.000 ÷ 2 tháng = 1.000.000 · Góp đủ 2.000.000 — thấy ngay, không cần chọn');
eq((h.match(/Chia đều tới hạn/g)||[]).length,1,'mục tiêu không ghi hạn (Quỹ dự phòng, Mua máy ảnh) KHÔNG có nút chia đều');
ok((h.match(/class="ns-them"/g)||[]).length===1&&h.includes('+ Thêm mục tiêu / khoản chi'),'một nút chung "+ Thêm mục tiêu / khoản chi"');
eq((h.match(/Thuộc hạng mục/g)||[]).length,2,'hai mục tiêu chưa có hạng mục có ô "Thuộc hạng mục"; Quỹ dự phòng thì không');
ok(h.includes('Xong · tháng này không góp'),'chưa gõ gì: nút "Xong · tháng này không góp"');

E("nsThem('moi');nsThem('dc');nsThem('dc')");
eq(E('[nsG.moi.length,nsG.dc.length]'),[1,2],'thêm 1 mục tiêu mới và 2 khoản chi biết trước trong cùng một lần mở hộp');
eq(E('nsGopSo().sai'),0,'dòng mới để trống thì không tính, không báo lỗi');
E(`nsG.mt.g1=1000000; nsG.hm.g1='ht_khoa';
   Object.assign(nsG.moi[0],{ten:'Du lịch Đà Lạt',tg:3000000,han:'2027-03',c:'gt_dichoi',a:1000000});
   Object.assign(nsG.dc[0],{ten:'Cưới bạn',ma:'gd_cuoi',a:500000}); Object.assign(nsG.dc[1],{ten:'',ma:'sk_kham',a:200000});`);
let s6=E('nsGopSo()');
eq([s6.tong,s6.sai],[2700000,1],'tổng 1.000.000 + 1.000.000 + 500.000 + 200.000 = 2.700.000; một dòng sai');
ok(String(Object.values(s6.loi)[0]).includes('Ghi tên khoản này'),'khoản chi biết trước có tiền mà chưa có tên → báo lỗi');
h=E('nsHopGop()');
ok(/ns-luu" onclick="nsGopLuu\(\)" disabled>Còn 1 dòng cần sửa/.test(h),'nút khóa: "Còn 1 dòng cần sửa"');
ok(h.includes('ns-the sai'),'mở lại hộp: dòng sai đỏ ngay');
E("nsGopLuu()"); ok(!E('NS.gx'),'còn dòng sai thì bấm Xong không lưu gì');
eq(E('nsDeu(3000000,nsThangToi("2027-03",nsThang()))'),750000,'mục tiêu mới 3.000.000 hạn 03/2027: chia đều 4 tháng (12, 1, 2, 3) = 750.000');
E("nsG.moi[0].a=3500000"); ok(String(E('nsGopSo().loi')[E('nsG.moi[0].id')]).includes('Góp nhiều hơn số tiền mục tiêu'),'mục tiêu mới góp 3.500.000 > 3.000.000 → báo lỗi');
E("nsG.moi[0].a=1000000; nsG.dc[1].ten='Khám răng'"); E("msg=''");
const hen=ctx.setTimeout; ctx.setTimeout=f=>{f();return 0;};   /* cho hộp đóng xong để thấy câu báo */
eq(E('nsGopSo().sai'),0,'sửa xong: không còn dòng sai');
E("nsGopLuu()");
const gm=d6.goals.find(g=>g.name==='Du lịch Đà Lạt');
ok(!!gm,'Xong: mục tiêu mới "Du lịch Đà Lạt" vào danh sách mục tiêu');
eq(gm&&[gm.target,gm.due,gm.c],[3000000,'2027-03','gt_dichoi'],'mục tiêu mới: 3.000.000 · hạn 03/2027 · hạng mục Đi chơi, du lịch');
eq(d6.goals.find(g=>g.id==='g1').c,'ht_khoa','Học tiếng nhận hạng mục Học tập › Khóa học');
ok(!('c' in d6.goals.find(g=>g.id==='g2')),'Mua máy ảnh không chọn gì → chưa ghi hạng mục, lần sau còn hỏi');
eq(E('NS.gop'),{g1:1000000,[gm&&gm.id]:1000000},'góp tháng 12: Học tiếng 1.000.000 · Du lịch Đà Lạt 1.000.000');
eq(E('NS.dc.map(x=>[x.ten,x.ma,x.a])'),[['Cưới bạn','gd_cuoi',500000],['Khám răng','sk_kham',200000]],'hai khoản chi biết trước lưu cùng lúc');
ctx.setTimeout=hen;
let n6=E('nsSo(nsThang())'); eq([n6.st,n6.gop],[2,2700000],'góp trước 2.700.000; không nhóm nào vượt nên qua luôn bước Khấu trừ, tới bước Hạn mức');
ok(E('msg').includes('Đã lưu 4 khoản · góp '+M(2700000)+' · thêm 1 mục tiêu'),'báo "Đã lưu 4 khoản · góp 2.700.000 · thêm 1 mục tiêu"',E('msg'));
E("nsMo('gop')"); h=E('nsHopGop()');
ok(h.includes('ns-hmuc')&&h.includes('value="'+M(1000000)+'"'),'mở lại: Học tiếng có thẻ hạng mục, ô góp còn 1.000.000');
eq((h.match(/Thuộc hạng mục/g)||[]).length,1,'mở lại: chỉ Mua máy ảnh còn ô "Thuộc hạng mục"');
E("nsThem('moi')"); E("nsGopLuu()");
eq(d6.goals.length,3,'dòng mục tiêu mới để trống thì không tạo mục tiêu rỗng');

console.log(loi?'\n✗ '+loi+' điểm hỏng':'\n✓ Đợt 15 đạt hết');
process.exitCode=loi?1:0;
