/* Đợt 22 (Vy duyệt phác thảo 35, 17/12/2026, v=59): Lập ngân sách lấy thu theo số thật lúc lập — kỳ lương đã về ghi đúng số,
   kỳ chưa về mặc định trung bình 3 tháng và Vy sửa được; + Thu nợ ròng; tab Ngân sách dùng cùng số. Chia vượt thì bắt buộc
   hẹn thu bù (ngày trong tháng, không quá số còn chưa thu), ghi vào lịch hẹn thu ở tab Nợ. Số liệu là số GIẢ (kho công khai). */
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
/* Số GIẢ. Kỳ 2 ba tháng trước: 7.000.000 / 7.300.000 / 7.600.000 → trung bình 7.300.000. Tháng 12: kỳ 1 về 07/12 8.000.000.
   Lan mượn 1.000.000, trả 300.000 ngày 12/12 → còn 700.000. Minh mượn 500.000 → còn 500.000. Ứng ra 05/12 100.000. */
const so=()=>({v:16,txns:[
    thu('2026-09-20',7000000,'luong','Lương'),thu('2026-10-20',7300000,'luong','Lương'),thu('2026-11-20',7600000,'luong','Lương'),
    thu('2026-12-07',8000000,'luong','Lương kỳ 1'),
    thu('2026-12-12',300000,'thuno','Lan trả',{debt:'dL'}),
    chi('2026-12-05',100000,'muon_ung','Ứng tiền chợ')],
  debts:[{id:'dL',name:'Lan',kind:'cho',mode:'canhan',principal:1000000,start:'2026-11-01'},
         {id:'dM',name:'Minh',kind:'cho',mode:'canhan',principal:500000,start:'2026-10-01'}],
  budgets:{an:10000000},bm:{},goals:[],
  fixedItems:[],roll:{},offsets:[],draws:[],income:15000000,rules:{},opens:{bidv:5000000,vi:0,tm:0},checks:{},opts:{},chainOK:{},
  goalPlan:{mode:'auto',a:0},efTarget:0,payDays:{k1:[5,10],k2:[15,25]},ngayOK:{},chot:{'2026-11':{luc:1,bidv:0,vi:0,tm:0,tong:0}},chotLS:[],
  nsChot:{},lichThu:{},batDau:'2026-09-01',spl:[]});
const T12='new Date(2026,11,1)';
const lap=()=>{E('NS=nsKhoiTao('+T12+')'); E('NS.gx=NS.tx=NS.hx=1'); E("NS.hm.an=10000000"); E('memoClear()');};
const so_=()=>E('nsSo('+T12+')');

console.log('1 · Thu nhập theo số thật lúc lập');
nap(so()); lap();
let t=E('thuNS('+T12+',NS)');
eq(t.ky.map(k=>[k.i,k.xong,k.a]),[[1,true,8000000],[2,false,7300000]],'kỳ 1 đã về 8.000.000 · kỳ 2 ước trung bình 7.300.000');
eq(t.ky[0].ngay,'2026-12-07','kỳ 1 ghi ngày về 07/12');
eq(t.tno,200000,'Thu nợ ròng = 300.000 thu − 100.000 ứng ra = 200.000');
let s=so_();
eq([s.inc,s.kd,s.tk0,s.tk],[15300000,15500000,5500000,5500000],'Thu nhập 15.300.000 (KHÔNG dùng kế hoạch 15.000.000) · Khả dụng 15.500.000 · Tiết kiệm 5.500.000');
eq(E('budgetPlan('+T12+').inc'),s.inc,'tab Ngân sách dùng cùng Thu nhập với khung');
eq(E('budgetPlan('+T12+').conLai'),s.kd,'tab Ngân sách: còn lại = khả dụng (gồm thu nợ ròng), không góp');
let h=E("khungNS("+T12+",NS,'lap')");
ok(h.includes('1 kỳ đã về · 1 kỳ ước')&&h.includes('Lương kỳ 1 · đã về')&&h.includes('ngày 07/12'),'khung: "1 kỳ đã về · 1 kỳ ước", kỳ 1 có ngày về');
ok(h.includes('onchange="nsUoc(2,this)"')&&!h.includes('nsUoc(1,'),'chỉ kỳ chưa về có ô sửa');
ok(h.includes('+ Thu nợ ròng')&&h.includes('+'+M(300000))&&h.includes('−'+M(100000)),'dòng + Thu nợ ròng xổ ra +300.000 / −100.000');
ok(!h.includes('Thu nhập kế hoạch')&&!h.includes('setIncome'),'không còn ô Thu nhập kế hoạch trong khung');
ok(!h.includes('Hẹn thu bù'),'không chia vượt → không có dòng hẹn thu');
E("nsUoc(2,{value:'6.000.000'})");
s=so_(); eq([s.inc,s.kd,s.tk],[14000000,14200000,4200000],'Vy sửa kỳ 2 thành 6.000.000 → Thu nhập 14.000.000 · Tiết kiệm 4.200.000');
h=E("khungNS("+T12+",NS,'lap')");
ok(h.includes('trung bình 3 tháng là '+M(7300000))&&h.includes('nsUocTB(2)'),'đã sửa: ghi trung bình 7.300.000 + nút Về trung bình');
E('nsUocTB(2)'); eq(so_().inc,15300000,'Về trung bình → lại 15.300.000');

console.log('2 · Chia vượt → bắt buộc hẹn thu');
E("NS.hm.an=16300000"); E('memoClear()');
s=so_(); eq([s.tk0,s.ht,s.tk],[-800000,0,-800000],'hạn mức 16.300.000 → chia vượt 800.000, chưa hẹn');
h=E("khungNS("+T12+",NS,'lap')");
ok(h.includes('⚠ Chia vượt tiền có')&&h.includes('+ Hẹn thu bù phần vượt')&&h.includes("nsMo('ht')")&&h.includes('ns-do'),'dòng Hẹn thu bù phần vượt, bắt buộc, nhấp đỏ');
ok(h.includes('Còn thiếu '+M(800000)+' — hẹn thu thêm hoặc giảm hạn mức')&&/disabled onclick="chotNS\(\)"/.test(h),'nút Chốt khóa: Còn thiếu 800.000');
E("nsMo('ht')");
eq(E('nsHop'),'ht','mở hộp hẹn thu');
{ /* lỗi v=59: ô ngày có HAI thuộc tính oninput (dtInput tự thêm một) → trình duyệt chỉ giữ cái đầu, ngày gõ không vào */
  const hh=E('nsHopHT()'), the=(hh.match(/<input[^>]*id="ns-htd-0"[^>]*>/)||[''])[0];
  eq((the.match(/oninput=/g)||[]).length,1,'ô ngày hẹn chỉ có MỘT oninput (không trùng thuộc tính)');
  ok(/oninput="dtGo\(this,event\);nsHTGo\(0,'d',this\)"/.test(the),'oninput của ô ngày gọi nsHTGo — gõ ngày là ghi nhận',the);
  const so=(hh.match(/<input[^>]*id="ns-hta-0"[^>]*>/)||[''])[0];
  eq((so.match(/oninput=/g)||[]).length,1,'ô số tiền cũng chỉ một oninput'); }
eq(E('nsHT.map(r=>[r.ten,r.left])'),[['Lan',700000],['Minh',500000]],'liệt kê người còn chưa thu: Lan 700.000, Minh 500.000');
E("nsHTGo(0,'a',{value:'900000'})"); E("nsHTGo(0,'d',{value:'28/12/26'})");
ok(/Nhiều hơn số còn chưa thu/.test(E('nsHTLoi(nsHT[0])')),'hẹn 900.000 với Lan (còn 700.000) → báo nhiều hơn');
E("nsHTGo(0,'a',{value:'600000'})"); E("nsHTGo(1,'a',{value:'300000'})"); E("nsHTGo(1,'d',{value:'05/01/27'})");
ok(/Ngày hẹn phải từ hôm nay tới cuối tháng 12/.test(E('nsHTLoi(nsHT[1])')),'hẹn ngày 05/01 → báo phải trong tháng 12');
E('nsLuuHT()'); eq(E('NS.ht.length'),0,'còn dòng sai → không lưu');
E("nsHTGo(1,'d',{value:'10/12/26'})");
ok(/Ngày hẹn phải từ hôm nay/.test(E('nsHTLoi(nsHT[1])')),'hẹn ngày đã qua (10/12) → báo');
E("nsHTGo(1,'a',{value:'100000'})"); E("nsHTGo(1,'d',{value:'30/12/26'})");
eq(E('nsHTTong()'),700000,'600.000 + 100.000 = 700.000 < 800.000');
E('nsLuuHT()'); ok(E('NS.ht.length')===2&&E('nsSo('+T12+').tk')===-100000,'v=72: chưa đủ bù vẫn lưu được, còn thiếu 100.000 nên chưa chốt được'); E('chotNS()'); ok(!!E('NS'),'phủ định: còn thiếu thì không chốt'); E("nsMo('ht')");
E("nsHTGo(1,'a',{value:'300000'})");
E('nsLuuHT()');
eq(E('NS.ht.map(h=>[h.ten,h.a,h.d])'),[['Lan',600000,'2026-12-28'],['Minh',300000,'2026-12-30']],'lưu: Lan 600.000 hẹn 28/12 · Minh 300.000 hẹn 30/12');
eq(E("DB.lichThu['cho|Lan']"),{goc:300000,dot:[{d:'2026-12-28',a:600000,ns:1}]},'ghi vào lịch hẹn thu của Lan (goc = đã thu 300.000)');
eq(E("DB.debts.find(x=>x.id==='dL').due"),'2026-12-28','khoản của Lan lấy ngày hẹn 28/12');
s=so_(); eq([s.ht,s.tk],[900000,100000],'Tiết kiệm = −800.000 + 900.000 = 100.000');
eq(E('thanhKhoan('+T12+').henTong'),900000,'Tổng quan cộng hẹn thu 900.000 như mọi khoản hẹn thu (A1)');
h=E("khungNS("+T12+",NS,'lap')");
ok(h.includes('Lan '+M(600000)+' · hẹn 28/12')&&h.includes('= Còn lại → Tiết kiệm tháng 12')&&h.includes('Chốt ngân sách tháng 12')&&!/disabled onclick="chotNS/.test(h),'khung ghi tên · số · ngày hẹn; chốt được');
console.log('3 · Lưu lại hẹn thu không nhân đôi lịch');
E("nsMo('ht')"); E("nsHTGo(0,'a',{value:'500000'})"); E("nsHTGo(1,'a',{value:'400000'})"); E('nsLuuHT()');
eq(E("DB.lichThu['cho|Lan'].dot"),[{d:'2026-12-28',a:500000,ns:1}],'Lan: bỏ đợt 600.000 cũ, còn đợt 500.000 mới');
eq(E("DB.lichThu['cho|Minh'].dot"),[{d:'2026-12-30',a:400000,ns:1}],'Minh: còn đợt 400.000');

console.log('4 · Chốt lưu số ước và hẹn thu; hết chia vượt thì hẹn thu không tính');
E("nsUoc(2,{value:'7000000'})"); E("NS.hm.an=15200000"); E('memoClear()');
s=so_(); eq([s.tk0,s.ht,s.tk],[0,0,0],'kỳ 2 sửa 7.000.000, hạn mức 15.200.000 → vừa đủ (15.000.000 + 200.000 thu nợ), hẹn thu không tính');
h=E("khungNS("+T12+",NS,'lap')"); ok(!h.includes('Hẹn thu bù'),'không chia vượt → không còn dòng hẹn thu');
E("NS.hm.an=15700000"); E('memoClear()'); E('chotNS()');
const c=E("DB.nsChot['2026-12']");
ok(c&&c.uoc&&c.uoc[2]===7000000,'chốt lưu số ước kỳ 2 = 7.000.000',JSON.stringify(c&&c.uoc));
eq(c&&c.ht.map(x=>x.a),[500000,400000],'chốt lưu hẹn thu (đang chia vượt 500.000)');
eq(E("bud('tk',"+T12+")"),400000,'Tiết kiệm chốt = −500.000 + 900.000 = 400.000');
eq(E("thuNS("+T12+").ky[1].a"),7000000,'đã chốt: đọc lại số ước 7.000.000 từ bản chốt (tab Ngân sách cũng vậy)');
h=E("khungNS("+T12+",nsDocNhap("+T12+"),'doc')");
ok(h.includes('+ Hẹn thu bù phần vượt')&&!h.includes("nsMo('ht')")&&!h.includes('onchange="nsUoc'),'chỉ đọc: hiện hẹn thu, không có nút sửa');

console.log(loi?'\n✗ '+loi+' điểm sai':'\n✓ tất cả đạt');
process.exitCode=loi?1:0;
