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
nap(); o('gn','Góp quỹ phòng');o('ga','300.000');o('gd','2026-12');o('gc','gd'); E('addGoal()'); eq([q(),E('[thanhKhoan('+D+').dcCon,bud("tk",'+D+'),psTong('+D+'),DB.goals.length]')],[[a[0],400000,a[2]],[300000,400000,-300000,0]],'hạn trong tháng: thành khoản chi biết trước 300.000, phát sinh −300.000 trừ vào Tiết kiệm 700.000 → 400.000');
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
console.log('4 · Mục tiêu đổi sau khi chốt là Phát sinh');
const PS=()=>E('psDs('+D+').map(x=>[x.ten,x.a])'), H={id:'g2',name:'Học đàn',target:5000000,due:'2027-05',c:'ht'}, gop=(a)=>t('2026-12-12','chi',a,'ht_khoa','Đợt 1',{mt:'g2'}), kt=()=>E('(s=>[s.gop,s.tk])(nsSo('+D+',nsDocNhap('+D+')))');
nap([H],{g2:1000000},[gop(300000)]); const c0=kt(), t0=q()[2]; E('delGoal("g2")'); eq(PS(),[['Xóa "Học đàn"',700000]],'xóa: 1.000.000 đã góp 300.000 → +700.000');
eq([kt(),q()[2]],[c0,t0],'khung đã chốt giữ nguyên số; tiền được chi chưa đổi vì phần phát sinh chờ phân bổ'); eq(E('psCho('+D+')'),700000,'chờ Vy phân bổ');
E('psV={};psLuu()'); eq([PS(),E('DB.nsChot["2026-12"].gop'),E('budGoc("tk",'+D+')'),q()[2]],[[],{mt:{g2:300000},tong:300000},1400000,t0],'phân bổ xong: chốt lại, 700.000 vào Tiết kiệm'); 
const M2='document.getElementById("ms-n-0").value="Học đàn";document.getElementById("ms-t-0").value="5.000.000";document.getElementById("ms-h-0").value="2027-05";document.getElementById("ms-c-0").value="ht";document.getElementById("ms-g-0").value=';
nap([H],{g2:500000}); E(M2+'"600.000";suaMT("g2",0)'); eq([PS(),E('bud("tk",'+D+')')],[[['Đổi mức góp "Học đàn"',-100000]],600000],'sửa 500.000 → 600.000: −100.000, trừ vào Tiết kiệm');
E(M2+'"500.000";suaMT("g2",0)'); eq(PS(),[],'sửa về như cũ: hết phát sinh'); nap([H],{g2:500000}); E(M2+'"500.000";suaMT("g2",0)'); eq([PS(),E('DB.nsChot["2026-12"].gop.mt0===undefined')],[[],true],'phủ định: lưu mà không đổi mức góp');
nap([],{g9:800000}); eq(PS(),[],'sổ cũ: mục tiêu quỹ đã xóa trước bản này'); E('save()'); eq(PS(),[['Xóa mục tiêu',300000]],'800.000 − 500.000 giữ hộ đã nằm trong Chuyển quỹ phòng = +300.000');
E('save();save()'); eq(PS().length,1,'lưu nhiều lần không cộng thêm'); o('gn','Góp quỹ phòng');o('ga','300.000');o('gd','2026-12');o('gc','gd'); E('addGoal()'); eq([E('psTong('+D+')'),E('bud("tk",'+D+')'),q().slice(0,2)],[0,700000,[1000000,700000]],'thêm Góp quỹ phòng 300.000: cộng 0, Tiết kiệm giữ nguyên');
nap([],{g9:800000},0,{quyHen:'2027-01-05'}); E('save()'); eq(PS(),[['Xóa mục tiêu',800000]],'phủ định: quỹ hẹn chuyển tháng sau thì cộng lại đủ 800.000');
nap([],{g9:800000},0,{debts:[],txns:[t('2026-12-07','thu',5000000,'luong','Lương')]}); E('save()'); eq(PS(),[['Xóa mục tiêu',800000]],'phủ định: không giữ quỹ thì cộng lại đủ');
nap([],{g9:800000}); E('save();psV={};psLuu()'); eq([PS(),E('DB.nsChot["2026-12"].quy.a'),(x=>x[1]===E('budGoc("tk",'+D+')')||x)(kt().map((v,i)=>i?v:0))!==undefined],[[],500000,true],'chốt lại: khung có dòng Chuyển quỹ phòng 500.000');
nap([H],{g2:1000000},0,{chot:{'2026-12':{}}}); E('delGoal("g2")'); eq(PS(),[],'phủ định: tháng đã chốt sổ thì không đổi');
process.exit(loi?1:0);
