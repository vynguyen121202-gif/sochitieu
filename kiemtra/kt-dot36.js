/* Đợt 36 (v=80): khoản chuyển sang MB có tick mục tiêu trả cho lời hẹn lúc chốt sổ tháng trước, không cộng hai lần. Số và tên đều GIẢ. */
const nap=require('./nap-app.js'); let loi=0;
const ok=(dk,t,them)=>{if(dk)console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+(them?'\n      → '+them:''));}};
const eq=(a,b,t)=>ok(JSON.stringify(a)===JSON.stringify(b),t,'được '+JSON.stringify(a)+', cần '+JSON.stringify(b));
const chu=s=>s.replace(/<[^>]+>/g,' ').replace(/\u00a0/g,' ').replace(/\s+/g,' ');
let n=0; const t=(d,k,a,o)=>Object.assign({id:Date.parse('2026-12-01T09:00:00')+(++n),d,t:k,a,c:'',s:'bidv',n:'x'},o||{});
const mv=(d,a,mt)=>t(d,'mv',Math.abs(a),Object.assign(a>0?{s:'bidv',s2:'mb'}:{s:'mb',s2:'bidv'},mt?{mt}:{}));
const D1='new Date(2027,0,1)', A=nap({hom:'2027-01-15'}), E=A.E;
/* hẹn 900.000 = Học đàn 800.000 + Tiết kiệm 100.000 */
const mo=(them,hen,can)=>A.dat({v:16,batDau:'2026-12-01',opens:{bidv:9000000},budgets:{},rules:{},opts:{},offsets:[],draws:[],debts:[],fixedItems:[],goals:[{id:'ga',name:'Học đàn',target:can||6000000,due:'2027-03',c:'ht'},{id:'gb',name:'Du lịch',target:4000000,due:'2027-04',c:'gt'}],
  bm:{'2026-12':{an:1000000,tk:100000}},txns:[t('2026-12-01','thu',5000000,{c:'luong'}),t('2026-12-05','chi',1200000,{c:'ht_khoa',mt:'ga'})].concat(them||[]),
  nsChot:{'2026-12':{luc:1,lh:1000000,gop:{mt:{ga:2000000},tong:2000000},tk:100000,dc:[],uoc:{},ht:[]}},
  chot:{'2026-12':{luc:1,tong:0,bidv:0,vi:0,tm:0,mb:0,zp:0,tk:{ds:[],tong:hen===undefined?900000:hen}}}},new Date(2027,0,1));
const S=()=>E('[tkTraHen('+D1+'),gopTx("ga",'+D1+'),soMT(DB.goals[0]).co,tongKet('+D1+').vaoTK]');
const nhac=()=>/Chuyển tiết kiệm đã hẹn/.test(E('JSON.stringify(alerts())'));
console.log('1 · Trả lời hẹn');
mo(); eq(S(),[0,0,2000000,0],'chưa chuyển: Học đàn 1.200.000 + 800.000 giữ lúc chốt = 2.000.000');
mo([mv('2027-01-02',800000,'ga'),mv('2027-01-02',100000)]); eq(S(),[900000,0,2000000,0],'chuyển 800.000 có tick + 100.000: đủ lời hẹn, Học đàn vẫn 2.000.000, tháng 1 chưa góp mới');
mo([mv('2027-01-02',900000)]); eq(S(),[900000,0,2000000,0],'chuyển chung 900.000 không tick: như cũ');
mo([mv('2027-01-02',1000000,'ga')]); eq(S(),[800000,200000,2200000,0],'chuyển 1.000.000 có tick: trả hẹn 800.000, góp mới 200.000, còn nhắc 100.000 Tiết kiệm');
mo([mv('2027-01-02',900000),mv('2027-01-10',500000,'ga')]); eq(S(),[900000,500000,2500000,0],'đã trả đủ rồi mới chuyển thêm có tick: cả 500.000 là góp mới');
mo([mv('2027-01-02',800000,'ga'),mv('2027-01-03',300000)]); eq(S(),[900000,0,2000000,200000],'khoản không tick trả nốt 100.000, dư 200.000 là Tiết kiệm tháng 1');
console.log('2 · Phủ định');
mo([mv('2027-01-02',700000,'gb')]); eq([S(),E('gopTx("gb",'+D1+')')],[[0,0,2000000,0],700000],'tick mục tiêu khác (không có trong lời hẹn): là góp mới, lời hẹn còn nguyên');
mo([mv('2027-01-02',800000,'ga'),mv('2027-01-05',-800000,'ga')]); eq(S(),[0,0,2000000,0],'chuyển rồi rút về: lời hẹn chưa được trả');
mo([mv('2027-01-02',-300000,'ga'),mv('2027-01-05',1100000,'ga')]); eq(S(),[800000,0,2000000,0],'rút trước chuyển sau: tính số ròng 800.000');
mo([mv('2027-01-02',800000,'ga')],0); eq(S(),[0,800000,2000000,0],'lúc chốt không hẹn: cả 800.000 là góp của tháng 1');
mo([mv('2027-01-02',500000)]); E('DB.txns.push('+JSON.stringify(mv('2027-01-03',-200000))+');memoClear()'); eq(S()[0],300000,'khoản không tick: chuyển 500.000 rút 200.000 = trả 300.000 như cũ');
mo([mv('2027-01-02',800000,'ga')],undefined,2800000); eq(E('mtDat(DB.goals[0])'),null,'mục tiêu 2.800.000 mới có 2.000.000: chưa ghi ★'); ok(E('mbGiu('+D1+')[0].a')===800000,'tiền thật ở MB vẫn đủ 800.000');
mo([mv('2027-01-02',1000000,'ga')],undefined,2200000); eq(E('mtDat(DB.goals[0]).d'),'2027-01-02','góp đủ thật thì ★ đúng ngày khoản góp làm đủ');
console.log('2b · Trả thẳng cho mục tiêu (v=81)');
const ch=(d,a,mt)=>t(d,'chi',a,Object.assign({c:'ht_khoa'},mt?{mt}:{}));
mo([ch('2027-01-08',4800000,'ga')]); eq([S(),E('mtDat(DB.goals[0])&&mtDat(DB.goals[0]).d')],[[800000,4000000,6000000,0],'2027-01-08'],'trả thẳng 4.800.000: trả hẹn 800.000 + góp mới 4.000.000, vừa đủ 6.000.000, ★ ngày 08/01'); ok(nhac(),'còn nhắc 100.000 phần Tiết kiệm');
mo([mv('2027-01-02',800000,'ga'),mv('2027-01-08',-800000,'ga'),ch('2027-01-08',4800000,'ga')]); eq(S(),[800000,4000000,6000000,0],'chuyển MB rồi rút ra trả học phí: ra cùng một số');
mo([mv('2027-01-02',800000,'ga'),ch('2027-01-08',500000,'ga')]); eq(S(),[800000,500000,2500000,0],'đã chuyển MB đủ phần hẹn: khoản chi sau đó là góp mới');
mo([ch('2027-01-08',4800000)]); eq(S(),[0,0,2000000,0],'phủ định: khoản chi không tick thì không trả hẹn');
mo([ch('2027-01-08',4800000,'ga')],0); eq(S(),[0,4800000,6000000,0],'phủ định: lúc chốt không hẹn thì cả khoản là góp mới');
mo(); E('pending=['+JSON.stringify(Object.assign(ch('2027-01-08',1000000,'ga'),{keep:true}))+']'); ok(/Trả phần hẹn lúc chốt tháng 12: 800\.000 T1: 0 → 200\.000/.test(chu(E('mtKq(0)'))),'xem trước lúc nhập cũng đúng',chu(E('mtKq(0)')));
console.log('3 · Chữ hiện ra');
mo(); ok(nhac(),'chưa chuyển: Tổng quan có nhắc'); mo([mv('2027-01-02',800000,'ga'),mv('2027-01-02',100000)]); ok(!nhac(),'trả đủ lời hẹn: hết nhắc');
mo([mv('2027-01-02',800000,'ga')]); ok(/trả phần hẹn lúc chốt tháng 12/.test(chu(E('tab="goal";vGoal()'))),'tab Mục tiêu ghi khoản này trả phần hẹn lúc chốt tháng 12');
mo(); E('pending=['+JSON.stringify(Object.assign(mv('2027-01-02',1000000,'ga'),{keep:true}))+']'); const truoc=E('DB.txns.length'), kq=chu(E('mtKq(0)')); ok(/Trả phần hẹn lúc chốt tháng 12: 800\.000 T1: 0 → 200\.000/.test(kq),'lúc nhập: xem trước đúng số sau khi lưu',kq); eq(E('DB.txns.length'),truoc,'xem trước không ghi gì vào sổ');
console.log('4 · Quỹ dự phòng tự tính (v=82)');
const ef=(them,o)=>{A.dat(Object.assign({v:16,batDau:'2026-12-01',opens:{},budgets:{},rules:{},opts:{},offsets:[],draws:[],debts:[],fixedItems:[],goals:[],bm:{},nsChot:{},chot:{},txns:[t('2026-12-03','chi',6500000,{c:'an_ngoai'}),t('2026-12-04','chi',1000000,{c:'trano_gop'})].concat(them||[])},o||{}),new Date(2027,0,1)); return E('[efAuto(),efTarget()]');};
eq(ef([t('2026-12-05','chi',2000000,{c:'muon_ung'}),t('2026-12-06','chi',500000,{c:'trano_cn'}),t('2026-12-07','chi',300000,{c:'tk'})]),[22500000,22500000],'bỏ cho mượn, trả nợ cá nhân, tiết kiệm; giữ trả góp: 7.500.000 × 3');
eq(ef(),[22500000,22500000],'phủ định: không có các khoản đó thì cùng một số'); eq(ef([],{efTarget:30000000})[1],30000000,'phủ định: Vy đặt tay thì giữ số đặt tay');
process.exit(loi?1:0);
