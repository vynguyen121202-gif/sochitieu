/* Đợt 33 (v=73): phần Vy tự góp quỹ phòng là mục tiêu "Góp quỹ phòng", nằm trong Cần để dành, tách khỏi tiền giữ hộ; chuyển sang
   ZaloPay chung một lần; khung ngân sách trừ tiền giữ hộ từ trước tháng. Tên và số đều GIẢ. */
const {E,dat}=require('./nap-app.js')({hom:'2026-12-20'});
let loi=0;
const ok=(dk,t,them)=>{if(dk)console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+(them?'\n      → '+them:''));}};
const eq=(a,b,t)=>ok(JSON.stringify(a)===JSON.stringify(b),t,'được '+JSON.stringify(a)+', cần '+JSON.stringify(b));
const D='new Date(2026,11,1)', L=Date.parse('2026-12-17T21:00:00'), chu=s=>s.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
let n=0; const t=(d,k,a,c,ten,o)=>Object.assign({id:L-9e5+(++n),d,t:k,a,c,s:'bidv',n:ten},o||{});
/* giữ hộ 1.000.000 = Lan 500.000 từ trước + Cường 600.000 trong tháng − 100.000 đã trả lại Lan */
let sanBu=true;   /* ngân sách lúc chốt đã tính 500.000 phải bù quỹ (dòng Chuyển quỹ phòng) */
const nap=(goals,mt,them,o,chot)=>{const c=t('2026-12-10','thu',600000,'divay','Cường nộp',{quy:1,qn:'Cường'});
  dat(Object.assign({v:16,batDau:'2026-12-01',opens:{bidv:3000000},budgets:{},rules:{},opts:{},offsets:[],draws:[],
  txns:[t('2026-12-07','thu',5000000,'luong','Lương'),c,t('2026-12-11','chi',100000,'trano_cn','Trả lại quỹ',{quy:2,qn:'Lan',debt:'q1'})].concat(them||[]),
  debts:[{id:'q1',name:'Lan',nguoi:'Lan',kind:'no',mode:'quy',principal:500000,start:''},{id:'q2',name:'Cường',nguoi:'Cường',kind:'no',mode:'quy',principal:600000,start:'2026-12-10',gd:String(c.id)}],
  fixedItems:[],goals:goals||[],bm:{'2026-12':{an:2000000,gd:300000,tk:700000}},quyHen:'2026-12-30',
  nsChot:chot===false?{}:{'2026-12':{luc:L,lh:2300000,gop:{mt:mt||{},tong:0},tk:700000,uoc:{},ht:[],dc:[],...(sanBu?{quy:{a:500000}}:{})}}},o||{}),new Date(2026,11,1));};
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
ok(E('/Chưa ghi <b>300.000/.test(khoiQuyBao(1000000))'),'có dòng nhắc ghi phần Vy góp'); E('quyVyLuu()'); eq([chi(),E('quyChua()'),q(),E('/data-xo="quyDu"/.test(khoiQuyBao(1000000))')],[[[300000,'zp','g1']],0,[0,700000,b[2]],false],'bấm ghi: đủ, hết nhắc');
nap([],{},[t('2026-12-19','mv',1300000,'','CK quy',{s2:'zp'})]); ok(!E('/data-xo="quyDu"/.test(khoiQuyBao(1000000))'),'phủ định: không có mục tiêu thì không nhắc');
console.log('3 · Khung ngân sách: Chuyển quỹ phòng');
const N='nsSo('+D+',nsKhoiTao('+D+'))', kd=()=>E('['+N+'.quy,'+N+'.kd]');
nap(0,0,0,0,false); const k0=kd(); eq(k0[0],500000,'1.000.000 − 600.000 nhận trong tháng + 100.000 trả lại = 500.000');
ok(/Chuyển quỹ phòng tiền giữ hộ từ trước tháng 12 500\.000/.test(chu(E('NS=null;khungNS('+D+',nsNhap0(),"lap")'))),'khung có dòng Chuyển quỹ phòng');
nap(0,0,0,{quyHen:'2027-01-05'},false); eq(kd(),[0,k0[1]+500000],'phủ định: hẹn chuyển tháng sau thì không trừ');
nap(0,0,0,{debts:[],txns:[t('2026-12-07','thu',5000000,'luong','Lương')]},false); eq(kd()[0],0,'phủ định: không giữ quỹ thì không có dòng này');
nap([G],{g1:300000},0,0,false); ck('1.000.000'); eq(kd(),k0,'đã chuyển sang ZaloPay trong tháng: vẫn trừ 500.000');
nap([G],{g1:300000}); ck('1.300.000'); E('delete DB.nsChot["2026-12"];memoClear()'); eq(kd(),k0,'chuyển chung phần Vy góp: khung không đổi');
sanBu=false; nap(); ok(!/Chuyển quỹ phòng/.test(chu(E('khungNS('+D+',nsDocNhap('+D+'),"doc")'))),'bản đã chốt từ trước: giữ nguyên, không thêm dòng');
sanBu=true;
console.log('4 · Mục tiêu đổi sau khi chốt là Phát sinh');
const PS=()=>E('psDs('+D+').map(x=>[x.ten,x.a])'), H={id:'g2',name:'Học đàn',target:5000000,due:'2027-05',c:'ht'}, gop=(a)=>t('2026-12-12','chi',a,'ht_khoa','Đợt 1',{mt:'g2'}), kt=()=>E('(s=>[s.gop,s.tk])(nsSo('+D+',nsDocNhap('+D+')))');
nap([H],{g2:1000000},[gop(300000)]); const c0=kt(), t0=q()[2]; E('delGoal("g2")'); eq(PS(),[['Xóa "Học đàn"',700000]],'xóa: 1.000.000 đã góp 300.000 → +700.000');
eq([kt(),q()[2]],[c0,t0],'khung đã chốt giữ nguyên số; tiền được chi chưa đổi vì phần phát sinh chờ phân bổ'); eq(E('psCho('+D+')'),700000,'chờ Vy phân bổ');
E('psV={};psLuu()'); eq([PS(),E('DB.nsChot["2026-12"].gop'),E('budGoc("tk",'+D+')'),q()[2]],[[],{mt:{g2:300000},tong:300000},1400000,t0],'phân bổ xong: chốt lại, 700.000 vào Tiết kiệm'); 
const M2='document.getElementById("ms-n-0").value="Học đàn";document.getElementById("ms-t-0").value="5.000.000";document.getElementById("ms-h-0").value="2027-05";document.getElementById("ms-c-0").value="ht";document.getElementById("ms-g-0").value=';
nap([H],{g2:500000}); E(M2+'"600.000";suaMT("g2",0)'); eq([PS(),E('bud("tk",'+D+')')],[[['Đổi mức góp "Học đàn"',-100000]],600000],'sửa 500.000 → 600.000: −100.000, trừ vào Tiết kiệm');
E(M2+'"500.000";suaMT("g2",0)'); eq(PS(),[],'sửa về như cũ: hết phát sinh'); nap([H],{g2:500000}); E(M2+'"500.000";suaMT("g2",0)'); eq([PS(),E('DB.nsChot["2026-12"].gop.mt0===undefined')],[[],true],'phủ định: lưu mà không đổi mức góp');
console.log('5 · Phải bù tiền quỹ phòng'); sanBu=false;
const bu=()=>E('quyBuCan('+D+')'), nhac=()=>E('/data-xo="quyBu"/.test(khoiQuyBao(1000000))?1:0'), tongGiu=()=>E('(q=>q.quy+q.dcCon)(thanhKhoan('+D+'))');
nap([],{g9:800000}); E('save()'); eq([PS(),bu()],[[['Xóa mục tiêu',800000]],500000],'xóa mục tiêu 800.000: Phát sinh ghi đủ +800.000; phải bù 1.000.000 − 500.000 nhận trong tháng = 500.000');
eq([nhac(),E('psCho('+D+')'),E('bud("tk",'+D+')')],[1,300000,700000],'có nhắc xác nhận; chỉ 300.000 là tiền dư thật, Tiết kiệm không bị cộng nhầm'); const s0=q()[2];
E('psCapNhat()'); ok(!/Cập nhật vào ngân sách/.test(E('khoiPS('+D+',"tháng 12")'))&&PS().length===1,'phủ định: Phát sinh khác 0 thì không có nút Cập nhật'); E('psV={};psLuu()'); eq(PS(),[['Xóa mục tiêu',800000]],'phủ định: chưa xác nhận bù thì chưa phân bổ được');
E('save();save()'); eq(PS().length,1,'lưu nhiều lần không cộng thêm');
ok(!E('alerts().some(x=>/quỹ phòng/.test(x.t))')&&/Cần bù 500\.000 · bấm để xác nhận/.test(chu(E('khoiQuyBao(1000000)'))),'nhắc nằm ở khối quỹ đầu Tổng quan, không ở khung cảnh báo chung');
E('quyBuLuu()'); eq([PS(),bu(),nhac(),E('psCho('+D+')')],[[['Bù tiền quỹ phòng',-500000],['Xóa mục tiêu',800000]],0,0,300000],'xác nhận: thành khoản chi biết trước −500.000, hết nhắc');
eq([q()[0],E('thanhKhoan('+D+').dcCon'),tongGiu(),q()[2]],[500000,500000,1000000,s0],'tiền quỹ chỉ trừ một lần: 500.000 nhận trong tháng + 500.000 bù = 1.000.000, số được chi không đổi');
E('quyBuLuu()'); eq(PS().length,2,'phủ định: bấm lần nữa không ghi thêm'); const gd0=E('spentOf("gd",'+D+')-avail("gd",'+D+')');
o('gn','Góp quỹ phòng');o('ga','300.000');o('gd','2026-12');o('gc',''); E('addGoal()'); eq([E('psTong('+D+')'),E('bud("tk",'+D+')'),q()[2]],[0,700000,s0],'thêm phần Vy góp 300.000: 800.000 − 500.000 − 300.000 = 0');
const l1=JSON.stringify(E('DB')), kh=()=>E('khungNS('+D+',nsDocNhap('+D+'),"doc")'), f0=kt(), hm0=E('JSON.stringify(DB.bm)');
ok(/ns-xoa"><span><s>Mục tiêu đã xóa<\/s><small>đã xóa 20\/12 · xem Phát sinh/.test(kh())&&/Cập nhật vào ngân sách/.test(kh()),'mục tiêu đã xóa gạch ngang; Phát sinh = 0 thì có nút Cập nhật');
E('psCapNhat()'); eq([PS(),kt(),q()[2],E('JSON.stringify(DB.bm)'),E('DB.nsChot["2026-12"].ls.length')],[[],f0,s0,hm0,1],'cập nhật: Phát sinh trống, Góp trước vẫn cộng 800.000, Tiết kiệm, hạn mức và số được chi không đổi, giữ lịch sử chốt');
ok(!/đã xóa|Cập nhật vào/.test(kh())&&/Bù tiền quỹ phòng.*500\.000.*Góp quỹ phòng.*300\.000/.test(chu(kh())),'khung chỉ còn khoản hiện tại'); E('psCapNhat()'); eq(E('DB.nsChot["2026-12"].ls.length'),1,'phủ định: không có phát sinh thì bấm không làm gì');
dat(JSON.parse(l1),new Date(2026,11,1));
const kq=chu(E('khoiQuy()')); ok(/Phải chuyển khi đến hẹn 1\.300\.000.*chuyển qua 500\.000.*Phải bù, giữ từ trước tháng 12 chi biết trước 500\.000.*Phần Vy góp chi biết trước 300\.000/.test(kq),'mục tiền quỹ ghi đủ ba phần',kq);
ok(/Đã giữ: bù 500\.000 · Vy góp 300\.000/.test(chu(E('khoiQuyBao(1000000)'))),'đã xác nhận: khối quỹ ghi đã giữ bù và Vy góp');
const luu=JSON.stringify(E('DB')); ck('1.300.000'); eq([E('quyChua()'),tongGiu(),q()[2],E('spentOf("gd",'+D+')-avail("gd",'+D+')')],[0,0,s0,gd0],'chuyển 1.300.000: số được chi và hạn mức nhóm không đổi');
dat(JSON.parse(luu),new Date(2026,11,1)); ck('600.000'); eq([tongGiu()-300000,q()[2]],[400000,s0],'chuyển trước 600.000: còn giữ đúng 400.000');
dat(JSON.parse(luu),new Date(2026,11,1)); E('NS=nsKhoiTao('+D+',DB.nsChot["2026-12"]);delete DB.nsChot["2026-12"];memoClear()'); eq(E('(s=>[s.quy,s.dc])(nsSo('+D+'))'),[0,800000],'lập lại: phần bù nằm ở khoản chi biết trước, dòng Chuyển quỹ phòng không trừ lần nữa');
E('NS.dc=NS.dc.filter(x=>!x.bu)'); eq(E('nsSo('+D+').quy'),500000,'phủ định: bỏ khoản bù thì dòng Chuyển quỹ phòng trừ lại 500.000'); E('NS=null');
nap([],{g9:800000}); E('save();quyBuLuu();psV={};psLuu()'); eq([PS(),E('budGoc("tk",'+D+')'),q()[2]],[[],1000000,s0],'phân bổ 300.000: chốt lại, Tiết kiệm 700.000 → 1.000.000');
nap([],{g9:800000}); E('save()'); ck('1.000.000'); eq([PS().length,bu(),q()[2]],[2,0,s0],'chuyển đủ mà chưa bấm xác nhận: app tự ghi phần bù');
nap([],{g9:800000},0,{quyHen:'2027-01-05'}); E('save()'); eq([PS(),bu()],[[['Xóa mục tiêu',800000]],0],'phủ định: quỹ hẹn chuyển tháng sau thì tháng này chưa phải bù');
nap([],{g9:800000},0,{debts:[],txns:[t('2026-12-07','thu',5000000,'luong','Lương')]}); E('save()'); eq([bu(),E('psCho('+D+')')],[0,800000],'phủ định: không giữ quỹ thì không phải bù');
nap([{id:'g5',name:'Chuyển tiền quỹ',target:800000,due:'2027-05',c:''}],{g5:800000}); eq(bu(),0,'phủ định: mục tiêu chuyển quỹ chưa xóa thì chưa phải xác nhận'); E('xoaMT("g5")'); eq([E('QF.loai'),E('DB.goals.some(g=>g.id==="g5")')],['mtx',true],'bấm Xóa: mở hộp hỏi lại, chưa xóa'); E('mtXoaOK("g5")'); eq([PS(),bu()],[[['Xóa "Chuyển tiền quỹ"',800000]],500000],'xóa rồi thì báo phải bù 500.000');
sanBu=true; nap(); eq([bu(),nhac()],[0,0],'phủ định: ngân sách đã có dòng Chuyển quỹ phòng thì không báo');
nap([H],{g2:1000000},0,{chot:{'2026-12':{}}}); E('delGoal("g2")'); eq(PS(),[],'phủ định: tháng đã chốt sổ thì không đổi');
process.exit(loi?1:0);
