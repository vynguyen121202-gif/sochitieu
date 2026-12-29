/* Đợt 42 (v=88, phác thảo 56): sửa / xóa / thêm khoản cố định ở Tình hình thực hiện. Số mới áp từ tháng đang mở, tháng đã qua giữ số cũ;
   ngân sách đã chốt thì khung giữ số lúc chốt, phần chênh vào Phát sinh sau khi chốt. Tên và số đều GIẢ. */
const {E,dat}=require('./nap-app.js')({hom:'2026-12-27'});
let loi=0;
const ok=(dk,t,them)=>{if(dk)console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+(them?'\n      → '+them:''));}};
const eq=(a,b,t)=>ok(JSON.stringify(a)===JSON.stringify(b),t,'được '+JSON.stringify(a)+', cần '+JSON.stringify(b));
const D='new Date(2026,11,1)', N='new Date(2026,10,1)', J='new Date(2027,0,1)', L=Date.parse('2026-12-10T20:00:00'), tr=i=>L-1000+i;
const nap=(chot)=>dat(Object.assign({v:16,batDau:'2026-11-01',txns:[
  {id:tr(1),d:'2026-12-05',t:'thu',a:9000000,c:'luong',s:'bidv',n:'Lương'},
  {id:tr(2),d:'2026-11-24',t:'chi',a:300000,c:'hd_ai',s:'bidv',n:'Gói A.I',p:'111'},
  {id:tr(3),d:'2026-12-24',t:'chi',a:298800,c:'hd_ai',s:'bidv',n:'Gói A.I',p:'111'},
  {id:tr(4),d:'2026-12-10',t:'chi',a:600000,c:'an',s:'bidv',n:'Tiền ăn',p:'222'},
  {id:tr(5),d:'2026-12-03',t:'chi',a:400000,c:'sk',s:'bidv',n:'Học bơi',p:'333'}],
  debts:[],budgets:{},bm:{'2026-11':{hd:100000,tk:100000},'2026-12':{hd:100000,tk:200000}},goals:[],rules:{},opens:{bidv:3000000},opts:{},
  fixedItems:[{id:'fa',name:'Gói A.I',a:300000,code:'hd_ai',day:24,mp:'111',ma:1},{id:'fb',name:'Tiền ăn',a:1000000,code:'an',day:10,mp:'222'},{id:'fc',name:'Học bơi',a:400000,code:'sk',day:3,mp:'333'}]},
  chot?{nsChot:{'2026-12':{luc:L,lh:100000,gop:{mt:{},tong:0},dc:[],tk:200000,uoc:{},ht:[]}}}:{}),new Date(2026,11,1));
const psFx=()=>E('psDs('+D+').filter(x=>x.nhom==="Chi phí cố định").map(x=>[x.ten,x.a])');
const hd='groupOf("hd_ai").id';

console.log('1 · Ngân sách tháng 12 đã chốt: sửa số tiền');
nap(1); const ps0=E('psTong('+D+')'), av11=E('avail('+hd+','+N+')');
E('fxSua("fa",{a:298800})');
eq(psFx(),[['Đổi "Gói A.I"',1200]],'sửa 300.000 → 298.800: Phát sinh +1.200');
eq(E('psTong('+D+')')-ps0,1200,'tổng Phát sinh tăng đúng 1.200');
eq([E('fixedTotal('+D+')'),E('fixedTotal('+N+')'),E('fixedTotal('+J+')')],[1698800,1700000,1698800],'tháng 12 và tháng 1 dùng số mới, tháng 11 giữ 1.700.000');
eq(E('avail('+hd+','+N+')'),av11,'phủ định: hạn mức Hóa đơn tháng 11 không đổi');
eq(E('noVuot('+hd+','+D+')'),0,'phủ định: tháng 11 không bị tính vượt vì số mới');
eq(E('fxKhung('+D+',1).reduce((s,x)=>s+x.a,0)'),1700000,'khung đã chốt giữ 1.700.000 lúc chốt');
eq(E('bud("tk",'+D+')'),200000,'phủ định: hạn mức Tiết kiệm không bị ghi đè');
E('fxSua("fa",{a:300000})'); eq(psFx(),[],'sửa về số lúc chốt: hết dòng Phát sinh');

console.log('2 · Xóa');
nap(1); eq(E('fxXoa("fb")'),400000,'xóa Tiền ăn đã trả 600.000 / 1.000.000: trả về 400.000');
eq(psFx(),[['Xóa "Tiền ăn"',400000]],'Phát sinh +400.000');
eq([E('fixedTotal('+D+')'),E('fixedTotal('+N+')'),E('fixedTotal('+J+')')],[1300000,1700000,700000],'tháng 12 giữ 600.000 đã trả, tháng 11 giữ 1.000.000, tháng 1 không còn');
E('fxXoa("fc")'); eq(psFx(),[['Xóa "Tiền ăn"',400000]],'xóa Học bơi đã trả đủ: không ghi thêm Phát sinh');
eq(E('fxThang('+J+').map(x=>x.id)'),['fa'],'tháng 1 chỉ còn Gói A.I');

console.log('3 · Thêm sau khi chốt');
nap(1); E('fxThem({name:"Gym",a:200000,code:"sk",day:5,mp:""})');
eq(psFx(),[['Thêm "Gym"',-200000]],'thêm 200.000: Phát sinh −200.000');
eq([E('fixedTotal('+N+')'),E('fixedTotal('+D+')')],[1700000,1900000],'phủ định: khoản mới không chen vào tháng 11');
const gid=E('fixedItems().find(x=>x.name==="Gym").id'); E('fxXoa("'+gid+'")'); eq(psFx(),[],'xóa khoản vừa thêm chưa trả: hết dòng Phát sinh, bỏ hẳn');
eq(E('fixedItems().length'),3,'khoản vừa thêm đã bỏ khỏi sổ');

console.log('4 · Chưa chốt ngân sách: sửa thẳng');
nap(0); E('fxSua("fa",{a:298800})'); eq(E('psDs('+D+').length'),0,'không có Phát sinh'); eq(E('fixedTotal('+D+')'),1698800,'tháng 12 dùng số mới');

console.log('5 · Tình hình thực hiện và hộp thoại');
nap(1); E('tab="budget";bTab="run";cursor=new Date(2026,11,1)');
{const h=E('vBudRun()'); ok(h.includes("qfDongMo('qfl-fafa')")&&h.includes("qfMo('fxs','fa')")&&h.includes("qfHoiXoa('fxs','fa')"),'bấm khoản → Sửa / Xóa xổ dưới dòng');
 ok(/Bấm một khoản để (đối chiếu, )?sửa hoặc xóa/.test(h),'có dòng gợi ý');}
E('QF={loai:"fxs",id:"fa"}'); {const h=E('qfNoi()'); ok(/Sửa khoản cố định/.test(h)&&/Dùng số đã trả 298\.800/.test(h),'hộp Sửa có nút dùng số đã trả');}
E('QF={loai:"xoa",l2:"fxs",id:"fb"}'); {const h=E('qfNoi()').replace(/<[^>]+>/g,''); ok(/giữ 600\.000 đã trả, \+400\.000 chưa trả ghi ở Phát sinh/.test(h),'hộp Xóa báo trước +400.000',h);}
E('cursor=new Date(2026,10,1)'); ok(!E('vBudRun()').includes("qfMo('fxs'"),'phủ định: tháng đã qua không có nút sửa');
E('cursor=new Date(2026,11,1)'); E('fxXoa("fb")'); {const h=E('vBudRun()'); ok(/đã xóa · không còn từ tháng sau/.test(h)&&!h.includes("qfMo('fxs','fb')"),'khoản đã xóa: ghi chú, không còn nút');}

console.log('6 · Chốt lại: gộp vào ngân sách');
nap(1); E('fxSua("fa",{a:298800})'); E('nsChotLai('+D+')');
eq([E('DB.nsChot["2026-12"].fx0'),E('DB.nsChot["2026-12"].fxDoi'),psFx()],[undefined,undefined,[]],'chốt lại: khung dùng số mới, hết dòng Phát sinh');

console.log(loi?'  ✗ '+loi+' điểm hỏng':'  ✓ hết');
process.exitCode=loi?1:0;
