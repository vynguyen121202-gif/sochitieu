/* Đợt 16 (Vy duyệt 07/12/2026): đổi nhóm của một khoản cố định chỉ áp dụng từ tháng đang mở. Nhóm cũ lưu ở
   it.nhomCu=[{den,code}], các tháng ≤ den vẫn tính theo nhóm cũ → tháng đã qua không tự đổi số (trước đây đổi Học phí
   yoga Làm đẹp → Sức khỏe làm Làm đẹp tự vượt ở các tháng đã chốt). Số liệu là số GIẢ (kho công khai). */
const fs=require('fs'), path=require('path'), vm=require('vm');
let code=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
code=code.slice(0,code.indexOf("try{\n  const mf="));
code+=`
globalThis.__set=(db,cur)=>{DB=db;cursor=cur;tab='home';open={};msg='';pending=null;NS=null;nsHop=null;bTab='plan';memoClear();};
globalThis.__E=s=>eval(s);`;
let HOM='2026-12-07';
const R=Date, FD=class extends R{constructor(...a){if(!a.length)super(HOM+'T10:00:00');else super(...a);}
  static now(){return new R(HOM+'T10:00:00').getTime();}};
const kho={};
const mkEl=()=>({innerHTML:'',querySelector:()=>null,scrollIntoView(){},appendChild(){},click(){},remove(){},style:{},dataset:{},value:'',checked:false,
  setAttribute(){},getAttribute(){return '0';},classList:{toggle(){},add(){},remove(){},contains(){return false;}}});
const els={}, el0=mkEl();
const ctx={console,Intl,Date:FD,Math,JSON,Object,Array,String,Number,Set,isNaN,parseInt,parseFloat,
  setTimeout:()=>0,clearTimeout(){},requestAnimationFrame:()=>0,
  localStorage:{getItem:k=>k in kho?kho[k]:null,setItem(k,v){kho[k]=String(v);},removeItem(k){delete kho[k];}},navigator:{},
  Blob:function(){},File:function(){},URL:{createObjectURL:()=>'x',revokeObjectURL(){}},confirm:()=>true,prompt:()=>null,
  document:{getElementById:id=>els[id]||(els[id]=mkEl()),createElement:()=>mkEl(),querySelector:()=>null,querySelectorAll:()=>[],head:el0,body:el0,documentElement:el0}};
ctx.window=ctx; ctx.globalThis=ctx;
ctx.window.matchMedia=()=>({matches:false,addEventListener(){},addListener(){}});
ctx.window.scrollTo=()=>{}; ctx.window.scrollBy=()=>{}; ctx.window.scrollY=0;
vm.createContext(ctx); vm.runInContext(code,ctx,{filename:'app.js'});
const E=ctx.__E;
let loi=0;
const ok=(dk,t,them)=>{if(dk)console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+(them?'\n      → '+them:''));}};
const eq=(a,b,t)=>ok(JSON.stringify(a)===JSON.stringify(b),t,'được '+JSON.stringify(a)+', cần '+JSON.stringify(b));
let nid=1;
const tx=(d,a,c,n,them)=>Object.assign({id:nid++,d,t:'chi',a,c,s:'bidv',n:n||c},them||{});
const D=(y,m)=>`new Date(${y},${m},1)`, T10=D(2026,9), T11=D(2026,10), T12=D(2026,11), T1=D(2027,0);
/* Học phí bơi 400.000, mã tài khoản 999888, đặt ở Làm đẹp. Tháng 10, 11 giao dịch ở Làm đẹp; tháng 12 Vy ghi sang Sức khỏe. */
const so=()=>({v:15,txns:[
    tx('2026-10-08',400000,'ld','Học phí bơi T10',{p:'999888'}),tx('2026-10-12',100000,'ld','Son'),
    tx('2026-11-08',400000,'ld','Học phí bơi T11',{p:'999888'}),tx('2026-11-12',100000,'ld','Kem'),
    tx('2026-12-07',400000,'sk','Học phí bơi T12',{p:'999888'}),
    {id:nid++,d:'2026-10-01',t:'thu',a:9000000,c:'luong',s:'bidv',n:'Lương'}],
  debts:[],budgets:{ld:100000,sk:100000},bm:{},goals:[],
  fixedItems:[{id:'fboi',name:'Học phí bơi',a:400000,code:'ld',day:0,mp:'999888',ma:1}],
  roll:{},offsets:[],draws:[],income:9000000,rules:{},opens:{bidv:1000000,vi:0,tm:0},checks:{},opts:{},chainOK:{},goalPlan:{mode:'auto',a:0},
  payDays:{k1:[5,10],k2:[15,25]},ngayOK:{},chot:{},chotLS:[],nsChot:{},lichThu:{},batDau:'2026-10-01',spl:[]});
const nap=(db,cur)=>{try{E('migrate')(db);}catch(e){} ctx.__set(db,cur||new Date(2026,11,1)); return db;};
const sua=(code)=>{E("fxEdit='fboi';fxCode='"+code+"';fxAmt=true");
  E("document.getElementById('fxn').value='Học phí bơi'");E("document.getElementById('fxa').value='400000'");
  E("document.getElementById('fxd').value=''");E("document.getElementById('fxm').value='999888'");E('saveFixed()');E('memoClear()');};

console.log('Trước khi đổi nhóm');
let db=nap(so());
eq(E(`fixedPaid(fixedItems()[0],${T12}).tien`),0,'tháng 12 khoản ở Sức khỏe, khoản cố định ở Làm đẹp → chưa nhận (đúng lỗi Vy gặp)');
eq(E(`noVuot('sk',${T1})`),300000,'Sức khỏe tháng 12 bị tính vượt 300.000');
eq(E(`fixedOfGroup('ld',${T12}).left`),400000,'Làm đẹp tháng 12 vẫn giữ chỗ 400.000 "chưa trả"');

console.log('Đổi khoản cố định sang Sức khỏe (hôm nay 07/12)');
sua('sk');
const it=db.fixedItems[0];
eq(it.code,'sk','nhóm mới: Sức khỏe');
eq(it.nhomCu,[{den:'2026-11',code:'ld'}],'nhóm cũ Làm đẹp giữ tới hết tháng 11');
eq([E(`codeOf(fixedItems()[0],${T10})`),E(`codeOf(fixedItems()[0],${T11})`),E(`codeOf(fixedItems()[0],${T12})`),E(`codeOf(fixedItems()[0],'2026-11-30')`)],['ld','ld','sk','ld'],'codeOf theo tháng (cả chuỗi ngày)');
eq([E(`avail('ld',${T10})`),E(`avail('ld',${T11})`)],[500000,500000],'tháng 10, 11 Làm đẹp: hạn mức 100.000 + cố định 400.000 như cũ');
eq([E(`noVuot('ld',${T11})`),E(`noVuot('ld',${T12})`),E(`noVuot('ld',${T1})`)],[0,0,0],'Làm đẹp không tự vượt ở tháng đã qua');
eq([E(`fixedOfGroup('ld',${T11}).da`),E(`fixedOfGroup('sk',${T11}).plan`)],[400000,0],'tháng 11: cố định vẫn ở Làm đẹp, Sức khỏe không có cố định');
eq(E(`fixedPaid(fixedItems()[0],${T12}).tien`),400000,'tháng 12: tự nhận khoản ở Sức khỏe');
eq([E(`avail('sk',${T12})`),E(`spentOf('sk',${T12})`),E(`noVuot('sk',${T1})`)],[500000,400000,0],'Sức khỏe tháng 12: hạn mức 100.000 + cố định 400.000, không vượt');
eq([E(`avail('ld',${T12})`),E(`fixedOfGroup('ld',${T12}).left`)],[100000,0],'Làm đẹp tháng 12 bỏ phần giữ chỗ 400.000');
eq(E(`thanhKhoan(${T12}).cdLeft`),0,'không còn cố định chưa trả trong Số tiền còn lại được dùng để chi');
E('cursor=new Date(2026,10,1)'); E('memoClear()');
ok(E(`dongCoDinh(fixedItems()[0])`).includes('Làm đẹp'),'xem tháng 11: dòng cố định ghi Làm đẹp');
E('cursor=new Date(2026,11,1)'); E('memoClear()');
ok(E(`dongCoDinh(fixedItems()[0])`).includes('Sức khỏe'),'xem tháng 12: dòng cố định ghi Sức khỏe');

console.log('Sửa lần nữa trong cùng tháng');
sua('hd'); 
eq(db.fixedItems[0].nhomCu,[{den:'2026-11',code:'ld'}],'không thêm mốc thứ hai: tháng 11 về trước vẫn Làm đẹp');
sua('sk');
eq(db.fixedItems[0].nhomCu.length,1,'đổi lại Sức khỏe: vẫn một mốc');
E("fxEdit='fboi';fxCode='sk';fxAmt=true"); E("document.getElementById('fxa').value='450000'"); E('saveFixed()');
eq(db.fixedItems[0].nhomCu.length,1,'chỉ đổi số tiền: không thêm mốc');

console.log('Phép kiểm ngược: bỏ nhomCu (kiểu đổi cũ)');
db=nap(so()); db.fixedItems[0].code='sk'; E('memoClear()');
eq(E(`noVuot('ld',${T11})`),400000,'không có nhóm cũ thì Làm đẹp tháng 10 tự vượt 400.000 — chứng tỏ bài kiểm tra bắt được lỗi');

console.log(loi?'\n✗ '+loi+' điểm hỏng':'\n✓ Đợt 16 đạt hết');
process.exitCode=loi?1:0;
