/* Đợt 35 (v=79): kế hoạch còn phải chuyển lúc chốt sổ trừ khoản đã góp, góp thiếu thì dồn sang tháng sau, khối Nhóm vượt hạn mức ở Tổng kết. Số và tên đều GIẢ. */
const nap=require('./nap-app.js'); let loi=0;
const ok=(dk,t,them)=>{if(dk)console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+(them?'\n      → '+them:''));}};
const eq=(a,b,t)=>ok(JSON.stringify(a)===JSON.stringify(b),t,'được '+JSON.stringify(a)+', cần '+JSON.stringify(b));
const chu=s=>s.replace(/<[^>]+>/g,' ').replace(/\u00a0/g,' ').replace(/\s+/g,' ');
let n=0; const t=(d,k,a,c,ten,o)=>Object.assign({id:Date.parse('2026-12-01T09:00:00')+(++n),d,t:k,a,c,s:'bidv',n:ten},o||{});
const D12='new Date(2026,11,1)', D1='new Date(2027,0,1)', copy=o=>JSON.parse(JSON.stringify(o));
const G=[{id:'ga',name:'Học đàn',target:6000000,due:'2027-01',c:'ht'},{id:'gb',name:'Du lịch',target:4000000,due:'2027-02',c:'gt'}];
const so=(o,hen)=>Object.assign({v:16,batDau:'2026-12-01',opens:{bidv:9000000},budgets:{},rules:{},opts:{},offsets:[],draws:[],debts:[],fixedItems:[],goals:copy(G),bm:{'2026-12':{an:1000000,tk:100000}},
  txns:[t('2026-12-01','thu',5000000,'luong','Lương'),t('2026-12-05','chi',1500000,'ht_khoa','Học đàn đợt 1',{mt:'ga'})],
  nsChot:{'2026-12':{luc:Date.parse('2026-12-02'),lh:1000000,gop:{mt:{ga:2000000,gb:300000},tong:2300000},tk:100000,dc:[],uoc:{},ht:[]}},
  chot:hen===undefined?{}:{'2026-12':{luc:1,tong:12500000,bidv:12500000,vi:0,tm:0,mb:0,zp:0,tk:{ds:hen?[{s:'bidv',a:hen}]:[],tong:hen}}}},o||{});
const mo=(o,hen,d)=>{const A=nap({hom:'2027-01-02'}); A.dat(so(o,hen),d||new Date(2026,11,1)); return A.E;};
const TK=E=>E('(s=>[s.gopKH,s.budTK,s.mucTieu,s.vaoTK,s.gop,s.tkCon])(tongKet('+D12+'))');
console.log('1 · Còn phải chuyển = (kế hoạch − đã góp) từng mục tiêu + Tiết kiệm');
let E=mo(); eq(TK(E),[800000,100000,900000,0,0,0],'kế hoạch 2.300.000, đã góp 1.500.000, Tiết kiệm 100.000 → 900.000');
E('ctkHet()'); eq(E('ctkDS'),[{a:900000,s:'bidv'}],'nút Đúng kế hoạch điền 900.000'); ok(E('gopThang('+D12+')')===2300000,'phủ định: kế hoạch góp của tháng vẫn là 2.300.000');
{ E('SRC.forEach(s=>{chotXN[s.id]="y";})'); const h=chu(E('khoiChot()')); if(h.includes('Chuyển vào Tiết kiệm'))ok(/Kế hoạch tiết kiệm 900\.000/.test(h)&&/Đúng kế hoạch 900\.000/.test(h)&&!/2\.400\.000/.test(h),'bước 4 ghi 900.000, không còn 2.400.000',h); else{E('DB.ngayOK={};for(let i=1;i<=31;i++)DB.ngayOK["2026-12-"+String(i).padStart(2,"0")]=1;memoClear()'); const h2=chu(E('khoiChot()')); ok(/Kế hoạch tiết kiệm 900\.000/.test(h2)&&/Đúng kế hoạch 900\.000/.test(h2)&&!/2\.400\.000/.test(h2),'bước 4 ghi 900.000, không còn 2.400.000',h2);} }
const du=so(); du.txns.push(t('2026-12-20','chi',1000000,'ht_khoa','Học đàn đợt 2',{mt:'ga'})); const X=nap({hom:'2027-01-02'}); X.dat(du,new Date(2026,11,1)); eq(X.E('tongKet('+D12+').gopKH'),300000,'phủ định: góp dư 500.000 ở Học đàn không bù cho Du lịch (vẫn còn 300.000)');
E=mo({txns:[t('2026-12-01','thu',5000000,'luong','Lương'),t('2026-12-05','chi',1500000,'ht_khoa','Học đàn đợt 1')]}); eq(TK(E)[0],2300000,'phủ định: khoản chi không đánh dấu góp thì không trừ');
console.log('2 · Tổng kết và tab Mục tiêu chia giống nhau');
E=mo({},900000); eq([TK(E),E('henChia("2026-12")')],[[800000,100000,900000,900000,800000,100000],{mt:{ga:500000,gb:300000},tk:100000}],'chuyển 900.000 = góp 800.000 + Tiết kiệm 100.000 ở cả hai nơi');
eq(E('mucTieuThang(800000,'+D12+').gs.map(x=>[x.g.id,x.can,x.duoc,x.du])'),[['ga',2000000,2000000,true],['gb',300000,300000,true]],'từng mục tiêu: góp đủ kế hoạch');
const h=chu(E('cursor='+D12+';vTongKet(1)')); ok(/✓ Góp mục tiêu tài chính đạt 800\.000 \/ 800\.000/.test(h)&&/✓ Tiết kiệm và đầu tư đạt 100\.000 \/ 100\.000/.test(h)&&!/thiếu/.test(h),'Tổng kết ghi đủ cả hai, không báo thiếu',h);
E=mo({goals:[G[0]]},900000); eq(E('henChia("2026-12")'),{mt:{ga:500000},tk:400000},'phủ định: mục tiêu đã xóa không nhận phần chia');
console.log('3 · Góp chưa đủ thì dồn sang tháng sau');
const CT=e=>e('nsMTDs().filter(m=>m.id!=="__ef").map(m=>[m.id,m.con,m.thang])');
eq(CT(mo({},0,new Date(2027,0,1))),[['ga',4500000,1],['gb',4000000,2]],'không chuyển đồng nào: Học đàn tháng 1 còn thiếu 6.000.000 − 1.500.000 = 4.500.000');
eq(CT(mo({},800000,new Date(2027,0,1))),[['ga',4000000,1],['gb',3700000,2]],'chuyển đủ 800.000: tháng 1 còn thiếu 4.000.000 và 3.700.000');
E=mo({},0,new Date(2027,0,1)); eq(E('gopThang('+D1+')'),8500000,'chưa lập ngân sách tháng 1: mức tự tính 4.500.000 + 4.000.000 (hạn 01 và 02, cách chia cũ giữ nguyên)');
E('DB.txns.push('+JSON.stringify(t('2027-01-02','chi',700000,'ht_khoa','Học đàn',{mt:'ga'}))+');memoClear()'); eq(CT(E)[0],['ga',4500000,1],'góp trong tháng 1 không làm nhảy số còn thiếu từ đầu tháng 1');
console.log('4 · Khối Nhóm vượt hạn mức');
const V=()=>({v:16,batDau:'2026-10-01',opens:{bidv:9000000},budgets:{},rules:{},opts:{},offsets:[],draws:[],debts:[],fixedItems:[],goals:[],nsChot:{},chot:{},
  bm:{'2026-10':{an:1500000,qa:300000,sk:200000,gd:400000},'2026-11':{an:1500000,qa:300000,sk:200000,gd:400000},'2026-12':{an:1500000,qa:300000,sk:200000,gd:400000}},
  txns:[t('2026-10-01','thu',9000000,'luong','Lương'),t('2026-10-09','chi',700000,'sk','Khám'),t('2026-10-14','chi',1100000,'gd','Quà'),t('2026-10-18','chi',1300000,'qa','Áo'),t('2026-11-12','chi',600000,'gd','Biếu'),t('2026-11-15','chi',1840000,'an_ngoai','Ăn'),t('2026-11-05','chi',250000,'sk','Thuốc')],
  traDan:{an:{tu:'2026-12',n:2,ky:170000},qa:{tu:'2026-12',n:4,ky:175000},gd:{tu:'2026-12',n:3,ky:300000}}});
const B=nap({hom:'2026-12-20'}); B.dat(V(),new Date(2026,10,1)); E=B.E; const N='nvDs(new Date(2026,10,1))';
eq(E(N+'.map(x=>[x.g.id,x.vuot,x.don,x.phai,x.tru])'),[['gd',600000,300000,900000,300000],['qa',0,700000,700000,175000],['sk',250000,300000,550000,200000],['an',340000,0,340000,170000]],'đủ bốn nhóm: hạn mức dùng được bằng 0 (Gia đình, Sức khỏe) và nhóm chỉ còn dồn (Quần áo)');
eq(E(N+'.map(x=>[x.uoc,x.lich])'),[[false,[300000,300000,300000]],[false,[175000,175000,175000,175000]],[true,[200000,200000,150000]],[false,[170000,170000]]],'lịch theo số kỳ đã chọn; nhóm chưa chọn kỳ là ước tính');
ok(E(N+'.every(x=>x.vuot===Math.max(0,x.chi-x.hm)&&x.lich.reduce((s,a)=>s+a,0)===x.phai)'),'vượt = đã chi − hạn mức dùng được; cộng lịch = phải trừ');
const k=chu(E('khoiNhomVuot(new Date(2026,10,1))')); ok(/4 nhóm/.test(k)&&/Tổng phải trừ 2\.490\.000/.test(k)&&/Trừ vào tháng 12 845\.000/.test(k)&&/Dồn sang các tháng sau 1\.645\.000 Tháng 1 845\.000 Tháng 2 625\.000 Tháng 3 175\.000/.test(k),'2.490.000 = trừ tháng 12 845.000 + dồn 1.645.000',k);
ok(!/tổng cộng −/.test(k)&&!/NaN|undefined/.test(k),'phủ định: không còn dòng tổng sai nghĩa');
{const v=V(); v.bm['2026-12'].qa=0; B.dat(v,new Date(2026,10,1)); ok(/Dồn sang các tháng sau 1\.820\.000 .*Chưa có hạn mức để trừ 700\.000/.test(chu(E('khoiNhomVuot(new Date(2026,10,1))'))),'nhóm tháng sau không có hạn mức: ghi riêng, tổng vẫn khớp');}
{const v=V(); v.txns=v.txns.slice(0,1); B.dat(v,new Date(2026,10,1)); eq(E('khoiNhomVuot(new Date(2026,10,1))'),'','phủ định: không nhóm nào vượt thì không có khối');}
process.exit(loi?1:0);
