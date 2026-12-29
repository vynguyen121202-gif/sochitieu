/* Đợt 43 (v=89, phác thảo 57): tag Mua hộ — tiền nhận để mua giúp không tính vào thu, chi; dòng ± Tiền mua hộ ở bảng (1)…(5);
   MB xổ theo mục đích; tag ngoài ô nhóm, bảng Chọn nhóm không còn khối quỹ / góp mục tiêu. Tên và số đều GIẢ. */
const {E,dat}=require('./nap-app.js')({hom:'2027-02-10'});
let loi=0;
const ok=(dk,t,them)=>{if(dk)console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+(them?'\n      → '+them:''));}};
const eq=(a,b,t)=>ok(JSON.stringify(a)===JSON.stringify(b),t,'được '+JSON.stringify(a)+', cần '+JSON.stringify(b));
const D='new Date(2026,11,1)', J='new Date(2027,0,1)', F='new Date(2027,1,1)';
const so=()=>({v:16,batDau:'2026-12-01',txns:[
  {id:1,d:'2026-12-25',t:'thu',a:500000,c:'tkhac',s:'bidv',n:'Người Nhờ chuyển tiền'},
  {id:2,d:'2026-12-25',t:'mv',a:120000,s:'bidv',s2:'mb',n:'Giữ tiền chuột',mh:{n:'Chuột',tu:'1'}},
  {id:3,d:'2026-12-25',t:'mv',a:370000,s:'bidv',s2:'mb',n:'Giữ tiền bàn phím',mh:{n:'Bàn phím',tu:'1'}},
  {id:4,d:'2026-12-26',t:'chi',a:50000,c:'an_sang',s:'bidv',n:'Bánh mì'},
  {id:5,d:'2026-12-27',t:'mv',a:200000,s:'bidv',s2:'mb',n:'Chuyển sang MB'},
  {id:6,d:'2027-01-05',t:'chi',a:120000,c:'',s:'mb',n:'Shop chuột',mh:'2'},
  {id:7,d:'2027-01-06',t:'chi',a:80000,c:'an_sang',s:'bidv',n:'Phở'}],
  debts:[],budgets:{},goals:[],fixedItems:[],rules:{},opens:{bidv:2000000},opts:{}});
dat(so(),new Date(2027,1,1));
const tong5='(()=>{const b=balAt(%);return typeof b==="object"?Object.values(b).reduce((s,x)=>s+x,0):b;})()';

console.log('1 · Tháng nhận tiền (12/2026)');
eq(E('sumThu(monthTx('+D+'))'),10000,'Thực thu chỉ còn phần dôi ra 10.000 (500.000 − 120.000 − 370.000)');
eq(E('mhThang('+D+').v'),490000,'± Tiền mua hộ +490.000');
eq(E('bangTien('+D+').muaHo'),490000,'bangTien ghi muaHo 490.000');
eq(E('bangTien('+D+').cuoi'),E('bangTien('+D+').tien'),'(1)+(2)−(3)−(4)−(5) ± mua hộ = số dư cuối tháng');
eq(E('bangTien('+D+').cuoi'),2450000,'kiểm chéo: 2.000.000 + 500.000 − 50.000 = 2.450.000 cả 5 nguồn');
eq(E('bangTien('+D+').dauThang'),2000000,'Số dư đầu tháng không đổi vì mua hộ');
{const h=E('dongMuaHo('+D+')'); ok(h.includes('± Tiền mua hộ')&&h.includes('Không tính vào thu, chi')&&h.includes('Chuột')&&h.includes('Bàn phím'),'dòng ± Tiền mua hộ có chú thích và hai món');}

console.log('2 · Tháng trả (01/2027)');
eq(E('sumChi(monthTx('+J+'))'),80000,'(3) Thực chi không có 120.000 trả chuột, chỉ còn Phở 80.000');
eq(E('mhThang('+J+').v'),-120000,'± Tiền mua hộ −120.000');
eq(E('bangTien('+J+').cuoi'),E('bangTien('+J+').tien'),'tháng trả: bảng vẫn khớp số dư cuối tháng');
ok(!E('monthTx('+J+')').some(t=>t.id===6),'phủ định: khoản trả mua hộ không có trong giao dịch tính thu chi');
eq(E('dongMuaHo('+F+')'),'','phủ định: tháng không nhận không trả thì không có dòng ± Tiền mua hộ');
eq(E('needCat({keep:1,t:"chi",c:"",mh:"2"})'),false,'khoản trả mua hộ không bắt chọn nhóm');
eq(E('needCat({keep:1,t:"chi",c:""})'),true,'phủ định: khoản chi thường chưa nhóm vẫn bắt chọn');

console.log('3 · MB xổ theo mục đích');
{const h=E('mbMucDich('+D+',690000)'); ok(h.includes('Đang giữ theo mục đích')&&(h.match(/cần giữ để trả/g)||[]).length===2&&h.includes('2 món cần giữ'),'12/2026: hai món cần giữ');}
{const h=E('mbMucDich('+J+',570000)'); ok(h.includes('đã trả 05/01')&&h.includes('Bàn phím')&&h.includes('1 món cần giữ'),'01/2027: chuột ghi đã trả, bàn phím còn giữ');}
{const h=E('mbMucDich('+F+',570000)'); ok(!h.includes('Chuột')&&h.includes('Bàn phím'),'02/2027: món trả xong ở tháng trước không còn hiện');}

console.log('4 · Tag ngoài ô nhóm');
const tx=i=>E('DB.txns.find(t=>t.id==='+i+')');
ok(E('catBtn')('',"chi",'txn',6).includes('Mua hộ: Chuột'),'khoản chi MB đã gắn: tag Mua hộ: Chuột');
{const t=tx(6); delete t.mh; t.c='an_sang'; E('memoClear()');
 ok(E('catBtn')('an_sang','chi','txn',6).includes('>tiền mua hộ</button>'),'khoản chi MB khi còn món chưa trả: có tag "tiền mua hộ"');
 ok(!E('catBtn')('an_sang','chi','txn',7).includes('tiền mua hộ'),'phủ định: khoản chi BIDV không có tag mua hộ');}
ok(E('khoiMvTag')(tx(2)).includes('Mua hộ: Chuột')&&E('khoiMvTag')(tx(2)).includes('không tính vào thu, chi'),'khoản chuyển MB đã gắn: tag Mua hộ: Chuột');
ok(/tg tg-mh"[^>]*>mua hộ</.test(E('khoiMvTag')(tx(5))),'khoản chuyển MB chưa gắn: có tag "mua hộ"');
E("picker={mode:'txn',ref:'7',kind:'chi'}"); {const p=E('vPicker()'); ok(!p.includes('GÓP MỤC TIÊU')&&!p.includes('QUỸ PHÒNG PCN'),'bảng Chọn nhóm không còn khối Góp mục tiêu / Quỹ phòng');}

console.log(loi?'  ✗ '+loi+' điểm hỏng':'  ✓ hết');
process.exitCode=loi?1:0;
