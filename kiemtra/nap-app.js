/* Nạp app.js dưới Node để lấy số — dùng chung, đỡ chép lại khung giả lập mỗi phiên.
   KHÔNG phải bài kiểm tra (chay-tat-ca.js không chạy file này) và KHÔNG chứa số liệu thật: sổ được đọc lúc chạy.

   Dùng trong script tạm (để NGOÀI thư mục dự án):
     const {E,dat,M}=require('d:/.claude/Website Sổ chi tiêu/kiemtra/nap-app.js')({hom:'2026-12-06'});
     dat('d:/.claude/Website Sổ chi tiêu/so-chi-tieu-2026-12-06.json', new Date(2026,11,1));   // sổ thật, tháng đang xem
     console.log(M(E("noVuot('gd',new Date(2026,11,1))")));
   E(chuỗi) chạy biểu thức bên trong app (hằng module như HM_KHONG_TT chỉ với được qua E).
   dat(đường dẫn | đối tượng sổ, ngày đang xem) — có migrate. hom: ngày "hôm nay" giả (mặc định hôm nay thật). */
const fs=require('fs'), path=require('path'), vm=require('vm');
module.exports=function(o){
  o=o||{};
  let code=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
  code=code.slice(0,code.indexOf("try{\n  const mf="));
  code+=`
globalThis.__set=(db,cur)=>{DB=db;cursor=cur;tab='home';open={};msg='';pending=null;NS=null;nsG=null;nsHop=null;bTab='plan';memoClear();};
globalThis.__E=s=>eval(s);`;
  const HOM=o.hom||new Date().toISOString().slice(0,10);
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
  const dat=(so,cur)=>{let db=typeof so==='string'?JSON.parse(fs.readFileSync(so,'utf8')):so; db=db.db||db;
    try{E('migrate')(db);}catch(e){} ctx.__set(db,cur||new FD()); return db;};
  const M=n=>Math.round(n).toLocaleString('vi-VN');
  return {E,ctx,dat,M};
};
