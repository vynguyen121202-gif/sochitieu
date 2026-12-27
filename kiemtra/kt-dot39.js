/* Đợt 39 (v=85, phác thảo 54): tab Mục tiêu — thêm / sửa / xóa / sửa số tiền mở hộp thoại, không còn khối sửa xổ dưới. Tên và số đều GIẢ. */
const nap=require('./nap-app.js'); let loi=0;
const ok=(dk,t,them)=>{if(dk)console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+(them?'\n      → '+them:''));}};
const eq=(a,b,t)=>ok(JSON.stringify(a)===JSON.stringify(b),t,'được '+JSON.stringify(a)+', cần '+JSON.stringify(b));
const A=nap({hom:'2026-12-20'}), E=A.E;
const o=(id,v)=>E("document.getElementById('"+id+"').value='"+v+"'");
const ht=id=>E("document.getElementById('"+id+"')");
A.dat({v:16,batDau:'2026-12-01',txns:[{id:1,d:'2026-12-05',t:'thu',a:9000000,c:'luong',s:'bidv',n:'Lương'}],
  debts:[],budgets:{},goals:[{id:'g1',name:'Mua máy ảnh',target:6000000,due:'2027-06',c:''}],fixedItems:[],rules:{},opens:{bidv:1000000},opts:{}},new Date(2026,11,1));

console.log('1 · Tab Mục tiêu không còn khối sửa xổ dưới');
{const h=E('vGoal()');
 ok(h.includes("QF={loai:'mtt'};qfVe()")&&!h.includes('data-xo="gadd"'),'"+ Thêm mục tiêu / khoản chi" mở hộp, không còn khối xổ');
 ok(h.includes("QF={loai:'mts',id:'g1'};qfVe()")&&!h.includes('data-xo="mts'),'"Sửa mục tiêu" mở hộp, không còn khối xổ');
 ok(!h.includes('id="ms-n-')&&!h.includes('id="gn"'),'phủ định: ô nhập không nằm sẵn trong trang');}

console.log('2 · Sửa mục tiêu');
E("QF={loai:'mts',id:'g1'}");
{const h=E('qfNoi()'); ok(h.includes('Sửa mục tiêu')&&h.includes('id="ms-n-h"')&&h.includes('Xóa mục tiêu'),'hộp có ô tên và nút Xóa mục tiêu');}
o('ms-n-h',''); o('ms-t-h','6.000.000'); E("suaMT('g1','h')");
eq([E('QF&&QF.loai'),ht('ms-loi-h').hidden],['mts',false],'thiếu tên: báo lỗi trong hộp, hộp vẫn mở');
o('ms-n-h','Máy ảnh mới'); o('ms-t-h','7.000.000'); o('ms-h-h','2027-08'); o('ms-c-h',''); E("suaMT('g1','h')");
eq([E('QF'),E('DB.goals[0].name'),E('DB.goals[0].target'),E('DB.goals[0].due')],[null,'Máy ảnh mới',7000000,'2027-08'],'lưu xong: đóng hộp, đổi tên 7.000.000 hạn 08/2027');

console.log('3 · Thêm');
E("QF={loai:'mtt'}"); o('gn','Du lịch'); o('ga',''); o('gd','2027-03'); o('gc',''); E('addGoal()');
eq([E('QF.loai'),ht('g-loi').hidden,E('DB.goals.length')],['mtt',false,1],'thiếu số tiền: báo trong hộp, không thêm');
o('ga','3tr'); E('addGoal()');
eq([E('QF'),E('DB.goals.length'),E('DB.goals[1].target')],[null,2,3000000],'thêm xong: đóng hộp, có mục tiêu 3.000.000');

console.log('4 · Xóa: hỏi lại bằng hộp');
E("xoaMT('g1')"); eq([E('QF.loai'),E('DB.goals.length')],['mtx',2],'bấm Xóa: mở hộp hỏi, chưa xóa');
ok(E('qfNoi()').includes('Giao dịch đã góp vẫn còn trong sổ'),'hộp nói rõ giao dịch vẫn còn');
E('qfDong()'); eq(E('DB.goals.length'),2,'phủ định: Hủy thì không xóa');
E("xoaMT('g1')"); E("mtXoaOK('g1')"); eq([E('QF'),E('DB.goals.map(g=>g.id)')],[null,[E('DB.goals[0].id')]],'bấm Xóa trong hộp: xóa, đóng hộp');
ok(!E('DB.goals').some(g=>g.id==='g1'),'mục tiêu g1 đã mất');

console.log('5 · Quỹ dự phòng');
E('editEf()'); eq(E('QF.loai'),'ef','mở hộp, không dùng prompt');
o('ef-a','abc'); E('efLuu()'); eq([E('QF.loai'),ht('ef-loi').hidden],['ef',false],'số sai: báo trong hộp');
o('ef-a','30.000.000'); E('efLuu()'); eq([E('QF'),E('DB.efTarget')],[null,30000000],'lưu 30.000.000');
E('editEf()'); o('ef-a',''); E('efLuu()'); eq(E('DB.efTarget'),0,'để trống: về tự tính');

console.log(loi?'  ✗ '+loi+' điểm hỏng':'  ✓ hết');
process.exitCode=loi?1:0;
