/* Đợt 40 (v=86, phác thảo 55): nút Góp mục tiêu ở ô nhóm, gửi tiết kiệm cho mục tiêu không đếm hai lần, chia khoản chuyển vào ZaloPay. Tên và số đều GIẢ. */
const nap=require('./nap-app.js'); let loi=0;
const ok=(dk,t,them)=>{if(dk)console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+(them?'\n      → '+them:''));}};
const eq=(a,b,t)=>ok(JSON.stringify(a)===JSON.stringify(b),t,'được '+JSON.stringify(a)+', cần '+JSON.stringify(b));
const A=nap({hom:'2026-12-27'}), E=A.E, D='new Date(2026,11,1)';
const o=(id,v)=>E("document.getElementById('"+id+"').value='"+v+"'");
const so=()=>({v:16,batDau:'2026-12-01',txns:[
  {id:1,d:'2026-12-05',t:'thu',a:9000000,c:'luong',s:'bidv',n:'Lương'},
  {id:2,d:'2026-12-10',t:'chi',a:1000000,c:'tk_gui',s:'bidv',n:'Gửi tiết kiệm ngân hàng'},
  {id:3,d:'2026-12-11',t:'mv',a:1500000,s:'bidv',s2:'mb',n:'Chuyển sang MB'},
  {id:4,d:'2026-12-21',tm:'10:18',t:'mv',a:1900000,s:'bidv',s2:'zp',n:'Nạp ví ZaloPay'},
  {id:5,d:'2026-12-21',t:'chi',a:300000,c:'gd',s:'zp',n:'Vy góp quỹ phòng',vq:1,mt:'gq'},
  {id:6,d:'2026-12-21',t:'thu',a:300000,c:'divay',s:'zp',n:'Quỹ phòng nhận phần Vy góp',vq:1,quy:1,qn:'Vy'},
  {id:7,d:'2026-12-22',t:'mv',a:500000,s:'bidv',s2:'zp',n:'Nạp thêm'},
  {id:8,d:'2026-12-23',t:'chi',a:50000,c:'an_sang',s:'bidv',n:'Bánh mì'}],
 debts:[{id:'q1',name:'Người A',nguoi:'Người A',kind:'no',mode:'quy',principal:1600000,start:''},
        {id:'q2',name:'Vy',nguoi:'Vy',kind:'no',mode:'quy',principal:300000,start:'2026-12-21',gd:'6'}],
 budgets:{},goals:[{id:'g1',name:'Học tiếng',target:6000000,due:'2027-06',c:'ht'},{id:'gq',name:'Góp quỹ phòng',target:300000,due:'2026-12',c:'gd'}],
 fixedItems:[],rules:{},opens:{bidv:5000000},opts:{}});
const dat=d=>A.dat(d,new Date(2026,11,1));
const tx=i=>E('DB.txns.find(t=>String(t.id)==="'+i+'")');
const nut=(m,i)=>{const t=m==='pending'?E('pending['+i+']'):tx(i); return E('catBtn')(t.c,t.t,m,m==='pending'?i:t.id);};

console.log('1 · Nút Góp mục tiêu ở ô nhóm');
dat(so()); E("pending=[{id:'p1',d:'2026-12-27',t:'chi',a:300000,c:'',s:'bidv',n:'Học phí'}]");
ok(/chọn nhóm ▾/.test(nut('pending',0))&&/tg tg-mt"[^>]*>góp mục tiêu</.test(nut('pending',0)),'chưa chọn nhóm: có "chọn nhóm" và tag "góp mục tiêu" (phác thảo 57)');
E("picker={mode:'pending',ref:'0',kind:'chi'}"); {const p=E('vPicker()'); ok(!p.includes('GÓP MỤC TIÊU')&&!p.includes('Học tiếng'),'bảng chọn nhóm không còn mục GÓP MỤC TIÊU (đã là tag ngoài)');}
E("QF={loai:'mtg',mode:'pending',ref:'0'}"); {const q=E('qfNoi()'); ok(q.includes('Học tiếng')&&q.includes('Quỹ dự phòng'),'bấm tag: hộp thoại có đủ mục tiêu');}
E("pkMT('g1')"); eq([E('pending[0].mt'),E('pending[0].c')],['g1','ht_khoa'],'chọn Học tiếng: gắn mục tiêu, nhóm tự là Khóa học');
ok(/Góp: Học tiếng/.test(nut('pending',0))&&!/chọn nhóm|pill need/.test(nut('pending',0)),'đã chọn mục tiêu: chỉ còn nút mục tiêu');
E("picker={mode:'pending',ref:'0',kind:'chi'}"); E("pickCode('an_sang')"); eq([E('pending[0].mt'),E('pending[0].c')],[undefined,'an_sang'],'chọn nhóm thường: thôi là góp mục tiêu');
ok(/tg tg-mt"[^>]*>góp mục tiêu</.test(nut('txn',8))&&!/góp mục tiêu/.test(nut('txn',1)),'tag góp mục tiêu vẫn có ở khoản đã có nhóm; phủ định: khoản thu (lương) không có');

console.log('2 · Gửi tiết kiệm cho Quỹ dự phòng: không đếm hai lần');
{const r0=E('bangTien('+D+')'), tk0=E("spentOf('tk',"+D+")"), g0=E("gopTx('__ef',"+D+")");
 E("picker={mode:'txn',ref:'2',kind:'chi'}"); E("pkMT('__ef')");
 const r1=E('bangTien('+D+')');
 eq([tx(2).mt,tx(2).c],['__ef','tk_gui'],'gắn Quỹ dự phòng, nhóm vẫn Gửi tiết kiệm');
 eq([tk0-E("spentOf('tk',"+D+")"),E("gopTx('__ef',"+D+")")-g0],[1000000,1000000],'Tiết kiệm bớt 1.000.000, Quỹ dự phòng thêm 1.000.000');
 eq(r1.tongRa,r0.tongRa,'phủ định: (3) Thực chi không đổi');
 eq([(r1.ra.find(x=>x.n==='Góp mục tiêu')||{}).a,(r1.ra.find(x=>x.n==='Chuyển vào tiết kiệm')||{a:0}).a],[1300000,0],'(3): dòng Góp mục tiêu 1.300.000 (gửi tiết kiệm 1.000.000 + Vy góp quỹ 300.000), không còn Chuyển vào tiết kiệm');}

console.log('3 · Chuyển MB: nút mục tiêu thay ô chọn');
E("rowOpen='3'"); {const h=E('vList()'); ok(/tg tg-mt"[^>]*>góp mục tiêu</.test(h)&&!h.includes('cho mục tiêu…'),'mở khoản chuyển MB: có tag "góp mục tiêu", không còn ô chọn cũ');}
E("QF={loai:'mtc',mode:'txn',ref:'3'}"); ok(E('qfNoi()').includes('Không phải góp mục tiêu'),'hộp chọn có "Không phải góp mục tiêu"');
E("QF.v='g1'"); E('mtcLuu()'); eq([tx(3).mt,E('QF')],['g1',null],'lưu: góp cho Học tiếng, đóng hộp');
E("QF={loai:'mtc',mode:'txn',ref:'3',v:''}"); E('mtcLuu()'); eq(tx(3).mt,undefined,'chọn Không phải góp: bỏ mục tiêu');

console.log('4 · Chia khoản chuyển vào ZaloPay (dùng cặp Vy góp có sẵn)');
dat(so()); {const b0=E('balances()'), g0=E('quyGiu()'), n0=E('DB.txns.length');
 E("zpcMo('4')"); eq(E('ZPC'),[{l:'quy',a:1600000},{l:'vy',a:300000}],'mở hộp: tự gợi ý Tiền quỹ 1.600.000 + Vy góp 300.000 theo cặp có sẵn');
 E("ZPC=[{l:'quy',a:1500000},{l:'vy',a:300000}]"); E('zpcLuu()'); eq(E('DB.txns.find(t=>t.id===4).zpc'),undefined,'phủ định: tổng 1.800.000 ≠ 1.900.000 thì không lưu');
 E("ZPC=[{l:'quy',a:1600000},{l:'vy',a:300000}]"); E('zpcLuu()');
 eq(tx(4).zpc,[{l:'quy',a:1600000},{l:'vy',a:300000}],'lưu 2 phần');
 eq([tx(5).vgd,tx(6).vgd,E('DB.txns.length')],['4','4',n0],'gắn cặp Vy góp có sẵn, không tạo thêm giao dịch');
 eq([E('balances()'),E('quyGiu()')],[b0,g0],'phủ định: số dư và tiền quỹ không đổi');
 const h=E('ngZp('+D+',2700000,true)'); ok(h.includes('Vy góp quỹ phòng')&&h.includes('2 phần'),'xổ ZaloPay: lần chuyển xổ ra 2 phần');
 ok(E('vList()').includes('gồm Tiền quỹ 1.600.000 · Vy góp quỹ phòng 300.000'),'dòng giao dịch ghi "gồm …"');}

console.log('5 · Phần Tiền của Vy, tạo cặp Vy góp mới, bỏ chia');
{E("zpcMo('7')"); E("ZPC=[{l:'cua',a:500000,md:''}]"); E('zpcLuu()'); eq(E('(DB.zpDu||[]).length'),0,'phủ định: chưa ghi để làm gì thì không lưu');
 E("ZPC=[{l:'cua',a:500000,md:'Mua vé xe'}]"); E('zpcLuu()');
 eq(E('DB.zpDu.map(z=>[z.a,z.md,z.gd])'),[[500000,'Mua vé xe','7']],'ghi 500.000 là tiền của Vy · Mua vé xe, gắn lần chuyển');
 eq(E('zpVy().tong'),500000,'tiền của Vy ở ZaloPay 500.000');
 const n0=E('DB.txns.length'), g0=E('quyGiu()');
 E("zpcMo('7')"); E("ZPC=[{l:'cua',a:300000,md:'Mua vé xe'},{l:'vy',a:200000}]"); E('zpcLuu()');
 eq([E('DB.txns.length')-n0,E('quyGiu()')-g0,E('DB.zpDu[0].a')],[2,200000,300000],'Vy góp 200.000 chưa có cặp: tạo cặp mới, tiền quỹ +200.000');
 E("zpcMo('7')"); E('zpcBo()'); eq([E('DB.txns.length'),E('quyGiu()'),E('(DB.zpDu||[]).length'),tx(7).zpc],[n0,g0,0,undefined],'bỏ chia: gỡ cặp đã tạo, gỡ tiền của Vy');}

console.log(loi?'  ✗ '+loi+' điểm hỏng':'  ✓ hết');
process.exitCode=loi?1:0;
