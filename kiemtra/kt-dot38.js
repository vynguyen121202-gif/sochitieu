/* Đợt 38 (v=84, phác thảo 45–52): thẻ Quỹ phòng PCN, tiền của Vy ở ZaloPay, xổ ZaloPay theo mục, "Tiền này là", ô nhóm một lựa chọn.
   Số và tên đều GIẢ — đúng ví dụ trong Cách tính: ZaloPay 2.158.500, tiền của Vy 500.000 + lãi 8.500 − 300.000 = 208.500 → quỹ 1.950.000 = NET. */
const nap=require('./nap-app.js'); let loi=0;
const ok=(dk,t,them)=>{if(dk)console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+(them?'\n      → '+them:''));}};
const eq=(a,b,t)=>ok(JSON.stringify(a)===JSON.stringify(b),t,'được '+JSON.stringify(a)+', cần '+JSON.stringify(b));
const chu=s=>s.replace(/<[^>]+>/g,' ').replace(/\u00a0/g,' ').replace(/\s+/g,' ');
const D='new Date(2026,11,1)', A=nap({hom:'2026-12-20'}), E=A.E;
const o=(id,v)=>E("document.getElementById('"+id+"').value='"+v+"'");
const so=()=>({v:16,batDau:'2026-12-01',txns:[
  {id:11,d:'2026-12-05',t:'mv',a:1950000,s:'bidv',s2:'zp',n:'Nạp quỹ'},
  {id:12,d:'2026-12-08',t:'mv',a:500000,s:'bidv',s2:'zp',n:'Nạp thêm'},
  {id:13,d:'2026-12-10',t:'thu',a:8500,c:'tkhac_lai',s:'zp',n:'Tiền lãi ZaloPay'},
  {id:14,d:'2026-12-12',t:'chi',a:300000,c:'an_sang',s:'zp',n:'Cà phê'},
  {id:15,d:'2026-12-03',t:'chi',a:40000,c:'an_sang',s:'bidv',n:'Bánh mì'}],
 debts:[{id:'q1',name:'Người A',nguoi:'Người A',kind:'no',mode:'quy',principal:1500000,start:''},
        {id:'q2',name:'Người B',nguoi:'Người B',kind:'no',mode:'quy',principal:450000,start:''}],
 budgets:{},goals:[],fixedItems:[],rules:{},opens:{bidv:5000000},opts:{}});
const dat=d=>A.dat(d,new Date(2026,11,1));
const tx=i=>E('DB.txns.find(t=>t.id==='+i+')'), nut=i=>{const x=tx(i);return E('catBtn')(x.c,x.t,'txn',x.id);};
const phan=()=>E('zpPhan('+D+')').map(p=>[p.ten,p.tong]);

console.log('1 · Chưa phân loại: tiền nạp thêm còn nằm trong quỹ → báo dư');
dat(so());
eq([E('balances().zp'),E('quyGiu()'),E('zpVy().tong'),E('zpQuyCo()'),E('zpLech()'),E('quyChua()')],[2158500,1950000,-291500,2158500,208500,-208500],
  'ZaloPay 2.158.500 · NET 1.950.000 · tiền của Vy âm thì quỹ = cả ZaloPay → dư 208.500');
{const h=E('khoiQuyBao(5000000)'); ok(h.includes('dư 208.500 · ghi ›')&&h.includes("qfMo('du')"),'thẻ quỹ: "dư 208.500 · ghi ›" mở hộp ghi');
 ok(!h.includes('Số dư thực tế')&&!h.includes('chưa chuyển'),'phủ định: dư thì không trừ vào số dư thực tế');
 ok(/Quỹ phòng PCN/.test(h)&&h.includes('1.950.000')&&h.includes('Quỹ NET')&&h.includes('2 người'),'thẻ: NET 1.950.000, tag Quỹ NET, 2 người');}
eq(phan(),[['Quỹ PCN',2450000],['Lãi',8500],['Chưa chọn mục',-300000]],'xổ ZaloPay: Quỹ PCN 2.450.000 · Lãi 8.500 · Chưa chọn mục −300.000');
ok(E('ngZp('+D+',2158500,true)').includes('Dư chưa rõ'),'xổ ZaloPay có dòng Dư chưa rõ');
ok(!/quỹ phòng PCN/.test(E('ngZp('+D+',2158500,true)')),'phủ định: dòng ZaloPay không còn chữ "quỹ phòng PCN"');

console.log('2 · Ghi 500.000 là tiền của Vy (bắt buộc ghi để làm gì)');
E("QF={loai:'du'}"); o('qf-a','500.000'); o('qf-md',''); o('qf-gd','12'); E('qfDu()');
eq(E('(DB.zpDu||[]).length'),0,'phủ định: chưa ghi để làm gì thì không lưu');
o('qf-a','900.000'); o('qf-md','Đi chợ'); E('qfDu()');
eq(E('(DB.zpDu||[]).length'),0,'phủ định: nhiều hơn phần dư thì không lưu');
o('qf-a','500.000'); E('qfDu()');
eq([E('zpVy().tong'),E('zpQuyCo()'),E('zpLech()'),E('quyChua()')],[208500,1950000,0,0],'500.000 + 8.500 − 300.000 = 208.500 → quỹ ở ZaloPay 1.950.000, khớp');
eq(E('DB.zpDu[0].d'),'2026-12-08','ngày theo lần chuyển vào');
ok(E('khoiQuyBao(5000000)').includes('✓ khớp'),'thẻ quỹ: ✓ khớp');
eq(phan(),[['Quỹ PCN',1950000],['Đi chợ',500000],['Lãi',8500],['Chưa chọn mục',-300000]],'Nạp thêm rời Quỹ PCN, sang mục Đi chợ');
{const h=chu(E('ngZp('+D+',2158500,true)')); ok(h.includes('Đã chuyển vào')&&!h.includes('Tiền của Vy'),'mục ghi "Đã chuyển vào", không ghi "Tiền của Vy"');}

console.log('3 · Tiền này là');
ok(/Tiền này là/.test(nut(14))&&/— chọn mục —/.test(nut(14))&&/Đi chợ/.test(nut(14))&&/Chi quỹ phòng/.test(nut(14)),'chi từ ZaloPay: ô "Tiền này là" có Đi chợ · Lãi · Chi quỹ phòng');
ok(!/Tiền này là/.test(nut(15)),'phủ định: chi từ BIDV không có ô này');
E("zpmDat('txn','14',DB.zpDu[0].id)");
eq(phan(),[['Quỹ PCN',1950000],['Đi chợ',200000],['Lãi',8500]],'chọn Đi chợ: mục còn 200.000, hết Chưa chọn mục');
eq(E('zpLech()'),0,'phủ định: phân mục không đổi tiền quỹ');

console.log('4 · Vy tiêu quá phần của mình → thành chưa chuyển');
E("DB.txns.push({id:16,d:'2026-12-15',t:'chi',a:300000,c:'an_sang',s:'zp',n:'Ăn trưa'});save()");
eq([E('zpVy().tong'),E('zpLech()'),E('quyChua()')],[-91500,-91500,91500],'208.500 − 300.000 = −91.500 → chưa chuyển 91.500');
{const h=E('khoiQuyBao(5000000)'); ok(h.includes('chưa chuyển 91.500')&&h.includes('số dư hiện tại 5.000.000 − 91.500'),'thẻ quỹ: chưa chuyển 91.500, có dòng Số dư thực tế');}

console.log('5 · Chi quỹ phòng từ "Tiền này là"');
{const chi0=E('bangTien('+D+').tongRa'), g0=E('quyGiu()');
 E("zpmDat('txn','16','quy')");
 eq([E('DB.txns.some(t=>t.id===16)'),E('quyGiu()'),g0-E('quyGiu()')],[false,1650000,300000],'khoản 300.000 thành phòng chi: tiền quỹ giữ 1.650.000');
 eq(E("DB.txns.filter(t=>t.n==='Ăn trưa').map(t=>[t.c,t.quy,t.debt,t.a])"),[['trano',1,'q1',300000]],'ghi trano, quy:1, khoản quỹ cũ nhất trước');
 eq(E('bangTien('+D+').tongRa'),chi0-300000,'ra khỏi (3) Thực chi của Vy');
 eq(E('zpLech()'),0,'Vy hết tiêu quá phần → khớp lại');}
eq(E("quyChiTach({d:'2026-12-16',t:'chi',a:9000000,s:'zp',n:'x'})"),null,'phủ định: nhiều hơn tiền quỹ → không chia');

console.log('6 · Đối chiếu ra tiền lãi');
E("QF={loai:'dc',go:'1.868.500'}"); E('qfDc(1)');
eq([E('balances().zp'),E("DB.txns.filter(t=>t.c==='tkhac_lai').length"),E('zpVy().tong')],[1868500,2,218500],'số thật 1.868.500 → ghi lãi 10.000: tiền của Vy 208.500 + 10.000 = 218.500');
eq(E('zpLech()'),0,'phủ định: tiền lãi không thành tiền quỹ');

console.log('7 · Ô nhóm chỉ còn một lựa chọn');
dat(so()); E("DB.txns.push({id:17,d:'2026-12-14',t:'thu',a:200000,c:'divay',s:'bidv',n:'Người C góp quỹ',quy:1,qn:'Người C'});quyThem(DB.txns.find(t=>t.id===17));save()");
ok(/tg tg-quy on/.test(nut(17))&&!/chọn nhóm|pill need/.test(nut(17)),'đã là tiền góp: chỉ tag tím (phác thảo 57)');
ok(!/quỹ/.test(nut(15))&&/pill/.test(nut(15)),'đã chọn nhóm: chỉ nút nhóm');
E("picker={mode:'txn',ref:17,kind:'thu'}"); {const p=E('vPicker()'); ok(!p.includes('QUỸ PHÒNG PCN')&&p.includes('Đang là:'),'bảng nhóm: không còn mục QUỸ PHÒNG PCN (đã là tag ngoài), vẫn ghi "Đang là"');}
E("picker={mode:'txn',ref:15,kind:'chi'}"); ok(!E('vPicker()').includes('QUỸ PHÒNG PCN'),'phủ định: bánh mì không có mục quỹ');

console.log(loi?'  ✗ '+loi+' điểm hỏng':'  ✓ hết');
process.exitCode=loi?1:0;
