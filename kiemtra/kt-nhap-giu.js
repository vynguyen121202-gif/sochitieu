/* Vy 30/11/2026, tab Nhập:
   1. Cùng ngày, cùng số tiền, cùng người nhưng KHÁC GIỜ → app tự bỏ mất một khoản. Phải ghi đủ.
      (Dòng A.I chép lặp y hệt — không khác giờ, không khác số dư — vẫn chỉ lấy một.)
   2. Nhóm "Gia đình & hiếu hỉ" → "Gia đình & Mối quan hệ XH", thêm mục Anh em (gd_ae).
   3. Màn Kiểm tra chưa bấm Lưu được giữ lại khi thoát app (bộ nhớ trình duyệt, không phải sổ).
   Số liệu là số GIẢ (kho công khai). */
const fs=require('fs'), path=require('path'), vm=require('vm');
let code=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
code=code.slice(0,code.indexOf("try{\n  const mf="));
code+=`
globalThis.__set=(db,cur)=>{DB=db;cursor=cur;tab='add';open={};msg='';pending=null;splCho=[];nhapLuc=0;danNhap='';memoClear();};
globalThis.__f={doPaste,commit,vImport,boNhap,layNhap,giuDan,groupOf,labelOf,codeList,render};
globalThis.__pd=()=>pending;globalThis.__luc=()=>nhapLuc;globalThis.__dan=()=>danNhap;
globalThis.__xoaPd=()=>{pending=null;splCho=[];nhapLuc=0;danNhap='';};
globalThis.__db=()=>DB;`;
const HOM='2026-11-30';
const R=Date, FD=class extends R{constructor(...a){if(!a.length)super(HOM+'T10:00:00');else super(...a);}
  static now(){return new R(HOM+'T10:00:00').getTime();}};
const kho={};
const LS={getItem:k=>k in kho?kho[k]:null,setItem:(k,v)=>{kho[k]=String(v);},removeItem:k=>{delete kho[k];}};
const el0={innerHTML:'',scrollIntoView(){},appendChild(){},click(){},remove(){},style:{},dataset:{},value:''};
const ctx={console,Intl,Date:FD,Math,JSON,Object,Array,String,Number,isNaN,parseInt,parseFloat,
  setTimeout:()=>0,clearTimeout(){},localStorage:LS,navigator:{},
  Blob:function(){},File:function(){},URL:{createObjectURL:()=>'x',revokeObjectURL(){}},confirm:()=>true,prompt:()=>null,
  document:{getElementById:id=>el0,createElement:()=>el0,querySelector:()=>null,querySelectorAll:()=>[],head:el0,body:el0,documentElement:el0}};
ctx.window=ctx; ctx.globalThis=ctx;
ctx.window.matchMedia=()=>({matches:false,addEventListener(){},addListener(){}});
ctx.window.scrollTo=()=>{}; ctx.window.scrollBy=()=>{}; ctx.window.scrollY=0;
vm.createContext(ctx); vm.runInContext(code,ctx,{filename:'app.js'});
const F=ctx.__f;
let loi=0;
const ok=(dk,t,them)=>{if(dk)console.log('  ✓ '+t);else{loi++;console.log('  ✗ '+t+(them?'\n      → '+them:''));}};
const eq=(a,b,t)=>ok(JSON.stringify(a)===JSON.stringify(b),t,'được '+JSON.stringify(a)+', cần '+JSON.stringify(b));
const T11=new Date(2026,10,1);
const so=()=>({v:15,txns:[
    {id:1,d:'2026-11-01',t:'thu',a:9000000,c:'luong',s:'bidv',n:'Lương'},
    {id:2,d:'2026-11-29',tm:'09:10',t:'chi',a:15000,c:'an',s:'bidv',n:'Trà lài',p:'555000111',b:4985000}],
  debts:[],budgets:{},bm:{},goals:[],fixedItems:[],roll:{},offsets:[],draws:[],income:0,rules:{},
  opens:{bidv:0,vi:0,tm:0},checks:{},opts:{},chainOK:{},goalPlan:{},payDays:{k1:[5,10],k2:[15,25]},
  ngayOK:{},chot:{},chotLS:[],nsChot:{},lichThu:{},batDau:'2026-11-01'});
const dan=s=>{el0.value=s; F.doPaste(); el0.value='';};

console.log('\nA · Cùng ngày, cùng số tiền, cùng người, KHÁC GIỜ → ghi đủ');
let db=so(); ctx.__set(db,T11);
dan(`2026-11-30 08:05 | bidv | chi | 15000 | Trà lài | an | 4970000 | 555000111
2026-11-30 14:40 | bidv | chi | 15000 | Trà lài | an | 4955000 | 555000111`);
eq(ctx.__pd().length,2,'hai lần trà lài 15.000 cùng ngày (08:05 và 14:40) → cả hai vào màn kiểm tra');
ok(ctx.__pd().every(t=>t.keep&&!t.dup),'cả hai đều được chọn, không bị đánh "đã có trong sổ"');
dan(`2026-11-30 08:05 | vi | chi | 20000 | Bánh mì | an |  |
2026-11-30 17:30 | vi | chi | 20000 | Bánh mì | an |  | `);
eq(ctx.__pd().length,2,'không có số dư, chỉ khác giờ (ví) → vẫn đủ hai');
dan(`2026-11-30 08:05 | bidv | chi | 15000 | Trà lài | an | 4970000 | 555000111
2026-11-30 08:05 | bidv | chi | 15000 | Trà lài | an | 4970000 | 555000111`);
eq(ctx.__pd().length,1,'A.I chép lặp y hệt (cùng giờ, cùng số dư) → chỉ lấy một');
dan(`2026-11-29 15:20 | bidv | chi | 15000 | Trà lài | an | 4970000 | 555000111`);
ok(!ctx.__pd()[0].dup&&ctx.__pd()[0].keep,'sổ đã có trà lài 29/11 09:10; dán khoản 29/11 15:20 → KHOẢN MỚI, được chọn');
dan(`2026-11-29 09:10 | bidv | chi | 15000 | Trà lài | an | 4985000 | 555000111`);
ok(ctx.__pd()[0].dup&&!ctx.__pd()[0].keep,'dán lại đúng khoản 29/11 09:10 cùng số dư → "đã có trong sổ", bỏ chọn sẵn');
F.commit(); db=ctx.__db();
dan(`2026-11-30 08:05 | bidv | chi | 15000 | Trà lài | an | 4970000 | 555000111
2026-11-30 14:40 | bidv | chi | 15000 | Trà lài | an | 4955000 | 555000111`);
F.commit(); db=ctx.__db();
eq(db.txns.filter(t=>t.d==='2026-11-30'&&t.a===15000).length,2,'bấm Lưu → sổ có đủ hai khoản 15.000 ngày 30/11');

console.log('\nB · Nhóm Gia đình & Mối quan hệ XH, thêm mục Anh em');
eq(F.groupOf('gd_ae').n,'Gia đình & Mối quan hệ XH','tên nhóm mới');
eq([F.groupOf('gd_ae').id,F.labelOf('gd_ae')],['gd','Anh em'],'gd_ae = Gia đình › Anh em');
ok(F.codeList('chi').includes('gd_ae=Gia đình & Mối quan hệ XH › Anh em'),'câu lệnh A.I có mã gd_ae');
ok(!F.codeList('chi').includes('hiếu hỉ'),'không còn chữ "hiếu hỉ" trong câu lệnh A.I');
eq(F.labelOf('gd_bome'),'Biếu bố mẹ','mã cũ giữ nguyên (gd_bome vẫn là Biếu bố mẹ)');

console.log('\nC · Màn Kiểm tra chưa Lưu được giữ khi thoát app');
db=so(); ctx.__set(db,T11); delete kho['sochi:nhap']; delete kho['sochi:dan'];
F.giuDan('2026-11-30 08:05 | bidv | chi | 15000 | Trà lài');
eq(kho['sochi:dan'],'2026-11-30 08:05 | bidv | chi | 15000 | Trà lài','chữ đang dán (chưa bấm Đọc) được giữ');
ctx.__xoaPd(); F.layNhap();
ok(ctx.__dan().includes('Trà lài'),'mở lại app: ô dán còn nguyên chữ');
dan(`2026-11-30 08:05 | bidv | chi | 15000 | Trà lài | an | 4970000 | 555000111
2026-11-30 09:00 | bidv | chi | 50000 | Cửa hàng lạ |  | 4920000 | `);
ctx.__pd()[1].n='Đã sửa tên'; F.render();
ok(!!kho['sochi:nhap'],'màn kiểm tra đang mở → bản dở nằm trong bộ nhớ máy');
ctx.__xoaPd(); F.layNhap();
eq(ctx.__pd()&&ctx.__pd().length,2,'mở lại app: màn kiểm tra còn 2 dòng');
eq(ctx.__pd()[1].n,'Đã sửa tên','phần Vy đã sửa (tên) vẫn còn');
ok(ctx.__luc()>0&&F.vImport().includes('Bản kiểm tra dở từ 10:00 30/11 — app đã giữ lại, chưa ghi vào sổ.'),'màn kiểm tra ghi "Bản kiểm tra dở từ 10:00 30/11"');
ok(!ctx.__db().txns.some(t=>t.d==='2026-11-30'),'bản dở KHÔNG vào sổ');
F.boNhap();
ok(!kho['sochi:nhap'],'bấm Quay lại → bỏ bản dở');
ok(!!kho['sochi:dan'],'… nhưng chữ đã dán vẫn còn để sửa rồi đọc lại');
dan(`2026-11-30 08:05 | bidv | chi | 15000 | Trà lài | an | 4970000 | 555000111`);
ok(!F.vImport().includes('Bản kiểm tra dở'),'vừa dán xong (không phải khôi phục) → không ghi dòng "bản dở"');
F.commit();
ok(!kho['sochi:nhap']&&!kho['sochi:dan'],'bấm Lưu → xóa cả bản dở lẫn chữ đã dán');
ctx.__xoaPd(); F.layNhap();
ok(!ctx.__pd(),'mở lại sau khi Lưu → không khôi phục gì');

console.log('\n'+(loi?'✗ '+loi+' LỖI':'✓ ĐẠT HẾT'));
process.exit(loi?1:0);
