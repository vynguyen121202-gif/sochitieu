/* Đợt 17 (Vy duyệt 07/12/2026, v=52): ★ Thành tựu chỉ để ghi nhận, ô "Không tính vào hạn mức nhóm" riêng (t.nhm, sổ v16);
   đánh dấu khoản chi là góp cho mục tiêu (t.mt); Tiết kiệm tự bù trừ tháng thiếu cũ nhất; tab Mục tiêu. Số liệu là số GIẢ (kho công khai). */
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
const D=(y,m)=>`new Date(${y},${m},1)`, T10=D(2026,9), T11=D(2026,10), T12=D(2026,11);
const chotK=t=>({luc:new Date(t).getTime(),bidv:0,vi:0,tm:0,tong:0});
/* Số GIẢ. Học tập hạn mức 500.000. Mục tiêu "Học tiếng" 6.000.000 hạn 01/2027, kế hoạch góp tháng 12 là 3.000.000. */
const so=()=>({v:15,txns:[
    tx('2026-12-05',2000000,'ht_khoa','Đặt cọc khóa học'),tx('2026-12-06',1500000,'ht_khoa','Chuyển tiền học'),
    tx('2026-12-03',200000,'ht_sach','Sách'),
    tx('2026-12-04',700000,'gd_qua','Đi đám cưới bạn',{tt:1}),
    {id:nid++,d:'2026-10-01',t:'thu',a:9000000,c:'luong',s:'bidv',n:'Lương'}],
  debts:[],budgets:{ht:500000,gd:500000,tk:1000000},bm:{},goals:[{id:'g1',name:'Học tiếng',target:6000000,due:'2027-01'}],
  fixedItems:[],roll:{},offsets:[],draws:[],income:9000000,rules:{},opens:{bidv:9000000,vi:0,tm:0},checks:{},opts:{},chainOK:{},
  goalPlan:{mode:'auto',a:0},efTarget:9000000,payDays:{k1:[5,10],k2:[15,25]},ngayOK:{},chot:{},chotLS:[],
  nsChot:{'2026-12':{luc:1,lh:0,dc:[],gop:{mt:{g1:3000000}}}},lichThu:{},batDau:'2026-10-01',spl:[]});
const nap=(db,cur)=>{E('migrate')(db); ctx.__set(db,cur||new Date(2026,11,1)); return db;};

console.log('1 · Sổ v15 lên v16: khoản ★ cũ giữ nguyên số (gắn thêm "không tính vào hạn mức")');
let db=nap(so());
eq(db.v,16,'sổ lên v16');
eq([db.txns[3].tt,db.txns[3].nhm],[1,1],'khoản ★ cũ: tt=1, nhm=1');
ok(db.txns.filter(t=>!t.tt).every(t=>!t.nhm),'khoản không ★ thì KHÔNG gắn nhm');
eq(E(`spentOf('gd',${T12})`),0,'Gia đình tháng 12: khoản ★ cũ vẫn ngoài hạn mức như v=50');

console.log('2 · ★ chỉ để ghi nhận; ô "Không tính vào hạn mức nhóm" là việc riêng');
const id=String(db.txns[3].id);
E(`togTT('${id}')`);
ok(!db.txns[3].tt&&!db.txns[3].nhm,'bỏ ★: xóa cả tt lẫn nhm');
eq(E(`spentOf('gd',${T12})`),700000,'bỏ ★: 700.000 tính lại vào hạn mức Gia đình');
ok(E('msg').includes('tính lại vào hạn mức Gia đình'),'báo "tính lại vào hạn mức Gia đình"',E('msg'));
E(`togTT('${id}')`);
eq([db.txns[3].tt,db.txns[3].nhm],[1,undefined],'đánh ★ mới: chỉ tt, không nhm');
eq(E(`spentOf('gd',${T12})`),700000,'★ mới VẪN tính vào hạn mức (700.000)');
ok(E('msg').includes('vẫn tính vào hạn mức'),'báo "vẫn tính vào hạn mức như thường"',E('msg'));
ok(!E(`bangTien(${T12})`).ra.some(x=>x.n==='★ Ngoài hạn mức'),'★ thường: không có dòng "★ Ngoài hạn mức" ở (3)');
E(`togNHM('${id}')`);
eq(E(`spentOf('gd',${T12})`),0,'tích ô ngoài hạn mức: Gia đình còn 0');
eq((E(`bangTien(${T12})`).ra.find(x=>x.n==='★ Ngoài hạn mức')||{}).a,700000,'(3) Thực chi có dòng "★ Ngoài hạn mức" 700.000');
ok(E('msg').includes('không còn tính vào hạn mức Gia đình tháng 12'),'báo "không còn tính vào hạn mức Gia đình tháng 12"',E('msg'));
{ const t2=db.txns[2]; E(`togNHM('${t2.id}')`); ok(!t2.nhm,'khoản chưa ★ thì togNHM không làm gì'); }

console.log('3 · Đánh dấu góp cho mục tiêu (kế hoạch Học tiếng 3.000.000)');
const tc=E(`bangTien(${T12}).tongRa`), cuoi=E(`bangTien(${T12}).cuoi`);
eq(E(`spentOf('ht',${T12})`),3700000,'chưa đánh dấu: Học tập đã chi 3.700.000');
eq(E(`gopConGiu(${T12})`),3000000,'chưa đánh dấu: còn phải giữ 3.000.000 cho Học tiếng');
E(`datMT('${db.txns[0].id}','g1')`); E(`datMT('${db.txns[1].id}','g1')`);
eq(db.txns[0].mt,'g1','gắn t.mt = g1');
ok(E('msg').includes('góp cho "Học tiếng"'),'báo "góp cho Học tiếng"',E('msg'));
eq(E(`spentOf('ht',${T12})`),200000,'Học tập chỉ còn Sách 200.000 (3.500.000 ra khỏi hạn mức)');
eq(E(`gopTx('g1',${T12})`),3500000,'đã góp Học tiếng = 2.000.000 + 1.500.000 = 3.500.000');
eq(E(`gopConGiu(${T12})`),0,'góp dư 500.000: còn phải giữ max(0, 3.000.000 − 3.500.000) = 0');
ok(E(`gopConGiu(${T12})`)!==-500000,'KHÔNG âm −500.000');
const b=E(`bangTien(${T12})`);
eq((b.ra.find(x=>x.n==='Góp mục tiêu')||{}).a,3500000,'(3) Thực chi có dòng "Góp mục tiêu" 3.500.000');
eq([b.tongRa,b.cuoi],[tc,cuoi],'(3) Thực chi và số dư cuối tháng y hệt trước khi đánh dấu');
eq(E(`soMT(goalList()[1]).co`),3500000,'tab Mục tiêu: Học tiếng đã có 3.500.000');
{ const r=E(`soMT(goalList()[1]).r`); eq(r.map(x=>[x.k,x.kh,x.sau?null:x.gop]),[['2026-12',3000000,3500000],['2027-01',2500000,null]],
    'tháng 12 góp 3.500.000 / 3.000.000; tháng 01 còn 6.000.000 − 3.500.000 = 2.500.000'); }
E(`datMT('${db.txns[1].id}','-')`);
ok(!db.txns[1].mt,'chọn "Bỏ" thì xóa t.mt');
eq(E(`spentOf('ht',${T12})`),1700000,'bỏ đánh dấu: 1.500.000 tính lại vào Học tập');
eq(E(`gopConGiu(${T12})`),1000000,'còn phải giữ 3.000.000 − 2.000.000 = 1.000.000');
{ db.txns.push(tx('2026-12-07',500000,'tk','Gửi tiết kiệm')); E('memoClear()');
  ok(!E(`coMT(DB.txns[DB.txns.length-1])`),'khoản Tiết kiệm không có ô "Góp cho mục tiêu"'); db.txns.pop(); E('memoClear()'); }

console.log('4 · Tiết kiệm tự bù trừ: tháng chuyển dư bù tháng thiếu CŨ NHẤT trước');
/* kế hoạch Tiết kiệm 1.000.000 mỗi tháng (tháng 12 Vy hạ còn 500.000); T10 chuyển 0, T11 chuyển 300.000, T12 chuyển 2.000.000 */
const so4=()=>{const d=so(); d.txns=[tx('2026-11-10',300000,'tk_gui','Gửi tiết kiệm'),tx('2026-12-20',2000000,'tk_gui','Gửi tiết kiệm'),
    {id:nid++,d:'2026-10-01',t:'thu',a:9000000,c:'luong',s:'bidv',n:'Lương'}];
  d.bm={'2026-12':{tk:500000}}; d.nsChot={}; d.chot={'2026-10':chotK('2026-11-02'),'2026-11':chotK('2026-12-02'),'2026-12':chotK('2027-01-02')}; return d;};
HOM='2027-01-05'; db=nap(so4(),new Date(2027,0,1));
let r=E('soTK()').filter(x=>x.k<'2027-01');
eq(r.map(x=>[x.k,x.kh,x.chuyen,x.dat]),[['2026-10',1000000,0,1000000],['2026-11',1000000,300000,800000],['2026-12',500000,2000000,500000]],
  'T10 0 → bù đủ 1.000.000; T11 300.000 + bù 500.000 = 800.000; T12 đủ 500.000');
eq(r[0].nhan,[['2026-12',1000000]],'T10 nhận bù từ T12 1.000.000 (cũ nhất trước)');
eq(r[1].nhan,[['2026-12',500000]],'T11 nhận phần còn lại 2.000.000 − 500.000 − 1.000.000 = 500.000');
eq(r[2].cho,[['2026-10',1000000],['2026-11',500000]],'T12 ghi rõ bù sang T10, T11');
ok(r.reduce((a,x)=>a+x.dat,0)===300000+2000000,'kiểm chéo: Σ đạt 2.300.000 = Σ đã chuyển 300.000 + 2.000.000');
eq(r[1].kh-r[1].dat,200000,'T11 còn thiếu 200.000');
{ const d=so4(); d.chot={'2026-10':chotK('2026-11-02'),'2026-11':chotK('2026-12-02')}; nap(d,new Date(2027,0,1));
  const q=E('soTK()'); const t12=q.find(x=>x.k==='2026-12');
  ok(t12&&!t12.chot&&t12.dat===0,'T12 chưa chốt sổ: chưa đem đi bù');
  eq(q.find(x=>x.k==='2026-10').dat,0,'T10 vẫn thiếu khi T12 chưa chốt'); }

console.log('5 · Tháng chốt sổ: số chuyển trả trước phần góp mục tiêu còn phải giữ (Quỹ dự phòng)');
{ const d=so4(); d.nsChot={'2026-12':{luc:1,lh:0,dc:[],gop:{mt:{__ef:300000}}}}; db=nap(d,new Date(2027,0,1));
  eq(E(`henChia('2026-12')`),{mt:{__ef:300000},tk:1700000},'2.000.000 = Quỹ dự phòng 300.000 + Tiết kiệm 1.700.000');
  const q=E('soTK()').filter(x=>x.k<'2027-01');
  eq(q.map(x=>x.dat),[1000000,500000,500000],'1.700.000: T12 500.000, bù T10 1.000.000, T11 200.000 → 500.000');
  eq(E(`soMT(goalList()[0]).co`),300000,'Quỹ dự phòng đã có 300.000 (giữ lại lúc chốt sổ)'); }

console.log('6 · Tab Mục tiêu vẽ ra đúng (sổ ở mục 5, hôm nay 05/01/2027, tháng 01 chưa chốt)');
{ const h=E('vGoal()');
  ok(h.includes('Đã tích lũy cho mục tiêu'),'có ô số "Đã tích lũy cho mục tiêu"');
  ok(h.includes('>'+M(2300000)+'<'),'tổng = Quỹ dự phòng 300.000 + Tiết kiệm đã đạt 2.000.000 = 2.300.000');
  ok(h.includes('Tạm tính')&&h.includes('05/01/2027'),'tháng 01 chưa chốt sổ → nhãn Tạm tính, tính đến 05/01/2027');
  ok(h.includes('Bù từ tháng 12/2026')&&h.includes('Bù sang tháng 10/2026'),'dòng bù trừ hai chiều');
  ok(h.includes('Thiếu '+M(500000)),'T11 sau bù vẫn thiếu 1.000.000 − 500.000 = 500.000');
  ok(h.includes('Chưa có khoản nào')&&!h.includes('mtg-lap'),'chưa có khoản ★: thẻ Thành tựu báo trống, không trang trí');
  const tt=h.slice(h.indexOf('mtg-tt'));
  ok(!tt.includes('Gửi tiết kiệm'),'thẻ Thành tựu chỉ có khoản ★');
  ok(h.indexOf('Học tiếng')<h.indexOf('Tiết kiệm &amp; Đầu tư')||h.indexOf('Học tiếng')<h.indexOf('Tiết kiệm & Đầu tư'),'thứ tự: mục tiêu Vy đặt trước Tiết kiệm');
  ok(h.indexOf('Tiết kiệm & Đầu tư')<h.indexOf('Quỹ dự phòng'),'Quỹ dự phòng sau Tiết kiệm'); }
{ db.txns.push(tx('2026-12-04',700000,'gd_qua','Đi đám cưới bạn',{tt:1})); E('memoClear()');
  const h=E('vGoal()'); const tt=h.slice(h.indexOf('class="mtg-tt"'));
  ok(h.includes('mtg-lap'),'có khoản ★: thẻ có lấp lánh');
  ok(tt.includes('Đi đám cưới bạn')&&tt.includes('Tháng 12/2026'),'khoản ★ hiện trong thẻ, có đầu tháng 12/2026');
  ok(!tt.includes('ngoài hạn mức'),'★ thường: không gắn nhãn ngoài hạn mức'); }
HOM='2026-12-07';
if(loi){console.log('\n✗ '+loi+' điểm hỏng');process.exitCode=1;}else console.log('\n✓ Đạt hết');
