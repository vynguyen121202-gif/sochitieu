/* Đợt 45 (v=91): tiền mua hộ chuyển sang MB không phải Tiết kiệm. Tên và số đều GIẢ. */
const {E,dat}=require('./nap-app.js')({hom:'2026-12-29'});
let loi=0;
const eq=(a,b,t)=>{if(JSON.stringify(a)===JSON.stringify(b))console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+'\n      → được '+JSON.stringify(a)+', cần '+JSON.stringify(b));}};
const nap=(mv,o)=>dat(Object.assign({v:16,batDau:'2026-11-01',txns:[
  {id:1,d:'2026-12-05',t:'thu',a:3000000,c:'luong',s:'bidv',n:'Lương'},
  {id:2,d:'2026-12-25',t:'thu',a:500000,c:'tkhac',s:'bidv',n:'Người Nhờ chuyển tiền'}].concat(mv),
  debts:[],budgets:{},bm:{'2026-12':{an:500000,tk:200000}},goals:[],fixedItems:[],rules:{},opens:{bidv:1000000},opts:{}},o||{}),new Date(2026,11,1));
const mh=(id,a)=>({id,d:'2026-12-25',t:'mv',a,s:'bidv',s2:'mb',n:'Giữ tiền mua hộ',mh:{n:'Món '+id,tu:'2'}}), mv=(id,a,o)=>Object.assign({id,d:'2026-12-26',t:'mv',a,s:'bidv',s2:'mb',n:'Chuyển MB'},o||{});
const con=()=>E('dcTkCon("2026-12")'), sub=()=>E('JSON.stringify(tongKet(cursor))').includes('Chuyển sang MB');

console.log('1 · Còn phải chuyển Tiết kiệm');
nap([]); eq([E('tkMv(cursor)'),con()],[0,200000],'chưa chuyển gì: còn 200.000');
nap([mh(3,120000),mh(4,370000)]); eq([E('tkMv(cursor)'),con()],[0,200000],'chuyển 490.000 mua hộ: vẫn còn 200.000');
eq(sub(),false,'Tổng kết không ghi tiền mua hộ là Tiết kiệm');
nap([mh(3,120000),mv(5,150000)]); eq([E('tkMv(cursor)'),con()],[150000,50000],'chuyển thật 150.000: còn 50.000'); eq(sub(),true,'phủ định: khoản chuyển thật vẫn được ghi');
nap([mv(5,200000)]); eq(con(),0,'phủ định: chuyển thật đủ 200.000 thì hết');
nap([mv(5,300000),mv(6,100000,{s:'mb',s2:'bidv'})]); eq(E('tkMv(cursor)'),200000,'phủ định: rút ra từ MB vẫn trừ như cũ');

console.log('2 · Lời hẹn chuyển lúc chốt sổ tháng trước');
E('tkHen=()=>100000;henChia=()=>({mt:{},tk:100000})');
nap([mh(3,120000)]); eq(E('traHenCT(cursor).tk'),0,'tiền mua hộ không trả lời hẹn');
nap([mv(5,150000)]); eq(E('traHenCT(cursor).tk'),100000,'phủ định: khoản chuyển thường vẫn trả đủ 100.000');

console.log(loi?'  ✗ '+loi+' điểm hỏng':'  ✓ hết');
process.exitCode=loi?1:0;
