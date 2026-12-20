/* Đợt 31 (v=69): phát sinh sau khi chốt ngân sách vào Tiết kiệm; tiền quỹ phòng luôn giữ đủ, không trừ hai lần. Tên và số đều GIẢ. */
const {E,dat}=require('./nap-app.js')({hom:'2026-12-20'});
let loi=0;
const ok=(dk,t,them)=>{if(dk)console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+(them?'\n      → '+them:''));}};
const eq=(a,b,t)=>ok(JSON.stringify(a)===JSON.stringify(b),t,'được '+JSON.stringify(a)+', cần '+JSON.stringify(b));
const D='new Date(2026,11,1)', L=Date.parse('2026-12-10T20:00:00'), tr=i=>L-1000+i, sau=i=>L+1000+i;
const luong=(id,d,a)=>({id,d,t:'thu',a,c:'luong',s:'bidv',n:'Lương'}), thu=(id,d,a)=>({id,d,t:'thu',a,c:'thuno',s:'bidv',n:'Lan trả',debt:'m1'});
const nap=(ds,o,c)=>dat(Object.assign({v:16,batDau:'2026-12-01',txns:[luong(tr(1),'2026-12-07',5000000),thu(tr(2),'2026-12-08',100000)].concat(ds),
  debts:[{id:'m1',name:'Lan',kind:'cho',mode:'canhan',principal:3000000,start:'2026-11-01'}],budgets:{},bm:{'2026-12':{tk:200000,an:8200000}},goals:[],fixedItems:[],rules:{},opens:{bidv:1000000},opts:{},
  nsChot:{'2026-12':Object.assign({luc:L,lh:8200000,gop:{mt:{},tong:0},dc:[],tk:200000,uoc:{2:3000000},ht:[{kh:'cho|Lan',ten:'Lan',a:300000,d:'2026-12-17'}]},c)}},o),new Date(2026,11,1));
/* v=70: phần phát sinh dương chờ phân bổ, chưa vào bud('tk') → cộng lại để kiểm tổng */
const tk=()=>E('bud("tk",'+D+')+psCho('+D+')'), khung=()=>E('khungNS('+D+',nsDocNhap('+D+'),"doc")').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
console.log('1 · Thu nợ và lương sau khi chốt');
nap([],{},{ht:[{kh:'cho|Lan',ten:'Lan',a:300000,d:'2026-12-28'}]}); eq(tk(),200000,'hẹn thu chưa tới ngày: Tiết kiệm giữ nguyên'); ok(!/Phát sinh/.test(khung()),'phủ định: không có gì đổi thì không hiện dòng Phát sinh');
nap([thu(sau(1),'2026-12-17',300000)]); eq(tk(),200000,'thu đúng số hẹn: không cộng lần nữa');
nap([thu(sau(1),'2026-12-17',400000)]); eq(tk(),300000,'thu 400.000 / hẹn 300.000: +100.000');
let k=khung(); ok(/Thu nợ ròng thu nợ đã về − cho mượn trong tháng 100\.000/.test(k),'khung giữ thu nợ ròng lúc chốt 100.000',k); ok(/Tiết kiệm tháng 12 chốt 10\/12 200\.000/.test(k)&&/Phát sinh sau khi chốt 1 khoản · chưa phân bổ 100\.000/.test(k)&&/Phân bổ 100\.000/.test(k),'khung: lúc chốt 200.000, phát sinh 100.000 chờ phân bổ',k);
ok(!/tính lại thì/.test(k),'phủ định: không báo lệch khi chỉ có phát sinh',k);
nap([]); eq(tk(),-100000,'đã qua ngày hẹn mà chưa thu: −300.000, không đưa về 0');
nap([thu(sau(1),'2026-12-17',300000),{id:sau(2),d:'2026-12-18',t:'chi',a:50000,c:'muon',s:'bidv',n:'Cho Lan mượn'}]); eq(tk(),150000,'cho mượn thêm 50.000: −50.000');
nap([thu(sau(1),'2026-12-17',300000),luong(sau(3),'2026-12-19',3200000)]); eq(tk(),400000,'lương kỳ 2 về 3.200.000 / ước 3.000.000: +200.000');
nap([thu(sau(1),'2026-12-17',300000),luong(sau(3),'2026-12-19',2900000)]); eq(tk(),100000,'lương kỳ 2 hụt 100.000: trừ 100.000');
eq(E('budgetPlan('+D+').thua'),0,'kiểm chéo: thu thật − hạn mức − Tiết kiệm = 0');
E('memoClear()'); eq(E('budGoc("tk",new Date(2027,0,1))'),200000,'phủ định: phát sinh tháng 12 không lây sang tháng 1');
nap([thu(sau(1),'2026-12-17',400000)],{},{luc:1}); eq(tk(),200000,'phủ định: bản chốt không rõ giờ thì không đoán');
nap([thu(sau(1),'2026-12-17',400000)],{},{thu:{ky:[{i:1,xong:true,a:5000000},{i:2,xong:false,a:3000000}],ngoai:0,tno:100000}}); eq(tk(),300000,'bản chốt mới có lưu số thu: cùng kết quả');
console.log('2 · Chung với khoản chi biết trước');
nap([thu(sau(1),'2026-12-17',400000),{id:sau(5),d:'2026-12-19',t:'chi',a:600000,c:'gd_cuoi',s:'bidv',n:'Mừng cưới'}],{},{dc:[{id:'d1',ten:'Đám cưới Mai',ma:'gd_cuoi',a:1000000}]});
E("dcXong('2026-12','d1')"); eq([tk(),E("budGoc('tk',"+D+")")],[700000,600000],'dư 400.000 + phát sinh 100.000, không đếm hai lần'); E("dcMoLai('2026-12','d1')"); eq(tk(),300000,'mở lại: về như trước');
E("dcXong('2026-12','d1')"); k=khung(); ok(/Đám cưới Mai Thực chi 600\.000 \/ 1\.000\.000 \+400\.000/.test(k)&&/Phân bổ 500\.000/.test(k),'khung ghi phần dư ở Phát sinh',k);
ok(/Phát sinh chưa phân bổ, chưa tính vào số này<\/span><span>500\.000/.test(E('vGoal()')),'tab Mục tiêu ghi rõ nguồn');
E('lapLaiNS()'); eq(E('NS.ht'),[],'lập lại: hẹn đã qua ngày không cộng thêm lần nữa'); E('NS=null');
console.log('3 · Tiền quỹ phòng');
const quy=(them,g)=>nap([thu(sau(1),'2026-12-17',300000)].concat(them||[]),{debts:[{id:'m1',name:'Lan',kind:'cho',mode:'canhan',principal:3000000,start:'2026-11-01'},{id:'q1',name:'Cường',kind:'no',mode:'quy',principal:900000,start:''}],
  goals:g===0?[]:[{id:'g9',name:g||'Chuyển tiền Quỹ',target:600000,due:'2026-12',c:''}]},{gop:{mt:g===0?{}:{g9:600000},tong:g===0?0:600000}});
const tien=()=>E('thanhKhoan('+D+').conTien'), ck={id:sau(7),d:'2026-12-19',t:'mv',a:500000,s:'bidv',s2:'zp',n:'Chuyển quỹ'};
quy([],0); const t0=tien(); nap([thu(sau(1),'2026-12-17',300000)]); eq(tien()-t0,900000,'giữ hộ 900.000: tiền thật trừ đúng 900.000');
quy(); eq(tien(),t0,'có mục tiêu Chuyển tiền quỹ 600.000: không trừ thêm'); quy([ck]); eq(tien(),t0,'chuyển 500.000 sang ZaloPay: số được chi không đổi');
eq([E('gopTx("g9",'+D+')'),E('soMT(DB.goals[0]).co')],[500000,500000],'chuyển sang ZaloPay tự tính là đã góp');
quy([],'Quỹ du lịch'); eq(t0-tien(),600000,'phủ định: "Quỹ du lịch" là mục tiêu riêng, vẫn giữ 600.000'); eq(E('laMtQuy({name:"Quỹ phòng thân"})'),false,'phủ định: "Quỹ phòng thân" không phải quỹ phòng');
quy([{id:sau(8),d:'2026-12-19',t:'chi',a:200000,c:'trano_cn',s:'bidv',n:'Trả lại',debt:'q1',quy:2,qn:'Cường'}]); eq([E('debtDue('+D+').tong'),tien()],[0,t0],'trả lại quỹ 200.000: không phải nợ của Vy, số được chi không đổi');
quy(); const p=E('paceWhy2(pace('+D+'))'); ok(/Chuyển quỹ phòng/.test(p),'Xem chi tiết có dòng tiền quỹ'); eq(E('gopNhacDs('+D+').length'),0,'không nhắc góp mục tiêu quỹ hai nơi');
process.exit(loi?1:0);
