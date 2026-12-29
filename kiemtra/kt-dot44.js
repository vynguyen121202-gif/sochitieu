/* Đợt 44 (v=90, phác thảo 60): đối chiếu khoản cố định chưa trả đủ ngay ở Tình hình thực hiện; khoản đã trả không có nút.
   Tên và số đều GIẢ. */
const {E,dat}=require('./nap-app.js')({hom:'2026-12-29'});
let loi=0;
const ok=(dk,t,them)=>{if(dk)console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+(them?'\n      → '+them:''));}};
const eq=(a,b,t)=>ok(JSON.stringify(a)===JSON.stringify(b),t,'được '+JSON.stringify(a)+', cần '+JSON.stringify(b));
const g=(id,d,a,n,c,s,o)=>Object.assign({id,d:'2026-12-'+d,t:'chi',a,n,c,s},o||{});
const nap=o=>{dat(Object.assign({v:16,batDau:'2026-12-01',txns:[
  {id:1,d:'2026-12-05',t:'thu',a:9000000,c:'luong',s:'bidv',n:'Lương'},
  g(2,'05',1200000,'Chuyển tiền mẹ','an','bidv',{p:'222'}),g(3,'20',800000,'Chuyển tiền mẹ','an','bidv',{p:'222'}),
  g(4,'08',400000,'Học bơi','sk','bidv',{p:'333'}),g(5,'18',120000,'Ăn lẩu','an','tm'),g(6,'19',500000,'Tiệc','an','tm'),
  g(7,'29',400000,'Đưa mẹ tiền ăn','an','tm'),g(8,'21',380000,'Áo khoác','qa','tm'),g(9,'22',90000,'Vớ','qa','tm'),
  g(10,'23',300000,'Góp','an','tm',{mt:'m1'}),g(11,'24',400000,'Góp quỹ phòng','gd','tm',{vq:1,dcId:'d1'})],
  debts:[],budgets:{},bm:{'2026-12':{an:900000,sk:100000,tk:500000}},goals:[],rules:{},opens:{bidv:3000000,tm:3000000},opts:{},
  fixedItems:[{id:'fa',name:'Tiền ăn gửi mẹ',a:2400000,code:'an',day:10,mp:'222'},{id:'fc',name:'Học bơi',a:400000,code:'sk',day:8,mp:'333'}]},o||{}),new Date(2026,11,1));
  E('tab="budget";bTab="run";cursor=new Date(2026,11,1)');};
const tien=()=>E('fixedPaid(fixedItems()[0],cursor).tien'), con=()=>E('fixedOfGroup("an",cursor).left'), tx=i=>E('txById()["'+i+'"]');
const tick=(...l)=>{E('QF={loai:"fxdc",id:"fa"};qfNoi()'); l.forEach(i=>E('QF.ch["'+i+'"]?delete QF.ch["'+i+'"]:QF.ch["'+i+'"]=1'));};

console.log('1 · Danh sách để chọn');
nap(); eq([tien(),con()],[2000000,400000],'trước: đã trả 2.000.000, còn thiếu 400.000');
eq(E('fxdcSo("fa").thieu'),400000,'còn thiếu 400.000');
eq(E('fxdcSo("fa").ds.map(t=>t.id)'),[7,8,5],'khoản đúng 400.000 đứng đầu, rồi khoản nhóm khác lệch 5%, rồi khoản cùng nhóm nhỏ hơn');
ok(!E('fxdcSo("fa").ds.map(t=>t.id)').some(i=>[2,3,4,6,9,10,11].includes(i)),'phủ định: không có khoản góp quỹ phòng, khoản đã tính cố định, khoản lớn hơn phần thiếu, khoản nhóm khác quá nhỏ, khoản góp mục tiêu');

console.log('2 · Nút chỉ có ở Chưa trả');
{const h=E('vBudRun()'); ok(h.includes("fxdcMo('fa')"),'Tiền ăn chưa đủ: có Đối chiếu');
 ok(!h.includes("fxdcMo('fc')"),'phủ định: Học bơi đã trả đủ: không có Đối chiếu');
 eq(h.split('fxdcMo(').length-1,1,'Tiền ăn ở cả hai mục Đã trả / Chưa trả nhưng chỉ có MỘT nút, ở Chưa trả');
 ok(h.indexOf('fxdcMo(')>h.indexOf('data-k="fxcho"'),'nút nằm trong mục Chưa trả');
 ok(h.includes("qfMo('fxs','fc')"),'khoản đã trả vẫn Sửa / Xóa được');}
E('fxdcMo=(f=>function(id){globalThis.__mo=id;})(fxdcMo)');
E('globalThis.__mo="";try{qfDongMo("qfl-fafc");qfDongMo("qfl-fafc")}catch(e){}'); eq(E('__mo'),'','phủ định: bấm đúp khoản đã trả không mở hộp');
E('try{qfDongMo("qfl-fcfa")}catch(e){}'); eq(E('__mo'),'','phủ định: bấm một lần chỉ xổ nút');
E('try{qfDongMo("qfl-fcfa")}catch(e){}'); eq(E('__mo'),'fa','bấm đúp khoản chưa trả mở hộp Đối chiếu');

console.log('3 · Tick và lưu');
nap(); const chi0=E('sumChi(monthTx(cursor))');
{E('QF={loai:"fxdc",id:"fa"}'); const h=E('qfNoi()'); ok(/còn thiếu 400\.000/.test(h)&&/đúng số còn thiếu/.test(h)&&/đang ở /.test(h),'hộp ghi còn thiếu, đúng số còn thiếu, khoản đang ở nhóm khác');}
tick(7); ok(/zpx-duong">đủ</.test(E('qfNoi()')),'tick 400.000 → "đủ"');
E('fxdcLuu()'); eq([tien(),con()],[2400000,0],'lưu: đã trả 2.400.000, còn thiếu 0');
eq(E('sumChi(monthTx(cursor))'),chi0,'phủ định: Thực chi không đổi');
ok(!E('vBudRun()').includes('fxdcMo('),'trả đủ rồi: hết nút Đối chiếu');
ok(E('dongCoDinh(fixedItems()[0])').includes("fxBo('fa')"),'trang Chi phí cố định vẫn bỏ được khoản chọn nhầm');
E('fxBo("fa")'); eq([tien(),con()],[2000000,400000],'bỏ: trở về như cũ');

console.log('4 · Nhiều đợt, khác nhóm, tháng này không trả');
nap(); tick(5); E('fxdcLuu()'); eq(tien(),2120000,'tick 120.000 → 2.120.000 (đủ 85% là xong)');
nap(); E('DB.txns=DB.txns.filter(t=>t.id!==3);memoClear()'); tick(7); E('fxdcLuu()'); eq([tien(),con()],[1600000,800000],'đợt 1: 1.600.000, còn thiếu 800.000');
ok(E('vBudRun()').includes("fxdcMo('fa')"),'vẫn thiếu: còn nút Đối chiếu'); tick(6); E('fxdcLuu()'); eq(tien(),2100000,'đợt 2: tick thêm 500.000, khoản đợt 1 vẫn giữ');
nap(); E('DB.txns=DB.txns.filter(t=>t.id!==3);memoClear()'); tick(7); E('fxdcLuu()'); tick(7); E('fxdcLuu()'); eq([tien(),tx(7).fx],[1200000,undefined],'bỏ tick từng khoản rồi lưu: khoản đó là chi thường');
nap(); tick(8); E('fxdcLuu()'); eq([tx(8).c,tx(8).fx],['an','fa'],'khoản nhóm khác đổi sang nhóm Ăn uống');
nap(); E('QF={loai:"fxdc",id:"fa"};fxdcKhong()'); eq(E('fixedOfGroup("an",cursor).plan'),0,'Tháng này không trả: không giữ chỗ');
tick(7); E('fxdcLuu()'); eq(E('fixedOfGroup("an",cursor).plan'),2400000,'đối chiếu lại thì bỏ dấu "không trả"');

console.log(loi?'  ✗ '+loi+' điểm hỏng':'  ✓ hết');
process.exitCode=loi?1:0;
