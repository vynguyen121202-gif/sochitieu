/* Đợt 13 (Vy duyệt phác thảo 18, 06/12/2026):
   1. Tab Ngân sách › Lập ngân sách = đúng khung bốn bước của lúc chốt sổ, cùng bản nháp; đã chốt thì chỉ đọc.
   2. Học quy tắc: đổi sang nhóm khác cùng loại → gỡ quy tắc, tài khoản vào "Dùng nhiều việc".
   3. Tháng đã chốt sổ chỉ xem: chỉ Tổng quan, các tab dưới khóa; ẩn nút chọn giao dịch của khoản cố định.
   Số liệu là số GIẢ (kho công khai). */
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
const ctx={console,Intl,Date:FD,Math,JSON,Object,Array,String,Number,isNaN,parseInt,parseFloat,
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
const T10=new Date(2026,9,1), T11=new Date(2026,10,1), T12=new Date(2026,11,1);
let nid=1;
const tx=(d,a,c,n,them)=>Object.assign({id:nid++,d,t:'chi',a,c,s:'bidv',n:n||c},them||{});
const goc=(txns,them)=>Object.assign({v:15,txns,debts:[],budgets:{an:500000,qa:500000,gd:300000},bm:{},goals:[],fixedItems:[],roll:{},offsets:[],draws:[],
  income:5000000,rules:{},opens:{bidv:5000000,vi:0,tm:0},checks:{},opts:{},chainOK:{},goalPlan:{mode:'auto',a:0},payDays:{k1:[5,10],k2:[15,25]},
  ngayOK:{},chot:{'2026-11':{luc:new Date('2026-12-02T20:00:00').getTime(),bidv:3500000,vi:0,tm:0,tong:3500000}},chotLS:[],nsChot:{},lichThu:{},
  batDau:'2026-10-01'},them||{});
const soCo=()=>goc([tx('2026-10-05',100000,'an'),tx('2026-11-03',1500000,'qa_ao','Áo khoác'),tx('2026-11-04',200000,'an')]);
const ve=()=>{E('render()'); return {app:els.app.innerHTML, nav:els.nav.innerHTML};};

console.log('\n1 · Học quy tắc: tài khoản dùng nhiều việc');
let db=soCo(); db.rules={'p:111':'an_cafe','p:222':'thuno'}; ctx.__set(db,T12);
E("learn({p:'111'},'an_ngoai')");
eq([db.rules['p:111'],!!(db.nhieuViec||{})['p:111']],['an_ngoai',false],'đổi mục con trong cùng nhóm (Cà phê → Ăn ngoài): học đè như cũ');
E("learn({p:'111'},'muon')");
eq([('p:111' in db.rules),db.nhieuViec['p:111']],[false,1],'đổi sang nhóm khác cùng loại chi (Ăn uống → Cho mượn): gỡ quy tắc, vào "Dùng nhiều việc"');
E("learn({p:'111'},'an')");
ok(!('p:111' in db.rules),'đã "nhiều việc" thì chọn nhóm lần sau KHÔNG học lại');
E("learn({p:'222'},'an_cafe')");
eq([db.rules['p:222'],!!db.nhieuViec['p:222']],['an_cafe',false],'quy tắc cũ khác loại (Thu nợ → chi Cà phê): học đè, không vào "nhiều việc"');
E("learn({p:'333'},'gt')"); eq(db.rules['p:333'],'gt','tài khoản mới: học bình thường');
E("learn({n:'Nhan tien tu Nguyen Van A',t:'thu'},'divay')"); E("learn({n:'Nhan tien tu Nguyen Van A',t:'thu'},'thuno')");
ok(Object.keys(db.nhieuViec).some(k=>k.startsWith('k:')),'quy tắc theo chữ (k:) cũng áp cùng cách: Đi vay → Thu nợ vào "nhiều việc"');
db.txns.push(tx('2026-12-03',1500000,'muon','Chuyển tiền mẹ',{p:'555'})); db.rules['p:555']='muon';
E("reCat('"+db.txns[db.txns.length-1].id+"','an')");
ok(!('p:555' in db.rules)&&db.nhieuViec['p:555']===1,'sửa nhóm ở tab Giao dịch (reCat) cũng gỡ quy tắc: mẹ Cho mượn → Ăn uống');
let h=E('vSet()');
ok(h.includes('Dùng nhiều việc — không tự xếp nhóm')&&h.includes("hocLai('p:111')")&&h.includes('TK 555'),'Cài đặt liệt kê tài khoản "nhiều việc" kèm nút Cho học lại');
E("hocLai('p:111')"); ok(!db.nhieuViec['p:111'],'Cho học lại → bỏ khỏi danh sách');
E("learn({p:'111'},'an_sang')"); eq(db.rules['p:111'],'an_sang','…và lần chọn sau học bình thường');
db=soCo(); ctx.__set(db,T12); h=E('vSet()');
ok(!h.includes('Dùng nhiều việc'),'chưa tài khoản nào "nhiều việc" thì KHÔNG hiện mục đó');

console.log('\n2 · Tab Ngân sách › Lập ngân sách = khung bốn bước');
db=soCo(); db.goals=[{id:'g1',name:'Mục tiêu A',target:2000000,due:'2027-01'}]; ctx.__set(db,T12); E("tab='budget'");
h=E('vBudget()');
ok(h.includes('ns-k1')&&h.includes('Góp trước tháng 12')&&h.includes('ns-do'),'tháng 11 đã chốt sổ, tháng 12 chưa lập: tab Ngân sách hiện khung bốn bước, dòng Góp đỏ');
ok(!h.includes('ls2-dau')&&!h.includes('dongLapNS'),'trong tab không có nút ✕ đóng màn phủ');
ok(!/Phân bổ theo mẫu|Lấy y hệt tháng|Đặt lại hạn mức|NGUỒN KHẢ DỤNG|setB\(/.test(h),'bảng cũ đã bỏ: không "Phân bổ theo mẫu", "Lấy y hệt tháng", "Đặt lại", "NGUỒN KHẢ DỤNG", ô gõ hạn mức');
ok(h.includes('Cách theo dõi từng nhóm')&&h.includes("toggleRoll('an')")&&h.includes('theo nhịp tiêu'),'giữ công tắc cộng dồn / theo nhịp tiêu ở khối "Cách theo dõi từng nhóm"');
ok(!h.includes("toggleRoll('muon')"),'Cho mượn vẫn không có chip cộng dồn');
E("nsMo('gop');nsG.mt['g1']=1000000;nsGopLuu()");
ok(E('vLapNS()').includes('nsxgop')&&E('vBudget()').includes('nsxgop'),'góp ở tab Ngân sách → nút ở Tổng quan thấy cùng bản nháp (dòng Góp đã xổ được ở cả hai)');
E("nsMo('tv');nsChonKy('qa',1);nsLuuTV()");
let s=E('nsSo(nsThang())'); eq([s.st,s.tra],[2,1000000],'chọn trừ hết Quần áo 1.000.000 → bước Hạn mức');
E("nsMo('hm');NS.hm.qa=1000000;nsLuuHM()"); s=E('nsSo(nsThang())');
eq([s.st,s.conGop,s.hm,s.tk],[3,4000000,1800000,2200000],'hạn mức Ăn uống 500.000 + Quần áo 1.000.000 + Gia đình 300.000 = 1.800.000 → Tiết kiệm 4.000.000 − 1.800.000 = 2.200.000');
E('chotNS()');
ok(db.nsChot['2026-12']&&E("bud('tk',cursor)")===2200000,'chốt từ tab Ngân sách: ghi nsChot, Tiết kiệm tháng 12 = 2.200.000');
eq(E('tab'),'budget','chốt xong vẫn ở tab Ngân sách');
h=E('vBudget()');
ok(h.includes('Đã chốt ngân sách tháng 12')&&h.includes('Tiết kiệm '+M(2200000)),'đã chốt: dải xanh "Đã chốt ngân sách tháng 12 · … · Tiết kiệm 2.200.000"');
ok(h.includes("toggle('nsxgop')")&&h.includes("toggle('nsxtv')")&&h.includes("toggle('nsxhm')"),'đã chốt: mọi dòng xổ được để xem chi tiết');
ok(!h.includes('nsMo(')&&!h.includes('ns-buoc')&&!h.includes('onclick="chotNS()"'),'đã chốt: KHÔNG nút sửa góp / kỳ / hạn mức, không dải bước, không nút Chốt');
ok(h.includes('= Còn lại → Tiết kiệm tháng 12')&&h.includes(M(2200000))&&h.includes('onclick="lapLaiNS()">Lập lại ngân sách tháng 12'),'đã chốt: dòng cuối 2.200.000 + nút "Lập lại ngân sách tháng 12"');
ok(!h.includes('tính lại thì'),'số không đổi sau khi chốt thì KHÔNG có dòng báo lệch');
db.income=5500000; E('memoClear()'); h=E('vBudget()');
ok(!h.includes('tính lại thì')&&E("bud('tk',cursor)")===2200000,'đổi số ước thu nhập sau khi chốt: khung giữ số lúc chốt, Tiết kiệm vẫn 2.200.000 (v=69)');
{const cu=db.fixedItems; db.fixedItems=cu.concat([{id:'fx9',name:'Gửi xe',a:100000,code:'di',day:1}]); E('memoClear()'); const h2=E('vBudget()'); ok(h2.includes('tính lại thì Tiết kiệm lúc chốt là '+M(2100000))&&h2.includes('đang dùng '+M(2200000)),'thêm khoản cố định 100.000 sau khi chốt: báo lệch 2.100.000 / 2.200.000'); db.fixedItems=cu; E('memoClear()');}
db.income=5000000; E('memoClear()');
E('lapLaiNS()');
ok(E('tab')==='budget'&&!E('open.lns'),'Lập lại ở tab Ngân sách: ở yên trong tab, không mở màn phủ Tổng quan');
h=E('vBudget()');
ok(h.includes('ns-do')&&h.includes('Góp trước tháng 12')&&!db.nsChot['2026-12'],'…và khung đang lập hiện ngay tại chỗ (trước đây bấm xong không thấy gì)');
eq(E('NS.gop.g1'),1000000,'số góp cũ điền sẵn');

console.log('\n3 · Các trường hợp khác của tab Ngân sách');
db=soCo(); db.nsChot={'2026-12':{luc:new Date('2026-12-03T08:00:00').getTime(),lh:900000}}; ctx.__set(db,T12);
h=E('vBudget()');
ok(h.includes('chốt theo cách cũ')&&h.includes('Lập lại ngân sách tháng 12')&&!h.includes('ns-k1'),'nsChot cách cũ (chưa có góp): báo "chốt theo cách cũ" + nút Lập lại, không vẽ khung sai số');
db=soCo(); db.chot={}; ctx.__set(db,T12); h=E('vBudget()');
ok(h.includes('Chốt sổ tháng 11 trước')&&h.includes('Đi tới chốt sổ')&&h.includes('ns-chot" disabled'),'tháng 11 chưa chốt sổ: dải "Chốt sổ tháng 11 trước" + nút đi tới chốt sổ, nút chốt khóa');
ok(!h.includes("nsMo(")&&!h.includes("toggle('nsx"),'…khung mờ: không mở được hộp, không xổ dòng nào');
ok(E('NS')===null,'…và KHÔNG tạo bản nháp thật (lập sau khi chốt sổ mới lấy số đúng)');
ok(E('nsLapDuoc()')===null&&!E('vHome()').includes('Sang tháng 12'),'chưa chốt sổ thì không lập được, Tổng quan không hiện khối "Sang tháng"');
db=goc([tx('2026-12-02',50000,'an')],{chot:{},batDau:'2026-12-01'}); ctx.__set(db,T12);
ok(E('nsLapDuoc()')&&E('vBudget()').includes('ns-do'),'sổ mới bắt đầu từ tháng 12 (tháng 11 trước ngày theo dõi): lập được ngay');
ok(!E('vHome()').includes('Sang tháng 12'),'…nhưng Tổng quan KHÔNG hiện khối "Sang tháng 12 · chốt sổ tháng 11 ✓" (không có gì đã chốt)');

console.log('\n4 · Tháng đã chốt sổ chỉ xem');
db=soCo(); db.fixedItems=[{id:'f1',name:'Học phí',a:550000,code:'ld',day:0}]; ctx.__set(db,T11); E("tab='list'");
let r=ve();
eq(E('tab'),'home','đang ở tab Giao dịch mà xem tháng 11 đã chốt → tự về Tổng quan');
ok((r.nav.match(/ khoa" disabled/g)||[]).length===5&&!/class="on khoa/.test(r.nav),'thanh dưới: 5 tab khóa, Tổng quan không khóa');
ok(r.app.includes('chi-xem')&&r.app.includes('Tháng 11 · đã chốt sổ 02/12')&&r.app.includes('Về tháng 12'),'dải "🔒 Tháng 11 · đã chốt sổ 02/12 · chỉ xem" + nút "Về tháng 12"');
E("goTab('budget')"); eq(E('tab'),'home','bấm tab Ngân sách: không đi');
E("move(-1)"); r=ve(); ok(!r.app.includes('chi-xem')&&!r.nav.includes('khoa'),'tháng 10 đã qua nhưng CHƯA chốt sổ: không khóa, không dải chỉ xem');
E("move(1)"); E('veThangNay()'); r=ve();
eq(E('ym(cursor)'),'2026-12','"Về tháng 12" → về tháng đang chạy');
ok(!r.app.includes('chi-xem')&&!r.nav.includes('khoa'),'tháng đang chạy: không khóa');
E("cursor=new Date(2026,10,1);tab='fixed'"); h=E('vFixed()');
ok(!h.includes('Chọn giao dịch đã trả')&&!h.includes('fxKhongL'),'khoản cố định tháng 11 đã chốt: ẩn "Chọn giao dịch đã trả" và "Tháng này không trả"');
ok(h.includes('chưa thấy giao dịch nào'),'…vẫn ghi trạng thái');
E("cursor=new Date(2026,11,1)"); h=E('vFixed()');
ok(h.includes('Chọn giao dịch đã trả'),'tháng đang chạy: vẫn có "Chọn giao dịch đã trả"');
db=soCo(); db.chot['2026-10']={luc:new Date('2026-11-02T20:00:00').getTime(),bidv:4900000,vi:0,tm:0,tong:4900000};
db.chotLS=[{luc:new Date('2026-11-05T09:00:00').getTime(),viec:'them',truoc:[],sau:[],th:{'2026-10':{bidv:4800000,vi:0,tm:0,tong:4800000}}}];
db.chot['2026-10'].goc={luc:db.chot['2026-10'].luc,bidv:4900000,vi:0,tm:0,tong:4900000};
ctx.__set(db,T10); h=E('vHome()');
ok(h.includes('chi-xem')&&h.includes('đã chốt sổ 02/11'),'tháng 10 đã chốt (có lần chốt 2): dải chỉ xem ghi ngày chốt lần 1 02/11');

console.log(loi?'\n✗ '+loi+' lỗi':'\n✓ Đạt hết');
process.exitCode=loi?1:0;
