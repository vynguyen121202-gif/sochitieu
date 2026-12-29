/* Đợt 27 (phác thảo 40, v=67): khoản đã nhập / đang nhập là tiền quỹ phòng. Tên và số đều GIẢ. */
const {E,dat}=require('./nap-app.js')({hom:'2026-12-20'});
let loi=0;
const ok=(dk,t,them)=>{if(dk)console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+(them?'\n      → '+them:''));}};
const eq=(a,b,t)=>ok(JSON.stringify(a)===JSON.stringify(b),t,'được '+JSON.stringify(a)+', cần '+JSON.stringify(b));
const D='new Date(2026,11,1)';
const nap=()=>dat({v:16,batDau:'2026-12-01',txns:[
  {id:1,d:'2026-12-18',t:'thu',a:400000,c:'tkhac',s:'bidv',n:'Trần Văn Bình chuyển tiền',p:'111'},
  {id:2,d:'2026-12-17',t:'chi',a:200000,c:'trano',s:'bidv',n:'Chuyển lại tiền quỹ',debt:'n1'},
  {id:3,d:'2026-12-18',t:'chi',a:20000,c:'an_sang',s:'bidv',n:'Bánh mì'},
  {id:4,d:'2026-12-05',t:'thu',a:7000000,c:'luong',s:'bidv',n:'Lương'}],
 debts:[{id:'n1',name:'Người Khác',kind:'no',mode:'canhan',principal:500000,start:'2026-09-02'},
  {id:'q1',name:'Nhận tiền từ Pham Van Cuong',kind:'no',mode:'quy',principal:1000000,start:''},{id:'q2',name:'Đỗ Thị Hoa',kind:'no',mode:'quy',principal:200000,start:''}],
 budgets:{},goals:[],fixedItems:[],rules:{'p:111':'tkhac'},opens:{bidv:1000000},opts:{}},new Date(2026,11,1));
const t=i=>E('DB.txns.find(t=>t.id==='+i+')'), bang=()=>E('bangTien('+D+')'), giu=()=>E('quyGiu()'), nut=i=>{const x=t(i);return E('catBtn')(x.c,x.t,'txn',x.id);};
console.log('1 · Nút ở tab Giao dịch');
nap();
ok(/chọn nhóm ▾/.test(nut(1))&&/tg tg-quy"[^>]*>tiền góp quỹ phòng</.test(nut(1)),'Thu khác: ô chọn nhóm + tag tím tiền góp quỹ phòng (phác thảo 57)');
ok(!/Thu khác/.test(nut(1)),'phủ định: nút không ghi sẵn "Thu khác"');
ok(/pill need/.test(nut(1)),'nút chọn nhóm giữ màu vàng');
ok(!/quỹ/.test(nut(3)),'phủ định: bánh mì không có nút quỹ');
ok(!/quỹ/.test(nut(4)),'phủ định: lương không có nút quỹ');
ok(/tg tg-quy"[^>]*>trả lại tiền quỹ</.test(nut(2))&&/Trả nợ|trả nợ/i.test(nut(2)),'đã chọn nhóm trả nợ: vẫn có tag trả lại tiền quỹ ngoài ô nhóm (bảng Chọn nhóm không còn khối quỹ, phác thảo 57)');
E("QCH['2']=1"); ok(/Pham Van Cuong <small>/.test(nut(2))&&!/Nhận tiền từ Pham Van Cuong <small>/.test(nut(2)),'chọn Trả lại tiền quỹ ở bảng nhóm: tên người bỏ chữ "Nhận tiền từ"');
eq(E('khoiHoan')(t(1)),'','phủ định: Thu khác không còn hỏi "Hoàn cho khoản chi nào?"');
ok(E('khoiHoan')(Object.assign({},t(1),{c:'tkhac_hoan'})).includes('Hoàn cho khoản chi nào?'),'đúng nhóm Hoàn tiền thì vẫn hỏi');
console.log('2 · Tiền thu hộ');
const b0=bang(), sd0=E('balances()').bidv;
eq(giu(),1200000,'trước: giữ 1.200.000');
E("quyGhi('1')"); const b1=bang();
eq([giu(),t(1).qn,t(1).c],[1600000,'Trần Văn Bình','divay'],'giữ 1.600.000, góp bởi Trần Văn Bình');
eq([b0.tongVao-b1.tongVao,b1.vao.some(v=>v.n==='Thu khác')],[400000,false],'Thực thu bớt đúng 400.000, hết dòng Thu khác');
eq([E('balances()').bidv,b1.cuoi],[sd0,b0.cuoi],'phủ định: BIDV và số dư cuối không đổi');
eq(E("DB.rules['p:111']"),undefined,'quy tắc học nhầm được bỏ');
eq(E('debtTotals()').no,300000,'phủ định: không lẫn vào tab Nợ');
console.log('3 · Trả lại tiền quỹ');
eq(E("quyGhi('2');quyGiu()"),1600000,'chưa chọn người thì không ghi gì');
E("quyChonNg('2','Nhận tiền từ Pham Van Cuong');quyGhi('2')");
eq([giu(),E("quyNguoi().map(p=>p.left)")],[1400000,[800000,400000,200000]],'giữ 1.400.000, riêng người nhận còn 800.000');
eq(E("debtInfo(DB.debts[0]).left"),500000,'nợ cũ của người khác không còn bị trừ nhầm');
eq(bang().tongRa,b0.tongRa,'phủ định: Thực chi không đổi');
const kq=E('khoiQuy()'); ok(/Đã trả lại/.test(kq)&&!/Đã chi từ quỹ/.test(kq),'khối quỹ: dòng Đã trả lại, không lẫn với Đã chi từ quỹ');
ok(/tg tg-quy on/.test(nut(2))&&!/chọn nhóm|pill need/.test(nut(2)),'đã là tiền quỹ: chỉ còn tag tím, không có nút chọn nhóm');
ok(/không còn là tiền quỹ/.test((E("picker={mode:'txn',ref:2,kind:'chi'}"),E('vPicker()'))),'bảng nhóm ghi cách đổi lại');
console.log('4 · Đổi lại, xóa');
E("quyThoi('2')"); eq([t(2).debt,t(2).c,giu()],['n1','trano',1600000],'đổi lại: về đúng nhóm và khoản nợ cũ');
E("setDate('1','17/12/26')"); eq(E("DB.debts.find(d=>d.gd==='1').start"),'2026-12-17','sửa ngày giao dịch thì ngày góp đổi theo');
E("del('1')"); eq([giu(),E("DB.debts.some(d=>d.gd)")],[1200000,false],'xóa giao dịch góp thì khoản quỹ mất theo');
nap(); E("quyGhi('1');quyThoi('1')"); eq([t(1).c,giu(),E('DB.debts.length')],['tkhac',1200000,3],'đổi lại khoản thu: như chưa từng bấm');
console.log('5 · Lúc nhập');
nap(); E("document.getElementById('paste').value='2026-12-20 09:10 | bidv | thu | 200000 | Lê Thị Mai nộp tiền | tkhac | | 222\\n2026-12-20 08:02 | bidv | chi | 35000 | Cà phê sữa | an_cafe | | 333\\n2026-12-20 08:30 | bidv | thu | 100000 | Đỗ Thị Hoa chuyển tiền | tkhac | | 444'; doPaste()");
const ix=n=>E('pending.findIndex(t=>/'+n+'/.test(t.n))'), m=ix('Mai'), h=ix('Hoa');
eq([E('pending['+m+'].c'),E('needCat(pending['+m+'])')],['',true],'A.I ghi Thu khác chung chung → để trống, bắt chọn');
ok(/chọn nhóm ▾/.test(E('vImport()'))&&/tiền góp quỹ phòng</.test(E('vImport()')),'màn Kiểm tra có ô chọn nhóm + tag quỹ');
E("quyGhi('p"+m+"')"); ok(E('quyKhung(pending['+h+"],'p"+h+"')")&&E("quyChon['p"+h+"']")==='Đỗ Thị Hoa','người đã góp được chọn sẵn'); E("quyGhi('p"+h+"')");
eq(E('pending.some(needCat)'),false,'chọn xong thì lưu được'); ok(!/Dự kiến trả ngày/.test(E('vImport()')),'phủ định: không hỏi ngày trả');
const n0=E('DB.debts.length'); E('commit()');
eq([giu(),E('DB.debts.length')-n0,E("DB.debts.slice(-2).every(d=>d.mode==='quy')")],[1500000,2,true],'lưu: giữ 1.500.000, hai khoản quỹ, không sinh nợ cá nhân');
eq(E("thuNS?bangTien("+D+").vao.some(v=>v.n==='Thu khác'&&v.a>400000):0"),false,'phủ định: hai khoản mới không vào Thu khác');
process.exit(loi?1:0);
