/* Đợt 33 (v=73): phần Vy tự góp quỹ phòng là mục tiêu "Góp quỹ phòng", nằm trong Cần để dành, tách khỏi tiền giữ hộ; chuyển sang
   ZaloPay chung một lần; khung ngân sách trừ tiền giữ hộ từ trước tháng. Tên và số đều GIẢ. */
const {E,dat}=require('./nap-app.js')({hom:'2026-12-20'});
let loi=0;
const ok=(dk,t,them)=>{if(dk)console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+(them?'\n      → '+them:''));}};
const eq=(a,b,t)=>ok(JSON.stringify(a)===JSON.stringify(b),t,'được '+JSON.stringify(a)+', cần '+JSON.stringify(b));
const D='new Date(2026,11,1)', L=Date.parse('2026-12-17T21:00:00'), chu=s=>s.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
let n=0; const t=(d,k,a,c,ten,o)=>Object.assign({id:L-9e5+(++n),d,t:k,a,c,s:'bidv',n:ten},o||{});
/* giữ hộ 1.000.000 = Lan 500.000 từ trước + Cường 600.000 trong tháng − 100.000 đã trả lại Lan */
const nap=(goals,mt,them,o,chot)=>{const c=t('2026-12-10','thu',600000,'divay','Cường nộp',{quy:1,qn:'Cường'});
  dat(Object.assign({v:16,batDau:'2026-12-01',opens:{bidv:3000000},budgets:{},rules:{},opts:{},offsets:[],draws:[],
  txns:[t('2026-12-07','thu',5000000,'luong','Lương'),c,t('2026-12-11','chi',100000,'trano_cn','Trả lại quỹ',{quy:2,qn:'Lan',debt:'q1'})].concat(them||[]),
  debts:[{id:'q1',name:'Lan',nguoi:'Lan',kind:'no',mode:'quy',principal:500000,start:''},{id:'q2',name:'Cường',nguoi:'Cường',kind:'no',mode:'quy',principal:600000,start:'2026-12-10',gd:String(c.id)}],
  fixedItems:[],goals:goals||[],bm:{'2026-12':{an:2000000,gd:300000,tk:700000}},quyHen:'2026-12-30',
  nsChot:chot===false?{}:{'2026-12':{luc:L,lh:2300000,gop:{mt:mt||{},tong:0},tk:700000,uoc:{},ht:[],dc:[]}}},o||{}),new Date(2026,11,1));};
const G={id:'g1',name:'Góp quỹ phòng',target:300000,due:'2026-12',c:'gd'}, q=()=>E('(q=>[q.quy,q.B-q.quy,q.conTien])(thanhKhoan('+D+'))'), nguon=()=>E('[balances().bidv,balances().zp||0]');
const o=(id,v)=>E('document.getElementById('+JSON.stringify(id)+').value='+JSON.stringify(v)), chi=()=>E('monthTx('+D+').filter(t=>t.t==="chi"&&t.mt).map(t=>[t.a,t.s,t.mt])');
console.log('1 · Mục tiêu Góp quỹ phòng giữ chỗ trong Cần để dành');
nap(); const a=q(); eq(a.slice(0,2),[1000000,700000],'chưa có mục tiêu: Chuyển quỹ phòng 1.000.000, Cần để dành 700.000');
nap([G],{g1:300000}); const b=q(); eq(b,[1000000,1000000,a[2]-300000],'có mục tiêu 300.000: Cần để dành +300.000, Chuyển quỹ phòng giữ nguyên, chỉ trừ một lần');
eq(E('["Góp quỹ phòng","Góp tiền quỹ PCN","Chuyển tiền quỹ","Quỹ phòng PCN","Quỹ phòng thân","Góp quỹ phòng thân","Góp quỹ du lịch"].map(x=>[laMtGopQuy({name:x}),laMtQuy({name:x})])'),
  [[true,false],[true,false],[false,true],[false,true],[false,false],[false,false],[false,false]],'nhận tên: phần Vy góp / tiền giữ hộ / không phải quỹ phòng');
nap(); o('gn','Góp quỹ phòng');o('ga','300.000');o('gd','2026-12');o('gc','gd'); E('addGoal()'); eq(q(),b,'thêm ở tab Mục tiêu, hạn tháng 12: giữ chỗ ngay');
nap(); o('gn','Góp quỹ phòng');o('ga','300.000');o('gd','2027-03'); E('addGoal()'); eq(q(),a,'phủ định: hạn tháng sau thì tháng này không đổi');
console.log('2 · Chuyển sang ZaloPay');
const ck=(x)=>{o('qc-a',x);o('qc-d','20/12/26');o('qc-s','bidv');E('quyCkLuu()');};
nap([G],{g1:300000}); const n0=nguon(); ok(/value="1\.300\.000"/.test(E('khoiQuy()'))&&/1\.000\.000 tiền quỹ giữ hộ và 300\.000 phần Vy góp/.test(chu(E('khoiQuy()'))),'ô chuyển điền sẵn 1.300.000, ghi rõ hai phần');
const tc0=E('monthTx('+D+').filter(t=>t.t==="chi"&&t.mt).length'); ck('1.300.000'); const n1=nguon();
eq([n1[0]-n0[0],n1[1]-n0[1]],[-1300000,1300000],'BIDV −1.300.000, ZaloPay +1.300.000, khớp sao kê'); eq(chi(),[[300000,'zp','g1']],'một khoản chi 300.000 góp mục tiêu');
eq(E('[quyChua(),quyGiu(),gopTx("g1",'+D+'),spentOf("gd",'+D+')]'),[0,1300000,300000,0],'quỹ đủ 1.300.000, mục tiêu góp đủ, không trừ hạn mức nhóm');
eq(q(),[0,700000,b[2]],'số được chi không đổi: không trừ hai lần'); eq([tc0,E('mtDat(DB.goals[0]).a')],[0,300000],'góp đủ thì thành ★ Thành tựu');
nap([G],{g1:300000}); ck('1.000.000'); eq([chi(),q()],[[],[0,1000000,b[2]]],'chỉ chuyển phần giữ hộ: chưa ghi Vy góp, 300.000 vẫn giữ chỗ');
ok(/toggle\('quyCk'\)/.test(E('khoiQuy()')),'vẫn còn nút chuyển cho phần Vy'); ck('300.000'); eq([chi().length,q()],[1,[0,700000,b[2]]],'chuyển nốt 300.000');
nap([G],{g1:300000}); ck('1.300.001'); eq(E('quyChua()'),1000000,'phủ định: nhiều hơn 1.300.000 thì không nhận'); nap(); ck('1.300.000'); eq(E('quyChua()'),1000000,'phủ định: không có mục tiêu thì tối đa 1.000.000');
nap([G],{g1:300000},[t('2026-12-19','mv',1300000,'','CK quy',{s2:'zp'})]); eq(q(),[0,700000,b[2]],'nhập từ ảnh ngân hàng một khoản 1.300.000: không trừ hai lần');
ok(E('alerts().some(x=>x.k==="quyDu"&&/300.000/.test(x.t))'),'có dòng nhắc ghi phần Vy góp'); E('quyVyLuu()'); eq([chi(),E('quyChua()'),q(),E('alerts().some(x=>x.k==="quyDu")')],[[[300000,'zp','g1']],0,[0,700000,b[2]],false],'bấm ghi: đủ, hết nhắc');
nap([],{},[t('2026-12-19','mv',1300000,'','CK quy',{s2:'zp'})]); ok(!E('alerts().some(x=>x.k==="quyDu")'),'phủ định: không có mục tiêu thì không nhắc');
console.log('3 · Khung ngân sách: Chuyển quỹ phòng');
const N='nsSo('+D+',nsKhoiTao('+D+'))', kd=()=>E('['+N+'.quy,'+N+'.kd]');
nap(0,0,0,0,false); const k0=kd(); eq(k0[0],500000,'1.000.000 − 600.000 nhận trong tháng + 100.000 trả lại = 500.000');
ok(/Chuyển quỹ phòng tiền giữ hộ từ trước tháng 12 500\.000/.test(chu(E('NS=null;khungNS('+D+',nsNhap0(),"lap")'))),'khung có dòng Chuyển quỹ phòng');
nap(0,0,0,{quyHen:'2027-01-05'},false); eq(kd(),[0,k0[1]+500000],'phủ định: hẹn chuyển tháng sau thì không trừ');
nap(0,0,0,{debts:[],txns:[t('2026-12-07','thu',5000000,'luong','Lương')]},false); eq(kd()[0],0,'phủ định: không giữ quỹ thì không có dòng này');
nap([G],{g1:300000},0,0,false); ck('1.000.000'); eq(kd(),k0,'đã chuyển sang ZaloPay trong tháng: vẫn trừ 500.000');
nap([G],{g1:300000}); ck('1.300.000'); E('delete DB.nsChot["2026-12"];memoClear()'); eq(kd(),k0,'chuyển chung phần Vy góp: khung không đổi');
nap(); ok(!/Chuyển quỹ phòng/.test(chu(E('khungNS('+D+',nsDocNhap('+D+'),"doc")'))),'bản đã chốt từ trước: giữ nguyên, không thêm dòng');
process.exit(loi?1:0);
