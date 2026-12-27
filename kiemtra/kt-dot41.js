/* Đợt 41 (v=87): khoản nạp ZaloPay đã chia phần hiện + xanh như các khoản khác; khoản cố định trả từ 85% trở lên
   ghi đúng số đã chuyển ở bảng Chi phí cố định, không còn "Chưa trả" phần lẻ. Tên và số đều GIẢ. */
const nap=require('./nap-app.js'); let loi=0;
const ok=(dk,t,them)=>{if(dk)console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+(them?'\n      → '+them:''));}};
const A=nap({hom:'2026-12-27'}), E=A.E;
const so=()=>({v:16,batDau:'2026-12-01',txns:[
  {id:1,d:'2026-12-05',t:'thu',a:9000000,c:'luong',s:'bidv',n:'Lương'},
  {id:4,d:'2026-12-21',tm:'10:18',t:'mv',a:1900000,s:'bidv',s2:'zp',n:'Nạp ví ZaloPay',zpc:[{l:'vy',a:300000},{l:'quy',a:1600000}]},
  {id:9,d:'2026-12-22',t:'mv',a:500000,s:'bidv',s2:'zp',n:'Nạp thêm'},
  {id:10,d:'2026-12-24',t:'chi',a:298800,c:'hd_ai',s:'bidv',n:'Gói A.I',p:'111'},
  {id:11,d:'2026-12-10',t:'chi',a:500000,c:'an',s:'bidv',n:'Tiền ăn',p:'222'}],
 debts:[],budgets:{},goals:[],
 fixedItems:[{id:'fa',name:'Gói A.I',a:300000,code:'hd_ai',day:24,mp:'111',ma:1},{id:'fb',name:'Tiền ăn',a:1000000,code:'an',day:10,mp:'222'}],
 rules:{},opens:{bidv:5000000},opts:{}});
A.dat(so(),new Date(2026,11,1));
const txt=h=>h.replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');

console.log('1 · Khoản nạp ZaloPay đã chia phần: + xanh');
{const z=E('ngZp(cursor,0,1)');
 ok(z.includes('<span class="zpx-duong">+1.900.000</span>'),'dòng 21/12 Nạp ví ZaloPay: +1.900.000 xanh');
 ok(z.includes('<span class="zpx-duong">+1.600.000</span>')&&z.includes('<span class="zpx-duong">+300.000</span>'),'các phần chia cũng + xanh');
 ok(!/<b>1\.900\.000<\/b>/.test(z),'phủ định: không còn số trơn không dấu');
 ok(/zpx-duong">\+500\.000/.test(z),'khoản nạp chưa chia vẫn + xanh như cũ');}

console.log('2 · Khoản cố định trả 298.800 / 300.000: ghi đúng số đã chuyển');
{const h=txt(E('vBudRun()'));
 ok(/Đã trả 2 \/ 2 khoản 798\.800/.test(h),'Đã trả = 298.800 + 500.000 = 798.800','được: '+h.slice(0,300));
 ok(/Gói A\.I 298\.800/.test(h)&&!/trong 300\.000/.test(h),'Gói A.I ghi 298.800, không "trong 300.000"');
 ok(/Chưa trả 1 khoản 500\.000 Tiền ăn đã trả 500\.000 \/ 1\.000\.000 500\.000/.test(h),'Tiền ăn trả 50% vẫn còn chưa trả 500.000');
 ok(!/Gói A\.I đã trả|1\.200/.test(h),'phủ định: không còn chưa trả 1.200 cho Gói A.I');}

console.log(loi?'  ✗ '+loi+' điểm hỏng':'  ✓ hết');
process.exitCode=loi?1:0;
