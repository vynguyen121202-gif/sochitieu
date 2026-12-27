/* Đợt 37 (v=83): phần Vy góp quỹ phòng không hiện thành Đã thu / Đã chi riêng khi xổ ZaloPay; vẫn ở danh sách góp quỹ và (3) Thực chi. Số và tên đều GIẢ. */
const nap=require('./nap-app.js'); let loi=0;
const ok=(dk,t,them)=>{if(dk)console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+(them?'\n      → '+them:''));}};
const eq=(a,b,t)=>ok(JSON.stringify(a)===JSON.stringify(b),t,'được '+JSON.stringify(a)+', cần '+JSON.stringify(b));
const chu=s=>s.replace(/<[^>]+>/g,' ').replace(/\u00a0/g,' ').replace(/\s+/g,' ');
let n=0; const t=(d,k,a,o)=>Object.assign({id:Date.parse('2026-12-01T09:00:00')+(++n),d,t:k,a,c:'',s:'bidv',n:'x'},o||{});
const D='new Date(2026,11,1)', A=nap({hom:'2026-12-20'}), E=A.E;
/* giữ hộ 1.000.000 (người A 600.000, người B 400.000), Vy góp 300.000 → chuyển 1.300.000 sang ZaloPay */
const gop=(d,a,qn)=>t(d,'thu',a,{c:'divay',quy:1,qn});
const cap=vq=>[t('2026-12-15','chi',300000,Object.assign({c:'gd',s:'zp',n:'Vy góp quỹ phòng',dcId:'dcq'},vq?{vq:1}:{})),
  t('2026-12-15','thu',300000,Object.assign({c:'divay',s:'zp',n:'Quỹ phòng nhận phần Vy góp',quy:1,qn:'Vy'},vq?{vq:1}:{}))];
const mo=them=>{const tx=[t('2026-12-01','thu',5000000,{c:'luong'}),gop('2026-12-05',600000,'Người A'),gop('2026-12-06',400000,'Người B'),
    t('2026-12-15','mv',1300000,{s:'bidv',s2:'zp',n:'Nạp ví ZaloPay'})].concat(them||[]);
  A.dat({v:16,batDau:'2026-12-01',opens:{bidv:2000000},budgets:{},rules:{},opts:{},offsets:[],draws:[],fixedItems:[],goals:[],bm:{},nsChot:{},chot:{},txns:tx,
    debts:tx.filter(x=>x.quy===1).map((x,i)=>({id:'dq'+i,name:x.qn,nguoi:x.qn,kind:'no',mode:'quy',principal:x.a,start:x.d,gd:String(x.id)}))},new Date(2026,11,1));};
const zp=()=>{const f=E("nguonThang("+D+",'zp')"); return [f.dau,f.vao,f.ra,f.cuoi,f.ds.length];};
const quy=()=>chu(E('khoiQuy()'));
const dangZP=()=>{const h=quy(), i=h.indexOf('Đang ở ZaloPay'); return h.slice(i,h.indexOf('Chưa chuyển',i));};
console.log('1 · Xổ ZaloPay');
mo(cap(1)); eq(zp(),[0,1300000,0,1300000,1],'ZaloPay: Đã thu 1.300.000 (một lần nạp), Đã chi 0, số dư 1.300.000');
eq(E('balances().zp'),1300000,'số dư ZaloPay không đổi');
ok(!/Vy góp/.test(dangZP())&&/1 khoản 1\.300\.000/.test(dangZP()),'khối quỹ, dòng Đang ở ZaloPay: chỉ lần nạp 1.300.000',dangZP());
mo(cap(0)); eq(zp(),[0,1300000,0,1300000,1],'cặp ghi trước v=83 (chưa có vq) cũng không hiện');
console.log('2 · Vẫn tính như mọi người');
mo(cap(1)); ok(/Đã góp 3 người 1\.300\.000/.test(quy())&&/ Vy 1 lần 300\.000/.test(quy()),'danh sách góp quỹ có Vy 300.000 cạnh người A, người B',quy().slice(0,300));
eq(E('quyGiu()'),1300000,'quỹ NET 1.300.000 = ZaloPay, chưa chuyển 0'); eq(E('quyChua()'),0,'chưa chuyển sang ZaloPay = 0');
eq(E('bangTien('+D+').tongRa'),300000,'(3) Thực chi vẫn có đúng 300.000 Vy góp');
console.log('3 · Phủ định');
mo(); eq(zp(),[0,1300000,0,1300000,1],'không có phần Vy góp: như cũ');
mo([t('2026-12-16','chi',50000,{c:'gd',s:'zp',n:'Nước uống'})]); eq(zp(),[0,1300000,50000,1250000,2],'khoản chi khác từ ZaloPay vẫn hiện ở Đã chi');
mo([gop('2026-12-16',200000,'Người C'),t('2026-12-16','mv',200000,{s:'bidv',s2:'zp',n:'Nạp ví ZaloPay'})].map(x=>(x.s2==='zp'||(x.s='zp'),x)));
eq(zp(),[0,1700000,0,1700000,3],'người khác góp thẳng vào ZaloPay vẫn hiện ở Đã thu');
mo([t('2026-12-16','chi',300000,{c:'gd',s:'bidv',n:'Vy góp quỹ phòng',dcId:'dcq'})]); eq(E("nguonThang("+D+",'bidv')").ds.some(o=>o.t.n==='Vy góp quỹ phòng'),true,'khoản cùng tên nhưng từ BIDV: vẫn hiện ở BIDV');
process.exit(loi?1:0);
