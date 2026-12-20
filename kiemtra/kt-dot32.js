/* Đợt 32 (v=70, phác thảo 42): phân bổ khoản phát sinh rồi chốt lại; vay và trả trong tháng ghi hai chiều; ngày hẹn chuyển quỹ phòng;
   chi tiết nhóm xổ theo cấp. Tên và số đều GIẢ. */
const {E,dat}=require('./nap-app.js')({hom:'2026-12-20'});
let loi=0;
const ok=(dk,t,them)=>{if(dk)console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+(them?'\n      → '+them:''));}};
const eq=(a,b,t)=>ok(JSON.stringify(a)===JSON.stringify(b),t,'được '+JSON.stringify(a)+', cần '+JSON.stringify(b));
const D='new Date(2026,11,1)', L=Date.parse('2026-12-17T21:00:00'), chu=s=>s.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
let n=0; const t=(sau,d,k,a,c,ten,o)=>Object.assign({id:(sau?L+1000:L-9e5)+(++n),d,t:k,a,c,s:'bidv',n:ten},o||{});
const nap=(o,c,them)=>dat(Object.assign({v:16,batDau:'2026-12-01',opens:{bidv:1000000},budgets:{},rules:{},opts:{},offsets:[],draws:[],
  txns:[t(0,'2026-12-07','thu',5000000,'luong','Lương'),t(0,'2026-12-08','thu',200000,'thuno','Lan trả'),t(0,'2026-12-11','chi',700000,'an_ngoai','Ăn uống'),t(0,'2026-12-12','chi',290000,'gdu','Chăn'),t(0,'2026-12-14','chi',440000,'cho_vat','Siêu thị'),
    t(1,'2026-12-18','thu',300000,'thuno','Lan trả'),t(1,'2026-12-19','thu',150000,'thuno','Lan trả'),t(1,'2026-12-18','thu',250000,'divay','Cường cho vay'),t(1,'2026-12-19','chi',600000,'gd_cuoi','Mừng cưới')].concat(them||[]),
  debts:[{id:'m1',name:'Lan',kind:'cho',mode:'canhan',principal:3000000,start:'2026-11-01'},{id:'d'+(L+5000)+'abcd',name:'Cường',kind:'no',mode:'canhan',principal:250000,start:'2026-12-18',due:'2026-12-28'}],
  fixedItems:[],goals:[],bm:{'2026-12':{an:6500000,gdu:200000,cho:400000,gd:150000,tk:650000}},
  nsChot:{'2026-12':Object.assign({luc:L,lh:7250000,gop:{mt:{},tong:0},tk:650000,uoc:{2:3000000},ht:[{kh:'cho|Lan',ten:'Lan',a:300000,d:'2026-12-18'}],dc:[{id:'d1',ten:'Cưới Mai',ma:'gd_cuoi',a:600000,goc:1000000,tk:400000,xong:1}]},c)}},o),new Date(2026,11,1));
const ps=()=>E('psDs('+D+').map(x=>[x.nhom,x.ten,x.a])'), khung=()=>chu(E('khungNS('+D+',nsDocNhap('+D+'),"doc")')), tien=()=>E('thanhKhoan('+D+').conTien');
console.log('1 · Ghi phát sinh theo thời gian');
nap(); eq(ps(),[['Khoản chi biết trước','Cưới Mai',400000],['Thu nợ ròng','Lan trả',150000],['Vay và trả trong tháng','Cường cho vay',250000],['Vay và trả trong tháng','Đến hạn trả Cường',-250000]],'300.000 ngày 18/12 lấp phần hẹn thu; vay và trả ghi hai chiều');
eq(E('[psTong('+D+'),bud("tk",'+D+'),budGoc("tk",'+D+')]'),[550000,250000,650000],'phát sinh 550.000 chờ phân bổ, Tiết kiệm vẫn 250.000 như lúc chốt');
let k=khung(); ok(/Nợ đến hạn 0 khoản 0/.test(k)&&/✓ đã thu/.test(k)&&/Tiết kiệm tháng 12 chốt 17\/12 250\.000/.test(k),'khung: vay mới không ở Nợ đến hạn, hẹn thu ✓ đã thu, có tag ngày chốt',k);
eq(E('debtDue('+D+').tong'),250000,'phủ định: khoản phải trả vẫn đủ trong tiền thật');
E('DB.txns=DB.txns.filter(x=>x.c!=="divay");save()'); eq(ps().slice(2),[['Nợ đến hạn','Cường',-250000]],'không thấy tiền vay vào sổ: chỉ ghi chiều trả');
nap({},{ht:[{kh:'cho|Lan',ten:'Lan',a:500000,d:'2026-12-19'}]}); eq(ps()[1],['Thu nợ ròng','Lan hẹn trả mà chưa về',-50000],'hẹn 500.000, về 450.000, qua ngày: −50.000');
nap({},{},[t(1,'2026-12-19','thu',80000,'tkhac_ban','Bán sách'),t(1,'2026-12-19','chi',50000,'muon','Cho Lan mượn')]); eq(E('psTong('+D+')'),580000,'thu khác +80.000, cho mượn thêm −50.000');
E('DB.txns.find(x=>x.a===200000).a=150000;save()'); eq(E('psTong('+D+')'),580000,'chốt cũ không lưu số thu: sửa khoản cũ không bịa phát sinh');
nap({},{thu:{ky:[{i:1,xong:true,a:5000000},{i:2,xong:false,a:3000000}],ngoai:0,tno:200000}}); E('DB.txns.find(x=>x.a===200000).a=150000;save()'); ok(ps().some(x=>x[1]==='Sửa khoản đã ghi trước khi chốt'&&x[2]===-50000)&&E('psTong('+D+')')===500000,'có lưu số thu: sửa khoản cũ −50.000 ghi rõ');
console.log('2 · Cảnh báo và phân bổ');
nap(); ok(E('alerts()[0].k')==='ps'&&/\+550\.000<\/b> · chưa phân bổ/.test(E('alerts()[0].t')),'cảnh báo đứng đầu'); E('jump("ps")'); eq(E('[tab,bTab,open.nsxps,XO.psn0]'),['budget','plan',true,1],'bấm cảnh báo: sang tab Ngân sách, mở sẵn');
eq(E('psVuot('+D+').map(x=>[x.g.id,x.qua])'),[['gdu',90000],['cho',40000]],'hai nhóm vượt, nhiều trước; Cưới trong số dành riêng không tính');
const t0=tien(), a0=E('[avail("gdu",'+D+'),avail("an",'+D+')]');
E('psV={}; psGo("gdu",90000,{value:"999.000"}); psGo("cho",40000,{value:"40.000"})'); eq(E('psV'),{gdu:90000,cho:40000},'gõ quá phần vượt thì lấy đúng phần vượt');
E('psLuu()'); eq(E('[bud("tk",'+D+'),budGoc("tk",'+D+'),psTong('+D+'),DB.nsChot["2026-12"].tk]'),[670000,670000,0,670000],'250.000 + 550.000 − 130.000 = 670.000, hết phát sinh');
eq(E('[avail("gdu",'+D+'),avail("an",'+D+')]'),[a0[0]+90000,a0[1]],'hạn mức Gia dụng +90.000; phủ định: Ăn uống không đổi'); eq(tien(),t0+130000,'tiền thật còn tiêu được tăng đúng phần bù');
k=khung(); ok(/chốt 17\/12 chốt lại 20\/12 670\.000/.test(k)&&!/Phát sinh/.test(k),'tag ngày mới, giữ ngày cũ',k); ok(!/tính lại thì/.test(k),'kiểm chéo: khung tính lại từ đầu ra đúng 670.000',k); eq(E('DB.nsChot["2026-12"].lh'),7380000,'Tiêu được theo nhóm + 130.000');
ok(!E('alerts()').some(x=>x.k==='ps'),'phủ định: phân bổ xong hết cảnh báo');
E('DB.txns.push({id:Date.now()+9999,d:"2026-12-20",t:"thu",a:70000,c:"thuno",s:"bidv",n:"Lan trả"});save()'); eq(E('psTong('+D+')'),70000,'khoản về sau lần chốt lại: phát sinh mới bắt đầu từ 0');
nap({},{ht:[{kh:'cho|Lan',ten:'Lan',a:500000,d:'2026-12-28'}]}); eq(E('psTong('+D+')'),400000,'hẹn 500.000 ngày 28/12, mới về 450.000: chưa phát sinh thu nợ'); E('psV={};psLuu()');
eq(E('DB.nsChot["2026-12"].ht.map(h=>[h.a,h.a0,h.d])'),[[50000,500000,'2026-12-28']],'chốt lại: đợt hẹn còn chờ 50.000'); ok(E('psTong('+D+')')===0,'không đếm lại phần đã về');
nap({},{dc:[],tk:250000},[t(1,'2026-12-19','chi',900000,'muon','Cho Lan mượn')]); E('DB.bm["2026-12"].tk=250000;save()'); eq(E('[psTong('+D+'),bud("tk",'+D+'),psCho('+D+')]'),[-750000,-500000,0],'phát sinh âm: trừ vào Tiết kiệm, không đưa về 0'); ok(E('alerts()[0].cls')==='red'&&!/Phân bổ/.test(khung()),'âm: cảnh báo đỏ, không có nút Phân bổ'); E('psLuu()'); eq(E('psTong('+D+')'),-750000,'phủ định: âm thì không chốt lại được');
console.log('3 · Ngày hẹn chuyển quỹ phòng');
const quy=h=>{nap({quyHen:h},{quy:{a:200000}}); E('DB.debts.push({id:"q1",name:"Hoa",kind:"no",mode:"quy",principal:200000,start:""});save()');};
nap(); const k0=tien(); quy(''); eq(k0-tien(),200000,'chưa hẹn ngày: vẫn trừ 200.000'); ok(/Chưa hẹn ngày chuyển quỹ/.test(E('khoiQuyBao(1000000)')),'có dòng nhắc chưa hẹn ngày');
quy('2026-12-30'); eq(k0-tien(),200000,'hẹn 30/12: trừ tháng này'); let p=chu(E('paceWhy2(pace('+D+'))')); ok(/Chuyển quỹ phòng ngày 30\/12 200\.000/.test(p)&&/Phát sinh sau khi chốt, chưa phân bổ 550\.000/.test(p),'Xem chi tiết: mục riêng',p); ok(/Số dư hiện tại \(1\) \+ \(2\) − \(3\) − \(4\) − \(5\)/.test(p),'dòng (6) ghi công thức');
const q=E('thanhKhoan('+D+')'); eq(q.tien+q.luongChuaVe-q.noConPhai-q.cdLeft-q.dcCon-q.quy-(q.B-q.quy),q.conTien,'kiểm chéo: các dòng cộng lại đúng Theo tiền thật'); ok(!/Chưa hẹn/.test(E('khoiQuyBao(1000000)'))&&/Hẹn chuyển <b>30\/12/.test(E('khoiQuyBao(1000000)')),'đã hẹn thì hết nhắc');
quy('2027-01-05'); eq(k0-tien(),0,'hẹn tháng sau: tháng này chưa trừ'); ok(/tháng này chưa trừ/.test(E('khoiQuyBao(1000000)')),'nói rõ chưa trừ');
quy('2026-12-15'); ok(/Đã qua ngày hẹn chuyển 15\/12/.test(E('khoiQuyBao(1000000)'))&&k0-tien()===200000,'qua ngày hẹn: nhắc và vẫn trừ');
E('DB.txns.push({id:5,d:"2026-12-20",t:"mv",a:200000,s:"bidv",s2:"zp",n:"Chuyển"});save()'); eq([E('DB.quyHen'),k0-tien()],['',200000],'chuyển xong: ngày hẹn tự bỏ, số được chi không đổi');
console.log('4 · Thẻ Đã chốt, chi tiết nhóm');
nap(); ok(/Đã chốt ngân sách tháng 12 17\/12 · 21:00 Tiêu được theo nhóm 7\.250\.000 Tiết kiệm 250\.000/.test(chu(E('khoiNSXong()'))),'thẻ: giờ chốt và hai con số',chu(E('khoiNSXong()')));
const de=g=>{const h=E('hmDetail(groupOf("'+g+'"))'); return chu(h);}; ok(/Hạn mức linh hoạt 200\.000 .*Đã chi linh hoạt 1 khoản 290\.000 .*12\/12 Chăn 290\.000/.test(de('gdu')),'Gia dụng: hạn mức → đã chi → giao dịch',de('gdu'));
ok(/Khoản chi biết trước 600\.000/.test(de('gd'))&&/Hạn mức linh hoạt 750\.000/.test(de('gd')),'Gia đình: 150.000 + 600.000 dành riêng');
E('for(let i=0;i<6;i++)DB.txns.push({id:100+i,d:"2026-12-1"+i,t:"chi",a:10000,c:i%2?"an_sang":"an_cafe",s:"bidv",n:"Món "+i});save()'); const an=E('hmDetail(groupOf("an"))'); ok((an.match(/data-k="hmdanm/g)||[]).length===3&&/Ăn sáng 3 khoản 30\.000/.test(chu(an)),'trên 5 giao dịch: gom theo mục rồi mới ra giao dịch',chu(an));
console.log('5 · Xóa mục tiêu đang có trong bản ngân sách đã chốt');
nap({goals:[{id:'g1',name:'Học đàn',target:3000000,due:'',c:''},{id:'g2',name:'Du lịch',target:900000,due:'',c:''}]},{gop:{mt:{g1:1000000,g2:400000},tong:1400000}}); const m0=tien(); eq(E('gopConGiu('+D+')'),1400000,'còn đủ hai mục tiêu: giữ 1.400.000');
E('delGoal("g2")'); eq([E('gopConGiu('+D+')'),E('nsMucDoi(DB.nsChot["2026-12"]).map(x=>[x.ten,x.a])')],[1000000,[['Xóa "Du lịch"',400000]]],'xóa Du lịch: thôi giữ 400.000, thành phát sinh +400.000'); eq(E('gopNhacDs('+D+').reduce((s,x)=>s+x.con,0)'),E('gopConGiu('+D+')'),'kiểm chéo: các dòng hiện ra cộng bằng số đang giữ');
ok(/Du lịch đã xóa 20\/12 · xem Phát sinh 400\.000/.test(khung()),'khung đã chốt vẫn ghi số cũ, gọi đúng tên'); E('lapLaiNS()'); eq(E('NS.gop'),{g1:1000000},'lập lại: không mang theo mục tiêu đã xóa'); E('NS=null');
console.log('6 · Chia vượt: hẹn thu bù và bớt khoản góp (phác thảo 43)');
const vuot=()=>{nap({goals:[{id:'g1',name:'Học đàn',target:6000000,due:'2027-02',c:''}]},{gop:{mt:{g1:2000000},tong:2000000}},[t(1,'2026-12-19','chi',500000,'ht_khoa','Đợt 1',{mt:'g1'})]);
  E('NS=nsKhoiTao('+D+',DB.nsChot["2026-12"]);delete DB.nsChot["2026-12"];NS.gx=NS.tx=NS.hx=1;NS.ht=[];NS.dc=[{id:"d9",ten:"Tiệc",ma:"gt",a:300000}];save()');};
vuot(); const V=-E('nsSo('+D+').tk0'); ok(V>0,'đang chia vượt '+V); const kl=E('khungNS('+D+',NS,"lap")'); ok(kl.indexOf('Hẹn thu bù phần vượt')>0&&kl.indexOf('Hẹn thu bù phần vượt')<kl.indexOf('Bớt khoản góp'),'hai hàng: hẹn thu trước, bớt khoản góp sau');
E("nsMo('ht',1)"); E('nsHopHT()'); eq(E('nsBot.map(r=>[r.ten,r.gop,r.da,r.max])'),[['Học đàn',2000000,500000,1500000],['Tiệc',300000,0,300000]],'không bớt được phần đã góp');
E('nsBotGo(0,{value:"9.000.000"})'); eq(E('nsBot[0].a'),1500000,'gõ quá thì lấy tối đa'); E('nsBotGo(0,{value:"1.000.000"});nsBotGo(1,{value:"300.000"})'); eq(E('nsBuTong('+V+')'),1300000,'đã bù 1.300.000');
E('nsHTGo(0,"a",{value:"100000"});nsHTGo(0,"d",{value:"28/12/26"});nsLuuHT()'); eq(E('[NS.gop.g1,NS.dc.length,NS.ht.length,nsSo('+D+').tk0]'),[1000000,0,0,-V+1300000],'lưu: Học đàn còn góp 1.000.000, bỏ Tiệc; bớt góp đã đủ nên không ghi hẹn thu thừa');
vuot(); E("nsMo('ht')"); E('nsHopHT();nsBotGo(0,{value:"600.000"});nsHTGo(0,"a",{value:"400000"});nsHTGo(0,"d",{value:"28/12/26"});nsLuuHT()'); eq(E('[NS.gop.g1,NS.ht[0].a,nsSo('+D+').tk]'),[1400000,400000,-V+1000000],'dùng cả hai cách: bớt 600.000 + hẹn thu 400.000'); eq(E('DB.goals[0].target'),6000000,'phủ định: mục tiêu gốc không đổi'); E('NS=null');
ok(!/Chi phí cố định/.test(E('hmDetail(groupOf("an"))')),'chi tiết nhóm không lặp lại Chi phí cố định');
process.exit(loi?1:0);
