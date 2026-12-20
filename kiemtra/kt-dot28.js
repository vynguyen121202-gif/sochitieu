/* Đợt 28 (Vy báo 20/12/2026): hẹn thu tự đặt và hẹn thu lúc lập ngân sách trùng ngày là MỘT lời hẹn. Tên và số đều GIẢ. */
const {E,dat}=require('./nap-app.js')({hom:'2026-12-20'});
let loi=0;
const eq=(a,b,t)=>{if(JSON.stringify(a)===JSON.stringify(b))console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+'\n      → được '+JSON.stringify(a)+', cần '+JSON.stringify(b));}};
const nap=(thu,dot)=>dat({v:16,batDau:'2026-12-01',txns:thu.map((a,i)=>({id:i+1,d:'2026-12-1'+(7+i),t:'thu',a,c:'thuno',s:'bidv',n:'Chị Lan trả',debt:'m1'})),
  debts:[{id:'m1',name:'Chị Lan',kind:'cho',mode:'canhan',principal:2000000,start:'2026-11-01',due:'2026-12-17'}],budgets:{},goals:[],fixedItems:[],rules:{},opens:{bidv:1000000},opts:{},
  lichThu:{'cho|Chị Lan':{goc:0,dot}}},new Date(2026,11,1));
const lich=()=>E("lichNg('cho|Chị Lan').dot.map(o=>[o.d,o.a,o.con])"), bao=()=>E("alerts().filter(a=>/qua ngày hẹn/.test(a.t)).length");
nap([300000,100000],[{d:'2026-12-17',a:300000},{d:'2026-12-17',a:300000,ns:1}]);
eq(lich(),[['2026-12-17',300000,0]],'hẹn 300.000 ghi hai nơi cùng ngày, thu 400.000 → đã thu đủ'); eq(bao(),0,'không còn báo qua ngày hẹn');
nap([100000],[{d:'2026-12-17',a:300000},{d:'2026-12-17',a:300000,ns:1}]);
eq([lich(),bao()],[[['2026-12-17',300000,200000]],1],'phủ định: thu thiếu thì vẫn báo, còn 200.000');
nap([],[{d:'2026-12-25',a:200000},{d:'2026-12-25',a:500000,ns:1}]);
eq(lich(),[['2026-12-25',500000,500000]],'hai nơi ghi khác số → lấy số lớn hơn');
nap([],[{d:'2026-12-25',a:200000},{d:'2026-12-28',a:500000,ns:1}]);
eq(lich().length,2,'phủ định: khác ngày là hai lời hẹn');
nap([],[{d:'2026-12-25',a:200000},{d:'2026-12-25',a:100000}]);
eq(lich().length,2,'phủ định: Vy tự đặt hai đợt cùng ngày thì giữ cả hai');
process.exit(loi?1:0);
