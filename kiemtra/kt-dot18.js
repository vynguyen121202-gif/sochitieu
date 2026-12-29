/* Đợt 18 (Vy duyệt 14/12/2026, v=53): hai nguồn để riêng — MB (mục tiêu, Quỹ dự phòng, Tiết kiệm), ZaloPay (quỹ phòng PCN);
   góp / rút mục tiêu bằng chuyển vào / ra MB, tick ngay lúc nhập; xổ nguồn nhiều cấp; sửa mục tiêu; chốt sổ khớp 5 nguồn. Số liệu là số GIẢ (kho công khai). */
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

console.log('1 · Năm nguồn: MB, ZaloPay nằm trong Số dư');
let db=nap(so());
eq(E('SRC.map(s=>s.id)'),['bidv','vi','tm','mb','zp'],'thứ tự: BIDV · Ví MoMo · Tiền mặt · MB · ZaloPay');
eq(E('SRC_TIEU.map(s=>s.id)'),['bidv','vi','tm'],'nguồn tiêu: BIDV, Ví, Tiền mặt');
const b=E('balances()');
eq([b.bidv,b.mb,b.zp],[5000000+4000000-1500000-2000000+1500000-400000+100000-200000-300000,1000+1500000-1500000+400000-100000,200000],
  'BIDV 6.200.000 · MB 1.000 + 400.000 − 100.000 = 301.000 · ZaloPay 200.000');
eq(E(`balAt(${T12})`),b.bidv+b.mb+b.zp,'Số dư cuối tháng cộng cả MB và ZaloPay');
eq(E(`bangTien(${T12}).tongRa`),2300000,'(3) Thực chi = Ăn 300.000 + học phí 2.000.000 — chuyển sang MB / ZaloPay KHÔNG phải chi');
ok(E(`bangTien(${T12}).tongRa`)!==2300000+1500000+400000+200000,'KHÔNG cộng tiền chuyển sang MB / ZaloPay vào Thực chi');

console.log('2 · Tiền tiêu được không đếm MB, ZaloPay');
{ const k=E(`thanhKhoan(${T12})`), d2=so(); d2.opens.mb=0; nap(d2); const k0=E(`thanhKhoan(${T12})`);
  eq(k.A0,k0.A0,'đổi số dư MB 1.000 → 0: A0 (tiền thật) không đổi'); nap(db); }

console.log('3 · Góp / rút mục tiêu qua MB');
eq(E(`gopTx('g1',${T12})`),2000000,'Học tiếng tháng 12 = chuyển 1.500.000 − rút 1.500.000 + trả 2.000.000 = 2.000.000');
eq(E(`gopTx('__ef',${T12})`),0,'chuyển sang ZaloPay là tiền quỹ phòng, KHÔNG phải góp Quỹ dự phòng');
eq(E(`gopConGiu(${T12})`),1000000+300000,'còn phải giữ: Học tiếng 3.000.000 − 2.000.000 + Quỹ dự phòng 300.000 = 1.300.000');
eq(E(`tkMv(${T12})`),300000,'Tiết kiệm & Đầu tư qua MB: 400.000 − rút 100.000 = 300.000');
eq(E(`tongKet(${T12}).vaoTK`),300000,'Tổng kết: đã vào Tiết kiệm 300.000 (có dòng rút trừ ra)');
eq(E(`soMT(goalList().find(g=>g.id==='g1')).co`),2000000,'tab Mục tiêu: Học tiếng đã có 2.000.000 (không phải 3.500.000)');
{ const h=E('vGoal()'); ok(h.includes('Rút từ MB · rút ra')&&h.includes('−1.500.000'),'tab Mục tiêu ghi dòng rút ra, số âm'); }

console.log('4 · Chọn mục tiêu cho khoản chuyển');
{ const t=db.txns[4]; ok(E(`coMT(DB.txns[4])`),'khoản chuyển sang MB có ô chọn mục tiêu');
  ok(!E(`coMT({t:'mv',a:1,s:'bidv',s2:'vi'})`),'chuyển BIDV → Ví (không qua để dành) KHÔNG có ô chọn');
  E(`datMT('${t.id}','g1')`); eq(E(`gopTx('g1',${T12})`),2400000,'chọn Học tiếng cho 400.000 → đã góp 2.400.000');
  eq(E(`tkMv(${T12})`),-100000,'Tiết kiệm chỉ còn khoản rút 100.000 (âm)');
  ok(E('msg').includes('góp cho "Học tiếng"'),'báo đã góp cho Học tiếng',E('msg'));
  E(`datMT('${t.id}','-')`); eq(E(`tkMv(${T12})`),300000,'bỏ chọn → về lại Tiết kiệm 300.000'); }

console.log('5 · Chốt sổ: khớp đủ 5 nguồn; bản chốt cũ (chưa có MB) không bị báo lệch');
{ const d=so(); d.chot={'2026-11':{luc:1,bidv:5000000,vi:0,tm:0,tong:5000000}}; nap(d);
  ok(E(`chotBang(DB.chot['2026-11'],chotBa(balSrcAt(${T11})))`),'tháng 11 chốt trước khi có MB: MB 1.000 không làm lệch');
  d.chot['2026-11'].bidv=4999000; E('memoClear()');
  ok(!E(`chotBang(DB.chot['2026-11'],chotBa(balSrcAt(${T11})))`),'BIDV lệch 1.000 thì VẪN báo lệch');
  eq(Object.keys(E(`chotBa(balSrcAt(${T11}))`)).sort(),['bidv','mb','tm','tong','vi','zp'],'bản chốt mới ghi đủ 5 nguồn'); }

console.log('6 · Hiển thị xếp riêng');
{ nap(so()); const h=E('vHome()');
  const dai=h.slice(h.indexOf('id="sec-bal"'),h.indexOf('data-xo="bal"'));
  ok(dai.includes('BIDV <b>6.200.000')&&dai.includes('6.200.000 <span class="xomui"'),'dải trên: chỉ ba nguồn để chi, tổng 6.200.000');
  ok(!dai.includes('MB')&&!dai.includes('Để riêng'),'dải trên KHÔNG có MB, ZaloPay');
  ok(h.includes('Để riêng · không tính vào tiền chi')&&h.includes('Tổng cả 5 nguồn</span><b>'+M(b.bidv+b.mb+b.zp)),'xổ ra: MB, ZaloPay nằm riêng, có tổng cả 5 nguồn');
  ok(!/<span class="nw">MB /.test(h),'MB không đứng lẫn trong hàng nguồn tiêu'); }
console.log('7 · Một nguồn: đầu tháng − đã chi + đã thu = số dư; MB ghi đang giữ cho mục tiêu nào');
{ nap(so()); const b2=E('balances()');
  E('SRC').forEach(s=>{const f=E(`nguonThang(${T12},'${s.id}')`); eq(f.dau-f.ra+f.vao,b2[s.id]||0,s.n+': khớp số dư '+M(b2[s.id]||0));});
  eq(E(`mbGiu(${T12})`),[],'MB: góp 1.500.000 rồi rút 1.500.000 → không giữ cho mục tiêu nào');
  const d=so(); d.txns.push(mv('2026-12-16',1000000,'bidv','mb','Góp tiếng',{mt:'g1'}),mv('2026-12-16',300000,'bidv','mb','Góp quỹ',{mt:'__ef'})); nap(d);
  eq(E(`mbGiu(${T12})`),[{n:'Học tiếng',a:1000000},{n:'Quỹ dự phòng',a:300000}],'MB đang giữ: Học tiếng 1.000.000 · Quỹ dự phòng 300.000');
  const h=E('vHome()'); ok(h.includes('Đang giữ theo mục đích')&&h.includes('data-k="ngmbg"'),'xổ MB có dòng "Đang giữ theo mục đích" (phác thảo 57)');
  eq(E(`mbGiu(${T11})`),[],'tháng 11 chưa góp: không lấy khoản tháng 12'); }

console.log('8 · Quỹ phòng: chuyển sang ZaloPay là chuyển chỗ');
{ HOM='2026-12-16'; const d=so(); d.txns=d.txns.filter(t=>t.s2!=='zp'); d.debts=[{id:'q1',name:'Người A',nguoi:'Người A',kind:'no',mode:'quy',principal:1200000,start:''}]; nap(d);
  const s0=E('soDuChi(balances())'), tong0=E(`balAt(${T12})`); eq(E('quyChua()'),1200000,'chưa chuyển 1.200.000');
  els['qc-a']={value:'200.000'}; els['qc-s']={value:'bidv'}; els['qc-d']={value:'16/12/26'}; E('quyCkLuu()');
  eq([E('balances().zp'),E('quyGiu()'),E('quyChua()')],[200000,1200000,1000000],'chuyển 200.000: ZaloPay 200.000 · vẫn giữ 1.200.000 · chưa chuyển 1.000.000');
  eq(E(`balAt(${T12})`),tong0,'tổng cả 5 nguồn không đổi');
  eq(E('soDuChi(balances())')-E('quyChua()'),s0-1200000,'số dư thực tế không đổi');
  const chi0=E(`bangTien(${T12}).tongRa`);
  els['qb-a']={value:'50.000'}; els['qb-s']={value:'zp'}; els['qb-d']={value:'16/12/26'}; els['qb-n']={value:'Nước uống'}; E('quyBoLuu()');
  eq([E('balances().zp'),E('quyGiu()'),E('quyChua()')],[150000,1150000,1000000],'phòng chi 50.000 từ ZaloPay: ZaloPay và tiền quỹ cùng giảm 50.000');
  eq(E(`bangTien(${T12}).tongRa`),chi0,'phòng chi KHÔNG vào (3) Thực chi của Vy');
  els['qc-a']={value:'9.000.000'}; const n0=E('DB.txns.length'); E('quyCkLuu()'); eq(E('DB.txns.length'),n0,'chuyển nhiều hơn số chưa chuyển → không ghi');
  els['qc-a']={value:'1.000.000'}; E('quyCkLuu()'); {const h=E('khoiQuyBao(1)'); ok(h.includes('✓ khớp')&&!h.includes('chưa chuyển')&&!h.includes('Số dư thực tế'),'chuyển hết → thẻ quỹ ghi khớp, hết dòng Số dư thực tế');}
  ok(E('vHome()').includes("qfMo('gop')"),'vẫn ghi được tiền góp, nút Ghi góp ở thẻ quỹ'); HOM='2026-12-07'; }

console.log('9 · Tick góp cho mục tiêu ngay lúc nhập');
{ const d=so(); nap(d); const ten=t=>E('mtDs')(t).map(g=>g.name);
  eq(ten({t:'mv',s:'bidv',s2:'mb',a:1}),['Học tiếng','Quỹ dự phòng'],'chuyển sang MB: mọi mục tiêu, gồm Quỹ dự phòng');
  eq(ten({t:'chi',c:'ht_khoa',a:1}),['Học tiếng'],'chi Học tập: mục tiêu cùng hạng mục (nhận theo khoản đã đánh dấu)');
  eq(ten({t:'chi',c:'an_cafe',a:1}),[],'cà phê: KHÔNG hỏi');
  eq(ten({t:'mv',s:'bidv',s2:'zp',a:1}),[],'chuyển ZaloPay: KHÔNG hỏi');
  eq(ten({t:'mv',s:'bidv',s2:'vi',a:1}),[],'chuyển sang Ví MoMo: KHÔNG hỏi');
  d.goals[0].c=''; eq(ten({t:'chi',c:'ht_khoa',a:1}),[],'mục tiêu Vy đặt "không thuộc hạng mục nào": khoản chi không hỏi'); delete d.goals[0].c;
  E(`pending=[{keep:true,d:'2026-12-16',t:'chi',a:1000000,s:'bidv',c:'',n:'Chuyển góp',n0:'Chuyển góp'},{keep:true,d:'2026-12-16',t:'thu',a:500000,s:'bidv',c:'',n:'Rút ví MoMo',n0:'Rút ví MoMo',b:777}]`);
  E("setCat(0,'mv_mb')"); E("setCat(1,'mv_mb')");
  eq(E('pending.map(t=>[t.t,t.s,t.s2])'),[['mv','bidv','mb'],['mv','mb','bidv']],'chọn "Chuyển sang MB" / "Rút từ MB" → đúng chiều');
  E("mtBat('0',null)"); E("mtBat(1,null)");
  eq(E('pending.map(t=>t.mt)'),['g1','g1'],'tick → tự chọn mục tiêu đầu danh sách');
  eq([E('mtKq(0)'),E('mtKq(1)')],['T12: 2.000.000 → <b>3.000.000</b> / 3.000.000','T12: 3.000.000 → <b>2.500.000</b> / 3.000.000'],'dòng kết quả tính nối: 2.000.000 → 3.000.000 → 2.500.000');
  ok(E('vImport()').includes('Chuyển sang MB ▾')&&E('vImport()').includes('Rút từ MB ▾'),'màn kiểm tra hiện đúng tên nguồn, bấm đổi được');
  E("setCat(1,'tkhac')"); eq(E('[pending[1].t,pending[1].s,pending[1].s2===undefined,pending[1].mt===undefined]'),['thu','bidv',true,true],'đổi lại nhóm thường → về khoản thu, bỏ mục tiêu');
  E("setCat(1,'mv_mb')"); E("mtBat(1,'g1')"); E('commit()');
  eq(E(`gopTx('g1',${T12})`),2500000,'lưu xong: Học tiếng đã góp 2.500.000');
  const c=E("DB.txns[DB.txns.length-1]"); eq([c.s,c.s2,c.b,c.mt],['mb','bidv',777,'g1'],'khoản rút giữ số dư ngân hàng và mục tiêu');
 }
{ nap(so()); const ds=E('parsePaste')('2026-12-16 09:10 | bidv | chi | 1000000 | Chuyen sang MB | napmb | 500000 | \n2026-12-16 10:00 | bidv | thu | 200000 | Rut MB | rutmb | 700000 | \n2026-12-16 11:00 | bidv | chi | 100000 | Nap ZaloPay | napzp | 600000 | ');
  eq(ds.map(t=>[t.t,t.s,t.s2]),[['mv','bidv','mb'],['mv','mb','bidv'],['mv','bidv','zp']],'mã A.I napmb / rutmb / napzp → đúng nguồn'); }

console.log('10 · Sửa mục tiêu');
{ const d=so(); nap(d); ['n','t','h','g','c'].forEach((k,i)=>{els['ms-'+k+'-1']={value:['Học A1','7.500.000','2027-02','2.500.000','ht'][i]};});
  const B0=E(`thanhKhoan(${T12}).B`); E("suaMT('g1',1)"); const g=E('DB.goals[0]');
  eq([g.name,g.target,g.due,g.c],['Học A1',7500000,'2027-02','ht'],'đổi tên, tổng cần, hạn, hạng mục');
  eq(E(`gopConGiu(${T12})`),500000+300000,'kế hoạch 3.000.000 → 2.500.000: còn giữ 500.000 + 300.000');
  eq(E(`thanhKhoan(${T12}).B`),B0-500000,'phần phải để dành giảm đúng 500.000');
  eq(E("DB.nsChot['2026-12'].gop.tong"),2800000,'tổng góp tháng 12 = 2.800.000');
  eq(E(`gopTx('g1',${T12})`),2000000,'đã góp không đổi khi đổi tên');
  els['ms-n-1']={value:''}; E("suaMT('g1',1)"); eq(E('DB.goals[0].name'),'Học A1','tên trống → không lưu');
  const h=E('vGoal()'); ok(h.indexOf('<b>Mục tiêu</b>')<h.indexOf('<b>Tiết kiệm &amp; Đầu tư</b>')&&h.indexOf('<b>Tiết kiệm &amp; Đầu tư</b>')<h.indexOf('<b>Quỹ dự phòng</b>'),'ba mục tách riêng, đúng thứ tự'); }
if(loi){console.log('\n✗ '+loi+' điểm hỏng');process.exitCode=1;}else console.log('\n✓ Đạt hết');
