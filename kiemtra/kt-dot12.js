/* Đợt 12 (Vy duyệt phác thảo 17c, 06/12/2026):
   1. Lập ngân sách tháng mới: Góp trước → Khấu trừ hạn mức bị vượt (1–5 kỳ) → Hạn mức → Chốt; còn lại → Tiết kiệm.
   2. Khấu trừ N kỳ: mỗi kỳ = phải trừ ÷ N làm tròn lên nghìn, kỳ cuối nhận phần lẻ; hạn mức phải ≥ số khấu trừ.
   3. Khoản chi biết trước: giao dịch đúng mục tự tính vào khoản dành riêng, không ăn hạn mức; lố thì vượt; gỡ được.
   4. Kế hoạch góp của tháng lưu cố định; tháng cũ không cộng mục tiêu tạo sau.
   5. Lập lại ngân sách: bỏ bản chốt, điền sẵn số cũ, đi lại đủ các bước.
   Số liệu là số GIẢ (kho công khai). */
const fs=require('fs'), path=require('path'), vm=require('vm');
let code=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
code=code.slice(0,code.indexOf("try{\n  const mf="));
code+=`
globalThis.__set=(db,cur)=>{DB=db;cursor=cur;tab='home';open={};msg='';pending=null;NS=null;nsHop=null;memoClear();};
globalThis.__E=s=>eval(s);`;
let HOM='2026-12-06';
const R=Date, FD=class extends R{constructor(...a){if(!a.length)super(HOM+'T10:00:00');else super(...a);}
  static now(){return new R(HOM+'T10:00:00').getTime();}};
const kho={};
const el0={innerHTML:'',querySelector:()=>null,scrollIntoView(){},appendChild(){},click(){},remove(){},style:{},dataset:{},value:'',checked:false,setAttribute(){},getAttribute(){return '0';},classList:{toggle(){},add(){},remove(){},contains(){return false;}}};
const ctx={console,Intl,Date:FD,Math,JSON,Object,Array,String,Number,isNaN,parseInt,parseFloat,
  setTimeout:()=>0,clearTimeout(){},requestAnimationFrame:()=>0,
  localStorage:{getItem:k=>k in kho?kho[k]:null,setItem(k,v){kho[k]=String(v);},removeItem(k){delete kho[k];}},navigator:{},
  Blob:function(){},File:function(){},URL:{createObjectURL:()=>'x',revokeObjectURL(){}},confirm:()=>true,prompt:()=>null,
  document:{getElementById:()=>el0,createElement:()=>el0,querySelector:()=>null,querySelectorAll:()=>[],head:el0,body:el0,documentElement:el0}};
ctx.window=ctx; ctx.globalThis=ctx;
ctx.window.matchMedia=()=>({matches:false,addEventListener(){},addListener(){}});
ctx.window.scrollTo=()=>{}; ctx.window.scrollBy=()=>{}; ctx.window.scrollY=0;
vm.createContext(ctx); vm.runInContext(code,ctx,{filename:'app.js'});
const E=ctx.__E;
let loi=0;
const ok=(dk,t,them)=>{if(dk)console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+(them?'\n      → '+them:''));}};
const eq=(a,b,t)=>ok(JSON.stringify(a)===JSON.stringify(b),t,'được '+JSON.stringify(a)+', cần '+JSON.stringify(b));
const M=n=>n.toLocaleString('vi-VN');
const T11=new Date(2026,10,1), T12=new Date(2026,11,1), T1=new Date(2027,0,1), T2=new Date(2027,1,1), T3=new Date(2027,2,1);
let nid=1;
const tx=(d,a,c,n,them)=>Object.assign({id:nid++,d,t:'chi',a,c,s:'bidv',n:n||c},them||{});
/* sổ: tháng 11 Quần áo chi 1.500.000 trên hạn mức 500.000 → tháng 12 phải trừ 1.000.000 */
const goc=(txns,them)=>Object.assign({v:15,txns,debts:[],budgets:{an:500000,qa:500000,gd:300000},bm:{},goals:[],fixedItems:[],roll:{},offsets:[],draws:[],
  income:5000000,rules:{},opens:{bidv:5000000,vi:0,tm:0},checks:{},opts:{},chainOK:{},goalPlan:{mode:'auto',a:0},payDays:{k1:[5,10],k2:[15,25]},
  ngayOK:{},chot:{'2026-11':{luc:new Date('2026-12-02T20:00:00').getTime(),bidv:3500000,vi:0,tm:0,tong:3500000}},chotLS:[],nsChot:{},lichThu:{},
  batDau:'2026-10-01'},them||{});
const soCo=()=>goc([tx('2026-10-05',100000,'an'),tx('2026-11-03',1500000,'qa_ao','Áo khoác'),tx('2026-11-04',200000,'an')]);

console.log('\n1 · Khấu trừ N kỳ — công thức');
eq(E('lichKy(1000000,kyCua(1000000,3))'),[334000,334000,332000],'1.000.000 chia 3 kỳ: 334.000 · 334.000 · 332.000 (làm tròn lên nghìn, kỳ cuối phần lẻ)');
eq(E('lichKy(2500500,kyCua(2500500,3))'),[834000,834000,832500],'2.500.500 chia 3 kỳ = 834.000 · 834.000 · 832.500');
eq(E('kyCua(2500500,5)'),501000,'5 kỳ: 501.000 mỗi kỳ');
eq(E('kyCua(123456,1)'),123456,'1 kỳ = trừ hết, không làm tròn');

console.log('\n2 · Không chọn lịch → số KHÔNG đổi so với trước (trừ hết hạn mức)');
let db=soCo(); ctx.__set(db,T12);
eq(E('noVuot("qa",cursor)'),1000000,'tháng 12 Quần áo phải trừ 1.000.000');
eq(E('truVuot("qa",cursor)'),500000,'chưa có lịch: trừ tối đa bằng hạn mức 500.000 (như cũ)');
eq(E('noVuot("qa",new Date(2027,0,1))'),500000,'…còn 500.000 dồn sang tháng 1');

console.log('\n3 · Lập ngân sách tháng 12: Góp → Khấu trừ → Hạn mức → Chốt');
db=soCo(); db.goals=[{id:'g'+new Date('2026-11-20T09:00:00').getTime(),name:'Mục tiêu A',target:2000000,due:'2027-01'}];
ctx.__set(db,T12);
ok(E('nsCan()&&nsCan().k')==='2026-12','tháng 11 đã chốt sổ → tháng 12 phải lập ngân sách');
let h=E('vLapNS()'), s=E('nsSo(nsThang())');
eq([s.st,s.kd],[0,5000000],'bước 0, khả dụng để chia 5.000.000 (không cố định, không nợ)');
ok(h.includes('ns-do')&&h.includes('Góp trước tháng 12')&&h.includes('ns-chot" disabled'),'dòng Góp đỏ, nút chốt khóa');
ok(h.includes('ns-mo-di')&&!h.includes("toggle('nsxthu')"),'chưa góp: các dòng khác mờ, chưa có nút xổ');
ok(!E('(nsMo("tv"),nsHop)'),'chưa góp thì KHÔNG mở được hộp khấu trừ');
E("nsMo('gop')"); h=E('nsHopGop()');
ok(h.includes('Mục tiêu A')&&h.includes('Xong · tháng này không góp'),'hộp góp: có mục tiêu và nút "Xong · tháng này không góp"');
const idA=E("nsMTDs().find(x=>x.ten==='Mục tiêu A').id");
ok(h.includes('Chia đều tới hạn '+M(1000000)),'chia đều tới hạn 01/2027: 2.000.000 ÷ 2 tháng = 1.000.000');
E("nsG.mt['"+idA+"']=2500000"); h=E('nsHopGop()');
ok(h.includes('Nhiều hơn số còn thiếu '+M(2000000))&&/ns-luu" onclick="nsGopLuu\(\)" disabled/.test(h),'góp nhiều hơn số còn phải góp → báo lỗi, khóa Lưu');
E("nsG.mt['"+idA+"']=1000000;nsGopLuu()"); s=E('nsSo(nsThang())');
eq([s.st,s.gop,s.conGop],[1,1000000,4000000],'lưu góp 1.000.000 → bước Khấu trừ, còn lại sau góp 4.000.000');
h=E('vLapNS()');
ok(h.includes('Khấu trừ hạn mức bị vượt')&&h.includes('1 nhóm đang vượt'),'dòng "Khấu trừ hạn mức bị vượt" đỏ: 1 nhóm đang vượt');
ok(!/Trả vượt cũ|Còn chưa chia|Tháng 12 tiêu được/.test(h),'KHÔNG còn chữ "Trả vượt cũ", "Còn chưa chia", bảng "Tháng 12 tiêu được" (Vy bỏ)');
h=E('nsHopTV()');
ok(['1.000.000','500.000','334.000','250.000','200.000'].every(x=>h.includes('<small>'+x+'</small>')),'5 nút 1–5 kỳ ghi đúng số mỗi kỳ: 1.000.000 · 500.000 · 334.000 · 250.000 · 200.000');
ok(/nsLuuTV\(\)">Chọn số kỳ cho cả 1 nhóm/.test(h)&&h.includes('disabled'),'chưa chọn → khóa Lưu');
E("nsChonKy('qa',3)"); h=E('nsHopTV()');
ok(h.includes('334.000 × 2 + 332.000 · xong tháng 2/27'),'chọn 3 kỳ: "334.000 × 2 + 332.000 · xong tháng 2/27"');
E('nsLuuTV()'); s=E('nsSo(nsThang())'); eq([s.st,s.tra],[2,334000],'lưu → bước Hạn mức, tháng 12 khấu trừ 334.000');

console.log('\n4 · Hạn mức thấp hơn số khấu trừ → chưa lưu được');
E('NS.hm.qa=300000'); h=E('nsHopHM()');
ok(h.includes('Hạn mức phải ít nhất bằng số khấu trừ '+M(334000))&&h.includes('Đặt bằng '+M(334000)),'Quần áo 300.000 < 334.000: báo đỏ + nút "Đặt bằng 334.000"');
ok(h.includes('1 nhóm có hạn mức thấp hơn số khấu trừ'),'nút Lưu khóa, ghi số nhóm lỗi');
E('nsLuuHM()'); eq(E('NS.hx'),0,'bấm Lưu vẫn không qua được');
E('NS.hm.qa=500000'); h=E('nsHopHM()');
ok(h.includes('Khấu trừ −'+M(334000))&&h.includes('tiêu được <b id="ns-td-qa">'+M(166000)),'Quần áo hạn mức 500.000 − khấu trừ 334.000 = tiêu được 166.000');
E('nsLuuHM()'); s=E('nsSo(nsThang())');
eq([s.st,s.hm,s.tieu,s.tk],[3,1300000,966000,2700000],'hạn mức 1.300.000 (Ăn 500k, Quần áo 500k, Gia đình 300k) · tiêu được 966.000 · còn lại 4.000.000 − 1.300.000 = 2.700.000 → Tiết kiệm');
h=E('vLapNS()');
ok(h.includes('= Còn lại → Tiết kiệm tháng 12')&&h.includes('onclick="chotNS()">Chốt ngân sách tháng 12'),'dòng cuối "= Còn lại → Tiết kiệm tháng 12", nút chốt mở');
ok(!h.includes('đặt thành mục tiêu tiết kiệm'),'dòng Tiết kiệm KHÔNG có chú thích (Vy bỏ)');

console.log('\n5 · Chia vượt → không chốt được');
E('NS.hm.an=4000000'); s=E('nsSo(nsThang())'); h=E('vLapNS()');
ok(s.tk<0&&h.includes('⚠ Chia vượt tiền có')&&h.includes('ns-vang')&&h.includes('Còn thiếu '+M(-s.tk)+' — hẹn thu thêm hoặc giảm hạn mức')&&h.includes('+ Hẹn thu bù phần vượt'),'hạn mức quá tiền: dải vàng "Chia vượt", nút chốt khóa');
E('chotNS()'); ok(!E('DB.nsChot["2026-12"]'),'bấm chốt khi chia vượt → KHÔNG ghi gì');
E('NS.hm.an=500000');

console.log('\n6 · Chốt → ghi sổ, khấu trừ chạy theo lịch các tháng sau');
E('chotNS()'); db=E('DB'); ctx.__set(db,T12);
const nc=db.nsChot['2026-12'];
eq([nc.lh,nc.tk,nc.gop.tong],[966000,2700000,1000000],'nsChot: tiêu được 966.000, Tiết kiệm 2.700.000, góp 1.000.000');
eq(E('bud("tk",cursor)'),2700000,'hạn mức Tiết kiệm tháng 12 = phần còn lại 2.700.000');
eq(db.traDan.qa,{tu:'2026-12',n:3,ky:334000},'lưu lịch Quần áo: từ 12/2026, 3 kỳ, mỗi kỳ 334.000');
eq([E('truVuot("qa",new Date(2026,11,1))'),E('truVuot("qa",new Date(2027,0,1))'),E('truVuot("qa",new Date(2027,1,1))'),E('noVuot("qa",new Date(2027,2,1))')],
  [334000,334000,332000,0],'tháng 12 / 1 / 2 trừ 334.000 · 334.000 · 332.000, tháng 3 hết');
eq(E('pace(cursor).duTru'),966000,'hạn mức linh hoạt Tổng quan = tiêu được 966.000');
eq(E('thanhKhoan(cursor).B'),2700000+1000000,'cần để dành = Tiết kiệm 2.700.000 + góp 1.000.000 (số đã chốt)');
ok(!E('nsCan()'),'chốt xong → hết đòi lập');
ok(E('localStorage.getItem("sochi:ns")')===null,'bản nháp đã xóa khỏi máy');

console.log('\n7 · Vượt thêm trong lúc đang trả dần: mỗi kỳ giữ nguyên, xong muộn hơn');
db.txns.push(tx('2026-12-10',266000,'qa_ao','Áo len'));   /* tháng 12 tiêu được 166.000 → vượt 100.000 */
ctx.__set(db,T12);
eq(E('noVuot("qa",new Date(2027,0,1))'),666000+100000,'tháng 1 phải trừ 666.000 còn lại + 100.000 vượt mới = 766.000');
eq(E('truVuot("qa",new Date(2027,0,1))'),334000,'…vẫn trừ đúng 334.000 mỗi kỳ');

console.log('\n8 · Lập lại ngân sách: bỏ bản chốt, điền sẵn số cũ');
db=E('DB'); ctx.__set(db,T12);
E("(bTab='plan')"); ok(E('vBudget()').includes('Lập lại ngân sách tháng 12'),'tab Ngân sách có nút "Lập lại ngân sách tháng 12"');
E('lapLaiNS()');
ok(!E('DB.nsChot["2026-12"]')&&E('nsCan()&&nsCan().k')==='2026-12','bản chốt tháng 12 bỏ đi → bắt buộc lập lại');
eq([E('NS.gx'),E('NS.tx'),E('NS.hx')],[0,0,0],'quay về đủ các bước (chưa bước nào xong)');
eq([E('Object.values(NS.gop)'),E('NS.ky.qa'),E('NS.hm.qa')],[[1000000],3,500000],'điền sẵn: góp 1.000.000, Quần áo 3 kỳ, hạn mức 500.000');
ok(E('localStorage.getItem("sochi:ns")')!==null,'bản nháp giữ trên máy (thoát app không mất)');
E('NS=null'); E('layNS()'); eq(E('NS&&NS.ky.qa'),3,'mở lại app: đọc lại bản nháp');
HOM='2027-01-03'; E('NS=null'); E('layNS()'); ok(E('NS')===null,'sang tháng khác: bản nháp cũ không dùng, bị xóa'); HOM='2026-12-06';

console.log('\n9 · Tháng sau: nhóm đang có lịch hiện "Giữ lịch đang chạy"');
db=E('DB'); delete db.nsChot['2026-12']; db.nsChot['2026-12']={luc:1,lh:966000,gop:{mt:{},tong:0},dc:[],tk:0};
db.chot['2026-12']={luc:new Date('2027-01-01T20:00:00').getTime(),bidv:1,vi:0,tm:0,tong:1};
HOM='2027-01-03'; ctx.__set(db,T1);
h=E('nsKhoiTao(nsThang())'); eq(h.ky.qa,'giu','tháng 1: Quần áo mặc định "giữ lịch"');
E('NS=nsKhoiTao(nsThang())'); h=E('nsHopTV()');
ok(h.includes('Giữ lịch đang chạy · mỗi kỳ '+M(334000)),'hộp khấu trừ có nút "Giữ lịch đang chạy · mỗi kỳ 334.000"');
HOM='2026-12-06';

console.log('\n10 · Khoản chi biết trước');
const dcSo=()=>{const d=goc([tx('2026-12-01',100000,'gd_bome','Biếu mẹ')]);
  d.budgets={gd:300000}; d.nsChot={'2026-12':{luc:1,lh:300000,gop:{mt:{},tong:0},dc:[{id:'dc1',ten:'Đám cưới Lan',ma:'gd_cuoi',a:1000000}],tk:0}}; return d;};
db=dcSo(); db.txns.push(tx('2026-12-05',800000,'gd_cuoi','Phong bì cưới')); ctx.__set(db,T12);
eq(E('dcDung("gd",cursor)'),800000,'chi 800.000 đúng mục Cưới hỏi → tính vào khoản dành riêng');
eq(E('avail("gd",cursor)-spentOf("gd",cursor)'),200000,'hạn mức Gia đình 300.000 chỉ bị trừ khoản Biếu mẹ 100.000 → còn 200.000');
eq(E('dcPhan(cursor).con'),200000,'dành riêng còn 200.000 chưa dùng');
eq(E('thanhKhoan(cursor).dcCon'),200000,'…được giữ lại khi tính tiền thật trừ để dành');
ok(E('bangTien(cursor).tongRa')===900000,'(3) Thực chi vẫn đủ 900.000 (gồm phong bì 800.000)');
ok(E('tagDc(DB.txns.find(t=>t.c==="gd_cuoi"))').includes('dành riêng · Đám cưới Lan · gỡ ra'),'dòng giao dịch có nhãn "dành riêng · Đám cưới Lan · gỡ ra"');
ok(E('tagDc(DB.txns.find(t=>t.c==="gd_bome"))')==='','khoản khác mục (Biếu mẹ) KHÔNG có nhãn');
db=dcSo(); db.txns.push(tx('2026-12-05',1300000,'gd_cuoi','Phong bì + quà cưới')); ctx.__set(db,T12);
eq(E('dcDung("gd",cursor)'),1000000,'chi 1.300.000 → dành riêng lấy 1.000.000');
eq(E('noVuot("gd",new Date(2027,0,1))'),100000,'lố 300.000 ăn vào hạn mức: 100.000 + 300.000 − 300.000 = vượt 100.000 → khấu trừ tháng 1');
E('dcBoL(DB.txns.find(t=>t.c==="gd_cuoi").id)'); db=E('DB'); ctx.__set(db,T12);
eq(E('dcDung("gd",cursor)'),0,'Vy gỡ ra → không tính vào dành riêng nữa');
ok(E('tagDc(DB.txns.find(t=>t.c==="gd_cuoi"))').includes('không tính vào dành riêng · tính lại'),'nhãn đổi thành "không tính vào dành riêng · tính lại"');
eq(E('dcPhan(new Date(2027,0,1)).tong'),0,'tháng sau không còn khoản dành riêng (phần dư về số dư, không dồn)');

console.log('\n11 · Kế hoạch góp của tháng — lưu cố định, tháng cũ không nhảy');
db=goc([tx('2026-09-05',100000,'an'),tx('2026-10-05',100000,'an'),tx('2026-11-05',100000,'an')]);
db.goals=[{id:'g'+new Date('2026-12-06T15:44:00').getTime(),name:'Mục tiêu B',target:6000000,due:'2027-01'}];
db.budgets={tk:2000000}; db.batDau='2026-09-01';
ctx.__set(db,new Date(2026,10,1));
eq(E('goalMonthly()'),6000000,'cài đặt hôm nay: góp 6.000.000 (Mục tiêu B hạn 01/2027)');
eq(E('tongKet(new Date(2026,10,1)).mucTieu'),2000000,'tháng 11: mục tiêu tiết kiệm 2.000.000 — KHÔNG cộng Mục tiêu B tạo 06/12');
eq(E('tongKet(new Date(2026,8,1)).gopKH'),0,'tháng 9: góp mục tiêu 0');
db.goals.push({id:'g'+new Date('2026-10-15T09:00:00').getTime(),name:'Laptop',target:1200000,due:'2027-05'});
ctx.__set(db,new Date(2026,10,1));
ok(E('gopThang(new Date(2026,10,1))')>0&&E('gopThang(new Date(2026,8,1))')===0,'mục tiêu tạo 15/10: tính cho tháng 11, KHÔNG tính cho tháng 9');
db.nsChot={'2026-11':{luc:1,lh:0,gop:{mt:{},tong:500000},dc:[],tk:0}}; ctx.__set(db,new Date(2026,10,1));
eq(E('gopThang(new Date(2026,10,1))'),500000,'tháng có bản lưu: đúng số Vy chốt 500.000');

console.log('\n'+(loi?'✗ '+loi+' lỗi':'✓ tất cả đều đúng'));
process.exitCode=loi?1:0;
