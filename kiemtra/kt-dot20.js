/* Đợt 20 (Vy duyệt phác thảo 33, 16/12/2026, v=55): bỏ khối Mục tiêu ở Tổng quan, thay bằng dòng nhắc góp khi tháng còn ≤ 7 ngày;
   thẻ Đã chi: nhãn Thực chi + dòng "Đã thu … · tính đến"; xổ từng nguồn − đỏ / + xanh lá. Số liệu là số GIẢ (kho công khai). */
const fs=require('fs'), path=require('path'), vm=require('vm');
let code=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
code=code.slice(0,code.indexOf("try{\n  const mf="));
code+=`
globalThis.__set=(db,cur)=>{DB=db;cursor=cur;tab='home';open={};msg='';pending=null;NS=null;nsHop=null;bTab='plan';memoClear();};
globalThis.__E=s=>eval(s);`;
let HOM='2026-12-07';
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
const mv=(d,a,s,s2,n,them)=>Object.assign({id:nid++,d,t:'mv',a,s,s2,n},them||{});
const nap=(db,cur)=>{E('migrate')(db); ctx.__set(db,cur||new Date(2026,11,1)); return db;};
/* Số GIẢ. Kế hoạch tháng 12: "Học tiếng" 3.000.000, Quỹ dự phòng 300.000. Đã góp "Học tiếng": +1.500.000 vào MB, +2.000.000 chi,
   −1.500.000 rút → 2.000.000. Còn cần góp: 1.000.000 + 300.000 = 1.300.000. Tiết kiệm 500.000 KHÔNG được nhắc. */
const so=()=>({v:16,txns:[
    {id:nid++,d:'2026-12-01',t:'thu',a:4000000,c:'luong',s:'bidv',n:'Lương'},
    mv('2026-12-07',1500000,'bidv','mb','Chuyển sang MB',{mt:'g1'}),
    tx('2026-12-07',2000000,'ht_khoa','Trả học phí',{mt:'g1'}),
    mv('2026-12-12',1500000,'mb','bidv','Rút từ MB',{mt:'g1'}),
    mv('2026-12-13',400000,'bidv','mb','Gửi tiết kiệm'),
    mv('2026-12-14',100000,'mb','bidv','Rút tiết kiệm'),
    mv('2026-12-15',200000,'bidv','zp','Bỏ quỹ'),
    tx('2026-12-05',300000,'an','Ăn')],
  debts:[],budgets:{an:1000000,ht:500000,tk:500000},bm:{},goals:[{id:'g1',name:'Học tiếng',target:6000000,due:'2027-01'}],
  fixedItems:[],roll:{},offsets:[],draws:[],income:4000000,rules:{},opens:{bidv:5000000,vi:0,tm:0,mb:1000},checks:{},opts:{},chainOK:{},
  goalPlan:{mode:'auto',a:0},efTarget:9000000,payDays:{k1:[1,5],k2:[15,25]},ngayOK:{},chot:{},chotLS:[],
  nsChot:{'2026-12':{luc:1,lh:1500000,dc:[],gop:{mt:{g1:3000000,__ef:300000},tong:3300000}}},lichThu:{},batDau:'2026-11-01',spl:[]});
const goi=()=>E('alerts()').find(a=>a.k==='gopNhac');

console.log('1 · Nhắc góp cuối tháng');
HOM='2026-12-25'; nap(so());
let g=goi();
ok(g&&g.t==='Tháng 12 còn 7 ngày · cần góp <b>1.300.000</b> cho mục tiêu','25/12 (còn 7 ngày tính cả hôm nay): nhắc cần góp 1.300.000',g&&g.t);
ok(g&&g.cls==='amber','dòng nhắc màu cam như các cảnh báo cần làm');
ok(!g.t.includes('chưa góp'),'đã góp một phần → KHÔNG ghi "chưa góp"');
let k=E('khoiGopNhac(new Date(2026,11,1))');
ok(k.includes('Học tiếng')&&k.includes('đã góp '+M(2000000)+' / '+M(3000000))&&k.includes('<b>'+M(1000000)+'</b>'),'xổ: Học tiếng còn 1.000.000 (đã góp 2.000.000 / 3.000.000)');
ok(k.includes('Quỹ dự phòng')&&k.includes('<b>'+M(300000)+'</b>'),'xổ: Quỹ dự phòng còn 300.000');
ok(!k.includes('Tiết kiệm'),'KHÔNG nhắc Tiết kiệm & Đầu tư');
ok(k.includes('tk-bang')&&k.includes('ct-r sub')&&k.includes("go('goal')"),'xổ theo chuẩn chung (tk-bang, ctS) và có nút sang tab Mục tiêu');
let h=E('vHome()');
ok(h.includes('data-xo="gopNhac"')&&h.includes('cần góp <b>'+M(1300000)+'</b>'),'Tổng quan có dòng nhắc và khối xổ gopNhac');
ok(/data-tg="gopNhac"[^>]*onclick="toggle\('gopNhac'\)"/.test(E('khoiCanhBao(alerts())')),"bấm dòng nhắc → toggle('gopNhac'), xổ ngay dưới dòng (v=68)");
ok(!h.includes('<b>Mục tiêu</b>')&&!h.includes('class="mt1"'),'không còn khối Mục tiêu cũ ở Tổng quan');

HOM='2026-12-24'; nap(so());
ok(!goi(),'24/12 (còn 8 ngày) → chưa nhắc');
ok(!E('vHome()').includes('data-xo="gopNhac"'),'…và không có khối xổ');
HOM='2026-12-31'; nap(so());
ok(goi()&&goi().t.startsWith('Tháng 12 còn 1 ngày'),'31/12 → "còn 1 ngày"');

HOM='2026-12-25';
let db=so(); db.txns.push(tx('2026-12-20',1000000,'ht_khoa','Học phí đợt 2',{mt:'g1'}),mv('2026-12-21',300000,'bidv','mb','Góp quỹ',{mt:'__ef'})); nap(db);
ok(!goi(),'góp đủ cả hai (thêm 1.000.000 và 300.000) → hết nhắc');
db=so(); db.txns.push(tx('2026-12-20',600000,'ht_khoa','Học phí đợt 2',{mt:'g1'})); nap(db);
ok(goi()&&goi().t.includes('<b>'+M(700000)+'</b>'),'góp thêm 600.000 → còn 400.000 + 300.000 = 700.000');
db=so(); db.txns=db.txns.filter(t=>!t.mt); nap(db);
ok(goi()&&goi().t==='Tháng 12 còn 7 ngày · chưa góp, cần góp <b>3.300.000</b> cho mục tiêu','chưa góp đồng nào → "chưa góp, cần góp 3.300.000"',goi()&&goi().t);
db=so(); delete db.nsChot['2026-12'].gop; nap(db);
ok(!goi(),'tháng chưa có kế hoạch góp → không nhắc');
nap(so(),new Date(2026,10,1));
ok(!E('gopNhac(new Date(2026,10,1))'),'xem tháng đã qua → không nhắc');

console.log('2 · Thẻ Đã chi');
nap(so()); h=E('vHome()');
ok(h.includes('<div class="hx-dong"><div class="sum">')&&h.includes('<span class="hx-tag">Thực chi</span></div>'),'"Thực chi" là nhãn nằm cạnh số đã chi');
ok(h.includes('Đã thu: <b>'+M(4000000)+'</b> <small>· tính đến 25/12</small>'),'dòng dưới: "Đã thu: 4.000.000 · tính đến 25/12" (= Thu nhập)');
ok(!h.includes('· Thu nhập <b>')&&!h.includes('<div class="sub">Thực chi'),'không còn "Thực chi · Thu nhập" chung một dòng');
db=so(); db.txns=db.txns.filter(t=>t.c!=='luong'); nap(db);
ok(!E('vHome()').includes('Đã thu:'),'chưa có thu nhập → không ghi "Đã thu"');

console.log('3 · Xổ từng nguồn: − đỏ, + xanh lá');
nap(so());
const bidv=E("ngDong(new Date(2026,11,1),SRC[0],0,false,null)"), b=E('balances()');
ok(bidv.includes('<span class="ng-am">−'+M(4400000)+'</span>'),'BIDV Đã chi −4.400.000 màu đỏ');
ok(bidv.includes('<span class="ng-duong">+'+M(5600000)+'</span>'),'BIDV Đã thu +5.600.000 màu xanh lá');
eq(5000000-4400000+5600000,b.bidv,'kiểm chéo: 5.000.000 − 4.400.000 + 5.600.000 = số dư BIDV');
ok(bidv.includes('<b><span class="ng-am">−'+M(2000000)+'</span></b>')&&bidv.includes('<b><span class="ng-duong">+'+M(4000000)+'</span></b>'),'từng giao dịch cũng mang dấu và màu (−2.000.000, +4.000.000)');
ok(bidv.includes('+'+M(5000000))&&!bidv.includes('ng-duong">+'+M(5000000)),'Đầu tháng +5.000.000 giữ màu chữ thường');
const vi=E("ngDong(new Date(2026,11,1),SRC[1],0,false,null)");
ok(vi.includes('<span class="ng-am">−0</span>')&&vi.includes('<span class="ng-duong">+0</span>'),'nguồn không có giao dịch: −0 / +0');
let nhieu=so(); for(let i=0;i<6;i++)nhieu.txns.push(tx('2026-12-1'+i,10000,i%2?'an':'gt','Món '+i)); nap(nhieu);
const gom=E("ngDong(new Date(2026,11,1),SRC[0],0,false,null)");
ok(/nhóm<\/i><\/span><b><span class="ng-am">−/.test(gom)&&gom.includes('khoản</i></span><b><span class="ng-am">−'),'nhiều hơn 5 khoản → dòng nhóm cũng đỏ có dấu −');

console.log('4 · "Xem chi tiết" của tháng đang chạy xổ tới từng giao dịch');
nap(so());
const pw=E('paceWhy2(pace(cursor))');
ok(pw.includes('data-k="ct3"')&&pw.includes('data-k="c3r0"')&&pw.includes('class="c3-r"'),'Thực chi → mục con → giao dịch (cùng bảng nhiều cấp với tháng đã chốt)');
ok(pw.includes('<span class="c3-n sm-wrap">Lương</span><b>'+M(4000000)+'</b>'),'Thực thu xổ ra giao dịch Lương 4.000.000');
ok(pw.includes('<span class="c3-n sm-wrap">Trả học phí</span><b>'+M(2000000)+'</b>'),'dòng Góp mục tiêu xổ ra khoản "Trả học phí" 2.000.000');
const bc=E('bangChiTiet(bangTien(cursor),cursor)'), lh=bc.ra.find(v=>v.n==='Chi linh hoạt'), gm=bc.ra.find(v=>v.n==='Góp mục tiêu');
eq(lh.nhom.reduce((s,g)=>s+g.a,0),lh.a,'Σ nhóm của Chi linh hoạt = dòng Chi linh hoạt');
ok(!lh.nhom.some(g=>g.l.some(z=>z.mt)),'khoản góp mục tiêu KHÔNG bị liệt kê lẫn trong Chi linh hoạt');
eq(gm.l.reduce((s,z)=>s+z.a,0),gm.a,'Σ giao dịch của Góp mục tiêu = dòng Góp mục tiêu');

console.log('5 · KẾT QUẢ (phác thảo 34, v=56)');
HOM='2026-12-16';
db=so(); db.nsChot['2026-12'].dc=[{id:'dc1',ten:'Đám cưới bạn',ma:'gd_cuoi',a:700000}];
db.fixedItems=[{id:'f1',name:'Tiền nhà',a:1200000,code:'gt'}]; nap(db);
let q=E('thanhKhoan(cursor)'), w=E('paceWhy2(pace(cursor))');
ok(!w.includes('Nợ, cố định chưa trả')&&w.replace(/\u00a0/g,' ').includes('Nợ và chi phí cố định còn phải chi'),'đổi tên: "Nợ và chi phí cố định còn phải chi"');
ok(w.includes('Khoản chi biết trước chưa dùng')&&w.includes('Đám cưới bạn')&&w.includes('Tiền nhà'),'dòng đó xổ ra nợ, cố định chưa trả VÀ khoản chi biết trước chưa dùng');
eq(q.dcCon,700000,'khoản chi biết trước chưa dùng 700.000 (trước đây bị trừ mà không hiện)');
ok(w.includes('<b>'+M(q.noConPhai+q.cdLeft+q.dcCon)+'</b>'),'số của dòng = nợ + cố định + khoản chi biết trước');
eq(q.tien+q.luongChuaVe-(q.noConPhai+q.cdLeft+q.dcCon)-q.B,q.conTien,'kiểm chéo: (6) + (7) − (8) − (9) = Tiền thật trừ để dành');
ok(w.includes('Số dư hiện tại')&&w.includes('<b>'+M(q.tien)+'</b>'),'(6) Số dư hiện tại 3 nguồn để chi hiện thành dòng');
ok(w.includes('Tiết kiệm & Đầu tư còn phải chuyển')&&w.includes('Góp mục tiêu còn thiếu'),'Cần để dành xổ ra Tiết kiệm còn phải chuyển + Góp mục tiêu còn thiếu');
eq(q.B,200000+1300000,'Cần để dành = Tiết kiệm (500.000 − đã chuyển MB 400.000 − 100.000 rút = 300.000 → còn 200.000) + góp còn thiếu 1.300.000');
ok(w.includes('kế hoạch '+M(500000)+' − đã chuyển '+M(300000)),'xổ ghi rõ kế hoạch 500.000 − đã chuyển 300.000');
const on=(w.match(/class="chn-o on"/g)||[]).length;
eq(on,1,'đúng MỘT ô được đánh dấu Đang dùng');
ok(q.theoTien?/chn-o on"><em>✓ Đang dùng<\/em><span>Theo tiền thật/.test(w):/chn-o on"><em>✓ Đang dùng<\/em><span>Theo hạn mức/.test(w),'ô Đang dùng là ô có số nhỏ hơn');
ok(!/số dư cả 5 nguồn/i.test(w),'không còn dòng Số dư cả 5 nguồn');

console.log('6 · Số tiền còn lại được dùng để chi: bỏ qua số âm (v=57)');
HOM='2026-12-16';
const kq=db2=>{nap(db2);return E('thanhKhoan(cursor)');};
q=kq(so());
ok(q.conHM>=0&&q.conTien>=0,'sổ mẫu: hai số đều ≥ 0 ('+M(q.conHM)+' / '+M(q.conTien)+')');
eq(q.conDuoc,Math.min(q.conHM,q.conTien),'hai số ≥ 0 → vẫn lấy số nhỏ hơn');
ok(!E('vHome()').includes('kd-vuot'),'chưa vượt hạn mức → không có dòng cảnh báo');
db=so(); db.txns.push(tx('2026-12-10',3000000,'an','Ăn tiệc lớn')); q=kq(db);
ok(q.conHM<0&&q.conTien>=0,'chi thêm 3.000.000: hạn mức âm '+M(q.conHM)+', tiền thật còn '+M(q.conTien));
eq(q.conDuoc,q.conTien,'hạn mức âm → lấy tiền thật (KHÔNG lấy số âm)');
eq([q.theoTien,q.vuotHM],[true,-q.conHM],'đánh dấu đang dùng ô Theo tiền thật; vượt = −hạn mức còn lại');
h=E('vHome()');
ok(h.includes('<div class="kd-vuot"><span>⚠ Chi vượt hạn mức linh hoạt</span> <b>'+M(E('pace(cursor)').daChi)+' / '+M(E('pace(cursor)').duTru)+'</b> <span>· vượt '+M(q.vuotHM)+'</span></div>'),'thẻ có dòng cảnh báo "Chi vượt hạn mức linh hoạt đã chi / hạn mức · vượt …"');
ok(/chn-o on"><em>✓ Đang dùng<\/em><span>Theo tiền thật/.test(E('paceWhy2(pace(cursor))')),'Xem chi tiết: ô Đang dùng là Theo tiền thật');
db=so(); db.txns.push(tx('2026-12-10',3000000,'an','Ăn tiệc lớn')); db.opens.bidv=0; q=kq(db);
ok(q.conHM<0&&q.conTien<0,'thêm: BIDV đầu tháng 0 → cả hai âm ('+M(q.conHM)+' / '+M(q.conTien)+')');
{const S=E('thanhKhoan(cursor)').tien, F=q.cuoi;
 eq(q.conDuoc,S>0?Math.min(S,F):S,'cả hai âm → theo số dư hiện tại ('+M(S)+'), không lấy số thiếu ít hơn, không đưa về 0 (Vy 17/12)');
 ok(q.conDuoc!==Math.max(q.conHM,q.conTien)||S===Math.max(q.conHM,q.conTien),'phủ định: không còn lấy số thiếu ít hơn');
 const h=E('vHome()');
 ok(h.includes('lapLaiNS()')&&h.includes('bắt buộc'),'cả hai âm, số dư ≤ 0 hoặc sau khi tiền về vẫn âm → nút "Lập lại ngân sách" bắt buộc');
 const x=E('paceWhy2(pace(cursor))');
 ok(x.includes('Cả hai đều âm · theo số dư hiện tại')&&!x.includes('thiếu ít hơn')&&!x.includes('bỏ qua số âm'),'Xem chi tiết: tiêu đề "Cả hai đều âm · theo số dư hiện tại"');
 ok(x.includes('chn-kq')&&x.includes(q.conDuoc<0?'−'+M(-q.conDuoc):M(q.conDuoc)),'Số tiền còn lại được dùng để chi = số trên thẻ');
 ok(!x.includes('chn-o on'),'cả hai ô đều không "Đang dùng" (đang theo số dư hiện tại)');}

console.log(loi?'\n✗ '+loi+' điểm sai':'\n✓ tất cả đạt');
process.exitCode=loi?1:0;
