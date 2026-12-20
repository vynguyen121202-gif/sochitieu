/* Đợt 14 (Vy duyệt phác thảo 19, 06/12/2026): SPayLater trong bước lập hạn mức.
   Hóa đơn SPayLater chưa trả đến hạn trong tháng: dòng Nợ đến hạn VẪN hiện để Vy thấy hạn trả, nhưng món đã có nhóm
   tính TRONG hạn mức nhóm đó (hạn mức phải gánh nổi khấu trừ + SPayLater) nên khung chỉ trừ một lần, ở dòng Tiêu được
   theo nhóm. Món chưa có nhóm còn trừ ở dòng Nợ cho tới khi Vy chọn nhóm. Tiền thật (thanhKhoan, debtDue) KHÔNG đổi.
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
const T12=new Date(2026,11,1), D="new Date(2026,11,1)";
let nid=1;
const tx=(d,a,c,n,them)=>Object.assign({id:nid++,d,t:'chi',a,c,s:'bidv',n:n||c},them||{});
/* sổ: thu nhập 5.000.000, không cố định, không nợ, tháng 11 không vượt; HĐ SPayLater T11 hạn 10/12 = 380.000
   (Ăn uống 200.000 · Quần áo 100.000 kỳ 1/2 · Học tập 30.000 · chưa có nhóm 50.000); HĐ T12 hạn 11/01 = 90.000 */
const goc=()=>({v:15,txns:[tx('2026-11-03',100000,'an'),tx('2026-11-04',50000,'qa_ao')],debts:[],budgets:{an:500000,qa:500000,gd:300000},bm:{},goals:[],fixedItems:[],
  roll:{},offsets:[],draws:[],income:5000000,rules:{},opens:{bidv:5000000,vi:0,tm:0},checks:{},opts:{},chainOK:{},goalPlan:{mode:'auto',a:0},
  payDays:{k1:[5,10],k2:[15,25]},ngayOK:{},chot:{'2026-11':{luc:new Date('2026-12-02T20:00:00').getTime(),bidv:4850000,vi:0,tm:0,tong:4850000}},
  chotLS:[],nsChot:{},lichThu:{},batDau:'2026-10-01',
  spl:[{k:'2026-11',han:'2026-12-10',tong:380000,tra:null,mon:[{n:'Bánh A',a:200000,c:'an'},{n:'Áo B',a:100000,c:'qa_ao',gop:'1/2'},
      {n:'Sách C',a:30000,c:'ht_sach',gop:'1/3'},{n:'Đồ D',a:50000,c:''}]},
    {k:'2026-12',han:'2027-01-11',tong:90000,tra:null,mon:[{n:'Áo B',a:90000,c:'qa_ao',gop:'2/2'}]}]});

console.log('\n1 · Món SPayLater đến hạn tháng 12, chia theo nhóm');
let db=goc(); ctx.__set(db,T12);
let sp=E(`splHan(${D})`);
eq([sp.tong,sp.coNhom,sp.nh],[380000,330000,{an:200000,qa:100000,ht:30000}],'HĐ T11 380.000: Ăn uống 200.000 · Quần áo 100.000 · Học tập 30.000, có nhóm 330.000');
eq(sp.chua.map(x=>[x.n,x.a]),[['Đồ D',50000]],'món chưa có nhóm: Đồ D 50.000');
eq(E(`splHan(${D})`).nh.qa,100000,'HĐ T12 (hạn 11/01) KHÔNG tính vào tháng 12');
eq(E(`splHan(new Date(2027,0,1)).tong`),90000,'HĐ T12 tính vào tháng 1/2027');

console.log('\n2 · Tiền thật không đổi, chỉ dòng Nợ lúc lập ngân sách bớt phần đã có nhóm');
eq(E(`debtDue(${D}).tong`),380000,'debtDue tháng 12 VẪN gồm cả hóa đơn 380.000 (tiền thật phải trả)');
eq(E(`noLapNS(${D})`),50000,'Nợ đến hạn khi lập = 380.000 − 330.000 đã có nhóm = 50.000 (Đồ D còn trừ ở đây)');
eq(E(`budgetPlan(${D}).no`),50000,'budgetPlan dùng cùng số 50.000');
const A0co=E('thanhKhoan().A0'); { const d0=goc(); d0.spl=[]; ctx.__set(d0,T12); }
const A0khong=E('thanhKhoan().A0'); ctx.__set(db,T12);
eq(A0khong-A0co,380000,'tiền thật A0: có hóa đơn thấp hơn không có đúng 380.000 (vẫn trừ đủ, không đổi)');

console.log('\n3 · Khung lập ngân sách');
E(`NS=nsKhoiTao(${D}); NS.gx=1;`);
let s=E(`nsSo(${D})`);
eq([s.no,s.kd,s.hm,s.tk],[50000,4950000,1300000,3650000],'Nợ 50.000 · khả dụng 4.950.000 · hạn mức 1.300.000 (Ăn 500k, Quần áo 500k, Gia đình 300k) · Tiết kiệm 3.650.000');
ok(s.tk!==4950000-330000-1300000,'KHÔNG trừ SPayLater hai lần (nếu trừ cả ở Nợ lẫn hạn mức thì ra 3.320.000)');
ok(E(`nsDsHM(${D})`).some(g=>g.id==='ht'),'Học tập chưa từng có hạn mức nhưng có sách SPayLater → có trong danh sách lập hạn mức');
let h=E(`khungNS(${D},NS,'lap')`);
ok(h.includes('SPayLater HĐ tháng 11<small>hạn 10/12 · tính trong hạn mức nhóm, không trừ ở dòng này · '+M(50000)+' chưa chọn nhóm nên còn trừ ở đây'),
  'dòng Nợ hiện hóa đơn, ghi "tính trong hạn mức nhóm" và phần chưa có nhóm còn trừ ở đây');
ok(h.includes('ns-spl-so">'+M(380000)),'số hóa đơn hiện màu tím 380.000');
ok(h.includes('− Nợ đến hạn<small>1 khoản</small></span><span class="ns-phai"><b>'+M(50000)),'dòng Nợ đến hạn trừ 50.000');
ok(h.includes('gồm SPayLater '+M(330000))||h.includes('gồm '+M(330000)+' trả SPayLater'),'dòng Tiêu được theo nhóm ghi phần trả SPayLater 330.000');

console.log('\n4 · Hộp lập hạn mức');
E("nsHop='hm'"); h=E('nsHopHM()');
ok(h.includes('1 món SPayLater chưa có nhóm')&&h.includes("splGanNhom('2026-11',3,this.value)"),'món chưa có nhóm: có ô chọn nhóm');
eq(E(`nsLuuChu(${D})`),[1,'Chọn nhóm cho 1 món SPayLater'],'còn món chưa có nhóm → khóa Lưu');
ok(h.includes('SPayLater −'+M(200000))&&h.includes('còn cho chi mới <b id="ns-td-an">'+M(300000)),'Ăn uống 500.000 − SPayLater 200.000 = còn cho chi mới 300.000');
ok(h.includes('Áo B · kỳ 1/2'),'xổ ra từng món, kèm kỳ góp');
ok(h.includes('trong đó SPayLater · đã tính ở đây, không trừ ở Nợ đến hạn</span><b>'+M(330000)),'đầu hộp: "trong đó SPayLater 330.000"');
ok(h.includes('Hạn mức phải ít nhất bằng số SPayLater phải trả '+M(30000)),'Học tập hạn mức 0 < sách 30.000: báo đỏ');
ok(!h.includes('id="ns-loi-gd"'),'Gia đình không có SPayLater, không khấu trừ → không có dòng báo lỗi');

console.log('\n5 · Chọn nhóm cho món chưa có nhóm');
E("splGanNhom('2026-11',3,'gd')");
sp=E(`splHan(${D})`);
eq([sp.chua.length,sp.coNhom,sp.nh.gd],[0,380000,50000],'Đồ D vào Gia đình: hết món chưa có nhóm, có nhóm 380.000');
eq(db.spl[0].mon[3].c,'gd','ghi nhóm vào hóa đơn trong sổ (lúc trả sẽ tách đúng nhóm)');
s=E(`nsSo(${D})`); eq([s.no,s.kd,s.tk],[0,5000000,3700000],'Nợ 0 · khả dụng 5.000.000 · Tiết kiệm 5.000.000 − 1.300.000 = 3.700.000');
eq(E(`nsLuuChu(${D})`),[1,'1 nhóm có hạn mức thấp hơn số phải gánh'],'còn Học tập thấp hơn → khóa Lưu, ghi "số phải gánh"');
E('NS.hm.ht=30000'); eq(E(`nsLuuChu(${D})`),[0,'Lưu hạn mức tháng 12'],'đặt Học tập 30.000 → mở Lưu');
E('NS.hm.an=150000'); ok(E(`nsThapHon('an',${D})`),'Ăn uống 150.000 < SPayLater 200.000 → thấp hơn');
E('NS.hm.an=500000');

console.log('\n6 · Ngày trả hóa đơn: khả dụng đứng yên');
const kdTruoc=E(`nsSo(${D}).kd`);
db.spl[0].tra={d:'2026-12-10',id:'x'}; E('memoClear()');
eq([E(`debtDue(${D}).tong`),E(`noLapNS(${D})`),E(`nsSo(${D}).kd`)],[0,0,kdTruoc],'trả xong: hóa đơn rời debtDue, Nợ lúc lập vẫn 0, khả dụng không nhảy');

console.log('\n7 · Không có SPayLater: như cũ');
db=goc(); db.spl=[]; ctx.__set(db,T12); E(`NS=nsKhoiTao(${D}); NS.gx=1;`);
eq([E(`noLapNS(${D})`),E(`nsSo(${D}).tk`)],[0,3700000],'không hóa đơn: Nợ 0, Tiết kiệm 3.700.000');
h=E(`khungNS(${D},NS,'lap')`); ok(!h.includes('SPayLater'),'khung KHÔNG có chữ SPayLater');
E("nsHop='hm'"); h=E('nsHopHM()'); ok(!h.includes('ns-sp')&&!h.includes('ns-chua')&&h.includes('tiêu được <b id="ns-td-an">'+M(500000)),'hộp hạn mức như cũ');

console.log('\n8 · Số tiền còn lại được dùng để chi: không tính phần hạn mức giữ cho SPayLater chưa trả');
{ const mo=()=>{const d0=goc(); d0.spl[0].mon[3].c='gd'; return d0;};
  let d0=goc(); d0.spl=[]; ctx.__set(d0,T12); const khong=E('thanhKhoan().conHM');
  d0=mo(); ctx.__set(d0,T12); const q=E('thanhKhoan()');
  eq([q.splGiu,khong-q.conHM],[380000,380000],'hạn mức linh hoạt còn lại thấp hơn đúng 380.000 đang giữ cho SPayLater');
  ok(E('paceWhy2(pace(cursor))').replace(/\u00a0/g,' ').includes('− SPayLater chưa trả '+M(380000)+'</small>'),'bảng KẾT QUẢ ghi "− SPayLater chưa trả 380.000"');
  const truoc=q.conHM;
  /* ngày 05/12 trả hóa đơn: các món vào chi của nhóm, hóa đơn có tra */
  d0.spl[0].mon.forEach(m=>d0.txns.push(tx('2026-12-05',m.a,m.c,m.n,{spl:'2026-11'})));
  d0.spl[0].tra={d:'2026-12-05',id:'x'}; E('memoClear()');
  eq([E('thanhKhoan().splGiu'),E('thanhKhoan().conHM')],[0,truoc],'trả xong: hết phần giữ, con số KHÔNG tụt ('+M(truoc)+')');
  d0=mo(); ctx.__set(d0,T12);
  const r=E('forecast()').r1.find(x=>x.id==='an');
  eq(r&&r.a,300000,'Dự báo: Ăn uống còn 500.000 − SPayLater 200.000 = 300.000 (A1 đã trừ hóa đơn, không trừ hai lần)');
  const h2=E('hmLinhHoat(pace(cursor)).html');
  ok(h2.includes('giữ '+M(200000)+' cho SPayLater'),'chi tiết Hạn mức linh hoạt: Ăn uống "giữ 200.000 cho SPayLater"');
}

console.log(loi?'\n✗ '+loi+' điểm hỏng':'\n✓ Đợt 14 đạt hết');
process.exitCode=loi?1:0;
