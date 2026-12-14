/* Đợt 19 (Vy yêu cầu 14/12/2026, v=54): đổi nguồn của khoản chuyển đã lưu (Rút ví → rút từ MB), đổi khoản chi / thu đã lưu thành
   chuyển nguồn và ngược lại; đổi hạng mục khoản cố định ngay trên dòng. Số liệu là số GIẢ (kho công khai). */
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
const T12="new Date(2026,11,1)", T11="new Date(2026,10,1)";
/* Số GIẢ. BIDV đầu 5.000.000, MB có sẵn 1.000. Mục tiêu "Học tiếng" kế hoạch tháng 12 là 3.000.000, Quỹ dự phòng 300.000. */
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
const nap=(db,cur)=>{E('migrate')(db); ctx.__set(db,cur||new Date(2026,11,1)); return db;};

console.log('1 · Đổi nguồn khoản chuyển đã lưu');
const them=(db,t)=>{db.txns.push(t);return t;};
const lay=id=>E('DB.txns').find(x=>x.id===id);
let db=so(), rv=them(db,mv('2026-12-12',600000,'vi','bidv','Rút ví MoMo',{w:'MoMo',b:777,p:'1234567890',tm:'07:33'})); nap(db);
let b0=E('balances()'); const ra0=E(`bangTien(${T12}).tongRa`), vao0=E(`bangTien(${T12}).tongVao`);
E(`rowOpen='${rv.id}'`); let h=E('vList()');
ok(h.includes('Từ nguồn')&&h.includes('Sang nguồn')&&h.includes("mvNguon('"+rv.id+"','s'"),'mở khoản chuyển: có ô Từ nguồn / Sang nguồn');
E(`mvNguon('${rv.id}','s','mb')`); let t=lay(rv.id), b1=E('balances()');
eq([t.t,t.s,t.s2,t.a,t.b,t.p,t.tm,t.d],['mv','mb','bidv',600000,777,'1234567890','07:33','2026-12-12'],'Ví → BIDV thành MB → BIDV, giữ số dư ngân hàng, mã, ngày giờ');
eq([b1.vi-b0.vi,b1.mb-b0.mb,b1.bidv-b0.bidv],[600000,-600000,0],'Ví cộng lại 600.000, MB trừ 600.000, BIDV không đổi');
eq([t.n,t.n0,t.w],['Chuyển MB → BIDV','Rút ví MoMo',undefined],'tên hết chữ "ví", giữ nội dung gốc để chống nhập trùng');
eq([E(`bangTien(${T12}).tongRa`),E(`bangTien(${T12}).tongVao`)],[ra0,vao0],'Thực chi, Thực thu KHÔNG đổi');
h=E('vList()'); ok(h.includes('Rút cho mục tiêu')||h.includes('Rút: Học tiếng'),'đã qua MB thì chọn được Rút từ mục tiêu ngay tại chỗ');
E(`datMT('${rv.id}','g1')`); eq(E(`gopTx('g1',${T12})`),2000000-600000,'đánh dấu Rút: đã góp 2.000.000 − 600.000 = 1.400.000');
E(`mvNguon('${rv.id}','s','vi')`); eq([lay(rv.id).s,lay(rv.id).mt],['vi',undefined],'đổi về Ví: bỏ dấu mục tiêu vì không qua MB');
E(`mvNguon('${rv.id}','s','bidv')`); eq([lay(rv.id).s,lay(rv.id).s2],['bidv','vi'],'chọn trùng nguồn bên kia → hai bên đổi chỗ, không bao giờ BIDV → BIDV');
E(`mvNguon('${rv.id}','s2','lạ')`); eq(lay(rv.id).s2,'vi','mã nguồn lạ → không đổi gì');
{ const d=so(), x=them(d,mv('2026-12-12',50000,'tm','bidv','Nhận tiền',{doi:1})); nap(d); E(`mvNguon('${x.id}','s','mb')`); eq(lay(x.id).doi,undefined,'bỏ cờ đổi tiền mặt khi không còn Tiền mặt'); }
{ const d=so(), x=them(d,mv('2026-12-12',50000,'vi','bidv','Rút viện phí')); nap(d); E(`mvNguon('${x.id}','s','mb')`); eq(lay(x.id).n,'Rút viện phí','tên Vy tự đặt KHÔNG bị đổi'); }

console.log('2 · Khoản chi / thu đã lưu ↔ chuyển nguồn');
{ const d=so(), x=them(d,tx('2026-12-07',700000,'ht','Tiền khóa học',{mt:'g1',b:888})); nap(d); const r0=E(`bangTien(${T12}).tongRa`), g0=E(`gopTx('g1',${T12})`), m0=E('balances().mb');
  E(`openPicker('txn','${x.id}','chi')`); ok(E('vPicker()').includes("mv_mb")&&E('vPicker()').includes('Chuyển sang MB'),'bảng chọn nhóm có "Chuyển sang MB"');
  E("pickCode('mv_mb')"); const y=lay(x.id);
  eq([y.t,y.s,y.s2,y.c,y.mt,y.b],['mv','bidv','mb',undefined,'g1',888],'chi → chuyển BIDV → MB, giữ dấu Góp');
  eq([E(`bangTien(${T12}).tongRa`)-r0,E(`gopTx('g1',${T12})`)-g0,E('balances().mb')-m0],[-700000,0,700000],'Thực chi bớt 700.000, tiền góp giữ nguyên, MB thêm 700.000');
  E(`mvVeC['${x.id}']='ht'`); E(`mvVeLuu('${x.id}','c')`); eq([lay(x.id).t,lay(x.id).s,lay(x.id).c],['chi','bidv','ht'],'đổi nhầm thì đưa về khoản chi được');
  eq(E(`bangTien(${T12}).tongRa`),r0,'Thực chi về đúng số cũ'); }
{ const d=so(), x=them(d,{id:nid++,d:'2026-12-12',t:'thu',a:300000,c:'tkhac',s:'bidv',n:'Nhận tiền'}), y=them(d,tx('2026-12-12',90000,'muon_ung','Ứng')); nap(d);
  E(`openPicker('txn','${x.id}','thu')`); E("pickCode('mv_mb')"); eq([lay(x.id).s,lay(x.id).s2],['mb','bidv'],'thu → rút MB → BIDV');
  E(`openPicker('txn','${y.id}','chi')`); ok(!E('vPicker()').includes('mv_mb'),'khoản ứng trước / cho mượn KHÔNG có lựa chọn này'); E(`doiMvL('${y.id}','mb')`); eq(lay(y.id).t,'chi','gọi thẳng cũng không đổi'); }

console.log('3 · Tháng đã chốt thì hỏi lại');
{ const d=so(), x=them(d,mv('2026-11-20',100000,'vi','bidv','Rút ví MoMo')); d.opens.vi=500000; nap(d);
  E("DB.chot={'2026-11':Object.assign({luc:1},chotBa(balSrcAt(chotThang('2026-11'))))}");
  E(`mvNguon('${x.id}','s','mb')`); eq([lay(x.id).s,E('!!chotHoi')],['vi',true],'chưa đổi gì, hiện hộp hỏi');
  E('chotHoiHuy()'); eq(lay(x.id).s,'vi','Hủy → giữ nguyên');
  E(`mvNguon('${x.id}','s','mb')`); E('chotHoiOK()'); eq(lay(x.id).s,'mb','Xác nhận → đổi'); }

console.log('4 · Đổi hạng mục khoản cố định ngay trên dòng');
{ const d=so(); d.fixedItems=[{id:'f1',name:'Học phí bơi',a:400000,code:'ld',day:0,mp:'1234567890',ma:1}]; them(d,tx('2026-12-09',400000,'sk','Bơi',{p:'1234567890'})); nap(d);
  const tk0=E(`bud('tk',${T12})`); let v=E('vFixed()'); ok(v.includes("openPicker('fixedL','f1','chi')"),'hạng mục là nút bấm'); ok(v.includes('chưa thấy giao dịch nào'),'trước khi đổi: chưa nhận ra giao dịch ở Sức khỏe');
  E("openPicker('fixedL','f1','chi')"); ok(E('vPicker()').includes('Chọn nhóm')&&!E('vPicker()').includes('mv_mb'),'mở bảng chọn nhóm, không lẫn chuyển nguồn');
  E("pickCode('sk')"); eq(E('DB.fixedItems[0]'),{id:'f1',name:'Học phí bơi',a:400000,code:'sk',day:0,mp:'1234567890',ma:1,nhomCu:[{den:'2026-11',code:'ld'}]},'lưu ngay: tháng 12 Sức khỏe, tới tháng 11 vẫn Làm đẹp');
  eq([E(`codeOf(DB.fixedItems[0],${T11})`),E(`codeOf(DB.fixedItems[0],${T12})`)],['ld','sk'],'tháng đã qua không đổi nhóm');
  eq(E(`fixedPaid(DB.fixedItems[0],${T12}).tien`),400000,'tháng 12 tự nhận đã trả 400.000'); eq(E(`bud('tk',${T12})`),tk0,'hạn mức Tiết kiệm KHÔNG bị ghi đè');
  E("fxDoiMuc('f1','ld')"); eq([E('DB.fixedItems[0].code'),E('DB.fixedItems[0].nhomCu.length')],['ld',1],'đổi lại trong cùng tháng: không chồng thêm nhóm cũ');
  E("cursor=new Date(2026,10,1)"); ok(!E('vFixed()').includes("'fixedL'"),'xem tháng đã qua: chỉ hiện chữ, không có nút'); }
if(loi){console.log('\n✗ '+loi+' điểm hỏng');process.exitCode=1;}else console.log('\n✓ Đạt hết');
