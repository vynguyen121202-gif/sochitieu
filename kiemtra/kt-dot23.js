/* Đợt 23 (Vy duyệt phác thảo 37, 17/12/2026, v=62): thẻ Số tiền còn lại được dùng để chi — cả hai âm thì theo số dư hiện tại (Vy sửa cùng ngày),
   số dư ≤ 0 hoặc sau khi tiền về vẫn âm thì bắt buộc Lập lại ngân sách; theo tiền thật mà lương / hẹn thu chưa về thì Số dư hiện tại + tag tạm tính → số sau khi tiền về; (10) Cần để dành:
   Tiết kiệm & Đầu tư cùng cấp Góp mục tiêu; Ngân sách › Tình hình thực hiện: Hạn mức linh hoạt (không cộng cố định) + nút Bù phần vượt.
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
const thu=(d,a,c,n,them)=>Object.assign({id:nid++,d,t:'thu',a,c,s:'bidv',n:n||c},them||{});
const chi=(d,a,c,n,them)=>Object.assign({id:nid++,d,t:'chi',a,c,s:'bidv',n:n||c},them||{});
const nap=(db,cur)=>{E('migrate')(db); ctx.__set(db,cur||new Date(2026,11,1)); return db;};
/* Số GIẢ. Kỳ 2 ba tháng trước 7.000.000 / 7.300.000 / 7.600.000 → ước 7.300.000. Kỳ 1 về 07/12 8.000.000. BIDV đầu tháng 0.
   Ăn uống hạn mức 1.000.000 linh hoạt + khoản cố định "Tiền ăn gửi nhà" 3.000.000 (đã trả 3.000.000). */
const so=()=>({v:16,txns:[
    thu('2026-09-20',7000000,'luong','Lương'),thu('2026-10-20',7300000,'luong','Lương'),thu('2026-11-20',7600000,'luong','Lương'),
    thu('2026-12-07',8000000,'luong','Lương kỳ 1'),
    chi('2026-12-08',3000000,'an','Tiền ăn gửi nhà',{fx:'fan'}),
    chi('2026-12-09',7500000,'gd','Mua tủ lạnh'),
    chi('2026-11-25',19000000,'gd','Đặt cọc nhà'),chi('2026-12-10',1200000,'an','Ăn tiệc')],
  debts:[{id:'dL',name:'Lan',kind:'cho',mode:'canhan',principal:1000000,start:'2026-11-01'}],budgets:{an:1000000,gd:20000000,tk:500000},bm:{},goals:[],
  fixedItems:[{id:'fan',name:'Tiền ăn gửi nhà',a:3000000,code:'an',day:8,ma:1}],roll:{},offsets:[],draws:[],income:15000000,rules:{},
  opens:{bidv:0,vi:0,tm:0},checks:{},opts:{},chainOK:{},
  goalPlan:{mode:'auto',a:0},efTarget:0,payDays:{k1:[5,10],k2:[15,25]},ngayOK:{},chot:{'2026-11':{luc:1,bidv:0,vi:0,tm:0,tong:0}},chotLS:[],
  nsChot:{},lichThu:{'cho|Lan':{goc:0,dot:[{d:'2026-12-28',a:1000000}]}},batDau:'2026-09-01',spl:[]});
const sua=(f)=>{const d=so();f(d);nap(d);return E('thanhKhoan(cursor)');};
const the=()=>E('kdSoThe(thanhKhoan(cursor),pace(cursor),cursor)');
const novc=(f)=>sua(d=>{d.txns.find(t=>t.n==='Đặt cọc nhà').a=f;});

console.log('1 · Số dư hiện tại dương mà nhỏ hơn số theo tiền thật → tạm tính, có mốc');
let q=novc(18000000), h=the();
ok(q.theoTien&&q.tien>=0&&q.tien<q.conTien,'theo tiền thật · số dư '+M(q.tien)+' < '+M(q.conTien));
ok(h.includes('<b class="duong">'+M(q.tien)+'</b><span class="kdt-l">số dư hiện tại<span class="kdt-tam">tạm tính</span>'),'trái: Số dư hiện tại + tag "tạm tính"');
ok(h.includes('<b class="sau">'+M(q.conTien1)+'</b><span class="kdt-l">sau khi thu 28/12</span>'),'phải: sau khi thu 28/12 = '+M(q.conTien1));
const ve=E('kdDongTien(thanhKhoan(cursor),cursor)');
eq(ve.map(v=>[v.ten,v.so]),[['lương kỳ 2',Math.min(q.tien+7300000,q.conTien)],['thu Lan',q.conTien1]],'mốc: lương kỳ 2 → min(trong tay, tiền thật) · thu Lan → sau khi thu');
ok(h.includes('<div class="kdt-moc"><span>15–25/12 lương kỳ 2 → <b>'+M(ve[0].so)+'</b></span></div>'),'mốc giữa thành tag nhỏ "15–25/12 lương kỳ 2 → …"');
ok(ve.every(v=>v.so<=q.conTien1),'phủ định: không mốc nào vượt số sau khi thu');
ok(!h.includes('lapLaiNS'),'phủ định: không có nút bắt buộc lập lại');

console.log('2 · Số dư âm → không gọi là tạm tính');
q=novc(19000000); h=the();
ok(q.tien<0&&q.theoTien,'số dư '+M(q.tien)+' âm');
ok(h.includes('<span class="kdt-l">hiện tại</span>')&&!h.includes('kdt-tam'),'trái ghi "hiện tại", KHÔNG có tag tạm tính');
ok(h.includes('<b class="duong">'+M(q.conTien)+'</b>')&&h.includes('<b class="sau">'+M(q.conTien1)+'</b>'),'hiện tại '+M(q.conTien)+' → sau khi thu '+M(q.conTien1));
ok(!h.includes('kdt-moc'),'phủ định: không có hàng mốc');

console.log('3 · Số dư lớn hơn số đã tính → lấy thẳng số đã tính');
h=E('kdSoThe({theoTien:true,tien:5000000,conTien:2000000,conTien1:2000000,henTong:0,conHM:9000000,conDuoc:2000000},{ngayCon:14},cursor)');
eq(h,'<div class="kd-hai"><div><b class="duong">2.000.000</b><span class="kdt-l">hiện tại</span></div></div>','số dư 5.000.000 > 2.000.000 → chỉ hiện 2.000.000, không tag');

console.log('4 · Cả hai âm → theo số dư hiện tại (Vy 17/12)');
const nha=d=>{d.fixedItems.push({id:'fnha',name:'Tiền nhà',a:7500000,code:'hd',day:20,ma:1});d.budgets.gd=7000000;};
console.log(' 4a · số dư dương, sau khi thu lớn hơn số dư → số dư tạm tính → số sau khi thu');
q=sua(d=>{d.txns.find(t=>t.n==='Đặt cọc nhà').a=18000000;nha(d);});
ok(q.conHM<0&&q.conTien<0&&q.haiAm,'hạn mức '+M(q.conHM)+' · tiền thật '+M(q.conTien)+' → cả hai âm');
eq([q.tien,q.cuoi],[200000,500000],'số dư 200.000 · tiền thật sau khi thu 28/12 = 500.000');
eq(q.conDuoc,200000,'Số tiền còn lại được dùng để chi = số dư hiện tại 200.000 (không phải '+M(Math.max(q.conHM,q.conTien))+')');
h=the();
ok(h.includes('<b class="duong">200.000</b><span class="kdt-l">số dư hiện tại<span class="kdt-tam">tạm tính</span>'),'thẻ: 200.000 số dư hiện tại · tạm tính');
ok(h.includes('<b class="sau">500.000</b><span class="kdt-l">sau khi thu 28/12</span>'),'→ 500.000 sau khi thu 28/12 (giữ xxx → xxxx)');
ok(!h.includes('lapLaiNS'),'số dư dương và sau khi thu dương → KHÔNG bắt lập lại');
ok(!h.includes('−'),'phủ định: thẻ không hiện số âm');
ok(E('vHome()').includes('cả hai cách tính đều âm</span> · tính theo số dư hiện tại'),'dòng dưới: "cả hai cách tính đều âm · tính theo số dư hiện tại"');
console.log(' 4a2 · hẹn thu kiểu một ngày (debt.due, không có lịch nhiều đợt) cũng thành mốc');
q=sua(d=>{d.txns.find(t=>t.n==='Đặt cọc nhà').a=18000000;nha(d);d.lichThu={};d.debts[0].due='2026-12-28';});
eq([q.tien,q.cuoi,q.conDuoc],[200000,500000,200000],'số dư 200.000 · sau khi thu 500.000 → 200.000');
h=the();
ok(h.includes('<b class="sau">500.000</b><span class="kdt-l">sau khi thu 28/12</span>'),'→ 500.000 sau khi thu 28/12 (trước đây bỏ sót kiểu hẹn này)');
eq(E('kdDongTien(thanhKhoan(cursor),cursor)').map(v=>v.ten),['lương kỳ 2','thu Lan'],'mốc có "thu Lan" từ ngày hẹn của khoản cho vay');
console.log(' 4b · số dư dương nhưng sau khi tiền về vẫn âm → lấy số đó, bắt buộc lập lại');
q=sua(d=>{d.txns.find(t=>t.n==='Đặt cọc nhà').a=18000000;nha(d);d.lichThu={};});
eq([q.tien,q.cuoi,q.conDuoc],[200000,q.conTien,q.conTien],'không hẹn thu: số dư 200.000 > tiền thật '+M(q.conTien)+' → lấy '+M(q.conTien));
h=the();
ok(h.includes('lapLaiNS()')&&h.includes('<span class="ns-tag">bắt buộc</span>'),'bắt buộc Lập lại ngân sách');
console.log(' 4c · số dư ≤ 0 → ghi đúng số dư, bắt buộc lập lại, vẫn giữ → sau khi thu');
q=sua(d=>{d.txns.find(t=>t.n==='Đặt cọc nhà').a=30000000;d.budgets.gd=7000000;});
ok(q.haiAm&&q.tien<0,'số dư '+M(q.tien)+' · hạn mức '+M(q.conHM)+' · tiền thật '+M(q.conTien));
eq(q.conDuoc,q.tien,'ghi đúng số dư hiện tại '+M(q.tien)+' (không đưa về 0)');
h=the();
ok(h.includes('−'+M(-q.tien)+'</b><span class="kdt-l">số dư hiện tại'),'thẻ hiện −'+M(-q.tien)+' số dư hiện tại');
ok(h.includes('sau khi thu 28/12'),'vẫn giữ → sau khi thu 28/12');
ok(h.includes('onclick="lapLaiNS()"')&&h.includes('số dư hiện tại không còn'),'nút bắt buộc ghi "số dư hiện tại không còn"');
h=E('kdSoThe(Object.assign({},thanhKhoan(cursor)),{ngayCon:0},cursor)');
ok(!h.includes('lapLaiNS'),'phủ định: tháng đã hết (còn 0 ngày) → không bắt lập lại');

console.log('5 · (10) Cần để dành: Tiết kiệm & Đầu tư cùng cấp Góp mục tiêu');
novc(18000000); h=E('paceWhy2(pace(cursor))');
ok(h.includes('<div class="ct-r sub"><span>Tiết kiệm &amp; Đầu tư còn phải chuyển')||h.includes('<div class="ct-r sub"><span>Tiết kiệm & Đầu tư còn phải chuyển'),'Tiết kiệm & Đầu tư là dòng ctS (cùng cấp Góp mục tiêu)');

console.log('6 · Ngân sách › Tình hình thực hiện: Hạn mức linh hoạt, không cộng cố định, nút Bù khi vượt');
h=E("(bTab='run',vBudRun(0))");
const hm=E('hmLinhHoat(pace(cursor))');
ok(h.includes('<div class="thr-dau"><span>Hạn mức linh hoạt')&&h.includes('<b>'+M(hm.sV)+'</b> <span>/ '+M(hm.sB)+'</span>'),'tổng dùng đúng số của Tổng quan ('+M(hm.sV)+' / '+M(hm.sB)+')');
eq([hm.sB,hm.sV],[21000000,8700000],'linh hoạt: hạn mức 1.000.000 + 20.000.000 (Tiết kiệm không thuộc linh hoạt) · đã chi 1.200.000 + 7.500.000 (KHÔNG có 3.000.000 cố định)');
ok(/Ăn uống<\/span>\s*<span class="fc-so"><b>1.200.000<\/b> <span>\/ 1.000.000<\/span><\/span><\/button>\s*<\/div>\s*<div class="thr-ph"><small class="am">vượt 200.000<\/small>/.test(h),'Ăn uống 1.200.000 / 1.000.000 · vượt 200.000 (không 4.200.000 / 4.000.000)');
ok(!h.includes('/ 4.000.000</span></span></button>'),'phủ định: không dòng nhóm nào cộng phần cố định');
eq((h.match(/class="thr-bu"/g)||[]).length,1,'đúng 1 nút "Bù phần vượt" — chỉ ở nhóm vượt');
ok(/thr_an'\)"[^]*?class="thr-bu" onclick="toggle\('thrb_an'\)/.test(h)||h.includes("toggle('thrb_an')"),'nút Bù nằm ở Ăn uống');
ok(!h.includes("thrb_gd"),'phủ định: Gia dụng còn dư → không có nút Bù');

console.log(loi?'\n✗ '+loi+' điểm sai':'\n✓ tất cả đạt');
process.exitCode=loi?1:0;
