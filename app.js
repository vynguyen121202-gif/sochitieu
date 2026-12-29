/* ==================== CÂY NHÓM — mã cố định vĩnh viễn ==================== */
const GROUPS=[
 {id:'an', k:'chi', n:'Ăn uống', c:'#C0766B', subs:[['an_sang','Ăn sáng'],['an_ngoai','Ăn ngoài'],['an_cafe','Cà phê, trà chiều']]},
 {id:'cho',sn:'Chợ, siêu thị', k:'chi', n:'Chợ & siêu thị', c:'#7E9455', subs:[['cho_vat','Ăn vặt'],['cho_giavi','Gia vị'],['cho_mi','Mì gói']]},
 {id:'di', k:'chi', n:'Di chuyển', c:'#5F86AE', subs:[['di_xang','Xăng xe'],['di_grab','Grab, taxi'],['di_guixe','Gửi xe'],['di_suaxe','Sửa xe'],['di_ve','Vé xe, vé máy bay']]},
 {id:'hd', sn:'Hóa đơn', k:'chi', n:'Hóa đơn & tiện ích', c:'#5C87C4', subs:[['hd_dt','Điện thoại'],['hd_ai','A.I'],['hd_phi','Phí ngân hàng, rút tiền']]},
 {id:'qa', sn:'Quần áo', k:'chi', n:'Quần áo & giày dép', c:'#8E76AB', subs:[['qa_ao','Quần áo'],['qa_giay','Giày dép'],['qa_tui','Túi xách, phụ kiện']]},
 {id:'gdu',sn:'Gia dụng', k:'chi', n:'Đồ gia dụng', c:'#71809A', subs:[]},
 {id:'ld', sn:'Làm đẹp', k:'chi', n:'Làm đẹp & chăm sóc bản thân', c:'#B4709A', subs:[]},
 {id:'sk', k:'chi', n:'Sức khỏe', c:'#C07470', subs:[['sk_thuoc','Thuốc'],['sk_tpcn','Thực phẩm chức năng'],['sk_kham','Khám bệnh']]},
 {id:'gt', k:'chi', n:'Giải trí', c:'#C08F4E', subs:[['gt_dichoi','Đi chơi, du lịch'],['gt_phim','Phim, sách, game'],['gt_ban','Đi ăn với bạn bè']]},
 {id:'gd', sn:'Gia đình', k:'chi', n:'Gia đình & Mối quan hệ XH', c:'#A96A58', subs:[['gd_bome','Biếu bố mẹ'],['gd_ae','Anh em'],['gd_cuoi','Cưới hỏi'],['gd_ma','Ma chay'],['gd_qua','Quà tặng'],['gd_sn','Sinh nhật']]},
 {id:'ht', k:'chi', n:'Học tập', c:'#7A9470', subs:[['ht_khoa','Khóa học'],['ht_sach','Sách'],['ht_thi','Thi chứng chỉ']]},
 {id:'tk', sn:'Tiết kiệm', k:'chi', n:'Tiết kiệm & đầu tư (tiền nhàn rỗi)', c:'#47897A', subs:[['tk_gui','Gửi tiết kiệm'],['tk_vang','Mua vàng']]},
 {id:'tt',  k:'chi', n:'Từ thiện', c:'#9A6B95', subs:[]},
 {id:'muon',sn:'Cho mượn', k:'chi',n:'Cho mượn', c:'#97885F', subs:[['muon_ung','Ứng trước']]},
 {id:'trano',sn:'Trả nợ', k:'chi',n:'Trả nợ', c:'#8A7D6C', subs:[['trano_cn','Trả nợ cá nhân'],['trano_gop','Trả góp']]},
 {id:'luong', k:'thu', n:'Lương', c:'#56937F', subs:[]},
 {id:'thuong',sn:'Thưởng', k:'thu', n:'Thưởng', c:'#7E9E6A', subs:[['thuong_tet','Thưởng lễ Tết'],['thuong_hq','Thưởng hiệu quả']]},
 {id:'thuno', sn:'Thu nợ', k:'thu', n:'Thu nợ', c:'#97885F', subs:[['thuno_ung','Nhận lại tiền ứng']]},
 {id:'divay', sn:'Đi vay', k:'thu', n:'Đi vay', c:'#B4709A', subs:[]},
 {id:'tkhac', sn:'Thu khác', k:'thu', n:'Thu khác', c:'#8794A0', subs:[['tkhac_hoan','Hoàn tiền'],['tkhac_ban','Bán đồ cũ'],['tkhac_cho','Người nhà cho'],['tkhac_lai','Lãi tiết kiệm, cổ tức']]}
];
/* MB, ZaloPay (Vy duyệt 14/12/2026): tiền ĐỂ RIÊNG — KHÔNG tính vào tiền chi được.
   MB giữ tiền mục tiêu, Quỹ dự phòng và Tiết kiệm & Đầu tư; ZaloPay chỉ giữ tiền quỹ phòng PCN (tiền của phòng, Vy giữ hộ). */
const SRC=[{id:'bidv',n:'BIDV'},{id:'vi',n:'Ví MoMo'},{id:'tm',n:'Tiền mặt'},{id:'mb',n:'MB',de:1},{id:'zp',n:'ZaloPay',de:1}];
const SRC_TIEU=SRC.filter(x=>!x.de);
const laDe=id=>id==='mb';   /* chỉ MB là tiền để dành của Vy */
const moNguon=()=>{const o={}; SRC.forEach(x=>{o[x.id]=+((DB.opens||{})[x.id])||0;}); return o;};
const srcOf=id=>SRC.find(s=>s.id===id)||SRC[0];
const NOGROUP={id:'',n:'Chưa chọn nhóm',c:'var(--ink-3)',subs:[],k:'chi'};
function groupOf(code){
  if(!code)return NOGROUP;
  return GROUPS.find(g=>g.id===code||g.subs.some(s=>s[0]===code))||NOGROUP;
}
function labelOf(code){
  const g=groupOf(code); if(!code)return g.n;
  const s=g.subs.find(x=>x[0]===code);
  return s?s[1]:g.n;
}
const validCode=(code,kind)=>{const g=groupOf(code);return !!code&&g.id&&(!kind||g.k===kind);};

const KEY='sochi:data';
/* phiên bản = đúng số ?v=N của app.js đang chạy (index.html), để Vy nhìn là biết điện thoại đã lên bản mới chưa.
   Nhãn cố định '17.4' cũ không bao giờ được cập nhật nên từng làm Vy tưởng app chưa lên bản mới. */
const VERSION=(()=>{try{const s=document.querySelector('script[src*="app.js"]');
  const m=s&&/[?&]v=(\d+)/.exec(s.getAttribute('src')||''); return m?m[1]:'?';}catch(e){return '?';}})();
let DB={txns:[],debts:[],budgets:{},bm:{},goals:[],fixedItems:[],roll:{},offsets:[],draws:[],income:0,rules:{},opens:{bidv:0,vi:0,tm:0,mb:0,zp:0},checks:{},opts:{ab:'off'},chainOK:{},chot:{},efTarget:0,goalPlan:{mode:'auto',a:0},payDays:{k1:[5,10],k2:[15,25]},lastBackup:0,v:5};
let tab='home', cursor=new Date(), pending=null, msg='', msgType='err', open={};

/* ==================== tiện ích ==================== */
const money=n=>new Intl.NumberFormat('vi-VN').format(Math.round(n));
const short=n=>{const g=n<0?'-':'';n=Math.abs(n);
  return g+(n>=1e9?(n/1e9).toFixed(n%1e9?1:0)+' tỷ':n>=1e6?(n/1e6).toFixed(n>=1e7?0:1)+' tr':n>=1e3?Math.round(n/1e3)+'k':String(Math.round(n)));};
const ym=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
const iso=d=>ym(d)+'-'+String(d.getDate()).padStart(2,'0');
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const MONTH=m=>'Tháng '+(m+1);
const daysIn=d=>new Date(d.getFullYear(),d.getMonth()+1,0).getDate();
const noAccent=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
function merchantKey(s){
  return noAccent(s).replace(/[^a-z0-9\s]/g,' ').replace(/\d+/g,' ').replace(/\s+/g,' ').trim()
    .split(' ').filter(w=>w.length>1).slice(0,4).join(' ');
}
const fid=t=>t.d+'|'+t.a+'|'+(t.p||merchantKey(t.n0||t.n).slice(0,24));
const ddmm=s=>String(s).slice(8,10)+'/'+String(s).slice(5,7);
/* ---- Ô nhập ngày kiểu Việt Nam dd/mm/yy — mọi ô ngày trong app dùng chung ----
   Chỉ cần gõ số, app tự chèn dấu "/". Ngày bắt đầu bằng 4-9 thì chắc chắn là ngày
   một chữ số (7 -> 07); tháng bắt đầu bằng 2-9 cũng vậy. Bỏ năm thì:
   hướng "toi" (ngày hẹn thu/trả) lấy lần gần nhất CHƯA qua, hướng "qua" (ngày giao
   dịch) lấy lần gần nhất ĐÃ qua. Sổ vẫn lưu YYYY-MM-DD, chỉ cách gõ và cách hiện đổi. */
const vnd=s=>s?String(s).slice(8,10)+'/'+String(s).slice(5,7)+'/'+String(s).slice(2,4):'';
function dtFmt(v){
  let s=String(v).replace(/\D/g,''); if(!s)return '';
  const d1=s[0]>'3'; const dd=d1?'0'+s[0]:s.slice(0,2); s=s.slice(d1?1:2);
  if(!s)return dd;
  const m1=s[0]>'1'; const mm=m1?'0'+s[0]:s.slice(0,2); s=s.slice(m1?1:2);
  return dd+'/'+mm+(s?'/'+s.slice(0,2):'');
}
/* trả về 'YYYY-MM-DD', '' nếu ô trống, null nếu chưa đủ hoặc không có ngày đó */
function dtRead(v,huong){
  v=String(v||'').trim(); if(!v)return '';
  const m=v.match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2}))?$/); if(!m)return null;
  const dd=+m[1], mm=+m[2], nay=new Date(), hn=iso(nay);
  const mk=y=>{const t=new Date(y,mm-1,dd);return t.getDate()===dd&&t.getMonth()===mm-1?iso(t):null;};
  if(m[3])return mk(2000+ +m[3]);
  const y=nay.getFullYear(); let r=mk(y);
  if(!r&&dd===29&&mm===2){                /* 29/02 bỏ năm: lấy năm nhuận gần nhất theo hướng */
    for(let k=1;k<=4&&!r;k++)r=mk(huong==='qua'?y-k:y+k); return r;}
  if(!r)return null;
  if(huong==='toi'&&r<hn)r=mk(y+1);
  if(huong==='qua'&&r>hn)r=mk(y-1);
  return r;
}
const THU=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
function dtHint(el){
  const h=el.nextElementSibling; if(!h||!h.classList.contains('dt-h'))return;
  const v=el.value.trim(); h.className='dt-h';
  if(!v){h.textContent='';return;}
  const r=/^\d\d\/\d\d(\/\d\d)?$/.test(v)?dtRead(v,el.dataset.huong):null;
  if(r===null){
    if(/^\d\d\/\d\d(\/\d\d)?$/.test(v)){h.classList.add('bad');h.textContent='Không có ngày này trong lịch.';}
    else h.textContent='gõ tiếp: ngày, tháng, năm (năm có thể bỏ)';
    return;}
  const t=new Date(r+'T00:00'), n=Math.round((t-new Date(iso(new Date())+'T00:00'))/864e5);
  h.classList.add('ok');
  h.textContent='→ '+THU[t.getDay()]+', '+r.slice(8,10)+'/'+r.slice(5,7)+'/'+r.slice(0,4)
    +(n>0?' · còn '+n+' ngày':n===0?' · hôm nay':' · '+(-n)+' ngày trước');
}
function dtGo(el,e){ if(!e||!/^delete/.test(e.inputType||''))el.value=dtFmt(el.value); dtHint(el); }
/* vẽ một ô ngày: id, ngày đang lưu (ISO), hướng 'toi' | 'qua', thuộc tính thêm */
function dtInput(id,val,huong,them){
  return '<input class="dt" id="'+id+'" inputmode="numeric" maxlength="8" autocomplete="off"'
    +(/placeholder=/.test(them||'')?'':' placeholder="dd/mm/yy"')
    +' data-huong="'+(huong||'qua')+'" value="'+vnd(val)+'" oninput="dtGo(this,event)" '+(them||'')+'>'
    +'<div class="dt-h"></div>';
}
function dtSet(id,v){const el=document.getElementById(id);if(!el)return;el.value=v?vnd(v):'';dtHint(el);
  el.dispatchEvent(new Event('change'));}
/* ngày lương tới: lấy ngày thật của hai kỳ lương gần nhất trong sổ, không có thì lấy đầu khung ngày lương */
function ngayLuongToi(){
  const w=PAY(), ls=DB.txns.filter(t=>t.t==='thu'&&groupOf(t.c).id==='luong').map(t=>t.d).sort();
  const lay=(k)=>{const x=ls.filter(d=>{const n=+d.slice(8,10);return n>=k[0]&&n<=k[1];}).pop();return x?+x.slice(8,10):k[0];};
  const ngay=[lay(w.k1),lay(w.k2)].sort((a,b)=>a-b), hn=iso(new Date()), n=new Date();
  for(let i=0;i<3;i++)for(const d of ngay){
    const t=iso(new Date(n.getFullYear(),n.getMonth()+i,Math.min(d,28)));
    if(t>hn)return t;}
  return '';
}
/* nút chọn nhanh dưới ô ngày hẹn */
function dtChips(id){
  const n=new Date(), sau=n.getDate()>20, c=new Date(n.getFullYear(),n.getMonth()+(sau?2:1),0), l=ngayLuongToi();
  return '<div class="dt-chips">'
    +(l?'<button type="button" onclick="dtSet(\''+id+'\',\''+l+'\')">Ngày lương tới · '+ddmm(l)+'</button>':'')
    +'<button type="button" onclick="dtSet(\''+id+'\',\''+iso(c)+'\')">Cuối tháng '+(c.getMonth()+1)+'</button>'
    +'<button type="button" onclick="dtSet(\''+id+'\',\'\')">Chưa biết</button></div>';
}
/* cùng đối tác: ưu tiên mã đối tác, không có mã thì so tên nơi bán */
function samePartner(a,b){
  if(a.p&&b.p)return a.p===b.p;
  if(a.p||b.p)return false;
  const ka=merchantKey(a.n0||a.n),kb=merchantKey(b.n0||b.n);
  return !!ka&&ka===kb;
}
/* khoản đã có trong sổ: cùng số tiền, cùng đối tác, chỉ lệch ngày → nghi bị đọc sai ngày */
const REP_DAYS=10;
function findReplace(t,taken){
  if(t.t!=='chi'&&t.t!=='thu')return null;
  let best=null,bd=1e9;
  DB.txns.forEach(x=>{
    if(x.t!==t.t||x.a!==t.a||x.d===t.d)return;
    if(x.sg||x.debt)return;
    if(taken&&taken.has(String(x.id)))return;
    if(!samePartner(t,x))return;
    /* đọc sai ngày thì số dư sau giao dịch và giờ vẫn y nguyên. Số dư khác, hoặc (thiếu số dư) giờ khác
       → hai lần chi thật, ví dụ trà lài 15.000 mỗi trưa — không hỏi (Vy 09/11/2026) */
    if(x.b&&t.b){if(x.b!==t.b)return;}
    else if(x.tm&&t.tm&&x.tm!==t.tm)return;
    const dd=Math.abs((new Date(x.d+'T00:00')-new Date(t.d+'T00:00'))/864e5);
    if(dd>REP_DAYS||dd>=bd)return;
    bd=dd;best=x;
  });
  return best;
}
function parseAmt(v){
  let s=noAccent(v).replace(/[\s+]/g,'').replace(/vnd|dong/g,'').replace(/d$/,'').replace(/^[-−–—]/,'');
  if(/^\d{1,3}(,\d{3})+/.test(s)) s=s.replace(/,/g,'');
  else if(/^\d{1,3}(\.\d{3})+/.test(s)) s=s.replace(/\./g,'');
  else s=s.replace(/,/g,'.');
  const m=s.match(/^(\d+(?:\.\d+)?)(tr|trieu|k|m)?(\d*)$/); if(!m)return NaN;
  let b=parseFloat(m[1]); if(isNaN(b))return NaN; const u=m[2];
  if(u==='tr'||u==='trieu'||u==='m'){b*=1e6; if(m[3])b+=parseFloat(m[3])*1e6/Math.pow(10,m[3].length);}
  else if(u==='k'){b*=1e3; if(m[3])b+=parseFloat(m[3])*1e3/Math.pow(10,m[3].length);}
  return Math.round(b);
}

/* ==================== lưu trữ ==================== */
const store={
  async get(){ if(window.storage){try{const r=await window.storage.get(KEY);return r&&r.value;}catch(e){}}
    try{return localStorage.getItem(KEY);}catch(e){return null;} },
  async set(v){ if(window.storage){try{await window.storage.set(KEY,v);return true;}catch(e){}}
    try{localStorage.setItem(KEY,v);return true;}catch(e){return false;} }
};
/* Mã giao dịch: mili giây + số lẻ ngẫu nhiên. Số thực cỡ này chỉ còn khoảng 4.096 giá trị lẻ trong mỗi mili giây, nên lưu
   nhiều khoản cùng lúc có thể trùng mã — xóa một khoản là mất cả hai (gặp thật 20/12/2026). Trùng thì nhích tới mã trống. */
const _idDa=new Set();
function idMoi(){let x=Date.now()+Math.random(); while(_idDa.has(x)||DB.txns.some(t=>t.id===x))x+=1/1024; _idDa.add(x); return x;}
/* Sổ cũ đã có mã trùng: giữ mã cho khoản đang được hóa đơn SPayLater trỏ tới, không có thì khoản ghi sau cùng (txById vốn lấy
   khoản này); khoản còn lại nhận mã kế bên. Không ngẫu nhiên: máy nào mở cùng một sổ cũng ra cùng kết quả. */
function tachMaTrung(txns,spl){
  const m=new Map(); txns.forEach(t=>{if(typeof t.id!=='number')return; m.has(t.id)?m.get(t.id).push(t):m.set(t.id,[t]);});
  const co=new Set(m.keys()); let n=0;
  m.forEach(ds=>{ if(ds.length<2)return;
    const giu=ds.find(t=>t.spl&&(spl||[]).some(h=>h.k===t.spl&&h.tra&&String(h.tra.id)===String(t.id)))||ds[ds.length-1];
    ds.forEach(t=>{if(t===giu)return; let x=t.id; do x+=1/1024; while(co.has(x)); co.add(x); t.id=x; n++;}); });
  return n;
}
function migrate(d){
  const v=d.v||1;
  if(v<2)(d.txns||[]).forEach(t=>{
    if(!t.s)t.s='bidv';
    if(t.x){t.t='mv';t.s2=t.w?'vi':'tm';delete t.x;delete t.c;}
    else if(t.c==='ms')t.c='qa'; else if(t.c==='ck'||t.c==='kh')t.c='';
  });
  if(v<3){const M={vay:'muon',no:'thuno'};
    (d.txns||[]).forEach(t=>{if(t.c&&M[t.c])t.c=M[t.c];
      if(t.c&&!groupOf(t.c).id)t.c='';});
    const nb={}; Object.entries(d.budgets||{}).forEach(([k,v2])=>{nb[M[k]||k]=v2;}); d.budgets=nb;}
  if(v<4){ d.debts=d.debts||[]; }
  if(v<5){ d.income=d.income||0; }
  if(v<6){ d.fixedItems=d.fixedItems||[]; delete d.fixed; d.budgets=d.budgets||{}; }
  if(v<7){ d.roll=d.roll||{gt:1,gd:1,qa:1,gdu:1,ht:1,sk:1,tt:1}; d.offsets=d.offsets||[]; }
  if(v<8){ d.draws=d.draws||[]; }
  if(v<9){ d.bm=d.bm||{}; d.goals=d.goals||[]; }
  /* mức góp riêng cho từng mục tiêu; để 0 và giữ nguyên goalPlan.mode thì mọi thứ
     vẫn chạy y như cũ, chỉ khi Vy đặt mức riêng mới chuyển sang mode 'each' */
  if(v<10){ (d.goals||[]).forEach(g=>{ if(g.gop===undefined)g.gop=0; }); d.efGop=d.efGop||0; }
  if(v<11){ d.chot=d.chot||{}; }            /* v11: tháng đã chốt sổ — sổ cũ chưa chốt tháng nào */
  if(v<12){ d.batDau=d.batDau||''; }        /* v12: bắt đầu theo dõi từ — trống thì hộp thoại hỏi */
  /* v13: lịch sử chốt. Mỗi tháng đã chốt giữ thêm `goc` = bản chốt lần 1 (số Vy đã đối chiếu
     với ngân hàng); chotLS là nhật ký các lần sửa sau chốt. Sổ cũ: lần 1 = đúng bản đang có. */
  if(v<13){ d.chot=d.chot||{}; Object.keys(d.chot).forEach(k=>{const c=d.chot[k];
      if(c&&!c.goc)c.goc={luc:c.luc,bidv:c.bidv||0,vi:c.vi||0,tm:c.tm||0,tong:c.tong||0};});
    d.chotLS=Array.isArray(d.chotLS)?d.chotLS:[]; }
  if(v<14){ d.nsChot=d.nsChot||{}; }     /* v14: tháng đã chốt ngân sách — sổ cũ chưa chốt tháng nào */
  /* v15: lịch hẹn thu nhiều đợt theo NGƯỜI — sổ cũ chưa có lịch nào, khoản cũ vẫn dùng ô due như trước */
  if(v<15){ d.lichThu=d.lichThu||{}; }
  /* v16 (Vy duyệt 07/12/2026): ★ Thành tựu chỉ để ghi nhận; "không tính vào hạn mức nhóm" là ô riêng t.nhm.
     Khoản ★ cũ vốn đã ngoài hạn mức (v=50) → giữ nguyên số: gắn thêm nhm. */
  if(v<16){ (d.txns||[]).forEach(t=>{ if(t.tt)t.nhm=1; }); }
  d.v=16; return d;
}
async function load(){try{const raw=await store.get();if(raw){let d=JSON.parse(raw);
  if((d.v||1)<16)d=migrate(d);
  DB=Object.assign({},d,{txns:Array.isArray(d.txns)?d.txns:[],debts:Array.isArray(d.debts)?d.debts:[],
    budgets:d.budgets||{},bm:d.bm||{},goals:Array.isArray(d.goals)?d.goals:[],fixedItems:Array.isArray(d.fixedItems)?d.fixedItems:[],roll:d.roll||{},offsets:Array.isArray(d.offsets)?d.offsets:[],draws:Array.isArray(d.draws)?d.draws:[],income:d.income||0,rules:d.rules||{},
    opens:Object.assign({bidv:0,vi:0,tm:0,mb:0,zp:0},d.opens||{}),checks:d.checks||{},
    opts:Object.assign({ab:'off'},d.opts||{}),chainOK:d.chainOK||{},ngayOK:d.ngayOK||{},
    efTarget:d.efTarget||0,efGop:d.efGop||0,goalPlan:Object.assign({mode:'auto',a:0},d.goalPlan||{}),
    payDays:Object.assign({k1:[5,10],k2:[15,25]},d.payDays||{}),
    chot:d.chot||{},chotLS:Array.isArray(d.chotLS)?d.chotLS:[],nsChot:d.nsChot||{},lichThu:d.lichThu||{},batDau:d.batDau||'',lastBackup:d.lastBackup||0,v:16});tachMaTrung(DB.txns,DB.spl);memoClear();mtVeDc();nsXoaCu();}}catch(e){}}
/* ==================== nhớ tạm trong một lượt vẽ ====================
   render() dựng lại cả trang, nên cùng một phép tính bị gọi lại hàng chục lần:
   pace() hai lượt, balances() hai lượt, fixedPaid() ba lượt cho mỗi khoản cố định.
   Nhớ kết quả lại trong lượt vẽ đó rồi dọn sạch ở đầu render() và mỗi khi DB đổi,
   nên không bao giờ đọc phải số cũ. Chỉ nhớ những hàm thuần đọc, không sửa gì. */
let _memo={};
function memoClear(){_memo={};_dl=null;_first=null;}
let saveT=null;
function save(){quyDon();memoClear();mtVeDc();nsXoaCu(); if(DB.quyHen&&quyChua()<=0){DB.quyHen='';memoClear();}clearTimeout(saveT);saveT=setTimeout(ghiNgay,200);}
/* Ghi phần còn chờ. Gọi cả khi trang sắp đóng / tải lại / chuyển sang app khác: trước đây lưu xong mà kéo tải lại trong
   0,2 giây thì mất khoản vừa nhập (19/12/2026) */
function ghiNgay(){if(saveT===null)return; clearTimeout(saveT); saveT=null; store.set(JSON.stringify(DB)); ggSau();}

/* ==================== sao lưu ==================== */
const backupName=()=>'so-chi-tieu-'+iso(new Date())+'.json';
const daysSinceBackup=()=>DB.lastBackup?Math.floor((Date.now()-DB.lastBackup)/864e5):null;
function backupFile(){const body=JSON.stringify(DB);
  try{return new File([body],backupName(),{type:'application/json'});}
  catch(e){return new Blob([body],{type:'application/json'});}}
function download(f){const url=URL.createObjectURL(f),a=document.createElement('a');
  a.href=url;a.download=f.name||backupName();document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),3000);}
function runBackup(mode,quiet){
  const f=backupFile();
  const done=()=>{DB.lastBackup=Date.now();save();if(!quiet)flash('Đã tạo bản sao lưu.','ok');else render();};
  if(mode==='share'&&navigator.canShare&&navigator.share){
    try{if(navigator.canShare({files:[f]})){
      navigator.share({files:[f],title:'Sao lưu sổ chi tiêu'}).then(done)
        .catch(e=>{if(e&&e.name!=='AbortError'){try{download(f);done();}catch(_){}}});
      return;}}catch(e){}}
  try{download(f);done();}catch(e){if(!quiet)flash('Trình duyệt chặn tải file.','err');}
}
/* đã nối Google thì sổ tự lưu lên Drive, không tải file về máy sau mỗi lần lưu nữa (Vy duyệt phác thảo 39, 19/12/2026) */
function autoBackup(){if(ggCo())return; const m=(DB.opts&&DB.opts.ab)||'off';if(m!=='off')runBackup(m,true);}
function flash(t,k){msg=t;msgType=k||'err';render();}

/* ==================== số dư & đối chiếu ==================== */
function balances(){
  if('bal' in _memo)return _memo.bal;
  const b=moNguon();
  DB.txns.forEach(t=>{
    const s=t.s||'bidv';
    if(t.t==='mv'){ b[s]=(b[s]||0)-t.a; const to=t.s2||'tm'; b[to]=(b[to]||0)+t.a; }
    else if(t.t==='dc'){ b[s]=(b[s]||0)+(t.dir==='-'?-t.a:t.a); }
    else b[s]=(b[s]||0)+(t.t==='thu'?t.a:-t.a);
  });
  return _memo.bal=b;
}
function reportedBidv(){
  const rows=DB.txns.filter(t=>t.b&&(t.s||'bidv')==='bidv')
    .sort((x,y)=>(x.d+' '+(x.tm||'00:00')).localeCompare(y.d+' '+(y.tm||'00:00')));
  return rows.length?rows[rows.length-1]:null;
}
function bidvCheck(){
  if('chk' in _memo)return _memo.chk;
  const rep=reportedBidv(); if(!rep)return _memo.chk=null;
  const cut=rep.d+' '+(rep.tm||'00:00');
  let v=+DB.opens.bidv||0;
  DB.txns.forEach(t=>{
    if((t.d+' '+(t.tm||'00:00'))>cut)return;
    const s=t.s||'bidv';
    if(t.t==='mv'){ if(s==='bidv')v-=t.a; if(t.s2==='bidv')v+=t.a; }
    else if(s!=='bidv')return;
    else if(t.t==='dc')v+=(t.dir==='-'?-t.a:t.a);
    else v+=(t.t==='thu'?t.a:-t.a);
  });
  return _memo.chk={computed:v,reported:rep.b,diff:v-rep.b,at:rep};
}
/* gộp các mảnh của một giao dịch đã tách lại thành một dòng */
function chainRows(){
  const map={}, out=[];
  DB.txns.forEach(t=>{
    if((t.s||'bidv')!=='bidv'&&t.s2!=='bidv')return;
    if(t.t==='dc')return;                      // dòng điều chỉnh không phải giao dịch ngân hàng
    const k=t.sg||(t.b?('b'+t.d+(t.tm||'')+t.b):('x'+t.id));
    if(!map[k]){map[k]={d:t.d,tm:t.tm||'',delta:0,b:0,name:t.n||'',ids:[]};out.push(map[k]);}
    const own=(t.s||'bidv')==='bidv';
    map[k].delta+= t.t==='thu'?t.a : t.t==='mv'?(own?-t.a:t.a) : -t.a;
    map[k].ids.push(t.id);
    if(t.b)map[k].b=t.b;
    if(!map[k].tm&&t.tm)map[k].tm=t.tm;
    if(!map[k].name&&t.n)map[k].name=t.n;
  });
  out.sort((x,y)=>(x.d+' '+(x.tm||'00:00')).localeCompare(y.d+' '+(y.tm||'00:00')));
  /* Nhiều khoản CÙNG PHÚT (Vy 01/12/2026: hai khoản ra cùng một phút, sổ ghi ngược thứ tự): thứ tự trong
     phút đó lấy theo số dư — khoản nào số dư nối tiếp được từ mốc trước thì đứng trước. Xếp theo chữ thì
     app tưởng đứt chuỗi dù sổ đúng. */
  let last=null;
  for(let i=0;i<out.length;){
    let j=i; while(j+1<out.length&&out[j+1].d===out[i].d&&out[j+1].tm&&out[j+1].tm===out[i].tm)j++;
    if(j>i&&last!==null&&out.slice(i,j+1).every(r=>r.b)){
      const nhom=out.slice(i,j+1), xep=[]; let cur=last;
      while(nhom.length){const k=nhom.findIndex(r=>Math.abs(cur+r.delta-r.b)<1); if(k<0)break; cur=nhom[k].b; xep.push(nhom.splice(k,1)[0]);}
      if(!nhom.length)out.splice(i,j-i+1,...xep);
    }
    for(let k=i;k<=j;k++)if(out[k].b)last=out[k].b;
    i=j+1;
  }
  return out;
}
/* Chuỗi số dư: cộng dồn MỌI giao dịch giữa hai mốc có số dư ngân hàng,
   kể cả giao dịch không kèm số dư, nếu không sẽ báo thiếu oan. */
function chainGaps(){
  if('cg' in _memo)return _memo.cg;
  const rows=chainRows(), out=[];
  let last=null, acc=0, from=null, fromB=0, bucket=[];
  rows.forEach(r=>{
    acc+=r.delta; bucket.push(r);
    if(r.b){
      if(last!==null){
        const exp=last+acc;
        if(Math.abs(exp-r.b)>=1)out.push({d:r.d,tm:r.tm,gap:r.b-exp,exp,b:r.b,
          from,fromB,rows:bucket.slice()});
      }
      last=r.b; acc=0; from=r.d+(r.tm?' '+r.tm:''); fromB=r.b; bucket=[];
    }
  });
  /* Giao dịch không ghi giờ bị xếp vào 00:00 nên có thể rơi nhầm sang khoảng trước.
     Nếu trong khoảng có đúng một dòng thiếu giờ bù vừa khít phần lệch thì đây là
     lỗi thứ tự, không phải thiếu giao dịch. */
  out.forEach((g,i)=>{
    let c=g.rows.find(r=>!r.tm&&Math.abs(r.delta+g.gap)<1);
    if(!c){const nx=out[i+1];
      if(nx)c=nx.rows.find(r=>!r.tm&&Math.abs(r.delta-g.gap)<1);}
    if(c){g.why='gio';g.culprit=c;}
    g.key=g.d+'|'+(g.tm||'')+'|'+Math.round(g.gap);
    g.ok=!!(DB.chainOK&&DB.chainOK[g.key]);
  });
  /* lệch do thứ tự luôn đi thành cặp bù nhau: khoảng sau cũng là cùng một chuyện */
  out.forEach((g,i)=>{const n2=out[i+1];
    if(g.why==='gio'&&n2&&!n2.why&&Math.abs(g.gap+n2.gap)<1){n2.why='gio';n2.culprit=g.culprit;n2.mirror=1;}});
  /* Số dư ngân hàng của MỘT dòng bị A.I đọc sai (Vy 01/12/2026: số dư một dòng bị đọc lệch đúng bằng phần lệch ngược ở mốc sau):
     lệch −X ở mốc đó rồi +X ngay mốc kế tiếp, và mốc kế tiếp bắt đầu đúng từ mốc đó. Sửa số dư của dòng đó
     thành số app tính ra thì CẢ HAI mốc khớp — điều kiện Vy đặt để được hiện nút sửa. */
  out.forEach((g,i)=>{const n2=out[i+1];
    if(g.why||!n2||n2.why||Math.abs(g.gap+n2.gap)>=1)return;
    if(n2.from!==g.d+(g.tm?' '+g.tm:''))return;
    g.why='sodu'; g.dung=g.exp; n2.why='sodu'; n2.mirror=1; n2.goc=g.key;});
  return _memo.cg=out;
}
const chainGap=key=>chainGaps().find(g=>g.key===key)||null;
/* Số dư lệch mà Vy chắc chắn đã nhập đủ giao dịch thì lỗi nằm ở chỗ khác:
   ghi sai ngày, ghi nhầm nguồn tiền, nhập trùng, hoặc thiếu giờ nên rơi nhầm khoảng.
   Hàm này dò trong sổ xem khoản nào bù vừa khít phần lệch. */
function chainSuspects(g){
  const need=g.gap;                      /* cần cộng thêm bấy nhiêu vào khoảng này */
  const inIds={}; g.rows.forEach(r=>(r.ids||[]).forEach(i=>{inIds[i]=1;}));
  const dTu=(g.from||g.d).slice(0,10), dDen=g.d;
  const nudge=(ds,n)=>{const x=new Date(ds+'T00:00:00');x.setDate(x.getDate()+n);return iso(x);};
  const som=nudge(dTu,-3), muon=nudge(dDen,3);
  const out=[];
  DB.txns.forEach(t=>{
    if(t.t==='dc')return;
    const own=(t.s||'bidv')==='bidv';
    const delta=t.t==='thu'?t.a : t.t==='mv'?(own?-t.a:t.a) : -t.a;
    const laB=own||t.s2==='bidv';
    if(inIds[t.id]){
      /* đang nằm trong khoảng — bỏ ra hoặc xóa đi thì hết lệch */
      if(Math.abs(delta+need)<1)
        out.push({t,delta,ly:t.tm?'có thể bị nhập trùng, hoặc thật ra thuộc khoảng sau':'chưa ghi giờ nên có thể rơi nhầm khoảng'});
      return;
    }
    if(t.d<som||t.d>muon)return;
    if(Math.abs(delta-need)>=1)return;
    /* nằm ngoài khoảng — kéo vào thì hết lệch */
    out.push({t,delta,ly:laB?'có thể bị ghi sai ngày, đúng ra thuộc khoảng này':'đang ghi ở '+srcOf(t.s).n+', có thể thật ra là giao dịch BIDV'});
  });
  return out.slice(0,6);
}
/* sửa số dư ngân hàng bị đọc sai: chỉ đổi t.b của các dòng ở mốc đó, không đổi tiền nên không cần hỏi chốt */
function chainSuaB(key){
  const g=chainGap(key); if(!g||g.why!=='sodu'||g.mirror)return;
  const r=g.rows[g.rows.length-1], ids=new Set((r.ids||[]).map(String));
  DB.txns.forEach(t=>{if(ids.has(String(t.id))&&t.b)t.b=g.dung;});
  open.chain=''; save(); flash('Đã sửa số dư thành '+money(g.dung)+' — chuỗi BIDV khớp lại.','ok');
}
function chainAck(key){
  const all=chainGaps(), i=all.findIndex(g=>g.key===key);
  DB.chainOK=Object.assign({},DB.chainOK||{}); DB.chainOK[key]=1;
  if(i>=0&&(all[i].why==='gio'||all[i].why==='sodu'))[all[i-1],all[i+1]].forEach(n=>{
    if(n&&Math.abs(n.gap+all[i].gap)<1)DB.chainOK[n.key]=1;});
  open.chain=''; save();
  flash('Đã ghi nhận. Mốc này sẽ không báo nữa.','ok');
}
function chainReset(){ DB.chainOK={}; save(); flash('Đã bỏ xác nhận toàn bộ mốc số dư.','ok'); }
/* ==================== khoản nợ ==================== */
const addMonths=(isoD,k)=>{const [y,m,dd]=isoD.split('-').map(Number);
  const t=new Date(y,m-1+k,1), last=new Date(t.getFullYear(),t.getMonth()+1,0).getDate();
  return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(Math.min(dd,last)).padStart(2,'0');};
const cleanName=s=>String(s).replace(/chuy[eể]?[nể]?\s*ti[eề]n/gi,'')
  .replace(/\s{2,}/g,' ').replace(/^[\s·,-]+|[\s·,-]+$/g,'').slice(0,40)||'Khoản nợ';
/* ---- tự nhận diện giao dịch trả nợ / thu nợ theo NỘI DUNG + SỐ TIỀN ----
   Giao dịch nhóm Trả nợ (chi) hoặc Thu nợ (thu) mà nội dung có tên khoản nợ
   thì tự tính vào khoản đó, khỏi phải bấm "Ghi thanh toán". */
const wordsOf=s2=>' '+noAccent(s2).replace(/[^a-z0-9]+/g,' ').trim()+' ';
function debtNameHit(name,t){
  const n=noAccent(name).replace(/[^a-z0-9]+/g,' ').trim();
  if(!n)return 0;
  const hay=wordsOf(t.n0||t.n)+wordsOf(t.n);
  if(hay.indexOf(' '+n+' ')>=0)return n.length+5;
  const ws=n.split(' ').filter(w=>w.length>1);
  if(!ws.length||(ws.length===1&&ws[0].length<3))return 0;   /* tên quá ngắn thì không đoán */
  return ws.every(w=>hay.indexOf(' '+w+' ')>=0)?n.length:0;
}
function debtMatch(t){
  if(t.nodebt)return null;
  if(t.debt)return t.debt;
  const gid=groupOf(t.c).id;
  const kind=(t.t==='chi'&&gid==='trano')?'no':(t.t==='thu'&&gid==='thuno')?'cho':null;
  if(!kind)return null;
  let best=null,bs=0;
  (DB.debts||[]).forEach(dt=>{
    if(dt.kind!==kind)return;
    let sc=debtNameHit(dt.name,t); if(!sc)return;
    const per=dt.mode==='gop'?(dt.per||0):(dt.principal||0);
    if(per&&Math.abs(t.a-per)<=Math.max(1000,per*0.02))sc+=100;   /* khớp cả số tiền */
    if(sc>bs){bs=sc;best=dt.id;}
  });
  return best;
}
let _dl=null;
function debtLinks(){
  if(_dl)return _dl;
  const m={}; DB.txns.forEach(t=>{const id=debtMatch(t);if(id)m[String(t.id)]=id;});
  _dl=m; return m;
}
const debtTxns=id=>{const m=debtLinks();return DB.txns.filter(t=>m[String(t.id)]===id);};
/* ---- Nợ theo NGƯỜI (Vy 17/10/2026) ----
   Một người có thể mượn nhiều lần và trả dần nhiều lần. Các khoản cùng loại (cho / nợ) cùng
   người gom lại; mọi lần trả / thu của người đó — dù đang gắn vào khoản nào — đem chia LẦN LƯỢT
   vào khoản cũ nhất trước. Trả dư thì phần dư nằm ở khoản mới nhất. Tên người = d.nguoi, chưa
   gộp thì là tên khoản. Không cần bước migrate: d.nguoi chỉ có khi Vy sửa tên / gộp. */
const ngOf=d=>d.nguoi||d.name;
/* tiền quỹ PCN Vy giữ hộ (d.mode==='quy', Vy duyệt 01/12/2026) có khóa riêng: không lẫn với nợ cá nhân cùng tên */
const laQuy=d=>d.mode==='quy';
const ngKhoa=d=>(laQuy(d)?'quy':d.kind==='cho'?'cho':'no')+'|'+ngOf(d);
function phanBo(khoa){
  const mk='pb'+khoa; if(mk in _memo)return _memo[mk];
  const ds=(DB.debts||[]).filter(x=>ngKhoa(x)===khoa).sort((a,b)=>(a.start||'').localeCompare(b.start||''));
  let quy=ds.reduce((s,d)=>s+debtTxns(d.id).reduce((s2,t)=>s2+t.a,0),0); const m={};
  ds.forEach((d,i)=>{const tot=d.mode==='gop'?(d.periods||0)*(d.per||0):(d.principal||0);
    const p=i===ds.length-1?quy:Math.min(tot,quy); m[d.id]=p; quy-=p;});
  return _memo[mk]=m;
}
const paidOf=id=>{const mk='paid'+id; if(mk in _memo)return _memo[mk];
  const d=(DB.debts||[]).find(x=>x.id===id);
  return _memo[mk]=d?(phanBo(ngKhoa(d))[id]||0):debtTxns(id).reduce((s,t)=>s+t.a,0);};
/* ---- Lịch hẹn thu nhiều đợt (Vy duyệt phác thảo đợt 5, 29/10/2026) ----
   DB.lichThu[khóa người] = {goc, dot:[{d,a}]}; goc = tổng đã thu của người đó lúc lưu lịch.
   Tiền thu về SAU lúc lưu (đã thu − goc) trừ vào đợt sớm nhất trước.
   Ví dụ: hẹn 500.000 ngày 20/10 + 500.000 ngày 05/11, thu 300.000 → đợt 20/10 còn 200.000. */
const thuCuaNg=khoa=>(DB.debts||[]).filter(x=>ngKhoa(x)===khoa).reduce((s,d)=>s+debtTxns(d.id).reduce((s2,t)=>s2+t.a,0),0);
function lichNg(khoa){
  const mk='lt'+khoa; if(mk in _memo)return _memo[mk];
  const L=DB.lichThu&&DB.lichThu[khoa]; if(!L||!Array.isArray(L.dot)||!L.dot.length)return _memo[mk]=null;
  let con=Math.max(0,thuCuaNg(khoa)-(L.goc||0));
  /* Đợt hẹn lúc lập ngân sách (ns) trùng ngày với đợt Vy tự hẹn = CÙNG một lời hẹn, lấy số lớn hơn, không cộng (Vy báo 20/12/2026).
     Ví dụ (số giả): tự hẹn 300.000 ngày 17/12, lập ngân sách lại ghi 300.000 ngày 17/12, thu 400.000 → đã thu đủ, không báo còn 200.000. */
  const gop=[]; L.dot.slice().sort((a,b)=>(a.ns?1:0)-(b.ns?1:0)).forEach(x=>{const cu=x.ns&&gop.find(y=>y.d===x.d); if(cu)cu.a=Math.max(cu.a,x.a); else gop.push({d:x.d,a:x.a});});
  const dot=gop.sort((a,b)=>a.d.localeCompare(b.d)).map(x=>{const thu=Math.min(x.a,con); con-=thu; return {d:x.d,a:x.a,thu,con:x.a-thu};});
  return _memo[mk]={dot,toi:dot.find(x=>x.con>0)||null,tong:dot.reduce((s,x)=>s+x.a,0)};
}
/* danh sách người: {khoa, ten, kind, ds:[khoản], left, total, paid, gd:[lần trả/thu]} */
function nguoiNo(){
  const m={};
  (DB.debts||[]).forEach(d=>{if(laQuy(d))return; const k=ngKhoa(d); (m[k]=m[k]||{khoa:k,ten:ngOf(d),kind:d.kind==='cho'?'cho':'no',ds:[]}).ds.push(d);});
  return Object.values(m).map(p=>{
    p.ds.sort((a,b)=>(a.start||'').localeCompare(b.start||''));
    const inf=p.ds.map(debtInfo);
    p.total=inf.reduce((s,i)=>s+i.total,0); p.left=inf.reduce((s,i)=>s+i.left,0); p.paid=p.total-p.left;
    p.gd=p.ds.flatMap(d=>debtTxns(d.id)).sort((a,b)=>a.d.localeCompare(b.d));
    p.mo=p.ds.filter((d,i)=>!inf[i].done);           /* khoản còn dở, cũ nhất trước */
    const han=p.mo.map((d,i)=>debtInfo(d)).filter(i=>i.nextDate).map(i=>i.nextDate).sort();
    p.han=han[0]||''; p.done=p.left<=0; return p;});
}
/* đoán người cho một giao dịch theo tên trong nội dung chuyển khoản */
function doanNguoi(t,kind){
  let best='',bs=0;
  const hay=wordsOf(t.n0||t.n)+wordsOf(t.n);
  /* nội dung chuyển khoản thường chỉ có TÊN gọi ("LAN tra tien") nên khớp thêm chữ cuối của tên, từ 3 chữ cái */
  const cuoi=s=>{const w=noAccent(s).replace(/[^a-z0-9]+/g,' ').trim().split(' ').pop()||'';return w.length>=3&&hay.indexOf(' '+w+' ')>=0?w.length:0;};
  nguoiNo().filter(p=>p.kind===kind).forEach(p=>{let sc=0;
    p.ds.forEach(d=>{sc=Math.max(sc,debtNameHit(ngOf(d),t),debtNameHit(d.name,t),cuoi(ngOf(d)));}); if(!p.done)sc+=1;
    if(sc>bs){bs=sc;best=p.khoa;}});
  return bs>1?best:'';
}
/* ---- gán tay: chọn một giao dịch ĐÃ CÓ trong sổ để tính vào khoản nợ,
   thay vì bấm Ghi thanh toán (vốn tạo thêm một dòng chi mới, làm đội chi phí) ---- */
let debtPick='', debtPickQ='';
function pickForDebt(id){debtPick=debtPick===id?'':id;debtPickQ='';render();}
function setDebtPickQ(v){debtPickQ=v;render();}
function debtCandidates(dt){
  const m=debtLinks(), want=dt.kind==='cho'?'thu':'chi';
  const q=noAccent(String(debtPickQ).trim()), qn=q.replace(/\D/g,'');
  const gid=dt.kind==='cho'?'thuno':'trano';
  return DB.txns.filter(t=>{
    if(t.t!==want||m[String(t.id)])return false;
    if(!q)return true;
    return noAccent(t.n).indexOf(q)>=0||(qn.length>=3&&String(t.a).indexOf(qn)>=0);
  }).sort((a,b)=>{
    const ga=groupOf(a.c).id===gid?0:1, gb=groupOf(b.c).id===gid?0:1;
    return ga!==gb?ga-gb:(b.d+' '+(b.tm||'')).localeCompare(a.d+' '+(a.tm||''));
  }).slice(0,30);
}
function linkTx(did,tid){
  const t=DB.txns.find(x=>String(x.id)===String(tid)); if(!t)return;
  t.debt=did; delete t.nodebt; _dl=null; save();
  flash('Đã tính '+money(t.a)+' ngày '+ddmm(t.d)+' vào khoản này.','ok');
}
/* gỡ một giao dịch bị ghép nhầm ra khỏi khoản nợ */
function unlinkDebt(tid){
  const t=DB.txns.find(x=>String(x.id)===String(tid)); if(!t)return;
  t.nodebt=1; delete t.debt; _dl=null; save(); flash('Đã bỏ khoản này khỏi sổ nợ.','ok');
}
function debtInfo(dt){
  const total=dt.mode==='gop'?(dt.periods||0)*(dt.per||0):(dt.principal||0);
  const paid=paidOf(dt.id), left=Math.max(0,total-paid);
  const lai=dt.mode==='gop'?Math.max(0,total-(dt.principal||0)):0;
  let nextDate='', nextAmt=0, kyDone=0;
  if(dt.mode==='gop'&&dt.per){
    kyDone=Math.min(dt.periods||0,Math.floor(paid/dt.per));
    if(left>0){nextDate=addMonths(dt.start||iso(new Date()),kyDone);
      nextAmt=Math.min(left,Math.max(0,dt.per*(kyDone+1)-paid));}
  }else if(left>0){
    /* khoản chờ thu của người đã có lịch hẹn: ngày hẹn = đợt sớm nhất còn chưa thu đủ */
    const L=dt.kind==='cho'?lichNg(ngKhoa(dt)):null;
    if(L){nextDate=L.toi?L.toi.d:'';nextAmt=L.toi?Math.min(left,L.toi.con):0;}
    else{nextDate=dt.due||'';nextAmt=left;}}
  const days=nextDate?Math.ceil((new Date(nextDate+'T00:00')-new Date(iso(new Date())+'T00:00'))/864e5):null;
  return {total,paid,left,lai,nextDate,nextAmt,kyDone,days,done:left<=0};
}
/* mức độ gấp của một khoản nợ, dùng chung cho Tổng quan và tab Nợ */
/* cho=true: khoản CHỜ THU. Quá ngày hẹn thì KHÔNG ghi "quá hạn" (Vy 27/09), chỉ ghi đã qua ngày hẹn thu. */
function dueLevel(i,cho){
  if(i.done)return {k:'done',cls:'grey',txt:cho?'đã thu đủ':'đã trả xong'};
  if(!i.nextDate)return {k:'none',cls:'grey',txt:cho?'chưa hẹn ngày thu':'chưa đặt hạn trả'};
  const d=i.days;
  if(cho&&d<0)return {k:'qua',cls:'amber',txt:'đã qua ngày hẹn thu '+i.nextDate.slice(8,10)+'/'+i.nextDate.slice(5,7)};
  if(d<0)  return {k:'over', cls:'red',   txt:'quá hạn '+(-d)+' ngày'};
  if(d<=3) return {k:'now',  cls:'red',   txt:d===0?'đến hạn hôm nay':'còn '+d+' ngày'};
  if(d<=15)return {k:'soon', cls:'amber', txt:'còn '+d+' ngày'};
  return {k:'far', cls:'grey', txt:'hạn '+i.nextDate.slice(8,10)+'/'+i.nextDate.slice(5,7)};
}
/* một dòng một người ở khối Nợ của Tổng quan */
function dongNguoi(p){
  const d=p.mo[0]||p.ds[0], lv=dueLevel(debtInfo(d),p.kind==='cho'), gop=p.ds.find(x=>x.mode==='gop');
  return `<div class="src"><div style="min-width:0"><div class="src-n">${esc(p.ten)}</div>
    <div class="src-m">${gop?'kỳ '+(debtInfo(gop).kyDone+1)+'/'+gop.periods:(p.kind==='cho'?'cho mượn ':'vay ')+p.ds.length+' lần'}</div>
    <span class="due ${lv.cls}">${lv.txt}</span></div>
    <div class="src-a ${p.kind==='cho'?'':'neg'}">${money(p.left)}</div></div>`;
}
function debtRow(d){
  const i=debtInfo(d), lv=dueLevel(i,d.kind==='cho');
  const ky=d.mode==='gop'&&!i.done?`kỳ ${i.kyDone+1}/${d.periods}`:'';
  return `<div class="src"><div style="min-width:0"><div class="src-n">${esc(d.name)}</div>
    ${ky?`<div class="src-m">${ky}</div>`:''}
    <span class="due ${lv.cls}">${lv.txt}</span></div>
    <div class="src-a ${d.kind==='cho'?'':'neg'}">${money(i.left)}</div></div>`;
}

const debtTotals=()=>{
  let no=0,cho=0;
  DB.debts.forEach(d=>{if(laQuy(d))return; const i=debtInfo(d);if(d.kind==='cho')cho+=i.left;else no+=i.left;});
  return {no,cho};
};
function reconcile(sid){
  const bal=balances(), cur=bal[sid]||0;
  const raw=prompt(srcOf(sid).n+' — app tính '+money(cur)+'.\nNếu khớp thì bấm OK. Nếu không, gõ số dư thật:', money(cur));
  if(raw===null)return;
  const n=parseAmt(raw);
  DB.checks=DB.checks||{};
  if(isNaN(n)||n===cur){ DB.checks[sid]=Date.now(); save(); flash('Đã ghi nhận '+srcOf(sid).n+' khớp.','ok'); return; }
  const diff=n-cur;
  DB.txns.push({id:idMoi(),d:iso(new Date()),t:'dc',s:sid,
    a:Math.abs(diff),dir:diff>0?'+':'-',n:'Điều chỉnh số dư '+srcOf(sid).n});
  DB.checks[sid]=Date.now(); save();
  flash('Đã ghi chênh lệch '+(diff>0?'+':'-')+money(Math.abs(diff))+'. Nếu nhớ ra khoản nào thiếu, xóa dòng điều chỉnh rồi nhập lại cho đúng.','ok');
}

/* ==================== câu lệnh cho AI ==================== */
function codeList(kind){
  return GROUPS.filter(g=>g.k===kind).map(g=>
    g.subs.length? g.subs.map(s=>s[0]+'='+g.n+' › '+s[1]).join(', ')+', '+g.id+'='+g.n+' (chung)'
                 : g.id+'='+g.n).join(', ');
}
function promptText(){
  return `Tôi tên NGUYEN THI THAO VY. Mỗi ngày tôi gửi ảnh chụp màn hình chi tiết giao dịch, có thể từ app BIDV hoặc từ app ví điện tử (MoMo, ZaloPay). Với mỗi ảnh trả về đúng một dòng theo định dạng sau, không viết gì thêm:

YYYY-MM-DD HH:MM | nguồn | chi hoặc thu | số tiền | nội dung | mã nhóm | số dư | mã đối tác

Quy ước:
- nguồn: ghi "bidv" nếu ảnh từ app BIDV, ghi "vi" nếu ảnh từ ví điện tử.
- số tiền và số dư: chỉ giữ chữ số, bỏ dấu phân cách và chữ VND hay đ. Số tiền lấy giá trị dương. Ảnh nào không hiện số dư thì để trống ô đó.
- chi hay thu: số màu đỏ hoặc có dấu trừ là "chi"; màu xanh hoặc có dấu cộng là "thu".
- nội dung: rút gọn thành nơi nhận hoặc mục đích dễ hiểu, bỏ số tài khoản và mã tham chiếu dài. Nếu thấy tên NGUYEN THI THAO VY trong nội dung thì bỏ tên đó đi, vì đó là tên tôi chứ không phải đối tác.
- mã đối tác: số tài khoản của người nhận hoặc người gửi, hoặc số điện thoại nếu là nạp điện thoại. Không có thì để trống.
- Nếu là chuyển tiền từ BIDV vào ví điện tử (nội dung có CASHIN hoặc tên ví), ghi mã nhóm là napvi.
- Nếu là rút tiền từ ví điện tử về BIDV (nội dung kiểu "Rút ví điện tử MoMo", "rút tiền từ ví", "rút về ngân hàng"), ghi mã nhóm là rutvi — kể cả khi ảnh từ BIDV và số tiền màu xanh. Không dùng doitm cho trường hợp này.
- Nếu tiền từ BIDV đi sang tài khoản ngân hàng MB của chính tôi, ghi mã nhóm là napmb; tiền từ MB của tôi về BIDV, ghi rutmb. Từ BIDV vào ví ZaloPay ghi napzp; từ ZaloPay về BIDV ghi rutzp. Không thấy chữ MB hay ZaloPay thì không dùng các mã này.
- Nếu người khác chuyển khoản vào để Vy đưa lại tiền mặt, hoặc Vy chuyển khoản đi để nhận lại tiền mặt (nội dung kiểu "nhờ rút tiền mặt", "đổi tiền mặt", "đưa tiền mặt"), ghi mã nhóm là doitm.
- Nếu là rút tiền mặt ở ATM (nội dung có "rút tiền", "ATM", hoặc "Giao dịch thẻ" mà cùng giờ có thêm một dòng "Phí giao dịch thẻ"), ghi mã nhóm là ruttm. Dòng phí rút tiền đó ghi mã nhóm là hd_phi.
- Nếu là thanh toán hóa đơn SPayLater / ShopeePay trả sau: để trống mã nhóm (app tự tách theo hóa đơn).
- Nếu chỉ có mã QR không rõ nơi bán: nội dung ghi "Thanh toán QR", mã nhóm để trống.
- Nếu không chắc chắn nhóm nào thì để trống mã nhóm, đừng đoán bừa.

Mã nhóm chi: ${codeList('chi')}
Mã nhóm thu: ${codeList('thu')}

Cách làm việc:
- Mỗi lần tôi gửi ảnh, chỉ trả về các dòng của đúng những ảnh vừa gửi, không nhắc lại dòng cũ — kể cả để sửa dòng cũ.
- Không chào hỏi, không giải thích, không hỏi lại.
- Nếu một ảnh mờ hoặc thiếu thông tin, thay dòng đó bằng: KHÔNG ĐỌC ĐƯỢC | lý do ngắn gọn. Tuyệt đối không đoán số.

Ảnh "Chi tiết hóa đơn tháng …" của SPayLater (Shopee) thì KHÔNG trả theo dạng trên, mà trả:
splhd | YYYY-MM (tháng hóa đơn) | YYYY-MM-DD (ngày đến hạn) | tổng số tiền trên hóa đơn
spl | tên món rút gọn | số tiền | mã nhóm chi | kỳ góp
- Mỗi món một dòng spl, gồm cả phần "Trả sau 1 kỳ" lẫn "Trả góp". Kỳ góp lấy từ dấu [1/3], [2/2]… ở đầu tên; món trả sau 1 kỳ thì để trống kỳ góp.
- Tên món bỏ phần [1/3] và các chữ quảng cáo dài. Tổng các dòng spl phải đúng bằng tổng hóa đơn.
- Hóa đơn dài nhiều ảnh thì gộp lại thành MỘT dòng splhd, không lặp món.
- Hóa đơn đã thanh toán (không còn ngày đến hạn) thì để trống ô ngày đến hạn.

Ví dụ:
2026-08-22 10:07 | vi | chi | 20000 | Nạp data Viettel | hd_dt |  | 0900000000
2026-09-02 14:23 | bidv | chi | 950000 | Chuyển tiền đi chơi Phước Hải | gt_dichoi | 235490 | 7170145678910`;
}
async function copyPrompt(){
  try{await navigator.clipboard.writeText(promptText());flash('Đã chép câu lệnh.','ok');}
  catch(e){flash('Trình duyệt chặn chép tự động, Vy chép tay trong ô nhé.','err');}
}

/* ==================== nhận diện ==================== */
const WALLETS=[[/momo/,'MoMo'],[/zalo ?pay/,'ZaloPay'],[/shopee ?pay/,'ShopeePay'],
  [/viettel ?pay/,'ViettelPay'],[/vnpay/,'VNPay'],[/moca/,'Moca'],[/payoo/,'Payoo']];
function walletOf(t){const s=noAccent(t.n0||t.n);
  for(const [re,name] of WALLETS) if(re.test(s)) return name; return '';}
const isQR=t=>/(^|[^a-z])v?qr([^a-z]|$)|quet ma/.test(noAccent(t.n0||t.n));
const KW=[
 ['an_cafe', /ca phe|cafe|coffee|tra sua|tra chanh|tra dao|highlands|phuc long|katinat|milano|starbucks|the coffee/],
 ['an_ngoai',/com |quan |nha hang|lau |nuong|bun |pho |hu tieu|mi cay|banh canh|banh mi|grabfood|shopeefood|beamin/],
 ['cho_mi',  /mi goi|hao hao|omachi|mi tom/],
 ['cho_vat', /an vat|snack|banh keo|keo /],
 ['cho_giavi',/gia vi|nuoc mam|dau an|bot ngot/],
 ['di_xang', /xang|petrolimex|pvoil|petro/],
 ['di_grab', /grab|be group|xanh sm|taxi|gojek|mai linh|vinasun/],
 ['di_guixe',/gui xe|giu xe|bai xe|parking/],
 ['di_suaxe',/sua xe|thay nhot|bao duong|vo xe|lop xe/],
 ['di_ve',   /ve xe|ve may bay|vexere|vietjet|bamboo|vietnam airlines|phuong trang/],
 ['hd_dt',   /nap data|nap tien dien thoai|the cao|viettel|mobifone|vinaphone|vietnamobile|nap dien thoai/],
 ['hd_ai',   /claude|chatgpt|openai|anthropic|gemini|copilot|cursor|perplexity|midjourney/],
 ['sk_thuoc',/nha thuoc|pharmacity|long chau|an khang|thuoc tay|pharmacy/],
 ['sk_kham', /benh vien|phong kham|kham benh|xet nghiem|sieu am/],
 ['sk_tpcn', /vitamin|thuc pham chuc nang|collagen|omega/],
 ['ld',      /hasaki|guardian|watsons|innisfree|the face shop|my pham|skincare|kem chong nang|sua rua mat|cat toc|lam toc|nail|spa|massage|mieng dan mun/],
 ['gt_phim', /cgv|lotte cinema|galaxy cine|beta cinema|netflix|spotify|steam|youtube premium|rap phim/],
 ['gt_dichoi',/du lich|resort|khach san|homestay|vinpearl|dam sen|suoi tien|di choi/],
 ['tk_vang', /vang |pnj|sjc|doji|mi hong/],
 ['tk_gui',  /tiet kiem/],
 ['ht_sach', /nha sach|fahasa|tiki sach|sach /],
 ['ht_khoa', /khoa hoc|hoc phi|udemy|coursera/],
 ['gd_bome', /bieu bo me|bieu me|bieu ba|gui bo me/],
 ['gd_cuoi', /mung cuoi|dam cuoi|cuoi hoi/],
 ['gd_ma',   /dam tang|phung dieu|dam ma/],
 ['gd_qua',  /qua tang|sinh nhat me|qua sinh nhat/],
 ['qa_ao',   /quan ao|ao |vay |dam |uniqlo|zara|canifa|routine/],
 ['qa_giay', /giay |dep |sneaker|bitis|vascara/],
 ['gt_ban',  /ban be|tu tap|lien hoan|nhau |sinh nhat ban/]
];
function guessCode(t){
  const s=noAccent(t.n0||t.n);
  for(const [code,re] of KW) if(re.test(s)) return code;
  return '';
}
/* Ăn uống trước 9 giờ sáng mặc định là Ăn sáng */
function refineByTime(code,tm){
  if(code==='an'&&tm&&tm<'09:00')return 'an_sang';
  return code;
}

/* ==================== đọc kết quả dán ==================== */
/* Những dòng dán vào mà không đọc được — báo cho Vy thay vì nuốt im lặng.
   Chỉ ghi lỗi THẬT; dòng trống, dòng kẻ ngang, dòng tiêu đề bảng thì bỏ qua lặng lẽ
   vì AI nào cũng hay trả kèm mấy thứ đó. */
let boQua=[];
function parsePaste(raw){
  const out=[]; let txt=String(raw).replace(/```[a-z]*|```/g,'').trim();
  const today=new Date();
  boQua=[];
  txt.split(/\r?\n/).forEach((line,i)=>{
    const hong=ly=>{boQua.push({so:i+1,ly,goc:line.trim()});};
    let s=line.trim().replace(/^\|/,'').replace(/\|$/,'').trim();
    if(!s)return;
    /* câu A.I tự viết thêm (không mở đầu bằng ngày) thì bỏ lặng lẽ; dòng có ngày mà thiếu cột mới báo (Vy 28/11/2026) */
    if(!s.includes('|')){if(/^\d/.test(s))hong('không có dấu | nào để tách cột');return;}
    const p=s.split('|').map(x=>x.trim());
    /* dòng hóa đơn SPayLater lẫn trong kết quả A.I: gom riêng, doPaste ghi vào khối SPayLater (Vy 27/11/2026) */
    if(/^spl(hd)?$/i.test(p[0])){splTuDan.push(s);return;}
    if(/^[-: ]+$/.test(p[0]))return;
    if(/ngay|ngày|date/.test(noAccent(p[0]))&&/nguon|source/.test(noAccent(p[1]||'')))return;
    if(p.length<4){hong('chỉ có '+p.length+' cột, cần ít nhất 4');return;}

    let d=null, dm=p[0].match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
    if(dm) d=dm[1]+'-'+dm[2].padStart(2,'0')+'-'+dm[3].padStart(2,'0');
    else{
      const dm2=p[0].match(/(\d{1,2})[\/.-](\d{1,2})(?:[\/.-](\d{2,4}))?/);
      if(!dm2){hong('không đọc được ngày từ "'+p[0]+'"');return;}
      let y=dm2[3]?(dm2[3].length===2?'20'+dm2[3]:dm2[3]):String(today.getFullYear());
      if(!dm2[3]&&+dm2[2]>today.getMonth()+1)y=String(today.getFullYear()-1);
      d=y+'-'+dm2[2].padStart(2,'0')+'-'+dm2[1].padStart(2,'0');
    }
    const tmm=p[0].match(/(\d{1,2}):(\d{2})/);
    const tm=tmm?tmm[1].padStart(2,'0')+':'+tmm[2]:'';
    const sr=noAccent(p[1]||'bidv');
    const s0=sr.includes('vi')||sr.includes('momo')?'vi':sr.includes('mat')||sr==='tm'?'tm':'bidv';
    const kind=noAccent(p[2]||'chi');
    let t=(kind.includes('thu')||kind.includes('vao'))?'thu':'chi';
    const a=parseAmt(p[3]); if(!a||isNaN(a)){hong('không đọc được số tiền từ "'+p[3]+'"');return;}
    const n=(p[4]||'Giao dịch').slice(0,60);
    let code=(p[5]||'').trim().toLowerCase();
    const b=p[6]?parseAmt(p[6]):NaN;
    const party=(p[7]||'').replace(/\D/g,'').slice(0,20);

    const row={d,tm,a,t,n,n0:n,s:s0,c:''};
    if(!isNaN(b)&&b)row.b=b;
    if(party)row.p=party;
    if(code==='napvi'){row.t='mv';row.s='bidv';row.s2='vi';row.c='';}
    /* rút tiền mặt ở ATM (Vy 24/11/2026): tiền chỉ đổi chỗ BIDV → Tiền mặt, không phải chi */
    else if(code==='ruttm'&&s0!=='tm'&&t==='chi'){row.t='mv';row.s=s0;row.s2='tm';row.c='';}
    /* rút tiền từ ví điện tử về BIDV (Vy 01/12/2026): tiền đổi chỗ Ví → BIDV, không phải đổi tiền mặt.
       Ảnh BIDV (dòng thu) giữ số dư — đó là số dư BIDV. Ảnh ví (dòng chi) bỏ số dư — đó là số dư ví,
       để vào chuỗi BIDV thì báo đứt oan. */
    else if(code==='rutvi'&&s0==='bidv'&&t==='thu'){row.t='mv';row.s='vi';row.s2='bidv';row.c='';}
    /* MB, ZaloPay (14/12/2026): chuyển sang / rút về — dòng BIDV giữ số dư BIDV */
    else if(MV_AI[code]&&t===MV_AI[code][1]){const ng=MV_AI[code][0]; row.t0=t;row.t='mv';row.decided=1;row.c=''; if(t==='thu'){row.s=ng;row.s2=s0;}else{row.s=s0;row.s2=ng;}}
    else if(code==='rutvi'&&s0==='vi'&&t==='chi'){row.t='mv';row.s='vi';row.s2='bidv';row.c='';delete row.b;}
    /* đổi tiền mặt hộ người khác (Vy 17/10/2026): không phải thu hay chi, chỉ là tiền đổi chỗ */
    else if(code==='doitm'&&s0!=='tm'){row.t0=t;row.t='mv';row.doi=1;row.decided=1;if(t==='thu'){row.s='tm';row.s2=s0;}else{row.s=s0;row.s2='tm';}row.c='';}
    else if(validCode(code,t))row.c=code;
    out.push(row);
  });
  return out;
}
const MV_AI={napmb:['mb','chi'],rutmb:['mb','thu'],napzp:['zp','chi'],rutzp:['zp','thu']};
/* Liệt kê nguyên văn dòng hỏng kèm lý do, để Vy sửa tay hoặc chép lại. */
function khoiBoQua(){
  if(!boQua.length)return '';
  return `<div class="warn" style="margin-top:0">
    <b>${boQua.length} dòng không đọc được nên đã bỏ qua</b>
    <div style="margin-top:4px">Sổ sẽ thiếu đúng những khoản này. Sửa lại rồi dán thêm, hoặc ghi tay ở dưới.</div>
    ${boQua.map(x=>`<div style="margin-top:9px;padding-top:9px;border-top:1px solid var(--warnbd)">
      <div style="font-size:12px;font-weight:600">Dòng ${x.so} — ${esc(x.ly)}</div>
      <div class="mono" style="margin-top:4px;padding:7px 9px;border-radius:8px;
        word-break:break-all;white-space:pre-wrap;background:rgba(0,0,0,.05)">${esc(x.goc)}</div>
    </div>`).join('')}
  </div>`;
}
/* hóa đơn SPayLater dán ở tab Nhập (Vy 28/11/2026): KHÔNG ghi ngay — giữ trong splCho, hiện trên màn Kiểm tra,
   chỉ vào sổ khi Vy bấm Lưu (như mọi dòng khác). Hóa đơn đã trả thì A.I để trống hạn: chỉ nhận khi cùng lần dán
   có khoản thanh toán đúng bằng tổng hóa đơn. Sai thì báo lý do như dòng hỏng. */
let splTuDan=[], splCho=[];
function splDocDan(){
  const nhom=[]; splTuDan.forEach(l=>{ if(/^splhd/i.test(l)||!nhom.length)nhom.push([]); nhom[nhom.length-1].push(l); });
  splTuDan=[]; const ds=[];
  nhom.forEach(ls=>{
    const h=splDoc(ls.join('\n'),1), cu=splDS().find(x=>x.k===h.k);
    if(!h.loi.length&&cu&&cu.tra)h.loi.push(splTen(h.k)+' đã trả rồi, không cập nhật.');
    if(!h.loi.length&&ds.some(x=>x.k===h.k))h.loi.push(splTen(h.k)+' bị dán hai lần, chỉ lấy lần đầu.');
    if(h.loi.length){boQua.push({so:'SPayLater',ly:h.loi.join(' '),goc:ls[0]});return;}
    ds.push({k:h.k,han:h.han,tong:h.tong,mon:h.mon,cu:!!cu,goc:ls[0]});
  });
  return ds;
}
/* khoản thanh toán hóa đơn SPayLater: chi BIDV / Ví, đúng tổng hóa đơn, trả SAU tháng hóa đơn */
const splKhop=(t,hd)=>t.t==='chi'&&t.s!=='tm'&&t.a===hd.tong&&t.d.slice(0,7)>hd.k;
const laSplTen=t=>/spaylater|shopee/.test(noAccent(t.n0||t.n||''));
/* hóa đơn của dòng đang chờ lưu: hóa đơn dán cùng lần, hoặc hóa đơn chưa trả đã có trong sổ */
const splCuaP=t=>t.splK?(splCho.find(x=>x.k===t.splK)||splChuaTra().find(x=>x.k===t.splK)||null):null;
function splGhepP(){
  const dung=new Set();
  const ghep=hd=>{
    const ung=pending.filter(t=>!t.splK&&!t.splBo&&!t.dup&&splKhop(t,hd));
    const t=ung.find(laSplTen)||ung[0];
    if(t){t.splK=hd.k; dung.add(hd.k);}
  };
  splCho.forEach(ghep);
  /* hóa đơn đã nằm trong sổ mà chưa trả: chỉ ghép dòng có chữ SPayLater / Shopee */
  splChuaTra().filter(x=>!splCho.some(y=>y.k===x.k)).forEach(hd=>{
    const t=pending.find(t=>!t.splK&&!t.splBo&&!t.dup&&splKhop(t,hd)&&laSplTen(t));
    if(t)t.splK=hd.k;
  });
  /* hóa đơn không có hạn trả mà cũng không có khoản thanh toán → không biết dự trù vào tháng nào */
  splCho=splCho.filter(hd=>{
    if(hd.han||dung.has(hd.k))return true;
    boQua.push({so:'SPayLater',ly:splTen(hd.k)+' chưa có hạn trả, và lần dán này không có khoản thanh toán đúng '+money(hd.tong)+'. Hóa đơn chưa trả cần hạn trả (2026-12-10).',goc:hd.goc});
    return false;
  });
}
function splBoP(i){const t=pending[i]; t.splBo=1; delete t.splK; render();}
/* hóa đơn sẽ ghi khi bấm Lưu: có hạn, hoặc khoản thanh toán của nó đang được chọn */
const splSeGhi=()=>splCho.filter(hd=>hd.han||pending.some(t=>t.keep&&t.splK===hd.k));
/* đã có trong sổ: cùng ngày, cùng số tiền, cùng nguồn và cùng SỐ DƯ sau giao dịch — kể cả khi mã đối tác khác,
   hoặc dòng cũ đã tách nhiều mục (cộng các mục chung sg) (Vy 28/11/2026) */
function daCoTheoSoDu(t){
  if(!t.b)return false;
  const sg={};
  const co=DB.txns.some(x=>{
    if(x.d!==t.d||x.b!==t.b||(x.s||'bidv')!==(t.s||'bidv'))return false;
    if(x.sg){sg[x.sg]=(sg[x.sg]||0)+x.a; return false;}
    return x.a===t.a&&x.t===t.t;
  });
  return co||Object.values(sg).some(v=>v===t.a);
}
/* Giữ bản đang dở ở tab Nhập (Vy 30/11/2026): chữ vừa dán và màn Kiểm tra chưa bấm Lưu nằm trong bộ nhớ trình
   duyệt của máy, thoát app mở lại vẫn còn. KHÔNG phải sổ: chỉ máy này thấy, bấm Lưu hoặc Quay lại là xóa. */
const NHAP_KHO='sochi:nhap', DAN_KHO='sochi:dan';
let danNhap='', nhapLuc=0;
function giuDan(v){danNhap=v; try{v?localStorage.setItem(DAN_KHO,v):localStorage.removeItem(DAN_KHO);}catch(e){}}
function giuNhap(){try{
  if(pending)localStorage.setItem(NHAP_KHO,JSON.stringify({luc:nhapLuc||Date.now(),pending,splCho,boQua}));
  else localStorage.removeItem(NHAP_KHO);}catch(e){}}
function layNhap(){try{
  danNhap=localStorage.getItem(DAN_KHO)||'';
  const d=JSON.parse(localStorage.getItem(NHAP_KHO)||'null');
  if(d&&Array.isArray(d.pending)&&!pending){pending=d.pending; splCho=d.splCho||[]; boQua=d.boQua||[]; nhapLuc=d.luc||Date.now();}
}catch(e){}}
function boNhap(){pending=null; splCho=[]; nhapLuc=0; render();}
function doPaste(){
  Object.keys(open).concat(Object.keys(quyChon)).forEach(k=>{if(/^q?p\d+$/.test(k)){delete open[k];delete quyChon[k];}});
  const raw=document.getElementById('paste').value; nhapLuc=0;
  splTuDan=[];
  const rows=parsePaste(raw);
  splCho=splTuDan.length?splDocDan():[];
  if(!rows.length&&!splCho.length){
    if(boQua.some(b=>b.so==='SPayLater')){pending=[];msg='';render();return;}
    flash('Chưa đọc được dòng nào. Mỗi dòng cần đủ: ngày | nguồn | chi/thu | số tiền | nội dung | nhóm | số dư | mã đối tác','err');return;}
  /* fid = ngày | số tiền | đối tác. Hai lần chuyển cùng ngày, cùng số tiền, cùng người là chuyện thường
     (trà 15.000 sáng và chiều) → chỉ coi là MỘT khoản khi giờ và số dư cũng không khác nhau (Vy 30/11/2026).
     Trước đây khớp fid là bỏ: dòng thứ hai cùng lần dán biến mất, dòng đã có trong sổ bị bỏ chọn. */
  const khac=(x,t)=>(x.tm&&t.tm&&x.tm!==t.tm)||(x.b&&t.b&&x.b!==t.b);
  const theoFid={}; DB.txns.forEach(x=>{(theoFid[fid(x)]=theoFid[fid(x)]||[]).push(x);});
  const have={}, taken=new Set();
  pending=[];
  rows.forEach(t=>{
    t.w=walletOf(t); t.q=isQR(t);
    /* A.I ghi "Thu khác" chung chung là chưa biết nhóm: để trống cho Vy chọn, kẻo tiền quỹ lẫn vào Thu nhập (Vy 20/12/2026) */
    if(t.t==='thu'&&t.c==='tkhac')t.c='';
    if(t.t!=='mv'&&!t.c){
      if(t.p&&DB.rules['p:'+t.p]) t.c=DB.rules['p:'+t.p];
      else if(!t.q){
        const k=merchantKey(t.n0||t.n);
        t.c=DB.rules['k:'+k]||guessCode(t)||'';
      }
      t.c=refineByTime(t.c,t.tm);
      if(t.c&&groupOf(t.c).k!==t.t)t.c='';
    }
    /* cùng lần dán: chỉ bỏ dòng A.I chép lặp y hệt (không khác giờ, không khác số dư) */
    const f=fid(t); if((have[f]||[]).some(x=>!khac(x,t)))return; (have[f]=have[f]||[]).push(t);
    t.dup=(theoFid[f]||[]).some(x=>!khac(x,t))||daCoTheoSoDu(t); t.keep=!t.dup;
    if(t.dup)t.warn='Đã có trong sổ, bỏ chọn sẵn';
    else{
      const old=findReplace(t,taken);
      if(old){
        t.rep={id:String(old.id),d:old.d,n:old.n,c:old.c||''};
        t.repDo=null; taken.add(String(old.id));
      }else if(t.s==='vi'&&t.t==='chi'){
        const near=DB.txns.find(x=>x.t==='chi'&&x.w&&x.a===t.a&&
          Math.abs((new Date(x.d)-new Date(t.d))/864e5)<=2);
        if(near)t.warn='Có thể trùng: đã ghi một khoản '+money(t.a)+' qua ví từ BIDV ngày '+ddmm(near.d);
      }
    }
    pending.push(t);
  });
  pending.sort((a,b)=>(b.d+' '+(b.tm||'')).localeCompare(a.d+' '+(a.tm||'')));
  splGhepP();
  msg=''; render();
}
const needCat=t=>t.keep&&((t.t!=='mv'&&!t.c&&!t.splK&&!laMhChi(t))||(t.t==='mv'&&t.s2==='vi'&&!t.decided));
const needRep=t=>t.keep&&!!t.rep&&t.repDo===null;
function repYes(i){const t=pending[i];t.repDo=1;
  if(!t.c&&t.rep&&t.rep.c&&groupOf(t.rep.c).k===t.t)t.c=t.rep.c;
  render();}
function repNo(i){pending[i].repDo=0;render();}
/* khoản cố định chưa có mã mà giao dịch này trông giống nó thì gợi ý gắn */
function suggestFixed(t){
  if(!t.p||t.t!=='chi'||!t.c)return null;
  const g=groupOf(t.c).id;
  return fxThang(t.d).find(it=>!it.mp&&groupOf(codeOf(it,t.d)).id===g
    &&it.a&&t.a>=it.a*0.3&&t.a<=it.a*1.1)||null;
}
function bindFixed(id,mp){
  DB.fixedItems=fixedItems().map(x=>x.id===id?Object.assign({},x,{mp}):x);
  save(); render();
}
function commit(){
  /* thu nợ dư mà Vy chọn "nhờ rút tiền mặt" / "thu khác" → ghi thành 2 dòng (Vy 09/11/2026) */
  if(pending.some(needHoan)||pending.some(needUng))return;
  if(!pending.some(t=>t.keep)&&!splSeGhi().length)return;
  const goc=new Map();   /* dòng cùng lần nhập → id sẽ ghi, để khoản hoàn gắn được vào khoản chưa vào sổ */
  const splTra={};       /* tháng hóa đơn SPayLater → {d,id} khoản trả nó trong lần lưu này */
  const phanU=phanUngP();
  const add=pending.filter(t=>t.keep).flatMap(t=>{const du=duCho(t), pu=phanU.get(t);
    /* nhận lại tiền ứng nhiều hơn số còn chờ, Vy chọn "Thu khác" → 2 dòng (Vy 30/11/2026) */
    const ds=pu&&pu.du>0&&t.ungDu==='khac'?tachUngDu(t):du>0&&(t.duC==='doi'||t.duC==='khac')?tachDu(t,du,t.duC):[t];
    return ds.map(x=>[t,x]);}).map(([t0,t])=>{
    const o={id:idMoi(),d:t.d,a:t.a,t:t.t,n:t.n,s:t.s||'bidv'};
    if(!goc.has(t0))goc.set(t0,o.id);
    if(t===t0&&laHoan(t)&&t.hoanP&&t.hoanP!=='khong')o._hp=t.hoanP;
    if(laNhanUng(t)&&phanU.get(t0))o._ups=phanU.get(t0).ds.filter(p=>p.a>0);
    if(t.t==='mv')o.s2=t.s2||'vi'; else o.c=t.c;
    if(t.mt&&t===t0&&mtDs(t).some(g=>g.id===t.mt))o.mt=t.mt;
    if(t.tm)o.tm=t.tm; if(t.b)o.b=t.b; if(t.p)o.p=t.p;
    if(t.qn){o.quy=t.quy; o.qn=t.qn; o.c1=t.c1||''; if(t.debt)o.debt=t.debt;}
    if(t.t==='chi'&&o.s==='zp'){if(t.zq)o.zq=1; else if(t.zpm)o.zpm=t.zpm;}
    if(t.han)o._han=t.han; if(t.ng)o._ng=t.ng; if(t.doi)o.doi=1;
    if(t.w)o.w=t.w; if(t.q)o.q=1; if(t.sg)o.sg=t.sg; if(t.n0&&t.n0!==t.n)o.n0=t.n0; if(t.ai&&o.c==='gd_sn')o.ai=t.ai;
    /* khoản thanh toán SPayLater: tách luôn theo món của hóa đơn, như splTach (Vy 28/11/2026) */
    const hd=t===t0&&t.t==='chi'?splCuaP(t):null;
    if(hd){
      const sg=maSg('s');
      const parts=hd.mon.map(m=>{const x=Object.assign(splitDong(o,{code:m.c||'',a:m.a},sg),{id:idMoi(),n:m.n,spl:hd.k});
        if(!m.c)delete x.c; if(m.gop)x.gop=m.gop; return x;});
      goc.set(t0,parts[0].id); splTra[hd.k]={d:o.d,id:String(parts[0].id)};
      return parts;
    }
    return [o];}).flat().flatMap(o=>{if(!o.zq)return [o]; const ds=quyChiTach(Object.assign({},o,{c1:o.c})); if(ds)return ds; delete o.zq; return [o];});
  add.forEach(o=>{ if(!o._hp)return;
    o.hoan=o._hp[0]==='p'?goc.get(pending[+o._hp.slice(1)]):o._hp; delete o._hp; if(!o.hoan)delete o.hoan; });
  add.forEach(o=>{ if(!o._ups)return;
    o.ungDs=o._ups.map(p=>({id:String(p.v[0]==='p'?goc.get(pending[+p.v.slice(1)]):p.v),a:p.a})); delete o._ups; });
  const drop=new Set(pending.filter(t=>t.keep&&t.rep&&t.repDo===1).map(t=>t.rep.id));
  hoiChot({bo:DB.txns.filter(x=>drop.has(String(x.id))),them:add},()=>{
    if(drop.size)DB.txns=DB.txns.filter(x=>!drop.has(String(x.id)));
    DB.txns=DB.txns.concat(add);
    add.forEach(t=>{if(t.qn){if(t.quy===1)quyThem(t); return;} if(t.quy)return; noTuGD(t,t._han,t._ng); ganNg(t,t._ng);}); add.forEach(t=>{delete t._han; delete t._ng;});
    /* hóa đơn SPayLater dán cùng lần: giờ mới vào sổ; hóa đơn có khoản trả trong lần này thì ghi đã trả */
    const hdMoi=splSeGhi();
    DB.spl=splDS().filter(x=>!hdMoi.some(y=>y.k===x.k))
      .concat(hdMoi.map(x=>({k:x.k,han:x.han,tong:x.tong,mon:x.mon,tra:null})))
      .map(x=>splTra[x.k]&&!x.tra?Object.assign({},x,{tra:splTra[x.k]}):x);
    save();
    const nDrop=drop.size, nTach=Object.keys(splTra).length;
    pending=null; splCho=[]; nhapLuc=0; giuDan(''); msg=''; cursor=new Date(); go('home'); autoBackup();
    const bao=[nDrop?'Đã thay '+nDrop+' khoản cũ bằng khoản mới.':'',
      hdMoi.length?'Đã ghi '+hdMoi.map(x=>splTen(x.k)).join(', ')+' vào tab Nợ.':'',
      nTach?'Đã tách '+nTach+' khoản thanh toán SPayLater theo món.':''].filter(Boolean).join(' ');
    if(bao)flash(bao,'ok');
  });
}

/* ==================== tính toán ==================== */
/* giao dịch gốc của tháng, đúng như đã ghi — dùng cho danh sách tab Giao dịch */
const monthRaw=d=>{const k=ym(d), mk='mr'+k;
  if(mk in _memo)return _memo[mk];
  return _memo[mk]=DB.txns.filter(t=>t.d.slice(0,7)===k)};
/* Khoản hoàn đã gắn vào khoản chi gốc (t.hoan = id khoản chi; Vy duyệt phác thảo đợt 8, 24/11/2026)
   KHÔNG phải tiền thu: nó là chi ÂM trong đúng nhóm của khoản gốc, tính vào THÁNG NHẬN HOÀN
   (tháng đã chốt không đổi số). Ví dụ: tiền xe 300.000 (05/10) − hoàn 70.000 (11/10) → Học tập 230.000,
   Thực thu −70.000, Thực chi −70.000, số dư không đổi. Mọi phép cộng qua monthTx tự trừ đúng. */
const hoanGoc=t=>{if(t.t!=='thu'||!t.hoan)return null; const g=txById()[String(t.hoan)];
  return g&&g.t==='chi'&&g.c?g:null;};
const txById=()=>{if('tid' in _memo)return _memo.tid; const m={}; DB.txns.forEach(t=>{m[String(t.id)]=t;}); return _memo.tid=m;};
/* ---- Mua hộ (Vy duyệt phác thảo 57, 29/12/2026) ----
   Khoản chuyển vào MB gắn tag Mua hộ: t.mh = {n: mua gì, tu: id khoản tiền vào}. Khoản chi từ MB trả món đó: t.mh = id khoản chuyển.
   Phần mua hộ KHÔNG tính vào thu, chi ở bất kỳ đâu: khoản tiền vào chỉ còn tính phần của Vy, khoản chi trả món thì bỏ hẳn.
   Mọi phép cộng thu chi qua monthTx tự bỏ; số dư từng nguồn vẫn tính đủ (balances, balSrcAt đọc thẳng DB.txns),
   nên bảng (1)…(5) có thêm dòng "± Tiền mua hộ" = nhận trong tháng − trả trong tháng, để cộng ra đúng số dư cuối tháng.
   Ví dụ (số giả): nhận 500.000, chuyển MB giữ 480.000 mua hộ → Thực thu 20.000, ± Tiền mua hộ +480.000; tháng trả 480.000 → −480.000. */
const mhMap=()=>{if('mhm' in _memo)return _memo.mhm; const m={};
  DB.txns.forEach(x=>{if(x.t==='mv'&&x.mh&&typeof x.mh==='object'&&x.mh.tu)m[String(x.mh.tu)]=(m[String(x.mh.tu)]||0)+x.a;}); return _memo.mhm=m;};
const mhTru=t=>t&&t.t==='thu'?Math.min(t.a,mhMap()[String(t.id)]||0):0;
const laMhChi=t=>!!t&&t.t==='chi'&&typeof t.mh==='string'&&!!t.mh;
const laMhMv=t=>!!t&&t.t==='mv'&&!!t.mh&&typeof t.mh==='object';
const mhMv=()=>DB.txns.filter(laMhMv);
const mhTra=m=>DB.txns.find(t=>laMhChi(t)&&t.mh===String(m.id));
function mhThang(d){
  const l=monthRaw(d), vao=l.filter(t=>mhTru(t)>0), ra=l.filter(laMhChi);
  return {vao,ra,nhan:vao.reduce((s,t)=>s+mhTru(t),0),tra:sum(ra),get v(){return this.nhan-this.tra;}};
}
const monthTx=d=>{const k=ym(d), mk='mt'+k;
  if(mk in _memo)return _memo[mk];
  return _memo[mk]=monthRaw(d).filter(t=>!laMhChi(t)).map(t=>{const tr=mhTru(t); return tr?(t.a>tr?Object.assign({},t,{a:t.a-tr,_mh:tr}):null):t;}).filter(Boolean).map(t=>{const g=hoanGoc(t);
    return g?Object.assign({},t,{t:'chi',c:g.c,a:-t.a,_hoan:t}):t;});};
/* tổng đã hoàn cho từng khoản chi gốc (mọi tháng) */
const daHoan=()=>{if('dh' in _memo)return _memo.dh; const m={};
  DB.txns.forEach(t=>{const g=hoanGoc(t); if(g)m[String(g.id)]=(m[String(g.id)]||0)+t.a;}); return _memo.dh=m;};
const sum=l=>l.reduce((s,t)=>s+t.a,0);
const sumChi=l=>sum(l.filter(t=>t.t==='chi'));
const sumThu=l=>sum(l.filter(t=>t.t==='thu'));
function byGroup(list){
  const m={}; list.filter(t=>t.t==='chi').forEach(t=>{const g=groupOf(t.c).id;m[g]=(m[g]||0)+t.a;});
  return Object.entries(m).sort((a,b)=>b[1]-a[1]);
}
/* Cơ cấu chi tiêu (Vy duyệt 11/10/2026) = (3) Thực chi + phần cho mượn CHƯA thu về của tháng.
   · bỏ trả nợ cá nhân (nó nằm ở dòng (5)); trả góp ở lại.
   · nhóm Cho mượn = cho mượn − thu nợ đã về trong tháng = dòng (4); âm thì tính 0.
   Tính theo THÁNG chứ không theo từng khoản: phần lớn khoản thu nợ trong sổ không gắn với khoản
   cho vay nào, nên không biết lần thu nào trả cho khoản nào. Dùng chung cho Tổng quan và Xu hướng. */
function coCau(d){
  const mk='cc'+ym(d); if(mk in _memo)return _memo[mk];
  const list=monthTx(d).filter(t=>{ if(t.t!=='chi')return false; const g=groupOf(t.c).id;
    return g!=='muon'&&!(g==='trano'&&t.c!=='trano_gop'); });
  const muon=Math.max(0,bangTien(d).choRong), nhom=byGroup(list);
  if(muon)nhom.push(['muon',muon]);
  /* nhóm chỉ có tiền hoàn mà không có chi trong tháng thì ra số âm — không vẽ ô âm */
  for(let i=nhom.length-1;i>=0;i--)if(nhom[i][1]<=0)nhom.splice(i,1);
  nhom.sort((a,b)=>b[1]-a[1]);
  return _memo[mk]={list,muon,nhom,tong:nhom.reduce((s,x)=>s+x[1],0)};
}
/* Các khoản cho mượn của tháng CHƯA thu về — đúng những khoản đang cộng vào ô Cho mượn (Vy 11/10/2026).
   Mỗi lần thu nợ trong tháng gạch đi MỘT khoản cho mượn cùng số tiền; nếu lần thu đó đã gắn với một
   khoản trong sổ nợ thì ưu tiên khoản cho mượn cùng tên. Lần thu không khớp trọn khoản nào (thu một
   phần) thì gom vào `le` và hiện thành một dòng trừ riêng — KHÔNG đoán nó thuộc khoản nào.
   Tổng các dòng − le = cho mượn − thu nợ của tháng = dòng (4). */
function muonChuaThu(d){
  const l=monthTx(d), lk=debtLinks();
  const con=l.filter(t=>t.t==='chi'&&groupOf(t.c).id==='muon').sort((a,b)=>a.d<b.d?-1:1);
  let le=0;
  l.filter(t=>t.t==='thu'&&groupOf(t.c).id==='thuno').forEach(c=>{
    const dt=DB.debts.find(x=>x.id===lk[String(c.id)]);
    let i=dt?con.findIndex(t=>t.a===c.a&&cleanName(t.n)===dt.name):-1;
    if(i<0)i=con.findIndex(t=>t.a===c.a);
    if(i>=0)con.splice(i,1); else le+=c.a;
  });
  return {rows:con,le};
}
function bySub(list,gid){
  const m={}; list.filter(t=>t.t==='chi'&&groupOf(t.c).id===gid).forEach(t=>{m[t.c]=(m[t.c]||0)+t.a;});
  return Object.entries(m).sort((a,b)=>b[1]-a[1]);
}

/* ==================== bản đồ khối ==================== */
/* Ô lớn nhất chiếm cột trái, phần còn lại xếp chồng bên phải.
   Ô nhỏ được cấp chiều cao tối thiểu để luôn đọc và bấm được; phần trăm in trong ô
   luôn là con số thật, nên dù diện tích có xê dịch chút thì thông tin vẫn đúng. */
function layoutBlocks(items,W,H){
  if(!items.length)return [];
  if(items.length===1)return [Object.assign({},items[0],{x:0,y:0,w:W,h:H})];
  let list=items.slice().sort((a,b)=>b.v-a.v);
  /* tối đa 6 ô, thừa thì dồn vào Khác */
  if(list.length>6){
    const tailv=list.slice(5).reduce((s,x)=>s+x.v,0);
    const merged=list.slice(5);
    list=list.slice(0,5).concat([{id:'__o',name:'Khác',v:tailv,col:gcA('#8794A0'),sub:true,merged}]);
  }
  const oi=list.findIndex(x=>x.id==='__o');
  if(oi>-1&&oi<list.length-1)list.push(list.splice(oi,1)[0]);

  const total=list.reduce((s,i)=>s+i.v,0), share=list[0].v/total, rest=total-list[0].v;
  const w0=Math.round(Math.max(0.30,Math.min(0.60,share))*W);
  const out=[Object.assign({},list[0],{x:0,y:0,w:w0,h:H})];
  const tail=list.slice(1), MINH=26;
  /* chiều cao thô theo tiền, kê sàn tối thiểu rồi chuẩn hóa lại cho vừa khung */
  let raw=tail.map(it=>Math.max(MINH,rest?it.v/rest*H:H/tail.length));
  const sumRaw=raw.reduce((a,b)=>a+b,0);
  raw=raw.map(r=>r/sumRaw*H);
  let y=0;
  tail.forEach((it,i)=>{
    const hh=i===tail.length-1?H-y:Math.round(raw[i]);
    out.push(Object.assign({},it,{x:w0,y,w:W-w0,h:hh})); y+=hh;
  });
  return out;
}
/* nền tối: nét và thanh nhỏ sáng lên cho rực, mảng lớn trầm xuống cho đỡ chói */
let DARK=false;
function sysDark(){try{return window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;}catch(e){return false;}}
function applyTheme(){
  const m=(DB.opts&&DB.opts.theme)||'auto';
  DARK=m==='dark'?true:m==='light'?false:sysDark();
  try{document.documentElement.setAttribute('data-theme',DARK?'dark':'light');}catch(e){}
  try{const tc=document.getElementById('themeColorMeta');if(tc)tc.setAttribute('content',DARK?'#0C1330':'#F3F6FB');}catch(e){}
}
function setTheme(v){DB.opts=Object.assign({},DB.opts,{theme:v});save();applyTheme();render();}
function mixc(hex,to,k){
  const a=parseInt(hex.slice(1),16), b=parseInt(to.slice(1),16);
  const r=Math.round((((a>>16)&255)*(1-k)+((b>>16)&255)*k));
  const g=Math.round((((a>>8)&255)*(1-k)+((b>>8)&255)*k));
  const c=Math.round(((a&255)*(1-k)+(b&255)*k));
  return '#'+((1<<24)+(r<<16)+(g<<8)+c).toString(16).slice(1);
}
const gcA=h=>DARK&&h[0]==='#'?mixc(h,'#FFFFFF',0.16):h;
const gcF=h=>DARK&&h[0]==='#'?mixc(h,'#0C1330',0.20):h;
function shade(hex,k){
  const n=parseInt(hex.slice(1),16);
  const r=Math.round(((n>>16)&255)*(1-k)+255*k), g=Math.round(((n>>8)&255)*(1-k)+255*k), b=Math.round((n&255)*(1-k)+255*k);
  return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);
}
function treemap(cc){
  const list=cc.list, chi=cc.tong;
  const W=350,H=178,G=3;
  let items,back='',crumb='';
  if(open.zoom==='__o'){
    const gs=cc.nhom.filter(([id,v])=>v/chi<0.03);
    const tot=gs.reduce((s,x)=>s+x[1],0);
    items=gs.map(([id,v])=>({id,name:groupOf(id).sn||groupOf(id).n,v,col:gcA(groupOf(id).c),
      pc:Math.max(1,Math.round(v/chi*100)),sub:false}));
    crumb='Các nhóm nhỏ';
  }else if(open.zoom){
    const g=groupOf(open.zoom), subs=bySub(list,open.zoom);
    items=subs.map(([code,v],i)=>({id:code,name:code===open.zoom?'chưa phân chi tiết':labelOf(code),
      v,col:gcA(shade(g.c,i*0.17)),sub:false}));
    crumb=g.n;
  }else{
    const gs=cc.nhom; let big=[],nho=0;
    gs.forEach(([id,v])=>{ if(v/chi>=0.03)big.push({id,name:groupOf(id).sn||groupOf(id).n,v,
      col:gcA(groupOf(id).c),sub:groupOf(id).subs.length>0}); else nho+=v; });
    if(nho>0)big.push({id:'__o',name:'Khác',v:nho,col:gcA('#8794A0'),sub:true});
    items=big;
  }
  if(!items.length)return '';
  if(crumb)back=`<div class="stack-note" style="margin-bottom:8px"><span><button style="background:none;border:0;padding:0;color:var(--jade);font-weight:600;font-size:12.5px" onclick="zoomOut()">‹ tất cả nhóm</button> · ${esc(crumb)}</span></div>`;
  const boxes=layoutBlocks(items,W,H);
  let sv='';
  boxes.forEach(b=>{
    b.pc=Math.max(1,Math.round(b.v/chi*100));
    const w=Math.max(0,b.w-G), h=Math.max(0,b.h-G);
    /* ô có cấp 2 thì mở ra, ô còn lại nhảy sang danh sách giao dịch */
    const act=b.id==='__o'?`zoomIn('__o')`:`pickTx('${b.id}')`;
    sv+=`<g style="cursor:pointer" onclick="${act}">
      <rect x="${b.x.toFixed(1)}" y="${b.y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="${gcF(b.col)}"></rect>`;
    if(w>=64&&h>=52){
      sv+=`<text x="${(b.x+11).toFixed(1)}" y="${(b.y+24).toFixed(1)}" font-size="13" fill="#fff">${esc(b.name)}</text>
        <text x="${(b.x+11).toFixed(1)}" y="${(b.y+45).toFixed(1)}" font-size="18" font-weight="600" fill="#fff">${b.pc}%</text>`;
      if(h>=70)sv+=`<text x="${(b.x+11).toFixed(1)}" y="${(b.y+63).toFixed(1)}" font-size="11.5" fill="#ffffffcc">${money(b.v)}</text>`;
      if(!open.zoom&&b.sub&&h>=88)sv+=`<text x="${(b.x+11).toFixed(1)}" y="${(b.y+81).toFixed(1)}" font-size="10.5" fill="#ffffffaa">chạm để xem chi tiết</text>`;
    }else if(w>=56&&h>=32){
      sv+=`<text x="${(b.x+9).toFixed(1)}" y="${(b.y+17).toFixed(1)}" font-size="11" fill="#fff">${esc(b.name)}</text>
        <text x="${(b.x+9).toFixed(1)}" y="${(b.y+32).toFixed(1)}" font-size="13" font-weight="600" fill="#fff">${b.pc}%</text>`;
    }else if(w>=46&&h>=18){
      sv+=`<text x="${(b.x+7).toFixed(1)}" y="${(b.y+14).toFixed(1)}" font-size="11" fill="#fff">${esc(b.name)} ${b.pc}%</text>`;
    }
    sv+=`</g>`;
  });
  return back+`<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block" role="img">
    <title>Cơ cấu chi tiêu theo nhóm</title>${sv}</svg>`;
}
/* ==================== chia một giao dịch thành nhiều mục ==================== */
let splitting=null;
/* Tách một giao dịch thành nhiều mục, mỗi mục chọn được NHÓM BẤT KỲ (Vy duyệt phác thảo đợt 8, 24/11/2026).
   Hai mục đặc biệt, chỉ khi tiền đi / về qua BIDV hoặc Ví:
   · dòng chi: "Ứng trước · chờ nhận lại" (mã muon_ung, từ 30/11/2026). SP_UNG cũ ("nhận lại tiền mặt ngay",
     thành chuyển nguồn sang Tiền mặt) không còn được mời chọn, chỉ giữ để đọc dữ liệu cũ;
   · dòng thu: "Đổi tiền mặt" (SP_DOI) → phần đó là tiền Vy đã đưa tiền mặt trước, nay nhận vào ngân hàng.
   Ví dụ: Trà sữa 56.000 = Cà phê 28.000 + Ứng trước 28.000 (Vy nhận lại tiền mặt trong ngày). */
const SP_UNG='__ung', SP_DOI='__doi';
const coTach=t=>(t.t==='chi'||t.t==='thu')&&!t.debt&&!t.xoa&&!t.qn;
/* mã nhóm tách: thêm đuôi ngẫu nhiên — hai lần tách trong cùng một mili-giây từng trùng mã,
   làm chuỗi đối chiếu BIDV gộp hai giao dịch khác nhau thành một */
const maSg=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
function splitStart(mode,ref){
  if(mode==='pending')ghiNeo('rev-'+ref);
  const t=mode==='pending'?pending[ref]:DB.txns.find(x=>String(x.id)===ref);
  if(!t||!coTach(t))return;
  const nua=Math.round(t.a/2);
  splitting={mode,ref,total:t.a,name:t.n,kind:t.t,s:t.s||'bidv',
    rows:[{code:t.c||'',a:t.a-nua},{code:'',a:nua}]};
  render();
}
function splitSet(i,v){const n=parseAmt(v);splitting.rows[i].a=isNaN(n)?0:Math.round(n);render();}
function splitMa(i,v){splitting.rows[i].code=v;render();}
function splitThem(){const con=splitting.total-splitting.rows.reduce((s,r)=>s+r.a,0);
  splitting.rows.push({code:'',a:Math.max(0,con)});render();}
function splitXoa(i){if(splitting.rows.length<=2)return; splitting.rows.splice(i,1);render();}
function splitCancel(){splitting=null;render();}
/* một mục → một dòng giao dịch, giữ ngày giờ, số dư ngân hàng, mã đối tác của dòng gốc */
function splitDong(t,r,sg){
  const o=Object.assign({},t,{a:r.a,split:1,sg}); delete o.c; delete o.doi; delete o.s2;
  if(r.code===SP_UNG){o.t='mv';o.s=t.s||'bidv';o.s2='tm';o.doi=1;}
  else if(r.code===SP_DOI){o.t='mv';o.s='tm';o.s2=t.s||'bidv';o.doi=1;}
  else{o.t=t.t;o.c=r.code;}
  return o;
}
function splitSave(){
  const rows=splitting.rows, sum=rows.reduce((s,r)=>s+r.a,0);
  if(rows.length<2){flash('Cần ít nhất hai mục.','err');return;}
  if(rows.some(r=>!r.code||!(r.a>0))){flash('Mục nào cũng cần chọn nhóm và có số tiền.','err');return;}
  if(sum!==splitting.total){flash('Tổng các mục là '+money(sum)+', phải bằng '+money(splitting.total)+'.','err');return;}
  const n=rows.length;
  if(splitting.mode==='pending'){
    const t=pending[splitting.ref], sg=maSg('s');
    pending.splice(splitting.ref,1,...rows.map(r=>splitDong(t,r,sg)));
    splitting=null; flash('Đã chia thành '+n+' mục.','ok'); return;
  }
  const t=DB.txns.find(x=>String(x.id)===splitting.ref); if(!t){splitting=null;render();return;}
  const sg=t.sg||maSg('s');
  const parts=rows.map(r=>Object.assign(splitDong(t,r,sg),{id:idMoi()}));
  hoiChot({bo:[t],them:parts},()=>{
    /* khoản hoàn đang gắn vào dòng gốc → gắn sang mục chi đầu tiên */
    const p0=parts.find(p=>p.t==='chi');
    DB.txns.forEach(x=>{if(String(x.hoan)===String(t.id)){if(p0)x.hoan=p0.id; else delete x.hoan;}});
    DB.txns=DB.txns.filter(x=>x!==t).concat(parts); splitting=null; save();
    flash('Đã chia thành '+n+' mục.','ok');});
}
/* ô chọn nhóm cho một mục: mọi nhóm cùng loại (chi / thu) + mục đặc biệt */
/* Nút chọn nhóm cho một mục → mở màn "Chọn nhóm" quen thuộc (Hay dùng, ô lọc, nhóm → mục con), thay danh sách
   thả xuống ~60 dòng (Vy duyệt phác thảo đợt 10, 30/11/2026). Mục đặc biệt nằm đầu màn chọn:
   chi → "Ứng trước · chờ nhận lại" (muon_ung, chờ nhận lại — không còn là "nhận lại tiền mặt ngay");
   thu qua BIDV/Ví → "Đổi tiền mặt" (SP_DOI). SP_UNG cũ vẫn đọc được nhưng không còn được mời chọn. */
const splitTen=c=>c===SP_DOI?'Đổi tiền mặt':c===SP_UNG?'Ứng trước · nhận lại tiền mặt':c==='muon_ung'?'Ứng trước · chờ nhận lại':labelOf(c);
function splitChon(i,r){
  return `<button class="ch-pill${r.code?'':' need'}${r.code==='muon_ung'||r.code===SP_DOI?' dac':''}" onclick="openPicker('split','${i}','${splitting.kind}')" aria-label="Nhóm của mục ${i+1}">${r.code?esc(splitTen(r.code)):'chọn nhóm'} ▾</button>`;
}
function vSplit(){
  const rows=splitting.rows, sum=rows.reduce((s,r)=>s+r.a,0), left=splitting.total-sum, thieu=rows.some(r=>!r.code||!(r.a>0));
  let h=`<h2>Chia giao dịch</h2>
    <div class="panel"><div style="padding:13px 14px">
      <div class="src-n">${esc(splitting.name)}</div>
      <div class="src-m">${srcOf(splitting.s).n} · ${splitting.kind==='thu'?'tiền vào':'tiền ra'} · ${money(splitting.total)}</div></div>`;
  rows.forEach((r,i)=>{
    h+=`<div class="ch-r">${splitChon(i,r)}
      <input inputmode="numeric" value="${r.a?money(r.a):''}" placeholder="0" oninput="this.value=fmtTien(this.value)" onchange="splitSet(${i},this.value)" aria-label="Số tiền mục ${i+1}">
      <button class="ch-x" onclick="splitXoa(${i})" aria-label="Bỏ mục ${i+1}" ${rows.length<=2?'disabled':''}>✕</button></div>`;
  });
  h+=`<button class="ch-them" onclick="splitThem()">+ Thêm mục</button></div><div class="sp"></div>
    <div class="${left===0?'ok':'err'}">${left===0?'Tổng khớp '+money(splitting.total)+'.'
      :left>0?'Còn thiếu '+money(left)+' chưa phân.':'Thừa '+money(-left)+' so với số tiền giao dịch.'}</div>
    <div class="sp"></div>
    <button class="btn" ${left===0&&!thieu&&rows.length>1?'':'disabled'} onclick="splitSave()">Lưu ${rows.length} mục</button>
    <div class="sp"></div><button class="btn ghost" onclick="splitCancel()">Hủy</button>`;
  return h;
}

/* ==================== chỉ số tài chính ==================== */
const isFixed=gid=>fixedInGroup(gid)>0;
/* Nhịp tiêu: chỉ đo phần Vy chủ động điều chỉnh được.
   Mẫu số = tổng hạn mức linh hoạt trừ Tiết kiệm.
   Tử số  = chi thực tế cùng phạm vi, bỏ giao dịch đã khớp khoản cố định. */
/* ---------- thanh khoan kha dung ---------- */
function thanhKhoan(d){
  d=d||cursor;
  const mk="tk2"+ym(d); if(mk in _memo)return _memo[mk];
  const b=balances(), tien=(b.bidv||0)+(b.vi||0)+(b.tm||0);
  const pp=payPeriods(d), mt=metrics(d);
  const luongChuaVe=Math.max(0,pp.duKien-mt.thu);
  const dd=debtDue(d), noConPhai=dd.rows.reduce((s,r)=>s+r.conPhai,0);
  const gids={}; fxThang(d).forEach(it=>{gids[groupOf(codeOf(it,d)).id]=1;});
  let cdLeft=0; Object.keys(gids).forEach(g=>{cdLeft+=fixedOfGroup(g,d).left;});
  /* chỉ cộng khoản hẹn thu CHƯA tới ngày; qua ngày mà chưa thu thì thôi cộng, về lại danh sách chưa thu (Vy 27/09) */
  const k=ym(d), hnay=iso(new Date()); let henTong=0, henNgay="", henCuoi="", henSo=0, treo=[];
  const coLich={};
  (DB.debts||[]).forEach(x=>{
    if(x.kind!=="cho")return;
    const i=debtInfo(x); if(i.left<=0)return;
    const kh=ngKhoa(x); if(lichNg(kh)){coLich[kh]=(coLich[kh]||0)+i.left;return;}
    if(x.due&&x.due.slice(0,7)===k&&x.due>=hnay){henTong+=i.left; henSo++; if(!henNgay||x.due<henNgay)henNgay=x.due; if(!henCuoi||x.due>henCuoi)henCuoi=x.due;}
    else treo.push({n:x.name,a:i.left});
  });
  /* người có lịch nhiều đợt: chỉ cộng phần còn chưa thu của những đợt rơi vào tháng này và CHƯA tới ngày;
     phần còn lại (đợt tháng sau, đợt đã qua mà chưa thu) là "chưa tính" */
  Object.keys(coLich).forEach(kh=>{
    let a=0; lichNg(kh).dot.forEach(x=>{if(x.con>0&&x.d.slice(0,7)===k&&x.d>=hnay){a+=x.con; henSo++;
      if(!henNgay||x.d<henNgay)henNgay=x.d; if(!henCuoi||x.d>henCuoi)henCuoi=x.d;}});
    a=Math.min(a,coLich[kh]); henTong+=a;
    if(coLich[kh]-a>0)treo.push({n:kh.slice(4),a:coLich[kh]-a});
  });
  /* khoản chi biết trước còn chưa dùng: tiền đã dành riêng, giữ lại như khoản cố định chưa trả */
  const dcCon=dcPhan(d).con-quyDuDc(d);
  const A0=tien+luongChuaVe-noConPhai-cdLeft-dcCon, A1=A0+henTong;
  const B=Math.max(0,bud("tk",d)-spentOf("tk",d)-tkMv(d))+gopConGiu(d)+psCho(d)+quyThang(d);   /* phát sinh chưa phân bổ: giữ riêng. tiền quỹ chưa chuyển là tiền của phòng, luôn giữ đủ (Vy duyệt 20/12/2026) */
  /* "Số tiền còn lại được dùng để chi" (Vy duyệt 11/10/2026) = số NHỎ HƠN của:
     (a) hạn mức linh hoạt còn lại = hạn mức linh hoạt − đã chi linh hoạt — cách tính bình thường;
     (b) tiền thật còn lại trừ phần phải để dành = A0 − B — chỉ dùng khi tiền thật không đủ cho (a).
     Sổ thật 11/10: (a) 4.342.486 − 2.073.750 = 2.268.736 · (b) 7.684.444 − 2.015.000 = 5.669.444 → 2.268.736. */
  /* (a) không tính phần hạn mức đang giữ cho món SPayLater chưa trả của tháng (Vy duyệt 06/12/2026): ngày trả, món vào
     đã chi và phần giữ về 0, nên con số không tụt. A0 đã trừ đủ hóa đơn qua debtDue. */
  const splGiu=splHan(d).coNhom;
  /* Số âm không được chọn (Vy chốt 16/12/2026, biết rõ đánh đổi): hai số đều ≥ 0 → lấy số nhỏ hơn; một số âm → lấy số kia;
     cả hai âm → lấy số THIẾU ÍT hơn (số lớn hơn), không đưa về 0, và bắt Vy lập lại ngân sách (Vy 17/12/2026, phác thảo 37).
     Ví dụ (số giả): (a) −1.700.000, (b) 1.100.000 → 1.100.000 · (a) 800.000, (b) 300.000 → 300.000 · (a) −1.800.000, (b) −3.300.000 → −1.800.000. */
  const pa=pace(d), conHM=pa.duTru-pa.daChi-splGiu, conTien=A0-B, conTien1=A1-B;
  /* Cả hai âm (Vy 17/12/2026): xét theo SỐ DƯ HIỆN TẠI. Số dư dương → lấy số dư, trừ khi tiền thật sau khi tiền về (cuoi) còn
     nhỏ hơn thì lấy số đó; số dư ≤ 0 → ghi đúng số dư. Thẻ vẫn hiện số dư → số sau khi lương / hẹn thu về.
     Ví dụ (số giả): hạn mức −1.750.000, tiền thật −500.000, sau khi thu 28/12 300.000, số dư 110.000 → 110.000 (→ 300.000). */
  const haiAm=conHM<0&&conTien<0, cuoi=henTong?conTien1:conTien;
  const theoTien=haiAm?true:conHM<0?true:conTien<0?false:conTien<conHM;
  const conDuoc=haiAm?(tien>0?Math.min(tien,cuoi):tien):theoTien?conTien:conHM;
  return _memo[mk]={quy:quyThang(d),tien,luongChuaVe,noConPhai,cdLeft,dcCon,henTong,henNgay,henCuoi,henSo,treo,A0,A1,B,
    tuDo:Math.max(0,A1-B), lan:Math.max(0,B-A1), splGiu, conHM, conTien, conTien1, theoTien, conDuoc, haiAm, cuoi, vuotHM:Math.max(0,-conHM)};
}
/* So du cuoi thang cua d — dung cho thang da dong so. Khong lay balances()
   vi balances() la so du HIEN TAI, thang sau co giao dich la sai ngay. */
function balAt(d){ const b=balSrcAt(d); return SRC.reduce((x,n)=>x+(b[n.id]||0),0); }
/* cùng phép cộng như balAt nhưng giữ riêng từng nguồn, để xổ Số dư cuối tháng ra BIDV / Ví / Tiền mặt */
function balSrcAt(d){
  const k=ym(d), mk="bs"+k; if(mk in _memo)return _memo[mk];
  const b=moNguon();
  DB.txns.forEach(t=>{
    if((t.d||"").slice(0,7)>k)return;
    const s2=t.s||"bidv";
    if(t.t==="mv"){b[s2]=(b[s2]||0)-t.a; const to=t.s2||"tm"; b[to]=(b[to]||0)+t.a;}
    else if(t.t==="dc"){b[s2]=(b[s2]||0)+(t.dir==="-"?-t.a:t.a);}
    else b[s2]=(b[s2]||0)+(t.t==="thu"?t.a:-t.a);
  });
  return _memo[mk]=b;
}
/* ---------- moi dong tien that vao / ra, cong ve dung so du ---------- */
function bangTien(d){
  d=d||cursor;
  const mk="bt"+ym(d); if(mk in _memo)return _memo[mk];
  const list=monthTx(d);
  const gs=id=>sum(list.filter(x=>x.t==="thu"&&groupOf(x.c).id===id));
  const tien=balAt(d);
  let bien=0;
  list.forEach(t=>{ if(t.t==="mv")return;
    else if(t.t==="dc")bien+=(t.dir==="-"?-t.a:t.a);
    else bien+=(t.t==="thu"?t.a:-t.a); });
  /* tiền mua hộ không có trong monthTx nhưng vẫn ở số dư: cộng lại để Số dư đầu tháng đúng */
  const muaHo=mhThang(d).v, dauThang=tien-bien-muaHo;
  const pp=payPeriods(d), vao=[];
  const luong=gs("luong"), thuong=gs("thuong"), tkhac=gs("tkhac");
  let ke=0;
  (pp.ky||[]).forEach(k=>{ if(k.nhan){vao.push({n:"Lương kỳ "+k.i,a:k.nhan,s:"đã nhận"});ke+=k.nhan;} });
  if(luong>ke)vao.push({n:"Lương khác",a:luong-ke,s:""});
  if(thuong)vao.push({n:"Thưởng",a:thuong,s:""});
  if(tkhac)vao.push({n:"Thu khác",a:tkhac,
    s:list.filter(x=>x.t==="thu"&&groupOf(x.c).id==="tkhac").map(x=>esc(x.n)).slice(0,3).join(" · ")});
  /* Thu nợ và Đi vay KHÔNG tính vào Thực thu (Vy chốt 28/09/2026): tiền cho mượn quay về hay
     tiền mượn của người khác đều không phải tiền Vy kiếm được, để vào làm Thực thu phồng lên.
     Chúng đi sang hai dòng ròng bên dưới cùng với Cho mượn và Trả nợ cá nhân. */
  const thuno=gs("thuno"), divay=gs("divay");
  /* điều chỉnh CỘNG ở Thực thu, điều chỉnh GIẢM ở Thực chi (Vy 27/11/2026): sổ dư hơn tiền thật
     nghĩa là có khoản chi chưa ghi. Hai phía đều trừ đúng như cũ nên số dư cuối tháng không đổi. */
  const dcCong=sum(list.filter(t=>t.t==="dc"&&t.dir!=="-")), dcTru=sum(list.filter(t=>t.t==="dc"&&t.dir==="-"));
  if(dcCong)vao.push({n:"Điều chỉnh số dư",a:dcCong,s:"sửa sổ cho khớp sao kê — không phải tiền mới"});
  /* Thu nhap = luong (du kien neu chua ve / thuc te neu da ve) + thuong + thu khac */
  const thuNhap=Math.max(luong+thuong+tkhac,pp.duKien);
  const tongVao=vao.reduce((s,x)=>s+x.a,0);
  const pa=pace(d), gids={};
  fxThang(d).forEach(it=>{gids[groupOf(codeOf(it,d)).id]=1;});
  let cdThat=0;
  Object.keys(gids).forEach(g=>{const fo=fixedOfGroup(g,d);cdThat+=Math.min(fo.plan,fo.chi);});
  const ra=[];
  if(pa.daChi)ra.push({n:"Chi linh hoạt",a:pa.daChi,s:"phần trừ vào ngân sách khả dụng"});
  if(pa.bd.mtTong)ra.push({n:"Góp mục tiêu",a:pa.bd.mtTong,s:"khoản Vy đánh dấu góp cho mục tiêu — không trừ vào hạn mức · "+pa.bd.mt.map(x=>esc(x.n)).slice(0,3).join(" · ")});
  if(pa.bd.ttTong)ra.push({n:"★ Ngoài hạn mức",a:pa.bd.ttTong,s:"khoản ★ lớn, bất thường Vy chọn không tính vào hạn mức · "+pa.bd.tt.map(x=>esc(x.n)).slice(0,3).join(" · ")});
  if(cdThat)ra.push({n:"Chi phí cố định",a:cdThat,s:fxThang(d).map(i=>esc(i.name)).join(" · ")});
  /* Trả góp ở lại Thực chi — tiền mất hẳn mỗi tháng. Trả nợ cá nhân (mọi mã Trả nợ không phải
     trano_gop) ra khỏi Thực chi, đi cặp với Đi vay. Cho mượn ra khỏi Thực chi, đi cặp với Thu nợ. */
  const muon=spentOf("muon",d), tk=spentOf("tk",d);
  const traGop=sum(list.filter(x=>x.t==="chi"&&x.c==="trano_gop"));
  const traCN=spentOf("trano",d)-traGop;
  if(traGop)ra.push({n:"Trả góp",a:traGop,s:"kỳ trả góp trong tháng — tiền đi hẳn"});
  if(tk)ra.push({n:"Chuyển vào tiết kiệm",a:tk,s:"đổi chỗ để tiền, không phải tiêu mất"});
  if(dcTru)ra.push({n:"Điều chỉnh số dư",a:dcTru,s:"sổ dư hơn tiền thật — có khoản chi chưa ghi"});
  const tongRa=ra.reduce((s,x)=>s+x.a,0);
  /* hai dòng ròng: dương = tiền ra khỏi túi, âm = tiền về túi. Luôn cộng về đúng số dư:
     đầu + Thực thu − Thực chi − cho vay ròng − trả nợ cá nhân ròng = cuối */
  const choRong=muon-thuno, vayRong=traCN-divay;
  return _memo[mk]={dauThang,vao,tongVao,ra,tongRa,thuNhap,tien,
    tieuThat:pa.daChi+cdThat, traGop, muon, thuno, traCN, divay, choRong, vayRong, muaHo,
    cuoi:dauThang+tongVao-tongRa-choRong-vayRong+muaHo};
}
/* ---------- nut xo: doi cach xem thi KHONG ve lai ca trang (diem 6) ----------
   Trang thai giu trong XO nen lan ve lai sau (doi thang, ghi giao dich) cac khoi
   tro ve dung cho Vy dang mo. */
var XO={};
/* Bon nut xo moi dung CHUNG duong cong va cach tinh thoi luong voi toggle(). */
function xoTog(bt){
  var box=bt.parentNode, bd=box.querySelector(".xo-bd"), k=box.getAttribute("data-k");
  var mo=box.getAttribute("data-open")==="1";
  var h=mo?bd.scrollHeight:0, xong=false;
  xoBat();
  if(mo){
    var d=Math.round(XODUR(h)*0.82);
    bd.style.willChange="height";
    bd.style.transition="none"; bd.style.height=h+"px";
    bd.getBoundingClientRect();
    box.setAttribute("data-open","0"); bt.setAttribute("aria-expanded","false"); XO[k]=0;
    bd.style.transition="height "+d+"ms "+XOVAO;
    bd.style.height="0px";
    var h1=function(){ if(xong)return; xong=true;
      bd.removeEventListener("transitionend",t1); xoTat();
      bd.style.transition=""; bd.style.willChange=""; };
    var t1=function(e){ if(e.propertyName==="height")h1(); };
    bd.addEventListener("transitionend",t1); setTimeout(h1,d+140);
  }else{
    box.setAttribute("data-open","1"); bt.setAttribute("aria-expanded","true"); XO[k]=1;
    bd.style.transition="none"; bd.style.height="auto";
    var hh=bd.scrollHeight, du=XODUR(hh);
    bd.style.height="0px"; bd.style.willChange="height";
    bd.getBoundingClientRect();
    bd.style.transition="height "+du+"ms "+XORA;
    bd.style.height=hh+"px";
    var h2=function(){ if(xong)return; xong=true;
      bd.removeEventListener("transitionend",t2); xoTat();
      bd.style.height="auto"; bd.style.transition=""; bd.style.willChange=""; };
    var t2=function(e){ if(e.propertyName==="height")h2(); };
    bd.addEventListener("transitionend",t2); setTimeout(h2,du+140);
  }
}
const XOCH='<span class="xo-ch"><svg width="9" height="13" viewBox="0 0 10 14" fill="none">'
  +'<path d="M2 1.5 L8 7 L2 12.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
function xoBox(k,t,c,v,vc,vs,inner){
  var op=XO[k]?1:0;
  return '<div class="xo" data-k="'+k+'" data-open="'+op+'">'
    +'<button class="xo-bt" onclick="xoTog(this)" aria-expanded="'+(op?"true":"false")+'">'+XOCH
    +'<span class="xo-mid"><span class="xo-t">'+t+'</span>'
      +(c?'<span class="xo-c">'+c+'</span>':'')+'</span>'
    +'<span class="xo-v '+(vc||"")+'">'+v
      +(vs?'<small class="'+(vs[1]||"")+'">'+vs[0]+'</small>':'')+'</span></button>'
    +'<div class="xo-bd"><div class="xo-in"><div class="xo-nest">'+inner+'</div></div></div></div>';
}
function xoSub(l,c,v,vc){return '<div class="xo-sub"><div class="l">'+l
  +(c?'<div class="c">'+c+'</div>':'')+'</div><div class="n '+(vc||"")+'">'+v+'</div></div>';}
function xoTt(l,v,vc){return '<div class="xo-sub tt"><div class="l">'+l
  +'</div><div class="n '+(vc||"")+'">'+v+'</div></div>';}
const xoTS=(a,b2)=>money(a)+' <span class="xo-mau">/ '+money(b2)+'</span>';
/* ---------- Bảng tính có KÝ HIỆU (Vy duyệt 28/09/2026) ----------
   Không ghi "số nào + số nào" nữa: mỗi dòng mang một ký hiệu (1), (2)… và dòng tổng ghi
   công thức bằng ký hiệu. Dòng con liệt kê thẳng bên dưới, không phải bấm mới thấy.
   (4) Tiền cho vay ròng = cho mượn − thu nợ · (5) Tiền vay mượn = trả nợ cá nhân − đi vay.
   Hai dòng này mang dấu: âm là tiền về túi nhiều hơn ra. Trả góp nằm trong (3) Thực chi. */
const soAm=v=>typeof v==='string'?v:v<0?'−'+money(-v):money(v);
/* tên và chú thích mỗi cái là MỘT khối không bẻ đôi (ct-t, ct-f nowrap): thiếu chỗ thì cả khối
   xuống dòng, không để một chữ lẻ loi ở dòng dưới (Vy 28/09) */
function ctN(sy,ten,f){return '<span class="ct-n">'+(sy?'<span class="ct-sy">'+sy+'</span>':'')
  +'<span class="ct-t">'+ten+'</span>'+(f?' <span class="ct-f">'+f+'</span>':'')+'</span>';}
function ctR(sy,ten,v,f){return '<div class="ct-r">'+ctN(sy,ten,f)+'<b>'+soAm(v)+'</b></div>';}
function ctS(ten,v){return '<div class="ct-r sub"><span>'+ten+'</span><b>'+soAm(v)+'</b></div>';}
function ctT(ten,f,giaTri){return '<div class="ct-r tot">'+ctN('',ten,f)+giaTri+'</div>';}
/* dòng có khoản con: bấm để xổ, CÙNG cơ chế chuyển động xoTog() với các nút xổ cũ.
   Đóng lại vẫn đọc được ký hiệu, tên, chú thích và số. */
function ctX(k,sy,ten,v,f,con){
  if(!con)return ctR(sy,ten,v,f);
  var op=XO[k]?1:0;
  return '<div class="xo ct-xo" data-k="'+k+'" data-open="'+op+'">'
    +'<button class="xo-bt ct-bt" onclick="xoTog(this)" aria-expanded="'+(op?'true':'false')+'">'+XOCH
    +ctN(sy,ten,f)+'<b>'+soAm(v)+'</b></button>'
    +'<div class="xo-bd"><div class="xo-in ct-in">'+con+'</div></div></div>';
}
const CT_SODU='(1) + (2) − (3) − (4) − (5)';
/* dòng (1)…(5), dùng chung cho tháng đang chạy và tháng đã đóng sổ */
/* ---------- tháng đã chốt: mục con trong (2)…(5) xổ tiếp ra từng giao dịch (Vy duyệt 25/11/2026) ----------
   Chi linh hoạt xổ ra nhóm rồi mới tới giao dịch; Chi phí cố định xổ ra từng khoản cố định.
   Cộng các dòng con luôn bằng dòng cha — kt-tong-ket.js kiểm điều đó trên sổ mẫu. */
function gdDong(t,am){
  return '<div class="c3-r"><span class="c3-d">'+ddmm(t.d)+'</span><span class="c3-n sm-wrap">'+esc(t.n||labelOf(t.c))
    +'</span><b>'+soAm(am?-t.a:t.a)+'</b></div>';
}
/* khoản hoàn đã gắn gộp vào khoản gốc cùng tháng, chỉ hiện số ròng (Vy 27/11/2026);
   khoản gốc ở tháng khác thì khoản hoàn đứng riêng một dòng */
function dsGD(l,am){
  var goc={}, out=[];
  l.forEach(function(t){ if(!t._hoan)goc[String(t.id)]=Object.assign({},t); });
  l.forEach(function(t){ if(!t._hoan)return; var g=goc[String(t._hoan.hoan)];
    if(g)g.a+=t.a; else out.push(t); });
  Object.keys(goc).forEach(function(k){out.push(goc[k]);});
  return out.sort(function(a,b){return a.d<b.d?-1:a.d>b.d?1:0;}).map(function(t){return gdDong(t,am);}).join('');
}
function demGD(l){return l.filter(function(t){return !t._hoan||!l.some(function(o){return String(o.id)===String(t._hoan.hoan);});}).length;}
function ct2(k,ten,v,con,ghi){
  if(!con)return ctS(ten,v);
  var op=XO[k]?1:0;
  return '<div class="xo c2-xo" data-k="'+k+'" data-open="'+op+'">'
    +'<button class="xo-bt c2-bt" onclick="xoTog(this)" aria-expanded="'+(op?'true':'false')+'">'+XOCH
    +'<span class="c2-t">'+ten+(ghi?'<i>'+ghi+'</i>':'')+'</span><b>'+soAm(v)+'</b></button>'
    +'<div class="xo-bd"><div class="xo-in c2-in">'+con+'</div></div></div>';
}
/* các nhóm giao dịch đứng sau từng mục con của bangTien(); dùng chung cho bảng và bộ kiểm tra */
function bangChiTiet(t,d){
  var list=monthTx(d), moc=PAY().k2[0], fx=fixedTxIds(d);
  var thuG=function(g){return list.filter(function(x){return x.t==='thu'&&groupOf(x.c).id===g;});};
  var chiG=function(g){return list.filter(function(x){return x.t==='chi'&&groupOf(x.c).id===g;});};
  var vao=t.vao.map(function(v){
    var l=/^Lương kỳ 1/.test(v.n)?thuG('luong').filter(function(z){return +z.d.slice(8,10)<moc;})
      :/^Lương kỳ 2/.test(v.n)?thuG('luong').filter(function(z){return +z.d.slice(8,10)>=moc;})
      :v.n==='Lương khác'?[]:v.n==='Thưởng'?thuG('thuong'):v.n==='Thu khác'?thuG('tkhac')
      :v.n==='Điều chỉnh số dư'?list.filter(function(z){return z.t==='dc'&&z.dir!=='-';}):[];
    return {n:v.n,a:v.a,l:l};
  });
  var ra=t.ra.map(function(v){
    if(v.n==='Chi linh hoạt'){
      var by={};
      list.forEach(function(z){ if(z.t!=='chi'||fx[z.id])return; var g=groupOf(z.c).id;
        if(g==='tk'||g==='muon'||g==='trano')return;
        if(ngoaiHM(z,g))return;   /* góp mục tiêu / ★ ngoài hạn mức có dòng riêng, không nằm trong Chi linh hoạt (sửa 16/12/2026) */
        (by[g]=by[g]||[]).push(z); });
      return {n:v.n,a:v.a,nhom:Object.keys(by).map(function(g){return {k:g,n:groupOf(g).n,a:sum(by[g]),l:by[g]};})
        .sort(function(a,b){return b.a-a.a;})};
    }
    if(v.n==='Chi phí cố định'){
      var b2={}, th=[];
      list.forEach(function(z){ if(!fx[z.id])return; var n=fx[z.id].name||'Khác';
        if(!b2[n]){b2[n]=[];th.push(n);} b2[n].push(z); });
      return {n:v.n,a:v.a,nhom:th.map(function(n,j){return {k:'f'+j,n:n,a:sum(b2[n]),l:b2[n]};})};
    }
    if(v.n==='Góp mục tiêu')return {n:v.n,a:v.a,l:pace(d).bd.mt};
    if(v.n==='★ Ngoài hạn mức')return {n:v.n,a:v.a,l:pace(d).bd.tt};
    return {n:v.n,a:v.a,l:v.n==='Trả góp'?list.filter(function(z){return z.t==='chi'&&z.c==='trano_gop';})
      :v.n==='Chuyển vào tiết kiệm'?chiG('tk'):v.n==='Điều chỉnh số dư'?list.filter(function(z){return z.t==='dc'&&z.dir==='-';}):[]};
  });
  return {vao:vao,ra:ra,muon:chiG('muon'),thuno:thuG('thuno'),
    traCN:chiG('trano').filter(function(z){return z.c!=='trano_gop';}),divay:thuG('divay')};
}
/* bảng (1)…(5) của tháng đã chốt (Vy duyệt 25–27/11/2026): mỗi cấp xổ lùi vào một bậc, có đường dẫn dọc.
   (4) Tiền cho vay ròng · (5) Tiền vay mượn tô tím — tiền không phải của Vy. */
function bangSoDuXo(t,thang){
  var b=bangChiTiet(t,cursor), dem=function(l,ch){var n=demGD(l);return n>1?n+' '+(ch||'khoản'):'';};
  var x=ctR(1,'Số dư đầu '+thang,t.dauThang), c='';
  b.vao.forEach(function(v,i){c+=ct2('c2v'+i,esc(v.n),v.a,v.l.length?dsGD(v.l):'',dem(v.l));});
  x+=ctX('ct2',2,'Thực thu',t.tongVao,'',c);
  c='';
  b.ra.forEach(function(v,i){
    if(v.nhom){
      var con=v.nhom.map(function(g){return ct2('c3'+v.n.charAt(4)+g.k,esc(g.n),g.a,dsGD(g.l),
        dem(g.l,v.n==='Chi phí cố định'?'lần':'khoản'));}).join('');
      c+=ct2('c3r'+i,esc(v.n),v.a,con,v.nhom.length+(v.n==='Chi linh hoạt'?' nhóm':' khoản'));
    }else c+=ct2('c3r'+i,esc(v.n),v.a,v.l.length?dsGD(v.l):'',dem(v.l));
  });
  x+=ctX('ct3',3,'Thực chi',t.tongRa,'',c);
  c=(t.muon?ct2('c4m','Cho mượn',t.muon,dsGD(b.muon),dem(b.muon)):'')
    +(t.thuno?ct2('c4t','Thu nợ',-t.thuno,dsGD(b.thuno,1),dem(b.thuno)):'');
  x+=ctX('ct4',4,'Tiền cho vay ròng',t.choRong,'cho mượn − thu nợ',c);
  c=(t.traCN?ct2('c5t','Trả nợ cá nhân',t.traCN,dsGD(b.traCN),dem(b.traCN)):'')
    +(t.divay?ct2('c5v','Đi vay',-t.divay,dsGD(b.divay,1),dem(b.divay)):'');
  x+='<div class="tk-vm">'+ctX('ct5',5,'Tiền vay mượn',t.vayRong,'trả nợ − đi vay',c)+'</div>';
  x+=dongMuaHo(cursor);
  return '<div class="tk-bang">'+x+'</div>';
}
/* thẻ "Đã chi" của tháng đã chốt (Vy duyệt 25/11/2026): Thực chi, tỷ lệ Thực chi ÷ Thu nhập,
   Thu nhập và Còn lại = Thu nhập − Thực chi. "Còn lại" KHÔNG phải số dư cuối tháng. */
function theDaChi(chi,thu){
  const th=MONTH(cursor.getMonth()).toLowerCase(), con=thu-chi, ty=thu?chi/thu*100:0;
  const muc=ty<70?'tot':ty<=100?'vua':'vuot';
  return '<div class="dc"><div class="dc-top"><span class="dc-lb">Đã chi trong '+th+'</span><span class="dc-chip">Thực chi</span></div>'
    +'<div class="dc-so"><span class="dc-n">'+money(chi)+'</span></div>'
    +(thu?'<div class="dc-ty"><span>Tỷ lệ chi tiêu / thu nhập</span><span class="dc-pc '+muc+'">'+ty.toFixed(1).replace('.',',')+'%</span></div>'
      +'<div class="dc-tr"><i class="'+muc+'" style="width:'+Math.min(100,ty)+'%"></i></div>':'')
    +'<div class="dc-hai"><div class="dc-o"><span class="dc-ol">Thu nhập '+th+'</span><b><span class="dc-n">'+money(thu)+'</span></b></div>'
    +'<div class="dc-o"><span class="dc-ol">'+(con<0?'Chi vượt thu nhập':'Còn lại')+'</span><b class="'+(con<0?'am':'duong')+'"><span class="dc-n">'+(con<0?'−':'')+money(Math.abs(con))+'</span></b></div>'
    +'</div></div>';
}
/* Tiết kiệm & Đầu tư của tháng chưa chuyển đồng nào (Vy duyệt 27/11/2026): một thẻ đã chuyển / kế hoạch */
function khoiTKGon(s){
  var th=MONTH(cursor.getMonth()).toLowerCase(), ke=s.gopKH+s.budTK, phan=[];
  if(!ke)return '';
  if(s.gopKH&&s.budTK)phan.push('Góp mục tiêu '+money(s.gopKH),'Tiết kiệm riêng '+money(s.budTK));
  return '<h2 class="hl"><i style="background:'+gcA('#5476C4')+'"></i><b>Tiết kiệm &amp; Đầu tư</b><span class="tk-tag lech">Chưa chuyển</span></h2>'
    +'<div class="panel tkg2"><div class="tkg2-lb">Đã chuyển / kế hoạch '+th+'</div>'
    +'<div class="tkg2-so"><b>0</b><span> / '+money(ke)+'</span></div><div class="tkg2-tr"><i></i></div>'
    +'<div class="tkg2-cuoi"><span class="thieu">thiếu '+money(ke)+'</span>'+(phan.length?'<span>'+phan.join(' · ')+'</span>':'')+'</div></div>';
}
/* Nợ của tháng đã chốt (Vy duyệt 27/11/2026): hai ô là nút, bấm ô nào xổ ô đó.
   Phải trả: khoản còn nợ + khoản trả xong TRONG tháng. Chờ thu: theo NGƯỜI, người thu đủ trong tháng.
   Còn chờ thu tính theo người (tổng cho mượn − tổng đã thu), không cộng từng khoản: người trả dư ở
   khoản này thì phần dư bù khoản kia, như tab Nợ. Khoản xong từ trước xem ở tab Nợ › Lịch sử. */
/* hai ô Nợ: mở ô này thì ô kia tự đóng, cả hai cùng chạy chuyển động của toggle() — không vẽ lại trang */
function noTK(k){
  var kia=k==='noTKra'?'noTKvao':'noTKra';
  if(open[kia]&&!open[k])toggle(kia);
  toggle(k);
}
function khoiNoTK(no){
  if(!no.no.length&&!no.cho.length)return '';
  var dau=iso(new Date(cursor.getFullYear(),cursor.getMonth(),1)), cuoi=iso(new Date(cursor.getFullYear(),cursor.getMonth()+1,0));
  var lanCuoi=function(dt){var l=debtTxns(dt.id).filter(function(t){return t.d<=cuoi;}).map(function(t){return t.d;}).sort();return l[l.length-1]||'';};
  var tra=no.no.map(function(x){return Object.assign({},x,{xong:x.left<=0?lanCuoi(x.dt):''});})
    .filter(function(x){return x.left>0||(x.xong>=dau&&x.xong<=cuoi);})
    .sort(function(a,b){return (a.left<=0)-(b.left<=0)||b.left-a.left;});
  var ng={}, th=[];
  no.cho.forEach(function(x){var k=ngOf(x.dt); if(!ng[k]){ng[k]={ten:k,total:0,paid:0,left:0,lan:0,xong:''};th.push(k);}
    var p=ng[k]; p.total+=x.total; p.paid+=x.paid; p.left=Math.max(0,p.total-p.paid); p.lan++;
    var c=lanCuoi(x.dt); if(c>p.xong)p.xong=c;});
  var tatCa=th.map(function(k){return ng[k];});
  var thu=tatCa.filter(function(p){return p.left>0||(p.xong>=dau&&p.xong<=cuoi);})
    .sort(function(a,b){return (a.left<=0)-(b.left<=0)||b.left-a.left;});
  var tongCho=tatCa.reduce(function(s,p){return s+p.left;},0);
  var conNo=no.no.filter(function(x){return x.left>0;}).length, conCho=tatCa.filter(function(p){return p.left>0;}).length;
  var DR=function(x){return '<div class="src"><div style="min-width:0"><div class="src-n">'+esc(x.dt.name)+'</div><div class="src-m">'
      +(x.dt.mode==='gop'&&x.dt.periods?'đã trả '+x.kyDone+' / '+x.dt.periods+' kỳ':'vay '+(x.dt.start?ddmm(x.dt.start):''))
      +(x.paid?' · đã trả '+money(x.paid):'')+'</div></div>'
      +'<div class="src-a '+(x.left<=0?'pos':'neg')+'">'+(x.left<=0?'xong '+ddmm(x.xong):money(x.left))+'</div></div>';};
  var DP=function(p){return '<div class="src"><div style="min-width:0"><div class="src-n">'+esc(p.ten)+'</div><div class="src-m">'
      +'cho mượn '+p.lan+' lần · tổng '+money(p.total)+(p.paid?' · đã thu '+money(p.paid):'')+'</div></div>'
      +'<div class="src-a '+(p.left<=0?'pos':'')+'">'+(p.left<=0?'thu đủ '+ddmm(p.xong):money(p.left))+'</div></div>';};
  var ghi='<div class="nox-g">Khoản đã xong trước tháng này: tab Nợ › Lịch sử.</div>';
  var nut=function(k,cls,nhan,so,ph){var op=open[k]?1:0;
    return '<button class="nomot '+cls+' nox-bt" data-tg="'+k+'" aria-expanded="'+(op?'true':'false')+'" onclick="noTK(\''+k+'\')">'
      +'<div class="nonhan">'+nhan+' <span class="nox-ch">▾</span></div><div class="noso">'+money(so)+'</div><div class="noph">'+ph+'</div></button>';};
  var ds=function(k,cls,nhan,so,rows,rong){
    return '<div class="xow" data-xo="'+k+'" data-open="'+(open[k]?1:0)+'"><div class="sp"></div><div class="panel nox-p">'
      +'<div class="nohd '+cls+'"><i></i><span>'+nhan+'</span><span style="margin-left:auto;font-weight:700">'+money(so)+'</span></div>'
      +(rows||'<div class="src"><div class="src-m">'+rong+'</div></div>')+ghi+'</div></div>';};
  return '<h2 class="hl"><i style="background:'+gcA('#CF4640')+'"></i><b>Nợ</b><em>tính tới hết '+ddmm(cuoi)+'</em></h2>'
    +'<div class="nohai">'+nut('noTKra','ra','↑ KHOẢN PHẢI TRẢ',no.tong.no,conNo+' khoản · tiền sẽ ra')
    +nut('noTKvao','vao','↓ KHOẢN CHỜ THU',tongCho,conCho+' người · tiền sẽ vào')+'</div>'
    +ds('noTKra','ra','↑ KHOẢN PHẢI TRẢ',no.tong.no,tra.map(DR).join(''),'Không còn khoản nào.')
    +ds('noTKvao','vao','↓ KHOẢN CHỜ THU',tongCho,thu.map(DP).join(''),'Không còn ai nợ.');
}
/* ---------- khoi dau cua Tong ket thang da dong so ----------
   Cùng bảng (1)…(5) như Tổng quan tháng; dòng cuối là Số dư cuối tháng, xổ ra từng nguồn.
   Số cuối lấy balAt() nên đúng cả khi tháng sau đã có giao dịch. */
function khoiTongKet(){
  var t=bangTien(cursor), thang=MONTH(cursor.getMonth()).toLowerCase();
  var x='<div class="panel">'+bangSoDuXo(t,thang);
  /* Số dư cuối tháng = chính là phần giữ lại được của tháng đã đóng (Vy chốt 28/09/2026).
     Xổ ra từng nguồn; cộng các nguồn phải ra đúng số đầu dòng. */
  var bs=balSrcAt(cursor), ch=(DB.chot||{})[ym(cursor)];
  var lan=ch?chotLan(ym(cursor)):[], cl=lan[lan.length-1];
  x+='<div class="xo-cuoi">'+xoBox("tkcuoi","Số dư cuối "+thang,
    CT_SODU,
    money(t.cuoi),t.cuoi<0?"neg":"pos",null,
    SRC.map(function(s){return xoSub(s.n+(s.de?' · để dành':''),"",money(bs[s.id]||0),(bs[s.id]||0)<0?"neg":"");}).join("")
    +xoTt("Cộng các nguồn",money(t.cuoi)))+'</div>';
  /* chốt rồi mà sau đó có sửa: luôn cho thấy số đã chốt và số hiện tại lệch nhau bao nhiêu */
  /* Chỉ còn gặp khi sổ bị sửa mà không qua hộp xác nhận — ví dụ sửa trước bản v=15. Có nút ghi
     nhận để bản chốt đi theo số sổ đang có, thành một lần chốt mới. */
  if(ch&&!chotBang(ch,bs))
    x+='<div class="chot-sua">Đã chốt '+money(ch.tong)+' · sau đó sửa, nay '+money(t.cuoi)
      +' · lệch '+(t.cuoi<ch.tong?'−':'+')+money(Math.abs(t.cuoi-ch.tong))
      +'<button class="chot-ghi" onclick="chotGhiLech()">Ghi nhận số hiện tại thành lần chốt '+(lan.length+1)+'</button></div>';
  if(ch)x+=khoiLichSuChot(ym(cursor));
  return x+'</div>';
}
/* ---------- "Xem chi tiết" dưới thẻ Tổng ngân sách khả dụng (Vy duyệt phác thảo 34, 16/12/2026) ----------
   Bảng (1)…(5) xổ tới từng giao dịch (bangSoDuXo); không còn dòng "Số dư cả 5 nguồn" (đã có ở dải trên).
   KẾT QUẢ: (6) Số dư hiện tại 3 nguồn + Lương chưa về − Nợ và chi phí cố định còn phải chi (gồm khoản chi biết trước
   chưa dùng) − Cần để dành = Tiền thật còn tiêu được; đặt cạnh Hạn mức linh hoạt còn lại, ô được chọn có viền + nhãn. */
/* dòng tên · số không có ngày, dùng trong các khối xổ (chuẩn xổ chung) */
const dongTen=(n,a)=>'<div class="c3-r"><span class="c3-n sm-wrap">'+n+'</span><b>'+soAm(a)+'</b></div>';
function paceWhy2(pa){
  var t=bangTien(cursor), q=thanhKhoan(cursor), d=cursor, thang=MONTH(d.getMonth()).toLowerCase(), b=balances();
  var dm=function(s){return s?s.slice(8,10)+"/"+s.slice(5,7):"";};
  var x='<div class="panel ct" style="border-radius:0 0 var(--r) var(--r);border-top:0">';
  x+='<div class="daygroup dg-neu">TỔNG QUAN THÁNG NÀY</div>'+bangSoDuXo(t,thang);   /* bỏ dòng "Số dư cả 5 nguồn" — đã có ở dải trên */
  x+='<div class="daygroup dg-kq">KẾT QUẢ</div><div class="tk-bang">';
  var so=6, cong=[], tru=[], hen='';
  /* (6) điểm xuất phát của phép tính: chỉ 3 nguồn để chi */
  var s6=so; x+=ctX('kq6',so,'Số dư hiện tại',q.tien,CT_SODU+(b.mb||b.zp?' − MB, ZaloPay':''),SRC_TIEU.map(function(s){return dongTen(esc(s.n),b[s.id]||0);}).join(''));so++;
  if(q.luongChuaVe){x+=ctR(so,'Lương chưa về',q.luongChuaVe);cong.push('('+so+')');so++;}
  /* Nợ và chi phí cố định còn phải chi = nợ đến hạn còn phải trả + cố định chưa trả + khoản chi biết trước chưa dùng */
  var no=debtDue(d).rows.filter(function(r){return r.conPhai>0;});
  var cd=[]; fxThang(d).forEach(function(it){var g=groupOf(codeOf(it,d)).id; fixedOfGroup(g,d).rows.forEach(function(r){if(r.id===it.id&&r.a-r.tra>0)cd.push({n:r.name,a:r.a-r.tra});});});
  var dp=dcPhan(d), dc=dp.ds.map(function(r,i){return {n:r.ten,a:r.a-dp.dung[i]-(r===quyVy().dc?quyDu(d):0)};}).filter(function(r){return r.a>0;});
  var c=(no.length?ct2('kq7n','Nợ đến hạn',q.noConPhai,no.map(function(r){return dongTen(esc(r.name)+(r.d?' <small class="sm-c">hạn '+dm(r.d)+'</small>':''),r.conPhai);}).join(''),no.length+' khoản'):'')
    +(cd.length?ct2('kq7c','Chi phí cố định chưa trả',q.cdLeft,cd.map(function(r){return dongTen(esc(r.n),r.a);}).join(''),cd.length+' khoản'):'')
    +(dc.length?ct2('kq7d','Khoản chi biết trước chưa dùng',q.dcCon,dc.map(function(r){return dongTen(esc(r.n),r.a);}).join(''),dc.length+' khoản'):'');
  x+=ctX('kq7',so,'Nợ và chi phí cố định còn phải chi',q.noConPhai+q.cdLeft+q.dcCon,'',c);tru.push('('+so+')');so++;
  /* tiền quỹ phải chuyển: một mục riêng, không nằm trong Cần để dành (Vy 20/12/2026) */
  if(q.quy){x+=ctR(so,'Chuyển quỹ phòng'+(dcBuCon(d)?' <small class="sm-c">nhận trong tháng</small>':''),q.quy,DB.quyHen?'ngày '+dm(DB.quyHen):'chưa hẹn ngày');tru.push('('+so+')');so++;}
  if(q.henTong){x+=ctR(so,'Thu nợ đã hẹn',q.henTong,q.henNgay?'gần nhất '+dm(q.henNgay):'');hen='('+so+')';so++;}
  /* Cần để dành = Tiết kiệm & Đầu tư còn phải chuyển + phần góp mục tiêu còn thiếu của tháng */
  var tkCon=Math.max(0,bud('tk',d)-spentOf('tk',d)-tkMv(d)), mt=gopNhacDs(d);
  c=(tkCon?ctS('Tiết kiệm & Đầu tư còn phải chuyển <small class="sm-c">kế hoạch '+money(bud('tk',d))+' − đã chuyển '+money(bud('tk',d)-tkCon)+'</small>',tkCon):'')
    +(mt.length?ct2('kq8m','Góp mục tiêu còn thiếu',mt.reduce(function(s,y){return s+y.con;},0),
      mt.map(function(y){return dongTen(esc(y.g.name)+' <small class="sm-c">đã góp '+money(y.da)+' / '+money(y.kh)+'</small>',y.con);}).join(''),mt.length+' mục tiêu'):'');
  if(psCho(d))c+=ctS('Phát sinh sau khi chốt, chưa phân bổ',psCho(d));
  var s8=so; x+=ctX('kq8',so,'Cần để dành',q.B-q.quy,'',c);so++;
  x+='</div>';
  /* chọn số nhỏ hơn: hai ô cạnh nhau, ô được chọn có viền nhấn + quầng sáng + nhãn */
  var f='('+s6+')'+cong.map(function(s){return ' + '+s;}).join('')+tru.map(function(s){return ' − '+s;}).join('')+' − ('+s8+')';
  var o=function(on,nhan,so2,ghi,them){return '<div class="chn-o'+(on?' on':'')+'">'+(on?'<em>✓ Đang dùng</em>':'')+'<span>'+nhan+'</span>'
    +'<b class="'+(so2<0?'am':'duong')+'">'+soAm(so2)+'</b>'+(them||'')+'<small>'+ghi+'</small></div>';};
  x+='<div class="chn"><div class="chn-tieu">'+(q.haiAm?'Cả hai đều âm · theo số dư hiện tại':'Lấy số nhỏ hơn · bỏ qua số âm')+'</div><div class="chn-hai">'
    +o(!q.theoTien,'Theo hạn mức',q.conHM,'hạn mức '+money(pa.duTru)+'<br>− đã chi '+money(pa.daChi)+(q.splGiu?'<br>− SPayLater chưa trả '+money(q.splGiu):''))
    +o(q.theoTien&&!q.haiAm,'Theo tiền thật',q.conTien,f+(hen?' · sau khi thu + '+hen:''),q.henTong?'<small><i>→ '+soAm(q.conTien1)+'</i> sau khi thu</small>':'')
    +'</div><div class="chn-kq"><span>Số tiền còn lại được dùng để chi</span><b class="'+(q.conDuoc<0?'am':'duong')+'">'+soAm(q.conDuoc)+'</b></div></div>';
  return x+'</div>';
}
/* Các mốc tiền sắp về trong tháng (Vy duyệt phác thảo 37, 17/12/2026): lương kỳ chưa về (ước) và đợt hẹn thu chưa tới ngày,
   theo ngày. Mỗi mốc = min(tiền đã về tay, theo tiền thật + hẹn thu đã về) — lương chưa về đã nằm sẵn trong theo tiền thật,
   nên lương về chỉ nâng phần tiền trong tay; hẹn thu về nâng cả hai. */
function kdDongTien(q,d){
  const k=ym(d), hn=iso(new Date()), pp=payPeriods(d), ve=[];
  pp.ky.filter(x=>!x.xong&&x.uoc>0).forEach(x=>ve.push({d:k+'-'+String(x.den).padStart(2,'0'),nhan:x.tu+'–'+x.den+'/'+k.slice(5),luong:1,ten:'lương kỳ '+x.i,a:x.uoc}));
  /* cùng cách cộng hẹn thu như thanhKhoan: khoản cho vay một ngày hẹn + đợt của người có lịch nhiều đợt (không quá phần còn nợ) */
  const coLich={};
  (DB.debts||[]).forEach(x=>{ if(x.kind!=='cho')return; const i=debtInfo(x); if(i.left<=0)return;
    const kh=ngKhoa(x); if(lichNg(kh)){coLich[kh]=(coLich[kh]||0)+i.left;return;}
    if(x.due&&x.due.slice(0,7)===k&&x.due>=hn)ve.push({d:x.due,nhan:ddmm(x.due),ten:'thu '+x.name,a:i.left});});
  Object.keys(coLich).forEach(kh=>{let con=coLich[kh];
    lichNg(kh).dot.forEach(o=>{if(o.con>0&&o.d.slice(0,7)===k&&o.d>=hn&&con>0){const a=Math.min(o.con,con); con-=a; ve.push({d:o.d,nhan:ddmm(o.d),ten:'thu '+kh.slice(4),a});}});});
  ve.sort((a,b)=>a.d.localeCompare(b.d));
  let tay=q.tien, tran=q.conTien; ve.forEach(v=>{tay+=v.a; if(!v.luong)tran+=v.a; v.so=Math.min(tay,tran);});
  return ve;
}
/* Số trên thẻ "Số tiền còn lại được dùng để chi" (phác thảo 37):
   • theo hạn mức → một số như cũ;
   • theo tiền thật, số dư hiện tại còn dương mà NHỎ hơn số theo tiền thật (lương / hẹn thu chưa về) → số dư hiện tại + tag
     "tạm tính" → số sau mốc cuối, các mốc giữa thành tag nhỏ;
   • theo tiền thật còn lại → số hiện tại → sau khi thu (nếu có hẹn thu).
   Cả hai cách tính âm → theo số dư hiện tại (Vy 17/12/2026): số dư nhỏ hơn số sau khi tiền về thì vẫn số dư → số đó; tháng chưa
   hết mà số dư ≤ 0 hoặc tiền thật sau khi tiền về vẫn âm → nút bắt buộc Lập lại ngân sách. */
function kdSoThe(q,pa,d){
  const S=q.tien, F=q.cuoi, th=MONTH(d.getMonth()).toLowerCase(), batBuoc=q.haiAm&&pa.ngayCon>0&&(S<=0||F<0);
  const nut=batBuoc?`<button class="ns-r ns-bam ns-do kdt-bb" onclick="lapLaiNS()"><span>Lập lại ngân sách ${th}<span class="ns-tag">bắt buộc</span><small>cả hai cách tính đều âm${S<=0?', số dư hiện tại không còn':''} · tháng còn ${pa.ngayCon} ngày · hẹn thu bù, bớt khoản góp hoặc hạ hạn mức</small></span><span class="ns-phai"><i>›</i></span></button>`:'';
  if(!q.theoTien)return `<div class="kd-mot"><b class="${q.conDuoc<0?'am':'duong'}">${soAm(q.conDuoc)}</b></div>`+nut;
  const tam=q.haiAm?S<F:S>=0&&S<F;
  let now, ve=[];
  if(tam){ve=kdDongTien(q,d); now=S;}
  else if(q.haiAm)now=q.conDuoc;
  else{now=q.conTien; if(q.henTong)ve=[{nhan:ddmm(q.henCuoi),ten:'thu',so:q.conTien1}];}
  const cuoi=ve.length?ve[ve.length-1]:null, giua=ve.slice(0,-1).filter(v=>v.so>now&&v.so<cuoi.so);
  const trai=`<div><b class="${now<0?'am':'duong'}">${soAm(now)}</b><span class="kdt-l">${tam?'số dư hiện tại<span class="kdt-tam">tạm tính</span>':'hiện tại'}</span></div>`;
  return (cuoi&&cuoi.so!==now
      ?`<div class="kd-hai">${trai}<i>→</i><div><b class="sau">${soAm(cuoi.so)}</b><span class="kdt-l">${cuoi.luong?'khi '+cuoi.ten+' về '+cuoi.nhan:'sau khi thu '+cuoi.nhan}</span></div></div>`
      :`<div class="kd-hai">${trai}</div>`)
    +(giua.length?`<div class="kdt-moc">${giua.map(v=>`<span>${v.nhan} ${esc(v.ten)} → <b>${soAm(v.so)}</b></span>`).join('')}</div>`:'')
    +nut;
}
/* Hạn mức linh hoạt — MỘT chỗ duy nhất, trong thẻ Tổng ngân sách khả dụng.
   Chỉ phần linh hoạt: bỏ khoản cố định khỏi cả tử lẫn mẫu, như Hạn mức cần chú ý. */
function hmLinhHoat(pa){
  var rows='', sB=0, sV=0, spH=splHan(cursor);
  pa.bd.gr.forEach(function(g){
    var fo=fixedOfGroup(g.id,cursor);
    var bLh=avail(g.id,cursor)-fo.plan;
    var vLh=Math.max(0,spentOf(g.id,cursor)-Math.min(fo.chi,fo.plan));
    sB+=bLh; sV+=vLh;
    if(!bLh&&!vLh)return;
    var d2=vLh-bLh;
    rows+='<div class="kd-g"><span>'+esc(g.n)+'<small class="'+(d2>0?'am':d2<0?'duong':'')+'">'
      +(d2>0?'vượt '+money(d2):d2<0?'còn '+money(-d2):'đã hết')
      +(g.o?' · bù '+(g.o>0?'sang +':'đi ')+money(Math.abs(g.o)):'')
      +(spH.nh[g.id]?' · giữ '+money(spH.nh[g.id])+' cho SPayLater':'')
      +(g.tru?' · trừ vượt T'+(new Date(cursor.getFullYear(),cursor.getMonth()-1,1).getMonth()+1)+' '+money(g.tru):'')+'</small></span>'
      +'<span class="fc-so"><b>'+money(vLh)+'</b> <span>/ '+money(bLh)+'</span></span></div>';
  });
  var vuot=sV-sB;
  rows+='<div class="kd-g tt"><span>Cộng lại<small class="'+(vuot>0?'am':'duong')+'">'
    +(vuot>0?'vượt ':'còn ')+money(Math.abs(vuot))+'</small></span>'
    +'<span class="fc-so"><b>'+money(sV)+'</b> <span>/ '+money(sB)+'</span></span></div>';
  if(pa.bd.khongHM.length){
    rows+='<div class="kd-g0">Đã tiêu mà chưa đặt hạn mức</div>';
    pa.bd.khongHM.forEach(function(k){rows+='<div class="kd-g"><span>'+esc(k.n)+'</span><span class="fc-so"><b>'+money(k.a)+'</b></span></div>';});
  }
  return {sB:sB, sV:sV, vuot:vuot, html:'<div class="kd-hmx">'+rows+'</div>'};
}
function pace(d){
  d=d||cursor;
  const mk='pace'+ym(d); if(mk in _memo)return _memo[mk];
  /* mẫu số: hạn mức linh hoạt, trừ Tiết kiệm, trừ Cho mượn; cộng phần tích lũy đã rút */
  const NGOAI={tk:1,trano:1,muon:1};
  let duTru=0; const gr=[];
  FLEX().forEach(g=>{ if(NGOAI[g.id])return;
    const b=bud(g.id,d), o=offsetNet(g.id,d), dr=drawn(g.id,d), tru=truVuot(g.id,d), dc=dcDung(g.id,d), tot=b+o+dr-tru+dc;
    duTru+=tot; if(b||tot)gr.push({id:g.id,n:g.n,b,o,dr,tru,dc,tot});
  });
  const skip=fixedTxIds(d);
  /* tách chi của tháng làm ba rổ, để bảng giải thích nói được số nào trừ số nào */
  const all=monthTx(d).filter(t=>t.t==='chi');
  const fx=[], spent={}, ngoai={tk:0,muon:0,trano:0}, tt=[], mtL=[];
  let daChi=0, chiTong=0, coDinh=0;
  all.forEach(t=>{
    chiTong+=t.a;
    const gid=groupOf(t.c).id;
    if(skip[t.id]){fx.push({t,it:skip[t.id]});coDinh+=t.a;return;}
    if(gid==='tk'&&t.mt){mtL.push(t);return;}   /* gửi tiết kiệm cho một mục tiêu: dòng Góp mục tiêu, không phải Chuyển vào tiết kiệm */
    if(NGOAI[gid]){ngoai[gid]+=t.a;return;}
    if(ngoaiHM(t,gid)){(t.mt?mtL:tt).push(t);return;}  /* góp mục tiêu / ★ ngoài hạn mức: ra khỏi hạn mức, vẫn ở Thực chi */
    daChi+=t.a; spent[gid]=(spent[gid]||0)+t.a;
  });
  const khongHM=Object.keys(spent).filter(gid=>!bud(gid,d)&&!drawn(gid,d))
    .map(gid=>({id:gid,n:groupOf(gid).n,a:spent[gid]})).sort((x,y)=>y.a-x.a);
  const now=new Date(), nd=daysIn(d), cur=ym(d)===ym(now);
  const qua=cur?now.getDate():nd, conLai=Math.max(0,nd-qua);
  /* ngayCon TÍNH CẢ HÔM NAY: tiền còn lại phải nuôi nốt hôm nay lẫn các ngày sau.
     Ngày cuối tháng = 1, nên không cần nhánh riêng "còn 0 ngày" nữa. */
  const ngayCon=cur?nd-qua+1:0;
  return _memo[mk]={duTru,daChi,nd,qua,conLai,ngayCon,choMuon:ngoai.muon,
    bd:{gr,chiTong,fx,coDinh,ngoai,khongHM,tt,ttTong:sum(tt),mt:mtL,mtTong:sum(mtL)},
    tyChi:duTru?daChi/duTru:0, tyNgay:qua/nd,
    /* Định mức ngày: KẾ HOẠCH, cố định cả tháng. Thực tế được tiêu thì tính từ tiền thật
       ở thanhKhoan() (tiêu tự do ÷ ngayCon), không từ hạn mức — Vy duyệt 28/09/2026. */
    chuan:duTru/nd};
}
/* Thu nhập ĐÃ NHẬN trong tháng = Lương + Thưởng + Thu khác (không thu nợ, đi vay, điều chỉnh).
   Chỉ dùng để tính "Lương chưa về" = thu nhập dự kiến − số này. Vy duyệt 17/10/2026 rút gọn: trước
   đây hàm còn tính ~10 con số không ai dùng, trong đó "chi" vẫn gồm cả cho mượn và trả nợ cá nhân. */
function metrics(d){
  return {thu:sum(monthTx(d).filter(t=>t.t==='thu'&&['luong','thuong','tkhac'].includes(groupOf(t.c).id)))};
}
/* quỹ khẩn cấp cộng dồn: mọi khoản đã bỏ vào Tiết kiệm & đầu tư từ trước tới nay */
/* Chi trung bình một tháng, lấy tối đa 3 tháng CÓ ghi chép trong 6 tháng gần nhất.
   Sổ mới chưa có tháng nào đủ thì tạm quy đổi tháng đang chạy theo số ngày đã qua,
   còn hơn để bằng 0 rồi báo mục tiêu đã đủ. */
function emergencyFund(){
  if('ef' in _memo)return _memo.ef;
  const q=sum(DB.txns.filter(t=>t.t==='chi'&&groupOf(t.c).id==='tk'));
  /* chi phí sống: bỏ chuyển tiết kiệm, cho mượn và trả nợ cá nhân (Vy duyệt 20/12/2026); trả góp vẫn tính vì tháng nào cũng phải trả.
     Ví dụ (số giả): chi 10.000.000, trong đó cho mượn 2.000.000, trả nợ bạn 500.000, trả góp 1.000.000 → chi phí sống 7.500.000. */
  const chiCua=l=>sum(l.filter(t=>t.t==='chi'&&!['tk','muon'].includes(groupOf(t.c).id)&&(groupOf(t.c).id!=='trano'||t.c==='trano_gop')));
  const now=new Date(), months=[];
  for(let i=1;i<=6&&months.length<3;i++){
    const d=new Date(now.getFullYear(),now.getMonth()-i,1);
    const l=monthTx(d); if(!l.length)continue;
    const c=chiCua(l); if(c>0)months.push(c);
  }
  let tam=false;
  if(!months.length){
    const c=chiCua(monthTx(now)), qua=now.getDate();
    if(c>0){months.push(c/qua*daysIn(now));tam=true;}
  }
  const avg=months.length?months.reduce((a,b)=>a+b,0)/months.length:0;
  return _memo.ef={quy:q, avg, n:months.length, tam, thang:avg?q/avg:0};
}
/* Vy đặt tay thì lấy số đó, để trống thì app tự tính bằng 3 lần chi phí trung bình */
const efAuto=()=>Math.round(emergencyFund().avg*3);
const efTarget=()=>Math.max(0,DB.efTarget||0)||efAuto();
/* trung bình ba tháng gần nhất của một nhóm, không tính tháng đang xem */
function avg3(gid,d){
  const v=[];
  for(let i=1;i<=3;i++){const m=new Date(d.getFullYear(),d.getMonth()-i,1);
    v.push(sum(monthTx(m).filter(t=>t.t==='chi'&&groupOf(t.c).id===gid)));}
  const used=v.filter(x=>x>0);
  return used.length?used.reduce((a,b)=>a+b,0)/used.length:0;
}
function budgetTotals(){
  const cd=fixedTotal(cursor)+debtDue(cursor).tong;
  const tk=bud('tk',cursor);
  let lh=0; FLEX().forEach(g=>{if(g.id!=='tk')lh+=bud(g.id,cursor);});
  return {cd,tk,lh,tong:cd+tk+lh};
}

/* ==================== dự báo số dư cuối tháng (Vy duyệt 28/09/2026) ====================
   Đoán SỐ DƯ CUỐI THÁNG — đúng con số mà tháng đóng sổ kết ở đó — khởi từ A1 của thanhKhoan():
   số dư thật + lương chưa về − nợ còn phải trả − cố định chưa trả + thu nợ đã hẹn ngày.
   Dự báo 1 (tiêu đủ hạn mức): mọi nhóm linh hoạt tiêu vừa hết phần hạn mức còn lại.
   Dự báo 2 (theo đà hiện tại): khoản KHÔNG KIỂM SOÁT ĐƯỢC — Vy chọn, mặc định Ăn uống, Chợ &
   siêu thị, Xăng xe — chạy theo đà: đã tiêu ÷ số ngày đã qua × số ngày còn lại. Khoản khác chỉ
   tiêu trong phần hạn mức còn lại (hết hạn mức thì Vy thôi chi). Nhóm chỉ có vài MỤC CON không
   kiểm soát (Xăng trong Di chuyển) thì lấy số lớn hơn giữa đà của các mục đó và hạn mức còn của
   cả nhóm. Mỗi nhóm làm tròn ra đồng TRƯỚC khi cộng, để bảng chi tiết cộng khớp từng đồng.
   So với B = phần cần để dành (Tiết kiệm & Đầu tư còn phải chuyển + góp quỹ). */
const KS_MAC_DINH=['an','cho','di_xang'];
const khongKS=()=>Array.isArray((DB.opts||{}).khongKS)?DB.opts.khongKS:KS_MAC_DINH;
/* bật/tắt một nhóm hoặc mục con trong danh sách không kiểm soát được */
function togKS(code){
  const ds=khongKS().slice(), i=ds.indexOf(code), g=groupOf(code);
  if(i>=0)ds.splice(i,1);
  else{ds.push(code);
    /* bật cả nhóm thì các mục con của nó thừa — bỏ đi cho gọn */
    if(g.id===code)g.subs.forEach(s=>{const j=ds.indexOf(s[0]);if(j>=0)ds.splice(j,1);});}
  DB.opts=Object.assign({},DB.opts,{khongKS:ds}); save(); render();
}
/* ---- chip "theo nhịp tiêu" ở tab Ngân sách ----
   Tiết kiệm, Cho mượn, Trả nợ không có chip: dự báo không tính ba nhóm này. */
const KHONG_NHIP={tk:1,muon:1,trano:1};
function chipNhip(g){
  if(KHONG_NHIP[g.id])return '';
  const ks=khongKS(), ca=ks.includes(g.id), con=g.subs.filter(s=>ks.includes(s[0])).map(s=>s[1]);
  const on=ca||con.length;
  if(!g.subs.length)return `<button class="ns-chip nt ${on?'on':''}" onclick="togKS('${g.id}')">theo nhịp tiêu</button>`;
  /* nhóm có mục con: bấm để xổ danh sách — bật cả nhóm hoặc từng mục (Xăng xe trong Di chuyển) */
  return `<button class="ns-chip nt ${on?'on':''}" onclick="toggle('nt_${g.id}')">theo nhịp tiêu${
    !ca&&con.length?': '+esc(con.join(', ')):''} <span class="xomui" data-mui="nt_${g.id}" data-a="▴" data-b="▾">${open['nt_'+g.id]?'▴':'▾'}</span></button>`;
}
function dsNhip(g){
  const ks=khongKS(), ca=ks.includes(g.id);
  const SW=(code,ten,on)=>`<div class="ns-sub"><span>${esc(ten)}</span>
    <button class="fc-sw ${on?'on':''}" role="switch" aria-checked="${!!on}" aria-label="${esc(ten)}" onclick="togKS('${code}')"></button></div>`;
  return `<div class="ns-subs">${SW(g.id,'Cả nhóm',ca)}${ca?'':g.subs.map(s=>SW(s[0],s[1],ks.includes(s[0]))).join('')}</div>`;
}
function forecast(){
  if('fc' in _memo)return _memo.fc;
  const now=new Date(), nd=daysIn(now), passed=now.getDate(), conLai=nd-passed;
  const q=thanhKhoan(now), ks=khongKS(), l=monthTx(now), spG=splHan(now).nh;
  const r1=[], r2=[]; let t1=0, t2=0;
  GROUPS.filter(g=>g.k==='chi'&&!['tk','muon','trano'].includes(g.id)).forEach(g=>{
    const a=avail(g.id,now), v=spentOf(g.id,now), fo=fixedOfGroup(g.id,now);
    const vLh=Math.max(0,v-Math.min(fo.chi,fo.plan));        /* phần linh hoạt đã tiêu */
    const conHM=Math.max(0,a-fo.plan-vLh-(spG[g.id]||0));      /* hạn mức linh hoạt còn lại, trừ phần giữ cho SPayLater chưa trả (A1 đã trừ hóa đơn) */
    let x2=conHM, cach='hm', da=0;
    if(ks.includes(g.id)){da=vLh; x2=Math.round(vLh/passed*conLai); cach='da';}
    else{
      const subs=g.subs.map(s=>s[0]).filter(c=>ks.includes(c));
      if(subs.length){da=sum(l.filter(t=>t.t==='chi'&&subs.includes(t.c)));
        const theoDa=Math.round(da/passed*conLai);
        if(theoDa>conHM){x2=theoDa;cach='da';}}
    }
    if(conHM){t1+=conHM; r1.push({id:g.id,n:g.sn||g.n,a:conHM});}
    if(x2){t2+=x2; r2.push({id:g.id,n:g.sn||g.n,a:x2,cach,da});}
  });
  return _memo.fc={A1:q.A1,B:q.B,nd,passed,conLai,duocUoc:passed>=5,
    r1,t1,du1:q.A1-t1, r2,t2,du2:q.A1-t2};
}

/* ==================== ngân sách ====================
   Thu nhập − khoản cố định − nợ phải trả tháng này = số còn lại để chia hạn mức.
   Hạn mức Vy đặt là phần LINH HOẠT; hạn mức thật của một nhóm bằng
   phần linh hoạt cộng các khoản cố định nằm trong nhóm đó. */
const fixedItems=()=>Array.isArray(DB.fixedItems)?DB.fixedItems:[];
/* Nhóm của khoản cố định ở tháng d (Vy duyệt 07/12/2026). Đổi nhóm chỉ áp dụng từ tháng đang mở: nhóm cũ lưu
   trong it.nhomCu=[{den:'YYYY-MM',code}] (cũ → mới), tháng nào ≤ den thì dùng code đó. Trước đây đổi Học phí yoga
   từ Làm đẹp sang Sức khỏe làm các tháng đã qua tính lại theo nhóm mới: Làm đẹp tự vượt ở tháng đã chốt. */
function codeOf(it,d){
  const ds=it&&it.nhomCu; if(!ds||!ds.length||!d)return it?it.code:'';
  const k=typeof d==='string'?d.slice(0,7):ym(d);
  for(const x of ds)if(k<=x.den)return x.code;
  return it.code;
}
/* một giao dịch có thuộc về khoản cố định này không */
function hitFixed(it,t){
  if(t.t!=='chi')return false;
  /* Vy tự chọn giao dịch đã trả khoản này (Vy duyệt phác thảo đợt 11, 01/12/2026) */
  if(t.fx)return t.fx===it.id;
  /* khoản cố định đặt ở MỤC CON (vd Hóa đơn › A.I): giao dịch đúng mục con đó là đã trả, không cần mã tài khoản */
  const ic=codeOf(it,t.d);
  if(ic&&ic.indexOf('_')>0&&t.c===ic)return it.ma&&it.a?Math.abs(t.a-it.a)/it.a<=0.15:true;
  if(!it.mp)return false;
  /* phải CÙNG NHÓM với khoản cố định: một tài khoản có thể nhận cả tiền ăn lẫn tiền cho mượn
     (lỗi 26/09/2026) — khớp theo mã đối tác suông thì cho mượn bị tính thành tiền ăn */
  if(!t.c||groupOf(t.c).id!==groupOf(ic).id)return false;
  const key=String(it.mp).trim(); if(!key)return false;
  const inP=t.p&&String(t.p).indexOf(key)>=0;
  const inN=noAccent(t.n0||t.n).indexOf(noAccent(key))>=0;
  if(!inP&&!inN)return false;
  if(it.ma&&it.a)return Math.abs(t.a-it.a)/it.a<=0.15;
  return true;
}
/* đã trả bao nhiêu trong tháng đang xem */
/* KHÔNG còn đánh dấu "đã trả" bằng tay (Vy 24/11/2026): mọi khoản đã trả phải có giao dịch để đối chiếu,
   trả bằng tiền mặt thì ghi một dòng chi tiền mặt. Dấu tay cũ từng làm yoga tháng 10 bị đếm hai lần
   (giao dịch thật nằm ở Sức khỏe + dấu tay ở cố định) → bảng (1)…(5) lệch 550.000.
   DB.fxDone của sổ cũ vẫn nằm trong dữ liệu nhưng không còn chỗ nào đọc. */
function fixedPaid(it,d){
  const mk='fp'+it.id+'|'+ym(d||cursor); if(mk in _memo)return _memo[mk];
  const rows=monthTx(d||cursor).filter(t=>!t._hoan&&hitFixed(it,t));
  return _memo[mk]={tien:rows.reduce((s2,t)=>s2+t.a,0), rows};
}
/* id các giao dịch đã được tính là khoản cố định, để loại khỏi phần linh hoạt.
   Gồm cả khoản CHƯA gắn mã: khớp theo số tiền xấp xỉ 15% giống fixedOfGroup,
   nếu không thì khoản đó bị đếm nhầm thành chi linh hoạt. */
function fixedTxIds(d){
  const set={}, gids={};
  fxThang(d).forEach(it=>{gids[groupOf(codeOf(it,d)).id]=1;});
  Object.keys(gids).forEach(gid=>{
    const ids=fixedOfGroup(gid,d).ids||{};
    Object.keys(ids).forEach(k=>{set[k]=ids[k];});
  });
  return set;
}
/* Cố định trong một nhóm: kế hoạch bao nhiêu, đã trả bao nhiêu, còn phải trả bao nhiêu.
   Phần chưa trả coi như đã tiêu — nó chắc chắn sẽ ra khỏi hạn mức nhóm đó.
   Khoản chưa gắn mã nhận diện thì đoán theo số tiền xấp xỉ, để không giữ chỗ hai lần. */
function fixedOfGroup(gid,d){
  d=d||cursor;
  const mk='fog'+gid+'|'+ym(d); if(mk in _memo)return _memo[mk];
  const its=fxThang(d).filter(it=>groupOf(codeOf(it,d)).id===gid);
  if(!its.length)return _memo[mk]={plan:0,da:0,chi:0,left:0,rows:[],ids:{}};
  const used={}, rows=[], khong=((DB.fxKhong||{})[ym(d)])||{};
  its.forEach(it=>{ fixedPaid(it,d).rows.forEach(t=>{used[t.id]={name:it.name,by:'ma',a:it.a||0};}); });
  let plan=0,da=0,chi=0;
  its.forEach(it=>{
    /* "Tháng này không trả khoản này" (Vy chọn): không giữ chỗ, không tính là còn phải trả */
    if(khong[it.id]){rows.push({id:it.id,name:it.name,a:0,tra:0,mp:!!it.mp,khong:1});return;}
    const a=it.a||0; plan+=a; let tra=0, doan=false;
    tra=Math.min(a,fixedPaid(it,d).tien);
    chi+=fixedPaid(it,d).tien;
    if(!tra){
      /* chưa nhận ra bằng mã (chưa gắn mã, hoặc giao dịch dán về không kèm mã)
         → dò theo số tiền xấp xỉ trong nhóm, để không giữ chỗ cho khoản đã trả */
      const hit=monthTx(d).find(t=>t.t==='chi'&&!t._hoan&&!used[t.id]&&groupOf(t.c).id===gid
        &&a&&Math.abs(t.a-a)<=a*0.15);
      if(hit){used[hit.id]={name:it.name,by:'tien',a};tra=Math.min(a,hit.a);chi+=hit.a;doan=true;}
    }
    if(a&&tra>=a*0.85)tra=a;         /* trả gần đủ thì coi như xong, khỏi giữ chỗ phần lẻ */
    da+=tra; rows.push({id:it.id,name:it.name,a,tra,mp:!!it.mp,doan});
  });
  return _memo[mk]={plan,da,chi,left:Math.max(0,plan-da),rows,ids:used};
}
/* ---- Khoản cố định theo tháng (Vy duyệt phác thảo 56, 27/12/2026) ----
   Đổi số tiền / xóa / thêm chỉ áp từ tháng đang mở; tháng đã qua giữ số cũ:
   it.aCu = [{den:'YYYY-MM', a}] số tiền tới hết tháng den · it.het = tháng cuối còn khoản này · it.tu = tháng bắt đầu (khoản thêm từ v=88).
   fxThang(d) = các khoản có trong tháng d, a đã đổi về số của tháng đó. */
const fxA=(it,k)=>{for(const x of it.aCu||[])if(k<=x.den)return x.a; return it.a;};
function fxThang(d){
  const k=typeof d==='string'?d.slice(0,7):ym(d||cursor);
  return fixedItems().filter(it=>!(it.het&&k>it.het)&&!(it.tu&&k<it.tu)).map(it=>{const a=fxA(it,k); return a===it.a?it:Object.assign({},it,{a});});
}
const fixedTotal=d=>fxThang(d||cursor).reduce((s,x)=>s+(x.a||0),0);
const fixedInGroup=(gid,d)=>fxThang(d||cursor).filter(x=>groupOf(codeOf(x,d||cursor)).id===gid).reduce((s,x)=>s+(x.a||0),0);
/* Sau khi chốt ngân sách tháng đang mở: khung giữ danh sách lúc chốt (nsChot.fx0), chênh lệch vào Phát sinh (nsChot.fxDoi):
   sửa: + phần giảm / − phần tăng · xóa: tháng này giữ phần đã trả, + phần chưa trả · thêm: − số tiền khoản mới. Chốt lại thì gộp vào ngân sách.
   Ví dụ (số giả): khoản 300.000 sửa còn 298.800 → +1.200; xóa khoản 1.000.000 đã trả 600.000 → +400.000; thêm 200.000 → −200.000. */
const fxChotC=()=>{const k=ym(new Date()), c=(DB.nsChot||{})[k]; return c&&c.gop&&c.tk!==undefined&&!daChotK(k)?c:null;};
const fxTruoc=()=>{const n=new Date(); return ym(new Date(n.getFullYear(),n.getMonth()-1,1));};
/* chụp danh sách lúc chốt, gọi TRƯỚC khi đổi */
function fxChup(){const c=fxChotC(); if(c&&!c.fx0)c.fx0=fxThang(new Date()).map(x=>({id:x.id,name:x.name,a:x.a,code:x.code,day:x.day||0}));}
function fxGhiPS(it,cu0,moi,o){
  const c=fxChotC(); if(!c)return;
  const ds=c.fxDoi=Object.assign({},c.fxDoi), cu=ds[it.id]?ds[it.id].cu:cu0;
  if(cu===moi&&(!(o&&o.xoa)||!cu))delete ds[it.id]; else ds[it.id]=Object.assign({ten:it.name,cu,moi,d:iso(new Date())},ds[it.id]&&ds[it.id].them?{them:1}:{},o||{});
  if(!Object.keys(ds).length)delete c.fxDoi;
  memoClear();
}
/* đổi tên / số tiền / ngày / nhóm của một khoản: số tiền cũ giữ cho tháng đã qua */
function fxSua(id,rec){
  const it=fixedItems().find(x=>x.id===id); if(!it)return; fxChup();
  const k=ym(new Date()), truoc=fxTruoc(), cu=fxA(it,k), moi=rec.a!==undefined?rec.a:it.a, them={};
  if(moi!==cu&&!(it.tu&&it.tu>=k)&&!(it.aCu||[]).some(x=>x.den>=truoc))them.aCu=(it.aCu||[]).concat([{den:truoc,a:cu}]);
  const sau=Object.assign({},it,rec,them);
  DB.fixedItems=fixedItems().map(x=>x===it?sau:x);
  if(moi!==cu)fxGhiPS(sau,cu,moi);
  else if(fxChotC()&&(fxChotC().fxDoi||{})[id])fxChotC().fxDoi[id].ten=sau.name;
  memoClear();
}
/* xóa: tháng này giữ phần đã trả (nếu có), từ tháng sau không còn; khoản chưa từng dùng ở tháng nào thì bỏ hẳn */
function fxXoa(id){
  const it=fixedItems().find(x=>x.id===id); if(!it)return 0; fxChup();
  const k=ym(new Date()), truoc=fxTruoc(), cu=fxA(it,k), x=fxThang(new Date()).find(y=>y.id===id), p=x?Math.min(cu,fixedPaid(x,new Date()).tien):0;
  const moi=!(it.tu&&it.tu>=k);   /* đã có ở tháng trước */
  if(p){const them=p!==cu&&moi&&!(it.aCu||[]).some(z=>z.den>=truoc)?{aCu:(it.aCu||[]).concat([{den:truoc,a:cu}])}:{};
    DB.fixedItems=fixedItems().map(z=>z===it?Object.assign({},it,them,{a:p,het:k}):z);}
  else if(moi)DB.fixedItems=fixedItems().map(z=>z===it?Object.assign({},it,{het:truoc}):z);
  else DB.fixedItems=fixedItems().filter(z=>z!==it);
  fxGhiPS(it,cu,p,{xoa:1,da:p});
  memoClear(); return cu-p;
}
/* thêm: có từ tháng đang mở */
function fxThem(rec){
  fxChup(); const it=Object.assign({id:'f'+Date.now()},rec,{tu:ym(new Date())});
  DB.fixedItems=fixedItems().concat([it]);
  if(fxChotC()){fxGhiPS(it,0,it.a); const c=fxChotC(); if(c.fxDoi&&c.fxDoi[it.id])c.fxDoi[it.id].them=1;}
  memoClear(); return it;
}
/* ---- hộp Sửa / Xóa khoản cố định ở Tình hình thực hiện (phác thảo 56) ---- */
const fxCua=id=>fxThang(new Date()).find(x=>x.id===id);
function fxNoi(q){
  const it=fxCua(q.id); if(!it)return '<h3>Không tìm thấy khoản này</h3><button class="qf-huy" onclick="qfDong()">Đóng</button>';
  const p=fixedPaid(it,new Date()).tien;
  return '<h3>Sửa khoản cố định</h3><p>'+esc(labelOf(codeOf(it,new Date())))+(it.day?' · ngày '+it.day:'')+(p?' · tháng này đã trả <b>'+money(p)+'</b>':' · tháng này chưa trả')+'</p>'
    +qfF('Tên','qf-ten',it.name,' maxlength="40"')
    +'<div class="two">'+qfF('Số tiền','qf-a',money(it.a),' inputmode="numeric" placeholder="200.000" oninput="this.value=fmtTien(this.value);fxXem()"')
    +qfF('Ngày trả','qf-day',it.day||'',' inputmode="numeric" placeholder="1–31"')+'</div>'
    +(p&&p!==it.a?'<div class="qf-ln" style="justify-content:flex-start"><button class="sua" onclick="document.getElementById(\'qf-a\').value=\''+money(p)+'\';fxXem()">Dùng số đã trả '+money(p)+'</button></div>':'')
    +'<div class="qf-xinfo" id="fx-kq"></div>'+qfCuoi('fxLuu()','Lưu');
}
function fxXem(){
  const e=document.getElementById('fx-kq'), it=QF&&fxCua(QF.id); if(!e||!it)return;
  const a=parseAmt(qfV('qf-a'))||0, c=fxChotC(), o=c&&(c.fxDoi||{})[it.id], cu=o?o.cu:it.a, th=new Date().getMonth()+1;
  e.innerHTML=!c||!a||a===it.a?'<span>'+(c?'Ngân sách tháng '+th+' không đổi':'Áp dụng từ tháng '+th+'. Tháng đã qua giữ số cũ.')+'</span>'
    :'<span>Phát sinh sau khi chốt<small>Khung đã chốt giữ '+money(cu)+'. Tháng đã qua giữ số cũ.</small></span><b class="'+(cu-a<0?'zpx-am':'zpx-duong')+'">'+soDau(cu-a)+'</b>';
}
function fxLuu(){
  const it=fxCua(QF.id); if(!it)return qfDong();
  const ten=qfV('qf-ten').trim(), a=parseAmt(qfV('qf-a'))||0, dv=qfV('qf-day').trim(), day=dv?parseInt(dv,10):0;
  if(!ten)return qfLoi('Chưa có tên.'); if(!a)return qfLoi('Chưa có số tiền.'); if(dv&&!(day>=1&&day<=31))return qfLoi('Ngày trả từ 1 đến 31.');
  const chot=!!fxChotC(), cu=it.a;
  fxSua(it.id,{name:ten.slice(0,40),a,day}); if(cu!==a&&!chot)balanceToSavings();
  delete open['qfl-fa'+it.id]; delete open['qfl-fc'+it.id]; QFD='';
  QF=null; qfVe(); save(); render(); flash('Đã sửa "'+ten+'"'+(cu!==a&&chot?' · '+soDau(cu-a)+' ghi ở Phát sinh sau khi chốt':'')+'.','ok');
}
function fxXoaNoi(q){
  const it=fxCua(q.id); if(!it)return '<h3>Không tìm thấy khoản này</h3><button class="qf-huy" onclick="qfDong()">Đóng</button>';
  const n=new Date(), p=Math.min(it.a,fixedPaid(it,n).tien), con=it.a-p, th=n.getMonth()+1, sau=th===12?1:th+1, c=fxChotC();
  return '<h3>Xóa khoản cố định?</h3><p>Từ tháng '+sau+' không còn khoản này. Các tháng đã qua giữ nguyên.</p>'
    +'<div class="qf-xinfo"><span>'+esc(it.name)+'<small>'+(p?'tháng này đã trả '+money(p)+' / '+money(it.a):'tháng này chưa trả')+'</small></span><b>'+money(it.a)+'</b></div>'
    +(c?'<p>Ngân sách tháng '+th+' đã chốt: '+(p?'giữ '+money(p)+' đã trả, ':'')+(con?'<b>+'+money(con)+'</b> chưa trả ghi ở Phát sinh sau khi chốt.':'không có gì ghi thêm ở Phát sinh.')+'</p>'
      :p?'<p>Tháng '+th+' giữ '+money(p)+' đã trả.</p>':'')
    +'<button class="btn qf-xbtn" onclick="fxXoaOK()">Xóa</button><button class="qf-huy" onclick="qfDong()">Hủy</button>';
}
function fxXoaOK(){
  const it=fxCua(QF.id); if(!it)return qfDong(); const chot=!!fxChotC();
  if(fxEdit===it.id){fxEdit=null; fxCode='';}
  const con=fxXoa(it.id); if(!chot)balanceToSavings();
  delete open['qfl-fa'+it.id]; delete open['qfl-fc'+it.id]; QFD='';
  QF=null; qfVe(); save(); render(); flash('Đã xóa "'+it.name+'"'+(chot&&con?' · +'+money(con)+' ghi ở Phát sinh sau khi chốt':'')+'.','ok');
}
/* khung đã chốt đọc danh sách lúc chốt (nếu đã đổi sau khi chốt) */
const fxKhung=(d,doc)=>{const c=doc&&(DB.nsChot||{})[ym(d)]; return c&&c.fx0?c.fx0:fxThang(d);};
/* dòng Phát sinh: Chi phí cố định */
function fxPSDs(c){
  return Object.keys(c.fxDoi||{}).map(id=>{const o=c.fxDoi[id];
    return {nhom:'Chi phí cố định',d:o.d||'',ten:(o.xoa?'Xóa "':o.them?'Thêm "':'Đổi "')+o.ten+'"',a:o.cu-o.moi,
      ghi:o.xoa?(o.cu?'Lúc chốt '+money(o.cu)+(o.moi?', đã trả '+money(o.moi):', chưa trả'):'Thêm sau khi chốt'+(o.moi?', đã trả '+money(o.moi):'')):o.them?'Khoản cố định mới':money(o.cu)+' → '+money(o.moi)};})
    .filter(x=>x.a);
}
/* các kỳ nợ rơi vào tháng đang xem */
/* Nghĩa vụ nợ trong kỳ = phần ĐÃ TRẢ trong tháng + phần còn phải trả của tháng.
   Trả rồi không có nghĩa là tháng đó hết nghĩa vụ — tiền đã ra khỏi túi,
   nên nguồn khả dụng không được phình lên sau khi trả. */
/* Khoản vay nhận trong tháng, hẹn trả ngay trong tháng (Vy duyệt phác thảo 42, 20/12/2026): tiền vào rồi lại ra, nên lập ngân sách
   không trừ ở Nợ đến hạn (tiền vay cũng không nằm trong Thu nhập); sau khi chốt thì ghi đủ hai chiều ở Phát sinh. Phải thấy đúng khoản
   tiền vào trong sổ mới nhận. Tiền thật còn tiêu được vẫn trừ khoản phải trả như thường (số dư đã có tiền vay). */
const vayMoi=(dt,k)=>dt.kind!=='cho'&&dt.mode==='canhan'&&(dt.due||'').slice(0,7)===k&&(dt.start||'').slice(0,7)===k
  &&DB.txns.some(t=>t.t==='thu'&&t.d===dt.start&&t.a===dt.principal&&groupOf(t.c).id==='divay');
/* lúc khoản nợ được ghi vào sổ (mã khoản nợ là giờ ghi) */
const noLuc=dt=>{const m=/^d(\d{13})/.exec(String(dt.id)); return m?+m[1]:Date.parse((dt.start||'2000-01-01')+'T12:00:00');};
function debtDue(d){
  const k=ym(d||cursor); const mk='dd'+k; if(mk in _memo)return _memo[mk];
  let tong=0; const rows=[];
  DB.debts.forEach(dt=>{
    if(dt.kind==='cho'||laQuy(dt))return;   /* tiền quỹ giữ hộ: trả lại không phải nợ của Vy (20/12/2026) */
    const i=debtInfo(dt);
    const daTra=debtTxns(dt.id).filter(t=>t.d.slice(0,7)===k).reduce((s2,t)=>s2+t.a,0);
    const conPhai=(!i.done&&i.nextDate&&i.nextDate.slice(0,7)===k)?i.nextAmt:0;
    const a=daTra+conPhai;
    if(a<=0)return;
    tong+=a; rows.push({name:dt.name,a,d:i.nextDate||dt.due||'',daTra,conPhai,moi:vayMoi(dt,k),luc:noLuc(dt),vay:dt.start||'',tien:dt.principal||0});
  });
  /* hóa đơn SPayLater CHƯA trả có hạn trong tháng = nợ còn phải trả của tháng đó (dự trù, Vy 27/11/2026).
     Trả rồi thì các món đã nằm trong chi tiêu theo nhóm, không tính thêm ở đây. */
  splChuaTra().filter(x=>x.han.slice(0,7)===k).forEach(x=>{
    tong+=x.tong; rows.push({name:'SPayLater '+splTen(x.k),a:x.tong,d:x.han,daTra:0,conPhai:x.tong,spl:1,k:x.k});});
  return _memo[mk]={tong,rows};
}
/* Món SPayLater CHƯA trả có hạn trong tháng, chia theo nhóm (Vy duyệt 06/12/2026, phác thảo 19).
   Lập ngân sách: món đã có nhóm nằm TRONG hạn mức nhóm đó (hạn mức phải gánh nổi), nên khung chỉ trừ nó một lần,
   ở dòng "Tiêu được theo nhóm" — dòng Nợ đến hạn vẫn hiện hóa đơn nhưng không trừ phần đó nữa. Món chưa có nhóm
   thì còn trừ ở dòng Nợ cho tới khi Vy chọn nhóm. debtDue() và thanhKhoan() KHÔNG đổi: tiền thật vẫn phải trả. */
/* ca=1 (chỉ dùng lúc LẬP ngân sách, Vy 17/12/2026): tính cả hóa đơn ĐÃ trả có hạn trong tháng — trả sớm vài ngày thì
   món vẫn thuộc hạn mức tháng đó, lập lại ngân sách sau ngày trả vẫn phải thấy. noLapNS() vẫn dùng bản chưa trả,
   vì hóa đơn đã trả không còn nằm trong Nợ đến hạn. Món của hóa đơn đã trả mà chưa có nhóm thì bỏ qua (không bắt chọn). */
function splHan(d,ca){
  const k=ym(d||cursor), mk='splh'+(ca?'c':'')+k; if(mk in _memo)return _memo[mk];
  const nh={}, mon={}, chua=[]; let tong=0, coNhom=0;
  (ca?splDS():splChuaTra()).filter(x=>x.han.slice(0,7)===k).forEach(x=>x.mon.forEach((m,i)=>{
    const g=m.c?groupOf(m.c).id:'';
    if(!g&&x.tra)return;
    tong+=m.a;
    if(!g){chua.push({k:x.k,i,n:m.n,a:m.a});return;}
    coNhom+=m.a; nh[g]=(nh[g]||0)+m.a; (mon[g]=mon[g]||[]).push({n:m.n,a:m.a,gop:m.gop||'',hd:x.k});}));
  return _memo[mk]={tong,coNhom,nh,mon,chua};
}
/* nợ đến hạn dùng khi LẬP ngân sách: bỏ phần SPayLater đã nằm trong hạn mức nhóm */
const noLapNS=d=>debtDue(d).tong-splHan(d).coNhom-debtDue(d).rows.reduce((s,x)=>s+(x.moi?x.a:0),0);
/* nợ đến hạn ghi vào sổ sau giờ chốt ngân sách: khung đã chốt không có, nằm ở Phát sinh */
const noSauChot=d=>{const c=(DB.nsChot||{})[ym(d)]; return c&&c.luc>1e12?debtDue(d).rows.filter(x=>x.luc>c.luc):[];};
function splGanNhom(k,i,gid){
  const hd=splDS().find(x=>x.k===k); if(!hd||!hd.mon[i]||!gid)return;
  hd.mon[i].c=gid; save(); render(); if(nsHop)nsHopVe();
}
/* Cho mượn KHÔNG phải khoản hạn mức (Vy 11/10/2026): tiền cho mượn theo dõi ở dòng (4) Tiền đang
   cho vay và tab Nợ, không có ô hạn mức ở tab Ngân sách. Trả nợ cũng vậy từ trước. */
const FLEX=()=>GROUPS.filter(g=>g.k==='chi'&&g.id!=='trano'&&g.id!=='muon');
/* ---- hạn mức cuốn chiếu ----
   Dư của tháng trước cộng sang, vượt thì chuyển âm. Chỉ tính 6 tháng gần nhất
   và chỉ những tháng thực sự có ghi chép, trần bằng 6 lần hạn mức tháng. */
const canRoll=gid=>!!(DB.roll&&DB.roll[gid]);
/* ★ Thành tựu không ăn hạn mức (Vy duyệt 06/12/2026): khoản Vy đánh ★ là khoản cho đi không nhận lại
   (vd chuyển tiền cho em mua xe) — bỏ khỏi phần "đã chi" của hạn mức nhóm (vượt, khấu trừ tháng sau, nhịp
   tiêu, còn được chi), nhưng VẪN ở (3) Thực chi, Cơ cấu chi tiêu và số dư vì tiền đã ra thật. Không áp cho
   Tiết kiệm, Cho mượn, Trả nợ (ở đó hạn mức không phải trần chi). Khoản ★ khớp khoản cố định vẫn là cố định. */
const HM_KHONG_TT={tk:1,muon:1,trano:1};
/* Ra khỏi hạn mức nhóm (vẫn ở (3) Thực chi và số dư): khoản ★ Vy tích "Không tính vào hạn mức nhóm" (t.nhm),
   hoặc khoản Vy đánh dấu góp cho một mục tiêu (t.mt) — Vy duyệt 07/12/2026. */
const ngoaiHM=(t,gid,skip)=>((!!t.tt&&!!t.nhm)||!!t.mt)&&!HM_KHONG_TT[gid]&&!(skip&&skip[t.id]);
const spentOf=(gid,d)=>{const mk='sp'+gid+'|'+ym(d); if(mk in _memo)return _memo[mk];
  const skip=HM_KHONG_TT[gid]?null:fixedTxIds(d);
  return _memo[mk]=sum(monthTx(d).filter(t=>t.t==='chi'&&groupOf(t.c).id===gid&&!ngoaiHM(t,gid,skip)&&!(gid==='tk'&&t.mt)));};
/* ---- Khoản chi biết trước (Vy duyệt 06/12/2026) ----
   Lập ngân sách tháng nào thì dành riêng cho tháng đó: DB.nsChot[tháng].dc = [{id,ten,ma,a}], ma là mục (vd gd_cuoi)
   hoặc cả nhóm. Giao dịch chi đúng mục trong tháng TỰ tính vào khoản dành riêng (Vy gỡ được: t.dcBo), lần lượt theo
   ngày, mỗi khoản không quá số dành riêng. Phần tính vào đó cộng thẳng vào hạn mức dùng được của nhóm — nên không ăn
   hạn mức; chi lố thì phần lố ăn hạn mức và vượt như mọi khoản khác. Dùng không hết thì phần dư không đi đâu cả:
   nó vẫn nằm trong số dư, tới khi Vy chốt khoản đó (dcXong) thì vào Tiết kiệm & Đầu tư. Vẫn vào (3) Thực chi đúng mục. */
function dcDs(d){const n=(DB.nsChot||{})[ym(d)]; return n&&Array.isArray(n.dc)?n.dc:[];}
/* khoản thêm giữa tháng (r.luc): chỉ tính giao dịch ghi sau lúc thêm. Phần Vy góp quỹ phòng: chỉ tính đúng khoản gắn mã (t.dcId), không ăn theo hạng mục. */
const laDcQuy=r=>laMtGopQuy({name:r.ten});
const dcKhop=(r,t)=>r.bu?false:t.dcId?t.dcId===r.id:!laDcQuy(r)&&!(r.luc&&parseFloat(t.id)<r.luc)&&(t.c===r.ma||(!String(r.ma).includes('_')&&groupOf(t.c).id===r.ma));
function dcPhan(d){
  const mk='dcp'+ym(d); if(mk in _memo)return _memo[mk];
  const ds=dcDs(d), dung=ds.map(()=>0), lo=ds.map(()=>0), gd=ds.map(()=>[]), cua={}, nhom={};
  if(ds.length){
    const skip=fixedTxIds(d);
    monthTx(d).filter(t=>t.t==='chi'&&t.a>0&&!t.dcBo&&!skip[t.id]&&!ngoaiHM(t,groupOf(t.c).id)&&ds.some(r=>dcKhop(r,t)))
      .sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0).forEach(t=>{
        let con=t.a, cuoi=-1;
        ds.forEach((r,i)=>{if(con<=0||!dcKhop(r,t))return; const x=Math.min(con,r.a-dung[i]); if(x<=0)return;
          dung[i]+=x; con-=x; cua[String(t.id)]=r; gd[i].push({t,a:x}); cuoi=i;});
        if(con>0){const i=cuoi>=0?cuoi:ds.findIndex(r=>dcKhop(r,t)); lo[i]+=con;
          const g=gd[i].find(y=>y.t===t); if(g)g.a+=con; else gd[i].push({t,a:con});}
      });
    /* bù tiền quỹ phòng (r.bu): không phải khoản chi của nhóm nào; chuyển sang ZaloPay tới đâu thì tính đã dùng tới đó */
    const nayK=ym(d)===ym(new Date()); let quyC=nayK?quyCon():0;
    ds.forEach((r,i)=>{if(r.bu){const c=nayK?Math.min(r.a,quyC):0; quyC-=c; dung[i]=r.a-c; return;}
      const g=groupOf(r.ma).id; nhom[g]=(nhom[g]||0)+dung[i];});
  }
  const tong=ds.reduce((s,r)=>s+r.a,0);
  return _memo[mk]={ds,dung,lo,gd,cua,nhom,tong,con:tong-dung.reduce((s,x)=>s+x,0)};
}
const dcBuCon=d=>{const p=dcPhan(d); return p.ds.reduce((s,r,i)=>s+(r.bu?r.a-p.dung[i]:0),0);};
const dcDung=(gid,d)=>dcPhan(d).nhom[gid]||0;
/* giao dịch đúng mục của một khoản dành riêng tháng đó (kể cả khi Vy đã gỡ) — để hiện nhãn ở tab Giao dịch */
function dcCuaTx(t){
  if(t.t!=='chi')return null;
  const d=new Date(+t.d.slice(0,4),+t.d.slice(5,7)-1,1), p=dcPhan(d);
  if(p.cua[String(t.id)])return {r:p.cua[String(t.id)],bo:false};
  const r=p.ds.find(x=>dcKhop(x,t)); return r&&t.dcBo?{r,bo:true}:null;
}
function dcBoL(id){const t=DB.txns.find(x=>String(x.id)===String(id)); if(!t)return;
  if(t.dcBo)delete t.dcBo; else t.dcBo=1; save(); render();}
/* ---- Khoản chi biết trước: thực chi khác số dành riêng thì hỏi Vy (Vy duyệt phác thảo 41, 20/12/2026) ----
   r.goc = số dành lúc lập ngân sách, r.a = số đang giữ, r.xong = Vy đã xác nhận chi xong, r.hoi = số đã chi lúc Vy bấm "Còn chi tiếp".
   Số dành riêng giảm bao nhiêu thì hạn mức Tiết kiệm & Đầu tư của tháng tăng bấy nhiêu (r.tk), tăng thì lấy lại từ đó — tổng ngân sách
   không đổi (Vy chốt 20/12/2026). Ví dụ (số giả): dành 1.000.000, thực chi 600.000, Tiết kiệm 200.000 → chốt: khoản này 600.000, Tiết kiệm 600.000. */
const dcTim=(k,id)=>{const d=thangK(k), p=dcPhan(d), i=p.ds.findIndex(r=>r.id===id); return i<0?null:{r:p.ds[i],dung:p.dung[i],lo:p.lo[i],gd:p.gd[i]};};
const dcCanHoi=d=>{const p=dcPhan(d); return p.ds.map((r,i)=>({r,dung:p.dung[i],lo:p.lo[i]})).filter(x=>!x.r.xong&&!x.r.bu&&x.dung+x.lo>0&&(x.r.a>x.dung||x.lo>0)&&x.r.hoi!==x.dung+x.lo);};
/* đổi số dành riêng, phần chênh qua lại với Tiết kiệm & Đầu tư của đúng tháng đó */
function dcDat(k,r,v){
  const d=thangK(k), ch=r.a-v; if(r.goc==null)r.goc=r.a; if(ch)setBud('tk',budGoc('tk',d)+ch,d);
  r.a=v; r.tk=r.goc-v; if(!r.tk){delete r.goc; delete r.tk;} if(DB.nsChot[k].tk!==undefined)DB.nsChot[k].tk+=ch;
}
const dcTkCon=k=>{const d=thangK(k); return Math.max(0,bud('tk',d)-spentOf('tk',d)-tkMv(d))+psCho(d);};
/* các khoản có phần dư đã đưa vào Tiết kiệm của tháng — để ghi chú ở tab Mục tiêu và Ngân sách */
const dcVaoTK=k=>(((DB.nsChot||{})[k]||{}).dc||[]).filter(r=>r.tk>0).map(r=>({ten:r.ten,a:r.tk,xong:!!r.xong}));
function dcXong(k,id){const x=dcTim(k,id); if(!x||daChotK(k))return; const r=x.r, du=r.a-x.dung; dcDat(k,r,x.dung); r.xong=1; delete r.hoi; save();
  flash('Đã chốt '+r.ten+': thực chi '+money(x.dung+x.lo)+(du>0?', dư '+money(du)+' ghi vào Phát sinh sau khi chốt.':'.'),'ok');}
function dcConChi(k,id){const x=dcTim(k,id); if(!x)return; x.r.hoi=x.dung+x.lo; save(); flash('Vẫn giữ '+money(x.r.a-x.dung)+' cho '+x.r.ten+'.','ok');}
function dcMoLai(k,id){const x=dcTim(k,id); if(!x||daChotK(k))return; const r=x.r, lay=r.goc!=null?r.goc-r.a:0;
  if(lay>dcTkCon(k)){flash('Tiết kiệm tháng này chỉ còn '+money(dcTkCon(k))+' chưa chuyển, không đủ lấy lại '+money(lay)+'.','err');return;}
  if(r.goc!=null)dcDat(k,r,r.goc); delete r.xong; r.hoi=x.dung+x.lo; save(); flash('Đã mở lại '+r.ten+', dành riêng '+money(r.a)+'.','ok');}
function dcSuaLuu(k,id,o){
  const x=dcTim(k,id), v=parseAmt((document.getElementById('dcs-'+o+id)||{}).value||'')||0, e=document.getElementById('dcl-'+o+id); if(!x||daChotK(k))return;
  const r=x.r, chi=x.dung+x.lo, them=v-r.a, loi=!v?'Chưa có số tiền.':v<chi?'Đã chi '+money(chi)+' rồi — số dành riêng không thể ít hơn.'
    :them>dcTkCon(k)?'Cần thêm '+money(them)+' nhưng Tiết kiệm tháng này chỉ còn '+money(dcTkCon(k))+'. Muốn dành nhiều hơn thì Lập lại ngân sách.':'';
  if(loi){if(e){e.textContent=loi; e.hidden=false;} return;}
  dcDat(k,r,v); delete r.hoi; delete open['dcs'+o+id]; if(o==='g'){QF=null; qfVe();} save();
  flash('Đã đổi số dành riêng cho '+r.ten+' thành '+money(v)+(them?' · '+(them<0?'dư '+money(-them)+' ghi vào Phát sinh sau khi chốt':'lấy thêm '+money(them)+' từ Tiết kiệm & Đầu tư'):'')+'.','ok');
}
/* các nút của một khoản, dùng chung cho cảnh báo (o='a') và tab Mục tiêu (o='g') */
function dcNut(k,x,o){
  const r=x.r, chi=x.dung+x.lo, id=r.id, s='dcs'+o+id;
  if(r.xong)return `<div class="ung-nut"><button onclick="dcMoLai('${k}','${id}')">Mở lại khoản này</button></div>`;
  return `<div class="ung-nut">${`<button class="dc-ok" onclick="dcXong('${k}','${id}')">${chi?'Đã chi xong, chốt '+money(chi):'Không chi nữa'}</button>${o==='a'?`<button onclick="dcConChi('${k}','${id}')">Còn chi tiếp</button>`:''}`}
      ${o==='g'?`<button onclick="QF={loai:'dcs',k:'${k}',id:'${id}'};qfVe()">Sửa số tiền</button>`:`<button class="${open[s]?'on':''}" onclick="this.classList.toggle('on');toggle('${s}')">Sửa số tiền</button>`}</div>
    ${o==='g'?'':`<div class="xow" data-xo="${s}" data-open="${open[s]?1:0}"><div class="ung-kq"><div class="cat-meta" style="margin:0 0 5px"><span>Số tiền dành riêng</span></div>
      <input class="rename" id="dcs-${o}${id}" inputmode="numeric" style="margin:0" value="${money(r.a)}" oninput="this.value=fmtTien(this.value)" aria-label="Số tiền dành riêng ${esc(r.ten)}">
      <div class="err" id="dcl-${o}${id}" hidden></div><button class="btn" style="margin-top:10px" onclick="dcSuaLuu('${k}','${id}','${o}')">Lưu số tiền</button></div></div>`}`;
}
function khoiDcNhac(d,x){
  const k=ym(d); return `<div class="ung-the"><div class="ung-h"><div><b>${esc(x.r.ten)}</b><small>${esc(labelOf(x.r.ma))} · dành riêng ${money(x.r.a)}</small></div><b class="ung-con">đã chi ${money(x.dung+x.lo)}</b></div>
    <div class="du-ghi">${x.lo?'Vượt '+money(x.lo)+', phần vượt tính vào hạn mức '+esc(groupOf(x.r.ma).sn||groupOf(x.r.ma).n)+'.':'Còn giữ '+money(x.r.a-x.dung)+'. Chốt xong thì số này ghi vào Phát sinh để Vy phân bổ.'}</div>${dcNut(k,x,'a')}</div>`;
}
function dcDauXong(id,r,chi,k){const mo=!!open[id];
  return `<button class="cat mtg-cat" data-tg="${id}" aria-expanded="${mo}" onclick="toggle('${id}')"><span class="dc-v">✓</span><span class="cat-body">
    <span class="cat-top"><span class="cat-name">${esc(r.ten)}</span><span class="cat-amt">${money(chi)}</span></span>
    <span class="cat-meta"><span>Đã xong · tháng ${kTxt(k)}</span><span>${r.tk>0?'dư '+money(r.tk):''} <span class="xomui" data-mui="${id}" data-a="▾" data-b="▸">${mo?'▾':'▸'}</span></span></span></span></button>`;}
/* tab Mục tiêu: mọi tháng có khoản dành riêng, mới nhất trên */
function khoiDcMT(){
  const ks=Object.keys(DB.nsChot||{}).filter(k=>((DB.nsChot[k]||{}).dc||[]).length).sort().reverse(); let h='';
  ks.forEach(k=>{const p=dcPhan(thangK(k)), khoa=daChotK(k);
    p.ds.forEach((r,i)=>{const x={r,dung:p.dung[i],lo:p.lo[i]}, chi=x.dung+x.lo, goc=r.goc!=null?r.goc:r.a, id='dcg'+r.id;
      const tt=x.lo?'vượt '+money(x.lo):chi?'còn giữ '+money(r.a-x.dung):'chưa chi';
      /* đã xong: không còn thanh tiến độ, chỉ ghi thực chi và phần dư đi đâu */
      h+=(r.xong?dcDauXong(id,r,chi,k):mtDau(id,r.ten,groupOf(r.ma).c,chi,r.a,'tháng '+kTxt(k)+' · '+tt).replace('% · cần ','% · dành '))
        +'<div class="xow" data-xo="'+id+'" data-open="'+(open[id]?1:0)+'"><div><div class="mtg-th">'
        +`<b>${r.bu?'Chuyển sang ZaloPay':esc(labelOf(r.ma))}</b><span class="r"></span><span class="so">${money(chi)} <i>/ ${money(goc)}</i></span>`
        +(r.tk>0?'<span class="mtg-ph"><i></i><span>Dư, ghi vào Phát sinh sau khi chốt</span><span class="duong">'+money(r.tk)+'</span></span>':'')
        +(p.gd[i].map(g=>'<span class="mtg-ph"><i>'+ddmm(g.t.d)+'</i><span>'+esc(g.t.n)+'</span><span>'+money(g.a)+'</span></span>').join('')||'<span class="mtg-trong">'+(laDcQuy(r)||r.bu?'Tự ghi khi Vy bấm "Chuyển vào ZaloPay" ở dải quỹ phòng.':'Chưa có giao dịch nào đúng mục này.')+'</span>')
        +'</div>'+(khoa?'':'<div class="dc-sua">'+dcNut(k,x,'g')+'</div>')+'</div></div>';});});
  return `<h2 class="hl"><i style="background:${gcA('#B8862B')}"></i><b>Khoản chi biết trước</b><span class="mtg-dem">chi trong một tháng</span></h2><div class="panel">`
    +(h||'<div class="mtg-th"><span class="mtg-trong">Chưa có khoản nào.</span></div>')+'</div>';
}
/* ---- Đã qua ngày hẹn thu: gom theo NGƯỜI, bấm cảnh báo để hẹn ngày khác hoặc bỏ ngày hẹn ---- */
function htQua(){
  const nay=iso(new Date());
  return nguoiNo().filter(p=>p.kind==='cho'&&!p.done).map(p=>{
    const L=lichNg(p.khoa), dot=L?L.dot.filter(o=>o.con>0&&o.d<nay).map(o=>({d:o.d,a:o.con})):p.mo.filter(d=>d.due&&d.due<nay).map(d=>({d:d.due,a:debtInfo(d).left}));
    return {p,dot,a:Math.min(p.left,dot.reduce((s,o)=>s+o.a,0)),d:dot.map(o=>o.d).sort()[0]||''};}).filter(x=>x.dot.length);
}
function htDoi(i,moi){
  const x=htQua().find(y=>y.p.khoa===NGK[i]); if(!x)return; const kh=x.p.khoa, nay=iso(new Date()), L=lichNg(kh);
  let h=''; if(moi){h=dtRead((document.getElementById('htq-'+i)||{}).value||'','toi'); const e=document.getElementById('htl-'+i);
    const loi=!h?(h===''?'Chưa gõ ngày.':'Ngày chưa đúng — gõ dạng dd/mm/yy.'):h<nay?'Ngày hẹn mới phải từ hôm nay trở đi.':''; if(loi){if(e){e.textContent=loi; e.hidden=false;} return;}}
  const mo=x.p.mo.filter(d=>d.mode!=='gop');
  if(L){
    const dot=L.dot.filter(o=>o.con>0&&o.d>=nay).map(o=>({d:o.d,a:o.con})); if(h)dot.push({d:h,a:x.a});
    dot.sort((a,b)=>a.d.localeCompare(b.d)); DB.lichThu=Object.assign({},DB.lichThu);
    if(dot.length){DB.lichThu[kh]={goc:thuCuaNg(kh),dot}; mo.forEach(d=>{d.due=dot[0].d;});}
    else{delete DB.lichThu[kh]; mo.forEach(d=>{delete d.due;});}
  }else mo.forEach(d=>{if(d.due&&d.due<nay){if(h)d.due=h; else delete d.due;}});
  delete open['htq'+i]; save(); flash(h?'Đã hẹn '+x.p.ten+' trả '+money(x.a)+' ngày '+ddmm(h)+'.':'Đã bỏ ngày hẹn thu của '+x.p.ten+'. Khoản này vẫn ở tab Nợ.','ok');
}
function khoiHtQua(x){
  let i=NGK.indexOf(x.p.khoa); if(i<0)i=NGK.push(x.p.khoa)-1; const s='htq'+i;
    return `<div class="ung-the"><div class="ung-h"><div><b>${esc(x.p.ten)}</b><small>hẹn ${x.dot.map(o=>ddmm(o.d)).filter((v,j,a)=>a.indexOf(v)===j).join(', ')} · đang chờ thu ${money(x.p.left)}</small></div><b class="ung-con">còn ${money(x.a)}</b></div>
      <div class="ung-nut"><button class="${open[s]?'on':''}" onclick="this.classList.toggle('on');toggle('${s}')">Hẹn ngày khác</button><button onclick="htDoi(${i},0)">Bỏ ngày hẹn thu</button></div>
      <div class="xow" data-xo="${s}" data-open="${open[s]?1:0}"><div class="ung-kq"><div class="cat-meta" style="margin:0 0 5px"><span>Ngày hẹn mới cho ${money(x.a)}</span></div>${dtInput('htq-'+i,'','toi')}
        <div class="err" id="htl-${i}" hidden></div><button class="btn" style="margin-top:10px" onclick="htDoi(${i},1)">Lưu ngày hẹn</button></div></div></div>`;
}
/* ---- khối cảnh báo: dòng nào xổ được (a.xo = khóa, a.nd = nội dung) thì nội dung nằm ngay dưới đúng dòng đó ---- */
function khoiCanhBao(al){
  return '<div class="alerts">'+al.map(a=>{const mo=!!(a.xo&&open[a.xo]), ic='<span class="ic">'+(a.cls==='grey'?'i':'!')+'</span><span class="al-tx">'+a.t+'</span>';
    return a.xo?`<button class="al ${a.cls}" data-tg="${a.xo}" aria-expanded="${mo}" onclick="toggle('${a.xo}')">${ic}<span class="al-mui">›</span></button><div class="xow" data-xo="${a.xo}" data-open="${mo?1:0}"><div class="al-nd ${a.cls}">${a.nd}</div></div>`
      :`<button class="al ${a.cls}" onclick="jump('${a.k}')">${ic}<span>›</span></button>`;}).join('')+'</div>';
}
/* ---- Kế hoạch góp mục tiêu CỦA MỘT THÁNG (Vy duyệt 06/12/2026) ----
   Tháng đã lập ngân sách theo cách mới: đúng số Vy chốt ở bước "Góp trước" (DB.nsChot[tháng].gop.tong), lưu cố
   định. Tháng cũ chưa có số lưu: chỉ tính các mục tiêu đã có trước hết tháng đó — trước đây lấy cài đặt HÔM NAY nên
   một mục tiêu tạo sau làm các tháng đã chốt nhảy số theo. Tháng đang chạy chưa chốt: cài đặt hiện tại. */
function gopThang(d){
  const k=ym(d), n=(DB.nsChot||{})[k];
  if(n&&n.gop)return n.gop.tong||0;
  if(k>=ym(new Date()))return goalMonthly(1);
  const mk='gopc'+k; if(mk in _memo)return _memo[mk];
  const het=new Date(d.getFullYear(),d.getMonth()+1,1).getTime(), goc=DB.goals, m0=_memo;
  DB.goals=(goc||[]).filter(g=>{const t=+String(g.id).replace(/\D/g,'').slice(0,13); return !(t>1e12)||t<het;});
  _memo={}; let r=0; try{r=goalMonthly();}finally{DB.goals=goc; _memo=m0;}
  return _memo[mk]=r;
}
/* ---- Góp mục tiêu bằng giao dịch (Vy duyệt 07/12/2026) ----
   Vy đánh dấu khoản chi "Góp cho mục tiêu" (t.mt = id mục tiêu). Khoản đó ra khỏi hạn mức nhóm, vẫn ở Thực chi.
   gopTx: đã góp cho một mục tiêu trong tháng. gopConGiu: phần góp tháng này còn phải giữ trong tiền thật
   = Σ từng mục tiêu max(0, kế hoạch − đã góp) — góp dư mục tiêu này không bù cho mục tiêu khác.
   Ví dụ (số giả): Học tiếng kế hoạch 3.000.000, góp 3.500.000 → còn giữ 0; Quỹ dự phòng 300.000 → còn giữ 300.000. */
/* Chuyển vào nguồn để dành: + ; rút ra: − ; chuyển giữa hai nguồn cùng loại: 0 (Vy duyệt 13/12/2026). */
function deDong(t){ if(t.t!=='mv')return 0; const vao=laDe(t.s2||'tm'), ra=laDe(t.s||'bidv'); return vao&&!ra?t.a:ra&&!vao?-t.a:0; }
/* mục tiêu của một khoản chuyển qua MB: Vy tick chọn (t.mt); không tick → Tiết kiệm & Đầu tư ('') */
const mvGoal=t=>t.mt||'';
/* MB đang giữ bao nhiêu cho từng mục tiêu, cộng dồn tới hết tháng d (chuyển vào − rút ra) */
function mbGiu(d){const k=ym(d), gs=goalList(); return gs.filter(g=>!g.auto).concat(gs.filter(g=>g.auto))
  .map(g=>({n:g.name,a:DB.txns.reduce((x,t)=>x+(t.t==='mv'&&t.mt===g.id&&t.d.slice(0,7)<=k?deDong(t):0),0)})).filter(x=>x.a);}
/* hạng mục của mục tiêu: Vy chọn (g.c); chưa chọn thì lấy nhóm của khoản chi gần nhất Vy đã đánh dấu góp */
function mtMuc(g){ if(g.c!==undefined)return g.c;
  const t=DB.txns.filter(x=>x.t==='chi'&&x.mt===g.id).sort((p,q)=>p.d<q.d?1:-1)[0]; return t?groupOf(t.c).id:''; }
/* khoản t tick góp được cho mục tiêu nào (Vy duyệt 14/12/2026): qua MB → mọi mục tiêu, cả Quỹ dự phòng;
   khoản chi → mục tiêu cùng hạng mục; còn lại không hỏi. */
function mtDs(t){
  const gs=goalList(), rieng=gs.filter(g=>!g.auto);
  if(t.t==='mv')return !t.doi&&deDong(t)?rieng.concat(gs.filter(g=>g.auto)):[];
  if(t.t!=='chi'||!t.c||laUng(t)||['muon','trano'].includes(groupOf(t.c).id))return [];
  return gs.filter(g=>groupOf(mtMa(g)).id===groupOf(t.c).id);   /* nhóm tự theo hạng mục của mục tiêu (Vy duyệt phác thảo 55) */
}
/* ô tick + ô chọn mục tiêu trên CÙNG một dòng: chưa tick chỉ thấy ô tick */
function mtTick(key,t,v){
  const ds=mtDs(t); if(!ds.length)return ''; if(!ds.some(g=>g.id===v))v='';
  const ra=t.t==='mv'&&deDong(t)<0;
  return '<div class="mtk'+(v?' mo':'')+'" id="mtk-'+key+'"><button type="button" class="mtk-bt" role="checkbox" aria-checked="'+(v?'true':'false')+'" onclick="mtBat(\''+key+'\',null)"><i>✓</i><span>'
    +(ra?'Rút<em>từ mục tiêu</em>':'Góp<em>cho mục tiêu</em>')+'</span></button><select aria-label="Chọn mục tiêu" onchange="mtBat(\''+key+'\',this.value)">'
    +ds.map(g=>'<option value="'+g.id+'"'+(g.id===v?' selected':'')+'>'+esc(g.name)+'</option>').join('')+'</select></div>'
    +(key==='tay'?'':'<div class="xow" data-xo="mtk'+key+'" data-open="'+(v?1:0)+'"><div><div class="mtk-kq" id="mtkq-'+key+'">'+mtKq(+key)+'</div></div></div>');
}
/* "T12: 2.000.000 → 3.000.000 / 3.000.000" — tính nối theo các dòng đang chờ lưu đứng trước */
function mtKq(i){
  const t=pending&&pending[i]; if(!t||!t.mt)return '';
  const x=u=>u.t==='mv'?deDong(u):u.a, d=thangK(t.d.slice(0,7));
  const tr=new Date(d.getFullYear(),d.getMonth()-1,1);
  if(tkHen(tr)){   /* tính thử đúng như sau khi lưu: phần trả hẹn lúc chốt sổ không tính là góp tháng này */
    const goc=DB.txns, m0=_memo, thu=n=>{DB.txns=goc.concat(pending.slice(0,n).filter((u,j)=>(j===i||u.keep)&&(!u.mt||mtDs(u).length)).map((u,j)=>Object.assign({},u,{id:'thu'+j}))); _memo={}; return [gopTx(t.mt,d),traHenCT(d).mt[t.mt]||0];};
    let a,b; try{a=thu(i); b=thu(i+1);}finally{DB.txns=goc; _memo=m0;}
    const kh=((gopKeHoach(d)||{})[t.mt])||0, tra=b[1]-a[1];
    return (tra?'Trả phần hẹn lúc chốt '+MONTH(tr.getMonth()).toLowerCase()+': <b>'+money(tra)+'</b><br>':'')+'T'+(+t.d.slice(5,7))+': '+soAm(a[0])+' → <b>'+soAm(b[0])+'</b>'+(kh?' / '+money(kh):'');
  }
  let co=gopTx(t.mt,d); for(let j=0;j<i;j++){const u=pending[j]; if(u.keep&&u.mt===t.mt&&u.d.slice(0,7)===t.d.slice(0,7)&&mtDs(u).length)co+=x(u);}
  const kh=((gopKeHoach(d)||{})[t.mt])||0;
  return 'T'+(+t.d.slice(5,7))+': '+soAm(co)+' → <b>'+soAm(co+x(t))+'</b>'+(kh?' / '+money(kh):'');
}
/* bật / tắt / đổi mục tiêu — KHÔNG render(), chỉ đổi đúng dòng đó */
function mtBat(key,v){
  key=String(key); const tay=key==='tay', t=tay?mNhap:pending&&pending[+key]; if(!t)return;
  const ds=mtDs(tay?mtTayTx():t); if(!ds.length)return;
  const cu=ds.some(g=>g.id===t.mt)?t.mt:''; if(v===null)v=cu?'':ds[0].id;
  if(v)t.mt=v; else delete t.mt;
  const o=document.getElementById('mtk-'+key);
  if(o){o.classList.toggle('mo',!!v); const b=o.querySelector('.mtk-bt'), s=o.querySelector('select');
    if(b)b.setAttribute('aria-checked',v?'true':'false'); if(s&&v)s.value=v;}
  if(tay)return;
  pending.forEach((u,j)=>{const k=document.getElementById('mtkq-'+j); if(k&&u.mt)k.innerHTML=mtKq(j);});
  giuNhap(); if(!cu!==!v)toggle('mtk'+key);
}
/* Ghi tay: khoản đang gõ, để biết có hỏi mục tiêu không; đổi nguồn thì ô tick trượt ra / thu lại */
const mtTayTx=()=>({t:_mt,s:mNhap.s||(_mt==='chi'?'tm':'bidv'),s2:mNhap.s2||'tm',c:manualCode,a:1});
function mtTay(){
  const o=document.getElementById('mtk-hop'), x=document.querySelector('[data-xo="mttay"]'); if(!o||!x)return;
  const co=x.getAttribute('data-open')==='1', h=mtTick('tay',mtTayTx(),mNhap.mt);
  if(h){o.innerHTML=h; if(!co)toggle('mttay');}
  else{delete mNhap.mt; if(co)toggle('mttay',()=>{if(!mtTick('tay',mtTayTx(),''))o.innerHTML='';});}
}
/* đã góp cho một mục tiêu trong tháng = khoản chi đánh dấu (đã trả) + chuyển vào nguồn để dành − rút ra */
/* Mục tiêu "Chuyển tiền quỹ" (Vy 20/12/2026): tiền PHẢI trả cho quỹ phòng, nhận theo tên. Chuyển sang ZaloPay tự tính là đã góp;
   tiền thật giữ theo quyCon() nên mục tiêu này không giữ thêm lần nữa. */
/* Mục tiêu "Góp quỹ phòng" (Vy 20/12/2026) là phần Vy TỰ góp, tiền của Vy: giữ chỗ trong Cần để dành như mọi mục tiêu, tách khỏi tiền quỹ giữ hộ.
   Ví dụ (số giả): giữ hộ 1.000.000 + Vy góp 300.000 → Chuyển quỹ phòng 1.000.000, Cần để dành thêm 300.000, ngày chuyển đưa đủ 1.300.000. */
const laMtGopQuy=g=>!!g&&!g.auto&&/gop( tien)?( vao)? quy (phong(?! than)|pcn)/.test(noAccent(g.name||''))&&(DB.debts||[]).some(laQuy);
const laMtQuy=g=>!!g&&!g.auto&&!laMtGopQuy(g)&&/pcn|quy phong(?! than)|(chuyen|tra)( lai)? tien quy( |$)/.test(noAccent(g.name||''))&&(DB.debts||[]).some(laQuy);
const quyCon=()=>Math.max(0,quyChua());
/* một giao dịch góp cho mục tiêu g bao nhiêu (rút ra: số âm, không liên quan: 0) */
const gopCuaTx=(t,g)=>t.t==='chi'?(t.mt===g.id?t.a:0):t.t==='mv'?(mvGoal(t)===g.id?deDong(t):0)||(laMtQuy(g)?dNguon(t,'zp'):0):0;
function gopTx(id,d){const g=goalList().find(x=>x.id===id)||{id}; return monthTx(d).reduce((x,t)=>x+gopCuaTx(t,g),0)-(traHenCT(d).mt[id]||0);}
/* ---- Chuyển sang MB hoặc trả thẳng cho mục tiêu: trả cho lời hẹn lúc chốt sổ tháng trước (Vy duyệt 20/12/2026) ----
   Khoản chuyển có tick mục tiêu trả phần của chính mục tiêu đó trong lời hẹn (henChia), khoản không tick trả phần nào cũng được; theo thứ tự
   ngày, không quá số hẹn. Phần đã trả hẹn thuộc tháng được chốt nên KHÔNG tính là góp của tháng này; phần dư mới là góp mới.
   Rút ra từ MB thì bớt vào khoản chuyển gần nhất cùng loại. Trả về {tk: khoản không tick trả, mt:{mục tiêu: số trả}, tx:{mã giao dịch: số trả}}.
   Ví dụ (số giả): hẹn 900.000 = góp 800.000 + Tiết kiệm 100.000; tháng sau chuyển 1.000.000 có tick → trả hẹn 800.000, góp mới 200.000.
   Khoản CHI có tick mục tiêu (trả thẳng học phí) cũng trả hẹn như vậy, vì tiền đã tới đúng mục tiêu (Vy duyệt 20/12/2026). */
function traHenCT(d){
  const mk='thct'+ym(d); if(mk in _memo)return _memo[mk];
  const r={tk:0,mt:{},tx:{}}, tr=new Date(d.getFullYear(),d.getMonth()-1,1); let con=tkHen(tr);
  if(!con)return _memo[mk]=r;
  const phan=henChia(ym(tr)).mt, no={}, ds=[];
  monthTx(d).filter(t=>t.t==='mv'?deDong(t)&&!laMhMv(t):t.t==='chi'&&(t.mt||groupOf(t.c).id==='tk'))
    .map(t=>({id:t.id,g:mvGoal(t),a:t.t==='mv'?deDong(t):t.a,k:t.d+' '+(t.tm||'')})).sort((x,y)=>x.k<y.k?-1:x.k>y.k?1:0)
    .forEach(x=>{
      if(x.a<0){let rut=-x.a; for(let i=ds.length-1;i>=0&&rut>0;i--)if(ds[i].g===x.g){const b=Math.min(rut,ds[i].a); ds[i].a-=b; rut-=b;} no[x.g]=(no[x.g]||0)+rut; return;}
      const b=Math.min(no[x.g]||0,x.a); no[x.g]=(no[x.g]||0)-b; ds.push(Object.assign(x,{a:x.a-b}));});
  ds.forEach(x=>{
    const p=Math.min(x.a,con,x.g?(phan[x.g]||0)-(r.mt[x.g]||0):con); if(p<=0)return;
    con-=p; r.tx[x.id]=p; if(x.g)r.mt[x.g]=(r.mt[x.g]||0)+p; else r.tk+=p;});
  return _memo[mk]=r;
}
/* Tiết kiệm & Đầu tư chuyển sang MB trong tháng, đã trừ phần rút ra (không gắn mục tiêu). Tiền mua hộ giữ ở MB
   không phải Tiết kiệm (Vy duyệt 29/12/2026). Ví dụ (số giả): kế hoạch 200.000, chuyển MB 490.000 mua hộ → vẫn còn phải chuyển 200.000. */
function tkMv(d){return monthTx(d).reduce((x,t)=>x+(t.t==='mv'&&!mvGoal(t)&&!laMhMv(t)?deDong(t):0),0);}
function gopKeHoach(d){const n=(DB.nsChot||{})[ym(d)]; return n&&n.gop&&n.gop.mt?n.gop.mt:null;}
function gopConGiu(d){
  const mt=gopKeHoach(d);
  const quy=(DB.goals||[]).filter(laMtQuy).map(g=>g.id);
  if(!mt){
    if(!quy.length)return Math.max(0,gopThang(d)-goalList().reduce((x,g)=>x+gopTx(g.id,d),0));
    const goc=DB.goals, m0=_memo; DB.goals=goc.filter(g=>!quy.includes(g.id)); _memo={};
    try{return gopConGiu(d);}finally{DB.goals=goc; _memo=m0;}
  }
  /* mục tiêu Vy đã xóa thì thôi giữ tiền cho nó, dù bản chốt còn ghi (20/12/2026) */
  const con=goalList().map(g=>g.id);
  return Object.keys(mt).filter(id=>con.includes(id)&&!quy.includes(id)).reduce((s2,id)=>s2+Math.max(0,(mt[id]||0)-gopTx(id,d)),0)-(quyDu(d)-quyDuDc(d));
}
function offsetNet(gid,d){
  const k=ym(d);
  return (DB.offsets||[]).reduce((s2,o)=>s2+(o.m===k?(o.to===gid?o.a:(o.from===gid?-o.a:0)):0),0);
}
/* ngày ghi chép đầu tiên trong sổ */
let _first=null;
function firstTxDate(){
  if(_first!==null)return _first;
  let k=''; DB.txns.forEach(t=>{if(t.d&&(!k||t.d<k))k=t.d;});
  _first=k; return k;
}
/* đã từng đặt hạn mức cho nhóm này tính tới tháng đó chưa */
function budSetBy(gid,m){
  const k=ym(m), bm=DB.bm||{};
  return Object.keys(bm).some(x=>x<=k&&bm[x][gid]!==undefined);
}
/* tháng có đủ dữ liệu để mang số dư sang tháng sau: ghi chép trọn tháng
   (tháng đầu dùng app mà bắt đầu từ giữa tháng thì không tính) và đã đặt hạn mức */
/* Mốc là NGÀY BẮT ĐẦU THEO DÕI (Vy duyệt 11/10/2026). Trước đây phải "đã gõ hạn mức theo tháng"
   (budSetBy) — nhóm dùng hạn mức chung từ bản app cũ thì không bao giờ dồn được phần dư, dù bật
   cộng dồn (sổ thật: Sức khỏe tháng 9 dư 23.711 mà tháng 10 hạn mức tồn = 0). */
function trackedMonth(gid,m){
  if(!monthTx(m).length)return false;
  const f=ngayBatDau(); if(!f)return false;
  const k=ym(m), fk=f.slice(0,7);
  if(k<fk)return false;
  if(k===fk&&+f.slice(8,10)>3)return false;
  return true;
}
function carryIn(gid,d){
  if(!canRoll(gid))return 0;
  const mk='ci'+gid+'|'+ym(d); if(mk in _memo)return _memo[mk];
  let tot=0;
  for(let i=1;i<=6;i++){
    const m=new Date(d.getFullYear(),d.getMonth()-i,1);
    if(!trackedMonth(gid,m))continue;            // tháng chưa theo dõi đủ thì bỏ qua
    /* chỉ phần DƯ dồn thành hạn mức tồn; phần vượt đã đi đường riêng (noVuot → trừ tháng sau),
       để nguyên ở đây thì nhóm bật cộng dồn bị trừ hai lần */
    tot+=Math.max(0,avail(gid,m)-spentOf(gid,m))-drawn(gid,m);
  }
  const tran=budgetOf(gid,d)*6;
  return _memo[mk]=tot>tran?tran:tot;
}
/* tổng hạn mức dùng được trong tháng */
/* phần tích lũy đã chủ động rút trong tháng */
function drawn(gid,d){
  const k=ym(d);
  return (DB.draws||[]).reduce((s2,x)=>s2+(x.m===k&&x.g===gid?x.a:0),0);
}
/* dự trữ tích lũy còn lại chưa rút */
function carryLeft(gid,d){ return Math.max(0,carryIn(gid,d)-drawn(gid,d)); }
/* hạn mức dùng được: KHÔNG tự cộng tích lũy, chỉ cộng phần đã rút */
function avail(gid,d){ return budgetOf(gid,d)+offsetNet(gid,d)+drawn(gid,d)-truVuot(gid,d)+dcDung(gid,d); }
/* ---- Vượt hạn mức chưa bù thì trừ vào hạn mức tháng sau (Vy duyệt 11/10/2026) ----
   Mọi nhóm linh hoạt (không kể Tiết kiệm, Trả nợ, Cho mượn). Vượt = đã chi − hạn mức dùng được của
   tháng trước, sau khi đã tính các khoản bù. Chỉ trừ vào PHẦN LINH HOẠT của tháng này (hạn mức +
   bù + hạn mức tồn đã rút), không đụng phần cố định; trừ không hết thì phần còn lại dồn sang tháng
   kế. Nhóm không có hạn mức lẫn khoản cố định thì không "vượt" được. Bắt đầu từ tháng bắt đầu theo
   dõi. Trước đây app ghi "khoản vượt tự trừ vào hạn mức tháng sau" nhưng không hề trừ.
   Sổ thật 09→10: Ăn uống 322.500 · Chợ 218.250 · Quần áo 125.320 · Hóa đơn 41.444 = 707.514. */
function noVuot(gid,d){
  if(gid==='tk'||!FLEX().some(g=>g.id===gid))return 0;
  const mk='nv'+gid+'|'+ym(d); if(mk in _memo)return _memo[mk];
  const dau=ngayBatDau(), tr=new Date(d.getFullYear(),d.getMonth()-1,1);
  if(!dau||ym(tr)<dau.slice(0,7))return _memo[mk]=0;
  const coHM=bud(gid,tr)||fixedInGroup(gid,tr);
  const vuot=coHM?Math.max(0,spentOf(gid,tr)-avail(gid,tr)):0;
  return _memo[mk]=vuot+noVuot(gid,tr)-truVuot(gid,tr);
}
function truVuot(gid,d){
  const n=noVuot(gid,d); if(!n)return 0;
  const cap=Math.max(0,bud(gid,d)+offsetNet(gid,d)+drawn(gid,d));
  /* Vy chọn khấu trừ N kỳ khi lập ngân sách (phác thảo 17c, 06/12/2026): từ tháng đó mỗi tháng trừ đúng một kỳ.
     Không có lịch thì như cũ: trừ hết hạn mức, phần còn lại dồn sang tháng sau. */
  const p=(DB.traDan||{})[gid];
  if(p&&p.ky&&ym(d)>=p.tu)return Math.min(n,p.ky,cap);
  return Math.min(n,cap);
}
/* bỏ phần bù và phần rút của nhóm này trong tháng đang xem */
/* Bản tổng kết tháng đã đóng, vẽ ở Tổng quan thay cho khối nhịp chi. */
/* sau=1: phần nằm SAU Cơ cấu chi tiêu (Vy 27/11/2026) */
/* tháng đã chốt mà số hiện tại khác lần 1 (đã sửa sau khi chốt): cho Vy xác nhận số hiện tại khớp thực tế
   (Vy duyệt phác thảo đợt 11b). Chỉ hiện khi số trong sổ đúng bằng lần chốt đang dùng — không lệch treo. */
function khoiDoiChieuLai(k){
  const l=chotLan(k); if(!l.length||l[l.length-1].dc!==false)return '';
  const cuoi=l[l.length-1], g=l[0], nay=chotBa(balSrcAt(chotThang(k)));
  if(!chotBang(nay,cuoi.so))return '';
  const khac=SRC.filter(s=>(s.id in g.so)&&Math.round(g.so[s.id]||0)!==Math.round(nay[s.id]||0))
    .map(s=>chotTenNguon(s.id)+' '+money(g.so[s.id]||0)+' → '+money(nay[s.id]||0)).join(' · ');
  return `<div class="dcl"><div class="dcl-t">Lần 1 lúc chốt khác số hiện tại: ${esc(khac)}. Nếu số hiện tại đúng với ngân hàng, ví và tiền mặt Vy đếm được thì xác nhận để tháng này thành "đã đối chiếu".</div>
    <button class="btn" onclick="chotDoiChieu('${k}')">Đúng, số hiện tại khớp thực tế — đối chiếu lại</button></div>`;
}
function vTongKet(sau){
  const s=tongKet(cursor);
  if(!s.thu&&!s.chi)return '';
  const {gs,tongCan}=mucTieuThang(s.gop,cursor);
  const no=noThang(cursor);
  const bao=(ten,duoc,ke)=>{
    if(!ke)return '';
    const du=duoc>=ke, k=duoc-ke;
    return `<div class="sp"></div><div class="${du?'ok':'warn'}">${du?'✓ ':''}${ten} đạt <b>${money(duoc)} / ${money(ke)}</b> — ${
      du?(k>0?'dôi <b>'+money(k)+'</b>':'đủ'):'thiếu <b>'+money(-k)+'</b>'}.</div>`;
  };
  const R=(t,g,v,mau)=>`<div class="src" style="padding:11px 14px"><div style="min-width:0">
    <div class="src-n" style="font-size:13.5px">${t}</div>${g}</div>
    <div class="src-a" style="font-size:14px${mau?';color:'+mau:''}">${v}</div></div>`;
  const CON=(t,v)=>`<div style="padding:9px 14px 9px 24px;border-bottom:1px solid var(--line-2);
    border-left:2px solid var(--tintbd);display:flex;justify-content:space-between;gap:10px;align-items:baseline">
    <span style="font-size:13px">${t}</span>
    <span style="font-size:13px;font-weight:600;white-space:nowrap">${v}</span></div>`;

  let h=`<h2 class="hl"><i style="background:${gcA('#47897A')}"></i><b>Tổng kết ${MONTH(cursor.getMonth()).toLowerCase()}</b>${(l=>!l.length?'<span class="tk-tag chua">Chưa chốt sổ</span>':l[l.length-1].dc===false?'<span class="tk-tag lech">Đã chốt · chưa đối chiếu lại</span>':'<span class="tk-tag">✓ Đã chốt sổ</span>')(chotLan(ym(cursor)))}</h2>`
    +khoiDoiChieuLai(ym(cursor))
    +khoiTongKet();
  if(!sau)return h;
  h=khoiMtThang(cursor);
  if(!s.vaoTK&&!s.gop)h+=khoiTKGon(s);
  else{
  h+=bao('Góp mục tiêu tài chính',s.gop,s.gopKH);
  h+=bao('Tiết kiệm và đầu tư',s.tkCon,s.budTK);

  /* --- Tiết kiệm & Đầu tư: phần còn dư cuối cùng Vy chuyển đi, trích góp mục tiêu TRƯỚC,
     còn lại mới tới tiết kiệm riêng (vàng, gửi tiết kiệm). Tiền này đã rời BIDV / Ví / Tiền mặt
     nên KHÔNG nằm trong Số dư cuối tháng ở trên, và không cộng hai số với nhau. --- */
  h+=`<h2 class="hl"><i style="background:${gcA('#5476C4')}"></i><b>Tiết kiệm &amp; Đầu tư</b><em>${money(s.vaoTK)} / ${money(s.mucTieu)}</em></h2>
    <div class="panel">
    ${R('Đã chuyển trong '+MONTH(cursor.getMonth()).toLowerCase(),'<div class="src-m">'+(s.vaoTK?'phần còn dư cuối cùng':'chưa chuyển khoản nào')+'</div>',
      money(s.vaoTK),s.vaoTK<s.mucTieu?'var(--brick)':'var(--pos)')}
    ${CON('1 · Góp mục tiêu tài chính<span style="font-size:11px;color:var(--ink-3)"> · trích trước · còn phải góp '+money(s.gopKH)+'</span>',money(s.gop))}`;
  gs.forEach(x=>{
    h+=`<div style="padding:11px 14px 11px 24px;border-bottom:1px solid var(--line-2);border-left:2px solid var(--tintbd)">
      <div class="cat-meta"><span style="color:var(--ink);font-size:13px;font-weight:500">${esc(x.g.name)}</span>
        <span style="font-size:10.5px;padding:2px 8px;border-radius:20px;font-weight:600;white-space:nowrap;
          background:var(--${x.du?'okbg':'warnbg'});color:var(--${x.du?'pos':'warntx'})">${
          x.du?'góp đủ tháng':'thiếu '+money(x.can-x.duoc)}</span></div>
      <div class="track" style="height:6px;margin-top:7px"><i style="width:${x.pc}%;background:var(--jade)"></i></div>
      <div class="cat-meta" style="margin-top:6px"><span>${money(x.co)} / ${money(x.g.target)}</span>
        <span>${Math.round(x.pc)}%</span></div>
      <div class="cat-meta" style="margin-top:4px">
        <span>tháng này góp <b style="color:var(--ink)">${money(x.duoc)}</b> · cần ${money(x.can)}/tháng</span>
        <span style="${x.tre?'color:var(--amber);font-weight:500':''}">${x.den?'góp đến '+x.den.slice(5)+'/'+x.den.slice(0,4):x.thieu?'chưa ước được':'đã góp đủ'}</span></div>
      ${x.g.due?`<div class="cat-meta" style="margin-top:3px"><span>Vy mong đạt ${x.g.due.slice(5)}/${x.g.due.slice(0,4)}</span></div>`:''}
      <div style="margin-top:8px"><button class="chk-btn" onclick="suaMucGop('${x.g.id}')">Sửa mức góp</button>
        ${x.tre&&x.den&&!x.g.auto?`<button class="chk-btn" style="margin-left:16px" onclick="gianHan('${x.g.id}','${x.den}')">Giãn hạn đến ${x.den.slice(5)}/${x.den.slice(0,4)}</button>`:''}</div>
    </div>`;});
  h+=CON('2 · Tiết kiệm riêng<span style="font-size:11px;color:var(--ink-3)"> · vàng, gửi tiết kiệm… — phần còn lại · hạn mức '+money(s.budTK)+'</span>',money(s.tkCon));
  s.subRows.forEach(r=>h+=CON('<span style="padding-left:12px">'+esc(r.n)+'</span><span style="font-size:11px;color:var(--ink-3)"> · tổng đã góp '+money(r.tong)+'</span>',money(r.phan)));
  h+=`</div>`;
  if(!gopKeHoach(cursor)&&tongCan>s.gopKH&&s.gopKH)h+=`<div class="sp"></div><div class="warn">${gs.length} mục tiêu cần tổng <b>${money(tongCan)}</b> mỗi tháng mới kịp hạn, đang góp ${money(s.gopKH)} — thiếu <b>${money(tongCan-s.gopKH)}</b>. Cần giãn hạn, hạ mục tiêu, hoặc tăng mức góp.</div>`;

  }

  /* --- nợ (Vy 27/11/2026): hai ô bấm để xổ riêng, số tính tới hết tháng đang xem --- */
  h+=khoiNoTK(no);

  return h+khoiNhomVuot(cursor);
}
/* ---- Nhóm vượt hạn mức ở Tổng kết tháng (Vy duyệt phác thảo 44, 20/12/2026) ----
   Mọi nhóm còn phải trừ sang tháng sau, kể cả nhóm hạn mức dùng được bằng 0 và nhóm không vượt mới mà còn dồn từ trước.
   Phải trừ = vượt tháng này + còn dồn từ trước = noVuot(tháng sau). Tách: trừ vào tháng sau (truVuot) và dồn sang các tháng sau nữa.
   Lịch: tháng sau đúng truVuot, các tháng sau nữa theo DB.traDan; chưa chọn số kỳ thì lấy mức của tháng sau, ghi "ước tính". */
function nvDs(d){
  const s1=new Date(d.getFullYear(),d.getMonth()+1,1), k1=ym(s1);
  return nsNhom().map(g=>{
    const phai=noVuot(g.id,s1), don=noVuot(g.id,d)-truVuot(g.id,d), tru=truVuot(g.id,s1), p=(DB.traDan||{})[g.id], ky=p&&p.ky&&k1>=p.tu?p.ky:tru;
    return {g,phai,don,vuot:phai-don,chi:spentOf(g.id,d),hm:avail(g.id,d),tru,uoc:!(p&&p.ky&&k1>=p.tu),lich:!phai?[]:tru?[tru].concat(lichKy(phai-tru,ky)):[]};
  }).filter(x=>x.phai>0).sort((a,b)=>b.phai-a.phai);
}
function khoiNhomVuot(d){
  const ds=nvDs(d); if(!ds.length)return '';
  const T=d.getMonth()+1, th=i=>'Tháng '+((d.getMonth()+1+i)%12+1), tong=f=>ds.reduce((s,x)=>s+f(x),0);
  let h='<h2 class="hl"><i style="background:'+gcA('#C0766B')+'"></i><b>Nhóm vượt hạn mức</b><em>'+ds.length+' nhóm</em></h2><div class="panel"><div class="tk-bang">';
  ds.forEach(x=>{const k='nv'+x.g.id;
    h+=ctX(k,'',esc(x.g.sn||x.g.n),x.phai,x.vuot?'':'còn dồn từ trước',
      (x.vuot?ct2(k+'v','Vượt tháng '+T,x.vuot,dongTen('Đã chi',x.chi)+dongTen('Hạn mức dùng được',x.hm)):'')
      +(x.don?ctS('Còn dồn từ trước',x.don).replace('ct-r sub','ct-r sub nv-tr'):'')
      +(x.lich.length?ct2(k+'l','Lịch trừ',x.phai,x.lich.map((a,i)=>dongTen(th(i),a)).join(''),(x.uoc?'ước tính · ':'')+x.lich.length+' tháng'):''));});
  const gom=[]; ds.forEach(x=>x.lich.forEach((a,i)=>{gom[i]=(gom[i]||0)+a;}));
  const don=tong(x=>x.phai-x.tru), treo=don-gom.slice(1).reduce((s,v)=>s+v,0);   /* tháng sau nhóm chưa có hạn mức thì chưa xếp được lịch */
  h+='<div class="ct-r tot"><span class="ct-n"><span class="ct-t">Tổng phải trừ</span></span><b class="am">'+money(tong(x=>x.phai))+'</b></div>'
    +ctR('','Trừ vào tháng '+(T%12+1),tong(x=>x.tru))
    +(don?ctX('nvdon','','Dồn sang các tháng sau',don,'',gom.slice(1).map((a,i)=>dongTen(th(i+1),a)).join('')+(treo?dongTen('Chưa có hạn mức để trừ',treo):'')):'');
  return h+'</div></div>';
}
/* giãn hạn một mục tiêu tới tháng mà đà góp hiện tại đạt được */
function gianHan(id,den){
  const g=(DB.goals||[]).find(x=>x.id===id); if(!g)return;
  if(!confirm('Giãn hạn "'+g.name+'" tới '+den.slice(5)+'/'+den.slice(0,4)+'?'))return;
  g.due=den; save(); flash('Đã giãn hạn mục tiêu.','ok');
}
/* ---- Tổng kết một tháng đã đóng sổ ----
   Phần giữ lại được của tháng CHÍNH LÀ Số dư cuối tháng (balAt), vẽ ở khoiTongKet() —
   Vy chốt 28/09/2026, bỏ hẳn "để dành = thu − chi" vì nó không cộng về được số dư thật.
   Hàm này chỉ còn lo khối Tiết kiệm & Đầu tư: tiền Vy chuyển vào nhóm đó (phần dư cuối
   cùng) trích góp mục tiêu TRƯỚC, tối đa bằng mức góp kế hoạch; phần còn lại mới chia cho
   tiết kiệm riêng (vàng, gửi tiết kiệm) theo đúng tỷ lệ số đã chuyển vào từng mục. */
function tongKet(d){
  d=d||cursor;
  const mk='tket'+ym(d); if(mk in _memo)return _memo[mk];
  const l=monthTx(d);
  const thu=sum(l.filter(t=>t.t==='thu'&&['luong','thuong','tkhac'].includes(groupOf(t.c).id)));
  const chi=sumChi(l);
  /* Tiết kiệm của tháng = chuyển trong tháng − phần trả cho lời hẹn lúc chốt tháng trước
     + số hẹn chuyển lúc chốt tháng này (Vy 27/11/2026: tiền đi ngày nào ghi ngày đó, nhưng
     phần để dành thuộc về tháng được chốt). Khoản sớm nhất trả cho lời hẹn trước. */
  const tkRows=l.filter(t=>t.t==='chi'&&groupOf(t.c).id==='tk').map(t=>({d:t.d,a:t.a,k:labelOf(t.c)}))
    .concat(l.filter(t=>t.t==='mv'&&!mvGoal(t)&&!laMhMv(t)&&deDong(t)>0).map(t=>({d:t.d,a:t.a,k:'Chuyển sang '+srcOf(t.s2).n})))
    .sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
  const tkRut=-l.reduce((x,t)=>x+(t.t==='mv'&&!mvGoal(t)&&deDong(t)<0?deDong(t):0),0);
  let traHen=traHenCT(d).tk; const hen=tkHen(d);   /* khoản có tick không nằm trong tkRows nên chỉ lấy phần không tick */
  const sub={}; tkRows.forEach(t=>{const bo=Math.min(traHen,t.a); traHen-=bo; if(t.a-bo<=0)return;
    sub[t.k]=(sub[t.k]||0)+t.a-bo;});
  if(tkRut)sub['Rút ra từ tiền để dành']=(sub['Rút ra từ tiền để dành']||0)-tkRut;
  if(hen)sub['Hẹn chuyển lúc chốt sổ']=(sub['Hẹn chuyển lúc chốt sổ']||0)+hen;
  const vaoTK=Object.values(sub).reduce((s,v)=>s+v,0);
  /* kế hoạch góp CÒN PHẢI CHUYỂN: đã trừ khoản Vy đánh dấu góp trong tháng, từng mục tiêu riêng (Vy duyệt 20/12/2026), cùng cách với chiaGop.
     Ví dụ (số giả): kế hoạch 2.500.000, đã góp 1.500.000, Tiết kiệm 100.000 → còn phải chuyển 1.100.000. */
  const gopKH=gopConGiu(d), budTK=bud('tk',d);
  const gop=Math.min(vaoTK,gopKH), tkCon=vaoTK-gop;
  /* chia tiểu mục theo đúng tỷ lệ phần còn lại, dòng cuối nhận phần dư cho khỏi lệch làm tròn */
  const ds=Object.entries(sub), ty=vaoTK?tkCon/vaoTK:0;
  let con=tkCon; const subRows=[];
  ds.forEach(([k,v],i)=>{const phan=i===ds.length-1?con:Math.round(v*ty);con-=phan;subRows.push({n:k,tong:v,phan});});
  return _memo[mk]={thu,chi,vaoTK,sub,subRows,gopKH,budTK,gop,tkCon,
    mucTieu:budTK+gopKH,soGD:l.filter(t=>t.t==='chi').length};
}
/* Mục tiêu chạy song song: mỗi mục tiêu có mức cần mỗi tháng riêng, tiền góp chia theo
   tỷ lệ mức cần nên mục tiêu nào cũng nhích. Mục tiêu không ghi hạn (Quỹ dự phòng) thì
   lấy mốc 12 tháng để có mức cần mà so. */
function mucTieuThang(gop,d){
  /* tháng đã lập kế hoạch góp: đúng kế hoạch và đúng số đã góp của từng mục tiêu, như tab Mục tiêu (Vy duyệt 20/12/2026) */
  const kh=d&&gopKeHoach(d), chia=kh?chiaGop(d).mt:null;
  if(kh){const ds=goalList().filter(g=>kh[g.id]>0).map(g=>{const co=soMT(g).co;
    return mtUoc({g,co,thieu:Math.max(0,(g.target||0)-co),can:kh[g.id],duoc:Math.max(0,gopTx(g.id,d))+(chia[g.id]||0)});});
    return {gs:ds,tongCan:ds.reduce((s,x)=>s+x.can,0)};}
  const rieng=(DB.goalPlan||{}).mode==='each';
  const gs=goalProgress().filter(x=>x.thieu>0)
    /* Vy đặt mức riêng thì lấy đúng mức đó làm mức cần; không thì suy từ hạn mong muốn */
    .map(x=>({g:x.g,co:x.co,thieu:x.thieu,
      can:rieng?gopCua(x.g):(x.canMonth||Math.round(x.thieu/12))}));
  const tongCan=gs.reduce((s,x)=>s+x.can,0);
  gs.forEach(x=>{x.duoc=tongCan?Math.round(gop*x.can/tongCan):0; mtUoc(x);});
  return {gs,tongCan};
}
function mtUoc(x){
  x.du=x.duoc>=x.can;
  x.soThang=x.duoc>0?Math.ceil(x.thieu/x.duoc):null;
  x.den=x.soThang?addMonths(iso(new Date()),x.soThang).slice(0,7):'';
  x.tre=!!(x.g.due&&x.den&&x.den>x.g.due);
  x.pc=x.g.target?Math.min(100,x.co/x.g.target*100):0;
  return x;
}
/* thống kê khoản nợ và khoản đã cho vay của tháng */
function noThang(d){
  d=d||cursor;
  const mk='noth'+ym(d); if(mk in _memo)return _memo[mk];
  const traTrongThang=sum(monthTx(d).filter(t=>t.t==='chi'&&groupOf(t.c).id==='trano'));
  /* Tháng nào tính tháng đó (Vy 11/10/2026): chỉ khoản đã có tính tới hết tháng đang xem, và chỉ
     đếm tiền đã trả / đã thu tới hết tháng đó. Trước đây lấy số HÔM NAY nên khoản cho vay tháng 10
     hiện cả trong Tổng kết tháng 9, và tháng đã chốt cứ đổi số theo tháng sau. */
  const cuoi=iso(new Date(d.getFullYear(),d.getMonth()+1,0));
  const ds=(DB.debts||[]).filter(dt=>!dt.start||dt.start<=cuoi).map(dt=>{
    const total=debtInfo(dt).total, paid=debtTxns(dt.id).filter(t=>t.d<=cuoi).reduce((s2,t)=>s2+t.a,0), left=Math.max(0,total-paid);
    return {dt,total,paid,left,done:left<=0,kyDone:dt.mode==='gop'&&dt.per?Math.min(dt.periods||0,Math.floor(paid/dt.per)):0};});
  const no=ds.filter(x=>x.dt.kind!=='cho'), cho=ds.filter(x=>x.dt.kind==='cho');
  const cvTong=cho.reduce((s,x)=>s+x.total,0), cvThu=cho.reduce((s,x)=>s+x.paid,0);
  return _memo[mk]={traTrongThang,no,cho,cvTong,cvThu,
    tong:{no:no.reduce((s,x)=>s+x.left,0),cho:cho.reduce((s,x)=>s+x.left,0)},cvPc:cvTong?cvThu/cvTong*100:0};
}
/* ---- Hạn mức cần chú ý, cho Tổng quan ----
   Chỉ xét PHẦN LINH HOẠT của mỗi nhóm: bỏ khoản cố định khỏi cả tử lẫn mẫu, vì cố định
   là khoản trả một lần, để trong đó thì nhóm nào có tiền nhà cũng bị báo oan.
   Bỏ luôn Tiết kiệm, Trả nợ, Cho mượn — cùng phạm vi với nhịp tiêu.
   Bốn trạng thái: đã vượt · đã hết · sắp hết (từ 80% hạn mức) · tiêu nhanh (vượt nhịp quá 15 điểm %). */
function hanMucChuY(d){
  d=d||cursor;
  const mk='hmcy'+ym(d); if(mk in _memo)return _memo[mk];
  const NGOAI={tk:1,trano:1,muon:1};
  const nd=daysIn(d), now=new Date(), qua=ym(d)===ym(now)?now.getDate():nd, nhip=qua/nd;
  const truoc=new Date(d.getFullYear(),d.getMonth()-1,1);
  const out=[];
  FLEX().forEach(g=>{
    if(NGOAI[g.id])return;
    const fo=fixedOfGroup(g.id,d);
    const bLh=avail(g.id,d)-fo.plan;                       /* hạn mức phần linh hoạt */
    if(bLh<=0)return;                                      /* nhóm thuần cố định thì không xét */
    const vLh=Math.max(0,spentOf(g.id,d)-Math.min(fo.chi,fo.plan));
    const pc=vLh/bLh, con=bLh-vLh;
    /* So với TỔNG CẢ THÁNG TRƯỚC của chính nhóm này. Đây là tháng đang theo dõi nên
       phần lớn thời gian sẽ còn thấp hơn — chỉ báo khi đã VƯỢT, giảm thì không nhắc. */
    const nayKy=spentOf(g.id,d), truocKy=spentOf(g.id,truoc);
    const pcT=(truocKy>0&&nayKy>truocKy)?(nayKy-truocKy)/truocKy:null;
    const vuot=con<0, het=!vuot&&con===0, sapHet=con>0&&pc>=0.8, nhanh=con>0&&!sapHet&&pc>nhip+0.15;
    if(vuot||het||sapHet||nhanh)out.push({g,vLh,bLh,pc,con,xau:vuot||het,vuot,nayKy,truocKy,pcT,
      tag:vuot?'đã vượt':het?'đã hết':sapHet?'sắp hết':'tiêu nhanh'});
  });
  return _memo[mk]=out.sort((a,b)=>b.pc-a.pc);
}
/* mở tab Ngân sách, bung sẵn nhóm đầu tiên đang vượt để thấy ngay ô bù từ nhóm khác */
function buTuNhom(){
  const x=hanMucChuY(cursor).find(r=>r.xau)||hanMucChuY(cursor)[0];
  bTab='run'; open.bhm=true; if(x)open['hm_'+x.g.id]=true;
  go('budget');
}
function undoAdjust(gid){
  const k=ym(cursor);
  DB.offsets=(DB.offsets||[]).filter(x=>!(x.m===k&&(x.to===gid||x.from===gid)));
  DB.draws=(DB.draws||[]).filter(x=>!(x.m===k&&x.g===gid));
  save(); render();
}
function drawCarry(gid,a){
  DB.draws=(DB.draws||[]).concat([{m:ym(cursor),g:gid,a:Math.round(a)}]);
  save(); render();
}
/* các nhóm đang vượt hạn mức trong tháng đang xem */
function overGroups(d){
  return GROUPS.filter(g=>g.k==='chi').map(g=>{
    const a=avail(g.id,d), v=spentOf(g.id,d);
    return {g,a,v,over:v-a};
  }).filter(x=>x.over>0&&x.a>0);
}
/* các nhóm còn dư, dùng để bù */
function roomGroups(d,exclude){
  return GROUPS.filter(g=>g.k==='chi'&&g.id!==exclude&&g.id!=='tk'&&g.id!=='trano').map(g=>{
    const a=avail(g.id,d), v=spentOf(g.id,d);
    return {g,room:a-v-fixedOfGroup(g.id,d).left};
  }).filter(x=>x.room>0);
}
const gname=id=>{const g=GROUPS.find(x=>x.id===id);return g?(g.sn||g.n):id;};
/* các khoản bù của một nhóm trong tháng: nhận về và cho đi */
function offsetRows(gid,d){
  const k=ym(d||cursor), inn=[], out=[];
  (DB.offsets||[]).forEach(o=>{
    if(o.m!==k)return;
    if(o.to===gid)inn.push({g:o.from,a:o.a});
    else if(o.from===gid)out.push({g:o.to,a:o.a});
  });
  return {inn,out};
}
/* câu ngắn kê nguồn bù, quá hai nguồn thì rút gọn */
function offsetLine(list,verb){
  if(!list.length)return '';
  const tong=list.reduce((s2,x)=>s2+x.a,0);
  const ke=list.slice(0,2).map(x=>esc(gname(x.g))+' '+money(x.a)).join(' · ');
  return verb+' '+money(tong)+' — '+ke+(list.length>2?' · và '+(list.length-2)+' nhóm khác':'');
}
/* gỡ đúng một khoản bù */
function dropOffset(from,to,a){
  const k=ym(cursor), arr=(DB.offsets||[]).slice();
  const i=arr.findIndex(o=>o.m===k&&o.from===from&&o.to===to&&Math.round(o.a)===Math.round(Number(a)));
  if(i<0)return;
  arr.splice(i,1); DB.offsets=arr; save();
  flash('Đã gỡ khoản bù '+money(Number(a))+'.','ok');
}
function addOffset(from,to,a){
  DB.offsets=(DB.offsets||[]).concat([{m:ym(cursor),from,to,a}]);
  save(); render();
}
/* phần tiết kiệm thật ra đang bị các nhóm cuốn chiếu giữ chỗ */
function earmarked(d){
  return GROUPS.filter(g=>g.k==='chi'&&canRoll(g.id))
    .reduce((s2,g)=>s2+Math.max(0,carryIn(g.id,d)),0);
}
function rollTable(gid,d){
  const rows=[];
  for(let i=5;i>=1;i--){
    const m=new Date(d.getFullYear(),d.getMonth()-i,1);
    if(!monthTx(m).length)continue;
    const b=budgetOf(gid,m)+offsetNet(gid,m), v=spentOf(gid,m);
    rows.push({m,b,v,du:b-v,used:trackedMonth(gid,m)});
  }
  return rows;
}
/* hạn mức lưu riêng từng tháng; tháng chưa đặt thì thừa kế tháng gần nhất trước đó */
function budGoc(gid,d){
  d=d||cursor; const k=ym(d);
  if(DB.bm&&DB.bm[k]&&DB.bm[k][gid]!==undefined)return DB.bm[k][gid];
  const keys=Object.keys(DB.bm||{}).filter(x=>x<k).sort();
  for(let i=keys.length-1;i>=0;i--){const v=DB.bm[keys[i]][gid];if(v!==undefined)return v;}
  return DB.budgets[gid]||0;
}
/* hạn mức đang dùng: riêng Tiết kiệm & Đầu tư cộng thêm phần phát sinh sau khi chốt ngân sách (nsPS) */
function bud(gid,d){const v=budGoc(gid,d); return gid==='tk'?v+nsPS(d||cursor).tong-psCho(d||cursor)-psGiu(d||cursor):v;}
/* tổng phát sinh (gồm phần dư khoản chi biết trước) và phần ĐANG CHỜ PHÂN BỔ: tháng đang chạy mà dương thì giữ riêng — chưa vào Tiết kiệm,
   cũng chưa được chi (Vy duyệt 20/12/2026). Hết tháng mà chưa phân bổ thì tự tính vào Tiết kiệm của tháng đó. */
const psTong=d=>dcVaoTK(ym(d)).reduce((s,x)=>s+x.a,0)+nsPS(d).tong;
/* phát sinh dương: phần phải bù quỹ phòng chưa xác nhận thì giữ lại (psGiu), phần còn lại mới chờ phân bổ */
const psGiu=d=>ym(d)===ym(new Date())?Math.min(quyBuCan(d),Math.max(0,psTong(d))):0;
const psCho=d=>ym(d)===ym(new Date())?Math.max(0,psTong(d))-psGiu(d):0;
/* ---- Phát sinh sau khi chốt ngân sách (Vy duyệt 20/12/2026) ----
   Khung đã chốt giữ nguyên số lúc chốt; giao dịch ghi vào sổ SAU giờ chốt thì nằm ở Phát sinh, theo thứ tự thời gian (phác thảo 42):
   · lương kỳ lúc chốt còn ước: số thật về − số ước (hết tháng mà chưa về thì trừ cả số ước) · thưởng, thu khác về thêm
   · thu nợ: tiền về trước lấp phần đã hẹn thu lúc chốt (đã nằm sẵn trong Tiết kiệm), phần sau mới là phát sinh; cho mượn thêm thì trừ.
     Chưa tới ngày hẹn thì chưa tính là hụt; qua ngày mà chưa về thì trừ.
   · khoản vay nhận và trả trong cùng tháng: ghi cả hai chiều; nợ đến hạn khác ghi sau giờ chốt: trừ.
   Phần dư khoản chi biết trước ghi ở dc (dcDat), không tính lại ở đây. hen = các đợt hẹn còn chờ thu.
   Ví dụ (số giả): hẹn thu 300.000; 18/12 về 300.000, 19/12 về 150.000 → phát sinh chỉ có +150.000. */
function thuGoc(d){
  const k=ym(d), mk='tgoc'+k; if(mk in _memo)return _memo[mk];
  const c=(DB.nsChot||{})[k]; let r=null;
  if(c&&c.gop&&c.tk!==undefined&&(c.thu||c.luc>1e12)){
    /* tháng chốt trước bản này chưa lưu số thu: dựng lại từ các giao dịch đã nhập trước giờ chốt (mã giao dịch là giờ nhập) */
    const cu=DB.txns, truoc=cu.filter(t=>parseFloat(t.id)<c.luc), m0=_memo, l0=_dl, f0=_first;
    DB.txns=truoc; memoClear(); try{r=thuNS(d);}finally{DB.txns=cu; _memo=m0; _dl=l0; _first=f0;}
    if(c.thu){const ky=c.thu.ky, luong=ky.reduce((s,x)=>s+x.a,0); r=Object.assign(r,{ky,ngoai:c.thu.ngoai,tno:c.thu.tno,luong,inc:luong+c.thu.ngoai});}
  }
  return _memo[mk]=r;
}
/* Mục tiêu đổi sau khi chốt (Vy 20/12/2026): khung giữ nguyên mức góp lúc chốt (gop.mt0), gop.mt là mức đang dùng; chênh lệch vào Phát sinh.
   Xóa: + phần chưa góp · thêm: − mức góp tháng này · sửa: − phần tăng / + phần giảm. Tên và ngày đổi giữ trong gop.doi.
   Ví dụ (số giả): xóa mục tiêu 1.000.000 đã góp 300.000 → +700.000; thêm mục tiêu 200.000 → −200.000. */
function nsDoiMuc(id,a,ten,them){
  const c=(DB.nsChot||{})[ym(new Date())]; if(!c||!c.gop||!c.gop.mt||daChotK(ym(new Date())))return;
  const p=c.gop; if(!p.mt0)p.mt0=Object.assign({},p.mt);
  if(a===null)delete p.mt[id]; else p.mt[id]=a;
  p.doi=Object.assign({},p.doi,{[id]:Object.assign({ten,d:iso(new Date())},them||{})});
  p.tong=Object.values(p.mt).reduce((x,y)=>x+(y||0),0); memoClear();
}
/* bỏ một mục tiêu: phần đã góp thì giữ, phần chưa góp trả về Phát sinh */
function nsBoMuc(id,ten){
  const k=ym(new Date()), c=(DB.nsChot||{})[k], kh=c&&c.gop&&c.gop.mt?c.gop.mt[id]||0:0; if(!kh)return;
  const da=Math.min(kh,Math.max(0,gopTx(id,thangK(k)))); nsDoiMuc(id,da||null,ten,{xoa:1,da});
}
function xoaMT(id){ if((DB.goals||[]).some(x=>x.id===id)){QF={loai:'mtx',id}; qfVe();} }
function mtXoaOK(id){
  const g=(DB.goals||[]).find(x=>x.id===id); if(!g)return qfDong(); const d=new Date(), k=ym(d), kh=suaGopDuoc()?DB.nsChot[k].gop.mt[id]||0:0, con=Math.max(0,kh-Math.max(0,gopTx(id,d)));
  QF=null; qfVe(); delGoal(id); flash('Đã xóa "'+g.name+'"'+(con?' · '+money(con)+' ghi ở Phát sinh sau khi chốt':'')+'.','ok');
}
/* mục tiêu đã xóa trước bản này: bản chốt còn ghi mức góp, không còn tên */
function nsXoaCu(){
  const c=(DB.nsChot||{})[ym(new Date())]; if(!c||!c.gop||!c.gop.mt||daChotK(ym(new Date())))return;
  /* bản v=74–75 ghi gộp phần giữ hộ vào dòng xóa: tách lại, dòng xóa ghi đủ số, phần bù nằm ở tiền quỹ */
  Object.values(c.gop.doi||{}).forEach(o=>{if(o.quy){delete o.quy; if(!o.ten)o.ten='Quỹ phòng (cũ)';}});
  const co=goalList().map(g=>g.id), ds=Object.keys(c.gop.mt).filter(id=>!co.includes(id)&&c.gop.mt[id]>Math.max(0,gopTx(id,thangK(ym(new Date()))))&&!((c.gop.doi||{})[id]||{}).xoa);
  ds.forEach(id=>nsBoMuc(id,''));
}
function nsMucDoi(c){
  const p=c.gop||{}, m0=p.mt0, r=(c.dc||[]).filter(x=>x.sau).map(x=>({nhom:'Khoản chi biết trước',d:x.d||'',ten:x.bu?x.ten:'Thêm "'+x.ten+'"',a:-(x.goc!=null?x.goc:x.a),ghi:x.bu?'Tiền giữ hộ từ trước đã tiêu vào':'Dành riêng tháng này'})); if(!m0)return r; const m=p.mt||{}, doi=p.doi||{};
  [...new Set(Object.keys(m0).concat(Object.keys(m)))].forEach(id=>{const o=doi[id]||{}, cu=m0[id]||0, moi=m[id]||0, a=cu-moi; if(cu===moi)return;
    const ten=o.ten?'"'+o.ten+'"':'mục tiêu';
    r.push({nhom:'Mục tiêu',d:o.d||'',ten:(o.xoa?'Xóa ':cu?'Đổi mức góp ':'Thêm ')+ten,a,
      ghi:o.xoa?'Lúc chốt '+money(cu)+(o.da?', đã góp '+money(o.da):''):cu?money(cu)+' → '+money(moi):'Góp tháng này'});});
  return r;
}
function nsPS(d){
  const k=ym(d), mk='nsps'+k; if(mk in _memo)return _memo[mk];
  const g=thuGoc(d), ds=[]; if(!g)return _memo[mk]={ds,tong:0,hen:[]};
  const c=DB.nsChot[k], s=thuNS(d), nay=iso(new Date()), qua=k<nay.slice(0,7);
  const sau=monthTx(d).filter(t=>parseFloat(t.id)>c.luc).sort((p,q)=>p.d!==q.d?(p.d<q.d?-1:1):(p.tm||'')<(q.tm||'')?-1:1);
  g.ky.forEach(x=>{const l=s.ky.find(y=>y.i===x.i); if(!l)return;
    const a=l.xong?l.a-x.a:qua?-x.a:0; if(a)ds.push({nhom:'Lương',d:l.ngay,ten:'Lương kỳ '+x.i,ghi:(l.xong?'Thực nhận '+money(l.a):'Chưa về')+' / '+money(x.a),a});});
  /* phần lệch không đến từ giao dịch mới (Vy sửa hoặc xóa khoản đã ghi trước giờ chốt) */
  const le=(nhom,a)=>{if(a)ds.push({nhom,d:'',ten:'Sửa khoản đã ghi trước khi chốt',a});};
  const ng=sau.filter(t=>t.t==='thu'&&['thuong','tkhac'].includes(groupOf(t.c).id)); ng.forEach(t=>ds.push({nhom:'Thưởng, thu khác',d:t.d,ten:t.n,a:t.a}));
  le('Thưởng, thu khác',s.ngoai-g.ngoai-sum(ng));
  const hen=(c.ht||[]).map(x=>Object.assign({},x)).sort((p,q)=>p.d<q.d?-1:1); let dNo=0;
  sau.forEach(t=>{const gid=groupOf(t.c).id;
    if(t.t==='thu'&&gid==='thuno'){let con=t.a; dNo+=t.a; hen.forEach(h=>{const x=Math.min(con,h.a); h.a-=x; con-=x;}); if(con)ds.push({nhom:'Thu nợ ròng',d:t.d,ten:t.n,a:con});}
    else if(t.t==='chi'&&gid==='muon'){dNo-=t.a; ds.push({nhom:'Thu nợ ròng',d:t.d,ten:t.n,a:-t.a});}});
  le('Thu nợ ròng',s.tno-g.tno-dNo);
  hen.filter(h=>h.a>0&&h.d<nay).forEach(h=>ds.push({nhom:'Thu nợ ròng',d:h.d,ten:h.ten+' hẹn trả mà chưa về',a:-h.a}));
  noSauChot(d).forEach(x=>{if(x.moi)ds.push({nhom:'Vay và trả trong tháng',d:x.vay,ten:x.name+' cho vay',a:x.a},{nhom:'Vay và trả trong tháng',d:x.d,ten:'Đến hạn trả '+x.name,a:-x.a});
    else ds.push({nhom:'Nợ đến hạn',d:x.d,ten:x.name,a:-x.a});});
  nsMucDoi(c).forEach(x=>ds.push(x));
  fxPSDs(c).forEach(x=>ds.push(x));
  return _memo[mk]={ds,tong:ds.reduce((t,x)=>t+x.a,0),hen:hen.filter(h=>h.a>0)};
}
function setBud(gid,v,d){
  const k=ym(d||cursor);
  memoClear();   /* sửa hạn mức là số cũ trong đệm hết đúng — chotNS() đọc lại bud() ngay sau đây */
  DB.bm=DB.bm||{}; DB.bm[k]=Object.assign({},DB.bm[k]||{});
  if(v===null)delete DB.bm[k][gid]; else DB.bm[k][gid]=v;
}
const flexTotal=(d)=>FLEX().reduce((s,g)=>s+bud(g.id,d),0);
function budgetOf(gid,d){
  if(gid==='trano')return debtDue(d||cursor).tong;
  return bud(gid,d)+fixedInGroup(gid,d);
}
/* Thứ tự ưu tiên: chi phí cố định → trả nợ → góp mục tiêu → chi linh hoạt →
   phần còn thừa là tiền nhàn rỗi. */
/* ==================== lương hai kỳ ====================
   Kỳ 1 thường về ngày 5–10, kỳ 2 ngày 15–25. Tính theo công nhật nên mỗi kỳ
   một khác và tổng cả tháng có thể cao hoặc thấp hơn kế hoạch. Kỳ nào đã về thì
   lấy đúng số thật; kỳ chưa về mới ước, ưu tiên trung bình kỳ đó của các tháng
   trước, không có lịch sử mới lấy phần còn thiếu so với kế hoạch.
   Cả hai kỳ đã về thì thu nhập tháng đó CHỐT bằng số thực nhận, không giữ chỗ nữa. */
const PAY=()=>Object.assign({k1:[5,10],k2:[15,25]},DB.payDays||{});
function payPeriods(d){
  d=d||cursor;
  const mk='pp'+ym(d); if(mk in _memo)return _memo[mk];
  const w=PAY(), moc=w.k2[0], l=monthTx(d);
  const luong=l.filter(t=>t.t==='thu'&&groupOf(t.c).id==='luong');
  const ngoai=sum(l.filter(t=>t.t==='thu'&&['thuong','tkhac'].includes(groupOf(t.c).id)));
  const r1=luong.filter(t=>+t.d.slice(8,10)<moc), r2=luong.filter(t=>+t.d.slice(8,10)>=moc);
  const n1=sum(r1), n2=sum(r2), kh=DB.income||0;
  const hom=ym(d)===ym(new Date())?new Date().getDate():99;
  /* trung bình kỳ này của tối đa 3 tháng có ghi chép */
  const tb=k=>{
    const v=[];
    for(let i=1;i<=6&&v.length<3;i++){
      const m=new Date(d.getFullYear(),d.getMonth()-i,1);
      if(!monthTx(m).length)continue;
      const a=sum(monthTx(m).filter(t=>t.t==='thu'&&groupOf(t.c).id==='luong'
        &&((+t.d.slice(8,10)<moc)===(k===1))));
      if(a>0)v.push(a);
    }
    return v.length?Math.round(v.reduce((x,y)=>x+y,0)/v.length):0;
  };
  const ky=[{i:1,nhan:n1,xong:r1.length>0,tu:w.k1[0],den:w.k1[1]},
            {i:2,nhan:n2,xong:r2.length>0,tu:w.k2[0],den:w.k2[1]}];
  ky.forEach(k=>{k.uoc=k.xong?0:tb(k.i); k.tre=!k.xong&&hom>k.den+3;});
  const chuaBiet=ky.filter(k=>!k.xong&&!k.uoc);
  if(chuaBiet.length){
    const daBiet=n1+n2+ngoai+ky.reduce((s2,k)=>s2+k.uoc,0);
    const con=Math.max(0,kh-daBiet);
    chuaBiet.forEach(k=>{k.uoc=Math.round(con/chuaBiet.length);});
  }
  const daNhan=n1+n2;
  return _memo[mk]={ky,daNhan,ngoai,kh,xongCa:ky.every(k=>k.xong),
    duKien:daNhan+ngoai+ky.reduce((s2,k)=>s2+k.uoc,0)};
}
function editPayDays(){
  const w=PAY();
  const v=prompt('Lương về khoảng ngày nào? Ghi hai khoảng, cách nhau dấu phẩy:',
    w.k1[0]+'-'+w.k1[1]+', '+w.k2[0]+'-'+w.k2[1]);
  if(v===null)return;
  const m=(v||'').match(/(\d+)\s*-\s*(\d+)\s*,\s*(\d+)\s*-\s*(\d+)/);
  if(!m){flash('Chưa đúng dạng, ví dụ: 5-10, 15-25','err');return;}
  const n=m.slice(1).map(Number);
  if(n.some(x=>x<1||x>31)||n[0]>n[1]||n[2]>n[3]||n[1]>=n[2]){flash('Khoảng ngày chưa hợp lý.','err');return;}
  DB.payDays={k1:[n[0],n[1]],k2:[n[2],n[3]]};
  save();flash('Đã đặt lịch lương.','ok');
}
function budgetPlan(d){
  d=d||cursor;
  const t=thuNS(d), inc=t.inc, cd=fixedTotal(d), no=noLapNS(d), gop=gopThang(d)+dcPhan(d).tong;
  const conLai=inc+t.tno-cd-no-gop, daChia=flexTotal(d);
  return {inc,cd,no,gop,conLai,daChia,thua:conLai-daChia};
}
/* Thu của khung lập ngân sách, theo số thật lúc lập (Vy duyệt phác thảo 35, 17/12/2026):
   kỳ lương đã về = đúng số đã về; kỳ chưa về = số Vy sửa (u[i]) nếu có, không thì trung bình kỳ đó 3 tháng (payPeriods().uoc).
   Thưởng, thu khác đã về cộng thêm. Thu nợ ròng = thu nợ đã về − cho mượn / ứng ra trong tháng (= −(4) Tiền cho vay ròng),
   đứng riêng, không gộp vào Thu nhập. u lấy từ bản nháp n, không có thì từ bản đã chốt của tháng. */
function thuNS(d,n){
  const u=(n&&n.uoc)||(((DB.nsChot||{})[ym(d)]||{}).uoc)||{}, pp=payPeriods(d), l=monthTx(d), moc=PAY().k2[0];
  const ngayKy=i=>{const t=l.filter(t=>t.t==='thu'&&groupOf(t.c).id==='luong'&&((+t.d.slice(8,10)<moc)===(i===1))).sort((a,b)=>a.d.localeCompare(b.d));return t.length?t[0].d:'';};
  const ky=pp.ky.map(k=>({i:k.i,xong:k.xong,tb:k.uoc,sua:!k.xong&&u[k.i]!=null,a:k.xong?k.nhan:(u[k.i]!=null?u[k.i]:k.uoc),tu:k.tu,den:k.den,ngay:k.xong?ngayKy(k.i):''}));
  const thuNo=l.filter(t=>t.t==='thu'&&groupOf(t.c).id==='thuno').sort((a,b)=>a.d.localeCompare(b.d));
  const muon=l.filter(t=>t.t==='chi'&&groupOf(t.c).id==='muon').sort((a,b)=>a.d.localeCompare(b.d));
  const luong=ky.reduce((s,k)=>s+k.a,0);
  return {ky,luong,ngoai:pp.ngoai,inc:luong+pp.ngoai,thuNo,muon,tno:sum(thuNo)-sum(muon)};
}

let bTab='plan';
function setBTab(v){bTab=v;render();}

/* Một khoản cố định trong tháng đang xem (Vy duyệt phác thảo đợt 11b): tự nhận được → vòng xanh ✓ + ngày;
   chưa nhận được → vòng chờ + nút Đối chiếu (hộp fxdc: chọn khoản đã trả / "Tháng này không trả"). */
/* hạng mục chỉ đổi từ tháng đang mở, nên xem tháng đã qua thì chỉ hiện chữ, không có nút */
const fxSuaMuc=()=>ym(cursor)>=ym(new Date());
function dongCoDinh(it){
  const k=ym(cursor), fog=fixedOfGroup(groupOf(codeOf(it,cursor)).id,cursor), r=fog.rows.find(x=>x.id===it.id)||{};
  const pd=fixedPaid(it,cursor), doan=Object.entries(fog.ids).filter(([,v])=>v.by==='tien'&&v.name===it.name).map(([id])=>txById()[id]).filter(Boolean);
  const ds=pd.rows.concat(doan), tien=ds.reduce((s,t)=>s+t.a,0), khong=!!r.khong, xong=!khong&&ds.length&&tien>=it.a*0.85;
  const tay=pd.rows.some(t=>t.fx===it.id);
  const ngay=ds.map(t=>ddmm(t.d)).join(' · ');
  const id=it.id, kk='fxc'+id;
  let h=`<div class="cdx"><span class="cdx-o ${xong||khong?'cdx-ok':'cho'}">${xong?'✓':khong?'–':'·'}</span><div class="cdx-t">
    <div class="src-n">${esc(it.name)}</div>
    ${fxSuaMuc()?`<div class="src-m cdx-mu">${catBtn(it.code,'chi','fixedL',it.id)}${it.day?'<span>ngày '+it.day+'</span>':''}</div>`
      :`<div class="src-m">${esc(labelOf(codeOf(it,cursor)))}${it.day?' · ngày '+it.day:''}</div>`}
    <div class="cdx-m ${xong||khong?'cdx-ok':'cho'}">${khong?'tháng này không trả':xong?ngay+(tay?' · Vy chọn':''):ds.length?'đã trả '+money(tien)+' / '+money(it.a)+' · '+ngay:'chưa thấy giao dịch nào'}</div>`;
  /* tháng đã chốt sổ chỉ xem: không chọn / bỏ giao dịch, không đánh dấu "không trả" (đổi nhóm giao dịch là sửa sổ) */
  if(daChotXem(cursor)){}
  else if(khong)h+=`<button class="chk-btn" onclick="fxKhongL('${id}',0)">Bỏ "không trả"</button>`;
  else if(tay&&xong)h+=`<button class="chk-btn" onclick="fxBo('${id}')">Bỏ giao dịch đã chọn</button>`;
  else if(!xong)h+=`<button class="chk-btn" style="min-height:40px" onclick="fxdcMo('${id}')">Đối chiếu ›</button>`;
  return h+`<div style="margin-top:8px"><button class="chk-btn" onclick="editFixed('${id}')">sửa</button>
      <button class="chk-btn" style="color:var(--brick);margin-left:14px" onclick="qfHoiXoa('fxs','${id}')">xóa</button></div></div>
    <span class="cdx-a">${money(it.a)}</span></div>`;
}
/* ---- Đối chiếu khoản cố định CHƯA TRẢ ĐỦ (Vy duyệt phác thảo 60, 29/12/2026) ----
   Mở từ Tình hình thực hiện › Chi phí cố định › Chưa trả (nút Đối chiếu hoặc bấm đúp) và trang Chi phí cố định.
   Trả tiền mặt thì không có số tài khoản để tự nhận; trả từng phần thì không gần số kế hoạch → Vy tick khoản chi đã trả.
   Phần còn thiếu = kế hoạch − các lần app tự nhận. Khoản để chọn: chưa tính là cố định, cùng nhóm và ≤ phần còn thiếu,
   hoặc khác nhóm mà lệch ≤ 30% phần còn thiếu; gần phần còn thiếu nhất lên đầu.
   Ví dụ (số giả): kế hoạch 2.400.000, tự nhận 2.000.000 → còn thiếu 400.000; tick khoản 400.000 → đủ. */
function fxGan(it,t){   /* khác nhóm thì đổi sang nhóm của khoản cố định, để nguyên thì bị đếm hai lần (lỗi yoga tháng 10) */
  const ic=codeOf(it,t.d); t.fx=it.id; if(groupOf(t.c).id!==groupOf(ic).id)t.c=ic;
}
function fxdcSo(id){
  const it=fxThang(cursor).find(x=>x.id===id); if(!it)return null;
  const gid=groupOf(codeOf(it,cursor)).id, dung=fixedTxIds(cursor), pd=fixedPaid(it,cursor).rows, that=t=>{const g=txById()[t.id]; return g&&g.a===t.a;};
  const tu=pd.filter(t=>t.fx!==id), tay=pd.filter(t=>t.fx===id), thieu=it.a-tu.reduce((s,t)=>s+t.a,0);
  const ung=thieu<=0?[]:monthTx(cursor).filter(t=>t.t==='chi'&&!t._hoan&&!dung[t.id]&&!t.fx&&!t.mt&&!t.mh&&!t.quy&&!t.vq&&!t.dcId&&!t.nhm&&that(t)
      &&(groupOf(t.c).id===gid?t.a<=thieu:Math.abs(t.a-thieu)<=thieu*0.3))
    .sort((p,q)=>Math.abs(p.a-thieu)-Math.abs(q.a-thieu)||(p.d<q.d?1:-1)).slice(0,6);
  return {it,gid,tu,tay,thieu,ds:tay.concat(ung)};
}
function fxdcMo(id){QF={loai:'fxdc',id}; qfVe();}
function fxdcNoi(q){
  const x=fxdcSo(q.id); if(!x)return '<h3>Không tìm thấy khoản này</h3><button class="qf-huy" onclick="qfDong()">Đóng</button>';
  const it=x.it; if(!q.ch){q.ch={}; x.tay.forEach(t=>{q.ch[t.id]=1;});}
  const tong=it.a-x.thieu+x.ds.reduce((s,t)=>s+(q.ch[t.id]?t.a:0),0), con=it.a-tong, khong=((DB.fxKhong||{})[ym(cursor)]||{})[it.id];
  const phu=t=>ddmm(t.d)+' · '+esc(srcOf(t.s).n);
  return '<h3>Đối chiếu khoản cố định</h3><p>'+esc(it.name)+' · '+MONTH(cursor.getMonth()).toLowerCase()+' · kế hoạch <b>'+money(it.a)+'</b></p>'
    +(x.tu.length?'<div class="fxd-n">App tự nhận</div>'+x.tu.map(t=>'<div class="fxd-r"><span>'+esc(t.n)+'<small>'+phu(t)+'</small></span><b>'+money(t.a)+'</b></div>').join(''):'')
    +(x.ds.length?'<div class="fxd-n">Chọn khoản đã trả</div><div class="qf-ch fxd-ch">'+x.ds.map(t=>'<button class="'+(q.ch[t.id]?'on':'')+'" aria-pressed="'+!!q.ch[t.id]+'" onclick="fxdcBam(\''+t.id+'\')"><span>'+esc(t.n)
        +'<small>'+phu(t)+(groupOf(t.c).id!==x.gid?' · đang ở '+esc(labelOf(t.c)):'')+(t.a===(q.ch[t.id]?con+t.a:con)?' · <em class="fxd-du">đúng số còn thiếu</em>':'')+'</small></span><b>'+money(t.a)+'</b><i>✓</i></button>').join('')+'</div>'
      :'<div class="fxd-n">Không có khoản chi nào phù hợp trong tháng này.</div>')
    +'<div class="qf-xinfo fxd-kq"><span>Đã trả '+money(tong)+'</span><b class="'+(con===0?'zpx-duong':'zpx-cho')+'">'+(con>0?'còn thiếu '+money(con):con<0?'dư '+money(-con):'đủ')+'</b></div>'
    +(x.ds.length?qfCuoi('fxdcLuu()','Lưu'):'<button class="qf-huy" onclick="qfDong()">Đóng</button>')
    +(!x.tay.length?'<button class="qf-huy" onclick="fxdcKhong()">'+(khong?'Bỏ "tháng này không trả"':'Tháng này không trả')+'</button>':'');
}
function fxdcBam(id){
  if(QF.ch[id])delete QF.ch[id]; else QF.ch[id]=1;
  const e=document.querySelector('.fxd-ch'), y=e?e.scrollTop:0; qfVe(); const m=document.querySelector('.fxd-ch'); if(m)m.scrollTop=y;
}
function fxdcKhong(){const id=QF.id, k=((DB.fxKhong||{})[ym(cursor)]||{})[id]; QF=null; qfVe(); fxKhongL(id,k?0:1);}
function fxdcLuu(){
  const x=fxdcSo(QF.id); if(!x)return qfDong(); const ch=QF.ch||{}; let n=0;
  x.ds.forEach(r=>{const t=txById()[r.id]; if(!t)return; if(ch[t.id]){n++; fxGan(x.it,t);} else if(t.fx===x.it.id)delete t.fx;});
  /* chọn giao dịch đã trả thì thôi đánh dấu "tháng này không trả" */
  const k=(DB.fxKhong||{})[ym(cursor)]; if(n&&k)delete k[x.it.id];
  memoClear(); delete open['qfl-fa'+x.it.id]; delete open['qfl-fc'+x.it.id]; QFD='';
  qfXong(n?'Đã đối chiếu "'+x.it.name+'" với '+n+' khoản Vy chọn.':'Không còn khoản nào Vy chọn cho "'+x.it.name+'".'); render();
}
function fxBo(fid){DB.txns.forEach(t=>{if(t.fx===fid&&t.d.slice(0,7)===ym(cursor))delete t.fx;}); save(); render();}
function fxKhongL(fid,on){const k=ym(cursor); DB.fxKhong=Object.assign({},DB.fxKhong||{}); DB.fxKhong[k]=Object.assign({},DB.fxKhong[k]||{});
  if(on)DB.fxKhong[k][fid]=1; else delete DB.fxKhong[k][fid]; delete open['fxc'+fid]; save(); render();}
function vFixed(){
  const ed=fxEdit?fixedItems().find(x=>x.id===fxEdit):null;
  let h=`<h2>Chi phí cố định</h2>
    <div class="stack-note"><span>Khoản tháng nào cũng trả đúng một số. Gắn mã nhận diện để app tự biết đã chi chưa.</span></div>
    <div class="sp"></div>`;
  if(fxThang(cursor).length){
    h+=`<div class="panel">`;
    fxThang(cursor).forEach(it=>{h+=dongCoDinh(it);});
    h+=`</div><div class="sp"></div>`;
  }else h+=`<div class="empty">Chưa có khoản nào.</div><div class="sp"></div>`;
  h+=`<div class="panel">
    ${ed?`<div class="daygroup">Đang sửa: ${esc(ed.name)}</div>`:''}
    <div class="fld"><span>Tên khoản</span><input id="fxn" value="${ed?esc(ed.name):''}" placeholder="Tiền ăn gửi mẹ"></div>
    <div class="two">
      <div class="fld"><span>Số tiền</span><input id="fxa" inputmode="text" value="${ed?money(ed.a):''}" placeholder="3tr"></div>
      <div class="fld"><span>Ngày trả</span><input id="fxd" inputmode="numeric" value="${ed&&ed.day?ed.day:''}" placeholder="5"></div></div>
    <div class="fld"><span>Thuộc nhóm</span>${catBtn(fxCode||(ed?ed.code:''),'chi','fixed','0')}</div>
    <div class="fld"><span>Mã nhận diện — số tài khoản hoặc số ví</span>
      <input id="fxm" value="${ed&&ed.mp?esc(ed.mp):''}" placeholder="VD: 1234567890"></div>
    <div class="fld"><label style="display:flex;align-items:center;gap:9px;font-size:13.5px;color:var(--ink-2)">
      <button class="chk ${fxAmt?'on':''}" style="width:18px;height:18px;font-size:11px;margin:0" onclick="fxAmt=!fxAmt;render()">${fxAmt?'✓':''}</button>
      Chỉ khớp khi số tiền xấp xỉ</label></div>
  </div><div class="sp"></div>
  <button class="btn ghost" onclick="saveFixed()">${ed?'Lưu thay đổi':'Thêm khoản'}</button>
  ${ed?`<div class="sp"></div><button class="btn ghost" onclick="fxEdit=null;fxCode='';render()">Hủy sửa</button>`:''}
  <div class="sp"></div><button class="btn ghost" onclick="go('budget')">Quay lại Ngân sách</button>`;
  if(msg)h+=`<div class="${msgType==='ok'?'ok':'err'}">${esc(msg)}</div>`;
  return h;
}

function vBudget(){
  const p=budgetPlan(cursor), dd=debtDue(cursor), inc=p.inc;
  let h=`<div style="display:flex;gap:6px;margin-bottom:14px">
    ${[['plan','Lập ngân sách'],['run','Tình hình thực hiện']].map(([k,n])=>
      `<button style="flex:1;padding:9px;border-radius:8px;font-size:12.5px;border:1px solid ${bTab===k?'var(--jade)':'var(--line)'};
        background:${bTab===k?'var(--jade)':'var(--card)'};color:${bTab===k?'var(--onacc)':'var(--ink)'}" onclick="setBTab('${k}')">${n}</button>`).join('')}
  </div>`;
  return h+(bTab==='plan'?vBudLap():vBudRun(inc));
}

/* Tab Ngân sách › Lập ngân sách = đúng khung bốn bước của lúc chốt sổ (Vy duyệt phác thảo 18, 06/12/2026).
   Đang lập: cùng bản nháp NS với nút ở Tổng quan. Đã chốt: chỉ đọc, muốn đổi thì Lập lại. Tháng trước chưa chốt sổ: mờ.
   Bảng cũ (ô gõ hạn mức, phân bổ theo mẫu, lấy y hệt tháng trước, đặt lại, dồn vào Tiết kiệm) đã bỏ: khung tự đưa
   phần còn lại vào Tiết kiệm. Hai công tắc "cộng dồn" / "theo nhịp tiêu" chuyển xuống "Cách theo dõi từng nhóm". */
function vBudLap(){
  const now=new Date(), nk=ym(now), d=cursor, k=ym(d), th=MONTH(d.getMonth()).toLowerCase(), cu=(DB.nsChot||{})[k];
  const daChot=()=>theNSXong(d);
  let h='';
  if(k!==nk){
    h+=cu&&cu.gop?daChot()+khungNS(d,nsDocNhap(d),'doc')
      :`<div class="ns-dai">Ngân sách ${th} không lập theo bốn bước. Số đã chi theo từng nhóm xem ở "Tình hình thực hiện".</div>`;
    return h+cachTheoDoi();
  }
  if(nsLapDuoc())return khungNS(nsThang(),nsNhap0(),'lap')+cachTheoDoi();
  if(cu){
    h+=daChot()+(cu.gop?khungNS(d,nsDocNhap(d),'doc')
      :`<div class="ns-dai cam">Ngân sách ${th} chốt theo cách cũ, chưa qua bốn bước Góp → Khấu trừ → Hạn mức → Chốt.</div>`);
    return h+`<button class="ns-lai" onclick="lapLaiNS()">Lập lại ngân sách ${th}</button>`+cachTheoDoi();
  }
  const tr=new Date(d.getFullYear(),d.getMonth()-1,1);
  return `<div class="ns-dai cam"><span>Chốt sổ ${MONTH(tr.getMonth()).toLowerCase()} trước. Xong là lập ngân sách ${th} được ngay tại đây.</span><button class="ns-dai-nut" onclick="goTab('home')">Đi tới chốt sổ</button></div>`
    +khungNS(nsThang(),nsKhoiTao(nsThang()),'cho')+cachTheoDoi();
}
/* công tắc theo dõi từng nhóm — giữ từ bảng cũ (Vy duyệt 28/09/2026), bỏ ô gõ tiền */
function cachTheoDoi(){
  return `<div class="ns-ctd">Cách theo dõi từng nhóm</div><div class="panel">`+FLEX().map(g=>`<div class="ns-g">
      <div class="ns-1"><span class="spine" style="background:${gcA(g.c)};height:18px"></span><span class="ns-n">${esc(g.n)}</span></div>
      <div class="ns-2"><button class="ns-chip cd ${canRoll(g.id)?'on':''}" onclick="toggleRoll('${g.id}')">cộng dồn</button>${chipNhip(g)}</div>
      ${g.subs.length&&!KHONG_NHIP[g.id]?`<div class="xow" data-xo="nt_${g.id}" data-open="${open['nt_'+g.id]?1:0}">${dsNhip(g)}</div>`:''}
    </div>`).join('')+`</div>`+(msg?`<div class="${msgType==='ok'?'ok':'err'}">${esc(msg)}</div>`:'');
}

/* chi tiết một nhóm, theo chuẩn xổ nhiều cấp (Vy 20/12/2026): Hạn mức linh hoạt → ghép từ đâu · Đã chi linh hoạt → mục → giao dịch ·
   Không tính vào hạn mức (chi phí cố định đã có khối riêng ở trên, không lặp lại) · Hạn mức tồn · Bù trừ. Hai dòng đầu bằng đúng hai số ở dòng tên nhóm. */
function hmDetail(g){
  const gid=g.id, d=cursor, fxIds=fixedTxIds(d), fo=fixedOfGroup(gid,d), K='hmd'+gid;
  const off=offsetNet(gid,d), drw=drawn(gid,d), tru=truVuot(gid,d), dc=dcDung(gid,d), fxLe=fixedInGroup(gid,d)-fo.plan;
  const all=monthTx(d).filter(t=>t.t==='chi'&&groupOf(t.c).id===gid).sort((a,b)=>(b.d+' '+(b.tm||'')).localeCompare(a.d+' '+(a.tm||'')));
  const ngoai=all.filter(t=>ngoaiHM(t,gid,fxIds)), lh=all.filter(t=>!ngoaiHM(t,gid,fxIds)&&!fxIds[t.id]&&!fo.ids[t.id]);
  const bLh=avail(gid,d)-fo.plan, vLh=Math.max(0,spentOf(gid,d)-Math.min(fo.chi,fo.plan)), le=vLh-sum(lh);
  const dong=(t,v,ghi,nut)=>'<div class="c3-r"><span class="c3-n sm-wrap">'+t+(ghi?'<small>'+ghi+'</small>':'')+'</span><b>'+soAm(v)+'</b>'+(nut||'')+'</div>';
  const go=(tu,den,x)=>'<button class="chk-btn hmd-go" onclick="dropOffset(\''+tu+'\',\''+den+'\','+x+')">gỡ</button>';
  let x=ct2(K+'h','Hạn mức linh hoạt',bLh,dong('Đặt cho tháng',bud(gid,d))+(fxLe?dong('Cố định không trả tháng này',fxLe):'')+(tru?dong('Trừ phần vượt tháng trước',-tru):'')
    +(off?dong(off>0?'Bù từ nhóm khác':'Bù cho nhóm khác',off):'')+(drw?dong('Rút từ hạn mức tồn',drw):'')+(dc?dong('Khoản chi biết trước',dc):''));
  /* từ 5 giao dịch trở xuống thì liệt kê thẳng, nhiều hơn thì gom theo mục */
  const muc={}; lh.forEach(t=>{const n=t.c&&t.c!==gid?labelOf(t.c):'Chưa chọn mục'; (muc[n]=muc[n]||[]).push(t);});
  const ten=Object.keys(muc).sort((p,q)=>sum(muc[q])-sum(muc[p])), ngan=n=>n.split(' › ').pop();
  x+=ct2(K+'c','Đã chi linh hoạt',vLh,(lh.length<=5||ten.length<2?lh.map(t=>gdDong(t)).join(''):ten.map((n,i)=>ct2(K+'m'+i,esc(ngan(n)),sum(muc[n]),muc[n].map(t=>gdDong(t)).join(''),muc[n].length+' khoản')).join(''))
    +(le?dong('Cố định trả lệch kế hoạch',le):''),lh.length?lh.length+' khoản':'');
  if(ngoai.length)x+=ct2(K+'n','Không tính vào hạn mức',sum(ngoai),ngoai.map(t=>gdDong(t)).join(''),ngoai.length+' khoản');
  if(canRoll(gid)&&(carryIn(gid,d)||drw)){
    const rt=rollTable(gid,d);
    x+=ct2(K+'t','Hạn mức tồn',carryIn(gid,d),rt.map(r=>{const n=MONTH(r.m.getMonth())+'/'+r.m.getFullYear(); return r.used?dong(n,r.du,'chi '+money(r.v)+' / '+money(r.b)):'<div class="c3-r"><span class="c3-n sm-wrap">'+n+'<small>không tính, chưa theo dõi đủ tháng</small></span></div>';}).join(''),drw?'đã rút '+money(drw):'');
  }
  const or=offsetRows(gid,d);
  if(or.inn.length||or.out.length)x+=ct2(K+'b','Bù trừ trong tháng',off,or.inn.map(o=>dong('Nhận từ '+esc(gname(o.g)),o.a,'',go(o.g,gid,o.a))).join('')+or.out.map(o=>dong('Bù cho '+esc(gname(o.g)),-o.a,'',go(gid,o.g,o.a))).join(''));
  return '<div class="tk-bang hmd"><div class="ct-in">'+x+'</div><button class="chk-btn" onclick="seeList(\''+gid+'\')">Mở nhóm này trong tab Giao dịch</button></div>';
}

function vBudRun(inc){
  const items=fxThang(cursor), suaFx=!daChotXem(cursor)&&ym(cursor)===ym(new Date());
  /* trả từ 85% trở lên là xong (cùng quy tắc fixedOfGroup / dongCoDinh): ghi đúng số đã chuyển, không còn "chưa trả" phần lẻ
     (Vy 27/12/2026: khoản trả 298.800 / 300.000 từng hiện "chưa trả 1.200") */
  const pd=items.map(it=>{const p=fixedPaid(it,cursor).tien, xong=it.a&&p>=it.a*0.85; return {it,tien:xong?p:Math.min(it.a,p),ke:xong?p:it.a};});
  const fxTong=pd.reduce((s2,x)=>s2+x.ke,0);
  const fxDa=pd.reduce((s2,x)=>s2+x.tien,0);
  const fxPc=fxTong?Math.round(fxDa/fxTong*100):0;
  let h=`<div class="panel" style="margin-bottom:10px">
    <button class="fold" style="margin:0;border:0;border-left:3px solid var(--info);border-radius:var(--r)" onclick="toggle('bfx')">
      <span>Chi phí cố định</span>
      <span style="display:flex;align-items:center;gap:8px">
        <span style="font-size:12px;padding:3px 9px;border-radius:20px;background:${fxPc>=100?'var(--tintb)':'var(--warnbg)'};color:${fxPc>=100?'var(--tinttx)':'var(--warntx)'};font-weight:600">${fxPc}%</span>
        <span style="color:var(--ink-3)"><span class="xomui" data-mui="bfx" data-a="▴" data-b="▾">${open.bfx?'▴':'▾'}</span></span></span></button>`;
  if(1){ h+='<div class="xow" data-xo="'+("bfx")+'" data-open="'+((open.bfx)?1:0)+'">';
    /* tháng đang mở: bấm một khoản → Sửa / Xóa xổ ngay dưới dòng, như dòng ZaloPay (phác thảo 56) */
    const dg=(x,v,g,k)=>{g=x.it.het?'đã xóa · không còn từ tháng sau':g; const ten='<span class="c3-n sm-wrap">'+esc(x.it.name)+(g?'<small>'+g+'</small>':'')+'</span><b>'+money(v)+'</b>';
      if(!suaFx||x.it.het)return '<div class="c3-r">'+ten+'</div>'; k=k+x.it.id;
      return '<button class="c3-r qf-r'+(open[k]?' on':'')+'" data-qfl="'+k+'" onclick="qfDongMo(\''+k+'\')">'+ten+'</button><div class="xow" data-xo="'+k+'" data-open="'+(open[k]?1:0)+'"><div class="qf-ln">'+(k.indexOf('qfl-fc')===0?'<button class="fxd-nut" onclick="fxdcMo(\''+x.it.id+'\')">Đối chiếu</button>':'')+qfSX('fxs',x.it.id)+'</div></div>';};
    const da=pd.filter(x=>x.tien>0), cho=pd.filter(x=>x.ke>x.tien);
    h+='<div class="tk-bang hmd"><div class="ct-in">'+(items.length?ct2('fxda','Đã trả',fxDa,da.map(x=>dg(x,x.tien,x.tien<x.ke?'trong '+money(x.ke):'','qfl-fa')).join(''),da.length+' / '+items.length+' khoản')
      +ct2('fxcho','Chưa trả',fxTong-fxDa,cho.map(x=>dg(x,x.ke-x.tien,x.tien?'đã trả '+money(x.tien)+' / '+money(x.ke):'','qfl-fc')).join(''),cho.length?cho.length+' khoản':''):'<div class="c3-r">Chưa khai khoản cố định nào.</div>')+'</div>'
      +(items.length&&suaFx?'<div class="stack-note"><span>Bấm một khoản để '+(cho.length?'đối chiếu, sửa':'sửa')+' hoặc xóa</span></div>':'')+'</div>';
    h+='</div>';
  }
  h+=`</div>`;

  /* khối Hạn mức linh hoạt — giống Tổng quan (Vy duyệt phác thảo 37, 17/12/2026): CHỈ phần linh hoạt, không cộng khoản cố định
     (hạn mức − kế hoạch cố định; đã chi − phần cố định đã trả), cùng số với hmLinhHoat(). Nhóm vượt có nút "Bù phần vượt"
     ngay trên dòng: rút hạn mức tồn hoặc bù từ nhóm khác; bấm tên nhóm để xem chi tiết. */
  const pa=pace(cursor), hmR=hmLinhHoat(pa), vu=hmR.sV-hmR.sB, th=MONTH(cursor.getMonth()).toLowerCase(), nhanh=pa.tyChi>pa.tyNgay;
  let ds='', nV=0;
  pa.bd.gr.forEach(g=>{
    const fo=fixedOfGroup(g.id,cursor), bLh=avail(g.id,cursor)-fo.plan, vLh=Math.max(0,spentOf(g.id,cursor)-Math.min(fo.chi,fo.plan)), d2=vLh-bLh;
    if(!bLh&&!vLh)return; if(d2>0)nV++;
    const k='thr_'+g.id, kb='thrb_'+g.id, room=d2>0?roomGroups(cursor,g.id):[], cl=d2>0?carryLeft(g.id,cursor):0;
    const bu=d2>0?`<div class="ask thr-ask"><div>Vượt ${money(d2)}. Lấy từ đâu bù vào?</div>
        ${cl>0?`<button onclick="drawCarry('${g.id}',${Math.min(d2,cl)})">Rút ${short(Math.min(d2,cl))} từ hạn mức tồn</button>`:''}
        ${room.length?`<select class="pill" style="margin-top:8px;width:100%" onchange="if(this.value)addOffset(this.value,'${g.id}',Math.min(${d2},Number(this.selectedOptions[0].dataset.room)))">
          <option value="">— bù từ nhóm khác —</option>${room.map(r=>`<option value="${r.g.id}" data-room="${Math.round(r.room)}">${esc(r.g.sn||r.g.n)} — còn ${short(r.room)}</option>`).join('')}</select>`
          :cl>0?'':'<div style="margin-top:6px">Chưa nhóm nào còn dư để bù.</div>'}
        <div style="margin-top:7px;font-size:11.5px">Không chọn gì thì khoản vượt tự trừ vào hạn mức tháng sau.</div></div>`:'';
    ds+=`<div class="thr-g"><div class="thr-hang"><button class="thr-ten" onclick="toggle('${k}')"><span><span class="xomui" data-mui="${k}" data-a="▾" data-b="▸">${open[k]?'▾':'▸'}</span> ${esc(groupOf(g.id).sn||g.n)}</span>
        <span class="fc-so"><b>${money(vLh)}</b> <span>/ ${money(bLh)}</span></span></button>
        </div>
      <div class="thr-ph"><small class="${d2>0?'am':d2<0?'duong':''}">${d2>0?'vượt '+money(d2):d2<0?'còn '+money(-d2):'đã hết'}${g.tru?' · trừ T'+(new Date(cursor.getFullYear(),cursor.getMonth()-1,1).getMonth()+1)+' '+money(g.tru):''}${g.o?' · đã bù '+(g.o>0?'+':'−')+money(Math.abs(g.o)):''}</small>
        ${d2>0?`<button class="thr-bu" onclick="toggle('${kb}')" aria-expanded="${open[kb]?'true':'false'}">Bù phần vượt</button>`:''}</div>
      ${d2>0?`<div class="xow" data-xo="${kb}" data-open="${open[kb]?1:0}">${bu}</div>`:''}
      <div class="xow" data-xo="${k}" data-open="${open[k]?1:0}"><div class="thr-than">${hmDetail(groupOf(g.id))}</div></div></div>`;});
  h+=`<div class="panel"><div class="thr-dau"><span>Hạn mức linh hoạt<small class="${vu>0?'am':'duong'}">${vu>0?'vượt '+money(vu)+(nV?' · '+nV+' nhóm':''):'còn '+money(-vu)}</small></span>
      <span class="fc-so"><b>${money(hmR.sV)}</b> <span>/ ${money(hmR.sB)}</span></span></div>
    <div class="pace kd-bar thr-bar"><i style="width:${hmR.sB?Math.min(100,hmR.sV/hmR.sB*100):0}%;background:${vu>0?'var(--brick)':nhanh?'var(--amber)':'var(--jade)'}"></i><u style="left:${Math.min(100,pa.tyNgay*100)}%"></u></div>
    <div class="thr-ds">${ds}<div class="thr-tt"><span>Cộng lại<small class="${vu>0?'am':'duong'}">${vu>0?'vượt ':'còn '}${money(Math.abs(vu))}</small></span><span class="fc-so"><b>${money(hmR.sV)}</b> <span>/ ${money(hmR.sB)}</span></span></div></div>
    ${ym(cursor)===ym(new Date())&&(DB.nsChot||{})[ym(cursor)]?`<button class="btn ghost thr-sua" onclick="lapLaiNS()">Sửa hạn mức ${th} — lập lại ngân sách</button>`:''}`;
  h+=`</div><div class="sp"></div><div class="stack-note"><span>Vạch đen là mốc thời gian đã qua trong tháng</span></div>`;

  const em=earmarked(cursor), quy=emergencyFund().quy;
  if(em>0)h+=`<div class="sp"></div><div class="${em>quy?'err':'warn'}">Số dư tiết kiệm ${money(quy)}, trong đó <b>${money(em)}</b> các nhóm đang giữ chỗ. Tiết kiệm khả dụng ${money(Math.max(0,quy-em))}.</div>`;
  if(msg)h+=`<div class="${msgType==='ok'?'ok':'err'}">${esc(msg)}</div>`;
  return h;
}

function vDebt(){
  const tot=debtTotals();
  const noList=DB.debts.filter(d=>d.kind!=='cho'), choList=DB.debts.filter(d=>d.kind==='cho');
  const sortByDue=(a,b)=>{
    const ia=debtInfo(a), ib=debtInfo(b);
    if(!ia.nextDate)return 1; if(!ib.nextDate)return -1;
    return ia.nextDate.localeCompare(ib.nextDate);
  };
  /* Hai ô trên cùng giống khối Nợ ở Tổng quan; danh sách chỉ còn khoản tồn đọng, khoản đã xong gom
     vào màn Lịch sử (Vy duyệt phác thảo 11/10/2026). */
  const conNo=noList.filter(d=>!debtInfo(d).done), conCho=choList.filter(d=>!debtInfo(d).done);
  /* gom theo người (Vy 17/10/2026): mỗi người MỘT thẻ, thẻ đóng chỉ ghi tổng */
  const ngs=nguoiNo(), ngNo=ngs.filter(p=>p.kind==='no'&&!p.done), ngCho=ngs.filter(p=>p.kind==='cho'&&!p.done);
  const soXong=ngs.filter(p=>p.done).length;
  let h=`<div class="nohai" style="margin-top:4px">
    <div class="nomot ra"><div class="nonhan">↑ KHOẢN PHẢI TRẢ</div><div class="noso">${money(tot.no)}</div>
      <div class="noph">${ngNo.length} người · tiền sẽ ra</div></div>
    <div class="nomot vao"><div class="nonhan">↓ KHOẢN CHỜ THU</div><div class="noso">${money(tot.cho)}</div>
      <div class="noph">${ngCho.length} người · tiền sẽ vào</div></div></div>`;

  DB.debts.map(d=>({d,i:debtInfo(d),lv:dueLevel(debtInfo(d),d.kind==='cho')}))
    .filter(x=>x.lv.k==='over'||x.lv.k==='now'||x.lv.k==='soon'||x.lv.k==='qua')
    .sort((a,b)=>a.i.days-b.i.days)
    .forEach(x=>{h+=`<div class="al ${x.lv.cls==='red'?'red':'amber'}" style="margin-top:10px;border-radius:6px">
      <span>${esc(x.d.name)} — ${x.lv.txt}, ${x.d.kind==='cho'?(x.lv.k==='qua'?'còn chờ thu ':'chờ thu '):'phải trả '}${money(x.i.nextAmt)}</span></div>`;});

  const card=(d)=>{
    const i=debtInfo(d), lv=dueLevel(i,d.kind==='cho'), pct=i.total?Math.min(100,i.paid/i.total*100):0;
    const cho=d.kind==='cho';
    const col=cho?'var(--pos)':i.done?'var(--ink-3)':'var(--amber)';
    const phi=d.mode==='gop'?Math.max(0,i.total-(d.principal||0)):0;
    let x=`<div class="panel" style="padding:13px;margin-bottom:9px">
      <div class="cat-top"><span style="font-size:15px;font-weight:500">${esc(d.name)}</span>
        <span style="font-size:15px;font-weight:600;${cho?'color:var(--pos)':''}">${money(i.left)}</span></div>
      <div class="src-m" style="margin-top:3px">${cho?'Cho mượn':d.mode==='gop'?'Trả góp · kỳ '+i.kyDone+'/'+d.periods:'Vay cá nhân'}${
        d.mode==='gop'?' · gốc '+money(d.principal||0)+(phi?' + phí thu hộ '+money(phi):''):' · không phí'}</div>
      <div class="track" style="height:5px;margin:9px 0 7px"><i style="width:${pct}%;background:${gcA(col)}"></i></div>
      <div class="cat-meta"><span>Đã ${cho?'thu hồi':'thanh toán'} ${money(i.paid)} / ${money(i.total)}</span>
        <span class="${lv.cls==='red'?'over':''}">${i.done?'đã tất toán':i.nextDate?(d.mode==='gop'?'Kỳ kế tiếp ':d.kind==='cho'?'Hẹn thu ':'Đến hạn ')+i.nextDate.slice(8,10)+'/'+i.nextDate.slice(5,7)+(lv.k==='qua'?' · đã qua ngày hẹn':lv.k!=='far'?' · '+lv.txt:''):'Chưa xác định ngày'}</span></div>
      ${d.mode!=='gop'&&!i.done&&!d.due&&!(nF&&nF.id===d.id)?`<div class="han-thieu">
        Chưa có <b>${cho?'ngày dự kiến thu':'ngày dự kiến trả'}</b>${cho?' — có ngày thì app mới tính khoản này vào "Số tiền còn lại được dùng để chi".':'.'}
        <div class="han-in"><div class="han-o">${dtInput('han-'+d.id,'','toi')}</div>
          <button class="btn" onclick="luuHan('${d.id}')">Lưu</button></div>
        <div class="err" id="loi-han-${d.id}" hidden></div></div>`:''}
      <div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:10px;padding-top:9px;border-top:1px solid var(--line-2)">
        <button class="chk-btn" onclick="moNo('thu','${d.id}')">${cho?'Ghi thu hồi':'Ghi thanh toán'}</button>
        <button class="chk-btn" style="${debtPick===d.id?'font-weight:700;text-decoration:underline':''}" onclick="pickForDebt('${d.id}')">Đối chiếu</button>
        <button class="chk-btn" onclick="moNo('sua','${d.id}')">Sửa</button>
        <button class="chk-btn" style="color:var(--ink-3)" onclick="toggle('h_${d.id}')">Lịch sử</button>
        <button class="chk-btn" style="color:var(--brick);margin-left:auto" onclick="delDebt('${d.id}')">Xóa</button></div>`;
    if(nF&&nF.id===d.id)x+=formNo(d);
    if(debtPick===d.id){
      const cands=debtCandidates(d);
      x+=`<div class="ask" style="margin-top:9px">
        <div>Chọn giao dịch đã ghi trong sổ để tính vào khoản này — khỏi ghi thêm dòng mới làm đội chi phí.</div>
        <input class="rename" style="margin:9px 0 2px" value="${esc(debtPickQ)}" placeholder="Tìm theo nội dung hoặc số tiền" oninput="setDebtPickQ(this.value)">`;
      if(!cands.length)x+=`<div class="cat-meta" style="padding:8px 0"><span>không còn giao dịch ${cho?'tiền vào':'tiền ra'} nào chưa gán</span></div>`;
      cands.forEach(t=>{
        const khop=i.nextAmt&&Math.abs(t.a-i.nextAmt)<=Math.max(1000,i.nextAmt*0.02);
        x+=`<button class="src" style="width:100%;border:0;border-top:1px solid var(--line-2);text-align:left;padding:8px 0" onclick="linkTx('${d.id}','${t.id}')">
          <span style="min-width:0"><span class="src-n" style="font-size:13px">${ddmm(t.d)} · ${esc(t.n)}</span>
            <span class="src-m">${esc(labelOf(t.c))} · ${esc(srcOf(t.s).n)}${khop?' · khớp kỳ tới':''}</span></span>
          <span class="src-a">${money(t.a)}</span></button>`;});
      x+=`</div>`;
    }
    if(1){ x+='<div class="xow" data-xo="'+("h_"+d.id)+'" data-open="'+((open['h_'+d.id])?1:0)+'">';
      const ps=debtTxns(d.id).slice().sort((a,b)=>b.d.localeCompare(a.d));
      x+=ps.length?ps.map(pp=>`<div class="cat-meta" style="margin-top:7px">
          <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${ddmm(pp.d)} · ${esc(pp.n)}${pp.debt?'':' · tự nhận'}</span>
          <span style="display:flex;gap:9px;align-items:center;white-space:nowrap"><b>${money(pp.a)}</b>
          <button class="chk-btn" style="color:var(--ink-3)" onclick="unlinkDebt('${pp.id}')">gỡ</button></span></div>`).join('')
        :`<div class="cat-meta" style="margin-top:7px"><span>chưa có lần thanh toán nào</span></div>`;
      x+='</div>';
    }
    return x+`</div>`;
  };

  const theoHan=(a,b)=>(a.han||'9999').localeCompare(b.han||'9999');
  if(ngNo.length){ h+=`<h2>Nợ phải trả</h2>`; ngNo.slice().sort(theoHan).forEach(p=>h+=theNguoi(p,card)); }
  if(ngCho.length){ h+=`<h2>Nợ phải thu</h2>`; ngCho.slice().sort(theoHan).forEach(p=>h+=theNguoi(p,card)); }
  if(!DB.debts.length)h+=`<div class="sp"></div><div class="empty"><b>Chưa có khoản nào</b>Ghi một giao dịch nhóm Đi vay hoặc Cho mượn, app sẽ tự tạo khoản ở đây.</div>`;
  else if(!ngNo.length&&!ngCho.length)h+=`<div class="sp"></div><div class="empty"><b>Không còn khoản nào tồn đọng</b>Các khoản đã xong nằm trong Lịch sử.</div>`;
  h+=khoiSpl();
  const splXong=splDS().filter(x=>x.tra).length;
  if(soXong||splXong)h+=`<button class="ls2-bt" onclick="moLsNo()"><span>Lịch sử · ${[soXong?soXong+' người đã xong':'',splXong?splXong+' hóa đơn SPayLater':''].filter(Boolean).join(' · ')}</span><span>Xem ›</span></button>`;
  h+=`<div class="sp"></div>`+(nF&&nF.m==='moi'?`<div class="panel" style="padding:13px">${formNo(null)}</div>`
    :`<div class="nf-btns"><button class="btn ghost" onclick="moNo('moi','cho')">+ Cho mượn</button>
      <button class="btn ghost" onclick="moNo('moi','no')">+ Đi vay</button></div>`);
  if(msg)h+=`<div class="${msgType==='ok'?'ok':'err'}">${esc(msg)}</div>`;
  return h;
}

/* ---- Thẻ một người ở tab Nợ (Vy duyệt phác thảo 17/10/2026) ----
   Đóng: tên, số lần, ngày hẹn, tổng còn lại. Mở: từng lần mượn / trả theo ngày, số còn lại, các nút.
   Khóa người có dấu | và tên có dấu cách nên nút bấm dùng số thứ tự trong NGK (dựng lại mỗi lần vẽ). */
let NGK=[];
function theNguoi(p,card){
  const i=NGK.push(p.khoa)-1, k='ng_'+p.khoa, op=!!open[k], cho=p.kind==='cho', hn=iso(new Date());
  const gop=p.ds.find(d=>d.mode==='gop'), d0=p.mo[0]||p.ds[p.ds.length-1];
  let han, cls='ng-han';
  if(gop){const f=debtInfo(gop); han=f.nextDate?'kỳ tới '+ddmm(f.nextDate)+' · '+money(f.nextAmt):'';}
  else if(p.han){const L=cho?lichNg(p.khoa):null, nd=L?L.dot.length:0;
    han=p.han<hn?'đã qua ngày hẹn '+(cho?'thu ':'trả ')+ddmm(p.han)
      :nd>1?'hẹn thu '+nd+' đợt · đợt tới '+ddmm(p.han):'hẹn '+(cho?'thu ':'trả ')+ddmm(p.han);}
  else {han=cho?'chưa hẹn ngày thu':'chưa hẹn ngày trả'; cls='ng-han xam';}
  const sub=gop?'trả góp · kỳ '+debtInfo(gop).kyDone+'/'+(gop.periods||'')
    :(cho?'cho mượn ':'vay ')+p.ds.length+' lần'+(p.gd.length?' · '+(cho?'thu về ':'đã trả ')+p.gd.length+' lần':'');
  let x=`<div class="ng-the"><button class="ng-dau" onclick="moNg(${i})" aria-expanded="${op?'true':'false'}">
    <span class="ng-ten"><b>${esc(p.ten)}</b><small>${sub}</small>${han?`<span class="${cls}">${han}</span>`:''}</span>
    <span class="ng-so"><b class="${cho?'pos':'neg'}">${money(p.left)}</b><small>${cho?'còn chờ thu':'còn phải trả'}</small></span>
    <span class="ng-mui">${op?'▾':'▸'}</span></button>`;
  /* đang mở form (thu, sửa) hay đang đối chiếu một khoản của người này thì thẻ tự mở */
  const coForm=nF&&p.ds.some(d=>d.id===nF.id), dangThu=coForm&&nF.m==='thu', coPick=debtPick&&p.ds.some(d=>d.id===debtPick);
  const K=t=>open[t+'_'+p.khoa], hienK=K('ngk')||(coForm&&!dangThu)||coPick;
  if(!op&&!coForm&&!coPick)return x+'</div>';
  const ev=p.ds.map((d,j)=>({d:d.start||'',n:d.mode==='gop'?'Trả góp · tổng phải trả':j===0?(cho?'Cho mượn':'Vay'):(cho?'Cho mượn thêm':'Vay thêm'),
      a:debtInfo(d).total,ra:cho}))
    .concat(p.gd.map(t=>({d:t.d,n:cho?'Thu về':(gop?'Trả kỳ':'Trả'),a:-t.a,ra:!cho,nd:t.n})))
    .sort((a,b)=>a.d.localeCompare(b.d)||(b.a-a.a));
  x+=`<div class="ng-ds">${ev.map(e=>`<div class="ng-r"><span class="ng-d">${e.d?ddmm(e.d):''}</span><span>${e.n}</span>
      <span class="ng-a ${e.ra?'ra':'vao'}">${e.a<0?'−':''}${money(Math.abs(e.a))}</span></div>`).join('')}
    <div class="ng-con"><span>${cho?'Còn chờ thu':'Còn phải trả'}</span><span class="${cho?'pos':'neg'}">${money(p.left)}</span></div>`;
  {const L=cho&&!p.done?lichNg(p.khoa):null;
    if(L)x+=`<div class="ht-ds"><div class="ht-tl">Lịch hẹn thu</div>${L.dot.map(o=>`<div class="ht-dot">${o.con<=0
      ?`<span class="ht-xong">${ddmm(o.d)} · ${money(o.a)}</span><span class="ht-nho">đã thu đủ</span>`
      :o.thu>0?`<span class="ht-xong">${ddmm(o.d)} · ${money(o.a)}</span><span>đã thu ${money(o.thu)}<em>còn ${money(o.con)}</em></span>`
      :`<span>${ddmm(o.d)}</span><b>${money(o.a)}</b>`}</div>`).join('')}</div>`;}
  if(dangThu&&!hienK)x+=formNo(DB.debts.find(d=>d.id===nF.id));
  x+=`<div class="ng-nut"><button onclick="moNo('thu','${d0.id}')">${cho?'Ghi thu về':'Ghi trả'}</button>
      ${gop?'':`<button onclick="themNguoi(${i})">${cho?'Cho mượn thêm':'Vay thêm'}</button>
      <button onclick="tgNg(${i},'nh')">${cho?'Hẹn ngày thu':'Hẹn ngày trả'}</button>`}
      <button onclick="tgNg(${i},'ns')">Sửa tên · gộp</button>
      ${cho||gop?'':`<button onclick="quyHoa(${i})">Đây là tiền quỹ PCN</button>`}
      <button onclick="tgNg(${i},'ngk')">${hienK?'Ẩn từng khoản':'Từng khoản'}</button></div>`;
  if(K('nh')&&cho)x+=formLich(i,p);
  else if(K('nh'))x+=`<div class="ng-form"><div class="cat-meta" style="margin-bottom:5px"><span>${cho?'Ngày hẹn thu':'Ngày hẹn trả'} — áp cho mọi lần còn dở</span></div>
      ${dtInput('hanng-'+i,p.han||'','toi')}<div class="err" id="loi-hanng-${i}" hidden></div>
      <button class="btn" style="margin-top:8px" onclick="luuHanNg(${i})">Lưu ngày hẹn</button></div>`;
  if(K('ns')){const khac=nguoiNo().filter(q=>q.kind===p.kind&&q.khoa!==p.khoa);
    x+=`<div class="ng-form"><div class="cat-meta" style="margin-bottom:5px"><span>Tên người</span></div>
      <input class="rename" id="ngten-${i}" value="${esc(p.ten)}" style="margin-top:0">
      <button class="btn" style="margin-top:8px" onclick="luuTenNg(${i})">Lưu tên</button>
      ${khac.length?`<div class="cat-meta" style="margin:12px 0 5px"><span>Hoặc gộp vào người khác (cùng một người, ghi hai tên):</span></div>
        <div class="lo-day">${khac.map(q=>{const j=NGK.push(q.khoa)-1;return `<button class="lo-c" onclick="gopNguoi(${i},${j})">Gộp vào ${esc(q.ten)} <small>${money(q.left)}</small></button>`;}).join('')}</div>`:''}</div>`;}
  if(hienK)x+=`<div class="ng-khoan">${p.ds.map(d=>card(d)).join('')}</div>`;
  return x+'</div></div>';
}
const ngCuaI=i=>(DB.debts||[]).filter(d=>ngKhoa(d)===NGK[i]);
function tgNg(i,t){const k=t+'_'+NGK[i]; if(open[k])delete open[k]; else open[k]=1; if(t==='nh')htF=null; render();}
function moNg(i){const k='ng_'+NGK[i]; if(open[k])delete open[k]; else open[k]=1; render();}
function luuHanNg(i){
  const h=dtRead(nfv('hanng-'+i),'toi');
  if(!h){loiO('loi-hanng-'+i,h===''?'Chưa gõ ngày.':'Ngày chưa đúng — gõ dạng dd/mm/yy.');return;}
  ngCuaI(i).filter(d=>d.mode!=='gop'&&!debtInfo(d).done).forEach(d=>{d.due=h;});
  delete open['nh_'+NGK[i]]; save(); flash('Đã đặt ngày hẹn '+vnd(h)+'.','ok');
}
/* ---- bảng sửa lịch hẹn thu nhiều đợt. Chữ đang gõ giữ trong htF để thêm / bớt đợt không mất ---- */
let htF=null;
function formLich(i,p){
  if(!htF||htF.khoa!==p.khoa){const L=lichNg(p.khoa);
    htF={khoa:p.khoa,dot:L?L.dot.filter(o=>o.con>0).map(o=>({d:vnd(o.d),a:money(o.con)})):[{d:p.han?vnd(p.han):'',a:money(p.left)}]};}
  return `<div class="ng-form ht-hop">
    ${htF.dot.length?'<div class="ht-dau"><span>Ngày hẹn</span><span>Số tiền</span><span></span></div>':''}
    ${htF.dot.map((o,r)=>`<div class="ht-r">
      <input class="dt" id="htd-${r}" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="dd/mm/yy" data-huong="toi" value="${esc(o.d)}" oninput="dtGo(this,event);htSua(${r},'d',this.value)" aria-label="Ngày hẹn đợt ${r+1}">
      <input id="hta-${r}" inputmode="numeric" autocomplete="off" placeholder="số tiền" value="${esc(o.a)}" oninput="this.value=fmtTien(this.value);htSua(${r},'a',this.value)" aria-label="Số tiền đợt ${r+1}">
      <button onclick="htXoa(${r})" aria-label="Bỏ đợt ${r+1}">✕</button></div>`).join('')}
    <button class="ht-them" onclick="htThem()">+ Thêm đợt</button>
    <div class="ht-cong" id="ht-cong">${htCong(p.left)}</div>
    <div class="err" id="loi-ht" hidden></div>
    <button class="btn" style="margin-top:10px" onclick="luuLich(${i})">Lưu lịch hẹn</button></div>`;
}
function htCong(left){
  const s=htF.dot.reduce((t,o)=>t+(parseAmt(o.a)||0),0);
  return '<span>Cộng các đợt</span><b class="'+(s>left?'am':s<left?'ht-thieu':'')+'">'+money(s)+' / '+money(left)+' còn chờ thu'
    +(s===left?' ✓':s<left?' · còn '+money(left-s)+' chưa hẹn':' · nhiều hơn '+money(s-left))+'</b>';
}
const htLeft=()=>nguoiNo().find(q=>q.khoa===htF.khoa).left;
function htSua(r,f,v){htF.dot[r][f]=v; const e=document.getElementById('ht-cong'); if(e)e.innerHTML=htCong(htLeft());}
function htThem(){htF.dot.push({d:'',a:''});render();}
function htXoa(r){htF.dot.splice(r,1);render();}
function luuLich(i){
  const khoa=NGK[i], left=htLeft(), dot=[];
  for(let r=0;r<htF.dot.length;r++){const o=htF.dot[r], d=dtRead(o.d,'toi'), a=parseAmt(o.a);
    if(!d){loiO('loi-ht','Đợt '+(r+1)+': '+(d===''?'chưa gõ ngày.':'ngày chưa đúng — gõ dạng dd/mm/yy.'));return;}
    if(!a||isNaN(a)){loiO('loi-ht','Đợt '+(r+1)+': chưa có số tiền.');return;}
    dot.push({d,a:Math.round(a)});}
  const s=dot.reduce((t,o)=>t+o.a,0);
  if(s>left){loiO('loi-ht','Cộng các đợt '+money(s)+' nhiều hơn số còn chờ thu '+money(left)+'.');return;}
  dot.sort((a,b)=>a.d.localeCompare(b.d)); DB.lichThu=DB.lichThu||{};
  const mo=ngCuaI(i).filter(d=>d.mode!=='gop'&&!debtInfo(d).done);
  if(dot.length){DB.lichThu[khoa]={goc:thuCuaNg(khoa),dot}; mo.forEach(d=>{d.due=dot[0].d;});}
  else{delete DB.lichThu[khoa]; mo.forEach(d=>{delete d.due;});}
  htF=null; delete open['nh_'+khoa]; save();
  flash(dot.length?'Đã lưu lịch hẹn thu '+dot.length+' đợt.':'Đã bỏ lịch hẹn thu.','ok');
}
/* đổi tên / gộp người thì khóa người đổi — lịch hẹn thu đi theo khóa mới.
   goc cộng thêm phần đã thu của người được gộp vào, để tiền cũ không bị tính là thu theo lịch */
function doiKhoaLich(cu,moi){
  const T=DB.lichThu; if(!T||!T[cu]||cu===moi)return;
  const thuMoi=thuCuaNg(moi);
  if(T[moi])T[moi].goc=(T[moi].goc||0)+thuCuaNg(cu);
  else T[moi]=Object.assign({},T[cu],{goc:(T[cu].goc||0)+thuMoi});
  delete T[cu];
}
function luuTenNg(i){
  const nm=nfv('ngten-'+i).trim().slice(0,40); if(!nm){flash('Chưa ghi tên.','err');return;}
  const cu=NGK[i], ds=ngCuaI(i), moi=ds.length?(ds[0].kind==='cho'?'cho':'no')+'|'+nm:cu;
  if(DB.lichThu&&DB.lichThu[cu])doiKhoaLich(cu,moi);
  else if(DB.lichThu&&DB.lichThu[moi]&&moi!==cu)DB.lichThu[moi].goc=(DB.lichThu[moi].goc||0)+thuCuaNg(cu);
  ds.forEach(d=>{d.nguoi=nm;}); delete open['ns_'+cu]; save(); flash('Đã đổi tên thành "'+nm+'".','ok');
}
function gopNguoi(i,j){
  const dich=(DB.debts||[]).find(d=>ngKhoa(d)===NGK[j]); if(!dich)return;
  const ten=ngOf(dich), ds=ngCuaI(i);
  if(!confirm('Gộp '+ds.length+' khoản của "'+ngOf(ds[0])+'" vào "'+ten+'"? Hai tên sẽ thành một người.'))return;
  if(DB.lichThu&&DB.lichThu[NGK[i]])doiKhoaLich(NGK[i],NGK[j]);
  else if(DB.lichThu&&DB.lichThu[NGK[j]])DB.lichThu[NGK[j]].goc=(DB.lichThu[NGK[j]].goc||0)+thuCuaNg(NGK[i]);
  ds.forEach(d=>{d.nguoi=ten;}); open['ng_'+ngKhoa(dich)]=1; save(); flash('Đã gộp vào "'+ten+'".','ok');
}
/* "Cho mượn thêm" / "Vay thêm": sang Ghi tay, chọn sẵn nhóm và người — tiền thật đi qua giao dịch */
function themNguoi(i){
  const d=ngCuaI(i)[0]; if(!d)return;
  _mt=d.kind==='cho'?'chi':'thu'; manualCode=d.kind==='cho'?'muon':'divay';
  mNhap=Object.assign({},mNhap,{ng:NGK[i],n:(d.kind==='cho'?'Cho ':'Vay ')+ngOf(d)+' thêm'}); go('add');
}
/* ---- Lịch sử nợ: màn riêng, chỉ mở khi Vy bấm (Vy duyệt phác thảo 11/10/2026) ---- */
function moLsNo(){open.lsNo=1;render();}
function dongLsNo(){delete open.lsNo;render();}
function vLsNo(){
  /* theo NGƯỜI (Vy 17/10/2026): chỉ người đã xong hết; người còn dở thì từng lần đã xong nằm trong thẻ của họ */
  const xong=nguoiNo().filter(p=>p.done);
  const nhom=k=>xong.filter(p=>p.kind===k).map(p=>Object.assign(p,{ngay:p.gd.length?p.gd[p.gd.length-1].d:''}))
    .sort((a,b)=>b.ngay.localeCompare(a.ngay));
  const R=p=>{const i=NGK.push(p.khoa)-1, op=!!open['ng_'+p.khoa], cho=p.kind==='cho', gop=p.ds.find(d=>d.mode==='gop');
    return `<button class="ls2-r" onclick="moNg(${i})" aria-expanded="${op?'true':'false'}">
      <div><div class="ls2-n">${esc(p.ten)}</div><div class="ls2-m">${gop?'trả góp '+(gop.periods||'')+' kỳ'
        :(cho?'cho mượn ':'vay ')+p.ds.length+' lần'}${p.gd.length>1?' · '+(cho?'thu ':'trả ')+p.gd.length+' lần':''}</div></div>
      <div class="ls2-a">${money(p.total)}<small>${cho?'thu đủ':'xong'}${p.ngay?' '+ddmm(p.ngay):''}</small></div></button>`
      +(op?`<div class="ls2-ct">${p.ds.map(d=>`<div><span>${d.start?ddmm(d.start):''} · ${cho?'cho mượn':'vay'}</span><b>${money(debtInfo(d).total)}</b></div>`).join('')}
        ${p.gd.map(t=>`<div><span>${ddmm(t.d)} · ${esc(t.n)}</span><b>−${money(t.a)}</b></div>`).join('')}</div>`:'');};
  const khoi=(k,nhan,cls)=>{const ds=nhom(k); if(!ds.length)return '';
    return `<div class="nohd ${cls} ls2-hd"><i></i><span>${nhan}</span><span style="margin-left:auto;font-weight:700">${money(ds.reduce((s,p)=>s+p.total,0))}</span></div>
      <div class="panel ls2-ds">${ds.map(R).join('')}</div>`;};
  return `<div class="ls2-dau"><h3>Khoản nợ đã xong</h3><button onclick="dongLsNo()" aria-label="Đóng">✕</button></div>
    ${khoi('no','↑ ĐÃ TRẢ XONG','ra')}${khoi('cho','↓ ĐÃ THU ĐỦ','vao')}${splLichSu()}
    ${xong.length?'<div class="stack-note" style="margin-top:10px"><span>Chạm một người để xem từng lần mượn và trả / thu.</span></div>'
      :splDS().some(x=>x.tra)?'':'<div class="empty"><b>Chưa có người nào xong</b></div>'}`;
}
/* hóa đơn SPayLater đã trả: nằm ở Lịch sử (Vy 27/11/2026), mới nhất lên đầu, chạm để xem từng món */
function splLichSu(){
  const ds=splDS().filter(x=>x.tra).sort((a,b)=>b.k.localeCompare(a.k)); if(!ds.length)return '';
  const mon=m=>'<div class="c3-r"><span class="c3-n sm-wrap">'+esc(m.n)+'<small class="sm-c">'+(m.c?esc(labelOf(m.c)):'')+(m.gop?' · góp '+esc(m.gop):'')+'</small></span><b>'+money(m.a)+'</b></div>';
  return `<div class="nohd ra ls2-hd"><i></i><span>SPAYLATER ĐÃ TRẢ</span><span style="margin-left:auto;font-weight:700">${money(ds.reduce((s,x)=>s+x.tong,0))}</span></div>
    <div class="panel"><div class="tk-bang">${ds.map(x=>ctX('spx'+x.k,'',splTen(x.k),x.tong,'trả '+ddmm(x.tra.d)+' · '+x.mon.length+' món',x.mon.map(mon).join(''))).join('')}</div></div>`;
}
/* bảng chọn nhóm hai bước, có hàng hay dùng và ô lọc */
let picker=null;
function openPicker(mode,ref,kind){ ghiNeo(mode==='pending'?'rev-'+ref:''); picker={mode,ref,kind:kind||'chi',g:'',q:''}; render(); }
function closePicker(){ picker=null; render(); }
function pickerStep(g){ picker.g=g; render(); }
function pickerQ(v){ picker.q=v; render(); const e=document.getElementById('pk-q'); if(e){e.focus(); try{e.setSelectionRange(v.length,v.length);}catch(_){}} }
function pickCode(code,mtId){
  const pk=picker; picker=null;
  {const t=gdCua(pk.mode,pk.ref); if(t){ if(t.t==='chi'){if(mtId)t.mt=mtId; else if(String(code).slice(0,3)!=='mv_')delete t.mt;}   /* chọn nhóm thường: thôi là góp mục tiêu */
    delete QCH[pk.mode==='pending'?'p'+pk.ref:String(pk.ref)]; delete t.zq;   /* chọn nhóm: thôi là tiền quỹ */
    if(t.qn){const cu=quyVe(t); if(pk.mode==='pending')pending[+pk.ref]=cu; else DB.txns=DB.txns.map(x=>x===t?cu:x);}}}
  if(pk.mode==='pending')setCat(pk.ref,code);
  else if(pk.mode==='txn'){if(code.slice(0,3)==='mv_'){render();doiMvL(pk.ref,code.slice(3));}else reCat(pk.ref,code);}
  else if(pk.mode==='fixedL')fxDoiMuc(pk.ref,code);
  else if(pk.mode==='manual'){manualCode=code;render();}
  else if(pk.mode==='fixed'){fxCode=code;render();}
  else if(pk.mode==='split'){if(splitting&&splitting.rows[pk.ref])splitting.rows[pk.ref].code=code;render();}
  else if(pk.mode==='ungbo'){ungBoC[pk.ref]=code;render();}
  else if(pk.mode==='mvve'){mvVeC[pk.ref]=code;render();}
}
/* mã hay dùng: đếm 3 tháng gần nhất */
function topCodes(kind){
  const cnt={}, lim=new Date(); lim.setMonth(lim.getMonth()-3);
  DB.txns.forEach(t=>{
    if(t.t!==kind||!t.c)return;
    if(new Date(t.d+'T00:00')<lim)return;
    cnt[t.c]=(cnt[t.c]||0)+1;
  });
  return Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,4).map(x=>x[0]);
}
function vPicker(){
  const pk=picker, gs=GROUPS.filter(g=>g.k===pk.kind);
  let h=`<h2>Chọn nhóm</h2>`;
  if(!pk.g&&!pk.q){const t=gdCua(pk.mode,pk.ref), cho=pk.mode==='pending', ma=cho?'p'+pk.ref:String(pk.ref);
    const s=!t||(t.t!=='thu'&&t.t!=='chi')?'':t.qn?'<button class="chip pk-quy" disabled>Đang là: '+esc(quyNhan(t))+'</button><span class="qf-lngoi pk-goi">Chọn một nhóm bên dưới thì khoản này không còn là tiền quỹ.</span>'
      :coQuy(t,cho)?'<button class="chip pk-quy" onclick="pkQuy(\''+ma+'\')">'+(t.t==='thu'?'Tiền góp quỹ phòng':'Trả lại tiền quỹ phòng')+'</button>':'';
    /* quỹ phòng và góp mục tiêu là tag ngoài ô nhóm (Vy 29/12/2026): bảng chỉ còn báo khi khoản đang là tiền quỹ */
    if(s&&t.qn)h+='<div style="margin:0 0 14px">'+s+'</div>';}
  if(!pk.g){
    const q=noAccent(pk.q||'');
    if(q){
      const hits=[];
      gs.forEach(g=>{ if(noAccent(g.n).indexOf(q)>=0)hits.push([g.id,g.n,g.c]);
        g.subs.forEach(([c2,n2])=>{ if(noAccent(n2).indexOf(q)>=0)hits.push([c2,g.n+' › '+n2,g.c]); }); });
      h+=`<input id="pk-q" class="rename" style="margin:0 0 10px" value="${esc(pk.q)}" placeholder="Gõ để lọc" oninput="pickerQ(this.value)">
        <div class="panel">`+(hits.length?hits.map(([c2,n2,col])=>
        `<button class="src" style="width:100%;border:0;text-align:left" onclick="pickCode('${c2}')">
          <span><span class="spine" style="background:${gcA(col)};height:14px;display:inline-block;margin-right:8px"></span>${esc(n2)}</span></button>`).join('')
        :`<div class="empty">Không có mục nào khớp</div>`)+`</div>`;
    }else{
      const top=topCodes(pk.kind);
      /* màn tách nhiều mục: mục đặc biệt đứng đầu */
      const dac=pk.mode!=='split'?[]:pk.kind==='chi'?[['muon_ung','Ứng trước · chờ nhận lại']]
        :splitting&&splitting.s!=='tm'?[[SP_DOI,'Đổi tiền mặt']]:[];
      if(dac.length)h+=`<div class="stack-note"><span>MỤC ĐẶC BIỆT KHI TÁCH</span></div><div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 14px">`
        +dac.map(([c2,n2])=>`<button class="chip" style="margin-top:0" onclick="pickCode('${c2}')">${esc(n2)}</button>`).join('')+`</div>`;
      const pkT=pk.mode==='pending'?pending&&pending[pk.ref]:pk.mode==='txn'?DB.txns.find(x=>String(x.id)===String(pk.ref)&&coMvL(x)):null;
      if(pkT){const nha=cnNha(pkT), vao=pk.kind==='thu';
        h+='<div class="stack-note"><span>CHUYỂN GIỮA CÁC NGUỒN CỦA VY</span></div><div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 14px">'
          +SRC.filter(x=>x.id!==nha&&x.id!=='bidv').map(x=>'<button class="chip" style="margin-top:0" onclick="pickCode(\'mv_'+x.id+'\')">'+(vao?'Rút từ ':'Chuyển sang ')+x.n+'</button>').join('')+'</div>';}
      if(top.length){
        h+=`<div class="stack-note"><span>HAY DÙNG</span></div><div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 14px">`
          +top.map(c2=>`<button class="chip" style="margin-top:0;background:var(--tintb);border-color:var(--tintbd);color:var(--tinttx)" onclick="pickCode('${c2}')">${esc(labelOf(c2))}</button>`).join('')+`</div>`;
      }
      h+=`<input id="pk-q" class="rename" style="margin:0 0 10px" placeholder="Gõ để lọc" oninput="pickerQ(this.value)">
        <div class="grid3">`+gs.map(g=>
        `<button class="gtile" style="border-left-color:${gcA(g.c)}" onclick="${g.subs.length?`pickerStep('${g.id}')`:`pickCode('${g.id}')`}">${esc(g.sn||g.n)}</button>`).join('')+`</div>`;
    }
  }else{
    const g=groupOf(pk.g);
    h+=`<div class="stack-note" style="margin-bottom:10px"><span>
      <button style="background:none;border:0;padding:0;color:var(--jade);font-weight:600;font-size:12.5px" onclick="pickerStep('')">‹ tất cả nhóm</button>
      · ${esc(g.n)}</span></div><div class="panel">`
      +`<button class="src" style="width:100%;border:0;text-align:left;background:var(--tintb)" onclick="pickCode('${g.id}')"><span>${esc(g.n)}</span></button>`
      +g.subs.map(([c2,n2])=>`<button class="src" style="width:100%;border:0;text-align:left" onclick="pickCode('${c2}')"><span>${esc(n2)}</span></button>`).join('')
      +`</div>`;
  }
  return h+`<div class="sp"></div><button class="btn ghost" onclick="closePicker()">Hủy</button>`;
}
/* nút mở bảng chọn, thay cho thẻ select cũ */
function catBtn(val,kind,mode,ref){
  const t=gdCua(mode,ref), ma=mode==='pending'?'p'+ref:String(ref);
  /* đã là tiền quỹ: chỉ nút tiền quỹ; đã chọn nhóm: chỉ nút nhóm; chưa chọn gì: cả hai (Vy duyệt phác thảo 50, 27/12/2026) */
  /* TAG ngoài ô nhóm, luôn có khi dùng được (Vy duyệt phác thảo 57, 29/12/2026): góp mục tiêu xanh dương · tiền quỹ phòng tím ·
     tiền mua hộ xanh ngọc (khoản chi từ MB). Đã chọn một tag thì chỉ còn tag đó. Bảng Chọn nhóm không còn hai khối này. */
  const mtgMo="event.stopPropagation();QF={loai:'mtg',mode:'"+mode+"',ref:'"+ref+"'};qfVe()";
  if(laMhChi(t))return '<div class="qp-hang" onclick="event.stopPropagation()"><button class="tg tg-mh on" onclick="QF={loai:\'mhc\',mode:\''+mode+'\',ref:\''+ref+'\'};qfVe()">Mua hộ: '+esc(tenMh(t))+'</button><span class="tg-ghi">không tính vào thu, chi</span></div>';
  if(t&&t.t==='chi'&&t.mt&&!t.qn)return '<div class="qp-hang" onclick="event.stopPropagation()"><button class="tg tg-mt on" onclick="'+mtgMo+'">Góp: '+esc(tenMT(t.mt))+'</button><span class="tg-ghi">'+esc(labelOf(t.c))+' · không tính vào hạn mức</span></div>';
  if(t&&t.qn)return `<div class="qp-hang" onclick="event.stopPropagation()"><button class="tg tg-quy on" onclick="openPicker('${mode}','${ref}','${kind}')">${esc(quyNhan(t))}</button></div>`;
  if(t&&t.zq)return '<span class="pill quy">Chi quỹ phòng</span>'+zpmO(t,mode,ref);
  const tags=[], cho=mode==='pending', qk='q'+ma;
  const quy=t&&(mode==='txn'||cho)&&quyGd(ma)&&coQuy(t,cho);
  /* khoản đã lưu ghi Thu khác chung chung mà có thể là tiền quỹ: vẫn ghi "chọn nhóm" màu vàng (như phác thảo 40) */
  const chua=!val||(!cho&&val==='tkhac'&&quy);
  const nhom=`<button class="pill ${chua?'need':''}" style="max-width:100%;text-align:left" onclick="event.stopPropagation();openPicker('${mode}','${ref}','${kind}')">${esc(chua?'chọn nhóm':labelOf(val))} ▾</button>`;
  if(t&&t.t==='chi'&&t.s==='mb'&&mhMv().some(m=>!mhTra(m)))tags.push('<button class="tg tg-mh" onclick="event.stopPropagation();QF={loai:\'mhc\',mode:\''+mode+'\',ref:\''+ref+'\'};qfVe()">tiền mua hộ</button>');
  if(coMTp(t))tags.push('<button class="tg tg-mt" onclick="'+mtgMo+'">góp mục tiêu</button>');
  /* khung quỹ luôn vẽ sẵn (đóng): lúc vẽ nó chọn sẵn người góp — tag chỉ mở / đóng khung, như nút tím cũ */
  if(quy)tags.push('<button class="tg tg-quy'+(open[qk]?' on':'')+'" onclick="event.stopPropagation();this.classList.toggle(\'on\');toggle(\''+qk+'\')">'+(t.t==='thu'?'tiền góp quỹ phòng':'trả lại tiền quỹ')+'</button>');
  const hang='<div class="tg-ds" onclick="event.stopPropagation()">'+nhom+tags.join('')+'</div>';
  if(quy)return '<div onclick="event.stopPropagation()">'+hang+'<div class="xow" data-xo="'+qk+'" data-open="'+(open[qk]?1:0)+'"><div id="kq-'+ma+'">'+quyKhung(quyGd(ma),ma)+'</div></div></div>'+zpmO(t,mode,ref);
  return (tags.length?hang:nhom)+zpmO(t,mode,ref);
}

/* những việc cần Vy để mắt, gom lên đầu Tổng quan */
/* ---- Nhắc ghi sổ ----
   Đếm từ HÔM QUA lùi dần xem có bao nhiêu ngày liên tiếp sổ không có giao dịch nào.
   Ngày nào Vy đã bấm "không phát sinh giao dịch" thì bỏ qua nhưng vẫn đếm tiếp về trước.
   Dừng khi gặp ngày có giao dịch, hoặc khi lùi quá ngày ghi chép đầu tiên của sổ.

   "Lần cuối cập nhật" lấy từ id giao dịch: id sinh bằng Date.now()+Math.random() nên
   nó đã sẵn là mốc thời gian lúc bấm Lưu. Giao dịch nào có id không phải mốc thời gian
   (sổ cũ, dữ liệu nhập từ nơi khác) thì bỏ qua, khi đó chỉ hiện ngày chứ không có giờ. */
function chuaGhiSo(){
  if('cgs' in _memo)return _memo.cgs;
  if(!DB.txns.length)return _memo.cgs=null;
  const dau=ngayBatDau(); if(!dau)return _memo.cgs=null;
  const co={}; DB.txns.forEach(t=>{if(t.d)co[t.d]=1;});
  const daOK=DB.ngayOK||{};
  const now=new Date(), trong=[];
  for(let i=1;i<=60;i++){
    const k=iso(new Date(now.getFullYear(),now.getMonth(),now.getDate()-i));
    if(k<dau)break;
    if(co[k])break;
    if(!daOK[k])trong.push(k);
  }
  if(!trong.length)return _memo.cgs=null;
  /* lần cuối bấm Lưu — suy từ id, chỉ nhận mốc thời gian hợp lý */
  let ms=0; const gioHan=Date.now();
  DB.txns.forEach(t=>{const v=Math.floor(Number(t.id));
    if(v>15e11&&v<=gioHan&&v>ms)ms=v;});
  let lanCuoi='';
  if(ms){const z=new Date(ms);
    lanCuoi=String(z.getDate()).padStart(2,'0')+'/'+String(z.getMonth()+1).padStart(2,'0')
      +' '+String(z.getHours()).padStart(2,'0')+':'+String(z.getMinutes()).padStart(2,'0');}
  else{const dc=DB.txns.map(t=>t.d).filter(Boolean).sort().pop(); if(dc)lanCuoi=ddmm(dc);}
  return _memo.cgs={trong,so:trong.length,lanCuoi,coGio:!!ms};
}
/* Vy xác nhận mấy ngày đó thật sự không tiêu gì — thôi không nhắc nữa */
function ngayKhongTieu(){
  const g=chuaGhiSo(); if(!g)return;
  DB.ngayOK=Object.assign({},DB.ngayOK||{});
  g.trong.forEach(k=>{DB.ngayOK[k]=1;});
  save(); render();
}
/* Khối nhắc ghi sổ — để riêng chứ không nhét vào dãy cảnh báo, vì câu dài hơn một dòng
   và nó cần tới hai nút bấm. */
/* ---- Chốt sổ tháng (v=9, Vy duyệt 28/09/2026) ----
   Hiện từ NGÀY 1 tháng sau, không phải ngày cuối tháng — chốt lúc sáng ngày 30 thì bữa tối
   ngày 30 rơi ra ngoài. Chỉ nhắc tháng LIỀN TRƯỚC. Không có nút "để sau".
   Ba điều app tự kiểm: (1) ngày nào cũng có giao dịch hoặc đã xác nhận không tiêu,
   (2) giao dịch nào cũng có nhóm, (3) chuỗi số dư BIDV không còn chỗ đứt chưa xử lý.
   Đạt đủ mới tới bước Vy xác nhận ba số dư cuối ngày cuối tháng. Chốt rồi mà thêm/sửa/xóa
   giao dịch tháng đó thì hoiChot() hỏi lại; Vy xác nhận thì DB.chot[tháng] đi theo số mới và
   việc đó thành một lần chốt mới — xem "Sửa sau khi chốt + lịch sử chốt" bên dưới. */
function chotCan(){
  const now=new Date(), tr=new Date(now.getFullYear(),now.getMonth()-1,1), k=ym(tr);
  const mk='chot'+k; if(mk in _memo)return _memo[mk];
  const dau=ngayBatDau();
  if(!dau||dau.slice(0,7)>k||(DB.chot||{})[k])return _memo[mk]=null;
  const co={}; DB.txns.forEach(t=>{if(t.d)co[t.d]=1;});
  const daOK=DB.ngayOK||{}, trong=[];
  for(let i=1;i<=daysIn(tr);i++){
    const d=iso(new Date(tr.getFullYear(),tr.getMonth(),i));
    if(d>=dau&&!co[d]&&!daOK[d])trong.push(d);
  }
  const l=monthTx(tr);
  const thieuNhom=l.filter(t=>(t.t==='chi'||t.t==='thu')&&!t.c).length;
  const dut=chainGaps().filter(g=>g.d.slice(0,7)===k&&!g.ok&&!g.mirror);
  const daOKChuoi=chainGaps().filter(g=>g.d.slice(0,7)===k&&g.ok);
  const bs=balSrcAt(tr);
  return _memo[mk]={k,thang:tr,trong,soGD:l.length,thieuNhom,dut,daOKChuoi,bs,
    tong:(bs.bidv||0)+(bs.vi||0)+(bs.tm||0),cuoi:iso(new Date(tr.getFullYear(),tr.getMonth()+1,0)),
    du:!trong.length&&!thieuNhom&&!dut.length};
}
/* Vy bấm Khớp / Lệch cho từng nguồn — chỉ giữ trong phiên, chưa ghi vào sổ cho tới khi chốt */
let chotXN={}, chotThat={};
function khongTieu(d){DB.ngayOK=Object.assign({},DB.ngayOK||{});DB.ngayOK[d]=1;save();render();}
function chotKhop(s,v){chotXN[s]=v;if(v==='y'){delete chotThat[s];const c=chotCan();chotXNB[s]=c?c.bs[s]||0:0;}render();}
function chotNhapThat(s,el){chotThat[s]=el.value;giuChot();
  /* chỉ cập nhật dòng lệch tại chỗ, không vẽ lại — vẽ lại thì mất con trỏ trong ô */
  const c=chotCan(), a=parseAmt(el.value), o=document.getElementById('chot-lech-'+s); if(!c||!o)return;
  o.innerHTML=isNaN(a)?'':chotLechTxt(a-(c.bs[s]||0));}
function chotLechTxt(k){
  if(!k)return 'Khớp rồi — bấm "Khớp" ở trên.';
  return 'Lệch <b>'+money(Math.abs(k))+'</b> — '+(k<0
    ?'app tính NHIỀU hơn tiền thật, nghĩa là có khoản chi chưa ghi.'
    :'app tính ÍT hơn tiền thật, nghĩa là có khoản thu chưa ghi.');}
/* ghi phần lệch thành một dòng điều chỉnh có tên rõ ràng, ngày cuối tháng — chỗ lệch không bị giấu */
function chotDieuChinh(s){
  const c=chotCan(); if(!c)return;
  const a=parseAmt(chotThat[s]||''); if(isNaN(a)){flash('Chưa gõ số tiền thật.','err');return;}
  const k=a-(c.bs[s]||0); if(!k){chotKhop(s,'y');return;}
  DB.txns.push({id:idMoi(),d:c.cuoi,t:'dc',s,a:Math.abs(k),dir:k<0?'-':'+',
    n:'Điều chỉnh khi chốt sổ '+MONTH(c.thang.getMonth()).toLowerCase()});
  chotXN[s]='y'; chotXNB[s]=a; delete chotThat[s]; save(); flash('Đã ghi điều chỉnh '+(k<0?'−':'+')+money(Math.abs(k))+'.','ok');
}
function chotSo(){
  const c=chotCan(); if(!c||!c.du)return;
  if(SRC.some(x=>chotXN[x.id]!=='y'))return;
  const tk=ctkKetQua(c); if(!tk||tk.vuot)return;
  if(!vhXong(c.thang))return;
  /* bước 5: phần bù thành các khoản bù trừ của tháng chốt (DB.offsets) — "bù trong tháng vượt thì khỏi trừ tháng sau" */
  const vq=vhNhom(c.thang), vuotGhi={};
  vq.vuot.forEach(g=>{const ch=vhChon[g.id]||{}; vuotGhi[g.id]=ch.k==='bu'?'bu':'tru';
    if(ch.k==='bu')Object.entries(ch.ds||{}).forEach(([tu,a])=>{if(a>0)DB.offsets=(DB.offsets||[]).concat([{m:c.k,from:tu,to:g.id,a}]);});});
  DB.chot=Object.assign({},DB.chot||{});
  const b={luc:Date.now(),tong:c.tong}; SRC.forEach(x=>{b[x.id]=c.bs[x.id]||0;});
  /* tk = số Vy hẹn chuyển vào tiết kiệm lúc chốt, từng nguồn. KHÔNG phải giao dịch: tiền thật đi
     ngày nào thì ghi ngày đó (Vy 27/11/2026). Trường tùy chọn — bản chốt cũ không có thì coi như chưa hẹn. */
  DB.chot[c.k]=Object.assign({},b,{goc:Object.assign({},b),tk:{ds:tk.ds,tong:tk.tong}},vq.vuot.length?{vuot:vuotGhi}:{});
  chotXN={}; chotXNB={}; chotThat={}; ctkDS=[{a:null,s:'bidv'}]; ctkKhong=false; vhChon={};
  save(); flash('Đã chốt sổ '+MONTH(c.thang.getMonth()).toLowerCase()+'.','ok');
}
/* ---- bước 5 của chốt sổ: nhóm vượt hạn mức (Vy duyệt phác thảo đợt 11/11b, 01/12/2026) ----
   Nhóm vượt = chi > hạn mức còn dùng được (avail), và nhóm có hạn mức hoặc cố định (đúng điều kiện của noVuot).
   Nhóm còn dư = avail > chi. Vy chọn từng nhóm vượt: "Bù" (gõ số lấy từ từng nhóm còn dư — không quá phần dư,
   không quá phần vượt, bù một phần cũng được) hoặc "Trừ hết vào tháng sau". Phần chưa bù trừ vào hạn mức tháng sau
   theo noVuot/truVuot như cũ; trừ không hết thì dồn tiếp. Xem trước tính thử bằng đúng hai hàm đó. */
let vhChon={};   /* id nhóm vượt → {k:'bu'|'tru', ds:{id nhóm còn dư: số tiền}} */
function vhNhom(d){
  const vuot=[], du=[];
  FLEX().forEach(g=>{const b=avail(g.id,d), v=spentOf(g.id,d);
    if(v>b&&(bud(g.id,d)>0||fixedInGroup(g.id,d)>0))vuot.push({id:g.id,n:g.n,b,chi:v,v:v-b});
    /* Tiết kiệm KHÔNG là nguồn bù (Vy 04/12/2026): phần "còn dư" của nó là tiền chưa chuyển, chỉ có trên giấy */
    else if(b>v&&g.id!=='tk')du.push({id:g.id,n:g.n,a:b-v});});
  return {vuot,du};
}
const vhBu=g=>{const c=vhChon[g]; return c&&c.k==='bu'?Object.values(c.ds||{}).reduce((s,x)=>s+x,0):0;};
const vhDung=(tu,tru)=>Object.entries(vhChon).reduce((s,[g,c])=>s+(g===tru||c.k!=='bu'?0:(c.ds||{})[tu]||0),0);
function vhLoi(d){const q=vhNhom(d); return q.vuot.some(g=>vhBu(g.id)>g.v)||q.du.some(s=>vhDung(s.id,'')>s.a);}
function vhXong(d){const q=vhNhom(d);
  return !vhLoi(d)&&q.vuot.every(g=>{const c=vhChon[g.id]; return c&&(c.k==='tru'||vhBu(g.id)>0);});}
/* tính thử tháng sau: thêm tạm các khoản bù rồi hỏi noVuot / truVuot, xong trả sổ nguyên vẹn */
function vhXem(d){
  const sau=new Date(d.getFullYear(),d.getMonth()+1,1), k=ym(d), cu=DB.offsets;
  const them=[]; Object.entries(vhChon).forEach(([g,c])=>{if(c.k==='bu')Object.entries(c.ds||{}).forEach(([tu,a])=>{if(a>0)them.push({m:k,from:tu,to:g,a});});});
  /* danh sách nhóm vượt lấy TRƯỚC khi thêm tạm phần bù: nhóm bù đủ thì hết "vượt", lấy sau sẽ sót nó (lỗi NaN 04/12) */
  const ds=vhNhom(d).vuot;
  DB.offsets=(cu||[]).concat(them); memoClear();
  const r={}; ds.forEach(g=>{r[g.id]={no:noVuot(g.id,sau),tru:truVuot(g.id,sau)};});
  DB.offsets=cu; memoClear(); return r;
}
function khoiVuot(d){
  const q=vhNhom(d), xem=vhXem(d), th=MONTH(new Date(d.getFullYear(),d.getMonth()+1,1).getMonth()).toLowerCase();
  let h='<div class="vh-ds">';
  /* Vy duyệt phác thảo 12b (04/12/2026): mỗi nhóm vượt thu gọn một dòng (tên · tình trạng · vượt), bấm mới xổ;
     chạm tên nhóm còn dư = điền hết phần bù được (vhChonNguon), gõ số để chỉnh, chạm lần nữa để bỏ */
  q.vuot.forEach(g=>{const c=vhChon[g.id]||{}, bu=vhBu(g.id), x=xem[g.id]||{no:0,tru:0}, kk='vh'+g.id, km='vhm'+g.id,
      don=Math.max(0,x.no-(g.v-bu)), conBu=g.v-bu, mo=!!open[km];
    const tt=!c.k?'<small class="cho">chưa chọn</small>':c.k==='tru'?`<small>trừ hết vào ${th} · ${money(x.tru)}</small>`
      :bu?`<small class="${conBu<=0?'xong':''}">bù ${money(bu)}${x.tru?' · trừ '+money(x.tru):''}</small>`:'<small class="cho">chọn nhóm để bù</small>';
    h+=`<div class="vh-the"><button class="vh-hd" data-tg="${km}" aria-expanded="${mo}" onclick="toggle('${km}')">
        <span class="t"><b>${esc(g.n)}</b>${tt}</span>${/* số vượt CÒN LẠI sau khi bù (Vy 04/12/2026): vượt 500, bù 200 → "vượt 300" */
        conBu>0?`<span class="am">vượt ${money(conBu)}</span>`:`<span class="vh-het">hết vượt</span>`}<span class="vh-mui">▾</span></button>
      <div class="xow" data-xo="${km}" data-open="${mo?1:0}"><div class="vh-than">
      <div class="vh-meta">hạn mức còn dùng được ${money(g.b)} · đã chi ${money(g.chi)}${bu?' · vượt ban đầu '+money(g.v):''}${don?' · còn dồn từ trước '+money(don):''}</div>
      <div class="vh-nut"><button class="${c.k==='bu'?'on':''}" onclick="vhK('${g.id}','bu')">Bù từ nhóm còn dư</button><button class="${c.k==='tru'?'on':''}" onclick="vhK('${g.id}','tru')">Trừ hết vào ${th}</button></div>
      <div class="xow" data-xo="${kk}" data-open="${c.k==='bu'?1:0}"><div class="vh-bu">
        ${q.du.length?'<div class="vh-goi">Chạm tên nhóm để bù hết phần có thể · gõ số để chỉnh</div>'+q.du.map(s=>{const con=s.a-vhDung(s.id,g.id), v=(c.ds||{})[s.id]||0, chon=v>0, tat=!chon&&(con<=0||conBu<=0);
          return `<div class="vh-src${chon?' chon':''}${tat?' tat':''}">
            <button class="vh-cb" ${tat?'disabled':''} aria-pressed="${chon}" onclick="vhChonNguon('${g.id}','${s.id}')">
              <span class="vh-o">✓</span><span class="l">${esc(s.n)}<small>${con<=0&&!chon?'hết dư':'còn dư '+money(con)}</small></span></button>
            <input inputmode="numeric" placeholder="0" value="${v?money(v):''}" class="${v>con?'loi':''}" onchange="vhGo('${g.id}','${s.id}',this.value)"></div>`;}).join('')
          +`<div class="vh-con"><span>${conBu>0?'Còn phải bù':conBu<0?'Bù nhiều hơn phần vượt':'Đã bù đủ phần vượt'}</span><b class="${conBu===0?'du':''}">${conBu?money(Math.abs(conBu)):'✓'}</b></div>`
          :'<div class="cat-meta"><span>Tháng này không nhóm nào còn dư để bù.</span></div>'}
      </div></div>
      ${c.k?`<div class="vh-kq">${bu?`<div class="vh-r"><span>Đã bù</span><b class="duong">${money(bu)}</b></div>`:''}
        <div class="vh-r"><span>Trừ vào hạn mức ${th}</span><b class="am">${money(x.tru)}</b></div>
        ${x.no>x.tru?`<div class="vh-r"><span>Dồn tiếp sang tháng sau nữa</span><b class="am">${money(x.no-x.tru)}</b></div>`:''}</div>`:''}
    </div></div></div>`;});
  const bu=q.vuot.reduce((s,g)=>s+vhBu(g.id),0), tru=q.vuot.reduce((s,g)=>s+(xem[g.id]||{}).tru,0),
    don=q.vuot.reduce((s,g)=>s+Math.max(0,(xem[g.id]||{}).no-(xem[g.id]||{}).tru),0), con=q.vuot.filter(g=>{const c=vhChon[g.id]; return !(c&&(c.k==='tru'||vhBu(g.id)>0));}).length;
  h+=`</div><div class="vh-tong"><div class="vh-r"><span>Bù trong tháng</span><b class="duong">${money(bu)}</b></div>
    <div class="vh-r"><span>Trừ vào hạn mức ${th}</span><b class="am">${money(tru)}</b></div>
    ${don?`<div class="vh-r"><span>Dồn tiếp sang tháng sau nữa</span><b class="am">${money(don)}</b></div>`:''}
    <div class="vh-r"><b>${con?'Còn '+con+' nhóm chưa chọn':'Đã chọn đủ ✓'}</b></div></div>`;
  return h;
}
/* vẽ lại riêng khối bước 5 (không render cả trang — giữ chữ đang gõ ở bước 4) rồi cập nhật nút chốt */
function vhVe(){const c=chotCan(), box=document.getElementById('vh-box'); if(c&&box)box.innerHTML=khoiVuot(c.thang); ctkVe();}
function vhK(g,k){
  const c=vhChon[g]=vhChon[g]||{ds:{}}, truoc=c.k; c.k=k;
  if(k==='bu'&&truoc!=='bu'){vhVe(); const e=document.querySelector('[data-xo="vh'+g+'"]'); if(e){e.setAttribute('data-open','0'); toggle('vh'+g);} return;}
  if(k==='tru'&&truoc==='bu'){c.ds={}; toggle('vh'+g); setTimeout(vhVe,340); return;}
  vhVe();
}
function vhGo(g,tu,v){const c=vhChon[g]=vhChon[g]||{k:'bu',ds:{}}, a=parseAmt(v)||0; if(a>0)c.ds[tu]=a; else delete c.ds[tu]; vhVe();}
/* chạm tên nhóm còn dư: điền số nhỏ hơn giữa phần dư còn lại của nhóm đó và phần vượt còn chưa bù; chạm lần nữa thì bỏ */
function vhChonNguon(g,tu){
  const c=vhChon[g]=vhChon[g]||{k:'bu',ds:{}}, ch=chotCan(); if(!ch)return;
  if(c.ds[tu]){delete c.ds[tu]; vhVe(); return;}
  const q=vhNhom(ch.thang), s=q.du.find(x=>x.id===tu), gv=q.vuot.find(x=>x.id===g); if(!s||!gv)return;
  const a=Math.min(s.a-vhDung(tu,g), gv.v-vhBu(g)); if(a>0)c.ds[tu]=a; vhVe();
}
/* Giữ các bước chốt sổ đang làm dở (Vy 04/12/2026): Khớp/Lệch, số tiết kiệm, lựa chọn bù/trừ — thoát app mở lại vẫn còn.
   Giống bản Kiểm tra ở tab Nhập: nằm trong bộ nhớ trình duyệt của máy này, KHÔNG phải sổ; chốt xong là xóa.
   "Khớp" chỉ được giữ nếu số dư nguồn đó vẫn đúng bằng lúc bấm — sổ đổi thì phải bấm lại. */
const CHOT_KHO='sochi:chot';
let chotXNB={};
function giuChot(){try{
  const c=chotCan();
  if(!c){localStorage.removeItem(CHOT_KHO);return;}
  const vhm={}; Object.keys(open).forEach(k=>{if(k.slice(0,3)==='vhm'&&open[k])vhm[k]=1;});
  localStorage.setItem(CHOT_KHO,JSON.stringify({k:c.k,xn:chotXN,xnB:chotXNB,that:chotThat,ctk:ctkDS,khong:ctkKhong,vh:vhChon,vhm}));
}catch(e){}}
function layChot(){try{
  const d=JSON.parse(localStorage.getItem(CHOT_KHO)||'null'), c=chotCan();
  if(!d||!c||d.k!==c.k)return;
  chotThat=d.that||{}; chotXNB=d.xnB||{}; chotXN={};
  Object.entries(d.xn||{}).forEach(([s,v])=>{if(v!=='y'||chotXNB[s]===(c.bs[s]||0))chotXN[s]=v;});
  if(Array.isArray(d.ctk)&&d.ctk.length)ctkDS=d.ctk; ctkKhong=!!d.khong; vhChon=d.vh||{}; Object.assign(open,d.vhm||{});
}catch(e){}}
/* ---- bước 4 của chốt sổ: số chuyển vào Tiết kiệm & Đầu tư (Vy duyệt 27/11/2026) ----
   Mặc định MỘT dòng (BIDV); thêm dòng cho nguồn khác, mỗi nguồn một lần. Không dòng nào được vượt số
   dư cuối tháng của nguồn đó. Gõ số chỉ đổi phần tử tại chỗ, KHÔNG gọi render() (mất chữ đang gõ). */
let ctkDS=[{a:null,s:'bidv'}], ctkKhong=false;
const ctkTen=s=>chotTenNguon(s);
function ctkDong(moi){
  const c=chotCan(), bs=c?c.bs:{}, dung=ctkDS.map(r=>r.s);
  return ctkDS.map((r,i)=>{const sd=bs[r.s]||0, vuot=r.a!==null&&r.a>sd;
    return '<div class="ctk-dong-w'+(i===moi?' moi':'')+'"><div><div class="ctk-dong">'
      +'<input inputmode="numeric" placeholder="gõ số tiền" value="'+(r.a===null?'':money(r.a))+'" oninput="ctkGo('+i+',this)">'
      +'<select aria-label="Chuyển từ" onchange="ctkNguon('+i+',this.value)">'
      +SRC_TIEU.filter(n=>n.id===r.s||!dung.includes(n.id)).map(n=>'<option value="'+n.id+'"'+(n.id===r.s?' selected':'')+'>từ '+ctkTen(n.id)+'</option>').join('')+'</select>'
      +(ctkDS.length>1?'<button class="ctk-x" onclick="ctkXoa('+i+')" aria-label="Bỏ dòng này">✕</button>':'')+'</div>'
      +'<div class="ctk-sd'+(vuot?' loi':'')+'">'+(vuot?'Nhiều hơn số dư ':'Số dư ')+ctkTen(r.s)+' '+money(sd)+'</div></div></div>';}).join('');
}
function ctkVeDS(moi){
  const box=document.getElementById('ctk-ds'); if(!box)return;
  box.innerHTML=ctkDong(moi);
  if(moi!==undefined){const w=box.children[moi];requestAnimationFrame(()=>requestAnimationFrame(()=>w&&w.classList.remove('moi')));}
  const th=document.getElementById('ctk-them'); if(th)th.style.display=ctkDS.length<SRC_TIEU.length&&!ctkKhong?'':'none';
  ctkVe();
}
function ctkGo(i,el){
  const s=String(el.value).replace(/[^0-9]/g,''), v=s===''?null:+s, c=chotCan();
  ctkDS[i].a=v; ctkKhong=false;
  el.value=v===null?'':money(v);
  const sd=c?c.bs[ctkDS[i].s]||0:0, w=el.closest('.ctk-dong-w').querySelector('.ctk-sd'), vuot=v!==null&&v>sd;
  w.classList.toggle('loi',vuot); w.textContent=(vuot?'Nhiều hơn số dư ':'Số dư ')+ctkTen(ctkDS[i].s)+' '+money(sd);
  ctkVe();
}
function ctkNguon(i,s){ctkDS[i].s=s;ctkVeDS();}
function ctkThem(){const dung=ctkDS.map(r=>r.s), n=SRC_TIEU.find(x=>!dung.includes(x.id)); if(!n)return;
  ctkDS.push({a:null,s:n.id}); ctkKhong=false; ctkVeDS(ctkDS.length-1);}
/* bỏ dòng: thu lại mượt rồi mới vẽ lại khối dòng */
function ctkXoa(i){const box=document.getElementById('ctk-ds'), w=box&&box.children[i];
  if(w)w.classList.add('moi'); setTimeout(()=>{ctkDS.splice(i,1);ctkVeDS();},w?300:0);}
function ctkHet(){
  const c=chotCan(); if(!c)return;
  const s=tongKet(c.thang), daCK=sum(monthTx(c.thang).filter(t=>t.t==='chi'&&groupOf(t.c).id==='tk'))+tkMv(c.thang);
  let can=Math.min(Math.max(0,s.gopKH+s.budTK-daCK),c.tong); ctkDS=[];
  SRC_TIEU.forEach(n=>{const sd=c.bs[n.id]||0; if(can<=0||sd<=0)return; const a=Math.min(can,sd); ctkDS.push({a,s:n.id}); can-=a;});
  if(!ctkDS.length)ctkDS=[{a:null,s:'bidv'}]; ctkKhong=false; ctkVeDS();
}
function ctkKhongCK(){ctkDS=[{a:0,s:'bidv'}];ctkKhong=true;ctkVeDS();}
/* null = chưa nhập gì; còn lại {ds, tong, vuot} */
function ctkKetQua(c){
  const co=ctkDS.filter(r=>r.a!==null); if(!co.length)return null;
  return {ds:co.filter(r=>r.a>0).map(r=>({s:r.s,a:r.a})), tong:co.reduce((s,r)=>s+r.a,0),
    vuot:co.some(r=>r.a>(c.bs[r.s]||0))};
}
function ctkVe(){
  giuChot();
  const kq=document.getElementById('ctk-kq'), bt=document.getElementById('ctk-bt'), nt=document.getElementById('ctk-note');
  const c=chotCan(); if(!kq||!bt||!c)return;
  const s=tongKet(c.thang), daCK=sum(monthTx(c.thang).filter(t=>t.t==='chi'&&groupOf(t.c).id==='tk'))+tkMv(c.thang);
  const ke=Math.max(0,s.gopKH+s.budTK-daCK), r=ctkKetQua(c), th=MONTH(c.thang.getMonth()).toLowerCase();
  document.querySelectorAll('.ctk-nhanh button').forEach((b,i)=>b.classList.toggle('on',
    i===1?ctkKhong:(!!r&&!ctkKhong&&r.tong===Math.min(ke,c.tong)&&r.tong>0)));
  if(!r){kq.classList.remove('co');bt.disabled=true;bt.textContent='Nhập số tiết kiệm để chốt sổ';
    nt.textContent='Phải nhập số tiền (hoặc chọn "không chuyển") thì nút mới mở.';return;}
  kq.innerHTML='<div>'+(r.ds.length>1?r.ds.map(x=>'<div class="ctk-r nho"><span>từ '+ctkTen(x.s)+'</span><span>'+money(x.a)+'</span></div>').join(''):'')
    +'<div class="ctk-r"><span>Chuyển vào tiết kiệm</span><b>'+money(r.tong)+'</b></div>'
    +(ke?'<div class="ctk-r"><span>So với kế hoạch '+money(ke)+'</span><b class="'+(r.tong>=ke?'duong':'am')+'">'
      +(r.tong>=ke?(r.tong>ke?'dư '+money(r.tong-ke):'đủ'):'thiếu '+money(ke-r.tong))+'</b></div>':'')
    +'<div class="ctk-r"><span>Vy còn lại để chi</span><b>'+money(c.tong-r.tong)+'</b></div></div>';
  const vh=vhXong(c.thang);
  kq.classList.add('co'); bt.disabled=r.vuot||!vh;
  bt.textContent=r.vuot?'Có nguồn chuyển nhiều hơn số dư':!vh?'Chọn xong bước 5 để chốt sổ':'Chốt sổ '+th;
  nt.textContent=r.vuot?'':r.tong?'Chốt xong, số dư cuối '+th+' đứng yên ở '+money(c.tong)+'. Khoản chuyển '+money(r.tong)
    +' Vy ghi vào sổ đúng ngày tiền đi; app nhắc cho tới khi thấy nó.':'Chốt xong, '+th+' ghi nhận không chuyển tiết kiệm.';
}
/* tiền hẹn chuyển tiết kiệm lúc chốt tháng k, và phần đã thấy chuyển thật ở tháng sau.
   Khoản chuyển tiết kiệm của tháng sau trả cho lời hẹn TRƯỚC, phần còn lại mới là của tháng đó. */
function tkHen(d){const c=(DB.chot||{})[ym(d)];return c&&c.tk?c.tk.tong||0:0;}
function tkTraHen(d){const r=traHenCT(d); return Object.values(r.mt).reduce((s,v)=>s+v,r.tk);}
/* ---- Sửa sau khi chốt + lịch sử chốt (v=15, Vy duyệt 11/10/2026) ----
   Thêm / xóa / dời ngày giao dịch làm số dư cuối một tháng ĐÃ CHỐT đổi → hộp xác nhận ghi rõ
   từng nguồn đổi từ bao nhiêu sang bao nhiêu, kể cả các tháng đã chốt phía sau. Vy xác nhận thì:
     · bản chốt đi theo số mới (DB.chot[tháng] được ghi lại),
     · việc đó thành MỘT LẦN CHỐT MỚI trong nhật ký DB.chotLS, giữ giao dịch trước và sau khi sửa.
   Lần 1 = DB.chot[tháng].goc, là số Vy đã bấm Khớp với ngân hàng. Một lần chốt được coi là
   "đã đối chiếu ngân hàng" khi số dư ba nguồn của nó đúng bằng lần 1.
   Quay về một lần cũ = gỡ ngược các lần sau nó, và CHÍNH VIỆC QUAY VỀ cũng là một lần chốt mới —
   nhật ký chỉ nối thêm, không lần nào bị xóa.
   Đổi nhóm, đổi nội dung, tách mục không qua đây: chúng không làm số dư đổi. */
let chotHoi=null;
const chotSao=o=>JSON.parse(JSON.stringify(o));
const chotThang=k=>new Date(+k.slice(0,4),+k.slice(5)-1,1);
const chotBa=b=>{const r={}; let t=0; SRC.forEach(x=>{r[x.id]=Math.round(b[x.id]||0); t+=r[x.id];}); r.tong=t; return r;};
/* bản chốt trước khi có MB / ZaloPay không có khóa đó → không so nguồn ấy */
const chotBang=(a,b)=>SRC.every(s=>!(s.id in a)||!(s.id in b)||Math.round(a[s.id]||0)===Math.round(b[s.id]||0));
const chotTenNguon=s=>((SRC.find(x=>x.id===s)||SRC[0]).n).replace('Ví MoMo','Ví');
const chotTenThang=(k,goc)=>'Tháng '+(+k.slice(5))+(goc&&goc.slice(0,4)!==k.slice(0,4)?'/'+k.slice(0,4):'');
/* số dư cuối của mọi tháng đã chốt, tính lại từ sổ đang có */
function chotSoDu(){
  memoClear(); const r={};
  Object.keys(DB.chot||{}).forEach(k=>{r[k]=chotBa(balSrcAt(chotThang(k)));});
  return r;
}
/* tính thử: bỏ các giao dịch `bo`, thêm các giao dịch `them` thì tháng đã chốt nào đổi số dư.
   Sổ được trả lại nguyên vẹn sau khi tính. */
function chotThu(bo,them){
  const cu=DB.txns, s=new Set(bo.map(t=>String(t.id))), truoc=chotSoDu();
  DB.txns=cu.filter(x=>!s.has(String(x.id))).concat(them);
  const sau=chotSoDu(); DB.txns=cu; memoClear();
  return Object.keys(truoc).sort().filter(k=>!chotBang(truoc[k],sau[k])).map(k=>({k,truoc:truoc[k],sau:sau[k]}));
}
const chotMoTa=t=>(t.n||'Giao dịch')+' · '+ddmm(t.d)+' · '+chotTenNguon(t.s||'bidv')
  +(t.t==='mv'?' → '+chotTenNguon(t.s2||'tm'):'')+' · '+money(t.a);
/* danh sách việc, mỗi việc {dg:'them'|'xoa'|'sua', tx} — dùng cho hộp xác nhận và cho lịch sử */
function chotViec(bo,them){
  const mb=new Map(bo.map(t=>[String(t.id),t])), mt=new Map(them.map(t=>[String(t.id),t])), r=[];
  mt.forEach((t,id)=>{const c=mb.get(id);
    if(!c)r.push({dg:'them',tx:chotMoTa(t)});
    else r.push({dg:'sua',tx:c.d!==t.d?(t.n||'Giao dịch')+' · '+ddmm(c.d)+' → '+ddmm(t.d)+' · '+chotTenNguon(t.s||'bidv')+' · '+money(t.a)
      :chotMoTa(c)+' → '+money(t.a)});});
  mb.forEach((t,id)=>{if(!mt.has(id))r.push({dg:'xoa',tx:chotMoTa(t)});});
  return r;
}
const CHOT_DG={them:'Thêm',xoa:'Xóa',sua:'Sửa'}, CHOT_DG_VE={them:'Đưa lại',xoa:'Gỡ',sua:'Sửa lại'};
/* các lần chốt của một tháng, cũ → mới. Lần 1 là bản gốc, các lần sau lấy từ nhật ký. */
function chotLan(k){
  const c=(DB.chot||{})[k]; if(!c)return [];
  /* "đã đối chiếu" = đúng bằng lần 1, HOẶC đúng bằng số Vy đã xác nhận lại là khớp thực tế (c.dcLai, Vy 01/12/2026:
     tháng 9 ghi bù vài khoản tiền mặt sau khi chốt — số mới mới đúng, vì tháng sau cộng từ đó ra đúng số Vy đếm được) */
  const g=c.goc||c, xn=c.dcLai, ds=[{n:1,luc:g.luc,so:chotBa(g),dc:true}];
  (DB.chotLS||[]).forEach(e=>{if(e.th&&e.th[k])ds.push({n:ds.length+1,luc:e.luc,so:chotBa(e.th[k]),e,
    dc:chotBang(e.th[k],g)||!!(xn&&chotBang(e.th[k],xn))});});
  return ds;
}
/* Vy xác nhận số hiện tại của tháng đã chốt khớp thực tế → lần đang dùng thành "đã đối chiếu" */
function chotDoiChieu(k){
  const c=(DB.chot||{})[k]; if(!c)return;
  DB.chot=Object.assign({},DB.chot); DB.chot[k]=Object.assign({},c,{dcLai:Object.assign({luc:Date.now()},chotBa(balSrcAt(chotThang(k))))});
  save(); flash('Đã đối chiếu lại '+chotTenThang(k).toLowerCase()+' — số hiện tại khớp thực tế.','ok');
}
/* v: {bo:[giao dịch sẽ mất hoặc bản TRƯỚC khi sửa], them:[giao dịch sẽ có hoặc bản SAU khi sửa]}.
   tiep() làm việc đó thật; huy() chạy khi Vy bấm Hủy. Không đụng tháng đã chốt nào thì làm luôn. */
function hoiChot(v,tiep,huy){
  const bo=v.bo||[], them=v.them||[], doi=chotThu(bo,them);
  if(!doi.length){tiep();return;}
  chotHoi={bo:bo.map(chotSao),ids:them.map(t=>String(t.id)),viec:v.viec||chotViec(bo,them),ve:v.ve||null,doi,tiep,huy};
  hopVe();
}
/* hộp xác nhận vẽ vào #hop, KHÔNG gọi render(): vẽ lại cả trang thì mất chữ Vy đang gõ trong form */
function hopVe(){
  let e=document.getElementById('hop');
  if(!e){e=document.createElement('div'); e.id='hop'; document.body.appendChild(e);}
  e.innerHTML=chotHoi?khoiChotHoi():'';
}
function chotHoiHuy(){const h=chotHoi; chotHoi=null; hopVe(); if(h&&h.huy)h.huy();}
function chotHoiOK(){
  const h=chotHoi; if(!h)return; chotHoi=null; hopVe();
  h.tiep();
  const sau=DB.txns.filter(t=>h.ids.includes(String(t.id))).map(chotSao);
  const e={viec:h.viec,truoc:h.bo,sau}; if(h.ve){e.veK=h.ve.k; e.ve=h.ve.n;}
  const ks=chotCapNhat(e); if(!ks.length){save();return;}
  const k=h.ve?h.ve.k:ks[0];
  save(); flash(h.ve?'Đã quay về lần chốt '+h.ve.n+' · số dư cuối '+chotTenThang(k).toLowerCase()+': '+money(DB.chot[k].tong)
    :'Đã ghi nhận lần chốt '+chotLan(k).length+' · số dư cuối '+chotTenThang(k).toLowerCase()+': '+money(DB.chot[k].tong),'ok');
}
/* đưa mọi bản chốt về đúng số sổ đang có; tháng nào đổi thì nối MỘT dòng `e` vào nhật ký.
   Trả về danh sách tháng đã đổi. */
function chotCapNhat(e){
  const nay=chotSoDu(), th={};
  DB.chot=Object.assign({},DB.chot);
  Object.keys(nay).forEach(k=>{const c=DB.chot[k];
    if(!chotBang(c,nay[k])){th[k]=nay[k];
      /* bản gốc phải có trước khi ghi đè, nếu không lần 1 sẽ trôi theo số mới */
      DB.chot[k]=Object.assign({},c,nay[k],{goc:c.goc||{luc:c.luc,bidv:c.bidv||0,vi:c.vi||0,tm:c.tm||0,tong:c.tong||0}});}});
  const ks=Object.keys(th).sort();
  if(ks.length)DB.chotLS=(DB.chotLS||[]).concat([Object.assign({id:idMoi(),luc:Date.now(),th},e)]);
  return ks;
}
/* Bản chốt lệch với sổ mà không qua hộp xác nhận (sửa trước bản v=15). Vy bấm nút thì ghi nhận.
   Mã giao dịch là mốc thời gian lúc bấm Lưu, nên tìm được các khoản GHI SAU lúc chốt. Nếu bỏ
   chúng ra mà sổ về ĐÚNG số đã chốt ở mọi tháng thì chính chúng là phần lệch: ghi vào nhật ký như
   khoản thêm, quay về lần trước vẫn làm được. Không khớp từng đồng thì KHÔNG đoán — ghi lần chốt
   với dấu `lech`, và các lần trước nó không còn nút quay về. */
function chotGhiLech(){
  const cu=DB.chot||{}, lucDau=Math.min(...Object.keys(cu).map(k=>cu[k].luc)), kCuoi=Object.keys(cu).sort().pop();
  const them=DB.txns.filter(t=>typeof t.id==='number'&&t.id>lucDau&&t.id<4e12&&(t.d||'').slice(0,7)<=kCuoi);
  const s=new Set(them.map(t=>String(t.id))), tat=DB.txns;
  DB.txns=tat.filter(t=>!s.has(String(t.id))); const thu=chotSoDu(); DB.txns=tat; memoClear();
  const khop=them.length&&Object.keys(cu).every(k=>chotBang(cu[k],thu[k]));
  const ks=chotCapNhat(khop?{viec:chotViec([],them),truoc:[],sau:them.map(chotSao)}:{viec:[],truoc:[],sau:[],lech:1});
  if(!ks.length)return;
  save(); flash('Đã ghi nhận lần chốt '+chotLan(ks[0]).length+' · số dư cuối '+chotTenThang(ks[0]).toLowerCase()+': '+money(DB.chot[ks[0]].tong),'ok');
}
/* quay về lần chốt n của tháng k: gỡ ngược từng lần sau nó, mới nhất trước */
function chotVe(k,n){
  const ds=chotLan(k), cur=new Map(DB.txns.map(t=>[String(t.id),t])), dich=new Map(cur), cham=new Set();
  ds.filter(x=>x.n>n).reverse().forEach(x=>{
    (x.e.sau||[]).forEach(t=>{dich.delete(String(t.id));cham.add(String(t.id));});
    (x.e.truoc||[]).forEach(t=>{dich.set(String(t.id),chotSao(t));cham.add(String(t.id));});});
  const bo=[], them=[];
  cham.forEach(id=>{const a=cur.get(id), b=dich.get(id);
    if(a&&b){if(JSON.stringify(a)!==JSON.stringify(b)){bo.push(a);them.push(b);}}
    else if(a)bo.push(a); else if(b)them.push(b);});
  if(!bo.length&&!them.length){flash('Sổ hiện đã giống lần chốt '+n+', không có gì để đổi.','ok');return;}
  const s=new Set(bo.map(t=>String(t.id)));
  hoiChot({bo,them,ve:{k,n}},()=>{DB.txns=DB.txns.filter(x=>!s.has(String(x.id))).concat(them); save(); render();});
}
function khoiChotHoi(){
  const h=chotHoi, ve=h.ve, chinh=(ve&&h.doi.find(x=>x.k===ve.k))||h.doi[0], k=chinh.k;
  const khac=h.doi.filter(x=>x!==chinh), th=chotTenThang(k), ds=chotLan(k), moi=ds.length+1;
  const goc=chotBa(DB.chot[k].goc||DB.chot[k]);
  const loai=[...new Set(h.viec.map(x=>x.dg))], DG=ve?CHOT_DG_VE:CHOT_DG;
  const nhan=loai.length>1?(ve?'App sẽ làm':'Thay đổi giao dịch')
    :ve?{them:'App sẽ đưa lại vào sổ',xoa:'App sẽ gỡ khỏi sổ',sua:'App sẽ sửa lại'}[loai[0]]
    :CHOT_DG[loai[0]]+(h.viec.length>1?' '+h.viec.length:'')+' giao dịch';
  const dong=h.viec.slice(0,4).map(x=>'<div>'+(loai.length>1?DG[x.dg]+' ':'')+'<b>'+esc(x.tx)+'</b></div>').join('')
    +(h.viec.length>4?'<div>… và '+(h.viec.length-4)+' khoản khác</div>':'');
  const R=(ten,a,b,tong)=>a===b?`<div class="xc-r"><span>${ten}</span><span class="xc-so">${money(a)} · không đổi</span></div>`
    :`<div class="xc-r doi${tong?' tong':''}"><span>${ten}</span><span class="xc-so"><s>${money(a)}</s> → <b>${money(b)}</b>${
      tong?`<span class="xc-lech ${b<a?'am':'duong'}">${b<a?'giảm':'tăng'} ${money(Math.abs(b-a))}</span>`:''}</span></div>`;
  const lechGoc=SRC.filter(s=>chinh.sau[s.id]!==goc[s.id]);
  return `<div class="bd-veil"><div class="bd-hop" role="dialog" aria-modal="true" aria-labelledby="xc-t">
    <h3 id="xc-t">${ve?'Quay về lần chốt '+ve.n+'?':th+' đã chốt sổ'}</h3>
    <p class="xc-p">${ve?th+' trở lại đúng như lần chốt '+ve.n+' ('+vnd(iso(new Date(ds[ve.n-1].luc))).slice(0,5)
        +'). Các lần sau vẫn được giữ, muốn dùng lại lúc nào cũng được.'
      :'Việc này làm số dư cuối tháng đổi. Vy xác nhận thì app ghi thành <b>lần chốt '+moi+'</b>; các lần trước vẫn được giữ.'}</p>
    <div class="xc-viec"><small>${nhan}</small>${dong}</div>
    <div class="xc-bang"><div class="xc-hd">Số dư cuối ${th.toLowerCase()}</div>
      ${SRC.map(s=>R(s.n,chinh.truoc[s.id],chinh.sau[s.id])).join('')}${R('Tổng',chinh.truoc.tong,chinh.sau.tong,1)}</div>
    ${khac.length?`<div class="xc-bang"><div class="xc-hd">${khac.every(x=>x.k>k)?'Tháng sau thay đổi':'Tháng khác thay đổi'}</div>
      ${khac.map(x=>R(chotTenThang(x.k,k),x.truoc.tong,x.sau.tong)).join('')}</div>`:''}
    ${lechGoc.length?`<div class="xc-ghi">Lần 1 Vy đã bấm Khớp ${lechGoc.map(s=>chotTenNguon(s.id)+' '+money(goc[s.id])).join(', ')} theo app ngân hàng. Số mới ${
      lechGoc.map(s=>money(chinh.sau[s.id])).join(', ')} chưa được đối chiếu lại.</div>`:''}
    <div class="xc-nut"><button class="btn ghost" onclick="chotHoiHuy()">Hủy</button>
      <button class="btn" onclick="chotHoiOK()">${ve?'Quay về lần '+ve.n:'Ghi nhận lần chốt '+moi}</button></div>
  </div></div>`;
}
/* danh sách các lần chốt, nằm ngay dưới dòng Số dư cuối tháng trong Tổng kết */
function khoiLichSuChot(k){
  const ds=chotLan(k); if(!ds.length)return '';
  const cur=ds[ds.length-1], gio=l=>{const d=new Date(l);
    return vnd(iso(d)).slice(0,5)+' · '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');};
  let x=`<button class="ls-bt" onclick="toggle('lsChot')" aria-expanded="${open.lsChot?'true':'false'}"><span>Lịch sử chốt</span><span>${ds.length} lần ${open.lsChot?'⌄':'›'}</span></button>`;
  if(!open.lsChot)return x;
  x+='<div class="ls-ds">';
  ds.slice().reverse().forEach(v=>{
    const e=v.e, laVe=e&&e.veK===k, dung=v===cur, DG=e&&e.veK?CHOT_DG_VE:CHOT_DG;
    /* sau một lần ghi nhận không rõ từng khoản (lech) thì không gỡ ngược qua nó được */
    const nut=!dung&&!(cur.e&&cur.e.veK===k&&cur.e.ve===v.n)&&!ds.some(q=>q.n>v.n&&q.e&&q.e.lech);
    x+=`<div class="ls-lan${dung?' dung':''}"><div class="ls-dau"><span class="ls-ten">Lần ${v.n}<small>${gio(v.luc)}</small></span><span class="ls-so">${money(v.so.tong)}</span></div>
      ${laVe?`<span class="ls-nhan ve">Quay về lần ${e.ve}</span>`:e?'<span class="ls-nhan sua">Sửa sau khi chốt</span>':''}${
        v.dc?'<span class="ls-nhan doichieu">Đã đối chiếu ngân hàng</span>':''}${dung?'<span class="ls-nhan dang">Đang dùng</span>':''}
      ${e?`<div class="ls-ct">${(e.viec||[]).slice(0,4).map(w=>'<div>'+DG[w.dg]+' <b>'+esc(w.tx)+'</b></div>').join('')}${
        (e.viec||[]).length>4?'<div>… và '+(e.viec.length-4)+' khoản khác</div>':''}${
        e.lech?'<div>Sửa trước khi app có lịch sử chốt, không rõ từng khoản.</div>':''}</div>`:''}
      <div class="ls-nguon">${SRC.map(s=>chotTenNguon(s.id)+' '+money(v.so[s.id])).join(' · ')}</div>
      ${nut?`<button class="ls-ve" onclick="chotVe('${k}',${v.n})">Quay về lần ${v.n}</button>`:''}</div>`;
  });
  return x+'</div>';
}
/* ---- Bắt đầu theo dõi từ (v=12, Vy 28/09/2026) ----
   Trước ngày này app KHÔNG nhắc ghi sổ, KHÔNG yêu cầu chốt sổ. Trước đây app lấy ngày giao dịch
   sớm nhất trong sổ làm mốc — một giao dịch gõ nhầm ngày 09/04 làm app yêu cầu chốt cả tháng 8.
   Sổ chưa đặt thì hộp thoại hiện lên BẮT BUỘC, không có nút bỏ qua. */
const ngayBatDau=()=>DB.batDau||firstTxDate();
/* gợi ý: mùng 1 của tháng đầu tiên có từ 10 giao dịch — bỏ qua giao dịch lẻ gõ nhầm ngày */
function goiYBatDau(){
  const m={}; DB.txns.forEach(t=>{if(t.d){const k=t.d.slice(0,7);m[k]=(m[k]||0)+1;}});
  const ks=Object.keys(m).sort(), k=ks.find(x=>m[x]>=10)||ks[0];
  return k?k+'-01':iso(new Date(new Date().getFullYear(),new Date().getMonth(),1));
}
function moBatDau(){open.batDau=1;render();setTimeout(()=>{const e=document.getElementById('bd-ngay');if(e)e.focus();},0);}
function dongBatDau(){delete open.batDau;render();}
function luuBatDau(){
  const el=document.getElementById('bd-ngay'), r=dtRead(el?el.value:'','qua');
  const loi=t=>loiO('bd-loi',t);
  if(!r){loi(r===''?'Chưa gõ ngày.':'Ngày chưa đúng — gõ dạng dd/mm/yy.');return;}
  if(r>iso(new Date())){loi('Ngày này chưa tới.');return;}
  DB.batDau=r; delete open.batDau; memoClear(); save(); flash('Bắt đầu theo dõi từ '+vnd(r)+'.','ok');
}
function khoiBatDau(){
  const batBuoc=!DB.batDau, g=goiYBatDau(), v=DB.batDau||g;
  return `<div class="bd-veil"><div class="bd-hop" role="dialog" aria-modal="true" aria-labelledby="bd-t">
    <h3 id="bd-t">Bắt đầu theo dõi từ ngày nào?</h3>
    <p>Trước ngày này app không nhắc ghi sổ, không yêu cầu chốt sổ.</p>
    ${dtInput('bd-ngay',v,'qua')}
    <div class="dt-chips bd-chips"><button type="button" onclick="dtSet('bd-ngay','${g}')">${vnd(g)} · tháng có giao dịch đầu tiên</button></div>
    <div class="err" id="bd-loi" hidden></div>
    <button class="btn" onclick="luuBatDau()">Lưu</button>
    ${batBuoc?'':'<button class="btn ghost bd-huy" onclick="dongBatDau()">Hủy</button>'}
  </div></div>`;
}
function khoiChot(){
  const c=chotCan();
  if(!c){
    /* vừa chốt xong: dải xanh 3 ngày rồi tự ẩn */
    const now=new Date(), k=ym(new Date(now.getFullYear(),now.getMonth()-1,1)), x=(DB.chot||{})[k];
    if(x&&Date.now()-x.luc<3*864e5)return `<div class="chot-xong"><span>✓</span><span><b>Đã chốt sổ ${MONTH(+k.slice(5)-1).toLowerCase()}</b> · ${
      vnd(iso(new Date(x.luc))).slice(0,5)} ${String(new Date(x.luc).getHours()).padStart(2,'0')}:${String(new Date(x.luc).getMinutes()).padStart(2,'0')} · số dư ${money(x.tong)}</span></div>`;
    return '';
  }
  const th=MONTH(c.thang.getMonth()).toLowerCase();
  const DK=(ok,t,m)=>`<div class="chot-dk"><span class="chot-ic ${ok?'chot-ic-ok':'chot-ic-no'}">${ok
    ?'<svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.3 L5 8.8 L9.5 3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    :'!'}</span><div style="flex:1;min-width:0">
    <div class="chot-t">${t}</div>${m||''}</div></div>`;
  let x=`<div class="panel chot"><div class="chot-hd"><b>Chốt sổ ${th}</b><div>${c.du
    ?'Đủ 3 điều kiện. Vy mở app ngân hàng, ví, đếm tiền mặt rồi xác nhận.'
    :MONTH(c.thang.getMonth())+' đã hết. Kiểm đủ 3 điều dưới đây rồi Vy xác nhận số dư là xong.'}</div></div>`;
  x+=DK(!c.trong.length,c.trong.length?`Còn <b>${c.trong.length}</b> ngày chưa có giao dịch`
      :'Đã đủ giao dịch theo ngày hoặc đã xác nhận không có giao dịch',
    c.trong.length?`<div class="chot-m">Ngày nào không tiêu thì bấm "Không tiêu". Ngày nào quên ghi thì mở tab Nhập.</div>
      <div class="chot-days">${c.trong.map(d=>`<div class="chot-day"><span>${THU[new Date(d+'T00:00').getDay()]}, ${ddmm(d)}</span>
        <button onclick="khongTieu('${d}')">Không tiêu</button></div>`).join('')}</div>
      <button class="chk-btn" onclick="go('add')">Mở tab Nhập →</button>`:'');
  x+=DK(!c.thieuNhom,c.thieuNhom?`Còn <b>${c.thieuNhom}</b> giao dịch chưa có nhóm`:`${c.soGD} giao dịch đều đã có nhóm`,
    c.thieuNhom?`<button class="chk-btn" onclick="go('list')">Mở tab Giao dịch →</button>`:'');
  x+=DK(!c.dut.length,c.dut.length?`Chuỗi số dư BIDV còn <b>${c.dut.length}</b> chỗ đứt`:'Chuỗi số dư BIDV liền mạch',
    c.dut.length?`<div class="chot-m">${c.dut.map(g=>ddmm(g.d)+' lệch '+(g.gap<0?'−':'+')+money(Math.abs(g.gap))).join(' · ')} — có giao dịch BIDV chưa ghi hoặc ghi sai.</div>
      ${c.dut.map(g=>`<button class="chk-btn" onclick="jump('chain:${esc(g.key)}')">Xem chỗ đứt ${ddmm(g.d)}${g.tm?' '+g.tm:''} →</button>`).join('')}`
    :c.daOKChuoi.length?`<div class="chot-m">${c.daOKChuoi.length} chỗ lệch Vy đã xác nhận: ${c.daOKChuoi.map(g=>ddmm(g.d)+' '+(g.gap<0?'−':'+')+money(Math.abs(g.gap))).join(' · ')}</div>`:'');
  if(!c.du){
    const con=[c.trong.length?c.trong.length+' ngày trống':'',c.thieuNhom?c.thieuNhom+' giao dịch chưa có nhóm':'',
      c.dut.length?c.dut.length+' chỗ đứt chuỗi':''].filter(Boolean).join(', ');
    return x+`<button class="btn chot-btn" disabled>Còn ${con} — chưa chốt được</button></div>`;
  }
  x+=`<div class="chot-dk" style="padding-bottom:4px"><div class="chot-t"><b>Số dư cuối ngày ${ddmm(c.cuoi)} — có khớp không?</b></div></div>`;
  let lech='';
  SRC.forEach((s,i)=>{
    const v=c.bs[s.id]||0, xn=chotXN[s.id];
    if(s.de&&!(SRC[i-1]||{}).de)x+='<div class="nde-nhom">Tiền để dành · không tính vào tiền tiêu</div>';
    x+=`<div class="chot-bal"><span class="n">${s.n}</span><span class="a ${v<0?'neg':''}">${money(v)}</span>
      <span class="chot-sw"><button class="${xn==='y'?'on y':''}" onclick="chotKhop('${s.id}','y')">Khớp</button>
        <button class="${xn==='x'?'on x':''}" onclick="chotKhop('${s.id}','x')">Lệch</button></span></div>`;
    if(xn==='x'){const a=parseAmt(chotThat[s.id]||'');
      x+=`<div class="chot-fix">${s.n} thật đang có bao nhiêu?
        <input inputmode="numeric" value="${esc(chotThat[s.id]||'')}" placeholder="gõ số dư thật" oninput="this.value=fmtTien(this.value);chotNhapThat('${s.id}',this)">
        <div id="chot-lech-${s.id}">${isNaN(a)?'':chotLechTxt(a-v)}</div>
        <div class="chot-row2"><button class="chk-btn" onclick="go('add')">Mở tab Nhập ghi khoản thiếu →</button>
          <button class="chk-btn" style="color:var(--errtx)" onclick="chotDieuChinh('${s.id}')">Không nhớ — ghi điều chỉnh ngày ${ddmm(c.cuoi)}</button></div></div>`;
      lech=s.n;}
  });
  const du3=SRC.every(s=>chotXN[s.id]==='y');
  x+=`<div class="chot-sum"><span>Số dư cuối ${th}</span><span>${money(c.tong)}</span></div>`;
  if(!du3){
    x+=`<button class="btn chot-btn" disabled>${lech?lech+' còn lệch — chưa chốt được':'Chốt sổ '+th}</button>`;
    return x+`<div class="chot-note">Bấm "Khớp" đủ cả ba nguồn thì nút mới mở.</div></div>`;
  }
  /* bước 4 BẮT BUỘC: số chuyển vào Tiết kiệm & Đầu tư (Vy duyệt 27/11/2026) — xem ctkVe() */
  const s=tongKet(c.thang), ke=s.gopKH+s.budTK, daCK=sum(monthTx(c.thang).filter(t=>t.t==='chi'&&groupOf(t.c).id==='tk'))+tkMv(c.thang);
  x+=`<div class="ctk"><div class="ctk-hd"><span class="ctk-so">4</span><b>Chuyển vào Tiết kiệm &amp; Đầu tư</b></div>
    <div class="ctk-m">${MONTH(c.thang.getMonth())} còn <b>${money(c.tong)}</b>. Kế hoạch tiết kiệm <b>${money(ke)}</b>${
      daCK?' · đã chuyển trong tháng '+money(daCK)+', số nhập dưới đây là phần chuyển thêm':' · chưa chuyển đồng nào'}.</div>
    <div class="ctk-lb">Vy chuyển bao nhiêu vào tiết kiệm?</div>
    <div id="ctk-ds">${ctkDong()}</div>
    <button class="ctk-them" id="ctk-them" onclick="ctkThem()"${ctkDS.length<SRC_TIEU.length&&!ctkKhong?'':' style="display:none"'}>+ Thêm nguồn khác</button>
    <div class="ctk-nhanh"><button onclick="ctkHet()">${Math.max(0,ke-daCK)<=c.tong?'Đúng kế hoạch '+money(Math.max(0,ke-daCK)):'Hết số dư '+money(c.tong)}</button>
      <button onclick="ctkKhongCK()">Tháng này không chuyển</button></div>
    <div class="ctk-kq" id="ctk-kq"></div></div>`;
  /* bước 5 BẮT BUỘC: nhóm vượt hạn mức — bù từ nhóm còn dư hay trừ vào tháng sau (Vy duyệt 01/12/2026) */
  if(vhNhom(c.thang).vuot.length)x+=`<div class="ctk vh"><div class="ctk-hd"><span class="ctk-so">5</span><b>Nhóm vượt hạn mức</b> <span class="ho-req">bắt buộc</span></div>
    <div class="ctk-m">Mỗi nhóm vượt chọn bù từ nhóm còn dư (gõ bao nhiêu từ nhóm nào cũng được) hoặc trừ hết vào hạn mức tháng sau. Tháng sau trừ không hết thì phần còn lại dồn tiếp.</div>
    <div id="vh-box">${khoiVuot(c.thang)}</div></div>`;
  x+=`<button class="btn chot-btn" id="ctk-bt" disabled onclick="chotSo()">Nhập số tiết kiệm để chốt sổ</button>`;
  x+=`<div class="chot-note" id="ctk-note">Phải nhập số tiền (hoặc chọn "không chuyển") thì nút mới mở.</div>`;
  /* trạng thái nút và phần tổng tính lại ngay sau khi trang vẽ xong */
  setTimeout(ctkVe,0);
  return x+`</div>`;
}
/* ---- Sang tháng mới: chốt sổ xong thì BẮT BUỘC lập và chốt ngân sách (Vy duyệt 11/10/2026) ----
   Chỉ khi tháng trước đã chốt sổ mà tháng này chưa chốt ngân sách. Trong lúc chờ, phần dưới Tổng quan
   mờ đi; tab Nhập / Giao dịch vẫn dùng bình thường. Chốt rồi vẫn sửa hạn mức tự do ở tab Ngân sách
   (ngân sách là kế hoạch, không phải tiền thật). DB.nsChot[tháng] = {luc, lh} (schema v14). */
function nsCan(){
  const now=new Date(), k=ym(now), tr=new Date(now.getFullYear(),now.getMonth()-1,1);
  if(!(DB.chot||{})[ym(tr)]||(DB.nsChot||{})[k])return null;
  return {k,thang:new Date(now.getFullYear(),now.getMonth(),1),truoc:tr};
}
/* lập được ngân sách tháng này chưa: tháng trước đã chốt sổ, HOẶC tháng trước còn trước ngày bắt đầu theo dõi
   (sổ mới, không có gì để chốt) — và tháng này chưa chốt ngân sách */
function nsLapDuoc(){
  const c=nsCan(); if(c)return c;
  const now=new Date(), k=ym(now), tr=new Date(now.getFullYear(),now.getMonth()-1,1), dau=ngayBatDau();
  if((DB.nsChot||{})[k]||!dau||ym(tr)>=dau.slice(0,7))return null;
  return {k,thang:new Date(now.getFullYear(),now.getMonth(),1),truoc:tr};
}
const nsNhom=()=>FLEX().filter(g=>g.id!=='tk');
function khoiSangThang(){
  const c=nsCan(), th=MONTH(c.thang.getMonth()).toLowerCase(), thT=MONTH(c.truoc.getMonth()).toLowerCase();
  const cs=DB.chot[ym(c.truoc)], gio=l=>{const d=new Date(l);return vnd(iso(d)).slice(0,5)+' · '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');};
  const vuot=nsNhom().filter(g=>noVuot(g.id,c.thang)>0), du=nsNhom().filter(g=>carryIn(g.id,c.thang)>0);
  const tongV=vuot.reduce((s,g)=>s+noVuot(g.id,c.thang),0);
  const tt=(vuot.length?`${MONTH(c.truoc.getMonth())} có <b>${vuot.length} nhóm vượt</b> chưa bù (trừ ${money(tongV)} vào ${th})`
      :`${MONTH(c.truoc.getMonth())} không nhóm nào vượt hạn mức`)
    +(du.length?`, <b>${du.length} nhóm dư</b> được cộng dồn (${du.map(g=>esc(g.sn||g.n)+' '+money(carryIn(g.id,c.thang))).join(', ')}).`:'.');
  return `<div class="panel chot"><div class="chot-hd"><b>Sang ${th}</b><div>Làm xong hai bước này rồi Tổng quan mới tính theo ngân sách ${th}. Ghi giao dịch thì vẫn ghi bình thường.</div></div>
    <div class="lns-buoc"><div class="lns-b xong"><i>✓</i><span>Chốt sổ ${thT}<small>${gio(cs.luc)}</small></span></div>
      <div class="lns-b dang"><i>2</i><span><b>Lập ngân sách ${th}</b></span></div></div>
    <div class="chot-dk"><div class="chot-t">${tt}</div></div>
    <button class="btn chot-btn" onclick="moLapNS()">Lập ngân sách ${th} →</button></div><!--nsmo-->`;
}
function moLapNS(){open.lns=1;toTop=true;render();}
function dongLapNS(){delete open.lns;if(nsHop)nsDong();render();}
/* ==================== Lập ngân sách tháng mới (Vy duyệt phác thảo 17c, 06/12/2026) ====================
   Bốn bước bắt buộc, theo thứ tự: Góp trước → Khấu trừ hạn mức bị vượt → Hạn mức → Chốt.
   Khung đọc thẳng từ trên xuống: Thu nhập dự kiến − cố định − nợ đến hạn = Khả dụng để chia − Góp trước
   = Còn lại sau khoản góp − Khấu trừ hạn mức bị vượt − Tiêu được theo nhóm = Còn lại → Tiết kiệm tháng N.
   Hạn mức nhóm = khấu trừ + tiêu được; phần còn lại thành hạn mức Tiết kiệm & Đầu tư của tháng.
   Mọi lựa chọn nằm trong bản nháp NS (giữ ở máy, localStorage) tới lúc bấm Chốt mới ghi vào sổ:
   DB.bm (hạn mức), DB.traDan (cách khấu trừ), DB.nsChot[tháng] = {luc, lh, gop:{mt,tong}, dc, tk}. */
let NS=null, nsHop=null, nsG=null;   /* nsG: bản đang gõ trong hộp Góp trước (nsGopMoi) */
const NS_KHO='sochi:ns';
function nsThang(){const n=new Date();return new Date(n.getFullYear(),n.getMonth(),1);}
/* khấu trừ N kỳ: 1 kỳ = trừ hết trong tháng; N kỳ = phải trừ ÷ N làm tròn lên nghìn, kỳ cuối nhận phần lẻ */
const kyCua=(no,k)=>k===1?no:Math.ceil(no/k/1000)*1000;
function lichKy(no,ky){const ds=[]; let con=no; while(con>0&&ds.length<24){const a=Math.min(con,ky); ds.push(a); con-=a;} return ds;}
function nsVuot(d){return nsNhom().filter(g=>noVuot(g.id,d)>0).map(g=>({g,no:noVuot(g.id,d)}));}
function nsDsHM(d){
  const tr=new Date(d.getFullYear(),d.getMonth()-1,1);
  const sp=splHan(d,1).nh;
  return nsNhom().filter(g=>bud(g.id,d)||bud(g.id,tr)||spentOf(g.id,tr)||fixedInGroup(g.id,d)||noVuot(g.id,d)>0||sp[g.id]);
}
/* lịch khấu trừ đang chạy từ tháng trước (chọn N kỳ ở tháng trước, còn phải trừ) */
function nsGiu(gid,k){const p=(DB.traDan||{})[gid]; return p&&p.tu<k&&p.ky?p:null;}
/* số khấu trừ tháng này theo lựa chọn trong nháp */
function nsKy(gid,no,k,n){
  n=n||NS; const v=n&&n.ky[gid]; if(!v)return 0;
  if(v==='giu'){const p=nsGiu(gid,k); return p?Math.min(no,p.ky):0;}
  return Math.min(no,kyCua(no,v));
}
function nsKhoiTao(d,cu){
  const k=ym(d), ky={};
  nsVuot(d).forEach(({g})=>{const p=(DB.traDan||{})[g.id];
    if(cu&&p&&p.tu===k)ky[g.id]=p.n; else if(nsGiu(g.id,k))ky[g.id]='giu';});
  const hm={}; nsDsHM(d).forEach(g=>{hm[g.id]=bud(g.id,d);});
  return {k, gop:cu&&cu.gop?Object.assign({},cu.gop.mt||{}):{}, dc:cu&&Array.isArray(cu.dc)?cu.dc.map(x=>Object.assign({},x)):[],
    ky, hm, gx:0, tx:0, hx:0,
    uoc:cu&&cu.uoc?Object.assign({},cu.uoc):{}, ht:cu&&Array.isArray(cu.ht)?cu.ht.map(x=>Object.assign({},x)):[]};
}
function nsNhap0(){const d=nsThang(); if(!NS||NS.k!==ym(d))NS=nsKhoiTao(d); return NS;}
function nsLuu(){try{if(NS)localStorage.setItem(NS_KHO,JSON.stringify(NS)); else localStorage.removeItem(NS_KHO);}catch(e){}}
function layNS(){try{const d=JSON.parse(localStorage.getItem(NS_KHO)||'null'), c=nsLapDuoc();
  if(d&&c&&d.k===c.k)NS=d; else localStorage.removeItem(NS_KHO);}catch(e){}}
/* Tiền quỹ phòng giữ hộ TỪ TRƯỚC tháng này mà phải chuyển trong tháng (Vy 20/12/2026): không phải tiền của Vy, trừ trước khi chia ngân sách.
   = đang giữ chưa chuyển − nhận trong tháng + đã trả lại, chi từ quỹ trong tháng + đã chuyển sang ZaloPay trong tháng. Hẹn tháng sau → 0.
   Ví dụ (số giả): 1.000.000 − 600.000 + 100.000 + 0 = 500.000. Đã chốt thì đọc số lưu trong nsChot.quy. */
function quyNS(d){
  const k=ym(d), q=(DB.debts||[]).filter(laQuy), giu=quyChua(), o={a:0,giu,vao:0,ra:0,ck:0};
  if(!q.length||(DB.quyHen&&DB.quyHen.slice(0,7)>k))return o;
  q.forEach(x=>{if((x.start||'').slice(0,7)===k)o.vao+=x.principal||0; o.ra+=debtTxns(x.id).filter(t=>t.d.slice(0,7)===k).reduce((s,t)=>s+t.a,0);});
  o.ck=DB.txns.reduce((s,t)=>s+(t.d.slice(0,7)===k?dNguon(t,'zp'):0),0);
  o.a=Math.max(0,giu-o.vao+o.ra+o.ck); return o;
}
/* các con số của khung, tính từ bản nháp */
function nsSo(d,n){
  n=n||nsNhap0(); const p=budgetPlan(d), thu=(n.doc&&thuGoc(d))||thuNS(d,n), inc=thu.inc, cd=fxKhung(d,n.doc).reduce((s,x)=>s+(x.a||0),0), no=noLapNS(d)-(n.doc?noSauChot(d).reduce((s,x)=>s+(x.moi?0:x.a),0):0), quyCt=n.doc?((DB.nsChot||{})[ym(d)]||{}).quy||{a:0}:(q=>{const bu=n.dc.reduce((s,x)=>s+(x.bu?x.a:0),0); return Object.assign(q,{a:Math.max(0,q.a-bu),bu});})(quyNS(d)), quy=quyCt.a, kd=inc+thu.tno-cd-no-quy;
  const mt=Object.values(n.gop).reduce((s,a)=>s+(+a||0),0), dc=n.dc.reduce((s,x)=>s+x.a,0), gop=mt+dc, conGop=kd-gop;
  const vuot=nsVuot(d), tra=vuot.reduce((s,x)=>s+nsKy(x.g.id,x.no,n.k,n),0);
  const hm=nsDsHM(d).reduce((s,g)=>s+(+n.hm[g.id]||0),0), tieu=hm-tra, tk0=conGop-hm;
  /* chia vượt (tk0 < 0) thì bắt buộc hẹn thu bù (phác thảo 35); không chia vượt thì hẹn thu không tính */
  const ht=tk0<0||n.doc?(n.ht||[]).reduce((s,x)=>s+x.a,0):0, tk=tk0+ht;
  const st=!n.gx?0:(vuot.length&&!n.tx)?1:!n.hx?2:3;
  const spl=splHan(d,1);
  return {p,inc,thu,cd,no,quy,quyCt,kd,mt,dc,gop,conGop,vuot,tra,hm,tieu,tk0,ht,tk,st,spl};
}
/* hạn mức nhóm phải gánh nổi: khấu trừ tháng này + món SPayLater đến hạn của nhóm */
const nsGanh=(gid,d,n)=>{n=n||NS; const x=nsVuot(d).find(v=>v.g.id===gid); return (x?nsKy(gid,x.no,n.k,n):0)+(splHan(d,1).nh[gid]||0);};
const nsThapHon=(gid,d)=>(+NS.hm[gid]||0)<nsGanh(gid,d);
function vLapNS(){
  const c=nsLapDuoc(), d=nsThang(), th=MONTH(d.getMonth()).toLowerCase();
  const dau=`<div class="ls2-dau"><h3>Lập ngân sách ${th}</h3><button onclick="dongLapNS()" aria-label="Đóng">✕</button></div>`;
  if(!c)return dau+`<div class="lns-xong"><span>✓</span><span>Ngân sách ${th} đã chốt. Muốn làm lại từ đầu thì bấm "Lập lại ngân sách ${th}".</span></div>
    <button class="btn" style="margin-top:12px" onclick="lapLaiNS()">Lập lại ngân sách ${th}</button>`;
  return dau+khungNS(d,nsNhap0(),'lap');
}
/* bản nháp chỉ để ĐỌC một tháng đã chốt ngân sách — không đụng tới NS đang lập */
function nsDocNhap(d){const n=nsKhoiTao(d,(DB.nsChot||{})[ym(d)]); n.gx=n.tx=n.hx=1; n.doc=1;
  {const p=((DB.nsChot||{})[ym(d)]||{}).gop; if(p&&p.mt0)n.gop=Object.assign({},p.mt0);}
  n.dc=n.dc.filter(x=>!x.sau); n.dc.forEach(x=>{if(x.tk)x.a=x.goc;}); return n;}   /* khoản chi biết trước ghi số lúc chốt; phần dư nằm ở Phát sinh */
/* Khung bốn bước dùng chung cho Tổng quan (màn phủ) và tab Ngân sách › Lập ngân sách (Vy duyệt phác thảo 18, 06/12/2026).
   mode 'lap' = đang lập, bản nháp NS · 'doc' = đã chốt, chỉ đọc (muốn đổi thì Lập lại) · 'cho' = tháng trước chưa chốt sổ, mờ hẳn. */
function khungNS(d,n,mode){
  const th=MONTH(d.getMonth()).toLowerCase(), s=nsSo(d,n), lap=mode==='lap', doc=mode==='doc', cho=mode==='cho';
  const tat=cho||(lap&&s.st===0), md=tat?' ns-mo-di':'';
  const xo=(id,trai,so,than)=>tat?`<div class="ns-r${md}"><span>${trai}</span><b>${so}</b></div>`
    :`<button class="ns-r ns-bam" onclick="toggle('${id}')"><span>${trai}</span><span class="ns-phai"><b>${so}</b><span class="xomui" data-mui="${id}" data-a="▾" data-b="›">${open[id]?'▾':'›'}</span></span></button>
      <div class="xow" data-xo="${id}" data-open="${open[id]?1:0}"><div class="ns-than">${than}</div></div>`;
  const con=ds=>ds.map(([t,a,g,xoa])=>`<div class="ns-rc${xoa?' ns-xoa':''}"><span>${xoa?'<s>'+esc(t)+'</s>':esc(t)}${g?`<small>${esc(g)}</small>`:''}</span><b>${typeof a==='number'?money(a):a}</b></div>`).join('');
  const sua=(t,fn)=>lap?`<button class="ns-sua" onclick="${fn}">${t}</button>`:'';
  /* Thu nhập theo số thật lúc lập (phác thảo 35): kỳ đã về ghi đúng số; kỳ chưa về là ô sửa được, mặc định trung bình 3 tháng */
  const T=s.thu, nVe=T.ky.filter(k=>k.xong).length, nUoc=T.ky.length-nVe;
  const thuThan=T.ky.map(k=>k.xong
      ?`<div class="ns-rc"><span>Lương kỳ ${k.i} · đã về${k.ngay?`<small>ngày ${ddmm(k.ngay)}</small>`:''}</span><b>${money(k.a)}</b></div>`
      :lap?`<div class="fld ns-thu"><span>Lương kỳ ${k.i} · ước <small class="ns-uoc-g">chưa về · nhận ${k.tu}–${k.den}</small></span>
          <input inputmode="numeric" value="${money(k.a)}" onfocus="this.select()" onchange="nsUoc(${k.i},this)" aria-label="Lương kỳ ${k.i} ước"></div>
          <div class="ns-nho">${k.sua?`Vy sửa · trung bình 3 tháng là ${money(k.tb)} <button class="ns-sua ns-uoc-tb" onclick="nsUocTB(${k.i})">Về trung bình</button>`:'trung bình 3 tháng gần nhất · biết tháng này lương đổi thì sửa số này'}</div>`
      :`<div class="ns-rc"><span>Lương kỳ ${k.i} · ước<small>chưa về · nhận ${k.tu}–${k.den}${k.sua?' · Vy sửa':' · trung bình 3 tháng'}</small></span><b>${money(k.a)}</b></div>`).join('')
    +(T.ngoai?con([['Thưởng, thu khác đã về',T.ngoai,'']]):'')
    +(lap?`<button class="ns-sua" onclick="editPayDays()">Lịch lương</button>`:doc?`<button class="ns-sua" onclick="lapLaiNS()">Sửa số ước — lập lại ngân sách</button>`:'');
  const tnThan=T.thuNo.map(t=>`<div class="ns-rc"><span>${esc(t.n)}<small>${ddmm(t.d)} · thu nợ</small></span><b class="duong">+${money(t.a)}</b></div>`).join('')
    +T.muon.map(t=>`<div class="ns-rc"><span>${esc(t.n)}<small>${ddmm(t.d)} · cho mượn</small></span><b>−${money(t.a)}</b></div>`).join('');
  const cdDs=fxKhung(d,doc).map(it=>[it.name,it.a,labelOf(it.code)+(it.day?' · ngày '+it.day:'')]);
  /* SPayLater: hiện để Vy thấy hạn trả, nhưng phần đã có nhóm tính trong hạn mức nhóm (trừ ở dòng Tiêu được theo nhóm) */
  const sauC=doc?noSauChot(d):[], noDs=debtDue(d).rows.filter(r=>!r.moi&&!sauC.includes(r)).map(r=>{
    if(!r.spl)return [r.name,r.a,r.d?'hạn '+ddmm(r.d):''];
    const chuaNh=s.spl.chua.filter(x=>x.k===r.k).reduce((t,x)=>t+x.a,0);
    return [r.name,`<span class="ns-spl-so">${money(r.a)}</span>`,'hạn '+ddmm(r.d)+' · tính trong hạn mức nhóm, không trừ ở dòng này'
      +(chuaNh?' · '+money(chuaNh)+' chưa chọn nhóm nên còn trừ ở đây':'')];});
  const goals=goalList(), doiMT=(((DB.nsChot||{})[ym(d)]||{}).gop||{}).doi||{}, tenMT=id=>(goals.find(g=>g.id===id)||{name:(doiMT[id]||{}).ten||'Mục tiêu đã xóa'}).name, daXoa=id=>doc&&!goals.some(g=>g.id===id);
  const mtDs=Object.entries(n.gop).filter(([,a])=>a>0), mtCon=mtDs.filter(([id])=>!daXoa(id)).length;
  const gopThan=(mtDs.length?'<div class="ns-nt">Mục tiêu</div>'+con(mtDs.map(([id,a])=>daXoa(id)?[tenMT(id),a,(doiMT[id]||{}).xoa?'đã xóa '+ddmm(doiMT[id].d)+' · xem Phát sinh':'đã xóa',1]:[tenMT(id),a,''])):'')
    +(n.dc.length?'<div class="ns-nt">Khoản chi biết trước</div>'+con(n.dc.map(x=>[x.ten,x.a,x.bu?'chuyển sang ZaloPay khi đến hẹn':labelOf(x.ma)+(x.tk>0?' · '+(x.xong?'đã xong, ':'')+'dư '+money(x.tk)+' ghi ở Phát sinh sau khi chốt':x.xong?' · đã xong':' · khi chi tính vào mục này, không trừ hạn mức')])):'')
    +(mtDs.length||n.dc.length?'':con([['Tháng này không góp',0,'']]))+sua('Sửa / thêm khoản góp',"nsMo('gop')");
  const tvThan=s.vuot.map(({g,no})=>{const a=nsKy(g.id,no,n.k,n), v=n.ky[g.id], ky=v==='giu'?(nsGiu(g.id,n.k)||{ky:no}).ky:v?kyCua(no,v):0, L=ky?lichKy(no,ky):[];
      return `<div class="ns-rc"><span>${esc(g.n)}<small>phải trừ ${money(no)}${!v?'':' · '+(v===1?'trừ hết tháng này':(v==='giu'?'giữ lịch đang chạy':v+' kỳ')+' · xong tháng '+nsThangSau(d,L.length-1))}</small></span><b>${money(a)}</b></div>`;}).join('')
    +sua('Đổi số kỳ',"nsMo('tv')");
  const hmThan=nsDsHM(d).map(g=>{const a=s.vuot.some(x=>x.g.id===g.id)?nsKy(g.id,noVuot(g.id,d),n.k,n):0, h=+n.hm[g.id]||0, sp=s.spl.nh[g.id]||0;
      return `<div class="ns-rc"><span>${esc(g.n)}<small>hạn mức ${money(h)}${a?' − khấu trừ '+money(a):''}${sp?' · SPayLater '+money(sp):''}</small></span><b>${money(h-a)}</b></div>`;}).join('')
    +sua('Sửa hạn mức',"nsMo('hm')");
  const buoc=['Góp','Khấu trừ'+(s.vuot.length?'':' · không có'),'Hạn mức','Chốt'];
  /* đã chốt: Tiết kiệm là số đang dùng; khác số khung tính lại (thu nhập, cố định, nợ đổi sau khi chốt) thì nói rõ */
  const dcCh=doc?dcDs(d).filter(x=>x.tk):[], tkDung=doc?budGoc('tk',d)-dcCh.reduce((t,x)=>t+x.tk,0):s.tk, lech=doc&&Math.abs(tkDung-s.tk)>=1;
  let x=(doc?'':`<div class="ns-buoc">${buoc.map((t,i)=>`<span class="${!cho&&i<s.st?'xong':!cho&&i===s.st?'dang':''}">${!cho&&i<s.st?'✓ ':(i+1)+' · '}${t}</span>`).join('')}</div>`)
    +`<div class="panel ns-k1">`
    +xo('nsxthu','Thu nhập<small>'+[nVe?nVe+' kỳ đã về':'',nUoc?nUoc+' kỳ ước':''].filter(Boolean).join(' · ')+'</small>',money(s.inc),thuThan)
    +(T.thuNo.length||T.muon.length?xo('nsxtn',(T.tno<0?'− ':'+ ')+'Thu nợ ròng<small>đã thu về − cho mượn thêm</small>',money(Math.abs(T.tno)),tnThan):'')
    +xo('nsxcd','− Chi phí cố định<small>'+cdDs.length+' khoản</small>',money(s.cd),con(cdDs)+`<button class="ns-sua" onclick="go('fixed')">Quản lý chi phí cố định ›</button>`)
    +xo('nsxno','− Nợ đến hạn<small>'+noDs.length+' khoản</small>',money(s.no),con(noDs))
    +(s.quy?xo('nsxquy','− Chuyển quỹ phòng<small>tiền giữ hộ từ trước '+th+'</small>',money(s.quy),con([['Đang giữ, chưa chuyển',s.quyCt.giu,''],['− Nhận trong '+th,s.quyCt.vao,'']].concat(s.quyCt.ra?[['+ Đã trả lại, chi từ quỹ trong '+th,s.quyCt.ra,'']]:[],s.quyCt.ck?[['+ Đã chuyển sang ZaloPay trong '+th,s.quyCt.ck,'']]:[],s.quyCt.bu?[['− Đã nằm ở khoản chi biết trước',s.quyCt.bu,'']]:[]))):'')
    +`<div class="ns-r ns-tong${md}"><span>Khả dụng để chia</span><b>${money(s.kd)}</b></div>`
    +(lap&&s.st===0
      ?`<button class="ns-r ns-bam ns-do" onclick="nsMo('gop')" aria-haspopup="dialog"><span>− Góp trước ${th}<span class="ns-tag">bắt buộc</span><small>mục tiêu · khoản chi biết trước · bấm vào để đặt</small></span><span class="ns-phai"><b>${money(s.gop)}</b><i>›</i></span></button>`
      :cho?`<div class="ns-r${md}"><span>− Góp trước ${th}<span class="ns-tag">bắt buộc</span></span><b>${money(s.gop)}</b></div>`
      :xo('nsxgop','− Góp trước '+th+'<small>'+([mtCon?mtCon+' mục tiêu':'',n.dc.length?n.dc.length+' khoản chi biết trước':''].filter(Boolean).join(' · ')||'không góp tháng này')+'</small>',money(s.gop),gopThan))
    +`<div class="ns-r ns-tong${md}"><span>Còn lại sau khoản góp</span><b>${money(s.conGop)}</b></div>`
    +(!s.vuot.length?''
      :cho?`<div class="ns-r${md}"><span>− Khấu trừ hạn mức bị vượt<span class="ns-tag">bắt buộc</span></span><b>?</b></div>`
      :lap&&s.st<=1?`<button class="ns-r ns-bam${s.st===1?' ns-do':' ns-mo-di'}" onclick="nsMo('tv')" aria-haspopup="dialog"><span>− Khấu trừ hạn mức bị vượt<span class="ns-tag">bắt buộc</span><small>${s.vuot.length} nhóm đang vượt · bấm vào để chọn số kỳ</small></span><span class="ns-phai"><b>?</b><i>›</i></span></button>`
      :xo('nsxtv','− Khấu trừ hạn mức bị vượt<small>'+s.vuot.length+' nhóm · trừ vào chính nhóm đó</small>',money(s.tra),tvThan))
    +(cho?`<div class="ns-r${md}"><span>− Tiêu được theo nhóm<span class="ns-tam">tạm tính</span></span><b>${money(Math.max(0,s.tieu))}</b></div>`
      :lap&&s.st<=2
      ?`<button class="ns-r ns-bam${s.st===2?' ns-do':' ns-mo-di'}" onclick="nsMo('hm')" aria-haspopup="dialog"><span>− Tiêu được theo nhóm<span class="ns-tam">tạm tính</span><small>${s.st===2?'bắt buộc · bấm vào để lập hạn mức '+th:'hạn mức '+money(s.hm)+(s.tra?' − khấu trừ '+money(s.tra):'')}${s.spl.coNhom?' · gồm SPayLater '+money(s.spl.coNhom):''}</small></span><span class="ns-phai"><b>${money(Math.max(0,s.tieu))}</b><i>›</i></span></button>`
      :xo('nsxhm','− Tiêu được theo nhóm<small>'+(s.spl.coNhom?'gồm '+money(s.spl.coNhom)+' trả SPayLater':'được tiêu tối đa trong tháng')+'</small>',money(s.tieu),con([['Tổng hạn mức '+nsDsHM(d).length+' nhóm',s.hm,'']].concat(s.tra?[['− Giữ lại bù phần đã tiêu vượt',s.tra,'']]:[],[['= Được tiêu',s.tieu,'']]))+'<div class="ns-nt">Từng nhóm</div>'+hmThan))
    +nsDongCuoi(d,n,s,{lap,doc,cho,md,th,tkDung})
    +(doc?khoiPS(d,th):'')
    +`</div>`;
  if(lech)x+=`<div class="ns-dai cam">Sau khi chốt, chi phí cố định, nợ đến hạn hoặc mức góp đã đổi: tính lại thì Tiết kiệm lúc chốt là ${soAm(s.tk)}, đang dùng ${soAm(tkDung)}. Bấm "Lập lại ngân sách ${th}" để tính lại.</div>`;
  if(lap)x+=`<button class="btn ns-chot" ${s.st<3||s.tk<0?'disabled':''} onclick="chotNS()">${s.st<3?'Làm xong các bước trên để chốt':s.tk<0?'Còn thiếu '+money(-s.tk)+' — hẹn thu thêm hoặc giảm hạn mức':'Chốt ngân sách '+th}</button>`;
  if(cho)x+=`<button class="btn ns-chot" disabled>Chốt sổ tháng ${new Date(d.getFullYear(),d.getMonth()-1,1).getMonth()+1} trước</button>`;
  return x;
}
function nsThangSau(d,i){const m=new Date(d.getFullYear(),d.getMonth()+i,1); return (m.getMonth()+1)+'/'+String(m.getFullYear()).slice(2);}

/* ---- hộp thoại giữa màn: vẽ riêng vào #nshop, KHÔNG gọi render() khi gõ ---- */
function nsMo(loai,sang){
  const s=nsSo(nsThang());
  if(loai==='tv'&&s.st<1)return; if(loai==='hm'&&s.st<2)return; if(loai==='ht'&&(s.st<3||s.tk0>=0))return;
  nsHop=loai;
  if(loai==='gop'&&(!nsG||nsG.k!==NS.k))nsG=nsGopMoi();
  nsHopVe(); const e=document.getElementById('nshop');
  if(loai==='ht'&&sang){const x=document.getElementById('ns-bot'), l=e&&e.querySelector&&e.querySelector('.ns-ds'); if(x&&l)l.scrollTop=x.offsetTop-l.offsetTop;}
  requestAnimationFrame(()=>requestAnimationFrame(()=>{if(e&&e.classList)e.classList.add('mo');}));
}
function nsDong(sau){const e=document.getElementById('nshop'); if(e&&e.classList)e.classList.remove('mo'); nsHop=null; nsHT=null; nsBot=null;
  setTimeout(()=>{if(!nsHop&&e)e.innerHTML='';if(sau)sau();},220);}
function nsHopVe(){
  let e=document.getElementById('nshop');
  if(!e){e=document.createElement('div'); e.id='nshop'; e.className='ns-nen'; e.onclick=ev=>{if(ev.target===e)nsDong();}; document.body.appendChild(e);}
  if(!nsHop){e.innerHTML='';return;}
  const ds=e.querySelector&&e.querySelector('.ns-ds'), y=ds?ds.scrollTop:0;
  e.innerHTML=`<div class="ns-hop lon" role="dialog" aria-modal="true">${nsHop==='ps'?psHop():nsHop==='gop'?nsHopGop():nsHop==='tv'?nsHopTV():nsHop==='ht'?nsHopHT():nsHopHM()}</div>`;
  const ds2=e.querySelector&&e.querySelector('.ns-ds'); if(ds2)ds2.scrollTop=y;
  if(nsHop==='ht')nsHTSau(); if(nsHop==='ps')psTinh();
}
/* --- hộp Góp trước (Vy duyệt phác thảo 22, 06/12/2026) ---
   Mọi mục tiêu còn phải góp hiện cùng lúc, mỗi cái một ô số (không còn chọn từng mục tiêu, nên nút "Chia đều tới hạn"
   luôn thấy ở mục tiêu có hạn). Thêm mục tiêu mới và khoản chi biết trước bao nhiêu dòng cũng được. Gõ KHÔNG vẽ lại hộp
   (giữ chữ đang gõ), chỉ cập nhật số tổng và lỗi. Bản đang gõ nằm ở nsG, chỉ ghi vào NS (và DB.goals) khi bấm Xong.
   Mục tiêu có hạng mục (g.c: mã nhóm hoặc mục; '' = Vy chọn "không thuộc"; chưa có khóa = chưa hỏi). */
const nsThangToi=(han,d)=>han?Math.max(1,(+han.slice(0,4)-d.getFullYear())*12+(+han.slice(5,7)-1-d.getMonth())+1):0;
function nsMTDs(){
  const gp=goalProgress().map(x=>Object.assign(x,{thieu:mtConThieu(x)})), d=nsThang();
  return gp.filter(x=>x.thieu>0).map(x=>({id:x.g.id,ten:x.g.name,con:x.thieu,han:x.g.due||'',thang:nsThangToi(x.g.due,d),
    c:x.g.c||'',hoi:!x.g.auto&&x.g.c===undefined}));
}
function nsMucDs(){
  const r=[]; FLEX().filter(g=>g.id!=='tk').forEach(g=>{r.push([g.id,g.n]); (g.subs||[]).forEach(([c,t])=>r.push([c,g.n+' › '+t]));});
  return r;
}
const nsMucMT=()=>[['','Không thuộc hạng mục nào']].concat(nsMucDs());
const nsDeu=(con,thang)=>thang&&con>0?Math.ceil(con/thang/1000)*1000:0;
/* lỗi của một dòng lúc vẽ hộp (mở lại hộp thì dòng sai đỏ ngay, không đợi gõ) */
const nsLoiO=id=>{const e=nsG&&nsG.loi&&nsG.loi[id]; return `<div class="ns-loi" id="ns-l-${id}"${e?'':' hidden'}>${e?esc(e):''}</div>`;};
const nsSaiO=id=>nsG&&nsG.loi&&nsG.loi[id]?' sai':'';
function nsTheHM(c){ if(!c)return ''; const g=groupOf(c);
  return `<span class="ns-hmuc"><i style="background:${gcA(g.c)}"></i>${esc(labelOf(c))}</span>`; }
const nsMa=()=>'n'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function nsGopMoi(){
  const mt={}; Object.entries(NS.gop||{}).forEach(([id,a])=>{if(a>0)mt[id]=a;});
  return {k:NS.k, mt, dc:(NS.dc||[]).map(x=>Object.assign({},x)), moi:[], hm:{}};
}
const nsChonO=(ds,v,fn)=>`<select onchange="${fn}">${ds.map(([c,t])=>`<option value="${c}"${c===v?' selected':''}>${esc(t)}</option>`).join('')}</select>`;
function nsTheMT(m){
  const a=nsG.mt[m.id]||0, deu=nsDeu(m.con,m.thang);
  return `<div class="ns-the${nsSaiO(m.id)}" id="ns-mt-${m.id}"><div class="ns-hang"><div class="ns-ten">${esc(m.ten)}${nsTheHM(m.c)}
      <small>còn thiếu ${money(m.con)}${m.han?' · hạn '+m.han.slice(5,7)+'/'+m.han.slice(0,4)+' · còn '+m.thang+' tháng':' · không ghi hạn'}</small></div>
      <input class="ns-so" id="ns-a-${m.id}" inputmode="numeric" placeholder="0" value="${a?money(a):''}" oninput="nsGoMT('${m.id}',this)" aria-label="Góp ${esc(m.ten)}"></div>
    ${m.han?`<div class="ns-nhanh"><button onclick="nsDatMT('${m.id}',${deu})">Chia đều tới hạn ${money(deu)}</button><button onclick="nsDatMT('${m.id}',${m.con})">Góp đủ ${money(m.con)}</button></div>`:''}
    ${m.hoi?`<div class="ns-fld"><span>Thuộc hạng mục</span>${nsChonO(nsMucMT(),nsG.hm[m.id]||'',`nsG.hm['${m.id}']=this.value`)}</div>`:''}
    ${nsLoiO(m.id)}</div>`;
}
function nsNutDeuMoi(x){const deu=nsDeu(x.tg,nsThangToi(x.han,nsThang()));
  return deu?`<button onclick="nsDatMoi('${x.id}',${deu})">Chia đều ${money(deu)}</button>`:'';}
function nsTheMoi(x,mo){
  const th=MONTH(nsThang().getMonth()).toLowerCase();
  return `<div class="xow" data-xo="nsx-${x.id}" data-open="${mo?1:0}"><div><div class="ns-the${nsSaiO(x.id)}" id="ns-mt-${x.id}">
    <div class="ns-hang"><input class="ns-chu" placeholder="Tên — VD: Du lịch, Đám cưới bạn" value="${esc(x.ten)}" oninput="nsGoMoi('${x.id}','ten',this)">
      <button class="ns-bo" onclick="nsBoDong('moi','${x.id}')" aria-label="Bỏ mục tiêu này">✕</button></div>
    <div class="ns-hai" style="grid-template-columns:1fr 1.15fr"><label><span>Cần tổng cộng</span><input class="ns-so" inputmode="numeric" placeholder="0" value="${x.tg?money(x.tg):''}" oninput="nsGoMoi('${x.id}','tg',this)"></label>
      <label><span>Cần đủ trong tháng</span><input class="ns-chu" type="month" value="${x.han}" onchange="nsGoMoi('${x.id}','han',this)"></label></div>
    <div class="ns-fld"><span>Thuộc hạng mục</span>${nsChonO(nsMucMT(),x.c,`nsGoMoi('${x.id}','c',this)`)}</div>
    <div class="ns-goi" id="ns-nd-${x.id}">${themTxt(x.tg,x.han,NS.k)}</div>
    <div class="xow" data-xo="nsm-${x.id}" data-open="${loaiThem(x.han,NS.k)==='dc'?0:1}"><div><div class="ns-hai"><label><span>Góp ${th}</span><input class="ns-so" id="ns-a-${x.id}" inputmode="numeric" placeholder="0" value="${x.a?money(x.a):''}" oninput="nsGoMoi('${x.id}','a',this)"></label>
      <div class="ns-nhanh" id="ns-dn-${x.id}">${nsNutDeuMoi(x)}</div></div></div></div>
    ${nsLoiO(x.id)}</div></div></div>`;
}
function nsTheDC(x,mo){
  return `<div class="xow" data-xo="nsx-${x.id}" data-open="${mo?1:0}"><div><div class="ns-the${nsSaiO(x.id)}" id="ns-mt-${x.id}">
    <div class="ns-hang"><input class="ns-chu" placeholder="Khoản gì — VD: Đám cưới bạn Lan" value="${esc(x.ten)}" oninput="nsGoDC('${x.id}','ten',this)">
      <button class="ns-bo" onclick="nsBoDong('dc','${x.id}')" aria-label="Bỏ khoản này">✕</button></div>
    <div class="ns-hai">${nsChonO(nsMucDs(),x.ma,`nsGoDC('${x.id}','ma',this)`)}
      <input class="ns-so" inputmode="numeric" placeholder="0" value="${x.a?money(x.a):''}" oninput="nsGoDC('${x.id}','a',this)" aria-label="Số tiền dành riêng"></div>
    ${nsLoiO(x.id)}</div></div></div>`;
}
function nsHopGop(){
  const d=nsThang(), th=MONTH(d.getMonth()).toLowerCase(), mts=nsMTDs();
  if(!nsG||nsG.k!==NS.k)nsG=nsGopMoi();
  const s=nsGopSo(); nsG.loi=s.loi;
  return `<div class="ns-hd"><b>Góp trước ${th}</b><button onclick="nsDong()" aria-label="Đóng">✕</button></div>
    <div class="ns-ds">
    <div class="ns-gnt"><span>Mục tiêu tiết kiệm</span><b id="ns-tmt"></b></div>
    ${mts.length?mts.map(nsTheMT).join(''):'<div class="ns-goi" style="margin:0 0 8px">Chưa có mục tiêu nào còn phải góp.</div>'}
    <div class="ns-gnt"><span>Khoản chi biết trước</span><b id="ns-tdc"></b></div>
    <div id="ns-dcs">${nsG.dc.map(x=>nsTheDC(x,1)).join('')}</div>
    <div id="ns-moi">${nsG.moi.map(x=>nsTheMoi(x,1)).join('')}</div>
    <button class="ns-them" onclick="nsThem('moi')">+ Thêm mục tiêu / khoản chi</button>
    <div class="ns-goi">Khoản chi biết trước được trích ra trước như góp. Giao dịch ${th} đúng mục tự tính vào khoản dành riêng (gỡ được ở tab Giao dịch), không đụng hạn mức nhóm. Chi lố thì phần lố tính là vượt. Dùng không hết thì phần dư về số dư.</div>
    </div><div class="ns-chan" id="ns-gchan">${nsGopChan(s)}</div>`;
}
/* các con số và lỗi của bản đang gõ — không đụng DOM */
function nsGopSo(){
  const G=nsG, loi={}, mts=nsMTDs(); let mt=0, dc=0, moi=0, nMT=0, nDC=0;
  mts.forEach(m=>{const a=G.mt[m.id]||0; if(!a)return; mt+=a; nMT++; if(a>m.con)loi[m.id]='Nhiều hơn số còn thiếu '+money(m.con)+'.';});
  G.moi.forEach(x=>{const co=x.ten.trim()||x.tg||x.a; if(!co)return;
    if(!x.ten.trim())loi[x.id]='Đặt tên cho khoản này.';
    else if(!x.tg)loi[x.id]='Ghi số tiền cần cho khoản này.';
    else if(x.han&&x.han<G.k)loi[x.id]='Tháng cần đủ tiền đã qua.';
    else if(loaiThem(x.han,G.k)==='dc'&&!x.c&&!laMtGopQuy({name:x.ten}))loi[x.id]='Chọn hạng mục, để app nhận ra giao dịch của khoản này.';
    if(loaiThem(x.han,G.k)==='dc'){if(x.tg){dc+=x.tg; nDC++;} return;}
    if(loi[x.id])return;
    if(x.a>x.tg)loi[x.id]='Góp nhiều hơn số tiền mục tiêu '+money(x.tg)+'.';
    if(x.a){moi+=x.a; nMT++;}});
  G.dc.forEach(x=>{if(!x.a)return; dc+=x.a; nDC++; if(!x.ten.trim())loi[x.id]='Ghi tên khoản này để còn nhận ra giao dịch sau này.';});
  const kd=nsSo(nsThang(),Object.assign({},NS,{dc:G.dc})).kd;
  return {mt:mt+moi, dc, tong:mt+moi+dc, nMT, nDC, loi, sai:Object.keys(loi).length, kd};
}
function nsGopChan(s){
  const con=s.kd-s.tong;
  return `<div class="ns-gtong"><span>Mục tiêu ${s.nMT} khoản · chi biết trước ${s.nDC} khoản</span><b>${money(s.tong)}</b></div>
    <div class="ns-gtong ${con<0?'am':'con'}"><span>Khả dụng để chia ${money(s.kd)} → còn lại để chia hạn mức</span><b>${money(con)}</b></div>
    <button class="ns-luu" onclick="nsGopLuu()" ${s.sai?'disabled':''}>${s.sai?'Còn '+s.sai+' dòng cần sửa':s.tong?'Xong · góp '+money(s.tong):'Xong · tháng này không góp'}</button>`;
}
/* gõ: chỉ cập nhật số, lỗi, nút — KHÔNG vẽ lại ô đang gõ */
function nsGopTinh(){
  const s=nsGopSo(), q=id=>document.getElementById(id);
  const ids=nsMTDs().map(m=>m.id).concat(nsG.moi.map(x=>x.id),nsG.dc.map(x=>x.id));
  ids.forEach(id=>{const the=q('ns-mt-'+id), l=q('ns-l-'+id), e=s.loi[id];
    if(the&&the.classList){the.classList.toggle('sai',!!e);}
    if(l){l.textContent=e||''; l.hidden=!e;}});
  nsG.moi.forEach(x=>{const dn=q('ns-dn-'+x.id), nd=q('ns-nd-'+x.id); if(dn)dn.innerHTML=nsNutDeuMoi(x); if(nd)nd.innerHTML=themTxt(x.tg,x.han,nsG.k);
    /* khoản trong tháng thì không cần ô góp: trượt lên, đổi lại thì trượt xuống */
    const o=document.querySelector('[data-xo="nsm-'+x.id+'"]'), mo=loaiThem(x.han,nsG.k)!=='dc'; if(o&&(o.getAttribute('data-open')==='1')!==mo)toggle('nsm-'+x.id);});
  const t1=q('ns-tmt'), t2=q('ns-tdc'); if(t1)t1.textContent=s.mt?money(s.mt):''; if(t2)t2.textContent=s.dc?money(s.dc):'';
  const c=q('ns-gchan'); if(c)c.innerHTML=nsGopChan(s);
  return s;
}
const nsSoO=el=>{const v=parseAmt(el.value)||0; el.value=v?money(v):''; return v;};
function nsGoMT(id,el){nsG.mt[id]=nsSoO(el); nsGopTinh();}
function nsDatMT(id,a){nsG.mt[id]=nsG.mt[id]===a?0:a; const i=document.getElementById('ns-a-'+id); if(i)i.value=nsG.mt[id]?money(nsG.mt[id]):''; nsGopTinh();}
function nsDatMoi(id,a){const x=nsG.moi.find(y=>y.id===id); if(!x)return; x.a=x.a===a?0:a; const i=document.getElementById('ns-a-'+id); if(i)i.value=x.a?money(x.a):''; nsGopTinh();}
function nsGoMoi(id,k,el){const x=nsG.moi.find(y=>y.id===id); if(!x)return; x[k]=(k==='tg'||k==='a')?nsSoO(el):el.value; nsGopTinh();}
function nsGoDC(id,k,el){const x=nsG.dc.find(y=>y.id===id); if(!x)return; x[k]=k==='a'?nsSoO(el):el.value; nsGopTinh();}
/* thêm / bỏ dòng: chèn rồi xổ bằng toggle() của app, bỏ thì thu lại rồi mới gỡ */
function nsThem(loai){
  const x=loai==='moi'?{id:nsMa(),ten:'',tg:0,han:'',c:'',a:0}:{id:nsMa(),ten:'',ma:'gd_cuoi',a:0};
  nsG[loai].push(x);
  const box=document.getElementById(loai==='moi'?'ns-moi':'ns-dcs');
  if(box&&box.insertAdjacentHTML){box.insertAdjacentHTML('beforeend',loai==='moi'?nsTheMoi(x,0):nsTheDC(x,0));
    toggle('nsx-'+x.id,()=>{const i=document.querySelector('#ns-mt-'+x.id+' .ns-chu'); if(i&&i.focus)i.focus({preventScroll:true});});}
  else nsHopVe();
  nsGopTinh();
}
function nsBoDong(loai,id){
  const go=()=>{nsG[loai]=nsG[loai].filter(y=>y.id!==id); const el=document.querySelector('[data-xo="nsx-'+id+'"]'); if(el&&el.remove)el.remove(); nsGopTinh();};
  if(document.querySelector('[data-xo="nsx-'+id+'"]'))toggle('nsx-'+id,go); else go();
}
function nsGopLuu(){
  const s=nsGopSo(); if(s.sai)return;
  const ids=nsMTDs().map(m=>m.id), gop={};
  ids.forEach(id=>{if(nsG.mt[id]>0)gop[id]=nsG.mt[id];});
  /* hạng mục cho mục tiêu cũ: chỉ ghi khi Vy đã chọn trong hộp */
  Object.entries(nsG.hm).forEach(([id,c])=>{const g=(DB.goals||[]).find(x=>x.id===id); if(g)g.c=c;});
  /* mục tiêu mới: có tên và số tiền thì thêm vào danh sách mục tiêu */
  const them=nsG.moi.filter(x=>x.ten.trim()&&x.tg>0), moi=them.filter(x=>loaiThem(x.han,nsG.k)==='mt');
  them.filter(x=>!moi.includes(x)).forEach(x=>nsG.dc.push({id:x.id,ten:x.ten,ma:x.c||'gd',a:x.tg}));
  moi.forEach((x,i)=>{const id='g'+(Date.now()+i); DB.goals=(DB.goals||[]).concat([{id,name:x.ten.trim().slice(0,40),target:x.tg,due:x.han||'',c:x.c||''}]);
    if(x.a)gop[id]=x.a;});
  NS.gop=gop; NS.dc=nsG.dc.filter(x=>x.a>0&&x.ten.trim()).map(x=>{const cu=(NS.dc||[]).find(y=>y.id===x.id); return Object.assign({id:x.id,ten:x.ten.trim(),ma:x.ma,a:x.a},cu&&cu.luc?{luc:cu.luc,d:cu.d}:{},cu&&cu.bu?{bu:1}:{},cu&&cu.xong&&cu.a===x.a?{xong:1}:{});}); NS.gx=1;
  nsG=null; save();
  nsXong(s.tong?'Đã lưu '+(s.nMT+s.nDC)+' khoản · góp '+money(s.tong)+(moi.length?' · thêm '+moi.length+' mục tiêu':'')+'.':'Tháng này không góp.');
}
function nsXong(t){nsLuu(); nsDong(()=>{render(); if(t)flash(t,'ok');});}
function nsKhongGop(){NS.gop={}; NS.dc=[]; NS.gx=1; nsG=null; nsXong('Tháng này không góp.');}
/* --- hộp Khấu trừ hạn mức bị vượt: chọn số kỳ TRƯỚC (ưu tiên trả), hạn mức lập sau --- */
function nsHopTV(){
  const d=nsThang(), n=NS, vu=nsVuot(d), xong=vu.every(x=>n.ky[x.g.id]), tra=vu.reduce((s,x)=>s+nsKy(x.g.id,x.no,n.k),0);
  let h=`<div class="ns-hd"><b>Khấu trừ hạn mức bị vượt</b><button onclick="nsDong()" aria-label="Đóng">✕</button></div>
    <div class="ns-tom"><div class="ns-rc"><span>Ưu tiên trả trước. Mỗi kỳ trừ vào hạn mức tháng của chính nhóm đó.</span></div>
      <div class="ns-rc"><span>${MONTH(d.getMonth())} khấu trừ</span><b>${money(tra)}</b></div></div><div class="ns-ds">`;
  vu.forEach(({g,no})=>{const v=n.ky[g.id], p=nsGiu(g.id,n.k), ky=v==='giu'?p.ky:v?kyCua(no,v):0, L=ky?lichKy(no,ky):null;
    h+=`<div class="ns-hm"><div class="ns-hma"><b>${esc(g.n)}<small>phải trừ ${money(no)}</small></b></div>
      ${p?`<button class="ns-giu${v==='giu'?' on':''}" onclick="nsChonKy('${g.id}','giu')">Giữ lịch đang chạy · mỗi kỳ ${money(Math.min(no,p.ky))}</button>`:''}
      <div class="ns-kyc">${[1,2,3,4,5].map(i=>`<button class="${v===i?'on':''}" onclick="nsChonKy('${g.id}',${i})"><b>${i} kỳ</b><small>${money(kyCua(no,i))}</small></button>`).join('')}</div>
      <div class="ns-hmb">${L?`<span>${v===1?'trừ hết trong '+MONTH(d.getMonth()).toLowerCase():(L.length>1?money(L[0])+' × '+(L.length-1)+' + '+money(L[L.length-1]):money(L[0]))+' · xong tháng '+nsThangSau(d,L.length-1)}</span>`:'<span class="cam">chưa chọn</span>'}</div></div>`;});
  return h+`</div><div class="ns-chan"><button class="ns-luu" ${xong?'':'disabled'} onclick="nsLuuTV()">${xong?'Lưu · '+MONTH(d.getMonth()).toLowerCase()+' khấu trừ '+money(tra):'Chọn số kỳ cho cả '+vu.length+' nhóm'}</button></div>`;
}
function nsChonKy(gid,v){NS.ky[gid]=v; nsLuu(); nsHopVe();}
function nsLuuTV(){NS.tx=1; nsXong('Đã chọn cách khấu trừ.');}
/* --- hộp lập hạn mức: mỗi nhóm thấy ngay "tiêu được" = hạn mức − khấu trừ --- */
function nsHopHM(){
  const d=nsThang(), tr=new Date(d.getFullYear(),d.getMonth()-1,1), n=NS, s=nsSo(d), th=MONTH(d.getMonth()).toLowerCase(), tT=tr.getMonth()+1;
  const sp=s.spl;
  let h=`<div class="ns-hd"><b>Lập hạn mức ${th}</b><button onclick="nsDong()" aria-label="Đóng">✕</button></div>
    <div class="ns-tom"><div class="ns-rc"><span>Còn lại sau khoản góp</span><b>${money(s.conGop)}</b></div>
      <div class="ns-rc"><span>Hạn mức đang lập (${nsDsHM(d).length} nhóm)</span><b id="ns-hmt">${money(s.hm)}</b></div>
      <div class="ns-rc"><span>trong đó khấu trừ hạn mức bị vượt</span><b>${money(s.tra)}</b></div>
      ${sp.coNhom?`<div class="ns-rc ns-spl-t"><span>trong đó SPayLater · đã tính ở đây, không trừ ở Nợ đến hạn</span><b>${money(sp.coNhom)}</b></div>`:''}
      <div class="ns-rc${s.tk<0?' ns-vang':''}" id="ns-cr"><span>${s.tk<0?'⚠ Chia vượt — hạn mức nhiều hơn khoản còn lại':'Còn lại → Tiết kiệm '+th}</span><b class="${s.tk<0?'':'duong'}" id="ns-con">${money(Math.abs(s.tk))}</b></div></div><div class="ns-ds">`;
  /* món SPayLater chưa có nhóm: chọn nhóm trước khi lưu (app chưa biết nó thuộc hạn mức nào) */
  if(sp.chua.length)h+=`<div class="ns-chua"><b>${sp.chua.length} món SPayLater chưa có nhóm</b>`+sp.chua.map(x=>`<div class="ns-chua-h"><span>${esc(x.n)}<br><b>${money(x.a)}</b> · ${esc(splTen(x.k))}</span>
      <select onchange="splGanNhom('${x.k}',${x.i},this.value)" aria-label="Chọn nhóm cho ${esc(x.n)}"><option value="">Chọn nhóm…</option>${nsNhom().map(g=>`<option value="${g.id}">${esc(g.n)}</option>`).join('')}</select></div>`).join('')+`</div>`;
  nsDsHM(d).forEach(g=>{
    const fo=fixedOfGroup(g.id,tr), hmT=bud(g.id,tr), chiT=Math.max(0,spentOf(g.id,tr)-Math.min(fo.chi,fo.plan)), cap=+n.hm[g.id]||0;
    const vx=s.vuot.find(x=>x.g.id===g.id), a=vx?nsKy(g.id,vx.no,n.k):0, v=n.ky[g.id], ps=sp.nh[g.id]||0, can=a+ps, kk='nsspl'+g.id;
    const pc=hmT?Math.round(chiT/hmT*100):null, mau=pc===null?(chiT?'do':''):pc>100?'do':pc>=80?'cam':'xanh';
    const kt=a?`<span>Khấu trừ −${money(a)} <small>(${v===1?'trừ hết':v==='giu'?'giữ lịch':v+' kỳ'})</small></span>`:'';
    h+=`<div class="ns-hm"><div class="ns-hma"><b>${esc(g.n)}</b>
        <input class="${can&&cap<can?'sai':''}" id="ns-in-${g.id}" inputmode="numeric" value="${money(cap)}" oninput="nsGoHM('${g.id}',this)" onchange="nsHopVe()" onfocus="this.select()" aria-label="Hạn mức ${th} ${esc(g.n)}"></div>
      ${n.dc.filter(x=>!x.bu&&groupOf(x.ma).id===g.id).map(x=>`<div class="ns-dr">Đã dành riêng <b>${money(x.a)}</b> cho ${esc(x.ten)} — không nằm trong hạn mức này</div>`).join('')}
      <div class="ns-hmb"><span>T${tT}: ${money(hmT)} · chi ${money(chiT)}${pc!==null?` <i class="${mau}">${pc}%</i>`:chiT?' <i class="do">chưa có hạn mức</i>':''}</span><span id="ns-cl-${g.id}">${nsChenh(cap,hmT,tT)}</span></div>`;
    if(ps){const mon=sp.mon[g.id];
      h+=(a?`<div class="ns-tv">${kt}</div>`:'')
        +`<div class="ns-sp"><button onclick="toggle('${kk}')"><span>SPayLater −${money(ps)} <small>· ${mon.length} món · ${[...new Set(mon.map(m=>splTen(m.hd)))].join(', ')}</small></span><span class="xomui" data-mui="${kk}" data-a="▾" data-b="›">${open[kk]?'▾':'›'}</span></button>
          <div class="xow" data-xo="${kk}" data-open="${open[kk]?1:0}"><div class="ns-sp-mon">${mon.map(m=>`<div><span>${esc(m.n)}${m.gop?' · kỳ '+esc(m.gop):''}</span><b>${money(m.a)}</b></div>`).join('')}</div></div></div>
        <div class="ns-tv thuong"><span></span><span>còn cho chi mới <b id="ns-td-${g.id}">${money(Math.max(0,cap-can))}</b></span></div>`;}
    else if(a)h+=`<div class="ns-tv">${kt}<span>tiêu được <b id="ns-td-${g.id}">${money(Math.max(0,cap-a))}</b></span></div>`;
    else h+=`<div class="ns-tv thuong"><span></span><span>tiêu được <b id="ns-td-${g.id}">${money(cap)}</b></span></div>`;
    if(can)h+=`<div class="ns-loi" id="ns-loi-${g.id}" ${cap<can?'':'hidden'}>Hạn mức phải ít nhất bằng ${a&&ps?'khấu trừ + SPayLater':ps?'số SPayLater phải trả':'số khấu trừ'} ${money(can)}. <button class="ns-nang" onclick="NS.hm['${g.id}']=${can};nsLuu();nsHopVe()">Đặt bằng ${money(can)}</button></div>`;
    h+=`</div>`;});
  return h+`</div><div class="ns-chan"><button class="ns-luu" id="ns-hml" ${nsLuuChu(d)[0]?'disabled':''} onclick="nsLuuHM()">${nsLuuChu(d)[1]}</button></div>`;
}
/* nút Lưu của hộp hạn mức: [khóa?, chữ] */
function nsLuuChu(d){
  const th=MONTH(d.getMonth()).toLowerCase(), sp=splHan(d,1), thap=nsDsHM(d).filter(g=>nsThapHon(g.id,d));
  if(sp.chua.length)return [1,'Chọn nhóm cho '+sp.chua.length+' món SPayLater'];
  if(thap.length)return [1,thap.length+' nhóm có hạn mức thấp hơn '+(thap.some(g=>sp.nh[g.id])?'số phải gánh':'số khấu trừ')];
  return [0,'Lưu hạn mức '+th];
}
function nsChenh(moi,cu,t){
  if(!cu)return moi?'<i class="len">mới</i>':'';
  const d=moi-cu, p=Math.round(d/cu*100);
  return d?`<i class="${d>0?'len':'xuong'}">${d>0?'▲ +':'▼ −'}${Math.abs(p)}%</i>`:`<i class="bang">= T${t}</i>`;}
/* gõ số: chỉ sửa tại chỗ, không vẽ lại — giữ con trỏ trong ô */
function nsGoHM(gid,el){
  const d=nsThang(), tr=new Date(d.getFullYear(),d.getMonth()-1,1), v=parseAmt(el.value)||0; NS.hm[gid]=v; el.value=v?money(v):''; nsLuu();
  const s=nsSo(d), a=nsGanh(gid,d), th=MONTH(d.getMonth()).toLowerCase();
  const q=id=>document.getElementById(id);
  if(q('ns-cl-'+gid))q('ns-cl-'+gid).innerHTML=nsChenh(v,bud(gid,tr),tr.getMonth()+1);
  if(q('ns-td-'+gid))q('ns-td-'+gid).textContent=money(Math.max(0,v-a));
  if(q('ns-loi-'+gid))q('ns-loi-'+gid).hidden=!(a&&v<a); el.classList.toggle('sai',!!(a&&v<a));
  q('ns-hmt').textContent=money(s.hm); q('ns-con').textContent=money(Math.abs(s.tk)); q('ns-con').className=s.tk<0?'':'duong';
  q('ns-cr').classList.toggle('ns-vang',s.tk<0); q('ns-cr').firstElementChild.textContent=s.tk<0?'⚠ Chia vượt — hạn mức nhiều hơn khoản còn lại':'Còn lại → Tiết kiệm '+th;
  const L=nsLuuChu(d), b=q('ns-hml'); b.disabled=!!L[0]; b.textContent=L[1];
}
function nsLuuHM(){const d=nsThang(); if(nsLuuChu(d)[0])return; NS.hx=1; nsXong('Đã lập hạn mức '+MONTH(d.getMonth()).toLowerCase()+'.');}

/* dòng cuối khung (phác thảo 35): không chia vượt → "= Còn lại → Tiết kiệm"; chia vượt → ⚠ Chia vượt tiền có,
   + Hẹn thu bù phần vượt (bắt buộc), rồi Tiết kiệm = phần còn lại sau khi cộng hẹn thu (hoặc ⚠ Còn thiếu) */
const psDs=d=>(((DB.nsChot||{})[ym(d)]||{}).dc||[]).filter(x=>x.tk).map(x=>({nhom:'Khoản chi biết trước',ten:x.ten,
  ghi:(x.xong?'Thực chi ':'Đổi còn ')+money(x.goc-x.tk)+' / '+money(x.goc),a:x.tk})).concat(nsPS(d).ds);
const soDau=v=>(v<0?'−':'+')+money(Math.abs(v));
/* tag ngày chốt; chốt lại thì giữ cả ngày cũ (nhạt) */
function psTag(d){const c=(DB.nsChot||{})[ym(d)]; if(!c||!(c.luc>1e12))return '';
  const l=(c.ls||[]).map(x=>x.luc).concat([c.luc]); return '<br>'+l.map((x,i)=>'<span class="ps-chot'+(i<l.length-1?' cu':'')+'">'+(i?'chốt lại ':'chốt ')+ddmm(iso(new Date(x)))+'</span>').join('');}
/* khối Phát sinh sau khi chốt trong khung ngân sách (phác thảo 42): tổng → loại → từng giao dịch */
function khoiPS(d,th){
  const ds=psDs(d); if(!ds.length)return '';
  const t=psTong(d), cho=psCho(d), nay=bud('tk',d), nh=[...new Set(ds.map(x=>x.nhom))];
  return '<div class="ps-k'+(t<0?' ps-am':'')+'" id="sec-ps"><button class="ns-r ns-bam" data-tg="nsxps" aria-expanded="'+!!open.nsxps+'" onclick="toggle(\'nsxps\')"><span>'+(t<0?'− ':t>0?'+ ':'')+'Phát sinh sau khi chốt<small>'+ds.length+' khoản'+(cho?' · chưa phân bổ':'')
      +'</small></span><span class="ns-phai"><b>'+money(Math.abs(t))+'</b><span class="xomui" data-mui="nsxps" data-a="▾" data-b="›">'+(open.nsxps?'▾':'›')+'</span></span></button></div>'
    +'<div class="xow" data-xo="nsxps" data-open="'+(open.nsxps?1:0)+'"><div class="ps-ct tk-bang">'
    +nh.map((g,i)=>{const l=ds.filter(x=>x.nhom===g); return ct2('psn'+i,g,l.reduce((s,x)=>s+x.a,0),l.map(x=>'<div class="c3-r">'+(x.d?'<span class="c3-d">'+ddmm(x.d)+'</span>':'')
      +'<span class="c3-n sm-wrap">'+esc(x.ten)+(x.ghi?'<small>'+esc(x.ghi)+'</small>':'')+'</span><b class="'+(x.a<0?'am':'duong')+'">'+soDau(x.a)+'</b></div>').join(''),l.length>1?l.length+' khoản':'');}).join('')+'</div></div>'
    +(psGiu(d)?'<div class="ps-nut"><button class="ns-luu" onclick="quyBuLuu()">Xác nhận bù quỹ phòng '+money(quyBuCan(d))+'</button></div>':cho?'<div class="ps-nut"><button class="ns-luu" onclick="psMo()">Phân bổ '+money(cho)+'</button></div>'
      :psKhong(d)?'<div class="ps-nut"><button class="ns-luu" onclick="psCapNhat()">Cập nhật vào ngân sách</button></div>'
      :t?'<div class="ns-r ns-tong'+(nay<0?' ns-vang':'')+'"><span>= Tiết kiệm '+th+' hiện tại</span><b class="'+(nay<0?'':'duong')+'">'+soAm(nay)+'</b></div>':'');
}
/* ---- hộp Phân bổ khoản phát sinh: bù vào hạn mức nhóm đang vượt, phần còn lại đẩy vào Tiết kiệm, rồi chốt lại với giờ mới ----
   Ví dụ (số giả): phát sinh 550.000, bù Gia dụng 90.000 + Chợ 40.000 → Tiết kiệm 250.000 + 420.000 = 670.000. */
let psV={};
const psVuot=d=>FLEX().filter(g=>!{tk:1,trano:1,muon:1}[g.id]).map(g=>{const fo=fixedOfGroup(g.id,d);
  return {g,qua:Math.max(0,spentOf(g.id,d)-Math.min(fo.chi,fo.plan))-(avail(g.id,d)-fo.plan)};}).filter(x=>x.qua>0).sort((p,q)=>q.qua-p.qua);
const psDa=()=>Object.values(psV).reduce((s,x)=>s+x,0);
function psMo(){if(!psCho(nsThang())||psGiu(nsThang()))return; psV={}; nsHop='ps'; nsHopVe(); const e=document.getElementById('nshop');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{if(e&&e.classList)e.classList.add('mo');}));}
function psHop(){
  const d=nsThang(), l=psVuot(d);
  return '<div class="ns-hd"><b>Phân bổ khoản phát sinh</b><button onclick="nsDong()" aria-label="Đóng">✕</button></div><div class="ns-tom"><div class="ns-rc"><span>Phát sinh sau khi chốt</span><b>'+money(psCho(d))
    +'</b></div><div class="ns-rc"><span>Đã chọn bù</span><b id="ps-da">0</b></div><div class="ns-rc"><span>Còn lại</span><b class="duong" id="ps-con"></b></div></div><div class="ns-ds">'
    +(l.map(x=>'<div class="ns-hm"><div class="ns-hma"><b>'+esc(x.g.n)+'<small class="ps-vuot">vượt '+money(x.qua)+'</small></b><span class="ps-o"><button class="ps-du" onclick="psDu(\''+x.g.id+'\','+x.qua+')">Bù đủ</button><input id="ps-'+x.g.id
      +'" inputmode="numeric" placeholder="0" oninput="psGo(\''+x.g.id+'\','+x.qua+',this)" aria-label="Bù cho '+esc(x.g.n)+'"></span></div></div>').join('')||'<div class="ns-hm">Không có nhóm nào vượt hạn mức.</div>')
    +'</div><div class="ns-chan"><button class="ns-luu" id="ps-bt" onclick="psLuu()"></button></div>';
}
/* bù một nhóm không quá phần vượt của nhóm và không quá số còn lại */
function psGo(id,qua,el){const con=psCho(nsThang())-psDa()+(psV[id]||0), v=Math.min(parseAmt(el.value)||0,qua,con); psV[id]=v; el.value=v?money(v):''; psTinh();}
function psDu(id,qua){const e=document.getElementById('ps-'+id); e.value=String(qua); psGo(id,qua,e);}
function psTinh(){const con=psCho(nsThang())-psDa(), q=x=>document.getElementById(x); if(!q('ps-bt'))return; q('ps-da').textContent=money(psDa()); q('ps-con').textContent=money(con);
  q('ps-bt').textContent=con?'Đẩy '+money(con)+' còn lại vào Tiết kiệm · chốt lại':'Chốt lại ngân sách';}
function psLuu(){
  const d=nsThang(), cho=psCho(d), bu=psDa(); if(!(DB.nsChot||{})[ym(d)]||!cho||psGiu(d))return;
  nsChotLai(d); psV={}; save();
  nsDong(()=>{render(); flash((bu?'Đã bù '+money(bu)+' cho nhóm vượt · ':'')+money(cho-bu)+' vào Tiết kiệm. Đã chốt lại ngân sách.','ok');});
}
/* Phát sinh cộng lại bằng 0 (Vy duyệt 20/12/2026): không có gì phải phân bổ, một nút đưa các thay đổi vào khung đã chốt.
   Tiết kiệm và hạn mức các nhóm không đổi. Ví dụ (số giả): xóa mục tiêu +800.000, bù quỹ −500.000, góp quỹ −300.000 → Góp trước vẫn cộng như cũ. */
const psKhong=d=>ym(d)===ym(new Date())&&!daChotK(ym(d))&&psDs(d).length>0&&!psTong(d)&&!quyBuCan(d);
function psCapNhat(){const d=nsThang(); if(!psKhong(d))return; psV={}; nsChotLai(d); save(); flash('Đã cập nhật vào ngân sách '+MONTH(d.getMonth()).toLowerCase()+'. Tiết kiệm và hạn mức không đổi.','ok');}
function nsChotLai(d){
  const k=ym(d), c=DB.nsChot[k], s=thuNS(d), p=nsPS(d), bu=psDa(), tk=budGoc('tk',d)+p.tong-bu, nay=iso(new Date());
  Object.keys(psV).forEach(g=>{if(psV[g])setBud(g,budGoc(g,d)+psV[g],d);}); setBud('tk',tk,d);
  const moi=Object.assign({},c,{ls:(c.ls||[]).concat([{luc:c.luc,tk:c.tk}]),luc:Date.now(),lh:(c.lh||0)+bu,tk,thu:{ky:s.ky.map(x=>Object.assign({},x)),ngoai:s.ngoai,tno:s.tno},
    /* đợt hẹn chưa tới ngày còn bao nhiêu thì giữ bấy nhiêu; a0 = số ghi trong lịch hẹn thu */
    ht:p.hen.filter(h=>h.d>=nay).map(h=>Object.assign({},h,{a0:h.a0||((c.ht||[]).find(x=>x.kh===h.kh&&x.d===h.d)||h).a})),
    dc:(c.dc||[]).map(x=>{const y=Object.assign({},x); delete y.goc; delete y.tk; delete y.sau; return y;})});
  if(moi.gop&&moi.gop.mt0){moi.gop={mt:Object.assign({},moi.gop.mt),tong:moi.gop.tong};}
  delete moi.fx0; delete moi.fxDoi;
  DB.nsChot=Object.assign({},DB.nsChot,{[k]:moi});
}
function nsDongCuoi(d,n,s,o){
  const {lap,doc,cho,md,th,tkDung}=o, tam=!doc&&s.st<3||cho?'<span class="ns-tam">tạm tính</span>':'';
  const cuoi=v=>`<div class="ns-r ns-tong${md}${v<0?' ns-vang':''}"><span>${v<0?'⚠ Còn thiếu':'= Còn lại → Tiết kiệm '+th}${tam}${v<0?'<small>hẹn thu thêm hoặc giảm hạn mức</small>':doc?psTag(d):''}</span><b class="${v<0?'':'duong'}">${money(Math.abs(v))}</b></div>`;
  const vuot=v=>`<div class="ns-r ns-tong${md} ns-vang"><span>⚠ Chia vượt tiền có${tam}<small>hạn mức đang nhiều hơn khoản còn lại${lap&&s.tk<0?'<br>bù bằng một hoặc cả hai cách dưới':''}</small></span><b>${money(v)}</b></div>`;
  if(s.tk0>=0&&!s.ht)return tkDung<0?vuot(-tkDung):cuoi(tkDung);
  const ds=n.ht||[], ten=ds.map(h=>esc(h.ten)+' '+money(h.a)+' · hẹn '+ddmm(h.d)).join(' · ');
  return (s.tk0<0?vuot(-s.tk0):'')
    +(lap&&s.st>=3
      ?`<button class="ns-r ns-bam${s.tk<0?' ns-do':''}" onclick="nsMo('ht')" aria-haspopup="dialog"><span>+ Hẹn thu bù phần vượt<span class="ns-tag">cách 1</span><small>${ten||'hẹn thu tiền đang cho mượn trong '+th}</small></span><span class="ns-phai"><b>${ds.length?money(s.ht):'?'}</b><i>›</i></span></button>
        <button class="ns-r ns-bam${s.tk<0?' ns-do':''}" onclick="nsMo('ht',1)" aria-haspopup="dialog"><span>Bớt khoản góp<span class="ns-tag">cách 2</span><small>đang góp ${money(s.gop)} · xem lại, bớt hoặc bỏ mục tiêu tháng này</small></span><span class="ns-phai"><i>›</i></span></button>`
      :`<div class="ns-r${md}"><span>+ Hẹn thu bù phần vượt${doc?(ds.length&&!nsPS(d).hen.length?' <span class="duong">✓ đã thu</span>':''):'<span class="ns-tag">bắt buộc</span>'}<small>${ten||'chưa hẹn'}</small></span><b>${ds.length?money(s.ht):'?'}</b></div>`)
    +cuoi(doc?tkDung:s.tk);
}
/* --- hộp Hẹn thu bù phần vượt (phác thảo 35): người đang mượn chưa trả, mỗi người một số tiền + ngày hẹn trong tháng.
   Gõ KHÔNG vẽ lại hộp. Lưu: NS.ht và ghi luôn vào lịch hẹn thu của người đó (DB.lichThu, đợt có dấu ns:1). --- */
let nsHT=null;
/* Cách 2 trong cùng hộp (Vy duyệt phác thảo 43, 20/12/2026): bớt khoản góp của tháng — mục tiêu và khoản chi biết trước. Không bớt được
   phần đã góp / đã chi. nsBot = [{id,dc,ten,gop,da,max,a,thang,con}], a = số bớt; con = số mục tiêu còn cần nếu tháng này không góp gì.
   Ví dụ (số giả): vượt 1.400.000, hẹn thu 200.000, bớt Học đàn 1.200.000 (kế hoạch 2.000.000, đã góp 500.000 → bớt tối đa 1.500.000). */
let nsBot=null;
function nsBotMoi(){
  const d=nsThang(), mt=goalList();
  return Object.keys(NS.gop).filter(id=>NS.gop[id]>0&&mt.some(g=>g.id===id)).map(id=>{const g=mt.find(x=>x.id===id), da=Math.max(0,gopTx(id,d)), gop=NS.gop[id];
      return {id,ten:g.name,gop,da,max:Math.max(0,gop-da),a:0,thang:nsThangToi(g.due,d),con:(g.target||0)-(soMT(g).co-da)};})
    .concat(NS.dc.filter(x=>!x.xong&&!x.bu&&x.a>0).map(x=>{const da=Math.min(x.a,sum(monthTx(d).filter(t=>t.t==='chi'&&!t.dcBo&&dcKhop(x,t)))); return {id:x.id,dc:1,ten:x.ten,gop:x.a,da,max:x.a-da,a:0,thang:0,con:0};}));
}
const nsBotTong=()=>(nsBot||[]).reduce((s,r)=>s+r.a,0);
/* bớt góp đã đủ bù thì hẹn thu không cần nữa, không tính */
const nsBuTong=thieu=>nsBotTong()+(nsBotTong()>=thieu?0:nsHTTong());
function nsBotGo(i,el){const r=nsBot[i], v=Math.min(parseAmt(el.value)||0,r.max); r.a=v; el.value=v?money(v):''; nsHTVe();}
function nsBotDat(i,het){const r=nsBot[i], v=-nsSo(nsThang()).tk0, can=Math.max(0,v-nsHTTong()-nsBotTong()+r.a), e=document.getElementById('ns-bo-'+i); e.value=String(het?r.max:Math.min(r.max,can)); nsBotGo(i,e);}
function nsNguoiCho(){
  const m={}; (DB.debts||[]).forEach(x=>{if(x.kind!=='cho'||laQuy(x))return; const i=debtInfo(x); if(i.left<=0)return;
    const kh=ngKhoa(x); (m[kh]=m[kh]||{kh,ten:ngOf(x),left:0,n:0}).left+=i.left; m[kh].n++;});
  return Object.values(m).sort((a,b)=>b.left-a.left);
}
const nsHTTong=()=>nsHT.reduce((s,r)=>s+(r.a||0),0);
function nsHTLoi(r){
  if(!r.a)return '';
  if(r.a>r.left)return 'Nhiều hơn số còn chưa thu '+money(r.left)+'.';
  if(!r.dTxt)return 'Chưa gõ ngày hẹn.';
  const d=dtRead(r.dTxt,'toi'); if(!d)return 'Ngày chưa đúng — gõ dạng dd/mm/yy.';
  const t=nsThang();
  if(d.slice(0,7)!==ym(t)||d<iso(new Date()))return 'Ngày hẹn phải từ hôm nay tới cuối '+MONTH(t.getMonth()).toLowerCase()+' — hẹn tháng sau thì tiền chưa về kịp tháng này.';
  return '';
}
function nsHopHT(){
  const d=nsThang(), s=nsSo(d), th=MONTH(d.getMonth()).toLowerCase(), ng=nsNguoiCho();
  if(!nsHT)nsHT=ng.map(p=>{const c=(NS.ht||[]).find(h=>h.kh===p.kh); return {kh:p.kh,ten:p.ten,left:p.left,n:p.n,a:c?c.a:0,dTxt:c?vnd(c.d):''};});
  if(!nsBot)nsBot=nsBotMoi();
  let h=`<div class="ns-hd"><b>Cân đối phần vượt</b><button onclick="nsDong()" aria-label="Đóng">✕</button></div>
    <div class="cdv-tk"><div><small>Đang vượt</small><b>${money(-s.tk0)}</b></div><div><small>Đã bù</small><b id="ns-htt"></b></div><div id="ns-htr"><small id="ns-htn"></small><b id="ns-htc"></b></div></div><div class="ns-ds">
    <div class="ns-gnt"><span>1 · Hẹn thu bù</span><b id="ns-ht1"></b></div><div class="ns-nho">Ngày hẹn trong ${th}. Lưu xong thì vào lịch hẹn thu của người đó ở tab Nợ.</div>`;
  if(!ng.length)h+='<div class="ns-hm">Không có khoản cho mượn nào chưa thu.</div>';
  nsHT.forEach((r,i)=>{
    h+=`<div class="ns-hm"><div class="ns-hma"><b>${esc(r.ten)}<small>còn ${money(r.left)} chưa thu · ${r.n} khoản</small></b>
        <input id="ns-hta-${i}" inputmode="numeric" placeholder="0" value="${r.a?money(r.a):''}" oninput="nsHTGo(${i},'a',this)" onfocus="this.select()" aria-label="Số tiền hẹn thu ${esc(r.ten)}"></div>
      <div class="ns-htd"><span>Ngày hẹn</span><div><input class="dt" id="ns-htd-${i}" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="dd/mm/yy" data-huong="toi"
        oninput="dtGo(this,event);nsHTGo(${i},'d',this)" aria-label="Ngày hẹn thu ${esc(r.ten)}"><div class="dt-h"></div></div></div>
      <div class="ns-loi" id="ns-htl-${i}" hidden></div></div>`;});
  h+='<div class="ns-gnt" id="ns-bot"><span>2 · Bớt khoản góp tháng này</span><b id="ns-ht2"></b></div>'+(nsBot.map((r,i)=>'<div class="ns-hm"><div class="ns-hma"><b>'+esc(r.ten)+'<small>'+(r.dc?'khoản chi biết trước · dành ':'đang góp ')+money(r.gop)
      +(r.da?(r.dc?' · đã chi ':' · đã góp ')+money(r.da):'')+'</small></b><input id="ns-bo-'+i+'" inputmode="numeric" placeholder="0"'+(r.a?' value="'+money(r.a)+'"':'')+(r.max?'':' disabled')+' oninput="nsBotGo('+i+',this)" onfocus="this.select()" aria-label="Bớt '+esc(r.ten)+'"></div>'
      +(r.max?'<div class="ns-nhanh"><button onclick="nsBotDat('+i+',0)">Bớt vừa đủ</button><button onclick="nsBotDat('+i+',1)">'+(r.da?'Bớt hết phần còn lại ':'Bỏ tháng này ')+money(r.max)+'</button></div>':'')+'<div class="cdv-g" id="ns-bog-'+i+'"></div></div>').join('')||'<div class="ns-hm">Tháng này không có khoản góp nào.</div>');
  return h+`</div><div class="ns-chan"><button class="ns-luu" id="ns-htb" onclick="nsLuuHT()"></button></div>`;
}
/* sau khi vẽ hộp: điền chữ ngày đang gõ (dtInput nhận ISO) và các số tổng */
function nsHTSau(){nsHT.forEach((r,i)=>{const e=document.getElementById('ns-htd-'+i); if(e&&r.dTxt){e.value=r.dTxt; dtHint(e);}}); nsHTVe();}
function nsHTGo(i,k,el){
  const r=nsHT[i]; if(k==='a'){const v=parseAmt(el.value)||0; r.a=v; el.value=v?money(v):'';} else r.dTxt=el.value.trim();
  nsHTVe();
}
function nsHTVe(){
  const s=nsSo(nsThang()), thieu=-s.tk0, t=nsBuTong(thieu), con=thieu-t, q=id=>document.getElementById(id), ghi=(id,x)=>{const e=q(id); if(e)e.textContent=x;};
  let loi=0; nsHT.forEach((r,i)=>{const e=nsHTLoi(r), l=q('ns-htl-'+i); if(l){l.hidden=!e; l.textContent=e;} if(e)loi++;});
  ghi('ns-htt',money(t)); ghi('ns-ht1',money(nsHTTong())); ghi('ns-ht2',money(nsBotTong()));
  ghi('ns-htn',con>0?'Còn thiếu':'Vào Tiết kiệm'); ghi('ns-htc',money(Math.abs(con))); if(q('ns-htr'))q('ns-htr').className=con>0?'th':'du';
  /* bớt tháng này thì các tháng sau phải góp thêm bao nhiêu */
  (nsBot||[]).forEach((r,i)=>{const e=q('ns-bog-'+i), sau=x=>Math.max(0,Math.ceil((r.con-x)/(r.thang-1)/1000)*1000); if(!e)return;
    e.innerHTML=r.a?'Tháng này còn '+(r.dc?'dành':'góp')+' <b>'+money(r.gop-r.a)+'</b>'+(r.thang>1?'<br>Từ tháng sau mỗi tháng '+money(sau(r.gop))+' → <b>'+money(sau(r.gop-r.a))+'</b>':''):'';});
  const b=q('ns-htb'); if(b){b.disabled=!!loi||!t;
    b.textContent=loi?'Sửa '+loi+' dòng chưa đúng':!t?'Nhập số muốn bù':con>0?'Lưu · còn thiếu '+money(con):'Lưu · bù đủ '+money(thieu);}
}
/* ghi hẹn thu vào lịch hẹn thu của từng người: bỏ đợt do lần lưu trước thêm vào (dấu ns:1, đúng ngày + số), thêm đợt mới */
function nsGhiHT(cu,moi){
  const T=DB.lichThu=Object.assign({},DB.lichThu||{}), cham={};
  cu.forEach(h=>{const L=T[h.kh]; if(!L||!Array.isArray(L.dot))return; cham[h.kh]=1;
    const i=L.dot.findIndex(o=>o.ns&&o.d===h.d&&o.a===(h.a0||h.a)); if(i<0)return;
    const dot=L.dot.slice(); dot.splice(i,1); if(dot.length)T[h.kh]=Object.assign({},L,{dot}); else delete T[h.kh];});
  moi.forEach(h=>{const L=T[h.kh], o={d:h.d,a:h.a,ns:1}; cham[h.kh]=1;
    T[h.kh]=L?Object.assign({},L,{dot:L.dot.concat([o]).sort((a,b)=>a.d.localeCompare(b.d))}):{goc:thuCuaNg(h.kh),dot:[o]};});
  /* như luuLich: khoản còn dở của người đó lấy ngày hẹn sớm nhất */
  Object.keys(cham).forEach(kh=>{const L=T[kh];
    (DB.debts||[]).filter(x=>ngKhoa(x)===kh&&x.mode!=='gop'&&!debtInfo(x).done).forEach(x=>{if(L)x.due=L.dot[0].d; else delete x.due;});});
}
function nsLuuHT(){
  const thieu=-nsSo(nsThang()).tk0, bot=nsBotTong(); if(!nsHT||nsHT.some(r=>nsHTLoi(r))||!nsBuTong(thieu))return;
  const moi=bot>=thieu?[]:nsHT.filter(r=>r.a>0).map(r=>({kh:r.kh,ten:r.ten,a:r.a,d:dtRead(r.dTxt,'toi')}));
  (nsBot||[]).forEach(r=>{if(!r.a)return; if(r.dc)NS.dc=NS.dc.map(x=>x.id===r.id?Object.assign({},x,{a:x.a-r.a}):x).filter(x=>x.a>0);
    else{const v=NS.gop[r.id]-r.a; NS.gop=Object.assign({},NS.gop); if(v>0)NS.gop[r.id]=v; else delete NS.gop[r.id];}});
  nsGhiHT(NS.ht||[],moi); NS.ht=moi; nsHT=null; nsBot=null; nsG=null; save();
  nsXong([moi.length?'Đã hẹn thu '+money(moi.reduce((a,x)=>a+x.a,0)):'',bot?'Đã bớt góp '+money(bot):''].filter(Boolean).join(' · ')+'.');
}
function nsUoc(i,el){const v=el.value.trim(); NS.uoc=Object.assign({},NS.uoc||{}); if(v==='')delete NS.uoc[i]; else NS.uoc[i]=parseAmt(v)||0; nsLuu(); memoClear(); render();}
function nsUocTB(i){NS.uoc=Object.assign({},NS.uoc||{}); delete NS.uoc[i]; nsLuu(); memoClear(); render();}
function chotNS(){
  const c=nsLapDuoc(); if(!c||!NS)return;
  const d=c.thang, s=nsSo(d); if(s.st<3||s.tk<0)return;
  nsDsHM(d).forEach(g=>setBud(g.id,+NS.hm[g.id]||0,d));
  DB.traDan=Object.assign({},DB.traDan||{});
  s.vuot.forEach(({g,no})=>{const v=NS.ky[g.id]; if(v==='giu')return; DB.traDan[g.id]={tu:c.k,n:v,ky:kyCua(no,v)};});
  setBud('tk',s.tk,d);
  DB.nsChot=Object.assign({},DB.nsChot||{});
  DB.nsChot[c.k]={luc:Date.now(),lh:s.tieu,gop:{mt:Object.assign({},NS.gop),tong:s.mt},dc:NS.dc.map(x=>Object.assign({},x)),tk:s.tk,quy:s.quyCt,
    thu:{ky:s.thu.ky.map(x=>Object.assign({},x)),ngoai:s.thu.ngoai,tno:s.thu.tno},
    uoc:Object.assign({},NS.uoc||{}),ht:s.tk0<0?(NS.ht||[]).map(x=>Object.assign({},x)):[]};
  NS=null; nsLuu(); delete open.lns; toTop=true; save();
  flash('Đã chốt ngân sách '+MONTH(d.getMonth()).toLowerCase()+' · Tiết kiệm '+money(s.tk)+'.','ok');
}
/* Lập lại ngân sách tháng đang chạy: bỏ bản chốt, quay về đủ các bước — số cũ điền sẵn để Vy sửa */
function lapLaiNS(){
  const d=nsThang(), k=ym(d), cu=(DB.nsChot||{})[k], th=MONTH(d.getMonth()).toLowerCase();
  if(!cu)return;
  if(!confirm('Lập lại ngân sách '+th+'? Vy sẽ đi lại các bước Góp → Khấu trừ → Hạn mức → Chốt; số đang chốt được điền sẵn.'))return;
  DB.nsChot=Object.assign({},DB.nsChot); delete DB.nsChot[k];
  memoClear(); NS=nsKhoiTao(d,cu); Object.keys(NS.gop).forEach(id=>{if(!goalList().some(g=>g.id===id))delete NS.gop[id];}); NS.dc.forEach(x=>{delete x.goc; delete x.tk; delete x.hoi; delete x.sau;});
  NS.ht=NS.ht.filter(x=>x.d>=iso(new Date())); nsLuu();   /* hẹn đã qua ngày: tiền về đã nằm trong Thu nợ ròng, không đếm lần nữa */
  if(tab==='home')open.lns=1; toTop=true; save(); render();
}
/* thẻ "Đã chốt ngân sách": tên + giờ chốt ở dòng đầu, hai con số chính ở dưới; dùng chung Tổng quan và tab Ngân sách (Vy 20/12/2026) */
function theNSXong(d){
  const x=DB.nsChot[ym(d)], t=new Date(x.luc), p=n=>String(n).padStart(2,'0'), o=(n,v)=>'<span><small>'+n+'</small><b>'+soAm(v)+'</b></span>';
  return '<div class="nsx-the"><div class="nsx-d"><i>✓</i><b>Đã chốt ngân sách '+MONTH(d.getMonth()).toLowerCase()+'</b><time>'+p(t.getDate())+'/'+p(t.getMonth()+1)+' · '+p(t.getHours())+':'+p(t.getMinutes())+'</time></div>'
    +'<div class="nsx-s">'+(x.lh!==undefined?o('Tiêu được theo nhóm',x.lh):'')+(x.tk!==undefined?o('Tiết kiệm',bud('tk',d)):'')+'</div></div>';
}
function khoiNSXong(){
  const x=(DB.nsChot||{})[ym(new Date())];
  return !x||Date.now()-x.luc>=3*864e5?'':theNSXong(nsThang());
}
function khoiNhacGhi(){
  const g=chuaGhiSo(); if(!g)return '';
  /* khối chốt sổ đã liệt kê ngày trống của tháng trước — đừng báo trùng */
  const c=chotCan(); if(c&&g.trong.every(d=>d.slice(0,7)===c.k))return '';
  return `<div class="warn">
    <b>${g.so===1?'Ngày '+ddmm(g.trong[0])+' chưa ghi nhận giao dịch'
                  :'Đã '+g.so+' ngày chưa cập nhật giao dịch'}</b>
    ${g.lanCuoi?`<div style="margin-top:3px">Lần cuối: ${g.lanCuoi}</div>`:''}
    <div style="display:flex;gap:14px;margin-top:9px">
      <button class="chk-btn" onclick="go('add')">Mở tab Nhập</button>
      <button class="chk-btn" style="color:var(--ink-3)" onclick="ngayKhongTieu()">Không phát sinh giao dịch</button>
    </div></div>`;
}
function alerts(){
  const out=[], d=cursor;
  if(ym(d)===ym(new Date())){const t=psTong(d)-psGiu(d); if(t)out.push({cls:t>0?'psx':'red',t:'Phát sinh sau khi chốt <b>'+soDau(t)+'</b>'+(t>0?' · chưa phân bổ':''),k:'ps'});}
  {const g=gopNhac(d); if(g)out.push(Object.assign(g,{xo:'gopNhac',nd:khoiGopNhac(d)}));}
  /* Tiết kiệm, Trả nợ, Cho mượn trả một lần đầu tháng nên không đo theo nhịp */
  const KHONGNHIP={tk:1,trano:1,muon:1};
  FLEX().forEach(g=>{
    if(KHONGNHIP[g.id])return;
    const b=avail(g.id,d); if(!b)return;
    const v=spentOf(g.id,d);
    /* chỉ còn cảnh báo đỏ; "tiêu nhanh hơn nhịp" đã chuyển vào khối Hạn mức cần chú ý ở Tổng quan */
    if(v>b)out.push({cls:'red',t:esc(g.sn||g.n)+' vượt hạn mức '+money(v-b),k:'over',g:g.id});
  });
  /* người có lịch hẹn thu: nhiều khoản nhưng một lịch → chỉ báo một lần */
  const daBao=new Set();
  DB.debts.forEach(dt=>{const i=debtInfo(dt), lv=dueLevel(i,dt.kind==='cho');
    if(dt.kind==='cho'&&['over','now','soon'].includes(lv.k)&&lichNg(ngKhoa(dt))){if(daBao.has(ngKhoa(dt)))return; daBao.add(ngKhoa(dt));}
    if(lv.k==='over'||lv.k==='now')out.push({cls:'red',t:esc(dt.name)+' — '+lv.txt,k:'debt'});
    else if(lv.k==='soon')out.push({cls:'amber',t:esc(dt.name)+' — '+lv.txt,k:'debt'});});
  htQua().forEach(x=>{const nd=khoiHtQua(x); out.push({cls:'amber',t:esc(x.p.ten)+' — qua ngày hẹn '+ddmm(x.d)+', còn '+money(x.a),k:'htQua',xo:'htqua'+NGK.indexOf(x.p.khoa),nd});});
  if(ym(d)===ym(new Date()))dcCanHoi(d).forEach(x=>out.push({cls:'amber',t:esc(x.r.ten)+' — xác nhận số đã chi',k:'dcNhac',xo:'dcn'+x.r.id,nd:khoiDcNhac(d,x)}));
  ungNhac().forEach(a=>out.push(Object.assign(a,{xo:'ung_'+a.x.id,nd:khoiUngNhac([a])})));
  /* lời hẹn chuyển tiết kiệm lúc chốt tháng trước: nhắc tới khi thấy đủ khoản chuyển thật (Vy 27/11/2026) */
  {const tr=new Date(d.getFullYear(),d.getMonth()-1,1), hen=tkHen(tr), con=hen-tkTraHen(d);
   if(hen&&con>0)out.push({cls:'amber',t:'Chuyển tiết kiệm đã hẹn lúc chốt '+MONTH(tr.getMonth()).toLowerCase()+': còn '+money(con)+' chưa thấy trong sổ',k:'add'});}
  const chk=bidvCheck();
  if(chk&&chk.diff!==0)out.push({cls:'red',t:'Số dư BIDV lệch '+money(Math.abs(chk.diff))+' so với ngân hàng',k:'bal'});
  /* giữ câu ngắn: khối này mỗi cảnh báo chỉ được một dòng, dài quá sẽ bị cắt cụt */
  chainGaps().filter(g=>g.d.slice(0,7)===ym(d)&&!g.ok&&!g.mirror).slice(0,2).forEach(g=>out.push({
    cls:g.why==='gio'?'grey':'amber',
    t:g.why==='sodu'
      ? 'Số dư ngân hàng '+ddmm(g.d)+(g.tm?' '+g.tm:'')+' có thể bị đọc sai — lệch '+money(Math.abs(g.gap))
      :g.why==='gio'
      ? 'Số dư lệch '+money(Math.abs(g.gap))+' trước '+ddmm(g.d)+' — có giao dịch chưa ghi giờ'
      : 'Thiếu một khoản '+(g.gap<0?'chi':'thu')+' khoảng '+money(Math.abs(g.gap))+' trước '+ddmm(g.d),
    k:'chain:'+g.key}));
  const chuaMa=fixedItems().filter(x=>!x.mp);
  if(ym(d)===ym(new Date())&&(DB.income||0)>0)payPeriods(d).ky.filter(k=>k.tre).forEach(k=>
    out.push({cls:'grey',t:'Lương kỳ '+k.i+' chưa về — dự trù đang tạm ước '+money(k.uoc),k:'budget'}));
  if(chuaMa.length)out.push({cls:'grey',t:chuaMa.length+' khoản cố định chưa gắn mã nhận diện',k:'budget'});
  const ds=daysSinceBackup(), gn=ggCo()?Math.floor((Date.now()-GG.luc)/864e5):0;
  if(ggCo()){if(gn>30)out.push({cls:'grey',t:'Đã '+gn+' ngày chưa đồng bộ Google',k:'backup'});}
  else if(DB.txns.length>=10&&(ds===null||ds>30))out.push({cls:'grey',t:ds===null?'Sổ chưa từng được sao lưu':'Đã '+ds+' ngày chưa sao lưu',k:'backup'});
  /* đỏ → vàng → xám, cùng màu giữ thứ tự cũ */
  const bac={red:0,amber:1,grey:2}; return out.sort((p,q)=>bac[p.cls]-bac[q.cls]);
}
function jump(k){
  if(k.slice(0,6)==='chain:'){open.chain=k.slice(6);render();
    setTimeout(()=>{const e=document.getElementById('sec-chain');if(e)e.scrollIntoView({block:'start'});},30);return;}
  if(k==='ps'){open.nsxps=true; psDs(cursor).forEach((x,i)=>{XO['psn'+i]=1;}); bTab='plan'; go('budget');
    setTimeout(()=>{const e=document.getElementById('sec-ps'); if(e)window.scrollTo({top:e.getBoundingClientRect().top+window.scrollY-90,behavior:'smooth'});},60); return;}
  if(k==='over'){bTab='run';open.bhm=true;go('budget');return;}
  if(k==='bal')open.bal=true;
  if(k==='backup'){go('set');return;}
  if(k==='budget'){go('budget');return;}
  if(k==='debt'){go('debt');return;}
  if(k==='add'){go('add');return;}
  if(k==='list'){go('list');return;}
  render();
  setTimeout(()=>{const e=document.getElementById('sec-'+k);if(e)e.scrollIntoView({block:'start'});},30);
}
/* một dòng gọn cho biết hai kỳ lương đang ở đâu */
function payNote(pp){
  if(!pp)return '';
  const ph=pp.ky.map(k=>'kỳ '+k.i+' '+(k.xong?'đã nhận '+money(k.nhan):(k.tre?'chưa về, đã qua ngày '+k.den+', ước ':'ước ')+money(k.uoc)));
  if(pp.ngoai)ph.push('thưởng và thu khác '+money(pp.ngoai));
  return ph.join(' · ')+(pp.xongCa?' · đã chốt':'');
}
function chainClose(){open.chain='';render();}
/* một dòng trong bảng giải thích: tên · ghi chú nhỏ · số tiền */
function LN(t,v,sub,neg){
  return `<div class="src" style="padding:9px 14px"><div style="min-width:0">
    <div class="src-n" style="font-size:13.5px">${t}</div>${sub?`<div class="src-m">${sub}</div>`:''}</div>
    <div class="src-a ${neg||v<0?'neg':''}" style="font-size:14px">${neg?'−':''}${money(v)}</div></div>`;
}
/* Số dương mà chưa đạt mục tiêu thì vàng, đạt thì xanh. Chỉ số ÂM mới được tô đỏ,
   để Vy không nhầm "để dành ít hơn mong muốn" với "âm tiền". */
/* dòng có số tô màu đúng bằng màu của ô lớn tương ứng phía trên, để đọc là biết tốt hay xấu */
function LNC(t,v,sub,mau){
  return `<div class="src" style="padding:9px 14px"><div style="min-width:0">
    <div class="src-n" style="font-size:13.5px">${t}</div>${sub?`<div class="src-m">${sub}</div>`:''}</div>
    <div class="src-a" style="font-size:15px;font-weight:700;color:${mau}">${money(v)}</div></div>`;
}
/* Soi một mốc số dư lệch: mốc trước → các giao dịch ở giữa → mốc sau. */
function chainPanel(key){
  const g=chainGap(key);
  if(!g)return `<div class="ok">Mốc số dư này đã khớp lại rồi.</div>`;
  const dt=s2=>s2?ddmm(s2.slice(0,10))+(s2.length>10?' '+s2.slice(11):''):'';
  let x=`<h2 class="hl" id="sec-chain"><i style="background:var(--info)"></i><b>Soi chuỗi số dư</b>
    <button style="background:none;border:0;padding:0;font-size:12px;font-weight:600;color:var(--jade)" onclick="chainClose()">đóng</button></h2>
    <div class="panel">
    <div class="daygroup">NGÂN HÀNG BÁO LÚC ${esc(dt(g.from))}</div>
    ${LN('Số dư gốc',g.fromB,'')}
    <div class="daygroup">${g.rows.length} GIAO DỊCH GIỮA HAI MỐC</div>`;
  g.rows.forEach(r=>{
    const nghi=g.culprit&&r===g.culprit;
    x+=`<div class="src" style="padding:9px 14px${nghi?';background:var(--tint)':''}"><div style="min-width:0">
      <div class="src-n" style="font-size:13.5px">${esc(r.name||'(không tên)')}</div>
      <div class="src-m">${ddmm(r.d)}${r.tm?' '+r.tm:' · <b>chưa ghi giờ</b>'}${r.b?' · ngân hàng báo số dư '+money(r.b):''}${nghi?' · nghi rơi nhầm khoảng':''}</div></div>
      <div class="src-a ${r.delta<0?'neg':''}" style="font-size:14px">${r.delta<0?'−':'+'}${money(Math.abs(r.delta))}</div></div>`;});
  x+=`<div class="src total"><div><div class="src-n">APP TÍNH RA</div>
      <div class="src-m">${short(g.fromB)} ${g.exp-g.fromB<0?'−':'+'} ${short(Math.abs(g.exp-g.fromB))}</div></div>
      <div class="src-a">${money(g.exp)}</div></div>
    <div class="src total"><div><div class="src-n">NGÂN HÀNG BÁO LÚC ${ddmm(g.d)}${g.tm?' '+g.tm:''}</div>
      <div class="src-m">lệch ${money(Math.abs(g.gap))} — ${g.gap<0?'app tính dư, tức sổ đang thiếu một khoản chi':'app tính thiếu, tức sổ đang thiếu một khoản thu'}</div></div>
      <div class="src-a">${money(g.b)}</div></div></div>
    <div class="sp"></div>`;
  const nghi=chainSuspects(g);
  if(nghi.length){
    x+=`<div class="stack-note" style="margin-bottom:8px"><span>Dò trong sổ thấy ${nghi.length} khoản bù vừa khít ${money(Math.abs(g.gap))}. Nếu Vy đã đối chiếu và chắc là không thiếu giao dịch nào, thì lệch nhiều khả năng do một trong những khoản này.</span></div>
      <div class="panel">`;
    nghi.forEach(k=>{x+=`<div class="src" style="padding:9px 14px"><div style="min-width:0">
      <div class="src-n" style="font-size:13.5px">${esc(k.t.n||'(không tên)')}</div>
      <div class="src-m">${ddmm(k.t.d)}${k.t.tm?' '+k.t.tm:''} · ${esc(srcOf(k.t.s).n)} · ${esc(k.ly)}</div></div>
      <div class="src-a ${k.delta<0?'neg':''}" style="font-size:14px">${k.delta<0?'−':'+'}${money(Math.abs(k.delta))}</div></div>`;});
    x+=`</div><div class="sp"></div>`;
  }
  if(g.why==='sodu'){
    const r=g.rows[g.rows.length-1];
    return x+`<div class="stack-note"><span>Lệch ${money(Math.abs(g.gap))} ở mốc này rồi lệch ngược đúng ${money(Math.abs(g.gap))} ngay mốc sau: không thiếu giao dịch nào, chỉ số dư ngân hàng của dòng <b>${esc(r.name||'không tên')}</b> (${ddmm(r.d)}${r.tm?' '+r.tm:''}) bị đọc nhầm. Đối chiếu ảnh BIDV: số dư sau giao dịch này phải là <b>${money(g.dung)}</b>. Sửa xong thì cả hai mốc đều khớp.</span></div>
      <div class="sp"></div><button class="btn" onclick="chainSuaB('${esc(key)}')">Sửa số dư thành ${money(g.dung)}</button>
      <div class="sp"></div><button class="btn ghost" onclick="chainAck('${esc(key)}')">Đã kiểm tra, không báo mốc này nữa</button>`;
  }
  x+=`<div class="stack-note"><span>`;
  if(g.why==='gio')x+=`Khoản <b>${esc(g.culprit.name||'không tên')}</b> chưa ghi giờ nên app xếp nó vào lúc 00:00 và tính vào khoảng này. Nếu thật ra nó xảy ra sau mốc trên thì chuỗi không hề thiếu gì — mở giao dịch đó điền giờ là hết lệch, hoặc bấm nút dưới để khỏi báo nữa.`;
  else if(nghi.length)x+=`Ngoài mấy khoản trên, lệch còn có thể do một giao dịch trong khoảng bị nhập thiếu hoặc thừa đúng ${money(Math.abs(g.gap))}, hoặc do số dư ${money(g.b)} ở mốc dưới gõ nhầm.`;
  else x+=`Không có khoản nào trong sổ bù vừa khít ${money(Math.abs(g.gap))}. Vậy hoặc là thiếu hẳn một giao dịch chưa nhập, hoặc một giao dịch trong khoảng bị nhập sai số tiền đúng ${money(Math.abs(g.gap))}, hoặc số dư ${money(g.b)} ở mốc dưới gõ nhầm. Đối chiếu danh sách trên với app BIDV là ra.`;
  x+=`</span></div>
    <div class="sp"></div><button class="btn ghost" onclick="chainAck('${esc(key)}')">Đã kiểm tra, không báo mốc này nữa</button>`;
  return x;
}
/* Bảng "Cách tính" của Dự báo cuối tháng + chỗ Vy chọn khoản không kiểm soát được.
   Chỉ tên và số — Vy muốn gọn, không dòng giải thích. */
function cachTinhFc(f){
  const R=(t,v,cls)=>`<div class="fc-row ${cls||''}"><span>${t}</span><b>${money(v)}</b></div>`;
  let x=`<div class="panel fc-det">
    <div class="daygroup dg-db1">TIÊU ĐỦ HẠN MỨC</div>
    ${R('Số tiền còn lại được dùng để chi',f.A1)}
    ${f.r1.map(r=>R('− '+esc(r.n),r.a,'sub')).join('')}
    ${R('CUỐI THÁNG',f.du1,'tot')}
    <div class="daygroup dg-db2 fc-dg"><span>THEO NHỊP TIÊU HẠN MỨC CÒN LẠI</span><small>còn ${f.conLai} ngày</small></div>`;
  x+=f.duocUoc?R('Số tiền còn lại được dùng để chi',f.A1)+f.r2.map(r=>R('− '+esc(r.n)+(r.cach==='da'?' <i>theo nhịp tiêu</i>':''),r.a,'sub')).join('')+R('CUỐI THÁNG',f.du2,'tot')
    :`<div class="fc-row"><span>chưa ước được, đợi qua mùng 5</span></div>`;
  /* công tắc chọn khoản đã chuyển sang tab Ngân sách (Vy duyệt 28/09) — ở đây chỉ còn đường dẫn */
  return x+`<button class="fc-lnk" onclick="bTab='plan';go('budget')">Chọn khoản tính theo nhịp tiêu ở tab Ngân sách ›</button></div>`;
}
/* Nhắc góp cuối tháng (Vy duyệt phác thảo 33, 16/12/2026) — thay khối Mục tiêu cũ ở Tổng quan (đã có tab Mục tiêu).
   Chỉ tháng đang chạy, chỉ khi còn ≤ 7 ngày (tính cả hôm nay) mà mục tiêu chưa góp đủ kế hoạch tháng.
   Còn cần góp của một mục tiêu = max(0, kế hoạch góp tháng đó lúc lập ngân sách − đã góp trong tháng).
   KHÔNG nhắc Tiết kiệm & Đầu tư (chuyển ở bước 4 lúc chốt sổ).
   Ví dụ (số giả): Quỹ dự phòng kế hoạch 300.000, đã góp 0 → 300.000; mục tiêu A 3.000.000, đã góp 2.000.000 → 1.000.000;
   tổng 1.300.000. */
function gopNhacDs(d){
  const kh=gopKeHoach(d)||{};
  return goalList().filter(g=>!laMtQuy(g)).map(g=>({g,kh:kh[g.id]||0,da:gopTx(g.id,d)})).filter(x=>x.kh>x.da).map(x=>Object.assign(x,{con:x.kh-x.da}));
}
function gopNhac(d){
  const now=new Date(); if(ym(d)!==ym(now))return null;
  const ngayCon=daysIn(d)-now.getDate()+1; if(ngayCon>7)return null;
  const ds=gopNhacDs(d); if(!ds.length)return null;
  const tong=ds.reduce((s,x)=>s+x.con,0), chua=ds.every(x=>!x.da);
  return {cls:'amber',k:'gopNhac',t:MONTH(d.getMonth())+' còn '+ngayCon+' ngày · '+(chua?'chưa góp, ':'')+'cần góp <b>'+money(tong)+'</b> cho mục tiêu'};
}
/* phần xổ dưới khung cảnh báo: chuẩn xổ chung, mỗi mục tiêu một dòng */
function khoiGopNhac(d){
  const ds=gopNhacDs(d); if(!ds.length)return '';
  return '<div class="sp"></div><div class="panel"><div class="tk-bang">'
    +ds.map(x=>ctS(esc(x.g.name)+' <small class="sm-c">đã góp '+money(x.da)+' / '+money(x.kh)+'</small>',x.con)).join('')
    +'</div><div class="gn-cuoi"><button class="chk-btn" onclick="go(\'goal\')">Mở tab Mục tiêu →</button></div></div>';
}
/* nút "Xem chi tiết" chữ xanh (cùng màu "Mở tab Nhập") — thay chữ "Cách tính" (Vy 28/09) */
function nutXem(k,id){
  return `<button class="fold xct"${id?` id="${id}"`:''} style="margin-top:8px" onclick="toggle('${k}')">
    <span><span class="xomui" data-mui="${k}" data-a="▾" data-b="▸">${open[k]?'▾':'▸'}</span> Xem chi tiết</span></button>`;
}
/* ==================== Quỹ phòng PCN (Vy duyệt phác thảo đợt 11b, 01/12/2026) ====================
   Tiền quỹ Vy đang giữ hộ = một KHOẢN PHẢI TRẢ cho quỹ (DB.debts, mode 'quy', mỗi người góp một hoặc nhiều khoản):
   nhận tiền góp = tiền vào nhưng không phải của Vy (giao dịch Đi vay); bỏ vào quỹ = trả khoản đó (Trả nợ, gắn
   khoản). Nhờ vậy bảng (1)…(5) vẫn cộng về đúng số dư. Khoản góp trước ngày bắt đầu theo dõi không có ngày
   (start '') và không có giao dịch — tiền đó đã nằm trong số dư đầu sổ. Không hiện ở tab Nợ (nguoiNo, debtTotals
   bỏ qua), không vào debtDue (không có hạn) nên "Số tiền còn lại được dùng để chi" không đổi.
   Ví dụ: người A 1.000.000 (400.000 trước ngày theo dõi + 600.000 sau), người B 200.000 trước ngày theo dõi
   → đang giữ 1.200.000; số dư 1.086.048 → của Vy −113.952 (đã tiêu lấn tiền quỹ). */
function quyNguoi(){
  const m={};
  (DB.debts||[]).filter(laQuy).forEach(d=>{const k=ngOf(d); (m[k]=m[k]||{ten:k,ds:[],tong:0,left:0}).ds.push(d);});
  return Object.values(m).map(p=>{p.ds.sort((a,b)=>(a.start||'').localeCompare(b.start||''));
    p.tong=p.ds.reduce((s,d)=>s+(d.principal||0),0); p.left=p.ds.reduce((s,d)=>s+debtInfo(d).left,0); return p;})
    .sort((a,b)=>b.tong-a.tong);
}
/* tiền quỹ chưa chuyển sang ZaloPay = đang giữ hộ − số dư ZaloPay (ZaloPay chỉ để tiền quỹ; Vy duyệt 14/12/2026) */
const quyChua=()=>quyGiu()-zpQuyCo();   /* = −zpLech(): ZaloPay trừ tiền của Vy (Vy 27/12/2026) */
const quyGiu=()=>(DB.debts||[]).filter(laQuy).reduce((s,d)=>s+debtInfo(d).left,0);
const quyTen=d=>!d.start||d.start<ngayBatDau()?'Trước '+ddmm(ngayBatDau()):ddmm(d.start);
/* dải cảnh báo: Số dư hiện tại (ba nguồn để chi) − quỹ chưa chuyển = số dư thực tế. Chuyển hết thì tự mất.
   Ví dụ (số giả): 500.000 − 1.200.000 = −700.000. */
/* Ngày hẹn chuyển tiền quỹ sang ZaloPay (DB.quyHen, Vy 20/12/2026): hẹn trong tháng hoặc chưa hẹn → trừ khỏi tiền tháng này;
   hẹn tháng sau → tháng này chưa trừ. Chuyển hết thì ngày hẹn tự bỏ (save). */
const quyTinh=()=>DB.quyHen&&DB.quyHen.slice(0,7)>ym(new Date())?0:quyCon();
/* tiền quỹ còn giữ chỗ ở mục Chuyển quỹ phòng = chưa chuyển − phần Vy đã xác nhận bù (phần đó nằm ở khoản chi biết trước): tổng chỉ trừ một lần */
const quyThang=d=>Math.max(0,quyTinh()-(ym(d)===ym(new Date())?dcBuCon(d):0));
/* ---- Phải bù tiền quỹ phòng (Vy 20/12/2026) ----
   Tiền giữ hộ từ trước tháng này đã tiêu vào, tới hẹn phải bù = chưa chuyển − nhận trong tháng (trừ phần trả lại) = quyNS().a.
   Tiền nhận trong tháng thì chuyển thẳng qua, không phải bù. Vy xác nhận → thành khoản chi biết trước (dc.bu), ghi ở Phát sinh.
   quyBuCan = còn chưa xác nhận, trừ phần ngân sách đã chốt có sẵn (dòng Chuyển quỹ phòng, hoặc mục tiêu chuyển quỹ chưa xóa).
   Ví dụ (số giả): chưa chuyển 1.000.000 − nhận trong tháng 500.000 = phải bù 500.000. */
function quyBuCan(d){
  const k=ym(d), c=(DB.nsChot||{})[k]; if(k!==ym(new Date())||daChotK(k)||!c||!c.gop||!c.gop.mt)return 0;
  const mk='qbc'+k; if(mk in _memo)return _memo[mk];
  const mt=(DB.goals||[]).filter(laMtQuy).reduce((s,g)=>s+(c.gop.mt[g.id]||0),0);
  return _memo[mk]=Math.max(0,quyNS(d).a-((c.quy||{}).a||0)-mt-(c.dc||[]).reduce((s,x)=>s+(x.bu?x.a:0),0));
}
function quyBuThem(){
  const d=new Date(), a=quyBuCan(d); if(!a)return 0; const c=DB.nsChot[ym(d)];
  c.dc=(c.dc||[]).concat([{id:'dcbu'+Date.now()+Math.random().toString(36).slice(2,5),ten:'Bù tiền quỹ phòng',ma:'gd',a,bu:1,sau:1,luc:Date.now(),d:iso(d)}]); memoClear(); return a;
}
function quyBuLuu(){const a=quyBuThem(); if(!a)return; save(); flash('Đã xác nhận bù '+money(a)+' tiền quỹ phòng · thành khoản chi biết trước.','ok');}
function khoiQuyBu(){
  const d=new Date(), a=quyBuCan(d), q=quyNS(d), th='tháng '+(d.getMonth()+1);
  return '<div class="tk-bang">'+ctS('Đang giữ, chưa chuyển',q.giu)+ctS('− Nhận trong '+th+(q.ra?' <small class="sm-c">đã trừ phần trả lại</small>':''),q.vao-q.ra)
    +(q.ck?ctS('+ Đã chuyển sang ZaloPay',q.ck):'')+ctS('<b>= Phải bù</b>',q.a)+(q.a!==a?ctS('Còn chưa xác nhận',a):'')
    +'</div><div class="gn-cuoi"><button class="chk-btn" onclick="quyBuLuu()">Xác nhận bù '+money(a)+'</button></div>';
}
const quyHenTT=()=>!DB.quyHen?'chua':DB.quyHen<iso(new Date())?'qua':'co';
function quyHenDong(){
  const tt=quyHenTT(), th=DB.quyHen?'tháng '+(+DB.quyHen.slice(5,7)):'';
  return '<button class="qh-dong qh-'+tt+'" onclick="if(!open.quy)toggle(\'quy\')"><i>'+(tt==='co'?'✓':'!')+'</i><span>'
    +(tt==='chua'?'<b>Chưa hẹn ngày chuyển quỹ</b> · bấm để đặt ngày':tt==='qua'?'<b>Đã qua ngày hẹn chuyển '+ddmm(DB.quyHen)+'</b> · bấm để ghi đã chuyển hoặc đổi ngày'
      :'Hẹn chuyển <b>'+ddmm(DB.quyHen)+'</b> · '+(quyTinh()?'đã trừ vào tiền '+th:'tháng này chưa trừ'))+'</span></button>';
}
function khoiQuyHen(chua){
  return '<div class="ps-qh"><span>Ngày phải chuyển '+money(chua)+' vào quỹ phòng</span><div><div class="ps-qd">'+dtInput('qh-d',DB.quyHen||'','toi')+'</div><button class="btn" onclick="quyHenLuu()">Lưu</button></div><small>'
    +(!DB.quyHen?'Chưa hẹn ngày nên vẫn trừ vào tiền tháng này cho chắc.':quyTinh()?'Trừ vào tiền được chi của tháng '+(+DB.quyHen.slice(5,7))+'. Xóa trống rồi Lưu để bỏ ngày hẹn.'
      :'Chuyển tháng sau nên tháng này chưa trừ. Tiền này vẫn là của phòng.')+'</small><div class="err" id="qh-loi" hidden></div></div>';
}
function quyHenLuu(){
  const v=dtRead((document.getElementById('qh-d')||{}).value||'','toi'); if(v===null||(v&&v<iso(new Date())))return quyLoi('qh-loi','Ngày phải từ hôm nay trở đi, gõ dạng dd/mm/yy.');
  DB.quyHen=v||''; save(); flash(v?'Đã hẹn chuyển quỹ ngày '+ddmm(v)+'.':'Đã bỏ ngày hẹn chuyển quỹ.','ok');
}
/* Các dòng nhắc của quỹ phòng nằm ngay trong khối quỹ ở đầu Tổng quan (Vy 20/12/2026), không ở khung cảnh báo chung:
   cần xác nhận bù · phần Vy góp chưa ghi (bấm thì xổ ra nút) · đã giữ riêng bao nhiêu cho quỹ. */
function quyNhac(){
  const d=new Date(), bu=quyBuCan(d), du=quyDu(), vy=quyVy().con-du, giu=dcBuCon(d);
  const xo=(k,t,nd)=>'<button class="qh-dong qh-chua" data-tg="'+k+'" aria-expanded="'+!!open[k]+'" onclick="toggle(\''+k+'\')"><i>!</i><span>'+t+'</span><span class="xomui qh-mui" data-mui="'+k+'" data-a="▾" data-b="›">'+(open[k]?'▾':'›')+'</span></button>'
    +'<div class="xow" data-xo="'+k+'" data-open="'+(open[k]?1:0)+'"><div class="qh-nd">'+nd+'</div></div>';
  return (bu?xo('quyBu','Cần bù <b>'+money(bu)+'</b> · bấm để xác nhận',khoiQuyBu()):'')
    +(du?xo('quyDu','Chưa ghi <b>'+money(du)+'</b> Vy góp quỹ · bấm để ghi','<div class="tk-bang">'+ctS('Vy góp, đã ở ZaloPay',du)+'</div><div class="gn-cuoi"><button class="chk-btn" onclick="quyVyLuu()">Ghi phần Vy góp</button></div>'):'')
    +(giu||vy?'<button class="qh-dong qh-co" onclick="toggle(\'quy\')"><i>✓</i><span>Đã giữ: '+[giu?'bù <b>'+money(giu)+'</b>':'',vy?'Vy góp <b>'+money(vy)+'</b>':''].filter(Boolean).join(' · ')+'</span></button>':'');
}
function khoiQuyBao(soDu){
  if(quyNguoi().length)return theQuy(soDu);
  const g=quyChua(), nh=quyNhac(); if(g<=0)return nh?'<div class="qn-dai">'+nh+'</div>':'';
  const cua=soDu-g, o=(t,v,c)=>'<span class="o"><small>'+t+'</small><b class="'+(c||'')+'">'+soAm(v)+'</b></span>';
  return '<div class="qn-dai"><button class="qn-bt" data-tg="quy" aria-expanded="'+(open.quy?'true':'false')+'" onclick="toggle(\'quy\')">'
    +o('Số dư hiện tại',soDu)+'<i>−</i>'+o('Quỹ chưa chuyển',g)+'<i>=</i>'+o('Số dư thực tế',cua,cua<0?'am':'duong')
    +'<span class="xomui" data-mui="quy" data-a="▾" data-b="›">'+(open.quy?'▾':'›')+'</span></button>'+quyHenDong()+nh
    +'<div class="xow" data-xo="quy" data-open="'+(open.quy?1:0)+'"><div class="qn-ct tk-bang">'+khoiQuy()+'</div></div></div>';
}
/* chi tiết quỹ phòng, theo chuẩn xổ nhiều cấp: Đã góp → người → từng lần · Đã chi từ quỹ · Đang ở ZaloPay · Chưa chuyển */
function khoiQuy(){
  const ng=quyNguoi(); if(!ng.length)return '';
  const tong=ng.reduce((s,p)=>s+p.tong,0), giu=quyGiu(), zp=balances().zp||0, chua=giu-zp, vy=quyVy().con-quyDu(), ckTong=Math.max(0,chua)+vy;
  const dg=(d,n,v)=>'<div class="c3-r">'+(d?'<span class="c3-d">'+d+'</span>':'')+'<span class="c3-n sm-wrap">'+esc(n)+'</span><b>'+soAm(v)+'</b></div>';
  const raQ=[].concat(...(DB.debts||[]).filter(laQuy).map(d=>debtTxns(d.id))).sort((p,q)=>p.d<q.d?-1:1);
  const chi=raQ.filter(t=>t.quy!==2), tra=raQ.filter(t=>t.quy===2);
  const ck=DB.txns.filter(t=>dNguon(t,'zp')&&!laVyGop(t)).sort((p,q)=>p.d<q.d?-1:1);
  let h='<div class="xo-in ct-in"><div class="qn-net"><span>Tổng tiền quỹ NET</span><b>'+soAm(giu)+'</b></div>'+ct2('qngop','Đã góp',tong,ng.map((p,i)=>ct2('qnng'+i,esc(quyTenGon(p.ten)),p.tong,p.ds.map(d=>dg('',quyTen(d),d.principal||0)).join(''),p.ds.length+' lần')).join(''),ng.length+' người');
  if(tra.length)h+=ct2('qntra','Đã trả lại',-sum(tra),tra.map(t=>dg(ddmm(t.d),quyTenGon(t.qn),t.a)).join(''),tra.length+' khoản');
  if(chi.length)h+=ct2('qnchi','Đã chi từ quỹ',-sum(chi),chi.map(t=>dg(ddmm(t.d),t.n,t.a)).join(''),chi.length+' khoản');
  h+=ct2('qnzp','Đang ở ZaloPay',zp,ck.map(t=>dg(ddmm(t.d),t.n,dNguon(t,'zp'))).join(''),ck.length+' khoản')+ctS('Chưa chuyển sang ZaloPay',chua);
  const nguon=(id,mac)=>'<select id="'+id+'">'+SRC.filter(s=>s.id!=='mb').map(s=>'<option value="'+s.id+'"'+(s.id===mac?' selected':'')+'>'+s.n+'</option>').join('')+'</select>';
  /* phải chuyển khi đến hẹn gồm gì: nhận trong tháng chuyển thẳng · phải bù · phần Vy góp */
  {const nay=new Date(), th='tháng '+(nay.getMonth()+1), bu=Math.min(Math.max(0,chua),quyNS(nay).a), can=quyBuCan(nay);
    if(ckTong>0&&quyTinh())h+=ct2('qnph','Phải chuyển khi đến hẹn',ckTong,ctS('Nhận '+th+', chuyển qua',Math.max(0,chua)-bu)+(bu?ctS('Phải bù, giữ từ trước '+th+(!can?' <small class="sm-c">chi biết trước</small>':''),bu):'')+(vy?ctS('Phần Vy góp'+(quyVy().dc?' <small class="sm-c">chi biết trước</small>':''),vy):''))
      +(can?'<div class="gn-cuoi"><button class="chk-btn" onclick="quyBuLuu()">Xác nhận bù '+money(can)+'</button></div>':'');}
  if(chua>0)h+=khoiQuyHen(chua);
  h+=`<div class="qn-nut"><button class="chk-btn" onclick="toggle('quyGop')">+ Ghi tiền góp</button>${ckTong>0?`<button class="chk-btn" onclick="toggle('quyCk')">Chuyển vào ZaloPay</button>`:''}${giu>0?`<button class="chk-btn" onclick="toggle('quyBo')">Ghi chi từ quỹ</button>`:''}</div></div>
    <div class="xow" data-xo="quyGop" data-open="${open.quyGop?1:0}"><div class="qx-form">
      <div class="fld"><span>Người góp</span><input id="qg-ten" list="qg-ds" placeholder="Họ tên"><datalist id="qg-ds">${ng.map(p=>`<option value="${esc(p.ten)}">`).join('')}</datalist></div>
      <div class="fld"><span>Số tiền</span><input id="qg-a" inputmode="numeric" placeholder="200.000" oninput="this.value=fmtTien(this.value)"></div>
      <label class="qx-truoc"><input type="checkbox" id="qg-truoc" checked onchange="document.getElementById('qg-ngay').style.display=this.checked?'none':''"> Góp trước ${ddmm(ngayBatDau())} (trước khi theo dõi — không cần ngày)</label>
      <div id="qg-ngay" style="display:none"><div class="two"><div class="fld"><span>Ngày</span>${dtInput('qg-d',iso(new Date()),'qua','')}</div>
        <div class="fld"><span>Vào nguồn</span>${nguon('qg-s','bidv')}</div></div></div>
      <div class="err" id="qg-loi" hidden></div>
      <button class="btn" onclick="quyGopLuu()">Ghi tiền góp</button></div></div>
    <div class="xow" data-xo="quyCk" data-open="${open.quyCk?1:0}"><div class="qx-form">
      <div class="two"><div class="fld"><span>Số tiền chuyển</span><input id="qc-a" inputmode="numeric" value="${money(ckTong)}" oninput="this.value=fmtTien(this.value)"></div>
        <div class="fld"><span>Từ nguồn</span><select id="qc-s">${SRC_TIEU.map(s=>`<option value="${s.id}">${s.n}</option>`).join('')}</select></div></div>
      <div class="fld"><span>Ngày</span>${dtInput('qc-d',iso(new Date()),'qua','')}</div>
      ${vy>0?`<div class="mtg-goi">Gồm <b>${money(Math.max(0,chua))}</b> tiền quỹ giữ hộ và <b>${money(vy)}</b> phần Vy góp.</div>`:''}
      <div class="err" id="qc-loi" hidden></div>
      <button class="btn" onclick="quyCkLuu()">Ghi chuyển vào ZaloPay</button></div></div>
    <div class="xow" data-xo="quyBo" data-open="${open.quyBo?1:0}"><div class="qx-form">
      <div class="two"><div class="fld"><span>Phòng đã chi</span><input id="qb-a" inputmode="numeric" placeholder="50.000" oninput="this.value=fmtTien(this.value)"></div>
        <div class="fld"><span>Trả từ nguồn</span>${nguon('qb-s','zp')}</div></div>
      <div class="two"><div class="fld"><span>Mua gì</span><input id="qb-n" placeholder="Nước uống"></div>
        <div class="fld"><span>Ngày</span>${dtInput('qb-d',iso(new Date()),'qua','')}</div></div>
      <div class="err" id="qb-loi" hidden></div>
      <button class="btn" onclick="quyBoLuu()">Ghi chi từ quỹ</button></div></div>`;
  return h;
}
/* ==================== Quỹ phòng PCN · thẻ gọn, ZaloPay chia phần (Vy duyệt phác thảo 45–52, 27/12/2026) ====================
   ZaloPay chỉ để tiền quỹ, nhưng có thể có tiền của Vy: lần chuyển vào Vy ghi là tiền của mình (DB.zpDu: {id,d,a,md,gd}), tiền lãi
   (thu nhóm Lãi ở ZaloPay), khoản thu khác. Vy chi / chuyển ra từ ZaloPay như giao dịch thường, chọn "Tiền này là" (t.zpm = mục đích | 'lai').
   Tiền của Vy ở ZaloPay = Σ zpDu + tiền vào không phải quỹ − tiền ra không phải quỹ.
   Phần quỹ thật có ở ZaloPay = ZaloPay − max(0, tiền của Vy): Vy tiêu quá phần của mình là tiêu vào tiền quỹ.
   Lệch = phần quỹ có ở ZaloPay − Tổng tiền quỹ NET. Dương: dư chưa rõ (ghi là tiền góp hoặc tiền của Vy). Âm: chưa chuyển (trừ vào tiền thật).
   Ví dụ (số giả): ZaloPay 2.158.500, tiền của Vy 500.000 + lãi 8.500 − 300.000 = 208.500 → quỹ có 1.950.000 = NET 1.950.000, khớp. */
const laTxQuy=t=>{ if(t.quy||t.vq||t.qn||laVyGop(t))return true; const id=t.debt||debtLinks()[String(t.id)]; return !!id&&(DB.debts||[]).some(d=>d.id===id&&laQuy(d)); };
function zpVy(){
  if('zpvy' in _memo)return _memo.zpvy;
  const vao=[], ra=[];
  (DB.zpDu||[]).forEach(x=>vao.push({d:x.d,n:x.md,a:x.a,du:x}));
  DB.txns.forEach(t=>{ const x=dNguon(t,'zp'); if(!x||laTxQuy(t))return;
    if(t.t==='mv'&&x>0)return; if(x>0)vao.push({d:t.d,n:t.n,a:x,t}); else ra.push({d:t.d,n:t.n,a:-x,t}); });
  return _memo.zpvy={vao,ra,tong:vao.reduce((s,x)=>s+x.a,0)-ra.reduce((s,x)=>s+x.a,0)};
}
const zpQuyCo=()=>(balances().zp||0)-Math.max(0,zpVy().tong);
const zpLech=()=>zpQuyCo()-quyGiu();
/* ghi thêm X là tiền của Vy mà quỹ không bị thiếu: ZaloPay − max(0, V+X) ≥ NET → X ≤ ZaloPay − NET − V (V âm khi Vy đã tiêu ở ZaloPay nhiều hơn phần đã ghi) */
const zpDuMax=()=>(balances().zp||0)-quyGiu()-zpVy().tong;
/* NET từng người = góp − trả lại; phần phòng đã chi đứng riêng */
function quyNet(){
  return quyNguoi().map(p=>{const tra=[].concat(...p.ds.map(d=>debtTxns(d.id))).filter(t=>t.quy===2), ta=tra.reduce((s,t)=>s+t.a,0);
    return Object.assign({},p,{tra,traA:ta,net:p.tong-ta});}).sort((a,b)=>b.net-a.net);
}
const quyChiPhong=()=>[].concat(...(DB.debts||[]).filter(laQuy).map(d=>debtTxns(d.id))).filter(t=>t.quy!==2).sort((p,q)=>p.d<q.d?-1:1);
/* ---- thẻ quỹ ở đầu Tổng quan ---- */
function theQuy(soDu){
  const giu=quyGiu(), l=zpLech(), ng=quyNet(), co=Math.min(zpQuyCo(),balances().zp||0);
  const zl=l>0?['du','dư '+money(l)+' · ghi ›','qfMo(\'du\')']:l<0?['thieu','chưa chuyển '+money(-l),'']:['ok','✓ khớp',''];
  let h='<div class="qf-the"><button class="qf-gon" data-tg="quy" aria-expanded="'+!!open.quy+'" onclick="toggle(\'quy\')">'
    +'<span class="qf-ten">Quỹ phòng PCN</span>'
    +'<span class="qf-hang"><b>'+soAm(giu)+'</b><span class="qf-tag">Quỹ NET</span><span class="qf-tag xam">'+ng.length+' người</span></span>'
    +'<span class="xomui qf-mui" data-mui="quy" data-a="▾" data-b="›">'+(open.quy?'▾':'›')+'</span></button>'
    +'<button class="qf-zl '+zl[0]+'"'+(zl[2]?' onclick="'+zl[2]+'"':' tabindex="-1"')+'><span><i></i>Quỹ ở ZaloPay <b>'+soAm(co)+'</b></span><em>'+zl[1]+'</em></button>';
  if(l<0){const cua=soDu+l; h+='<div class="qf-thuc"><span>Số dư thực tế<small>= số dư hiện tại '+money(soDu)+' − '+money(-l)+'</small></span><b class="'+(cua<0?'am':'duong')+'">'+soAm(cua)+'</b></div>';}
  h+='<div class="xow" data-xo="quy" data-open="'+(open.quy?1:0)+'"><div class="qf-ct tk-bang">'+qfChiTiet(l)+'</div></div>'
    +'<div class="qf-nut"><button onclick="qfMo(\'gop\')">Ghi góp</button><button onclick="qfMo(\'chi\')">Ghi chi</button><button onclick="qfMo(\'dc\')">Đối chiếu</button></div>';
  return h+(l<0?quyHenDong():'')+quyNhac()+'</div>';
}
const qfTh=(d,n,v,cls)=>'<div class="c3-r">'+(d?'<span class="c3-d">'+d+'</span>':'')+'<span class="c3-n sm-wrap">'+esc(n)+'</span><b'+(cls?' class="'+cls+'"':'')+'>'+v+'</b></div>';
/* dòng bấm được (chỉ dòng phân loại và lần góp trước ngày theo dõi): bấm → xổ hai nút Sửa / Xóa ngay dưới dòng */
function qfDongR(k,d,n,v,nut,cls){
  return '<button class="c3-r qf-r'+(open[k]?' on':'')+'" data-qfl="'+k+'" onclick="qfDongMo(\''+k+'\')">'+(d?'<span class="c3-d">'+d+'</span>':'')+'<span class="c3-n sm-wrap">'+esc(n)+'</span><b'+(cls?' class="'+cls+'"':'')+'>'+v+'</b></button>'
    +'<div class="xow" data-xo="'+k+'" data-open="'+(open[k]?1:0)+'"><div class="qf-ln">'+nut+'</div></div>';
}
const qfSX=(loai,id)=>'<button class="sua" onclick="qfMo(\''+loai+'\',\''+id+'\')">Sửa</button><button class="xoa" onclick="qfHoiXoa(\''+loai+'\',\''+id+'\')">Xóa</button>';
let QFD='';
let QFB=['',0];   /* bấm đúp vào khoản cố định chưa trả → mở thẳng hộp Đối chiếu */
function qfDongMo(k){
  const luc=Date.now(), dup=k.indexOf('qfl-fc')===0&&QFB[0]===k&&luc-QFB[1]<350; QFB=[k,luc]; if(dup)return fxdcMo(k.slice(6));
  const cu=QFD; if(cu&&cu!==k&&open[cu]){toggle(cu); const b=document.querySelector('[data-qfl="'+cu+'"]'); if(b)b.classList.remove('on');}
  toggle(k); QFD=open[k]?k:''; const b=document.querySelector('[data-qfl="'+k+'"]'); if(b)b.classList.toggle('on',!!open[k]);
}
function qfChiTiet(l){
  const ng=quyNet(), chi=quyChiPhong(), th=quyTenGon;
  const gop=d=>d.gd||d.start?qfTh(d.start?ddmm(d.start):'','Góp quỹ',soAm(d.principal||0))
    :qfDongR('qfl-g-'+d.id,'',quyTen(d),soAm(d.principal||0),'<span class="qf-lngoi">Góp trước ngày theo dõi</span>'+qfSX('sgop',d.id));
  let h='<div class="xo-in ct-in">'+ct2('qnng','Người góp',ng.reduce((s,p)=>s+p.net,0),ng.map((p,i)=>ct2('qnp'+i,esc(th(p.ten)),p.net,
      p.ds.map(gop).join('')+p.tra.map(t=>qfTh(ddmm(t.d),'Trả lại',soAm(-t.a))).join(''),p.traA?'trả lại '+money(p.traA):'')).join(''),ng.length+' người');
  if(chi.length)h+=ct2('qnchi','Đã chi cho phòng',-chi.reduce((s,t)=>s+t.a,0),chi.map(t=>qfTh(ddmm(t.d),t.n,soAm(-t.a))).join(''),chi.length+' khoản');
  /* còn tiền chưa chuyển: phải chuyển gồm gì + ngày hẹn (như khối cũ) */
  if(l<0){const nay=new Date(), th2='tháng '+(nay.getMonth()+1), chua=-l, vy=quyVy().con-quyDu(), bu=Math.min(chua,quyNS(nay).a), can=quyBuCan(nay);
    if(quyTinh())h+=ct2('qnph','Phải chuyển khi đến hẹn',chua+vy,ctS('Nhận '+th2+', chuyển qua',chua-bu)+(bu?ctS('Phải bù, giữ từ trước '+th2+(!can?' <small class="sm-c">chi biết trước</small>':''),bu):'')+(vy?ctS('Phần Vy góp'+(quyVy().dc?' <small class="sm-c">chi biết trước</small>':''),vy):''));
    h+=khoiQuyHen(chua);}
  return h+'</div>';
}
/* ---- dòng ZaloPay ở dải nguồn tiền: chia phần Quỹ PCN · từng mục đích · Lãi (· Thu khác · Chưa chọn mục), mỗi phần + / − theo giao dịch.
   Lần chuyển vào đã phân loại: phần đó rời Quỹ PCN, sang mục đích ("Đã chuyển vào"). Tới hết tháng d; trước tháng d gộp thành Đầu tháng. ---- */
function zpPhan(d){
  const k0=ym(d), dau=iso(new Date(d.getFullYear(),d.getMonth(),1)), cuoi=iso(new Date(d.getFullYear(),d.getMonth()+1,0));
  const P={quy:{ten:'Quỹ PCN',ds:[],dau:0}}, du=DB.zpDu||[];
  du.forEach(x=>{P[x.id]={ten:x.md,ds:[],dau:0};}); P.lai={ten:'Lãi',ds:[],dau:0};
  const them=(k,ten,o)=>{ if(o.d>cuoi)return; const p=P[k]=P[k]||{ten,ds:[],dau:0}; if(o.d<dau)p.dau+=o.a; else p.ds.push(o); };
  DB.txns.forEach(t=>{ const x=dNguon(t,'zp'); if(!x||laVyGop(t))return;
    if(t.t==='mv'&&x>0&&!laTxQuy(t)){const g=du.filter(z=>z.gd===String(t.id)), vy=g.reduce((s,z)=>s+z.a,0);
      g.forEach(z=>them(z.id,'',{d:t.d,n:'Đã chuyển vào',a:z.a,du:z}));
      if(x-vy)them('quy','',{d:t.d,n:t.n+(vy&&!t.zpc?' · phần quỹ':''),a:x-vy,ck:t.zpc?t:null}); return;}
    if(laTxQuy(t))return them('quy','',{d:t.d,n:t.n,a:x});
    if(x>0)return t.c==='tkhac_lai'?them('lai','',{d:t.d,n:t.n,a:x}):them('thu','Thu khác',{d:t.d,n:t.n,a:x});
    them(t.zpm&&P[t.zpm]&&t.zpm!=='quy'?t.zpm:'cho','Chưa chọn mục',{d:t.d,n:t.n,a:x,t}); });
  du.filter(z=>!z.gd||!DB.txns.some(t=>String(t.id)===z.gd)).forEach(z=>them(z.id,'',{d:z.d,n:'Đã chuyển vào',a:z.a,du:z}));
  return Object.keys(P).map(k=>{const p=P[k]; p.ds.sort((a,b)=>a.d<b.d?-1:1); return Object.assign({k},p,{tong:p.dau+p.ds.reduce((s,y)=>s+y.a,0)});})
    .filter(p=>p.ds.length||p.dau);
}
function ngZp(d,v,cur){
  const ps=zpPhan(d), l=cur?zpLech():0;
  const gd=(p,y,i)=>{const so=(y.a<0?'−':'+')+money(Math.abs(y.a)), cl=y.a<0?'zpx-am':'zpx-duong';
    if(y.du&&cur)return qfDongR('qfl-z'+p.k+i,ddmm(y.d),y.n,so,qfSX('svy',y.du.id),cl);
    if(y.t&&p.k==='cho'&&cur)return '<button class="c3-r qf-r" onclick="qfMo(\'zpm\',\''+y.t.id+'\')"><span class="c3-d">'+ddmm(y.d)+'</span><span class="c3-n sm-wrap">'+esc(y.n)+' <small class="zpx-cho">· chọn mục ›</small></span><b class="'+cl+'">'+so+'</b></button>';
    if(y.ck){const ps=y.ck.zpc.filter(p=>p.l!=='cua'); return '<div class="zpc">'+ct2('zpc'+y.ck.id,'<span class="c3-d zpc-d">'+ddmm(y.d)+'</span>'+esc(y.n),'<span class="'+cl+'">'+so+'</span>',ps.map(p=>ctS(esc(zpcTen(p)),'<span class="zpx-duong">+'+money(p.a)+'</span>')).join(''),ps.length+' phần')+'</div>';}
    return qfTh(ddmm(y.d),y.n,so,cl);};
  let c=ps.map(p=>ct2('zpp'+p.k,p.k==='cho'?'<span class="zpx-cho">Chưa chọn mục</span>':esc(p.ten),p.tong,
      (p.dau?qfTh('','Đầu tháng',(p.dau<0?'−':'+')+money(Math.abs(p.dau))):'')+p.ds.map((y,i)=>gd(p,y,i)).join(''),p.ds.length?p.ds.length+' khoản':'')).join('')
    +(l>0?ctS('<span class="zpx-cho">Dư chưa rõ</span> <small class="sm-c">trong Quỹ PCN</small>',l):'');
  if(!ps.length)c=ctS('Đầu tháng','+0');
  if(cur){const dc=DB.checks&&DB.checks.zp, n=dc?Math.floor((Date.now()-dc)/864e5):null;
    c+='<div class="ngd-dc"><span>'+(dc?(n===0?'đã đối chiếu hôm nay':'đã đối chiếu '+n+' ngày trước'):'chưa đối chiếu lần nào')+'</span><button class="chk-btn" onclick="qfMo(\'dc\')">đối chiếu</button></div>';}
  return ctX('ngzp','',srcOf('zp').n,v,'',c);
}
/* ==================== Góp mục tiêu ở ô nhóm · chia khoản chuyển vào ZaloPay (Vy duyệt phác thảo 55, 27/12/2026) ====================
   Góp mục tiêu: nút xanh ở ô nhóm và mục GÓP MỤC TIÊU đầu bảng chọn nhóm. Chọn mục tiêu → t.mt, nhóm tự theo hạng mục của mục tiêu
   (không thuộc hạng mục nào, như Quỹ dự phòng → Gửi tiết kiệm). Khoản chuyển sang / ra MB dùng cùng nút, mở hộp chọn mục tiêu. */
const mtMa=g=>{const c=mtMuc(g); if(!c)return 'tk_gui'; if(String(c).includes('_'))return c; const gr=groupOf(c); return gr.id===c&&gr.subs&&gr.subs[0]?gr.subs[0][0]:c;};
const coMTp=t=>!!t&&t.t==='chi'&&!t.qn&&!t.quy&&!t.sg&&!laUng(t)&&!['muon','trano'].includes(t.c?groupOf(t.c).id:'')&&goalList().length>0;
function mtPill(t,mode,ref,kind){
  return '<div class="qp-hang" onclick="event.stopPropagation()"><button class="pill mtp" onclick="openPicker(\''+mode+'\',\''+ref+'\',\''+kind+'\')">Góp: '+esc(tenMT(t.mt))+' ▾</button><span class="mtp-nhom">'+esc(labelOf(t.c))+'</span></div>';
}
function pkMtKhoi(t){
  return '<div class="stack-note"><span>GÓP MỤC TIÊU</span></div><div class="mtp-ds">'
    +goalList().map(g=>'<button class="chip mtp-chip'+(t.mt===g.id?' on':'')+'" onclick="pkMT(\''+g.id+'\')">'+esc(g.name)+'<small>'+esc(labelOf(mtMa(g)))+'</small></button>').join('')+'</div>'
    +'<span class="qf-lngoi pk-goi">'+(t.mt?'Chọn một nhóm bên dưới thì khoản này không còn là góp mục tiêu.':'Chọn mục tiêu thì nhóm tự theo hạng mục của mục tiêu đó.')+'</span><div style="height:12px"></div>';
}
function pkMT(id){const g=goalList().find(x=>x.id===id), pk=picker; if(!g||!pk)return; pickCode(mtMa(g),id);}
/* khoản chuyển MB: hộp chọn mục tiêu (pending hoặc đã lưu) */
const coMvMT=t=>!!t&&t.t==='mv'&&!t.doi&&!!deDong(t);
function mvMtPill(t,mode,ref){
  const rut=deDong(t)<0, g=mvGoal(t), mo="QF={loai:'mtc',mode:'"+mode+"',ref:'"+ref+"'};qfVe()";
  return '<div class="cat-meta" style="margin:9px 0 7px"><span>'+(rut?'Rút từ mục tiêu':'Góp cho mục tiêu')+'</span></div><div class="qp-hang" onclick="event.stopPropagation()">'
    +(g?'<button class="pill mtp" onclick="'+mo+'">'+(rut?'Rút: ':'Góp: ')+esc(tenMT(g))+' ▾</button>'
       :'<button class="pill mtp mo" onclick="'+mo+'">'+(rut?'rút từ mục tiêu':'góp mục tiêu')+' ▾</button><span class="mtp-nhom">đang tính là Tiết kiệm &amp; Đầu tư</span>')+'</div>';
}
function mtcNoi(q){
  const t=gdCua(q.mode,q.ref); if(!t)return ''; const rut=deDong(t)<0, v=q.v!==undefined?q.v:mvGoal(t);
  return '<h3>'+(rut?'Rút từ mục tiêu':'Góp cho mục tiêu')+'</h3><p>'+ddmm(t.d)+' · '+esc(t.n)+' · <b>'+money(t.a)+'</b></p>'
    +'<div class="qf-ch">'+goalList().map(g=>'<button class="'+(v===g.id?'on':'')+'" onclick="QF.v=\''+g.id+'\';qfVe()"><span>'+esc(g.name)+'<small>'+(g.auto?'để ở MB':esc(labelOf(mtMa(g))))+'</small></span><i>✓</i></button>').join('')
    +'<button class="'+(v===''?'on':'')+'" onclick="QF.v=\'\';qfVe()"><span>Không phải góp mục tiêu<small>tính là Tiết kiệm &amp; Đầu tư</small></span><i>✓</i></button></div>'
    +'<button class="btn" onclick="mtcLuu()">Lưu</button><button class="qf-huy" onclick="qfDong()">Hủy</button>';
}
/* ==================== Mua hộ · tag ở dòng giao dịch (Vy duyệt phác thảo 57, 29/12/2026) ==================== */
const coMh=t=>!!t&&t.t==='mv'&&t.s2==='mb'&&t.s!=='mb'&&!t.doi;
const tenMh=t=>{const m=laMhChi(t)&&txById()[t.mh]; return m&&m.mh?m.mh.n:'';};
/* dòng bảng (1)…(5): chỉ hiện ở tháng có nhận hoặc trả tiền mua hộ */
function dongMuaHo(d){
  const m=mhThang(d); if(!m.vao.length&&!m.ra.length)return '';
  const ds=mhMv();
  const con=(m.vao.length?ct2('c6mv','Nhận để mua hộ',m.nhan,m.vao.map(u=>ds.filter(x=>x.mh.tu===String(u.id)).map(x=>'<div class="c3-r"><span class="c3-d">'+ddmm(u.d)+'</span><span class="c3-n sm-wrap">'+esc(x.mh.n)+' <small>· từ '+esc(u.n)+'</small></span><b>'+money(x.a)+'</b></div>').join('')).join(''),''):'')
    +(m.ra.length?ct2('c6mr','Đã trả',-m.tra,m.ra.map(x=>'<div class="c3-r"><span class="c3-d">'+ddmm(x.d)+'</span><span class="c3-n sm-wrap">'+esc(tenMh(x)||x.n)+' <small>· '+esc(x.n)+'</small></span><b>−'+money(x.a)+'</b></div>').join(''),m.ra.length>1?m.ra.length+' món':''):'');
  return ctX('ct6m','','± Tiền mua hộ',(m.v<0?'−':'+')+money(Math.abs(m.v)),'Không tính vào thu, chi',con);
}
/* MB xổ "Đang giữ theo mục đích": Mục tiêu · Mua hộ (món đang giữ + món trả trong tháng này; tháng sau chỉ còn món chưa trả) · Tiết kiệm */
function mbMucDich(d,v){
  const k=ym(d), g=mbGiu(d), tg=g.reduce((s,y)=>s+y.a,0);
  const giu=mhMv().filter(m=>m.d.slice(0,7)<=k&&(()=>{const r=mhTra(m); return !r||r.d.slice(0,7)>=k;})());
  const dang=giu.filter(m=>{const r=mhTra(m); return !r||r.d.slice(0,7)>k;}), tm=dang.reduce((s,m)=>s+m.a,0);
  if(!g.length&&!giu.length)return '';
  const mh=giu.map(m=>{const r=mhTra(m), da=r&&r.d.slice(0,7)<=k;
    return '<div class="c3-r"><span class="c3-n sm-wrap">'+esc(m.mh.n)+' <small class="'+(da?'':'zpx-cho')+'">· '+(da?'đã trả '+ddmm(r.d):'cần giữ để trả')+'</small></span><b'+(da?' class="mh-xong"':'')+'>'+money(m.a)+'</b></div>';}).join('');
  return ct2('ngmbg','Đang giữ theo mục đích',v,
    (g.length?ct2('ngmbgt','Mục tiêu',tg,g.map(y=>'<div class="c3-r"><span class="c3-n sm-wrap">'+esc(y.n)+'</span><b>'+soAm(y.a)+'</b></div>').join(''),g.length+' mục'):'')
    +(giu.length?ct2('ngmbgm','Mua hộ',tm,mh,dang.length?dang.length+' món cần giữ':'đã trả hết'):'')
    +ctS('Tiết kiệm <small class="sm-c">phần còn lại</small>',v-tg-tm),'');
}
/* hàng tag của khoản chuyển: Góp mục tiêu (xanh dương) · Mua hộ (xanh ngọc) · Đổi thành khoản chi / thu (xám). Chỉ một tag được chọn. */
function khoiMvTag(t){
  const id=String(t.id), g=coMvMT(t)&&mtDs(t).length, mh=coMh(t), loai=mvLoai(t);
  const goal=mvGoal(t), rut=deDong(t)<0, u=laMhMv(t)&&txById()[t.mh.tu], ds=[];
  if(g&&!laMhMv(t))ds.push('<button class="tg tg-mt'+(goal?' on':'')+'" onclick="QF={loai:\'mtc\',mode:\'txn\',ref:\''+id+'\'};qfVe()">'+(goal?(rut?'Rút: ':'Góp: ')+esc(tenMT(goal)):(rut?'rút mục tiêu':'góp mục tiêu'))+'</button>');
  if(mh&&!goal)ds.push('<button class="tg tg-mh'+(laMhMv(t)?' on':'')+'" onclick="QF={loai:\'mh\',id:\''+id+'\'};qfVe()">'+(laMhMv(t)?'Mua hộ: '+esc(t.mh.n):'mua hộ')+'</button>');
  if(loai&&!goal&&!laMhMv(t))ds.push('<button id="mvb-c-'+id+'" class="tg tg-ve'+(open['mvc'+id]?' on':'')+'" onclick="mvMo(\''+id+'\',\'c\')">đổi thành khoản '+loai+'</button>');
  if(loai==='chi'&&mvKia(t)==='tm'&&!goal&&!laMhMv(t))ds.push('<button id="mvb-u-'+id+'" class="tg tg-ve'+(open['mvu'+id]?' on':'')+'" onclick="mvMo(\''+id+'\',\'u\')">ứng trước · chờ nhận lại</button>');
  if(!ds.length)return '';
  const ghi=laMhMv(t)?(u?'từ '+esc(u.n)+' '+ddmm(u.d)+' · ':'')+'không tính vào thu, chi':goal||!(g||mh)?'':deDong(t)>0?'chưa gắn tag · đang tính là Tiết kiệm &amp; Đầu tư':'';
  return '<div class="tg-ds" onclick="event.stopPropagation()">'+ds.join('')+'</div>'+(ghi?'<div class="tg-ghi">'+ghi+'</div>':'');
}
function mhNoi(q){
  const t=txById()[q.id]; if(!t)return '';
  const tu=q.tu!==undefined?q.tu:(laMhMv(t)?t.mh.tu:''), ten=q.n!==undefined?q.n:(laMhMv(t)?t.mh.n:'');
  const tu0=iso(new Date(new Date(t.d+'T00:00').getTime()-30*864e5));
  const ds=DB.txns.filter(x=>x.t==='thu'&&!x.quy&&x.d<=t.d&&x.d>=tu0&&groupOf(x.c).id!=='luong').sort((a,b)=>a.d<b.d?1:-1);
  const u=tu&&txById()[tu], khac=u?(mhMap()[String(u.id)]||0)-(laMhMv(t)&&t.mh.tu===tu?t.a:0):0, con=u?u.a-khac-t.a:0;
  return '<h3>Mua hộ</h3><p>'+ddmm(t.d)+' · '+esc(t.n)+' · <b>'+money(t.a)+'</b></p>'
    +qfF('Mua gì','qf-mhn',ten,' maxlength="40" placeholder="Chuột, bàn phím…" oninput="QF.n=this.value"')
    +'<div class="fld"><span>Tiền này từ khoản tiền vào</span><select id="qf-mht" onchange="QF.n=qfV(\'qf-mhn\');QF.tu=this.value;qfVe()"><option value="">— chọn —</option>'
    +ds.map(x=>'<option value="'+x.id+'"'+(String(x.id)===String(tu)?' selected':'')+'>'+ddmm(x.d)+' · '+esc(x.n)+' · '+money(x.a)+'</option>').join('')+'</select></div>'
    +(u?'<div class="qf-xinfo"><span>'+esc(u.n)+'<small>'+money(u.a)+(khac?' − mua hộ khác '+money(khac):'')+' − món này '+money(t.a)+'</small></span><b class="'+(con<0?'zpx-am':'')+'">Thực thu còn '+money(con)+'</b></div>':'')
    +'<div class="mtg-goi">Tiền mua hộ không tính vào thu, chi. Nằm ở MB để Vy nhớ giữ lại trả.</div>'
    +'<div class="qf-loi" id="qf-loi" hidden></div><button class="btn" onclick="mhLuu()">Lưu</button>'+(laMhMv(t)?'<button class="qf-huy" onclick="mhBo()">Bỏ mua hộ</button>':'')+'<button class="qf-huy" onclick="qfDong()">Hủy</button>';
}
function mhLuu(){
  const t=txById()[QF.id], n=qfV('qf-mhn').trim(), tu=qfV('qf-mht'); if(!t)return qfDong();
  if(!n)return qfLoi('Ghi mua gì để Vy nhớ.'); if(!tu)return qfLoi('Chọn khoản tiền vào.');
  const u=txById()[tu], khac=(mhMap()[tu]||0)-(laMhMv(t)&&t.mh.tu===tu?t.a:0);
  if(!u)return qfLoi('Không thấy khoản tiền vào.'); if(khac+t.a>u.a)return qfLoi('Nhiều hơn khoản tiền vào '+money(u.a)+'.');
  hoiChot({},()=>{t.mh={n:n.slice(0,40),tu:String(tu)}; delete t.mt; qfXong('Đã ghi mua hộ '+n+' · '+money(t.a)+'.'); render();});
}
function mhBo(){const t=txById()[QF.id]; if(!t)return qfDong();
  if(DB.txns.some(x=>laMhChi(x)&&x.mh===String(t.id)))return qfLoi('Món này đã có khoản trả. Bỏ tag ở khoản trả trước.');
  hoiChot({},()=>{delete t.mh; qfXong('Đã bỏ mua hộ.'); render();});}
/* khoản chi từ MB: "Tiền này là" — một món mua hộ đang giữ, hoặc chi của Vy */
function mhcNoi(q){
  const t=gdCua(q.mode,q.ref); if(!t)return ''; const v=q.v!==undefined?q.v:(laMhChi(t)?t.mh:'');
  const ds=mhMv().filter(m=>!mhTra(m)||String(m.id)===t.mh);
  return '<h3>Tiền này là</h3><p>'+ddmm(t.d)+' · '+esc(t.n)+' · MB · <b>−'+money(t.a)+'</b></p><div class="qf-ch">'
    +ds.map(m=>'<button class="'+(v===String(m.id)?'on':'')+'" onclick="QF.v=\''+m.id+'\';qfVe()"><span>Mua hộ · '+esc(m.mh.n)+'<small>đang giữ '+money(m.a)+(m.a!==t.a?' · khác số khoản chi':'')+'</small></span><i>✓</i></button>').join('')
    +'<button class="'+(v===''?'on':'')+'" onclick="QF.v=\'\';qfVe()"><span>Chi của Vy<small>chọn nhóm như khoản chi thường</small></span><i>✓</i></button></div>'
    +'<button class="btn" onclick="mhcLuu()">Lưu</button><button class="qf-huy" onclick="qfDong()">Hủy</button>';
}
function mhcLuu(){
  const q=QF, t=gdCua(q.mode,q.ref); if(!t)return qfDong(); const v=q.v!==undefined?q.v:(laMhChi(t)?t.mh:'');
  const lam=()=>{if(v){t.mh=v; t.c=''; delete t.mt;} else delete t.mh;};
  if(q.mode==='pending'){lam(); QF=null; qfVe(); giuNhap(); render(); return;}
  hoiChot({},()=>{lam(); qfXong(v?'Đã ghi trả mua hộ '+tenMh(t)+'.':'Đã ghi là chi của Vy.'); render();});
}
/* góp mục tiêu ở khoản chi (tag ngoài ô nhóm, thay khối trong bảng Chọn nhóm) */
function mtgNoi(q){
  const t=gdCua(q.mode,q.ref); if(!t)return ''; const v=q.v!==undefined?q.v:(t.mt||'');
  return '<h3>Góp cho mục tiêu</h3><p>'+ddmm(t.d)+' · '+esc(t.n)+' · <b>−'+money(t.a)+'</b></p><div class="qf-ch">'
    +goalList().map(g=>'<button class="'+(v===g.id?'on':'')+'" onclick="QF.v=\''+g.id+'\';qfVe()"><span>'+esc(g.name)+'<small>nhóm '+esc(labelOf(mtMa(g)))+'</small></span><i>✓</i></button>').join('')
    +'<button class="'+(v===''?'on':'')+'" onclick="QF.v=\'\';qfVe()"><span>Không góp mục tiêu<small>chi thường, tính vào hạn mức nhóm</small></span><i>✓</i></button></div>'
    +'<button class="btn" onclick="mtgLuu()">Lưu</button><button class="qf-huy" onclick="qfDong()">Hủy</button>';
}
function mtgLuu(){const q=QF, t=gdCua(q.mode,q.ref); if(!t)return qfDong(); const v=q.v!==undefined?q.v:(t.mt||''); QF=null; qfVe();
  if(v){picker={mode:q.mode,ref:String(q.ref),kind:'chi'}; pkMT(v);}
  else if(t.mt){if(q.mode==='pending'){delete t.mt; giuNhap(); render();} else datMT(String(t.id),'-');} }
function mtcLuu(){
  const q=QF, t=gdCua(q.mode,q.ref); if(!t||q.v===undefined)return qfDong();
  if(q.mode==='pending'){if(q.v)t.mt=q.v; else delete t.mt; QF=null; qfVe(); giuNhap(); render(); return;}
  QF=null; qfVe(); datMT(String(t.id),q.v||'-');
}

/* ---- chia khoản chuyển vào ZaloPay: Vy tự chia ra Tiền quỹ / Vy góp quỹ / Tiền của Vy (để làm gì); tổng phải khớp.
   Lưu ở t.zpc. Phần "Tiền của Vy" ghi thành DB.zpDu gắn với lần chuyển (như ghi dư ở thẻ quỹ).
   Phần "Vy góp quỹ": gắn với cặp ghi Vy góp ở ZaloPay cùng ngày (t.vgd = mã lần chuyển); chưa có thì tạo cặp mới (zpcTao).
   Số dư không đổi: lần chuyển vẫn là một giao dịch. ---- */
const ZPC_L=[['quy','Tiền quỹ'],['vy','Vy góp quỹ'],['cua','Tiền của Vy']];
const zpcTen=p=>p.l==='cua'?'Tiền của Vy · '+(p.md||''):p.l==='vy'?'Vy góp quỹ phòng':'Tiền quỹ';
const coZpc=t=>!!t&&t.t==='mv'&&t.s2==='zp'&&!laTxQuy(t)&&!t.sg;
let ZPC=null;
function zpcMo(id){const t=DB.txns.find(x=>String(x.id)===String(id)); if(!coZpc(t))return;
  const du=(DB.zpDu||[]).filter(z=>z.gd===String(t.id)), vy=DB.txns.filter(x=>x.vgd===String(t.id)&&x.t==='thu').reduce((s,x)=>s+x.a,0)||(t.zpc?0:DB.txns.filter(x=>x.t==='thu'&&laVyGop(x)&&x.d===t.d&&!x.vgd).reduce((s,x)=>s+x.a,0));
  ZPC=t.zpc?t.zpc.map(p=>Object.assign({},p)):[{l:'quy',a:t.a-vy-du.reduce((s,z)=>s+z.a,0)}].concat(vy?[{l:'vy',a:vy}]:[],du.map(z=>({l:'cua',a:z.a,md:z.md})));
  if(!t.zpc&&ZPC.length===1)ZPC.push({l:'vy',a:0});
  QF={loai:'zpc',id:String(t.id)}; qfVe();}
function zpcNoi(q){
  const t=DB.txns.find(x=>String(x.id)===q.id); if(!t||!ZPC)return ''; const tong=ZPC.reduce((s,p)=>s+(p.a||0),0), con=t.a-tong;
  return '<h3>Chia khoản chuyển vào ZaloPay</h3><p>'+ddmm(t.d)+(t.tm?' '+t.tm:'')+' · '+esc(t.n)+' · <b>'+money(t.a)+'</b></p>'
    +ZPC.map((p,i)=>'<div class="zpc-r"><select aria-label="Loại phần '+(i+1)+'" onchange="ZPC['+i+'].l=this.value;qfVe()">'+ZPC_L.map(o=>'<option value="'+o[0]+'"'+(p.l===o[0]?' selected':'')+'>'+o[1]+'</option>').join('')+'</select>'
      +'<input inputmode="numeric" aria-label="Số tiền phần '+(i+1)+'" value="'+(p.a?money(p.a):'')+'" placeholder="0" oninput="this.value=fmtTien(this.value)" onchange="ZPC['+i+'].a=parseAmt(this.value)||0;qfVe()">'
      +'<button class="ch-x" aria-label="Bỏ phần '+(i+1)+'" onclick="ZPC.splice('+i+',1);qfVe()"'+(ZPC.length<=1?' disabled':'')+'>✕</button>'
      +(p.l==='cua'?'<input class="zpc-md" aria-label="Để làm gì" value="'+esc(p.md||'')+'" placeholder="Để làm gì: Mua vé xe Tết" onchange="ZPC['+i+'].md=this.value">':'')+'</div>').join('')
    +'<button class="ch-them" onclick="ZPC.push({l:\'quy\',a:'+Math.max(0,con)+'});qfVe()">+ Thêm phần</button>'
    +'<div class="zpc-kq '+(con?'lech':'khop')+'">'+(con===0?'Tổng khớp '+money(t.a)+'.':con>0?'Còn '+money(con)+' chưa chia.':'Thừa '+money(-con)+'.')+'</div>'
    +'<div class="mtg-goi">Tiền quỹ: tiền người góp Vy chuyển qua. Vy góp quỹ phòng: phần Vy tự góp, vào Thực chi. Tiền của Vy: vẫn là tiền của Vy, nằm ở ZaloPay.</div>'
    +'<div class="qf-loi" id="qf-loi" hidden></div><button class="btn" '+(con?'disabled':'')+' onclick="zpcLuu()">Lưu</button>'+(t.zpc?'<button class="qf-huy" onclick="zpcBo()">Bỏ chia</button>':'')+'<button class="qf-huy" onclick="qfDong()">Hủy</button>';
}
/* gắn phần Vy góp (a) với lần chuyển t: dùng cặp có sẵn cùng ngày, không thì tạo; a = 0 thì gỡ */
function zpcVy(t,a){
  const id=String(t.id), gan=DB.txns.filter(x=>x.vgd===id);
  if(gan.filter(x=>x.t==='thu').reduce((s,x)=>s+x.a,0)===a)return;
  gan.forEach(x=>{delete x.vgd;});
  const tao=gan.filter(x=>x.zpcTao); if(tao.length){DB.txns=DB.txns.filter(x=>!tao.includes(x)); tao.forEach(x=>{if(x.quy===1)DB.debts=(DB.debts||[]).filter(d=>d.gd!==String(x.id));});}
  if(!a)return;
  const thu=DB.txns.find(x=>x.t==='thu'&&laVyGop(x)&&x.d===t.d&&x.a===a&&!x.vgd&&!(x.zpcTao&&gan.includes(x)));
  if(thu){const chi=DB.txns.find(x=>x.t==='chi'&&laVyGop(x)&&x.d===t.d&&x.a===a&&!x.vgd); thu.vgd=id; if(chi)chi.vgd=id; return;}
  const v=quyVy()||{}, ds=[{id:idMoi(),d:t.d,t:'chi',c:v.dc?v.dc.ma:(v.g&&mtMuc(v.g))||'gd',a,s:'zp',n:'Vy góp quỹ phòng',vq:1,vgd:id,zpcTao:1},
    {id:idMoi(),d:t.d,t:'thu',c:'divay',a,s:'zp',n:'Quỹ phòng nhận phần Vy góp',vq:1,quy:1,qn:'Vy',vgd:id,zpcTao:1}];
  if(v.dc)ds[0].dcId=v.dc.id; else if(v.g)ds[0].mt=v.g.id;
  ds.forEach(x=>{DB.txns.push(x); if(x.quy===1)quyThem(x);});
}
function zpcLuu(){
  const t=DB.txns.find(x=>String(x.id)===QF.id); if(!t)return qfDong();
  const ds=ZPC.filter(p=>p.a>0), tong=ds.reduce((s,p)=>s+p.a,0);
  if(tong!==t.a)return qfLoi('Tổng các phần phải bằng '+money(t.a)+'.');
  if(ds.some(p=>p.l==='cua'&&!String(p.md||'').trim()))return qfLoi('Ghi để làm gì: tiền của Vy ngoài BIDV và ví MoMo đều có việc riêng.');
  const cuDu=(DB.zpDu||[]).filter(z=>z.gd===String(t.id)), cua=ds.filter(p=>p.l==='cua').reduce((s,p)=>s+p.a,0), toiDa=zpDuMax()+cuDu.reduce((s,z)=>s+z.a,0);
  if(cua>toiDa)return qfLoi('Tiền của Vy nhiều nhất '+money(Math.max(0,toiDa))+' — nhiều hơn thì tiền quỹ ở ZaloPay bị thiếu.');
  const vy=ds.filter(p=>p.l==='vy').reduce((s,p)=>s+p.a,0);
  hoiChot({},()=>{
    DB.zpDu=(DB.zpDu||[]).filter(z=>z.gd!==String(t.id)).concat(ds.filter(p=>p.l==='cua').map((p,i)=>({id:'zd'+Date.now().toString(36)+i+Math.random().toString(36).slice(2,4),d:t.d,a:p.a,md:String(p.md).trim().slice(0,60),gd:String(t.id)})));
    zpcVy(t,vy); t.zpc=ds.map(p=>p.l==='cua'?{l:p.l,a:p.a,md:String(p.md).trim().slice(0,60)}:{l:p.l,a:p.a});
    ZPC=null; qfXong('Đã chia '+money(t.a)+' thành '+ds.length+' phần.');});
}
function zpcBo(){const t=DB.txns.find(x=>String(x.id)===QF.id); if(!t)return qfDong();
  hoiChot({},()=>{DB.zpDu=(DB.zpDu||[]).filter(z=>z.gd!==String(t.id)); zpcVy(t,0); delete t.zpc; ZPC=null; qfXong('Đã bỏ chia.');});}
function zpcKhoi(t){
  return '<div class="cat-meta" style="margin:9px 0 7px"><span>Gồm</span></div>'
    +(t.zpc?'<div class="zpc-ds">'+t.zpc.map(p=>'<span>'+esc(zpcTen(p))+'<b>'+money(p.a)+'</b></span>').join('')+'</div>':'')
    +'<button class="chk-btn" onclick="event.stopPropagation();zpcMo(\''+t.id+'\')">'+(t.zpc?'Sửa phần chia':'Chia phần')+'</button>';
}
const zpcNhan=t=>t.zpc?'<div class="ho-ghi" style="color:var(--ink-3)">gồm '+t.zpc.map(p=>esc(zpcTen(p))+' '+money(p.a)).join(' · ')+'</div>':'';
/* ---- hộp nhập chung của quỹ (#qfhop, vẽ riêng, không render() khi gõ) ---- */
let QF=null;
function qfMo(loai,id){QF={loai,id,chon:'vy'}; qfVe();}
function qfDong(){QF=null; qfVe();}
function qfVe(){
  qfVe0(); if(QF&&QF.loai==='fxs')fxXem();
}
function qfVe0(){
  let e=document.getElementById('qfhop'); if(!e){e=document.createElement('div'); e.id='qfhop'; document.body.appendChild(e);}
  e.innerHTML=QF?'<div class="bd-veil" onclick="if(event.target===this)qfDong()"><div class="bd-hop" role="dialog" aria-modal="true">'+qfNoi()+'</div></div>':'';
}
const qfF=(nhan,id,val,o)=>'<div class="fld"><span>'+nhan+'</span><input id="'+id+'" value="'+esc(val==null?'':String(val))+'"'+(o||'')+'></div>';
const qfTien=(id,a)=>qfF('Số tiền',id,a?money(a):'',' inputmode="numeric" placeholder="200.000" oninput="this.value=fmtTien(this.value)"');
const qfNgay=(id,d)=>'<div class="fld"><span>Ngày</span>'+dtInput(id,d||iso(new Date()),'qua','')+'</div>';
const qfNguon=(id,mac)=>'<div class="fld"><span>Nguồn</span><select id="'+id+'">'+SRC.filter(s=>s.id!=='mb').map(s=>'<option value="'+s.id+'"'+(s.id===mac?' selected':'')+'>'+s.n+'</option>').join('')+'</select></div>';
const qfCuoi=(luu,nut)=>'<div class="qf-loi" id="qf-loi" hidden></div><button class="btn" onclick="'+luu+'">'+nut+'</button><button class="qf-huy" onclick="qfDong()">Hủy</button>';
const qfDsNg=()=>'<datalist id="qf-ds">'+quyNguoi().map(p=>'<option value="'+esc(p.ten)+'">').join('')+'</datalist>';
const zpCk=()=>DB.txns.filter(t=>t.t==='mv'&&dNguon(t,'zp')>0&&!laTxQuy(t)).sort((a,b)=>a.d<b.d?1:-1);
const qfCkSel=chon=>'<div class="fld"><span>Từ lần chuyển vào</span><select id="qf-gd">'+zpCk().map(t=>'<option value="'+t.id+'"'+(String(t.id)===chon?' selected':'')+'>'+ddmm(t.d)+' · '+esc(t.n)+' · '+money(t.a)+'</option>').join('')+'</select></div>';
/* lựa chọn cho khoản chi từ ZaloPay */
const zpmDs=()=>(DB.zpDu||[]).map(x=>[x.id,x.md,'tiền của Vy']).concat([['lai','Lãi','tiền của Vy'],['quy','Chi quỹ phòng','phòng chi, trừ vào tiền quỹ']]);
function qfMot(loai,id){
  if(loai==='sgop'){const d=DB.debts.find(x=>x.id===id); return d&&{ten:quyTenGon(ngOf(d))+' góp',phu:quyTen(d),a:d.principal};}
  if(loai==='svy'){const x=(DB.zpDu||[]).find(z=>z.id===id); return x&&{ten:x.md,phu:ddmm(x.d)+' · tiền của Vy ở ZaloPay',a:x.a};}
  return null;
}
function qfNoi(){
  const q=QF;
  if(MT_HOP.includes(q.loai))return mtNoi(q);
  if(q.loai==='fxdc')return fxdcNoi(q);
  if(q.loai==='mtc')return mtcNoi(q);
  if(q.loai==='mh')return mhNoi(q);
  if(q.loai==='mhc')return mhcNoi(q);
  if(q.loai==='mtg')return mtgNoi(q);
  if(q.loai==='zpc')return zpcNoi(q);
  if(q.loai==='gop')return '<h3>Ghi tiền góp</h3><p>Tiền của người khác Vy giữ hộ, không tính vào Thực thu.</p>'
    +qfF('Người góp','qf-ten','',' list="qf-ds" placeholder="Họ tên"')+qfDsNg()+'<div class="two">'+qfTien('qf-a')+qfNgay('qf-d')+'</div>'+qfNguon('qf-s','bidv')+qfCuoi('qfGop()','Ghi tiền góp');
  if(q.loai==='chi')return '<h3>Phòng chi từ quỹ</h3><p>Trừ vào tiền quỹ, không tính vào Thực chi của Vy.</p>'
    +qfF('Mua gì','qf-n','',' placeholder="Nước uống"')+'<div class="two">'+qfTien('qf-a')+qfNgay('qf-d')+'</div>'+qfNguon('qf-s','zp')+qfCuoi('qfChi()','Ghi phòng chi');
  if(q.loai==='du'){const l=zpLech(), vy=q.chon==='vy';
    return '<h3>ZaloPay dư '+money(l)+'</h3><p>Nhiều hơn tiền quỹ đang giữ. Khoản này là gì?</p>'
      +'<div class="qf-seg"><button class="'+(vy?'on':'')+'" onclick="QF.chon=\'vy\';qfVe()">Tiền của Vy</button><button class="'+(vy?'':'on')+'" onclick="QF.chon=\'gop\';qfVe()">Có người góp</button></div>'
      +(vy?(zpCk().length?qfCkSel(String(zpCk()[0].id)):'')+qfTien('qf-a',Math.min(zpDuMax(),zpCk().length?zpCk()[0].a:l))+qfF('Để làm gì','qf-md','',' placeholder="Mua vé xe Tết"')+qfCuoi('qfDu()','Ghi là tiền của Vy')
        :qfF('Người góp','qf-ten','',' list="qf-ds" placeholder="Họ tên"')+qfDsNg()+'<div class="two">'+qfTien('qf-a',l)+qfNgay('qf-d')+'</div>'+qfNguon('qf-s','tm')+qfCuoi('qfGop()','Ghi tiền góp'));}
  if(q.loai==='dc'){const cur=balances().zp||0;
    return '<h3>Đối chiếu ZaloPay</h3><p>App đang tính <b>'+money(cur)+'</b>. Gõ số dư thật trong ZaloPay.</p>'
      +'<div class="fld"><span>Số dư thật</span><input id="qf-a" inputmode="numeric" value="'+esc(q.go||'')+'" oninput="this.value=fmtTien(this.value);QF.go=this.value;document.getElementById(\'qf-kq\').innerHTML=qfDcKq()"></div><div id="qf-kq">'+qfDcKq()+'</div><button class="qf-huy" onclick="qfDong()">Hủy</button>';}
  if(q.loai==='sgop'){const d=DB.debts.find(x=>x.id===q.id);
    return '<h3>Sửa lần góp</h3><p>Góp trước ngày bắt đầu theo dõi, không có giao dịch.</p>'+qfF('Người góp','qf-ten',ngOf(d))+qfTien('qf-a',d.principal)+qfCuoi('qfSuaGop()','Lưu');}
  if(q.loai==='svy'){const x=(DB.zpDu||[]).find(z=>z.id===q.id);
    return '<h3>Tiền của Vy ở ZaloPay</h3><p>Phần này rời Quỹ PCN, sang mục đích.</p>'+(zpCk().length?qfCkSel(x.gd||''):'')+qfTien('qf-a',x.a)+qfF('Để làm gì','qf-md',x.md)+qfCuoi('qfSuaVy()','Lưu');}
  if(q.loai==='fxs')return fxNoi(q);
  if(q.loai==='xoa'&&q.l2==='fxs')return fxXoaNoi(q);
  if(q.loai==='xoa'){const x=qfMot(q.l2,q.id);
    return '<h3>Xóa khoản này?</h3><p>Xóa rồi không lấy lại được.</p><div class="qf-xinfo"><span>'+esc(x.ten)+'<small>'+esc(x.phu)+'</small></span><b>'+soAm(x.a)+'</b></div>'
      +'<button class="btn qf-xbtn" onclick="qfXoaOK()">Xóa</button><button class="qf-huy" onclick="qfDong()">Hủy</button>';}
  if(q.loai==='zpm'){const t=DB.txns.find(x=>String(x.id)===String(q.id)), v=q.v||'';
    return '<h3>'+esc(t.n)+'</h3><p>'+ddmm(t.d)+' · ZaloPay · '+esc(labelOf(t.c))+' · <b>−'+money(t.a)+'</b></p>'
      +'<div class="qf-ch">'+zpmDs().map(o=>'<button class="'+(o[0]==='quy'?'quy ':'')+(v===o[0]?'on':'')+'" onclick="QF.v=\''+o[0]+'\';qfVe()"><span>'+esc(o[1])+'<small>'+o[2]+'</small></span><i>✓</i></button>').join('')+'</div>'
      +qfCuoi('qfZpmLuu()','Lưu');}
  return '';
}
function qfDcKq(){
  const n=parseAmt((QF&&QF.go)||'')||0, cur=balances().zp||0; if(!n)return '';
  const ch=n-cur; if(!ch)return '<div class="qf-kq"><span>Khớp với app</span><b class="duong">✓</b></div><button class="btn" onclick="qfDc(0)">Ghi đã đối chiếu</button>';
  return '<div class="qf-kq"><span>Chênh so với app</span><b class="'+(ch>0?'duong':'am')+'">'+(ch>0?'+':'−')+money(Math.abs(ch))+'</b></div>'
    +(ch>0?'<div class="qf-hai"><button class="btn qf-phu" onclick="qfDc(2)">Điều chỉnh</button><button class="btn" onclick="qfDc(1)">Là tiền lãi</button></div>'
      :'<button class="btn" onclick="qfDc(2)">Ghi điều chỉnh −'+money(-ch)+'</button>');
}
const qfV=id=>(document.getElementById(id)||{}).value||'';
function qfLoi(t){const e=document.getElementById('qf-loi'); if(e){e.textContent=t; e.hidden=false;}}
function qfXong(t){QF=null; qfVe(); save(); flash(t,'ok');}
function qfGop(){
  const ten=qfV('qf-ten').trim(), a=parseAmt(qfV('qf-a'))||0, d=dtRead(qfV('qf-d'),'qua');
  if(!ten)return qfLoi('Chưa có tên người góp.'); if(!a)return qfLoi('Chưa có số tiền.'); if(!d)return qfLoi('Ngày chưa đúng — gõ dạng dd/mm/yy.');
  const t={id:idMoi(),d,t:'thu',c:'divay',c1:'',a,s:qfV('qf-s')||'bidv',n:quyTenGon(ten)+' góp quỹ',quy:1,qn:ten};
  hoiChot({them:[t]},()=>{DB.txns.push(t); quyThem(t); qfXong('Đã ghi '+quyTenGon(ten)+' góp '+money(a)+' vào quỹ.');});
}
/* chia một khoản phòng chi cho các khoản quỹ còn giữ, khoản cũ trước (như quyBoLuu) */
function quyChiTach(o){
  let con=o.a; const sg=maSg('q'), ds=[];
  (DB.debts||[]).filter(laQuy).sort((x,y)=>(x.start||'').localeCompare(y.start||'')).forEach(dt=>{
    const l=debtInfo(dt).left, x=Math.min(con,l); if(x<=0)return; con-=x;
    ds.push(Object.assign({},o,{id:idMoi(),c:'trano',a:x,debt:dt.id,quy:1}));});
  ds.forEach(t=>{delete t.zq; delete t.zpm;}); if(ds.length>1)ds.forEach(t=>{t.sg=sg;});
  return con>0?null:ds;
}
function qfChi(){
  const a=parseAmt(qfV('qf-a'))||0, d=dtRead(qfV('qf-d'),'qua'), n=qfV('qf-n').trim().slice(0,60);
  if(!a)return qfLoi('Chưa có số tiền.'); if(a>quyGiu())return qfLoi('Nhiều hơn tiền quỹ đang giữ '+money(quyGiu())+'.'); if(!d)return qfLoi('Ngày chưa đúng — gõ dạng dd/mm/yy.');
  const ds=quyChiTach({d,t:'chi',a,s:qfV('qf-s')||'zp',n:n||'Chi tiền quỹ PCN'});
  hoiChot({them:ds},()=>{DB.txns=DB.txns.concat(ds); qfXong('Đã ghi phòng chi '+money(a)+' từ quỹ.');});
}
function qfDu(){
  const a=parseAmt(qfV('qf-a'))||0, md=qfV('qf-md').trim().slice(0,60), gd=qfV('qf-gd');
  if(!a||a>zpDuMax())return qfLoi('Số tiền từ 1 tới '+money(zpDuMax())+'.');
  if(!md)return qfLoi('Ghi để làm gì: tiền của Vy ngoài BIDV và ví MoMo đều có việc riêng.');
  const t=gd&&DB.txns.find(x=>String(x.id)===gd);
  DB.zpDu=(DB.zpDu||[]).concat([{id:'zd'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),d:t?t.d:iso(new Date()),a,md,gd:t?gd:''}]);
  qfXong('Đã ghi '+money(a)+' ở ZaloPay là tiền của Vy · '+md+'.');
}
function qfDc(loai){
  const ch=(parseAmt(QF.go||'')||0)-(balances().zp||0);
  const t=loai===1?{id:idMoi(),d:iso(new Date()),t:'thu',c:'tkhac_lai',a:ch,s:'zp',n:'Tiền lãi ZaloPay'}
    :loai===2?{id:idMoi(),d:iso(new Date()),t:'dc',s:'zp',a:Math.abs(ch),dir:ch>0?'+':'-',n:'Điều chỉnh số dư ZaloPay'}:null;
  const xong=()=>{DB.checks=Object.assign({},DB.checks,{zp:Date.now()}); if(t)DB.txns.push(t);
    qfXong(loai===1?'Đã ghi tiền lãi '+money(ch)+' · tiền của Vy, nằm ở ZaloPay.':'Đã ghi đối chiếu ZaloPay.');};
  if(t)hoiChot({them:[t]},xong); else xong();
}
function qfSuaGop(){
  const d=DB.debts.find(x=>x.id===QF.id), a=parseAmt(qfV('qf-a'))||0, ten=qfV('qf-ten').trim();
  if(!ten)return qfLoi('Chưa có tên người góp.'); if(!a)return qfLoi('Chưa có số tiền.');
  d.principal=a; d.name=d.nguoi=ten; qfXong('Đã sửa lần góp của '+quyTenGon(ten)+'.');
}
function qfSuaVy(){
  const x=DB.zpDu.find(z=>z.id===QF.id), a=parseAmt(qfV('qf-a'))||0, md=qfV('qf-md').trim().slice(0,60), gd=qfV('qf-gd');
  if(!a)return qfLoi('Chưa có số tiền.'); if(!md)return qfLoi('Ghi để làm gì.');
  if(a>x.a+Math.max(0,zpDuMax()))return qfLoi('Nhiều nhất '+money(x.a+Math.max(0,zpDuMax()))+' (phần còn dư trong ZaloPay).');
  const t=gd&&DB.txns.find(y=>String(y.id)===gd); x.a=a; x.md=md; if(t){x.gd=gd; x.d=t.d;} qfXong('Đã sửa.');
}
function qfHoiXoa(loai,id){QF={loai:'xoa',l2:loai,id}; qfVe();}
function qfXoaOK(){
  const x=qfMot(QF.l2,QF.id), l2=QF.l2, id=QF.id; delete open['qfl-g-'+id]; QFD='';
  if(l2==='sgop')DB.debts=DB.debts.filter(d=>d.id!==id);
  if(l2==='svy'){DB.zpDu=(DB.zpDu||[]).filter(z=>z.id!==id); DB.txns.forEach(t=>{if(t.zpm===id)delete t.zpm;});}
  qfXong('Đã xóa '+x.ten+'.');
}
/* khoản chi từ ZaloPay: chọn "Tiền này là". 'quy' = phòng chi từ quỹ (chia cho các khoản quỹ còn giữ) */
function qfZpmLuu(){
  if(!QF.v)return qfLoi('Chọn một mục.'); const t=DB.txns.find(x=>String(x.id)===String(QF.id)), ten=zpmDs().find(o=>o[0]===QF.v)[1];
  if(QF.v!=='quy'){t.zpm=QF.v; return qfXong('Đã ghi '+t.n+' · '+ten+'.');}
  const ds=quyChiTach(Object.assign({},t,{c1:t.c})); if(!ds)return qfLoi('Nhiều hơn tiền quỹ đang giữ '+money(quyGiu())+'.');
  hoiChot({bo:[t],them:ds},()=>{DB.txns=DB.txns.filter(x=>x!==t).concat(ds); qfXong('Đã ghi '+t.n+' là phòng chi từ quỹ.');});
}
/* ---- ô "Tiền này là" ở màn Nhập và tab Giao dịch (khoản chi từ ZaloPay không phải quỹ) ---- */
const gdCua=(mode,ref)=>mode==='pending'?pending&&pending[+ref]:mode==='txn'?DB.txns.find(x=>String(x.id)===String(ref)):null;
function zpmO(t,mode,ref){
  if(!t||(t.s||'bidv')!=='zp'||t.t!=='chi'||(laTxQuy(t)&&!t.zq))return '';
  const v=t.zq?'quy':t.zpm||'';
  return '<div class="zpm'+(v?'':' cho')+'" onclick="event.stopPropagation()"><span>Tiền này là</span><select onchange="zpmDat(\''+mode+'\',\''+ref+'\',this.value)">'
    +(v?'':'<option value="">— chọn mục —</option>')+zpmDs().map(o=>'<option value="'+o[0]+'"'+(v===o[0]?' selected':'')+'>'+esc(o[1])+'</option>').join('')+'</select></div>';
}
function zpmDat(mode,ref,v){
  const t=gdCua(mode,ref); if(!t||!v)return;
  if(mode==='pending'){ if(v==='quy'){t.zq=1; delete t.zpm;} else {t.zpm=v; delete t.zq;} render(); return; }
  if(v!=='quy'){t.zpm=v; save(); render(); return;}
  QF={loai:'zpm',id:t.id,v:'quy'}; qfZpmLuu();
}
/* ---- ô nhóm: đã là tiền quỹ thì chỉ còn nút tiền quỹ; đã chọn nhóm thì chỉ còn nút nhóm; chưa chọn gì thì cả hai.
   Đổi qua lại trong bảng chọn nhóm: mục Quỹ phòng PCN ở đầu (Vy duyệt phác thảo 50, 27/12/2026) ---- */
const QCH={};
function pkQuy(ma){picker=null; QCH[ma]=1; open['q'+ma]=true; render();}
/* phần Vy tự góp quỹ phòng còn phải góp: theo kế hoạch tháng đã chốt; tháng chưa chốt ngân sách thì theo số mục tiêu còn thiếu */
function quyVy(){
  const d=new Date(), p=dcPhan(d), i=daChotK(ym(d))?-1:p.ds.findIndex(r=>!r.xong&&laDcQuy(r)&&r.a>p.dung[p.ds.indexOf(r)]);
  if(i>=0)return {g:null,dc:p.ds[i],con:p.ds[i].a-p.dung[i]};
  const g=(DB.goals||[]).find(laMtGopQuy); if(!g)return {g:null,con:0};
  const kh=gopKeHoach(d);
  return {g,con:Math.max(0,kh?(kh[g.id]||0)-gopTx(g.id,d):(g.target||0)-soMT(g).co)};
}
const quyDuDc=d=>quyVy().dc?quyDu(d):0;
/* ZaloPay đang nhiều hơn tiền giữ hộ: phần Vy góp đã đi cùng lần chuyển nhưng chưa ghi. Tiền đã ra khỏi ba nguồn nên không giữ chỗ lần nữa. */
function quyDu(d){return d&&ym(d)!==ym(new Date())?0:quyChua()>=0?0:Math.min(-quyChua(),quyVy().con);}
/* ghi phần Vy góp: tiền đã ở ZaloPay. Một khoản chi (Thực chi, góp cho mục tiêu, không trừ hạn mức) + quỹ nhận đúng số đó từ Vy */
function quyVyTx(d,a){
  const v=quyVy(), c=v.dc?v.dc.ma:mtMuc(v.g)||'gd';
  return [{id:idMoi(),d,t:'chi',c,a,s:'zp',n:'Vy góp quỹ phòng',vq:1,[v.dc?'dcId':'mt']:(v.dc||v.g).id},{id:idMoi(),d,t:'thu',c:'divay',a,s:'zp',n:'Quỹ phòng nhận phần Vy góp',vq:1,quy:1,qn:'Vy'}];
}
/* cặp ghi phần Vy góp nằm cùng ở ZaloPay, cộng lại = 0: không liệt kê trong phần xổ ZaloPay (Vy 27/12/2026) —
   ZaloPay chỉ hiện các lần nạp; Vy vẫn có tên trong danh sách góp quỹ, phần góp vẫn ở (3) Thực chi. Khoản cũ chưa có vq nhận theo mẫu quyVyTx. */
const laVyGop=t=>(t.s||'bidv')==='zp'&&(t.vq===1||t.t==='thu'&&t.quy===1&&t.qn==='Vy'||t.t==='chi'&&t.n==='Vy góp quỹ phòng'&&!!(t.dcId||t.mt));
function quyVyGhi(ds){ds.forEach(t=>{DB.txns.push(t); if(t.quy===1)quyThem(t);});}
function quyVyLuu(){
  const a=quyDu(); if(!a)return;
  const ck=DB.txns.filter(t=>t.t==='mv'&&dNguon(t,'zp')>0).map(t=>t.d).sort().pop()||iso(new Date()), ds=quyVyTx(ck,a);
  hoiChot({them:ds},()=>{quyVyGhi(ds); save(); flash('Đã ghi Vy góp quỹ phòng '+money(a)+'.','ok');});
}
/* chuyển tiền quỹ sang ZaloPay = chuyển chỗ: tiền quỹ đang giữ và tổng số dư không đổi */
function quyCkLuu(){
  const a=parseAmt((document.getElementById('qc-a')||{}).value||'')||0, giu=Math.max(0,quyChua()), vy=quyVy().con-quyDu(), chua=giu+vy;
  const d=dtRead((document.getElementById('qc-d')||{}).value||'','qua'), s=(document.getElementById('qc-s')||{}).value||'bidv';
  if(!a)return quyLoi('qc-loi','Chưa có số tiền.');
  if(a>chua)return quyLoi('qc-loi','Nhiều hơn số phải chuyển '+money(chua)+'.');
  if(!d)return quyLoi('qc-loi','Ngày chưa đúng — gõ dạng dd/mm/yy.');
  const t={id:idMoi(),d,t:'mv',a,s,s2:'zp',n:'Chuyển tiền quỹ phòng'};
  /* chuyển nhiều hơn tiền giữ hộ: phần hơn là Vy góp, ghi luôn cho mục tiêu Góp quỹ phòng */
  const them=a>giu?quyVyTx(d,a-giu):[];
  hoiChot({them:[t].concat(them)},()=>{if(a>=giu)quyBuThem(); DB.txns.push(t); quyVyGhi(them); delete open.quyCk; save(); flash('Đã ghi chuyển '+money(a)+' sang ZaloPay'+(them.length?', gồm '+money(a-giu)+' Vy góp':'')+'.','ok');});
}
function quyLoi(id,t){const e=document.getElementById(id); if(e){e.textContent=t; e.hidden=false;}}
function quyGopLuu(){
  const ten=String((document.getElementById('qg-ten')||{}).value||'').trim(), a=parseAmt((document.getElementById('qg-a')||{}).value||'')||0;
  const truoc=!!(document.getElementById('qg-truoc')||{}).checked;
  if(!ten)return quyLoi('qg-loi','Chưa có tên người góp.');
  if(!a)return quyLoi('qg-loi','Chưa có số tiền.');
  if(truoc){DB.debts.push({id:'d'+Date.now()+Math.random().toString(36).slice(2,6),name:ten,nguoi:ten,kind:'no',mode:'quy',principal:a,start:''});
    delete open.quyGop; save(); flash('Đã ghi '+ten+' góp '+money(a)+' (trước khi theo dõi).','ok'); return;}
  const d=dtRead((document.getElementById('qg-d')||{}).value||'','qua'); if(!d)return quyLoi('qg-loi','Ngày chưa đúng — gõ dạng dd/mm/yy.');
  const t={id:idMoi(),d,t:'thu',c:'divay',a,s:(document.getElementById('qg-s')||{}).value||'bidv',n:'Tiền quỹ PCN · '+ten};
  hoiChot({them:[t]},()=>{DB.txns.push(t); const dn=noTuGD(t); if(dn){dn.mode='quy'; dn.nguoi=ten; dn.name=ten;}
    delete open.quyGop; save(); flash('Đã ghi '+ten+' góp '+money(a)+' vào quỹ.','ok');});
}
/* phòng chi tiền quỹ (Vy duyệt 14/12/2026): tiền quỹ và nguồn trả cùng giảm, không vào Thực chi hay hạn mức của Vy. Chia cho các khoản quỹ còn giữ, khoản cũ trước (góp trước ngày theo dõi đứng đầu) */
function quyBoLuu(){
  const a=parseAmt((document.getElementById('qb-a')||{}).value||'')||0, giu=quyGiu();
  const d=dtRead((document.getElementById('qb-d')||{}).value||'','qua'), s=(document.getElementById('qb-s')||{}).value||'bidv';
  if(!a)return quyLoi('qb-loi','Chưa có số tiền.');
  if(a>giu)return quyLoi('qb-loi','Nhiều hơn số đang giữ '+money(giu)+'.');
  if(!d)return quyLoi('qb-loi','Ngày chưa đúng — gõ dạng dd/mm/yy.');
  const mua=String((document.getElementById('qb-n')||{}).value||'').trim().slice(0,60);
  let con=a; const sg=maSg('q'), ds=[];
  (DB.debts||[]).filter(laQuy).sort((x,y)=>(x.start||'').localeCompare(y.start||'')).forEach(dt=>{
    const l=debtInfo(dt).left, x=Math.min(con,l); if(x<=0)return; con-=x;
    ds.push({id:idMoi(),d,t:'chi',c:'trano',a:x,s,n:mua||'Chi tiền quỹ PCN · '+ngOf(dt),debt:dt.id,quy:1});});
  if(ds.length>1)ds.forEach(t=>{t.sg=sg;});
  hoiChot({them:ds},()=>{DB.txns=DB.txns.concat(ds); delete open.quyBo; save(); flash('Đã ghi phòng chi '+money(a)+' từ quỹ.','ok');});
}
/* ---- Khoản đã nhập / đang nhập thật ra là tiền quỹ phòng (Vy duyệt phác thảo 40, 20/12/2026) ----
   Tiền vào (t.quy=1): thành một khoản góp quỹ của t.qn — khoản quỹ sinh ra nhớ d.gd = id giao dịch, quyDon() giữ hai bên khớp nhau.
   Tiền ra  (t.quy=2): trả lại tiền quỹ cho t.qn. c1 / d1 / d0 = nhóm, khoản nợ, cờ "không phải nợ" cũ, để đổi lại được.
   Số dư các nguồn không đổi. Ví dụ (số giả): đang giữ 1.200.000; thu hộ 400.000 đang ghi Thu khác → giữ 1.600.000, Thu nhập −400.000;
   trả lại 200.000 → giữ 1.400.000. */
const quyChon={};   /* người đang chọn cho từng khoản */
const quyTenGon=s=>String(s).replace(/^nhận tiền từ\s+/i,'').trim()||String(s);
const quyTenCk=t=>quyTenGon(cleanName(String(t.n).replace(/\s*(chuyển tiền|chuyển khoản|nộp tiền|nộp quỹ|góp quỹ).*$/i,'')));
const laGdQuy=t=>!!t.qn||!!t.quy||!!(t.debt&&(DB.debts||[]).some(d=>d.id===t.debt&&laQuy(d)));
function coQuy(t,cho){
  if((t.t!=='thu'&&t.t!=='chi')||t.sg||t.spl||t.splK||t.hoan||t.hoanP||t.ungDs||t.xoa||laUng(t)||laGdQuy(t))return false;
  const g=t.c?groupOf(t.c).id:'';
  /* khoản Đi vay ĐÃ LƯU có khoản nợ riêng rồi: đổi ở tab Nợ ("Đây là tiền quỹ PCN"), ở đây sẽ đếm hai lần */
  if(t.t==='thu')return !g||g==='tkhac'||(!!cho&&g==='divay');
  return t.c!=='trano_gop'&&quyNguoi().some(p=>p.left>=t.a)&&(!g||g==='trano'||/\bquy\b/.test(noAccent(t.n)));
}
const quyGd=ma=>ma[0]==='p'?pending[+ma.slice(1)]:DB.txns.find(x=>String(x.id)===ma);
function quyKhung(t,ma){
  const thu=t.t==='thu', ng=quyNguoi().filter(p=>thu||p.left>=t.a), moi=quyTenCk(t), gon=s=>noAccent(quyTenGon(s));
  const cu=ng.find(p=>gon(p.ten)===gon(moi));
  if(quyChon[ma]===undefined)quyChon[ma]=thu?(cu?cu.ten:moi):'';
  const nut=(ten,phu)=>`<button class="${quyChon[ma]===ten?'on':''}" data-ten="${esc(ten)}" onclick="quyChonNg('${ma}',this.dataset.ten)">${esc(quyTenGon(ten))} <small>${phu}</small></button>`;
  return `<div class="dt-hop"><b>${thu?'Ai góp quỹ?':'Trả lại cho ai?'}</b><div class="dt-chon">${thu&&!cu?nut(moi,'người mới'):''}${
    ng.map(p=>nut(p.ten,'đang giữ '+money(p.left))).join('')}</div></div>${
    quyChon[ma]?`<button class="btn" style="margin-top:10px" onclick="quyGhi('${ma}')">${thu?'Ghi là tiền góp quỹ':'Ghi là trả lại tiền quỹ'}</button>`:''}`;
}
function quyChonNg(ma,ten){quyChon[ma]=ten; const e=document.getElementById('kq-'+ma), t=quyGd(ma); if(e&&t)e.innerHTML=quyKhung(t,ma);}
/* giao dịch t sau khi ghi là tiền quỹ của ten */
function quyDat(t,ten){
  const m=Object.assign({},t,{quy:t.t==='thu'?1:2,qn:ten,c1:t.c||'',c:t.t==='thu'?'divay':'trano_cn'});
  if(t.debt)m.d1=t.debt; if(t.nodebt)m.d0=1; ['debt','nodebt','mt','nhm','ng','han'].forEach(k=>delete m[k]);
  if(t.t==='chi'){const p=quyNguoi().find(x=>x.ten===ten); if(p)m.debt=p.ds[0].id;}
  return m;
}
function quyVe(t){
  const m=Object.assign({},t,{c:t.c1||''}); delete m.debt; if(t.d1)m.debt=t.d1; if(t.d0)m.nodebt=1;
  ['quy','qn','c1','d1','d0'].forEach(k=>delete m[k]); return m;
}
/* tiền góp quỹ → khoản Vy giữ hộ người đó */
function quyThem(t){DB.debts.push({id:'d'+Date.now()+Math.random().toString(36).slice(2,6),name:t.qn,nguoi:t.qn,kind:'no',mode:'quy',principal:t.a,start:t.d,gd:String(t.id)});}
/* gọi trong save(): giao dịch góp đã xóa / đổi lại thì khoản quỹ của nó mất theo; lần trả lại đang gắn vào đó chuyển sang khoản khác của người ấy */
function quyDon(){
  const co=(DB.debts||[]).filter(d=>d.gd); if(!co.length)return;
  const m={}; DB.txns.forEach(t=>{if(t.quy===1&&t.qn)m[String(t.id)]=t;});
  co.forEach(d=>{const t=m[d.gd]; if(t){d.start=t.d; d.principal=t.a; return;}
    DB.debts=DB.debts.filter(x=>x!==d); const kh=DB.debts.find(x=>ngKhoa(x)===ngKhoa(d));
    DB.txns.forEach(x=>{if(x.debt===d.id){if(kh)x.debt=kh.id; else delete x.debt;}});});
}
function quyGhi(ma){
  const t=quyGd(ma), ten=quyChon[ma]; if(!t||!ten)return; delete QCH[ma];
  const moi=quyDat(t,ten), xong=()=>{delete open['q'+ma]; delete quyChon[ma];};
  if(ma[0]==='p'){pending[+ma.slice(1)]=moi; xong(); render(); return;}
  hoiChot({bo:[t],them:[moi]},()=>{
    /* quy tắc nhóm học nhầm từ khoản này thì bỏ, để lần sau app hỏi lại */
    ['p:'+t.p,'k:'+merchantKey(t.n0||t.n)].forEach(k=>{if(t.c&&DB.rules[k]===t.c)delete DB.rules[k];});
    DB.txns=DB.txns.map(x=>x===t?moi:x); if(moi.quy===1)quyThem(moi); xong(); save();
    flash(moi.quy===1?'Đã ghi '+quyTenGon(ten)+' góp quỹ '+money(t.a)+', không tính vào Thu nhập.':'Đã ghi trả lại '+quyTenGon(ten)+' '+money(t.a)+' tiền quỹ.','ok');});
}
function quyThoi(ma){
  const t=quyGd(ma); if(!t||!t.qn)return; const cu=quyVe(t);
  if(ma[0]==='p'){pending[+ma.slice(1)]=cu; render(); return;}
  hoiChot({bo:[t],them:[cu]},()=>{DB.txns=DB.txns.map(x=>x===t?cu:x); save(); flash('Đã đổi lại như cũ, không phải tiền quỹ.','ok');});
}
const quyNhan=t=>(t.quy===1?'Góp quỹ: ':'Trả lại quỹ: ')+quyTenGon(t.qn);
/* hai lựa chọn ngang hàng ở ô nhóm: chọn nhóm | tiền quỹ phòng. '' = khoản này không liên quan quỹ */
function quyNut(val,kind,mode,ref){
  const cho=mode==='pending', ma=cho?'p'+ref:String(ref), t=mode==='txn'||cho?quyGd(ma):null, k='q'+ma; if(!t)return '';
  if(t.qn)return `<div class="qp-hang" onclick="event.stopPropagation()"><span class="pill quy">${esc(quyNhan(t))}</span><button class="chk-btn" onclick="quyThoi('${ma}')">không phải tiền quỹ</button></div>`;
  if(!coQuy(t,cho))return '';
  const chua=!val||(!cho&&val==='tkhac');
  return `<div onclick="event.stopPropagation()"><div class="qp-hang"><button class="pill ${chua?'need':''}" onclick="openPicker('${mode}','${ref}','${kind}')">${chua?'chọn nhóm':esc(labelOf(val))} ▾</button><button class="pill quy${open[k]?' on':''}" onclick="this.classList.toggle('on');toggle('${k}')">tiền quỹ phòng ▾</button></div>
    <div class="xow" data-xo="${k}" data-open="${open[k]?1:0}"><div id="kq-${ma}">${quyKhung(t,ma)}</div></div></div>`;
}
/* tab Nợ: khoản vay của một người thật ra là tiền góp quỹ → chuyển sang Quỹ phòng PCN */
function quyHoa(i){const p=NGK[i]; if(!p)return;
  DB.debts.forEach(d=>{if(ngKhoa(d)===p&&d.kind!=='cho'){d.mode0=d.mode; d.mode='quy';}});
  save(); flash('Đã chuyển sang Quỹ phòng PCN (Tổng quan).','ok');}
/* tiền của nguồn s đổi bao nhiêu vì giao dịch t (cùng cách cộng với balSrcAt) */
function dNguon(t,s){
  const s1=t.s||'bidv';
  if(t.t==='mv')return (s1===s?-t.a:0)+((t.s2||'tm')===s?t.a:0);
  if(s1!==s)return 0;
  if(t.t==='dc')return t.dir==='-'?-t.a:t.a;
  return t.t==='thu'?t.a:-t.a;
}
/* đầu tháng / vào / ra / cuối của một nguồn trong tháng d; cuối = tới hôm nay nếu là tháng đang chạy */
function nguonThang(d,s){
  const tr=new Date(d.getFullYear(),d.getMonth()-1,1), dau=balSrcAt(tr)[s]||0;
  let vao=0, ra=0; const ds=[];
  monthRaw(d).forEach(t=>{const x=dNguon(t,s); if(!x||s==='zp'&&laVyGop(t))return; if(x>0)vao+=x; else ra-=x; ds.push({t,x});});
  ds.sort((p,q)=>(p.t.d+' '+(p.t.tm||'')).localeCompare(q.t.d+' '+(q.t.tm||'')));
  return {dau,vao,ra,cuoi:dau+vao-ra,ds};
}
/* dải trên chỉ ba nguồn để chi; xổ ra đủ 5 nguồn theo chuẩn nhiều cấp như Thực thu / Thực chi (Vy duyệt 14/12/2026):
   nguồn → Đầu tháng / Đã chi / Đã thu → nhóm → giao dịch. "Đã chi" của một nguồn = mọi tiền RA khỏi nguồn đó
   (cả chuyển nguồn, cho mượn), nên đầu tháng − đã chi + đã thu luôn bằng số dư của nguồn. */
const NG_GHI={mb:'tiết kiệm · quỹ dự phòng'};
/* Đã chi và mọi dòng con mang dấu − màu đỏ; Đã thu và mọi dòng con mang dấu + màu xanh lá (Vy duyệt phác thảo 33).
   Đầu tháng là số dư sẵn có, không phải tiền vào / ra, nên giữ màu chữ thường. */
function ngBen(ma,ten,tong,ds,dau){
  const so=a=>'<span class="'+(dau==='−'?'ng-am':'ng-duong')+'">'+dau+money(a)+'</span>';
  if(!ds.length)return ctS(ten,so(0));
  const gd=o=>'<div class="c3-r"><span class="c3-d">'+ddmm(o.t.d)+'</span><span class="c3-n sm-wrap">'+esc(o.t.n||labelOf(o.t.c))+'</span><b>'+so(Math.abs(o.x))+'</b></div>';
  if(ds.length<=5)return ct2(ma,ten,so(tong),ds.map(gd).join(''),ds.length+' khoản');
  const m={};
  ds.forEach(o=>{const t=o.t, n=t.t==='mv'?(o.x>0?'Nhận từ '+srcOf(t.s||'bidv').n:'Chuyển sang '+srcOf(t.s2||'tm').n):t.t==='dc'?'Điều chỉnh số dư':groupOf(t.c).n;
    const g=m[n]=m[n]||{n,a:0,ds:[]}; g.a+=Math.abs(o.x); g.ds.push(o);});
  const gs=Object.values(m).sort((p,q)=>q.a-p.a);
  return ct2(ma,ten,so(tong),gs.map((g,i)=>ct2(ma+i,esc(g.n),so(g.a),g.ds.map(gd).join(''),g.ds.length+' khoản')).join(''),gs.length+' nhóm');
}
function ngDong(d,x,v,cur,chk){
  if(x.id==='zp')return ngZp(d,v,cur);
  const f=nguonThang(d,x.id), k='ng'+x.id;
  let c=ctS('Đầu tháng',f.dau<0?f.dau:'+'+money(f.dau))+ngBen(k+'c','Đã chi',f.ra,f.ds.filter(o=>o.x<0),'−')+ngBen(k+'t','Đã thu',f.vao,f.ds.filter(o=>o.x>0),'+');
  if(x.id==='mb'){const m=mbMucDich(d,v); if(m){ if(XO[k+'g']===undefined)XO[k+'g']=1; c+=m;}}
  if(cur){
    const dc=DB.checks&&DB.checks[x.id], ng=dc?Math.floor((Date.now()-dc)/864e5):null;
    const note=x.id==='bidv'&&chk?(chk.diff===0?'<span class="khop">khớp ngân hàng lúc '+ddmm(chk.at.d)+(chk.at.tm?' '+chk.at.tm:'')+'</span>'
        :'<span class="lech">lệch '+short(Math.abs(chk.diff))+' so với ngân hàng</span>')
      :dc?(ng===0?'đã đối chiếu hôm nay':'đã đối chiếu '+ng+' ngày trước'):'chưa đối chiếu lần nào';
    c+='<div class="ngd-dc"><span>'+note+'</span><button class="chk-btn" onclick="reconcile(\''+x.id+'\')">đối chiếu</button></div>';
  }
  return ctX(k,'',x.n,v,NG_GHI[x.id]||'',c);
}
const soDuChi=sd=>SRC_TIEU.reduce((s,x)=>s+(sd[x.id]||0),0);
function khoiSoDu(d,cur,bal,chk){
  const sd=cur?bal:balSrcAt(d), tong=SRC.reduce((s2,x)=>s2+(sd[x.id]||0),0), k=ym(d);
  const lech=cur&&chk&&chk.diff!==0?' <span class="lech">· BIDV lệch '+short(Math.abs(chk.diff))+'</span>':'';
  return `<button class="strip" id="sec-bal" onclick="toggle('bal')">
      <span>${cur?'':`<span class="sd-nhan">Tiền để chi cuối tháng · ${ddmm(iso(new Date(d.getFullYear(),d.getMonth()+1,0)))}</span>`}${SRC_TIEU.map(x=>'<span class="nw">'+esc(x.n.replace('Ví MoMo','Ví'))+' <b>'+money(sd[x.id]||0)+'</b></span>').join(' · ')}${lech}</span>
      <span class="strip-r">${money(soDuChi(sd))} <span class="xomui" data-mui="bal" data-a="▲" data-b="▼">${open.bal?'▲':'▼'}</span></span></button>`
    +'<div class="xow" data-xo="bal" data-open="'+(open.bal?1:0)+'"><div class="panel ngd tk-bang">'
    +SRC.map((x,i)=>(x.de&&!(SRC[i-1]||{}).de?'<div class="nde-nhom">Để riêng · không tính vào tiền chi</div>':'')+ngDong(d,x,sd[x.id]||0,cur,chk)).join('')
    +`<div class="sd-tong"><span>Tổng cả 5 nguồn${!cur&&(DB.chot||{})[k]?' · bản chốt '+money((DB.chot[k].tong)||0):''}</span><b>${money(tong)}</b></div></div></div>`;
}
function vHome(){
  const list=monthTx(cursor), cc=coCau(cursor);
  const thuNhap=sum(list.filter(t=>t.t==='thu'&&['luong','thuong','tkhac'].includes(groupOf(t.c).id)));
  const now=new Date(), cur=ym(cursor)===ym(now);
  const passed=cur?now.getDate():daysIn(cursor);
  let h=cur?(nsCan()?khoiSangThang():chotCan()?khoiChot():(khoiNSXong()||khoiChot())):daChotXem(cursor)?khoiChiXem():'';
  /* chỗ đứt chuỗi của tháng đang chờ chốt: khung soi nằm ngay dưới khối chốt sổ (Vy 02/12/2026 — trước đó
     nó chỉ nằm trong phần cảnh báo của tháng đang chạy, tháng mới chưa có giao dịch thì không hiện, nên
     không tới được nút "Sửa số dư") */
  const cc0=cur&&open.chain&&chotCan(), chainTren=!!(cc0&&open.chain.slice(0,7)===cc0.k);
  if(chainTren)h+='<div class="xow" data-xo="chain">'+chainPanel(open.chain)+'<div class="sp"></div></div>';
  const bal=balances(), chk=bidvCheck();
  /* Dải số dư theo THÁNG ĐANG XEM (Vy duyệt phác thảo đợt 11b, 01/12/2026): tháng đang chạy lấy tới hôm nay,
     tháng đã qua lấy tới ngày cuối tháng — nằm ngay đầu, trên Tổng kết. Một dòng, bấm xổ ra từng nguồn
     (đầu tháng + vào − ra = cuối); Ví và Tiền mặt xổ thêm cấp 2 ra từng khoản. */
  h+=khoiSoDu(cursor,cur,bal,chk);
  if(cur)h+=khoiQuyBao(soDuChi(bal));

  /* Nhắc ghi sổ phải đứng ngoài nhánh if/else: tháng mới sang chưa có giao dịch nào
     thì vẫn phải nhắc, đó mới chính là lúc dễ quên nhất. */
  if(cur)h+=khoiMtDat();
  if(cur)h+=khoiNhacGhi();
  if(!list.length) h+=`<div class="empty"><b>Tháng này chưa có gì</b>Mở BIDV và ví, chụp giao dịch trong ngày, gửi vào chat của tháng rồi dán kết quả ở tab Nhập.</div>`;
  else{
    /* "Đã chi" = đúng dòng (3) Thực chi: cùng một chữ "chi" thì cùng một con số ở mọi chỗ.
       Không gồm cho mượn và trả nợ cá nhân; trả góp thì có (Vy 28/09/2026). */
    if(!cur)h+=theDaChi(bangTien(cursor).tongRa,thuNhap);
    else h+=`<div class="hero"><div class="lead">Đã chi trong ${MONTH(cursor.getMonth()).toLowerCase()}</div>
      <div class="hx-dong"><div class="sum">${money(bangTien(cursor).tongRa)}</div><span class="hx-tag">Thực chi</span></div>`
      /* Đã thu = Thu nhập (lương + thưởng + thu khác) tính tới hôm nay (Vy duyệt phác thảo 33) */
      +(thuNhap?`<div class="sub hx-thu">Đã thu: <b>${money(thuNhap)}</b> <small>· tính đến ${ddmm(iso(now))}</small></div>`:'')+`</div>`;

    /* Cảnh báo lên ngay dưới ô tổng chi: việc gấp phải nằm trên, không bị đẩy xuống
       dưới bản đồ khối như trước. Nền màu để không lẫn với các khối trắng bên dưới. */
    if(cur){
      const al=alerts();
      if(al.length)h+=khoiCanhBao(al);
      if(open.chain&&!chainTren)h+='<div class="xow" data-xo="chain">'+`<div class="sp"></div>`+chainPanel(open.chain)+'</div>';
    }

    const pa=pace(cursor);
    /* tháng đã đóng sổ thì nhịp chi hết nghĩa ("còn 0 ngày") — thay bằng bản tổng kết */
    if(!cur)h+=vTongKet();
    if(cur&&pa.duTru>0){
      const nhanh=pa.tyChi>pa.tyNgay;
      /* ngày cuối tháng không còn ngày nào để chia: còn bao nhiêu tiêu nốt bấy nhiêu hôm nay */
      /* Thực tế được tiêu = tiêu tự do ÷ số ngày còn lại tính cả hôm nay. Tiêu tự do = max(0, A1 − B)
         — tiền thật đã trừ nợ, cố định và phần phải để dành, cùng con số ở dòng trên của thẻ. */
      const qk=thanhKhoan(cursor);
      /* Thực tế được tiêu = Số tiền còn lại được dùng để chi ÷ số ngày còn lại tính cả hôm nay (Vy 11/10) */
      const chuan=pa.chuan, tuNay=pa.ngayCon?Math.max(0,qk.conDuoc)/pa.ngayCon:0, lech=tuNay-chuan;
      /* Thẻ gọn (Vy duyệt 28/09): cặp số hiện tại → sau khi thu, một dòng cần để dành,
         hạn mức linh hoạt MỘT chỗ (bấm để xổ từng nhóm), hai ô ngày. Bảng tính nằm ở nút Cách tính. */
      const q=qk, dm=s=>s?s.slice(8,10)+"/"+s.slice(5,7):"", hmR=hmLinhHoat(pa);
      h+=`<h2 class="hl"><i style="background:${gcA('#5476C4')}"></i><b>Tổng ngân sách khả dụng</b>
        <em>${pa.ngayCon>1?'còn '+pa.ngayCon+' ngày':'ngày cuối tháng'}</em></h2>`;
      h+=`<div class="panel kd">
        <div class="kd-lb">Số tiền còn lại được dùng để chi</div>
        ${kdSoThe(q,pa,cursor)}
        ${q.vuotHM?`<div class="kd-vuot"><span>⚠ Chi vượt hạn mức linh hoạt</span> <b>${money(pa.daChi+q.splGiu)} / ${money(pa.duTru)}</b> <span>· vượt ${money(q.vuotHM)}</span></div>`:''}
        <div class="kd-need">${q.haiAm
          ?`<span class="fc-k thieu">cả hai cách tính đều âm</span> · ${q.tien>0?'tính theo số dư hiện tại':'không còn tiền để chi'}`
          :q.vuotHM
          ?`<span class="fc-k thieu">tính theo số dư thật</span> · hạn mức đã vượt nên không dùng${q.lan?' · thiếu để dành '+money(q.lan):''}`
          :q.theoTien
          ?`<span class="fc-k thieu">tính theo số dư thật</span> · tiền không đủ cho hạn mức còn lại ${money(q.conHM)}${q.lan?' · thiếu để dành '+money(q.lan):''}`
          :`theo hạn mức linh hoạt còn lại · <span class="fc-so"><span>tiền thật còn tiêu được</span> <b>${money(q.conTien)}</b></span>`}</div>
        ${q.treo.length?`<div class="kd-chip"><button onclick="go('debt')">${q.treo.length} khoản cho vay chưa tính vì chưa có ngày hẹn thu sắp tới ›</button></div>`:''}
        <button class="kd-hm" onclick="toggle('hmk')"><span><span class="xomui" data-mui="hmk" data-a="▾" data-b="▸">${open.hmk?'▾':'▸'}</span> Hạn mức linh hoạt</span>
          <span class="fc-so"><b>${money(hmR.sV)}</b> <span>/ ${money(hmR.sB)}</span></span></button>
        <div class="pace kd-bar"><i style="width:${hmR.sB?Math.min(100,hmR.sV/hmR.sB*100):0}%;background:${hmR.vuot>0?'var(--brick)':nhanh?'var(--amber)':'var(--jade)'}"></i>
          <u style="left:${Math.min(100,pa.tyNgay*100)}%"></u></div>
        <div class="xow" data-xo="hmk" data-open="${open.hmk?1:0}">${hmR.html}</div>
        <div class="kd-tiles">
          <div class="kd-tile xanh"><span>ĐỊNH MỨC NGÀY</span><b>${money(chuan)}</b><small>kế hoạch</small></div>
          <div class="kd-tile"><span>THỰC TẾ ĐƯỢC TIÊU</span><b>${money(tuNay)}</b><small class="${qk.lan||lech<0?'am':'duong'}">${
            qk.conDuoc<=0?(qk.theoTien?'đang lấn tiết kiệm':'hết hạn mức'):lech<0?'thấp hơn kế hoạch':'cao hơn kế hoạch'}</small></div>
        </div></div>`;
      h+=nutXem('pw');
      h+='<div class="xow" data-xo="pw" data-open="'+(open.pw?1:0)+'">'+paceWhy2(pa)+'</div>';

      /* nhóm nào sắp hết hoặc đã hết hạn mức — để quyết định nhanh có chi tiếp hay không */
      const hm=hanMucChuY(cursor);
      if(hm.length){
        const nHet=hm.filter(x=>x.xau).length, nSap=hm.length-nHet;
        const hu=(n,t,bg,tx)=>n?`<span style="font-size:10.5px;padding:2px 8px;border-radius:20px;font-weight:600;
          white-space:nowrap;background:var(--${bg});color:var(--${tx})">${n} ${t}</span>`:'';
        h+=`<h2 class="hl"><i style="background:${gcA('#E0801A')}"></i><b>Hạn mức cần chú ý</b>
          <span style="display:flex;gap:5px">${hu(nHet,'đã hết','errbg','errtx')}${hu(nSap,'sắp hết','warnbg','warntx')}</span></h2>`;
        /* thu gọn mặc định — Tổng quan quá dài (Vy 28/09); số nhóm đã hết / sắp hết vẫn ở tiêu đề */
        h+=nutXem('hmcy');
        {
          h+=`<div class="xow" data-xo="hmcy" data-open="${open.hmcy?1:0}"><div class="panel xct-bd" style="padding:2px 14px 12px">`;
          hm.forEach((x,i)=>{
            const bg=x.xau?'errbg':'warnbg', tx=x.xau?'errtx':'warntx';
            h+=`<div style="display:flex;align-items:flex-start;gap:10px;padding:12px 0${i?';border-top:1px solid var(--line-2)':''}">
              <span style="min-width:0;flex:1">
                <span style="display:flex;align-items:center;gap:7px;font-size:13.5px;font-weight:500;line-height:1.35">
                  <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(x.g.sn||x.g.n)}</span>
                  <span style="font-size:10.5px;padding:2px 8px;border-radius:20px;font-weight:600;white-space:nowrap;
                    background:var(--${bg});color:var(--${tx})">${x.tag}</span></span>
                <span style="display:block;font-size:11.5px;color:var(--ink-3);margin-top:3px">${money(x.vLh)} / ${money(x.bLh)}</span>
                ${x.pcT===null?'':`<span style="display:block;font-size:11px;font-weight:600;margin-top:3px;
                     color:var(--brick)">▲ Vượt tháng trước ${Math.round(x.pcT*100)}%
                     <span style="color:var(--ink-3);font-weight:400">(${money(x.nayKy)} / ${money(x.truocKy)})</span></span>`}</span>
              <span style="text-align:right;white-space:nowrap">
                <span style="display:block;font-size:16px;font-weight:600;letter-spacing:-.02em;line-height:1.2;
                  color:${x.con<=0?'var(--brick)':'var(--ink)'}">${x.con<0?'−'+money(-x.con):money(x.con)}</span>
                <span style="display:block;font-size:10.5px;color:var(--ink-3);margin-top:2px">Còn lại</span></span></div>`;
          });
          h+=`<div style="display:flex;justify-content:space-between;gap:10px;align-items:center;
            margin-top:4px;padding-top:11px;border-top:1px solid var(--line-2)">
            <button class="chk-btn" onclick="buTuNhom()">Bù từ nhóm khác</button>
            <button class="chk-btn" style="color:var(--ink-3)" onclick="jump('over')">Xem ở tab Ngân sách →</button></div></div></div>`;
        }
      }
    }
    if(cc.tong){
      h+=`<h2 class="hl"><i style="background:${gcA('#6E7480')}"></i><b>Cơ cấu chi tiêu</b><em>${money(cc.tong)}</em></h2>${treemap(cc)}
        <div class="sp"></div><div class="stack-note"><span>Chạm một ô để xem giao dịch của nhóm đó.</span>
          ${!open.zoom&&cc.nhom.some(([id])=>groupOf(id).subs.length)?`<span>
            <button style="background:none;border:0;padding:0;color:var(--jade);font-weight:600;font-size:12.5px" onclick="askZoom()" class="kx-1">chia nhỏ theo mục</button></span>`:''}</div>`;

  /* bấm ô cuối trong bản đồ khối thì hiện thẳng giao dịch tại đây */
      if(open.txCode){
        const gg=groupOf(open.txCode), isSub=open.txCode!==gg.id;
        /* Cho mượn: ô ghi phần CHƯA thu về, nên liệt kê cả khoản cho mượn lẫn khoản đã thu */
        const laMuon=gg.id==='muon', mc=laMuon?muonChuaThu(cursor):null;
        const rows=(laMuon?mc.rows:cc.list.filter(t=>isSub?t.c===open.txCode:groupOf(t.c).id===open.txCode))
          .sort((a,b)=>(b.d+' '+(b.tm||'')).localeCompare(a.d+' '+(a.tm||'')));
        h+=`<div class="sp"></div><div class="stack-note" style="margin-bottom:8px"><span>
          <span class="spine" style="background:${gcA(gg.c)};height:12px;display:inline-block;margin-right:6px"></span>
          ${esc(labelOf(open.txCode))} · ${laMuon?rows.length+' khoản chưa thu về · '+money(cc.muon):rows.length+' giao dịch · '+money(sum(rows))}
          <button style="background:none;border:0;padding:0 0 0 8px;color:var(--jade);font-weight:600;font-size:12.5px" onclick="pickTx('')">đóng</button></span></div>
          <div class="panel">`;
        rows.forEach(t=>{h+=`<div class="tx"><span class="spine" style="background:${gg.c}"></span>
          <div class="tx-body"><div class="tx-n">${esc(t.n)}</div>
            <div class="tx-m">${t.d.slice(8,10)}/${t.d.slice(5,7)}${t.tm?' '+t.tm:''} · ${esc(srcOf(t.s).n)}${nhanTT(t)}</div></div>
          <div class="tx-a">−${money(t.a)}</div></div>`;});
        if(laMuon&&mc.le)h+=`<div class="tx"><span class="spine" style="background:${gg.c}"></span>
          <div class="tx-body"><div class="tx-n">Đã thu về một phần</div>
            <div class="tx-m">chưa gắn vào khoản cho mượn nào</div></div>
          <div class="tx-a" style="color:var(--pos)">+${money(mc.le)}</div></div>`;
        if(!rows.length)h+=`<div class="empty">Không có giao dịch</div>`;
        h+=`</div>`;
      }
    }
    if(!cur)h+=vTongKet(1);
  }

  /* Tháng đã qua dừng lại ở Cơ cấu chi tiêu: bản tổng kết ở trên đã nói hết,
     cảnh báo hạn mức của tháng cũ không còn xử lý được nữa nên không hiện. */
  if(!cur){ if(msg)h+=`<div class="${msgType==='ok'?'ok':'err'}">${esc(msg)}</div>`; return h; }

  if((DB.income||0)>0){
    const f=forecast();
    /* Hai dòng: số dự báo IN ĐẬM cùng cỡ với số cần để dành (Vy: đậm hơn, không to hơn),
       thiếu / dư nằm ngay dưới. Không có kế hoạch để dành thì chỉ hiện số dự báo. */
    const HANG=(t,v,chua)=>{
      if(chua)return `<div class="fc-h"><span class="fc-l">${t}</span><div class="fc-r"><div class="fc-k">chưa ước được, đợi qua mùng 5</div></div></div>`;
      const k=v-f.B;
      return `<div class="fc-h"><span class="fc-l">${t}</span><div class="fc-r">
        <div class="fc-so"><b class="${v<0?'am':''}">${money(v)}</b>${f.B?` <span>/ ${money(f.B)}</span>`:''}</div>
        ${f.B?`<div class="fc-k ${k<0?'thieu':'du'}">${k<0?'thiếu '+money(-k):k?'dư '+money(k):'vừa đủ'}</div>`:''}</div></div>`;};
    h+=`<h2 class="hl"><i style="background:${gcA('#47897A')}"></i><b>Dự báo cuối tháng</b></h2>
      <div class="panel">${HANG('Tiêu đủ hạn mức',f.du1)}${HANG('Theo nhịp tiêu',f.du2,!f.duocUoc)}</div>`;
    h+=nutXem('fc','sec-fc');
    h+='<div class="xow" data-xo="fc" data-open="'+(open.fc?1:0)+'">'+cachTinhFc(f)+'</div>';
  }


  const dt=debtTotals();
  if(DB.debts.length){
    const soon=DB.debts.map(d=>dueLevel(debtInfo(d),d.kind==='cho'))
      .filter(lv=>lv.k==='over'||lv.k==='now'||lv.k==='soon').length;
    h+=`<h2 class="hl"><i style="background:${gcA('#CF4640')}"></i><b>Nợ</b>
      <em>${soon?soon+' sắp hạn':''}</em></h2>`;
    h+=`<div class="nohai">
      <div class="nomot ra"><div class="nonhan">↑ KHOẢN PHẢI TRẢ</div>
        <div class="noso">${money(dt.no)}</div>
        <div class="noph">${nguoiNo().filter(p=>p.kind==='no'&&!p.done).length} người · tiền sẽ ra</div></div>
      <div class="nomot vao"><div class="nonhan">↓ KHOẢN CHỜ THU</div>
        <div class="noso">${money(dt.cho)}</div>
        <div class="noph">${nguoiNo().filter(p=>p.kind==='cho'&&!p.done).length} người · tiền sẽ vào</div></div>
    </div>`;
    h+=`<button class="fold" id="sec-debt" style="margin-top:0" onclick="toggle('nono')">
      <span style="font-size:13.5px"><span class="xomui" data-mui="nono" data-a="▾" data-b="▸">${open.nono?'▾':'▸'}</span> Xem từng khoản</span></button>`;
    if(1){ h+='<div class="xow" data-xo="'+("nono")+'" data-open="'+((open.nono)?1:0)+'">';
      h+=`<div class="panel" style="border-radius:0 0 var(--r) var(--r);border-top:0">`;
      /* chi liet ke khoan CHUA XONG — khoan da tat toan xem o tab No */
      /* theo người (Vy 17/10/2026): mỗi người một dòng, số là tổng còn lại */
      const _ng=nguoiNo(), _no=_ng.filter(p=>p.kind==='no'&&!p.done), _cho=_ng.filter(p=>p.kind==='cho'&&!p.done);
      const _xong=_ng.length-_no.length-_cho.length;
      if(_no.length){h+=`<div class="nohd ra"><i></i><span>↑ KHOẢN PHẢI TRẢ</span>`
        +`<span style="margin-left:auto;font-weight:700">${money(dt.no)}</span></div>`;
        _no.forEach(p=>h+=dongNguoi(p));}
      if(_cho.length){h+=`<div class="nohd vao"><i></i><span>↓ KHOẢN CHỜ THU</span>`
        +`<span style="margin-left:auto;font-weight:700">${money(dt.cho)}</span></div>`;
        _cho.forEach(p=>h+=dongNguoi(p));}
      if(!_no.length&&!_cho.length)h+=`<div class="src" style="padding:13px 14px">`
        +`<div class="src-m">Không còn khoản nợ nào chưa xong.</div></div>`;
      if(_xong)h+=`<div class="src" style="padding:10px 14px">`
        +`<div class="src-m">${_xong} người đã xong — xem ở tab Nợ.</div></div>`;
      h+=`</div><div class="sp"></div><button class="btn ghost" onclick="go('debt')">Mở sổ nợ</button>`;
      h+='</div>';
    }
  }

  /* nhắc sao lưu đã nằm trong alerts() ở trên, bấm được để sang Cài đặt — không nhắc lại lần hai */
  if(msg)h+=`<div class="${msgType==='ok'?'ok':'err'}">${esc(msg)}</div>`;
  return h;
}

function vImport(){
  if(pending){
    const on=pending.filter(t=>t.keep), miss=pending.filter(needCat).length,
          ask=pending.filter(needRep).length, hoiDu=pending.filter(needDu).length, hoiHoan=pending.filter(needHoan).length, hoiUng=pending.filter(needUng).length;
    const tatCa=pending.length&&on.length===pending.length;
    let h=`<h2>Kiểm tra trước khi lưu</h2>`;
    if(nhapLuc)h+=`<div class="stack-note" style="margin:-4px 0 10px"><span>Bản kiểm tra dở từ ${new Date(nhapLuc).toTimeString().slice(0,5)} ${ddmm(iso(new Date(nhapLuc)))} — app đã giữ lại, chưa ghi vào sổ.</span></div>`;
    h+=khoiBoQua();
    /* hóa đơn SPayLater dán cùng lần: chờ bấm Lưu mới vào tab Nợ */
    if(splCho.length){const seGhi=splSeGhi();
      h+=`<div class="panel"><div class="daygroup dg-neu">HÓA ĐƠN SPAYLATER · GHI VÀO TAB NỢ KHI LƯU</div>
        ${splCho.map(hd=>{const t=pending.find(x=>x.splK===hd.k), ghi=seGhi.includes(hd);
          const m=!ghi?'chưa có hạn trả — chỉ ghi khi giữ khoản thanh toán của nó'
            :t&&t.keep?'trả bằng khoản '+ddmm(t.d)+(t.tm?' '+t.tm:'')+' · tách thành '+hd.mon.length+' món khi lưu'
            :'hạn trả '+ddmm(hd.han)+(hd.cu?' · thay hóa đơn cũ cùng tháng':'');
          return `<div class="src" style="padding:10px 14px${ghi?'':';opacity:.55'}">
            <div><div class="src-n" style="font-size:13.5px">${splTen(hd.k)} · ${hd.mon.length} món</div>
              <div class="src-m">${esc(m)}</div></div>
            <div class="src-a" style="font-size:15px;font-weight:700;color:var(--brick)">${money(hd.tong)}</div></div>`;}).join('')}
        </div><div class="sp"></div>`;}
    if(boQua.length)h+=`<div class="sp"></div>`;
    if(pending.length)h+=`<div class="stack-note" style="margin-bottom:8px">
        <span>${on.length}/${pending.length} giao dịch đang được chọn</span>
        <span><button class="chk-btn" style="padding:0" onclick="togAll(${tatCa?0:1})">${
          tatCa?'bỏ chọn tất cả':'chọn tất cả'}</button></span></div>
      <div class="panel">`;
    pending.forEach((t,i)=>{
      h+=`<div class="rev ${t.keep?'':'off'}" id="rev-${i}">
        <button class="chk ${t.keep?'on':''}" onclick="tog(${i})" aria-label="Chọn">${t.keep?'✓':''}</button>
        <div class="tx-body"><div class="tx-n">${esc(t.n)}</div>
          <div class="tx-m">${t.d.slice(8,10)}/${t.d.slice(5,7)}${t.tm?' '+t.tm:''} · ${srcOf(t.s).n} · ${t.t==='thu'?'tiền vào':t.t==='mv'?'chuyển tiền':'tiền ra'}</div>
          ${t.t==='mv'&&t.s2==='vi'&&!t.decided
            ? `<div class="ask">
                <div>Trả qua ví. Tiền đã bị trừ khỏi BIDV rồi — giờ nó đi đâu?</div>
                <button onclick="askSpend(${i})">Đã tiêu — tôi tự ghi mua gì</button>
                <button onclick="askKeep(${i})">Mới nạp, chưa tiêu</button>
              </div>`
          : t.t==='mv'&&t.doi
            ? `<div class="tag">${esc(srcOf(t.s).n)} → ${esc(srcOf(t.s2).n)} · đổi tiền mặt, không tính là ${t.s==='tm'?'thu':'chi'}</div>
               <button class="chk-btn" onclick="boDoiP(${i})">không phải đổi tiền mặt</button>`
          : t.t==='mv'
            ? `<button class="pill" style="max-width:100%;text-align:left" onclick="openPicker('pending','${i}','${cnLoai(t)}')">${esc(cnTen(t))} ▾</button><div class="tag">${esc(srcOf(t.s).n)} → ${esc(srcOf(t.s2).n)} · ${t.s==='zp'||t.s2==='zp'?'tiền quỹ phòng, không phải chi':'tiền vẫn của Vy, chưa tính là chi'}</div>${mtTick(i,t,t.mt)}`
          : splCuaP(t)
            ? `<div class="spl-tag">SPayLater · trả ${esc(splTen(t.splK))} · tách ${splCuaP(t).mon.length} món theo hóa đơn khi lưu</div>
               <button class="chk-btn" style="margin-left:8px" onclick="splBoP(${i})">không phải trả SPayLater</button>`
            : `${t.q?`<div class="hint">Quét QR nên không có tên nơi bán — Vy điền giúp.</div>`:''}
               <input class="rename" value="${esc(t.n)}" placeholder="${t.q?'Mua gì, ở đâu?':'Nội dung'}" onchange="setName(${i},this.value)">
               ${catBtn(t.c,t.t,'pending',i)}
               ${coTach(t)?`<button class="chk-btn" style="margin-left:8px" onclick="splitStart('pending',${i})">chia nhiều mục</button>`:''}
               ${t.c==='gd_sn'?`<input class="rename" value="${esc(t.ai||'')}" placeholder="Sinh nhật của ai?" onchange="setAiP(${i},this.value)" aria-label="Sinh nhật của ai">`:''}
               ${t.s!=='tm'&&t.t==='thu'&&!t.qn?`<button class="chk-btn" style="margin-left:8px" onclick="doiTMP(${i})">đổi tiền mặt</button>`:''}
               ${/* Ứng trước: chỉ đánh dấu "chờ nhận lại" — lúc ghi chưa cần biết người ta trả bằng gì (Vy duyệt 30/11/2026) */''}
               ${t.t==='chi'&&!laUng(t)&&!['muon','trano','tk'].includes(groupOf(t.c).id)?`<button class="chk-btn" style="margin-left:8px" onclick="ungTMP(${i})">Ứng trước</button>`:''}
               ${laUng(t)?`<div class="tag" style="margin-top:7px">Ứng trước · chờ nhận lại ${money(t.a)}</div><button class="chk-btn" onclick="boUngTMP(${i})">không phải ứng trước</button>`:''}
               ${t.w?`<div class="tag">qua ví ${esc(t.w)}</div>`:''}
               ${khoiChonNg(t,i)}
               ${t.t==='mv'&&coMvMT(t)&&mtDs(t).length?mvMtPill(t,'pending',i):''}
               ${khoiHoanP(t,i)}
               ${(()=>{const g=t.c?groupOf(t.c).id:'';const cho=g==='muon'&&t.t==='chi'&&!laUng(t), vay=g==='divay'&&t.t==='thu'&&!t.qn;
                 return cho||vay?`<div class="rev-han"><div class="cat-meta" style="margin:8px 0 5px"><span>${cho?'Dự kiến thu lại ngày':'Dự kiến trả ngày'}</span></div>
                   ${dtInput('phan-'+i,t.han||'','toi','placeholder="dd/mm/yy · để trống nếu chưa biết" onchange="setHanP('+i+',this.value)"')}</div>`:'';})()}`}
          ${(()=>{const sf=suggestFixed(t);return sf?`<div class="ask" style="margin-top:8px">
            <div>Đây có phải khoản cố định "${esc(sf.name)}"? Gắn mã ${esc(t.p)} để tháng sau app tự nhận.</div>
            <button onclick="bindFixed('${sf.id}','${esc(t.p)}')">Gắn mã</button></div>`:'';})()}
          ${t.rep?`<div class="ask" style="margin-top:8px">
            <div>Sổ đã có khoản ${money(t.a)} cùng đối tác ngày <b>${ddmm(t.rep.d)}</b>${t.rep.n?' — "'+esc(t.rep.n)+'"':''}. Có thể ngày bị đọc sai.</div>
            <button style="${t.repDo===1?'font-weight:700;text-decoration:underline':''}" onclick="repYes(${i})">Thay khoản cũ</button>
            <button style="${t.repDo===0?'font-weight:700;text-decoration:underline':''}" onclick="repNo(${i})">Giữ cả hai</button>
            ${t.repDo===1?`<div class="hint" style="margin-top:6px">Sẽ xóa khoản ngày ${ddmm(t.rep.d)} khi lưu.</div>`
              :t.repDo===0?`<div class="hint" style="margin-top:6px">Sẽ ghi thêm một dòng, khoản cũ giữ nguyên.</div>`:''}
          </div>`:''}
          ${t.warn?`<div class="dup">${esc(t.warn)}</div>`:''}
                  </div>
        <div class="tx-a ${t.t==='thu'?'in':t.t==='mv'?'mv':''}">${t.t==='thu'?'+':''}${money(t.a)}</div></div>`;
      /* hộp hỏi phần dư nằm dưới dòng, rộng hết khung (phác thảo đợt 6) */
      {const du=t.keep?duCho(t):0;
        if(du)h+=`<div class="du-ngoai">${khoiDu(nguoiNo().find(q=>q.khoa===t.ng).ten,t.a-du,du,t.duC,'duChonP('+i+',','')}</div>`;}
      /* nhận lại tiền ứng: hộp chọn khoản ứng nằm dưới dòng, rộng hết khung (phác thảo đợt 10) */
      h+=khoiUngP(t,i);
    });
    if(pending.length)h+=`</div><div class="sp"></div>`;
    /* Tổng của những dòng ĐANG ĐƯỢC CHỌN, để đối chiếu với app ngân hàng trước khi lưu.
       Chuyển tiền tách riêng vì nó không phải chi cũng không phải thu. */
    {
      /* thu nợ dư đã chọn cách tách thì đếm như 2 dòng sẽ lưu */
      const on2=on.flatMap(t=>{const du=duCho(t);return du>0&&(t.duC==='doi'||t.duC==='khac')?tachDu(t,du,t.duC):[t];});
      const oChi=on2.filter(t=>t.t==='chi'), oThu=on2.filter(t=>t.t==='thu'), oMv=on2.filter(t=>t.t==='mv');
      const sChi=oChi.reduce((s,t)=>s+t.a,0), sThu=oThu.reduce((s,t)=>s+t.a,0), sMv=oMv.reduce((s,t)=>s+t.a,0);
      const D=(nhan,soKhoan,tien,mau)=>soKhoan?`<div class="src" style="padding:10px 14px">
        <div><div class="src-n" style="font-size:13.5px">${nhan}</div>
          <div class="src-m">${soKhoan} giao dịch</div></div>
        <div class="src-a" style="font-size:15px;font-weight:700;color:${mau}">${money(tien)}</div></div>`:'';
      if(on.length)h+=`<div class="panel">
        <div class="daygroup dg-neu">SẮP GHI VÀO SỔ</div>
        ${D('Tiền ra',oChi.length,sChi,'var(--brick)')}
        ${D('Tiền vào',oThu.length,sThu,'var(--pos)')}
        ${D('Chuyển giữa các nguồn',oMv.length,sMv,'var(--ink-2)')}
        ${oChi.length||oThu.length?`<div class="src ron"><div><div class="src-n">Dòng tiền ròng</div><div class="src-m">tiền vào − tiền ra · không tính chuyển giữa các nguồn</div></div>
          <div class="src-a" style="color:${sThu-sChi<0?'var(--brick)':'var(--pos)'}">${sThu-sChi<0?'−':sThu-sChi>0?'+':''}${money(Math.abs(sThu-sChi))}</div></div>`:''}
        </div><div class="sp"></div>`;
    }
    if(miss)h+=`<div class="err">Còn ${miss} giao dịch chưa chọn nhóm.</div><div class="sp"></div>`;
    if(ask)h+=`<div class="err">Còn ${ask} giao dịch chưa chọn thay khoản cũ hay giữ cả hai.</div><div class="sp"></div>`;
    if(hoiDu)h+=`<div class="err">Còn ${hoiDu} khoản thu nợ nhiều hơn số còn nợ — chọn phần dư là gì.</div><div class="sp"></div>`;
    if(hoiHoan)h+=`<div class="err">Còn ${hoiHoan} khoản hoàn tiền chưa chọn hoàn cho khoản chi nào.</div><div class="sp"></div>`;
    if(hoiUng)h+=`<div class="err">Còn ${hoiUng} khoản nhận lại tiền ứng chưa gắn khoản ứng (hoặc nhiều hơn số còn chờ).</div><div class="sp"></div>`;
    const nHD=splSeGhi().length;
    h+=`<button class="btn" ${(on.length||nHD)&&!miss&&!ask&&!hoiDu&&!hoiHoan&&!hoiUng?'':'disabled'} onclick="commit()">Lưu ${[on.length||!nHD?on.length+' giao dịch':'',nHD?nHD+' hóa đơn SPayLater':''].filter(Boolean).join(' · ')}</button>
      <div class="sp"></div><button class="btn ghost" onclick="boNhap()">Quay lại</button>`;
    return h;
  }
  let h=`<h2>Dán kết quả đọc chi tiêu từ A.I</h2>
    <div class="stack-note"><span>Mở BIDV và ví, chụp các giao dịch trong ngày, thả vào chat của tháng, chép kết quả rồi dán xuống đây.</span></div>
    <div class="sp"></div>
    <textarea id="paste" rows="7" oninput="giuDan(this.value)" placeholder="2026-08-22 10:07 | vi | chi | 20000 | Nạp data Viettel | hd_dt |  | 0900000000">${esc(danNhap)}</textarea>
    <div class="sp"></div><button class="btn" onclick="doPaste()">Đọc kết quả</button>`;
  h+=khoiBoQua();
  if(msg)h+=`<div class="${msgType==='ok'?'ok':'err'}">${esc(msg)}</div>`;

  h+=`<h2>Ghi tay</h2><div class="panel">
    <div class="two">
      <div class="fld"><span>Loại</span><select id="mt" onchange="_mt=this.value;render()">
        ${[['chi','Chi'],['thu','Thu'],['mv','Chuyển nguồn'],['doi','Đổi tiền mặt']].map(([v,n])=>`<option value="${v}" ${_mt===v?'selected':''}>${n}</option>`).join('')}</select></div>
      <div class="fld"><span>Số tiền</span><input id="ma" inputmode="text" placeholder="50k" value="${esc(mNhap.a)}" oninput="mNhap.a=this.value" onchange="if(manualCode==='thuno_ung')render()"></div>
    </div>
    <div class="fld"><span>Nội dung</span><input id="mn" placeholder="${_mt==='mv'?'Rút tiền mặt':_mt==='doi'?'Đổi tiền mặt cho anh B':'Cà phê sáng'}" value="${esc(mNhap.n)}" oninput="mNhap.n=this.value"></div>
    ${_mt==='doi'?`<div class="dt-seg" id="mdoi" data-v="${mNhap.doi||'vao'}">
        <button type="button" data-v="vao" class="${(mNhap.doi||'vao')==='vao'?'on':''}" onclick="segChon(this);mNhap.doi='vao'">Người khác chuyển khoản vào, Vy đưa tiền mặt</button>
        <button type="button" data-v="ra" class="${mNhap.doi==='ra'?'on':''}" onclick="segChon(this);mNhap.doi='ra'">Vy chuyển khoản đi, nhận lại tiền mặt</button></div>
      <div class="fld"><span>Tài khoản nhận / chuyển</span>
        <select id="msrc" onchange="mNhap.s=this.value">${SRC_TIEU.filter(s=>s.id!=='tm').map(s=>`<option value="${s.id}" ${s.id===(mNhap.s||'bidv')?'selected':''}>${s.n}</option>`).join('')}</select></div>
      <div class="dt-hop">Tổng tiền của Vy không đổi: tài khoản và tiền mặt chỉ đổi chỗ cho nhau, không tính là thu hay chi.</div>`:''}
    ${_mt==='doi'?'':`<div class="two">
      <div class="fld"><span>${_mt==='mv'?'Từ nguồn':'Nguồn tiền'}</span>
        <select id="msrc" onchange="mNhap.s=this.value;mtTay()">${SRC.map(s=>`<option value="${s.id}" ${s.id===(mNhap.s||(_mt==='chi'?'tm':'bidv'))?'selected':''}>${s.n}</option>`).join('')}</select></div>
      <div class="fld"><span>${_mt==='mv'?'Sang nguồn':'Nhóm'}</span>
        ${_mt==='mv'
          ? `<select id="ms2" onchange="mNhap.s2=this.value;mtTay()">${SRC.map(s=>`<option value="${s.id}" ${s.id===(mNhap.s2||'tm')?'selected':''}>${s.n}</option>`).join('')}</select>`
          : catBtn(manualCode,_mt,'manual','0')}</div>
    </div>`}
    ${_mt==='doi'?'':(x=>'<div class="xow" data-xo="mttay" data-open="'+(x?1:0)+'"><div id="mtk-hop">'+x+'</div></div>')(mtTick('tay',mtTayTx(),mNhap.mt))}
    <div class="fld"><span>Ngày</span>${dtInput('md',mNhap.d||iso(new Date()),'qua','onchange="mNhapNgay(this)"')}</div>
    ${(()=>{/* Cho mượn / Thu nợ / Đi vay / Trả nợ: chọn người (Vy duyệt 17/10/2026) */
      const l=manualCode&&(_mt==='chi'||_mt==='thu')?loaiNg({c:manualCode,t:_mt}):null; if(!l)return '';
      const ds=nguoiNo().filter(p=>p.kind===l.kind&&(!p.done||p.khoa===mNhap.ng)); if(!ds.length&&!l.moi)return '';
      return `<div class="fld"><span>${l.nhan}</span><select id="mng" onchange="mNhap.ng=this.value">
        <option value="">${l.moi?'+ Người mới (tên lấy từ nội dung)':'Để app tự nhận theo tên'}</option>
        ${ds.map(p=>`<option value="${esc(p.khoa)}" ${mNhap.ng===p.khoa?'selected':''}>${esc(p.ten)} · ${l.kind==='cho'?'đang chờ thu':'đang nợ'} ${money(p.left)}</option>`).join('')}</select></div>`;})()}
    ${(()=>{const g=manualCode&&_mt!=='mv'&&_mt!=='doi'?groupOf(manualCode).id:'';
      const vay=g==='divay'&&_mt==='thu', cho=g==='muon'&&_mt==='chi';
      return vay||cho?`<div class="fld fld-han"><span>${cho?'Ngày dự kiến thu':'Ngày dự kiến trả'}
        <em>— app tạo luôn khoản ${cho?'chờ thu':'phải trả'} bên tab Nợ</em></span>
        ${dtInput('mhan',mNhap.han,'toi','placeholder="dd/mm/yy · để trống nếu chưa biết" onchange="mNhapNgay(this)"')}${dtChips('mhan')}</div>`:'';})()}
    ${_mt==='thu'&&manualCode==='tkhac_hoan'?khoiHoanTay():''}
    ${_mt==='thu'&&manualCode==='thuno_ung'?khoiUngTay():''}
  </div><div class="sp"></div><button class="btn ghost" onclick="addManual()">Thêm giao dịch</button>`;
  return h;
}
let _mt='chi';
/* chữ đang gõ ở phần Ghi tay — giữ lại khi mở bảng chọn nhóm rồi quay về, vì trang vẽ lại từ đầu */
let mNhap={a:'',n:'',s:'',d:'',han:''};
function mNhapNgay(el){const r=dtRead(el.value,el.dataset.huong);if(r!==null)mNhap[el.id==='mhan'?'han':'d']=r;}

let listF='all', listQ='', rowOpen='', selMode=false, selIds={};
function setListF(v){listF=v;render();}
function setListQ(v){listQ=v;render();}
/* Bộ lọc tab Giao dịch (Vy duyệt phác thảo 11/10/2026): theo nhóm (chọn được nhiều, chỉ hiện nhóm
   có giao dịch trong tháng), theo nguồn tiền, theo khoảng ngày. Đổi tháng thì bỏ khoảng ngày. */
let loc={nhom:[],nguon:[],tu:'',den:''};
const locSoBat=()=>loc.nhom.length+loc.nguon.length+(loc.tu||loc.den?1:0);
function locBat(ds,id){const i=ds.indexOf(id); if(i<0)ds.push(id); else ds.splice(i,1); render();}
/* loc.nhom giữ cả mã nhóm lẫn mã mục con (lọc cấp 2, Vy duyệt 11/10/2026). Chạm nhóm: đang chọn
   (cả nhóm hay vài mục con) thì bỏ hết, chưa chọn thì chọn cả nhóm và mở hàng mục con. */
const locCuaNhom=gid=>loc.nhom.filter(x=>groupOf(x).id===gid);
function locNhom(id){
  if(groupOf(id).id!==id){locBat(loc.nhom,id);return;}       /* nhãn mục con có ✕ đi đường này */
  const co=locCuaNhom(id);
  if(co.length)loc.nhom=loc.nhom.filter(x=>groupOf(x).id!==id); else loc.nhom.push(id);
  render();
}
function locCon(gid,code){
  if(code===gid){loc.nhom=loc.nhom.filter(x=>groupOf(x).id!==gid);loc.nhom.push(gid);render();return;}
  loc.nhom=loc.nhom.filter(x=>x!==gid); locBat(loc.nhom,code);
}
function locNguon(id){locBat(loc.nguon,id);}
function locNgay(tu,den){loc.tu=tu;loc.den=den;render();}
function locGo(el,k){
  const v=dtRead(el.value,'qua');
  if(v===null){flash('Ngày chưa đúng — gõ dạng dd/mm/yy.','err');return;}
  loc[k]=v; render();
}
function locXoa(){loc={nhom:[],nguon:[],tu:'',den:''};render();}
function khoiLoc(){
  const all=monthRaw(cursor), dem={}, demN={};
  const demC={};
  all.forEach(t=>{ if(t.c&&t.t!=='mv'&&t.t!=='dc'){const g=groupOf(t.c).id;dem[g]=(dem[g]||0)+1;demC[t.c]=(demC[t.c]||0)+1;}
    demN[t.s||'bidv']=(demN[t.s||'bidv']||0)+1; if(t.t==='mv'&&t.s2&&t.s2!==t.s)demN[t.s2]=(demN[t.s2]||0)+1; });
  const nhom=Object.keys(dem).sort((a,b)=>dem[b]-dem[a]);
  const c=(on,fn,noi)=>`<button class="lo-c${on?' on':''}" onclick="${fn}">${noi}</button>`;
  const now=new Date(), hn=iso(now), dang=ym(cursor)===ym(now);
  const dau=iso(new Date(cursor.getFullYear(),cursor.getMonth(),1));
  const bay=iso(new Date(now.getFullYear(),now.getMonth(),now.getDate()-6));
  let x=`<div class="lo-hop"><div class="lo-ten">Nhóm · nhóm có ▸ thì chọn được mục con</div><div class="lo-day">`;
  x+=nhom.length?nhom.map(id=>{const g=groupOf(id), co=locCuaNhom(id).length>0, con=g.subs.length>0;
    let y=c(co,`locNhom('${id}')`,`<i style="background:${gcA(g.c)}"></i>${esc(g.sn||g.n)} <small>${dem[id]}</small>${con?(co?' ▾':' ▸'):''}`);
    if(co&&con){
      const ma=g.subs.map(s2=>s2[0]).filter(m=>demC[m]);
      y+=`<div class="lo2-con"><div class="lo2-t">${esc(g.n)} gồm</div><div class="lo-day">`
        +c(loc.nhom.includes(id),`locCon('${id}','${id}')`,`Cả nhóm <small>${dem[id]}</small>`)
        +ma.map(m=>c(loc.nhom.includes(m)&&m!==id||false,`locCon('${id}','${m}')`,`${m===id?'chưa phân chi tiết':esc(labelOf(m))} <small>${demC[m]}</small>`)).join('')
        +'</div></div>';
    }
    return y;}).join('')
    :'<span class="lo-rong">Tháng này chưa có giao dịch nào có nhóm.</span>';
  x+=`</div><div class="lo-ten">Nguồn tiền</div><div class="lo-day">`
    +SRC.map(s=>c(loc.nguon.includes(s.id),`locNguon('${s.id}')`,`${esc(s.n)} <small>${demN[s.id]||0}</small>`)).join('');
  x+=`</div><div class="lo-ten">Ngày</div>
    <div class="lo-ngay"><span>từ</span><input inputmode="numeric" placeholder="dd/mm/yy" value="${loc.tu?dtFmt(loc.tu):''}" onchange="locGo(this,'tu')" aria-label="Từ ngày">
      <span>đến</span><input inputmode="numeric" placeholder="dd/mm/yy" value="${loc.den?dtFmt(loc.den):''}" onchange="locGo(this,'den')" aria-label="Đến ngày"></div>
    <div class="lo-day" style="margin-top:8px">`
    +(dang?c(loc.tu===hn&&loc.den===hn,`locNgay('${hn}','${hn}')`,'Hôm nay')
      +c(loc.tu===(bay<dau?dau:bay)&&loc.den===hn,`locNgay('${bay<dau?dau:bay}','${hn}')`,'7 ngày qua'):'')
    +c(!loc.tu&&!loc.den,`locNgay('','')`,'Cả tháng')+`</div></div>`;
  return x;
}
function khoiLocDang(){
  if(!locSoBat())return '';
  const x=(noi,fn)=>`<button class="lo-x" onclick="${fn}">${noi} ✕</button>`;
  return `<div class="lo-dang">`
    +loc.nhom.map(id=>{const g=groupOf(id);return x(esc(g.sn||g.n)+(id!==g.id?' › '+esc(labelOf(id)):''),`locNhom('${id}')`);}).join('')
    +loc.nguon.map(id=>x(esc(srcOf(id).n),`locNguon('${id}')`)).join('')
    +(loc.tu||loc.den?x((loc.tu?ddmm(loc.tu):'đầu tháng')+' → '+(loc.den?ddmm(loc.den):'cuối tháng'),`locNgay('','')`):'')
    +`<button class="lo-xoa" onclick="locXoa()">Xóa hết bộ lọc</button></div>`;
}
function toggleRow(id){rowOpen=rowOpen===id?'':id;render();}
/* chọn nhiều dòng để xóa */
const selCount=()=>Object.keys(selIds).length;
function selStart(){selMode=true;rowOpen='';render();}
function selStop(){selMode=false;selIds={};render();}
function toggleSel(id){id=String(id);if(selIds[id])delete selIds[id];else selIds[id]=1;render();}
function selAll(){listFiltered().forEach(t=>selIds[String(t.id)]=1);render();}
function selNone(){selIds={};render();}
function delSel(){
  const ids=Object.keys(selIds);
  if(!ids.length){flash('Chưa chọn dòng nào.','err');return;}
  if(!confirm('Xóa '+ids.length+' giao dịch đã chọn? Không khôi phục được.'))return;
  const s=new Set(ids);
  /* chọn một dòng của cặp không nhận lại khoản ứng thì xóa cả cặp */
  DB.txns.filter(x=>s.has(String(x.id))).forEach(x=>kemXoa(x).forEach(y=>s.add(String(y.id))));
  hoiChot({bo:DB.txns.filter(x=>s.has(String(x.id))),them:[]},()=>{
    DB.txns=DB.txns.filter(x=>!s.has(String(x.id)));
    selIds={}; selMode=false; save(); flash('Đã xóa '+ids.length+' giao dịch.','ok');
  });
}
function listFiltered(){
  let list=monthRaw(cursor).slice().sort((a,b)=>(b.d+' '+(b.tm||'')).localeCompare(a.d+' '+(a.tm||'')));
  /* cặp "không nhận lại khoản ứng": chỉ hiện dòng chi, dòng "nhận lại" đi kèm ẩn đi (cộng lại bằng 0) */
  list=list.filter(t=>!(t.xoa&&t.t==='thu'));
  if(filterCode){
    const g=groupOf(filterCode), isSub=filterCode!==g.id;
    list=list.filter(t=>isSub?t.c===filterCode:groupOf(t.c).id===filterCode);
  }
  if(listF==='tt')list=list.filter(t=>t.tt);
  else if(listF!=='all')list=list.filter(t=>listF==='mv'?(t.t==='mv'||t.t==='dc'):t.t===listF);
  if(loc.nhom.length)list=list.filter(t=>t.c&&t.t!=='mv'&&t.t!=='dc'&&(loc.nhom.includes(groupOf(t.c).id)||loc.nhom.includes(t.c)));
  if(loc.nguon.length)list=list.filter(t=>loc.nguon.includes(t.s||'bidv')||(t.t==='mv'&&loc.nguon.includes(t.s2)));
  if(loc.tu)list=list.filter(t=>t.d>=loc.tu);
  if(loc.den)list=list.filter(t=>t.d<=loc.den);
  const q=noAccent(listQ.trim());
  if(q)list=list.filter(t=>noAccent(t.n).indexOf(q)>=0||noAccent(labelOf(t.c)).indexOf(q)>=0);
  return list;
}
function vList(){
  const list=listFiltered();
  let chip='';
  if(filterCode){
    const g=groupOf(filterCode), isSub=filterCode!==g.id;
    chip=`<button class="chip" onclick="clearFilter()">
      <span class="spine" style="background:${gcA(g.c)};height:14px"></span>
      ${esc(g.n)}${isSub?' › '+esc(labelOf(filterCode)):''} · ${money(sumChi(list))} <b>✕</b></button>`;
  }

  let h=chip+`<div style="display:flex;flex-wrap:wrap;gap:6px;margin:14px 0 9px">`
    +[['all','Tất cả'],['chi','Chi'],['thu','Thu'],['mv','Chuyển'],['tt','★ Thành tựu']].map(([k,n])=>
      `<button class="chip" style="margin-top:0;padding:6px 12px;font-size:12px;${listF===k?'background:var(--jade);color:var(--onacc);border-color:var(--jade)':''}" onclick="setListF('${k}')">${n}</button>`).join('')
    +`<button class="lo-bt${locSoBat()||open.loc?' on':''}" onclick="toggle('loc')" aria-expanded="${open.loc?'true':'false'}">Lọc${locSoBat()?' · '+locSoBat():''} ${open.loc?'▴':'▾'}</button>`
    +`<button class="chip" style="margin-top:0;padding:6px 12px;font-size:12px;${selMode?'background:var(--jade);color:var(--onacc);border-color:var(--jade)':''}" onclick="${selMode?'selStop()':'selStart()'}">${selMode?'Xong':'Chọn nhiều'}</button>`
    +`</div>${open.loc?khoiLoc():''}${khoiLocDang()}<input class="rename" style="margin:0 0 12px" value="${esc(listQ)}" placeholder="Tìm theo nội dung" oninput="setListQ(this.value)">`;
  if(selMode){
    const n=selCount();
    h+=`<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:10px;padding:10px 12px;
        background:var(--row);border:1px solid var(--line);border-radius:10px;font-size:13px">
      <span>Đã chọn <b>${n}</b></span>
      <button class="chk-btn" onclick="selAll()">Chọn tất cả</button>
      <button class="chk-btn" onclick="selNone()">Bỏ chọn</button>
      <button class="chk-btn" style="color:var(--brick);margin-left:auto;${n?'':'opacity:.4'}" onclick="delSel()">Xóa ${n?n+' dòng':''}</button>
    </div>`;
  }

  if(listF==='tt'){const mx=khoiMtThang(cursor); if(mx){h+=mx; if(!list.length)return h;}}
  if(!list.length)return h+`<div class="empty"><b>Không có giao dịch</b>Thử bỏ bớt bộ lọc.</div>`;
  h+=`<div class="stack-note" style="margin-bottom:8px"><span>${list.length} giao dịch · chi ${money(sumChi(list))}</span></div><div class="panel">`;
  let last=''; const DOW=['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'];
  list.forEach(t=>{
    if(t.d!==last){last=t.d;const dd=new Date(t.d+'T00:00');
      h+=`<div class="daygroup">${DOW[dd.getDay()]}, ${dd.getDate()}/${dd.getMonth()+1} — ${money(sumChi(list.filter(x=>x.d===t.d)))}</div>`;}
    const g=groupOf(t.c), col=t.t==='thu'?'var(--pos)':(t.t==='mv'||t.t==='dc')?'var(--ink-3)':g.c;
    const meta=[t.tm, t.t==='mv'?srcOf(t.s).n+' → '+srcOf(t.s2).n:t.t==='dc'?'điều chỉnh':srcOf(t.s).n, t.w?'ví '+esc(t.w):''].filter(Boolean).join(' · ');
    const sign=t.t==='thu'?'+':t.t==='mv'?'':t.t==='dc'?(t.dir==='-'?'−':'+'):'−';
    const picked=!!selIds[String(t.id)], du=duDaLuu(t);
    h+=`<div class="tx" style="cursor:pointer${picked?';background:var(--row)':''}" onclick="${selMode?`toggleSel('${t.id}')`:`toggleRow('${t.id}')`}">
      ${selMode
        ? `<button class="chk ${picked?'on':''}" style="flex:none;margin-right:10px" aria-label="Chọn" onclick="event.stopPropagation();toggleSel('${t.id}')">${picked?'✓':''}</button>`
        : `<span class="spine" style="background:${gcA(col)}"></span>`}
      <div class="tx-body"><div class="tx-n">${esc(t.n)}</div>
        <div class="tx-m">${meta}${(t.t==='chi'||t.t==='thu')?' · <span style="color:var(--ink-2)">'+esc(t.qn?quyNhan(t):laMhChi(t)?'Mua hộ · '+tenMh(t):labelOf(t.c))+(t.c==='gd_sn'&&t.ai?' '+esc(t.ai):'')+'</span>':''}${nhanTT(t)}${tagDc(t)}${zpcNhan(t)}${tagMhD(t)}${tagSpl(t)}${laUng(t)?tagUng(t):''}</div>
        ${laNhanUng(t)?tagUng(t):''}
        ${t.xoa&&t.xoaTu?`<div class="ho-ghi" style="color:var(--ink-3)">không nhận lại khoản ứng ${txById()[t.xoaTu]?ddmm(txById()[t.xoaTu].d):''} · số dư không đổi</div>`:''}
        ${hoanGoc(t)?`<div class="ho-ghi">hoàn cho "${esc(hoanGoc(t).n)}" · ${ddmm(hoanGoc(t).d)}</div>`:''}
        ${daHoan()[String(t.id)]?`<div class="ho-ghi" style="color:var(--ink-3)">đã hoàn ${money(daHoan()[String(t.id)])}</div>`:''}
        ${du&&!selMode?`<button class="du-mo" onclick="event.stopPropagation();duMoL('${t.id}')">thu dư ${money(du)} so với số còn nợ · tách ${duMo&&duMo.id===String(t.id)?'▾':'›'}</button>`:''}</div>
      ${daHoan()[String(t.id)]
        /* thực chi nằm ngay dưới số tiền đã chi (Vy 27/11/2026) */
        ?`<div class="tx-ac"><span class="tx-a">${sign}${money(t.a)}</span><span class="tx-tc">thực chi ${money(t.a-daHoan()[String(t.id)])}</span></div></div>`
        :`<div class="tx-a ${t.t==='thu'?'in':(t.t==='mv'||t.t==='dc')?'mv':''}">${sign}${money(t.a)}</div></div>`}`;
    if(du&&!selMode&&duMo&&duMo.id===String(t.id)){
      const d0=(DB.debts||[]).find(x=>x.id===debtLinks()[String(t.id)]);
      h+=`<div class="du-ngoai">${khoiDu(ngOf(d0),t.a-du,du,duMo.c,'duChonL(','duTachL()')}</div>`;}
    if(!selMode&&rowOpen===String(t.id)){
      h+=`<div style="padding:0 14px 13px 28px;background:var(--row);border-bottom:1px solid var(--line-2)">
        ${(t.t==='chi'||t.t==='thu')?`<div class="cat-meta" style="margin:0 0 7px"><span>Nhóm</span></div>${catBtn(t.c,t.t,'txn',t.id)}`:''}
        ${t.c==='gd_sn'?`<input class="rename" value="${esc(t.ai||'')}" placeholder="Sinh nhật của ai?" onclick="event.stopPropagation()" onchange="setAi('${t.id}',this.value)" aria-label="Sinh nhật của ai">`:''}
        ${khoiHoan(t)}
        ${khoiUngL(t)}
        ${khoiMvNg(t)}
        ${khoiMvVe(t)}
        ${khoiSplL(t)}
        <div style="display:flex;gap:8px;margin-top:9px" onclick="event.stopPropagation()">
          <div style="flex:1">
            ${dtInput('td-'+t.id,t.d,'qua',`onchange="setDate('${t.id}',this.value)"`)}</div>
          <div style="width:112px">
            <input type="time" value="${t.tm||''}" onchange="setTime('${t.id}',this.value)"
              class="dt" style="width:100%"></div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:11px">
          <button class="chk-btn" onclick="event.stopPropagation();editName('${t.id}')">Sửa nội dung</button>
          ${coTach(t)?`<button class="chk-btn" onclick="event.stopPropagation();splitStart('txn','${t.id}')">Tách nhiều mục</button>`:''}
          <button class="chk-btn" onclick="event.stopPropagation();togTT('${t.id}')">${t.tt?'Bỏ ★ Thành tựu':'★ Thành tựu'}</button>
          ${t.tt&&t.t==='chi'&&!HM_KHONG_TT[groupOf(t.c).id]?`<button class="chk-btn" onclick="event.stopPropagation();togNHM('${t.id}')">${t.nhm?'Tính lại vào hạn mức':'Không tính vào hạn mức nhóm'}</button>`:''}
          ${coRut(t)?`<button class="chk-btn" onclick="event.stopPropagation();doiRut('${t.id}',0)">Đây là rút tiền mặt</button>
          <button class="chk-btn" onclick="event.stopPropagation();laUngL('${t.id}')">Ứng trước · chờ nhận lại</button>`:''}
          ${coSpl(t)?`<button class="chk-btn spl-nut" onclick="event.stopPropagation();splMoL('${t.id}')">Đây là SPayLater</button>`:''}
          <button class="chk-btn" style="color:var(--brick);margin-left:auto" onclick="event.stopPropagation();del('${t.id}')">Xóa</button></div></div>`;
    }
  });
  return h+`</div>`;
}

/* ---- Thành tựu (Vy duyệt phác thảo đợt 8): đánh dấu giao dịch đáng nhớ để tổng kết năm ---- */
/* ★ chỉ để ghi nhận (v=52): vẫn tính hạn mức như thường. Muốn đưa ra ngoài hạn mức thì bấm thêm togNHM. */
function togTT(id){const t=DB.txns.find(x=>String(x.id)===id); if(!t)return;
  const g=groupOf(t.c), coNHM=!!t.nhm;
  if(t.tt){delete t.tt; delete t.nhm;} else t.tt=1; save(); render();
  flash(t.tt?'Đã ghi ★ Thành tựu — vẫn tính vào hạn mức như thường.'
    :'Đã bỏ ★'+(coNHM&&t.t==='chi'&&!HM_KHONG_TT[g.id]?': khoản này tính lại vào hạn mức '+(g.sn||g.n)+' tháng '+(+t.d.slice(5,7)):'')+'.','ok');}
/* khoản ★ lớn, bất thường: không tính vào hạn mức nhóm — báo rõ, không âm thầm */
function togNHM(id){const t=DB.txns.find(x=>String(x.id)===id); if(!t||!t.tt)return;
  if(t.nhm)delete t.nhm; else t.nhm=1; save(); render();
  const g=groupOf(t.c), th=+t.d.slice(5,7);
  flash(t.nhm?'Khoản này không còn tính vào hạn mức '+(g.sn||g.n)+' tháng '+th+'.':'Khoản này tính lại vào hạn mức '+(g.sn||g.n)+' tháng '+th+'.','ok');}
/* góp cho mục tiêu: khoản chi thường (không phải Tiết kiệm, Cho mượn, Trả nợ) */
/* nhãn ★ / góp / rút của một giao dịch: dùng ở tab Giao dịch và bảng tra cứu theo hạng mục (Vy 13/12/2026) */
const nhanTT=t=>(t.tt?'<span class="tt-sao">★ Thành tựu'+(t.nhm?' · ngoài hạn mức':'')+'</span>':'')
  +(t.mt?'<span class="tt-sao mtg-tag">'+(t.t==='mv'&&deDong(t)<0?'Rút: ':'Góp: ')+esc(tenMT(t.mt))+'</span>':'');
const coMT=t=>(t.t==='chi'&&!HM_KHONG_TT[groupOf(t.c).id]&&(t.mt||goalList().length>0))||(t.t==='mv'&&!!deDong(t));
const tenMT=id=>{const g=goalList().find(x=>x.id===id); return g?g.name:'mục tiêu đã xóa';};
function datMT(id,v){const t=DB.txns.find(x=>String(x.id)===id); if(!t)return;
  if(!v)return;
  if(t.t==='mv'){ const rut=deDong(t)<0, cu=mvGoal(t);
    if(v==='-')delete t.mt; else t.mt=v; save(); render();
    const mg=mvGoal(t);
    flash(mg?'Đã tính là '+(rut?'rút ra từ':'góp cho')+' "'+tenMT(mg)+'".':'Khoản này tính là '+(rut?'rút ra từ':'chuyển vào')+' Tiết kiệm & Đầu tư'+(cu?' (bỏ "'+tenMT(cu)+'")':'')+'.','ok'); return; }
  const g=groupOf(t.c), th=+t.d.slice(5,7);
  if(v==='-'){delete t.mt; save(); render(); flash('Đã bỏ: khoản này tính lại vào hạn mức '+(g.sn||g.n)+' tháng '+th+'.','ok'); return;}
  t.mt=v; save(); render();
  flash('Đã tính là góp cho "'+tenMT(v)+'" — không tính vào hạn mức '+(g.sn||g.n)+' tháng '+th+'.','ok');}
/* ---- Gắn khoản hoàn tiền vào khoản chi gốc (phác thảo đợt 8) ----
   Chỉ cho dòng Thu khác. Gợi ý: khoản chi trong 60 ngày trước, số tiền không nhỏ hơn khoản hoàn,
   bỏ cho mượn / trả nợ / tiết kiệm. Gõ chữ vào ô tìm thì tìm theo nội dung trong cả sổ. */
let hoanQ='';
/* chỉ khoản đúng nhóm Hoàn tiền, hoặc đã gắn khoản hoàn từ trước — Thu khác nói chung thì không hỏi (Vy 20/12/2026) */
const coHoan=t=>t.t==='thu'&&groupOf(t.c).id==='tkhac'&&(t.c==='tkhac_hoan'||!!t.hoan);
/* ---- Gắn khoản Hoàn tiền NGAY LÚC NHẬP — bắt buộc (Vy duyệt 27/11/2026) ----
   Dòng Thu khác › Hoàn tiền phải chọn khoản chi gốc trước khi lưu: khoản chi CÙNG LẦN NHẬP (hoàn trong
   ngày, khoản gốc chưa vào sổ) đứng trước, rồi khoản đã có trong sổ 60 ngày gần đây, hoặc "Không thuộc
   khoản nào trong sổ". t.hoanP = 'p'+chỉ số dòng cùng lần nhập · id khoản trong sổ · 'khong'. */
const laHoan=t=>t.t==='thu'&&t.c==='tkhac_hoan';
const HOAN_NGOAI={muon:1,trano:1,tk:1};
const hoanDuoc=x=>!!x&&x.t==='chi'&&!!x.c&&!HOAN_NGOAI[groupOf(x.c).id];
function hoanHopLe(t){
  const v=t.hoanP; if(!v)return false; if(v==='khong')return true;
  if(v[0]==='p'){const x=pending&&pending[+v.slice(1)]; return !!x&&x.keep&&hoanDuoc(x);}
  return hoanDuoc(txById()[v]);
}
const needHoan=t=>t.keep&&laHoan(t)&&!hoanHopLe(t);
function hoanChonP(i,v){const t=pending[i]; t.hoanP=t.hoanP===v?undefined:v; render();}
function hoanTimP(i,q){pending[i].hoanQ=q; render();}
function hoanNut(ten,meta,a,chon,goi){
  return '<button class="ho-c'+(chon?' ho-on':'')+'" onclick="'+goi+'"><span>'+esc(ten)+'<small>'+meta+'</small></span><b>'+money(a)+'</b></button>';
}
function khoiHoanP(t,i){
  if(!laHoan(t)||!t.keep)return '';
  const cung=pending.map((x,j)=>({x,j})).filter(o=>o.j!==i&&o.x.keep&&hoanDuoc(o.x)&&o.x.a>=t.a)
    .sort((a,b)=>(b.x.d===t.d)-(a.x.d===t.d));
  const so=hoanUngVien(t,t.hoanQ||'');
  const goc=t.hoanP&&t.hoanP[0]==='p'?pending[+t.hoanP.slice(1)]:t.hoanP&&t.hoanP!=='khong'?txById()[t.hoanP]:null;
  return '<div class="ho-hop ho-bb"><b>Hoàn cho khoản chi nào?</b> <span class="ho-req">bắt buộc</span>'
    +(cung.length?'<div class="ho-nh">Cùng lần nhập này</div>'+cung.map(o=>hoanNut(o.x.n,ddmm(o.x.d)+(o.x.d===t.d?' · cùng ngày':'')+' · '+esc(labelOf(o.x.c)),
      o.x.a,t.hoanP==='p'+o.j,"hoanChonP("+i+",'p"+o.j+"')")).join(''):'')
    +(so.length?'<div class="ho-nh">'+(t.hoanQ?'Tìm thấy trong sổ':'Đã có trong sổ · 60 ngày gần đây')+'</div>'
      +so.map(x=>hoanNut(x.n,ddmm(x.d)+' · '+esc(labelOf(x.c)),x.a,t.hoanP===String(x.id),"hoanChonP("+i+",'"+x.id+"')")).join(''):'')
    +(!cung.length&&!so.length?'<div class="cat-meta" style="margin-top:6px"><span>Không thấy khoản nào hợp — tìm theo nội dung.</span></div>':'')
    +'<input class="rename" placeholder="Tìm khoản khác…" value="'+esc(t.hoanQ||'')+'" onchange="hoanTimP('+i+',this.value)" style="margin-top:8px">'
    +'<button class="ho-khong'+(t.hoanP==='khong'?' ho-on':'')+'" onclick="hoanChonP('+i+',\'khong\')">Không thuộc khoản nào trong sổ</button>'
    +(goc&&hoanHopLe(t)?'<div class="ho-kq">Lưu xong: "'+esc(goc.n)+'" chỉ còn tính <b>'+money(goc.a-t.a)+'</b>.</div>':'')
    +'</div>';
}
/* Ghi tay: cùng hộp, chọn từ khoản đã có trong sổ (mNhap.hoan = id · 'khong') */
function khoiHoanTay(){
  const d=/^\d{4}-\d\d-\d\d$/.test(mNhap.d||'')?mNhap.d:iso(new Date()), a=parseAmt(mNhap.a||'')||0;
  const so=hoanUngVien({d,a},mNhap.hq||'');
  return '<div class="ho-hop ho-bb" style="margin:4px 0 10px"><b>Hoàn cho khoản chi nào?</b> <span class="ho-req">bắt buộc</span>'
    +(so.length?'<div class="ho-nh">'+(mNhap.hq?'Tìm thấy trong sổ':'Đã có trong sổ · 60 ngày gần đây')+'</div>'
      +so.map(x=>hoanNut(x.n,ddmm(x.d)+' · '+esc(labelOf(x.c)),x.a,mNhap.hoan===String(x.id),"mHoan('"+x.id+"')")).join('')
      :'<div class="cat-meta" style="margin-top:6px"><span>'+(a?'Không thấy khoản nào hợp — tìm theo nội dung.':'Gõ số tiền trước để app gợi ý.')+'</span></div>')
    +'<input class="rename" placeholder="Tìm khoản khác…" value="'+esc(mNhap.hq||'')+'" onchange="mNhap.hq=this.value;render()" style="margin-top:8px">'
    +'<button class="ho-khong'+(mNhap.hoan==='khong'?' ho-on':'')+'" onclick="mHoan(\'khong\')">Không thuộc khoản nào trong sổ</button></div>';
}
function mHoan(v){mNhap.hoan=mNhap.hoan===v?'':v;render();}
function hoanUngVien(t,qq){
  const tu=iso(new Date(new Date(t.d+'T00:00')-60*864e5)), q=noAccent((qq===undefined?hoanQ:qq).trim());
  return DB.txns.filter(x=>x.t==='chi'&&x.c&&!['muon','trano','tk'].includes(groupOf(x.c).id)
      &&(q?noAccent(x.n).indexOf(q)>=0:(x.d<=t.d&&x.d>=tu&&x.a>=t.a)))
    .sort((a,b)=>(b.d+' '+(b.tm||'')).localeCompare(a.d+' '+(a.tm||''))).slice(0,q?8:5);
}
function khoiHoan(t){
  if(!coHoan(t))return '';
  const g=hoanGoc(t);
  if(g)return `<div class="ho-hop" onclick="event.stopPropagation()"><b>Hoàn cho:</b> ${esc(g.n)} · ${ddmm(g.d)} · ${money(g.a)}
    <button class="chk-btn" style="margin-left:8px" onclick="boHoan('${t.id}')">Bỏ gắn</button></div>`;
  const ds=hoanUngVien(t);
  return `<div class="ho-hop" onclick="event.stopPropagation()"><b>Hoàn cho khoản chi nào?</b>
    ${ds.map(x=>`<button class="ho-c" onclick="ganHoan('${t.id}','${x.id}')"><span>${esc(x.n)}<small>${ddmm(x.d)} · ${esc(labelOf(x.c))}</small></span><b>${money(x.a)}</b></button>`).join('')
      ||'<div class="cat-meta" style="margin-top:6px"><span>Không thấy khoản nào hợp — tìm theo nội dung.</span></div>'}
    <input class="rename" placeholder="Tìm khoản khác…" value="${esc(hoanQ)}" onchange="hoanQ=this.value;render()" style="margin-top:8px"></div>`;
}
function ganHoan(rid,cid){const t=DB.txns.find(x=>String(x.id)===rid); if(!t)return;
  t.hoan=cid; hoanQ=''; save(); flash('Đã gắn khoản hoàn vào khoản chi gốc.','ok');}
function boHoan(rid){const t=DB.txns.find(x=>String(x.id)===rid); if(!t)return;
  delete t.hoan; save(); render();}

/* ==================== mục tiêu tài chính ==================== */
function goalList(){
  return [{id:'__ef',name:'Quỹ dự phòng',target:efTarget(),auto:1}].concat(DB.goals||[]);
}
/* số tháng từ tháng này tới hạn mong muốn, ít nhất là 1 */
function monthsTo(due){
  if(!due)return 0;
  const now=new Date();
  const k=(+due.slice(0,4)-now.getFullYear())*12+(+due.slice(5,7)-1-now.getMonth());
  return Math.max(1,k);
}
/* tiền đã có rót lần lượt theo thứ tự ưu tiên, đầy mục tiêu trước mới sang sau */
function goalFill(){
  let con=Math.max(0,emergencyFund().quy-earmarked(cursor));
  return goalList().map(g=>{
    const co=Math.min(con,g.target||0); con-=co;
    return {g,co,thieu:Math.max(0,(g.target||0)-co)};
  });
}
/* Góp mục tiêu mỗi tháng — MỘT con số duy nhất, hoặc Vy đặt tay hoặc app tự tính
   từ các mục tiêu có ghi hạn. Khoản này ưu tiên như chi phí cố định: trừ ngay từ
   đầu để biết còn được chi bao nhiêu, chứ không phải phần thừa cuối tháng. */
/* Còn thiếu của một mục tiêu TÍNH TỪ ĐẦU tháng đang chạy (Vy 20/12/2026): số tiền mục tiêu − đã góp ở các tháng trước. Tháng trước góp
   thiếu thì phần thiếu tự dồn sang tháng sau. Ví dụ (số giả): cần 6.000.000, hạn tháng 1; tháng 12 kế hoạch 2.000.000 mà mới góp 1.500.000
   → tháng 1 còn thiếu 4.500.000. Quỹ dự phòng giữ cách tính cũ. */
function mtConThieu(x){
  if(x.g.auto)return x.thieu;
  const nay=ym(new Date()), truoc=soMT(x.g).r.filter(m=>!m.sau&&m.k<nay).reduce((s,m)=>s+m.gop,0);
  return Math.min(x.thieu,Math.max(0,(x.g.target||0)-truoc));
}
const gopCua=g=>Math.max(0,(g.auto?DB.efGop:g.gop)||0);   /* mức góp riêng của một mục tiêu */
/* nay=1: tháng đang chạy, phần còn thiếu đã trừ khoản góp các tháng trước */
function goalMonthly(nay){
  const gp=DB.goalPlan||{};
  /* Vy đặt mức riêng cho từng mục tiêu thì tổng góp là tổng các mức đó */
  if(gp.mode==='each')return goalList().reduce((s,g)=>s+gopCua(g),0);
  if(gp.mode==='manual')return Math.max(0,gp.a||0);
  let t=0;
  goalFill().forEach(x=>{ if(x.thieu&&x.g.due)t+=(nay?mtConThieu(x):x.thieu)/monthsTo(x.g.due); });
  return Math.round(t/1000)*1000;
}
/* đặt mức góp riêng cho một mục tiêu, tự chuyển sang chế độ góp riêng */
function suaMucGop(id){
  const g=goalList().find(x=>x.id===id); if(!g)return;
  const cu=gopCua(g);
  const s=prompt('Mỗi tháng góp bao nhiêu cho "'+g.name+'"?', cu?money(cu):'');
  if(s===null)return;
  const n=parseAmt(s);
  if(String(s).trim()&&isNaN(n)){flash('Không đọc được số tiền.','err');return;}
  const v=String(s).trim()?Math.max(0,n):0;
  if(g.auto)DB.efGop=v; else{const t=(DB.goals||[]).find(x=>x.id===id); if(t)t.gop=v;}
  DB.goalPlan=Object.assign({},DB.goalPlan,{mode:'each'});
  save(); flash('Đã đặt mức góp '+money(v)+' mỗi tháng cho '+g.name+'.','ok');
}
function goalProgress(){
  const thang=goalMonthly();
  let don=0;
  return goalFill().map(x=>{
    don+=x.thieu;
    const soThang=thang?Math.ceil(don/thang):null;
    const eta=soThang!==null&&x.thieu>0?addMonths(iso(new Date()),soThang):'';
    const canMonth=x.g.due&&x.thieu?Math.ceil(x.thieu/monthsTo(x.g.due)/1000)*1000:0;
    return Object.assign({},x,{thang,soThang,eta,canMonth});
  });
}
function editEf(){QF={loai:'ef'}; qfVe();}
function efLuu(){
  const t=(qfV('ef-a')||'').trim(); if(!t){DB.efTarget=0; return qfXong('Quỹ dự phòng quay về tự tính.');}
  const a=parseAmt(t); if(!a||isNaN(a)){const e=document.getElementById('ef-loi'); if(e){e.textContent='Số tiền chưa hợp lệ.'; e.hidden=false;} return;}
  DB.efTarget=a; qfXong('Đã đặt mục tiêu quỹ dự phòng.');
}
function editGoalPlan(){
  const gp=DB.goalPlan||{};
  const v=prompt('Góp mục tiêu mỗi tháng — để trống thì app tự tính từ các mục tiêu có ghi hạn:',
    gp.mode==='manual'?money(gp.a||0):'');
  if(v===null)return;
  const t=(v||'').trim();
  if(!t){DB.goalPlan={mode:'auto',a:0};save();flash('Mức góp quay về tự tính.','ok');return;}
  const a=parseAmt(t);
  if(isNaN(a)){flash('Số tiền chưa hợp lệ.','err');return;}
  DB.goalPlan={mode:'manual',a:Math.max(0,a)};save();flash('Đã đặt mức góp mỗi tháng.','ok');
}
/* ---- Một nút "Thêm mục tiêu / khoản chi" (Vy 20/12/2026) ----
   App tự nhận diện theo tháng cần đủ tiền: ngay tháng đang chạy → khoản chi biết trước (dành riêng trong tháng); tháng sau trở đi hoặc không
   ghi tháng → mục tiêu (góp nhiều tháng). Ví dụ: 300.000 hạn tháng này → chi biết trước 300.000; 900.000 hạn hai tháng nữa → mục tiêu, 3 tháng × 300.000. */
const loaiThem=(han,k)=>han&&han===k?'dc':'mt';
function themTxt(a,han,k,ten){
  const th='tháng '+(+k.slice(5,7));
  if(han&&han<k)return 'Tháng này đã qua, chọn từ '+th+' trở đi.';
  if(loaiThem(han,k)==='dc')return '<b>Khoản chi biết trước</b>: giữ riêng '+(a?'<b>'+money(a)+'</b>':'đủ số tiền')+' trong '+th+'.';
  if(!han)return 'Cần đủ trong '+th+' là <b>khoản chi biết trước</b>, từ tháng sau trở đi là <b>mục tiêu</b>.';
  const n=nsThangToi(han,thangK(k)); return '<b>Mục tiêu</b>: góp trong '+n+' tháng'+(a?', mỗi tháng khoảng <b>'+money(nsDeu(a,n))+'</b>':'')+'.';
}
function themDoc(){const v=id=>String((document.getElementById(id)||{}).value||'').trim(); return {ten:v('gn'),a:parseAmt(v('ga'))||0,han:v('gd'),c:v('gc')};}
function themNhan(){
  const x=themDoc(), k=ym(new Date()), e=document.getElementById('g-kq'), b=document.getElementById('g-bt');
  if(e)e.innerHTML=themTxt(x.a,x.han,k); if(b)b.textContent=loaiThem(x.han,k)==='dc'?'Thêm khoản chi biết trước':'Thêm mục tiêu';
}
/* khoản chi biết trước thêm sau khi chốt: khung giữ nguyên, số dành riêng nằm ở Phát sinh (r.sau). Chưa chốt thì vào bản nháp đang lập. */
function themDc(ten,a,ma){
  const nay=new Date(), k=ym(nay), n=(DB.nsChot||{})[k], o={id:'dc'+Date.now()+Math.random().toString(36).slice(2,5),ten:ten.slice(0,40),ma,a};
  if(n&&!daChotK(k)&&n.gop){n.dc=(n.dc||[]).concat([Object.assign(o,{sau:1,luc:Date.now(),d:iso(nay)})]); return true;}
  const l=nsLapDuoc(); if(l&&l.k===k){nsNhap0(); NS.dc=(NS.dc||[]).concat([o]); nsG=null; nsLuu(); return true;}
  return false;
}
function addGoal(){
  const loi=t=>{const e=document.getElementById('g-loi'); if(e){e.textContent=t; e.hidden=false;} else flash(t,'err');};
  const x=themDoc(), k=ym(new Date()), n=x.ten, a=x.a;
  if(!n){loi('Chưa đặt tên.');return;}
  if(!a||isNaN(a)){loi('Số tiền chưa hợp lệ.');return;}
  if(x.han&&x.han<k){loi('Tháng cần đủ tiền đã qua.');return;}
  if(loaiThem(x.han,k)==='dc'){
    const ma=x.c||(laMtGopQuy({name:n})?'gd':''); if(!ma){loi('Khoản chi trong tháng cần chọn hạng mục, để app nhận ra giao dịch.');return;}
    if(!themDc(n,a,ma)){loi('Chốt sổ tháng trước rồi lập ngân sách tháng này, sau đó mới thêm được khoản chi biết trước.');return;}
    QF=null; qfVe(); save(); flash('Đã thêm khoản chi biết trước · giữ riêng '+money(a)+' trong tháng này.','ok'); return;
  }
  DB.goals=(DB.goals||[]).concat([{id:'g'+Date.now(),name:n.slice(0,40),target:a,due:x.han||'',c:x.c||''}]);
  QF=null; qfVe(); save(); flash('Đã thêm mục tiêu. Mức góp tháng này đặt ở "Sửa mục tiêu".','ok');
}
/* Mục tiêu tạo trong tháng này, hạn cũng tháng này, chưa góp lần nào và không có trong bản chốt → đúng ra là khoản chi biết trước: chuyển sang.
   Chưa có hạng mục thì để nguyên (trừ Góp quỹ phòng, ghi vào Gia đình & Mối quan hệ XH). */
function mtVeDc(){
  const k=ym(new Date()), n=(DB.nsChot||{})[k]; if(!n||!n.gop||!n.gop.mt||daChotK(k))return;
  (DB.goals||[]).slice().forEach(g=>{
    const luc=+String(g.id).replace(/\D/g,'').slice(0,13), ma=g.c||(laMtGopQuy(g)?'gd':''), p=n.gop, d0=new Date(luc);
    if(g.due!==k||!(luc>1e12)||ym(d0)!==k||!ma||!(g.target>0)||DB.txns.some(t=>gopCuaTx(t,g)))return;
    if((p.mt0||p.mt)[g.id]!==undefined)return;
    delete p.mt[g.id]; if(p.doi)delete p.doi[g.id]; p.tong=Object.values(p.mt).reduce((x,y)=>x+(y||0),0);
    n.dc=(n.dc||[]).concat([{id:'dc'+g.id,ten:g.name,ma,a:g.target,sau:1,luc,d:iso(d0)}]); DB.goals=DB.goals.filter(x=>x!==g);
  });
  memoClear();
}
/* sửa tên, tổng cần, hạn, hạng mục và mức góp tháng đang chạy (Vy duyệt 14/12/2026). Mức góp sửa thẳng vào kế hoạch
   của tháng đã lập ngân sách, nên "Tiền thật còn tiêu được" đổi theo; tháng đã chốt sổ hoặc chưa lập ngân sách thì không có ô này. */
const suaGopDuoc=()=>{const k=ym(new Date()), n=(DB.nsChot||{})[k]; return !daChotK(k)&&!!(n&&n.gop&&n.gop.mt);};
/* tab Mục tiêu: thêm / sửa / xóa mở hộp thoại chung #qfhop, không còn khối sửa xổ dưới (Vy duyệt phác thảo 54, 27/12/2026) */
const MT_HOP=['mts','mtx','mtt','dcs','ef'];
const mtCuoi=(luu,nut,loi)=>'<div class="err" id="'+loi+'" hidden></div><button class="btn" onclick="'+luu+'">'+nut+'</button><button class="qf-huy" onclick="qfDong()">Hủy</button>';
function mtNoi(q){
  if(q.loai==='mts'){ const g=goalList().find(x=>x.id===q.id); if(!g)return '';
    const x=soMT(g), nay=new Date(), kh=((gopKeHoach(nay)||{})[g.id])||0, con=Math.max(0,(g.target||0)-x.co), sau=x.r.filter(m=>m.sau), th=MONTH(nay.getMonth()).toLowerCase();
    return '<h3>Sửa mục tiêu</h3><p>'+esc(g.name)+' · đã có <b>'+money(x.co)+'</b> / '+money(g.target||0)+'</p>'
      +'<div class="fld"><span>Tên mục tiêu</span><input id="ms-n-h" value="'+esc(g.name)+'"></div>'
      +'<div class="two"><div class="fld"><span>Tổng cần</span><input id="ms-t-h" inputmode="numeric" value="'+money(g.target||0)+'" oninput="this.value=fmtTien(this.value)"></div>'
      +'<div class="fld"><span>Mong muốn đạt</span><input id="ms-h-h" type="month" value="'+esc(g.due||'')+'"></div></div>'
      +'<div class="fld"><span>Thuộc hạng mục</span><select id="ms-c-h">'+nsMucMT().map(([c,t])=>'<option value="'+c+'"'+(c===mtMuc(g)?' selected':'')+'>'+esc(t)+'</option>').join('')+'</select></div>'
      +(suaGopDuoc()?'<div class="fld"><span>Góp '+th+' (kế hoạch)</span><input id="ms-g-h" inputmode="numeric" value="'+money(kh)+'" oninput="this.value=fmtTien(this.value)"></div>':'')
      +'<div class="mtg-goi">Còn thiếu <b>'+money(con)+'</b>'+(sau.length?' · tới hạn còn '+sau.length+' tháng → mỗi tháng khoảng <b>'+money(sau[0].kh)+'</b>':'')+'.'
        +(suaGopDuoc()?'<br>Đổi mức góp '+th+' thì "Tiền thật còn tiêu được" '+th+' đổi theo.':'')+'</div>'
      +mtCuoi("suaMT('"+g.id+"','h')",'Lưu mục tiêu','ms-loi-h')
      +'<button class="qf-huy mth-xoa" onclick="xoaMT(\''+g.id+'\')">Xóa mục tiêu</button>'; }
  if(q.loai==='mtx'){ const g=(DB.goals||[]).find(x=>x.id===q.id); if(!g)return ''; const d=new Date(), kh=suaGopDuoc()?DB.nsChot[ym(d)].gop.mt[g.id]||0:0, con=Math.max(0,kh-Math.max(0,gopTx(g.id,d)));
    return '<h3>Xóa mục tiêu "'+esc(g.name)+'"?</h3><p>Giao dịch đã góp vẫn còn trong sổ.'+(con?' Ngân sách '+MONTH(d.getMonth()).toLowerCase()+' đã chốt sẽ đổi: Phát sinh sau khi chốt ghi <b>+'+money(con)+'</b> (phần chưa góp).':'')+'</p>'
      +'<button class="btn mth-do" onclick="mtXoaOK(\''+g.id+'\')">Xóa</button><button class="qf-huy" onclick="qfDong()">Hủy</button>'; }
  if(q.loai==='mtt'){ const nay=ym(new Date());
    return '<h3>Thêm mục tiêu / khoản chi</h3><p>Cần đủ trong tháng này là khoản chi biết trước, từ tháng sau trở đi là mục tiêu.</p>'
      +'<div class="fld"><span>Tên</span><input id="gn" placeholder="Mua máy ảnh, Đám cưới bạn"></div>'
      +'<div class="two"><div class="fld"><span>Số tiền</span><input id="ga" inputmode="text" placeholder="10tr" oninput="themNhan()"></div>'
      +'<div class="fld"><span>Cần đủ trong tháng</span><input id="gd" type="month" min="'+nay+'" onchange="themNhan()" oninput="themNhan()"></div></div>'
      +'<div class="fld"><span>Thuộc hạng mục</span><select id="gc">'+nsMucMT().map(([c,t])=>'<option value="'+c+'">'+esc(t)+'</option>').join('')+'</select></div>'
      +'<div class="mtg-goi" id="g-kq">'+themTxt(0,'',nay)+'</div>'
      +'<div class="err" id="g-loi" hidden></div><button class="btn" id="g-bt" onclick="addGoal()">Thêm mục tiêu</button><button class="qf-huy" onclick="qfDong()">Hủy</button>'; }
  if(q.loai==='dcs'){ const x=dcTim(q.k,q.id); if(!x)return ''; const r=x.r, chi=x.dung+x.lo;
    return '<h3>'+esc(r.ten)+'</h3><p>'+esc(labelOf(r.ma))+' · tháng '+kTxt(q.k)+' · đã chi <b>'+money(chi)+'</b></p>'
      +'<div class="fld"><span>Số tiền dành riêng</span><input id="dcs-g'+r.id+'" inputmode="numeric" value="'+money(r.a)+'" oninput="this.value=fmtTien(this.value)"></div>'
      +'<div class="mtg-goi">Nâng lên thì lấy thêm từ Tiết kiệm &amp; Đầu tư tháng này (còn <b>'+money(dcTkCon(q.k))+'</b>); hạ xuống thì phần dư ghi vào Phát sinh sau khi chốt.</div>'
      +mtCuoi("dcSuaLuu('"+q.k+"','"+r.id+"','g')",'Lưu số tiền','dcl-g'+r.id); }
  if(q.loai==='ef')
    return '<h3>Quỹ dự phòng</h3><p>Để trống thì app tự tính bằng 3 tháng chi phí sống: <b>'+money(efAuto())+'</b>.</p>'
      +'<div class="fld"><span>Số tiền mục tiêu</span><input id="ef-a" inputmode="numeric" value="'+(DB.efTarget?money(DB.efTarget):'')+'" placeholder="'+money(efAuto())+'" oninput="this.value=fmtTien(this.value)"></div>'
      +mtCuoi('efLuu()','Lưu','ef-loi');
  return '';
}
function suaMT(id,i){
  const g=(DB.goals||[]).find(x=>x.id===id); if(!g)return;
  const v=k=>String((document.getElementById('ms-'+k+'-'+i)||{}).value||'').trim(), n=v('n'), a=parseAmt(v('t'));
  if(!n)return quyLoi('ms-loi-'+i,'Chưa có tên mục tiêu.');
  if(!a||isNaN(a))return quyLoi('ms-loi-'+i,'Tổng cần chưa hợp lệ.');
  let gop=null; if(suaGopDuoc()){gop=v('g')?parseAmt(v('g')):0; if(isNaN(gop)||gop<0)return quyLoi('ms-loi-'+i,'Mức góp chưa hợp lệ.');}
  g.name=n.slice(0,40); g.target=a; g.due=/^\d{4}-\d{2}$/.test(v('h'))?v('h'):''; g.c=v('c');
  if(gop!==null&&gop!==(DB.nsChot[ym(new Date())].gop.mt[id]||0))nsDoiMuc(id,gop,g.name);
  QF=null; qfVe(); save(); flash('Đã lưu mục tiêu "'+g.name+'".','ok');
}
function delGoal(id){const g0=(DB.goals||[]).find(x=>x.id===id); if(g0)nsBoMuc(id,g0.name);DB.goals=(DB.goals||[]).filter(x=>x.id!==id);save();render();}
function moveGoal(id,dir){
  const gs=(DB.goals||[]).slice(), i2=gs.findIndex(x=>x.id===id);
  if(i2<0)return; const j2=i2+dir; if(j2<0||j2>=gs.length)return;
  const t=gs[i2];gs[i2]=gs[j2];gs[j2]=t;DB.goals=gs;save();render();
}

/* ==================== tab Mục tiêu (Vy duyệt phác thảo 29, 07/12/2026) ====================
   Ô số: tổng đã tích lũy = Σ đã góp các mục tiêu + Σ Tiết kiệm & Đầu tư đã để dành (kể cả phần bù).
   Tháng hiện tại chưa chốt sổ → nhãn "Tạm tính", tính đến hôm nay. */
const thangK=k=>new Date(+k.slice(0,4),+k.slice(5,7)-1,1);
const kSau=(k,n)=>ym(new Date(+k.slice(0,4),+k.slice(5,7)-1+n,1));
const daChotK=k=>!!(DB.chot||{})[k];
/* tháng đã chốt sổ: số Vy hẹn / chuyển vào tiết kiệm (tongKet().vaoTK) trả trước cho phần góp mục tiêu còn
   phải giữ (Quỹ dự phòng… chưa có giao dịch), chia theo tỷ lệ phần còn giữ; phần còn lại là Tiết kiệm & Đầu tư. */
function henChia(k){return daChotK(k)?chiaGop(thangK(k)):{mt:{},tk:0};}
/* cách chia dùng chung cho tab Mục tiêu và Tổng kết tháng; mục tiêu đã xóa và tiền quỹ phòng không nhận phần chia (như gopConGiu) */
function chiaGop(d){
  const mk='hc'+ym(d); if(mk in _memo)return _memo[mk];
  const r={mt:{},tk:0}, nhan={}; goalList().forEach(g=>{if(!laMtQuy(g))nhan[g.id]=1;});
  const vao=tongKet(d).vaoTK, kh=gopKeHoach(d)||{};
  const con={}; Object.keys(kh).filter(id=>nhan[id]).forEach(id=>{const c=Math.max(0,(kh[id]||0)-gopTx(id,d)); if(c)con[id]=c;});
  const tongCon=Object.values(con).reduce((x,y)=>x+y,0), choMT=Math.min(vao,tongCon);
  let du=choMT; const ids=Object.keys(con);
  ids.forEach((id,i)=>{const p=i===ids.length-1?du:Math.round(choMT*con[id]/tongCon); r.mt[id]=p; du-=p;});
  r.tk=vao-choMT;
  return _memo[mk]=r;
}
/* Tiết kiệm & Đầu tư từng tháng + tự bù trừ (Vy duyệt 07/12/2026): tháng chốt sổ chuyển nhiều hơn kế hoạch
   của chính tháng đó thì phần dư bù tháng thiếu CŨ NHẤT trước. Kế hoạch = hạn mức Tiết kiệm tháng đó. */
function soTK(){
  if('soTK' in _memo)return _memo.soTK;
  const dau=(ngayBatDau()||'').slice(0,7), nay=ym(new Date()), r=[];
  if(!dau)return _memo.soTK=r;
  for(let k=dau;k<=nay;k=kSau(k,1)){
    const d=thangK(k), kh=bud('tk',d), chot=daChotK(k), chuyen=chot?henChia(k).tk:null;
    if(!kh&&!chuyen)continue;
    r.push({k,kh,chot,chuyen,dat:0,nhan:[],cho:[]});
  }
  r.forEach(x=>{ if(!x.chot)return; x.dat=Math.min(x.chuyen,x.kh); let du=x.chuyen-x.dat;
    for(const y of r){ if(du<=0||y===x)break; if(!y.chot)continue; const th=y.kh-y.dat; if(th<=0)continue;
      const bu=Math.min(du,th); y.dat+=bu; du-=bu; y.nhan.push([x.k,bu]); x.cho.push([y.k,bu]); }
    x.du=du; });
  return _memo.soTK=r;
}
/* một mục tiêu theo tháng: kế hoạch lúc lập ngân sách (nsChot.gop.mt) và đã góp (giao dịch đánh dấu
   + phần chia từ số chuyển lúc chốt sổ). Có hạn thì thêm các tháng sắp tới: phần còn thiếu chia đều. */
function soMT(g){
  const ks={}, nay=ym(new Date());
  Object.keys(DB.nsChot||{}).forEach(k=>{const n=DB.nsChot[k]; if(n&&n.gop&&n.gop.mt&&n.gop.mt[g.id]!==undefined)ks[k]=1;});
  DB.txns.forEach(t=>{if(gopCuaTx(t,g))ks[t.d.slice(0,7)]=1;});
  const r=Object.keys(ks).sort().map(k=>{const d=thangK(k), kh=((gopKeHoach(d)||{})[g.id])||0;
    return {k,kh,gop:gopTx(g.id,d)+(henChia(k).mt[g.id]||0),chot:daChotK(k),nay:k===nay};});
  const co=r.reduce((x,y)=>x+y.gop,0), con=(g.target||0)-co, sau=[];
  if(g.due&&con>0){const tu=kSau(nay,1), n=Math.max(0,(+g.due.slice(0,4)-+tu.slice(0,4))*12+(+g.due.slice(5,7)-+tu.slice(5,7))+1);
    if(n){const ky=Math.ceil(con/n/1000)*1000; let cl=con;
      for(let i=0;i<n;i++){const a=i===n-1?cl:Math.min(ky,cl); cl-=a; if(a>0)sau.push({k:kSau(tu,i),kh:a,sau:1});}}}
  return {co,r:r.concat(sau)};
}
const kTxt=k=>k.slice(5,7)+'/'+k.slice(0,4);
function mtNhan(cls,t){return '<span class="tk-tag '+cls+'">'+t+'</span>';}
function mtDau(id,ten,mau,co,tong,phai){
  const mo=!!open[id], p=tong?Math.min(100,co/tong*100):0;
  return `<button class="cat mtg-cat" data-tg="${id}" aria-expanded="${mo}" onclick="toggle('${id}')">
    <span class="spine" style="background:${gcA(mau)}"></span><span class="cat-body">
    <span class="cat-top"><span class="cat-name">${esc(ten)}</span><span class="cat-amt">${money(co)}</span></span>
    <span class="track"><i style="width:${p}%;background:${gcA(mau)}"></i></span>
    <span class="cat-meta"><span>${Math.floor(p)}% · cần ${money(tong)}</span><span>${phai} <span class="xomui" data-mui="${id}" data-a="▾" data-b="▸">${mo?'▾':'▸'}</span></span></span>
    </span></button>`;
}
/* ---- Mục tiêu góp đủ → tự ghi ★ Thành tựu (Vy duyệt phác thảo 21, 20/12/2026) ----
   Dấu mốc, KHÔNG phải giao dịch: không đụng hạn mức, Thực chi hay số dư. Góp đủ = đã góp (soMT) ≥ số tiền mục tiêu; ngày đạt = ngày của
   khoản góp làm tổng chạm mốc (phần giữ lại lúc chốt sổ tính vào ngày cuối tháng đó). Rút ra hoặc xóa khoản góp làm thiếu lại thì dấu mốc tự mất.
   Ví dụ (số giả): cần 3.000.000, góp 2.000.000 ngày 05/12 + 1.000.000 ngày 20/12 → ★ ngày 20/12. */
function mtDat(g){
  if('mtd'+g.id in _memo)return _memo['mtd'+g.id];
  const can=g.target||0, o=soMT(g); let r=null;
  if(can>0&&o.co>=can){
    const ds=DB.txns.map(t=>({d:t.d,a:gopCuaTx(t,g)-(mvGoal(t)===g.id?traHenCT(thangK(t.d.slice(0,7))).tx[t.id]||0:0)})).filter(x=>x.a);
    o.r.filter(m=>!m.sau).forEach(m=>{const x=henChia(m.k).mt[g.id]; if(x)ds.push({d:m.k+'-'+String(daysIn(thangK(m.k))).padStart(2,'0'),a:x});});
    let tg=0, ngay=''; const theo={}; ds.forEach(x=>{theo[x.d]=(theo[x.d]||0)+x.a;});
    Object.keys(theo).sort().forEach(d=>{const tr=tg; tg+=theo[d]; if(tr<can&&tg>=can)ngay=d;});
    r={g,d:ngay||iso(new Date()),a:can};
  }
  return _memo['mtd'+g.id]=r;
}
const mtDatDs=()=>goalList().map(mtDat).filter(Boolean).sort((p,q)=>p.d<q.d?1:p.d>q.d?-1:0);
const mtDungHan=x=>!x.g.due?'':x.d.slice(0,7)<=x.g.due?'đúng hạn '+kTxt(x.g.due):'sau hạn '+kTxt(x.g.due);
const mtDaXem=g=>g.auto?!!DB.efXem:!!g.xem;
/* báo ở đầu Tổng quan cho tới khi Vy bấm "Đã xem" */
function khoiMtDat(){
  return mtDatDs().filter(x=>!mtDaXem(x.g)).map(x=>{const id='mtx'+x.g.id, muc=mtMuc(x.g);
    return '<div class="xow" data-xo="'+id+'" data-open="1"><div><div class="chot-xong mtx"><span class="mtg-sao">★</span><span><b>Hoàn thành mục tiêu "'+esc(x.g.name)+'"</b> · đủ '+money(x.a)
      +'<small>'+[muc?esc(labelOf(muc)):'',ddmm(x.d)+'/'+x.d.slice(0,4),mtDungHan(x),'đã ghi vào Thành tựu'].filter(Boolean).join(' · ')+'</small></span>'
      +'<button class="chk-btn" onclick="mtXemRoi(\''+x.g.id+'\')">Đã xem</button></div></div></div>';}).join('');
}
function mtXemRoi(id){
  toggle('mtx'+id,()=>{if(id==='__ef')DB.efXem=1; else{const g=(DB.goals||[]).find(x=>x.id===id); if(g)g.xem=1;} save(); render();});
}
/* các mục tiêu hoàn thành trong một tháng: chip ★ ở tab Giao dịch và Tổng kết tháng */
function khoiMtThang(d){
  const ds=mtDatDs().filter(x=>x.d.slice(0,7)===ym(d)); if(!ds.length)return '';
  return '<div class="mtx-t"><div class="daygroup">Mục tiêu hoàn thành</div>'+ds.map(x=>'<div class="mtg-dong"><span class="mtg-sao">★</span><span class="d">'+ddmm(x.d)+'</span><span class="n">'+esc(x.g.name)
    +(mtDungHan(x)?' <small>'+mtDungHan(x)+'</small>':'')+'</span><b>'+money(x.a)+'</b></div>').join('')+'</div>';
}
function vGoal(){
  const nay=ym(new Date()), tam=!daChotK(nay);
  const gs=goalList().map(g=>Object.assign({g},soMT(g))), tk=soTK();
  const tkKh=tk.filter(x=>x.chot).reduce((a,x)=>a+x.kh,0), tkDat=tk.filter(x=>x.chot).reduce((a,x)=>a+x.dat,0);
  const tong=gs.reduce((a,x)=>a+x.co,0)+tkDat;
  let h=`<div class="dc mtg-o"><span class="mtg-vong v1"></span><span class="mtg-vong v2"></span>
    <div class="dc-top"><span class="dc-lb">Đã tích lũy cho mục tiêu</span>${tam?'<span class="dc-chip mtg-tam">Tạm tính</span>':''}</div>
    <div class="dc-so mtg-so">${money(tong)}</div>
    <div class="mtg-day"><span>Tính đến</span><b>${tam?ddmm(iso(new Date()))+'/'+new Date().getFullYear():'hết tháng '+kTxt(nay)}</b></div></div>`;
  h+='<button class="ns-them gt-nut" onclick="QF={loai:\'mtt\'};qfVe()">+ Thêm mục tiêu / khoản chi</button>';
  h+=`<h2 class="hl"><i style="background:${gcA('#9A6B95')}"></i><b>Mục tiêu</b><span class="mtg-dem">${gs.length>1?(gs.length-1)+' mục tiêu':''}</span></h2>`;
  const khoiMT=(x,i)=>{ let h='';
    const g=x.g, id='mtg'+i, mau=g.auto?'#5476C4':'#7A9470';
    h+=mtDau(id,g.name,mau,x.co,g.target||0,mtDat(g)?'<span class="duong">★ hoàn thành</span>':g.due?'hạn '+g.due.slice(5)+'/'+g.due.slice(0,4):'không đặt hạn')
      +'<div class="xow" data-xo="'+id+'" data-open="'+(open[id]?1:0)+'"><div>';
    if(!x.r.length)h+='<div class="mtg-th"><span class="mtg-trong">Chưa có tháng nào góp cho mục tiêu này.</span></div>';
    x.r.forEach(m=>{
      const nhan=m.sau?mtNhan('chua','Sắp tới'):m.nay&&!m.chot?mtNhan('chua','Đang góp'):!m.chot?mtNhan('chua','Chưa chốt'):m.gop>=m.kh?mtNhan('','Đủ'):mtNhan('mtg-do','Thiếu '+money(m.kh-m.gop));
      const gd=m.sau?[]:monthTx(thangK(m.k)).filter(t=>gopCuaTx(t,g));
      h+=`<div class="mtg-th"><b>${kTxt(m.k)}</b><span class="r">${nhan}</span><span class="so">${m.sau?'—':soAm(m.gop)} <i>/ ${money(m.kh)}</i></span>
        ${gd.map(t=>'<span class="mtg-ph"><i>'+ddmm(t.d)+'</i><span>'+esc(t.n)+(gopCuaTx(t,g)<0?' · rút ra':traHenCT(thangK(m.k)).tx[t.id]?' · trả phần hẹn lúc chốt '+MONTH(thangK(kSau(m.k,-1)).getMonth()).toLowerCase():'')+'</span><span'+(gopCuaTx(t,g)<0?' class="am"':'')+'>'+(gopCuaTx(t,g)<0?'−':'')+money(t.a)+'</span></span>').join('')}
        ${!m.sau&&henChia(m.k).mt[g.id]?'<span class="mtg-ph"><i></i><span>Giữ lại lúc chốt sổ</span><span>'+money(henChia(m.k).mt[g.id])+'</span></span>':''}</div>`;});
    h+=`<div class="mtg-nut"><button class="chk-btn" onclick="QF={loai:'mts',id:'${g.id}'};qfVe()">Sửa mục tiêu</button>
        <button class="chk-btn" onclick="moveGoal('${g.id}',-1)" aria-label="Ưu tiên lên">▲ Lên</button>
        <button class="chk-btn" onclick="moveGoal('${g.id}',1)" aria-label="Ưu tiên xuống">▼ Xuống</button>
        <button class="chk-btn" style="color:var(--brick);margin-left:auto" onclick="xoaMT('${g.id}')">Xóa</button></div>`
      +'</div></div>';
    return h; };
  const thieu=tkKh-tkDat;
  let tkH=mtDau('mtgtk','Đã để dành theo kế hoạch','#47897A',tkDat,tkKh,thieu>0?'<span style="color:var(--brick)">còn thiếu '+money(thieu)+'</span>':tkKh?'đủ':'')
    +'<div class="xow" data-xo="mtgtk" data-open="'+(open.mtgtk?1:0)+'"><div>';
  if(!tk.length)tkH+='<div class="mtg-th"><span class="mtg-trong">Chưa có tháng nào đặt hạn mức Tiết kiệm.</span></div>';
  tk.forEach(x=>{const th=x.kh-x.dat;
    tkH+=`<div class="mtg-th"><b>${kTxt(x.k)}</b><span class="r">${!x.chot?mtNhan('chua','Chưa chốt'):th>0?mtNhan('mtg-do','Thiếu '+money(th)):mtNhan('','Đủ')}</span>
      <span class="so">${x.chot?money(x.dat):'—'} <i>/ ${money(x.kh)}</i></span>
      ${psCho(thangK(x.k))?'<span class="mtg-ph"><i></i><span>Phát sinh chưa phân bổ, chưa tính vào số này</span><span>'+money(psCho(thangK(x.k)))+'</span></span>'
        :psDs(thangK(x.k)).map(n=>'<span class="mtg-ph"><i></i><span>Phát sinh sau khi chốt: '+esc(n.ten)+(n.ghi?' ('+esc(n.ghi)+')':'')+'</span><span class="'+(n.a<0?'am':'duong')+'">'+soDau(n.a)+'</span></span>').join('')}
      ${x.nhan.map(n=>'<span class="mtg-ph"><i></i><span>Bù từ tháng '+kTxt(n[0])+'</span><span class="duong">+'+money(n[1])+'</span></span>').join('')}
      ${x.cho.map(n=>'<span class="mtg-ph"><i></i><span>Bù sang tháng '+kTxt(n[0])+'</span><span>−'+money(n[1])+'</span></span>').join('')}</div>`;});
  tkH+='</div></div>';
  /* ba mục tách riêng (Vy duyệt phác thảo 31–32, 14/12/2026): Mục tiêu Vy đặt → Tiết kiệm & Đầu tư → Quỹ dự phòng */
  const rieng=gs.map((x,i)=>x.g.auto?'':khoiMT(x,i)).join('');
  h+='<div class="panel">'+(rieng||'<div class="mtg-th"><span class="mtg-trong">Chưa có mục tiêu nào. Bấm "+ Thêm mục tiêu / khoản chi" để đặt.</span></div>')+'</div>';
  h+=khoiDcMT();
  h+=`<h2 class="hl"><i style="background:${gcA('#47897A')}"></i><b>Tiết kiệm &amp; Đầu tư</b><span class="mtg-dem">theo tháng · tự bù trừ</span></h2><div class="panel">`+tkH+'</div>';
  const ef=gs.find(x=>x.g.auto), dn=thangK(nay), efKH=((gopKeHoach(dn)||{}).__ef)||0, efTh=gopTx('__ef',dn)+(henChia(nay).mt.__ef||0), thn=MONTH(dn.getMonth()).toLowerCase(),
    efP=ef.g.target?Math.max(0,Math.min(100,ef.co/ef.g.target*100)):0;
  h+=`<h2 class="hl"><i style="background:${gcA('#5476C4')}"></i><b>Quỹ dự phòng</b><span class="mtg-dem">${DB.efTarget?'số Vy đặt':'3 tháng chi phí'}</span></h2>
    <div class="panel mtg-quy"><div class="cat-top"><span class="cat-name">Đã có</span><span class="cat-amt">${soAm(ef.co)} <i>/ ${money(ef.g.target||0)}</i></span></div>
      <div class="track"><i style="width:${efP}%;background:${gcA('#5476C4')}"></i></div>
      <div class="r"><span>Góp ${thn} (kế hoạch)</span><b>${money(efKH)}</b></div>
      <div class="r"><span>Đã góp ${thn}</span><b>${soAm(efTh)}</b></div>
      <small>Không đặt hạn — góp đều đến khi đủ. Tiền quỹ để ở MB: khi chuyển sang MB, tick "Góp cho mục tiêu" rồi chọn Quỹ dự phòng.</small>
      <button class="chk-btn" onclick="editEf()">Sửa số tiền mục tiêu</button></div>`;
  /* Thành tựu: chỉ để xem, một dòng mỗi khoản, chia theo tháng (mới nhất trên) */
  const ds=DB.txns.filter(t=>t.tt).concat(mtDatDs().map(x=>({d:x.d,n:'Hoàn thành mục tiêu: '+x.g.name,a:x.a}))).sort((p,q)=>q.d<p.d?-1:q.d>p.d?1:0);
  h+=`<h2 class="hl"><i style="background:${gcA('#B8862B')}"></i><b>Thành tựu</b></h2>`;
  if(!ds.length)h+='<div class="mtg-tt"><div class="mtg-trong" style="padding:12px 0">Chưa có khoản nào. Mở một giao dịch, bấm ★ Thành tựu để ghi nhận. Mục tiêu góp đủ thì tự ghi vào đây.</div></div>';
  else{
    const th={}; ds.forEach(t=>{const k=t.d.slice(0,7); (th[k]=th[k]||[]).push(t);});
    h+='<div class="mtg-tt"><span class="mtg-lap l1">✦</span><span class="mtg-lap l2">✦</span><span class="mtg-lap l3">✦</span><span class="mtg-lap l4">✧</span><i class="mtg-anh"></i>'
      +Object.keys(th).map(k=>'<div class="mtg-tth"><span>Tháng '+kTxt(k)+'</span></div>'
        +th[k].map(t=>'<div class="mtg-dong"><span class="mtg-sao">★</span><span class="d">'+ddmm(t.d)+'</span><span class="n">'+esc(t.n)+'</span><b>'+money(t.a)+'</b></div>').join('')).join('')+'</div>';
  }
  h+=`<button class="fold" onclick="go('trend')"><span>Xu hướng 6 tháng</span><span style="color:var(--ink-3)">›</span></button>`;
  return h;
}
function vTrend(){
  const months=[];
  for(let k=5;k>=0;k--){const d=new Date(cursor.getFullYear(),cursor.getMonth()-k,1);
    const chi=coCau(d).tong;
    const thu=sum(monthTx(d).filter(t=>t.t==='thu'&&['luong','thuong','tkhac'].includes(groupOf(t.c).id)));
    const tk=sum(monthTx(d).filter(t=>t.t==='chi'&&groupOf(t.c).id==='tk'));
    months.push({d,chi,thu,tk,ty:thu?tk/thu:0});
  }
  const co=months.some(m=>m.chi||m.thu);
  if(!co)return `<div class="empty"><b>Chưa đủ dữ liệu</b>Sau vài tháng ghi chép, xu hướng sẽ hiện ở đây.</div>`;

  /* trung bình chia cho số tháng CÓ chi tiêu, không chia cứng cho 6 (Vy 11/10/2026): sổ mới có
     2 tháng mà chia 6 thì con số thấp hơn thực tế ba lần */
  const tong=months.reduce((s2,m)=>s2+m.chi,0), soTh=months.filter(m=>m.chi>0).length||1, tb=tong/soTh, mx=Math.max(...months.map(m=>m.chi),1);
  let h=`<div style="margin-bottom:14px">
    <div class="src-m">Chi tiêu sáu tháng gần nhất</div>
    <div style="font-size:27px;font-weight:600;letter-spacing:-.02em;margin:2px 0">${money(tong)}</div>
    <div class="src-m">trung bình ${money(tb)} mỗi tháng${soTh<6?' · tính trên '+soTh+' tháng có ghi chép':''}</div></div>
    <div style="position:relative;display:flex;align-items:flex-end;gap:9px;height:96px">
      <div style="position:absolute;left:0;right:0;bottom:${(tb/mx*100).toFixed(1)}%;border-top:1px dashed var(--line)"></div>`;
  months.forEach((m,k)=>{h+=`<div class="bcol"><em>${m.chi?short(m.chi):''}</em>
    <i class="${k===5?'cur':''}" style="height:${m.chi/mx*100}%"></i></div>`;});
  h+=`</div><div style="display:flex;gap:9px;margin-top:5px">`
    +months.map((m,k)=>`<span style="flex:1;text-align:center;font-size:10.5px;color:${k===5?'var(--ink)':'var(--ink-3)'}">${m.d.getMonth()+1}</span>`).join('')
    +`</div><div class="stack-note" style="margin-top:7px"><span>Đường đứt là mức trung bình ${soTh<6?soTh+' tháng có ghi chép':'sáu tháng'}</span></div>`;

  /* tỷ lệ tiết kiệm */
  const dat=months.filter(m=>m.thu&&m.ty>=0.25).length, coThu=months.filter(m=>m.thu).length;
  if(coThu){
    const mxt=Math.max(0.35,...months.map(m=>m.ty));
    h+=`<h2>Tỷ lệ tiết kiệm theo tháng</h2>
      <div style="position:relative;display:flex;align-items:flex-end;gap:9px;height:64px">
        <div style="position:absolute;left:0;right:0;bottom:${(0.25/mxt*100).toFixed(1)}%;border-top:1px dashed var(--jade)"></div>`;
    months.forEach(m=>{h+=`<div class="bcol"><em>${m.thu?Math.round(m.ty*100)+'%':''}</em>
      <i style="height:${m.thu?(m.ty/mxt*100):0}%;background:${m.ty>=0.25?'var(--jade)':'var(--tinttx2)'};opacity:1"></i></div>`;});
    h+=`</div><div class="stack-note" style="margin-top:7px"><span>Đường đứt là mục tiêu 25% · đạt ${dat} trong ${coThu} tháng</span></div>`;
  }

  /* so nhóm với tháng trước */
  const a=coCau(months[5].d).nhom, bMap=Object.fromEntries(coCau(months[4].d).nhom);
  if(a.length){
    let mxCh=null;
    a.forEach(([id,v])=>{const pv=bMap[id]||0;if(pv){const d2=(v-pv)/pv*100;if(!mxCh||Math.abs(d2)>Math.abs(mxCh.d))mxCh={n:groupOf(id).sn||groupOf(id).n,d:d2};}});
    h+=`<button class="fold" onclick="toggle('sos')">
      <span><span class="xomui" data-mui="sos" data-a="▾" data-b="▸">${open.sos?'▾':'▸'}</span> So nhóm với tháng trước</span>
      <span style="font-size:12px;color:${mxCh&&mxCh.d>0?'var(--amber)':'var(--ink-3)'}">${mxCh?esc(mxCh.n)+' '+(mxCh.d>0?'+':'')+Math.round(mxCh.d)+'%':a.length+' nhóm'}</span></button>`;
    if(1){ h+='<div class="xow" data-xo="'+("sos")+'" data-open="'+((open.sos)?1:0)+'">';
      h+=`<div class="panel" style="border-radius:0 0 var(--r) var(--r);border-top:0">`;
      a.forEach(([id,v])=>{const g=groupOf(id), pv=bMap[id]||0, dd2=pv?(v-pv)/pv*100:null;
        h+=`<div class="cat"><span class="spine" style="background:${gcA(g.c)}"></span><span class="cat-body">
          <span class="cat-top"><span class="cat-name">${esc(g.n)}</span><span class="cat-amt">${money(v)}</span></span>
          <span class="cat-meta"><span>tháng trước ${pv?money(pv):'—'}</span>
          <span style="color:${dd2===null?'var(--ink-3)':Math.abs(dd2)<10?'var(--ink-3)':dd2>0?'var(--amber)':'var(--pos)'};font-weight:500">${dd2===null?'mới':(dd2>0?'+':'')+Math.round(dd2)+'%'}</span>
          </span></span></div>`;});
      h+=`</div>`;
      h+='</div>';
    }
  }
  if(msg)h+=`<div class="${msgType==='ok'?'ok':'err'}">${esc(msg)}</div>`;
  return h;
}

function vInfo(){
  const R=[
   ['Số dư mỗi nguồn','số dư ban đầu + tiền vào − tiền ra ± chuyển giữa các nguồn ± dòng điều chỉnh khi đối chiếu.'],
   ['Đối chiếu BIDV','so số app tính tại đúng thời điểm ngân hàng báo số dư với số dư đó, không so với hôm nay.'],
   ['Chuỗi số dư','lấy hai mốc ngân hàng có báo số dư, cộng dồn mọi giao dịch BIDV ở giữa xem có ra số dư sau không. Các mảnh của một giao dịch đã tách được gộp lại, dòng điều chỉnh không tính. Giao dịch chưa ghi giờ bị xếp vào 00:00 nên có thể rơi nhầm khoảng — app tự nhận ra và nói rõ trong cảnh báo. Bấm vào cảnh báo để soi từng khoảng; xác nhận rồi thì mốc đó không báo lại.'],
   ['Thu nhập','chỉ cộng ba nhóm Lương, Thưởng, Thu khác. Đi vay và Thu nợ không phải thu nhập. Ở thẻ Đã chi của tháng đang chạy, số này ghi là "Đã thu", tính tới hôm nay.'],
   ['Nhắc góp cuối tháng','khi tháng đang chạy còn 7 ngày trở xuống (tính cả hôm nay), mục tiêu nào chưa góp đủ kế hoạch tháng thì hiện một dòng nhắc. Còn cần góp = kế hoạch góp lúc lập ngân sách − đã góp trong tháng, cộng các mục tiêu lại. Ví dụ: Quỹ dự phòng kế hoạch 300.000, đã góp 0 → 300.000; một mục tiêu kế hoạch 3.000.000, đã góp 2.000.000 → 1.000.000; dòng nhắc ghi cần góp 1.300.000. Không nhắc Tiết kiệm & Đầu tư vì Vy chuyển khoản đó lúc chốt sổ.'],
   ['Nguồn khả dụng','tổng thu nhập − chi phí cố định − nghĩa vụ nợ trong kỳ. Đây là phần Vy có quyền chia.'],
   ['Tổng quan tháng này','(1) số dư đầu tháng + (2) Thực thu − (3) Thực chi − (4) Tiền cho vay ròng − (5) Tiền vay mượn, ra đúng số dư hiện tại. Kiểm được bằng cách so với sao kê.'],
   ['Thực thu','tiền đã vào trong tháng: lương từng kỳ, thưởng, thu khác, và dòng điều chỉnh CỘNG khi đối chiếu (sổ thiếu so với ngân hàng). KHÔNG tính thu nợ và tiền đi vay — đó không phải tiền Vy kiếm được, để vào làm Thực thu phồng lên. Trong đó lương + thưởng + thu khác là Thu nhập, app ghi riêng ngay dưới tiêu đề.'],
   ['Thực chi','tiền đã ra trong tháng: chi linh hoạt · chi phí cố định · trả góp · chuyển vào Tiết kiệm & Đầu tư · dòng điều chỉnh GIẢM khi đối chiếu hoặc chốt sổ (sổ dư hơn tiền thật, tức có khoản chi chưa ghi). KHÔNG tính cho mượn và trả nợ cá nhân — hai khoản đó sang hai dòng riêng. Trả góp vẫn ở đây vì đó là tiền đi hẳn mỗi tháng.'],
   ['Tỷ lệ chi tiêu / thu nhập','chỉ hiện ở tháng đã chốt: Thực chi chia cho Thu nhập. Dưới 70% xanh, 70–100% cam, trên 100% đỏ.'],
   ['Chuyển tiết kiệm lúc chốt sổ','trước khi chốt, Vy nhập số sẽ chuyển vào Tiết kiệm & Đầu tư (một hoặc nhiều nguồn, không quá số dư từng nguồn). Đây là phần để dành của tháng được chốt. Tiền thật đi ngày nào Vy ghi ngày đó; khoản chuyển tiết kiệm của tháng sau trả cho lời hẹn này trước, phần còn lại mới tính cho tháng sau. Khoản chuyển sang MB, hoặc khoản chi trả thẳng, có tick mục tiêu cũng vậy: trả phần của mục tiêu đó trong lời hẹn trước, phần dư mới là góp của tháng sau. Ví dụ: hẹn 900.000 gồm góp 800.000 và Tiết kiệm 100.000, tháng sau chuyển 1.000.000 có tick → trả hẹn 800.000, góp mới 200.000. Chưa thấy đủ khoản chuyển thì Tổng quan nhắc.'],
   ['Còn lại (tháng đã chốt)','Thu nhập trừ Thực chi. KHÔNG phải số dư cuối tháng: tiền cho mượn, thu nợ, đi vay và trả nợ cá nhân không nằm trong phép trừ này. Số dư cuối tháng xem ở bảng Tổng kết.'],
   ['Tiền cho vay ròng','cho mượn trong tháng trừ thu nợ đã về. Dương là tiền còn nằm ở người khác, trừ vào số dư. Tháng nào thu về nhiều hơn cho mượn thì dòng này mang dấu âm, nghĩa là tiền về túi nhiều hơn tiền ra.'],
   ['Tiền vay mượn','trả nợ cá nhân trong tháng trừ tiền đi vay, tô màu tím vì đây là tiền vay mượn, không phải tiền của Vy. Dương là nợ giảm được, trừ vào số dư. Tháng nào vay nhiều hơn trả thì dòng này mang dấu âm, nghĩa là tiền vay về nhiều hơn tiền trả đi. Trả góp không nằm ở đây mà ở Thực chi.'],
   ['Chi linh hoạt','tổng mọi giao dịch chi trong tháng sau khi bỏ ra bốn thứ: các khoản đã khớp chi phí cố định, nhóm Tiết kiệm & Đầu tư, nhóm Trả nợ, nhóm Cho mượn. Đây là phần Vy tự quyết định tiêu, và là con số mà Hạn mức linh hoạt dùng để kiểm soát.'],
   ['Số dư cuối tháng','cộng lại từ số dư đầu sổ, chỉ lấy giao dịch tới hết tháng đang xem. Không lấy số dư hôm nay, vì xem lại tháng cũ mà lấy số dư hôm nay là sai ngay khi tháng sau đã có giao dịch.'],
   ['Hạn mức linh hoạt','tổng hạn mức các nhóm linh hoạt, trừ Tiết kiệm, trừ Trả nợ, trừ Cho mượn, cộng khoản bù qua lại giữa các nhóm và phần hạn mức tồn đã chủ động rút trong tháng, trừ phần vượt tháng trước chưa bù. Tên cũ là "Được tiêu cả tháng".'],
   ['Vượt hạn mức trừ sang tháng sau','nhóm nào tháng trước chi quá hạn mức mà chưa được bù từ nhóm khác thì phần vượt trừ thẳng vào hạn mức linh hoạt của nhóm đó tháng này. Chỉ trừ vào phần linh hoạt, không đụng khoản cố định; trừ không hết thì phần còn lại trừ tiếp sang tháng sau nữa. Ví dụ: Ăn uống tháng 9 vượt 322.500 → hạn mức linh hoạt tháng 10 còn 500.000 − 322.500 = 177.500. Phần dư thì khác: chỉ nhóm bật "cộng dồn" mới giữ lại thành hạn mức tồn.'],

   ['Số tiền còn lại được dùng để chi','lấy SỐ NHỎ HƠN của hai số, nhưng BỎ QUA số âm (Vy chốt 16/12/2026): một số âm thì lấy số kia. Cả hai âm thì xét theo SỐ DƯ HIỆN TẠI (Vy 17/12/2026): số dư dương thì lấy số dư, và nếu tiền thật sau khi lương / tiền hẹn thu về lớn hơn thì thẻ hiện số dư "tạm tính" → số đó; tiền thật sau khi tiền về nhỏ hơn số dư thì lấy số đó. Số dư ≤ 0 thì ghi đúng số dư (không đưa về 0). Ví dụ (số giả): (a) −1.750.000, (b) −500.000, sau khi thu 28/12 300.000, số dư 110.000 → thẻ hiện 110.000 tạm tính → 300.000. Tháng chưa hết mà số dư ≤ 0 hoặc tiền thật sau khi tiền về vẫn âm thì thẻ có nút đỏ "Lập lại ngân sách" bắt buộc. Khi dùng (b) mà lương hoặc tiền hẹn thu chưa về: nếu Số dư hiện tại đang dương và nhỏ hơn (b), thẻ hiện Số dư hiện tại kèm tag "tạm tính" rồi → số sau khi tiền về, có mốc từng khoản (ví dụ số giả: số dư 100.000 → lương kỳ 2 về 900.000 → sau khi thu 28/12 1.700.000); mỗi mốc không vượt (b) và không vượt số tiền thật có trong tay lúc đó. Nếu Số dư hiện tại đã lớn hơn (b) thì lấy thẳng (b). Hạn mức linh hoạt bị vượt thì thẻ hiện thêm dòng cảnh báo đỏ "Chi vượt hạn mức linh hoạt đã chi / hạn mức · vượt bao nhiêu". Ví dụ (số giả): (a) −1.700.000, (b) 1.100.000 → lấy 1.100.000 và báo vượt 1.700.000. (a) Hạn mức linh hoạt còn lại = hạn mức linh hoạt trừ đã chi linh hoạt — đây là cách tính bình thường. (b) Tiền thật còn tiêu được = Số dư hiện tại (BIDV, Ví MoMo, Tiền mặt) + lương kế hoạch chưa về − Nợ và chi phí cố định còn phải chi (nợ còn phải trả trong tháng + chi phí cố định chưa trả + khoản chi biết trước chưa dùng) − Cần để dành. Trong Xem chi tiết, hai số đặt cạnh nhau, số đang dùng có viền và nhãn Đang dùng. Chỉ khi tiền thật không đủ cho hạn mức còn lại thì app dùng (b) và ghi "tính theo số dư thật". Khoản cho vay hẹn ngày thu trong tháng, CHƯA tới ngày, được cộng vào (b) và hiện hai số: bây giờ và sau khi thu; qua ngày hẹn mà chưa thu thì thôi cộng. Hẹn thu nhiều đợt thì chỉ cộng phần chưa thu của các đợt rơi vào tháng này; tiền thu về trừ vào đợt sớm nhất trước (ví dụ hẹn 500.000 ngày 20/10 + 500.000 ngày 05/11 → tháng 10 cộng 500.000). Ví dụ 11/10: (a) 4.342.486 − 2.073.750 = 2.268.736; (b) 7.684.444 − 2.015.000 = 5.669.444; lấy 2.268.736.'],
   ['Cần để dành','Tiết kiệm & Đầu tư còn phải chuyển trong tháng (kế hoạch − đã chuyển), cộng phần góp mục tiêu còn thiếu của tháng (mỗi mục tiêu, kể cả Quỹ dự phòng: kế hoạch góp − đã góp), cộng phần phát sinh sau khi chốt mà Vy chưa phân bổ. Tiền quỹ phòng phải chuyển là một mục riêng, không nằm ở đây. Bấm dòng này trong Xem chi tiết để xem từng phần. Được trừ khỏi tiền thật trước khi so với hạn mức còn lại, nên Số tiền còn lại được dùng để chi không bao giờ ăn vào phần này.'],
   ['Hạn mức cần chú ý','xét riêng phần linh hoạt của từng nhóm: hạn mức trừ đi khoản cố định của nhóm, đã chi trừ đi phần cố định đã trả. Nhóm hiện lên khi tiêu quá hạn mức (đã vượt), tiêu vừa hết (đã hết), đã dùng từ 80% trở lên (sắp hết), hoặc đã dùng vượt nhịp tháng quá 15 điểm phần trăm (tiêu nhanh). Nhóm thuần chi phí cố định không xét. Xếp nhóm dùng nhiều phần trăm nhất lên đầu.'],
   ['Nhịp tiêu — mẫu số','tổng hạn mức các nhóm linh hoạt, trừ Tiết kiệm, trừ Trả nợ, trừ Cho mượn, cộng khoản bù qua lại giữa các nhóm và phần hạn mức tồn đã chủ động rút trong tháng.'],
   ['Nhịp tiêu — tử số','tổng chi cùng phạm vi, loại giao dịch đã khớp chi phí cố định — kể cả khoản cố định chưa gắn mã, khớp theo số tiền xấp xỉ 15%. Chạm vào khối Số tiền còn lại được dùng để chi để xem bảng số nào trừ số nào.'],
   ['Định mức ngày','KẾ HOẠCH mỗi ngày: hạn mức linh hoạt chia số ngày trong tháng, cố định suốt tháng. Ví dụ 5.050.000 ÷ 30 = 168.333.'],
   ['Thực tế được tiêu','Số tiền còn lại được dùng để chi chia số ngày còn lại, TÍNH CẢ HÔM NAY. Ví dụ 11/10: 2.268.736 ÷ 21 = 108.035. Nếu số đó bằng 0 hoặc âm thì ô này bằng 0 và ghi hết hạn mức hoặc đang lấn tiết kiệm. So với Định mức ngày: thấp hơn là đỏ, cao hơn là xanh. Ngày cuối tháng chia cho 1 ngày.'],
   ['Dự báo cuối tháng — tiêu đủ hạn mức','đoán SỐ DƯ CUỐI THÁNG, đúng con số tháng đóng sổ kết ở đó. Lấy Số tiền còn lại được dùng để chi (tiền thật đã trừ nợ, cố định chưa trả, cộng thu nợ đã hẹn) trừ hạn mức linh hoạt còn lại của từng nhóm. Đặt cạnh phần cần để dành: thấp hơn thì ghi thiếu bao nhiêu, cao hơn thì ghi dư.'],
   ['Dự báo cuối tháng — theo nhịp tiêu','như trên, nhưng khoản Vy đánh dấu KHÔNG KIỂM SOÁT ĐƯỢC (mặc định Ăn uống, Chợ & siêu thị, Xăng xe) tính theo đà: đã tiêu chia số ngày đã qua nhân số ngày còn lại. Khoản khác chỉ tiêu trong phần hạn mức còn lại, vì hết hạn mức thì Vy thôi chi. Nhóm chỉ có vài mục con không kiểm soát thì lấy số lớn hơn giữa đà của các mục đó và hạn mức còn của cả nhóm. Mỗi nhóm làm tròn ra đồng rồi mới cộng. Trước ngày 5 không ước. Chọn khoản không kiểm soát ở cuối bảng Cách tính của khối dự báo.'],
   ['So với tháng trước','trong khối Hạn mức cần chú ý, mỗi nhóm so tổng chi từ đầu tháng tới hôm nay với TỔNG CẢ THÁNG trước của chính nhóm đó. Hai vế cùng lấy tổng chi thô của nhóm, không trừ khoản cố định ở vế nào. Vì tháng này còn đang chạy nên app chỉ báo khi đã vượt hẳn tháng trước — tiêu ít hơn thì không nhắc, và tháng trước nhóm đó chưa tiêu đồng nào thì không có gì để so.'],
   ['Nhắc ghi sổ','đếm từ hôm qua lùi dần xem có bao nhiêu ngày liên tiếp sổ không có giao dịch nào, dừng khi gặp ngày có ghi chép. Một ngày trống thì nhắc đúng ngày đó; từ hai ngày trở lên thì báo số ngày kèm lần cuối cập nhật. "Lần cuối" là lúc Vy bấm Lưu, không phải giờ của khoản chi — app suy ra từ mã giao dịch vốn đã mang sẵn mốc thời gian. Bấm "Không phát sinh giao dịch" thì những ngày đang bị nhắc được đánh dấu là ngày thật sự không tiêu gì và thôi nhắc. Chỉ hiện khi xem tháng hiện tại.'],
   ['Hạn mức một nhóm','chi phí cố định thuộc nhóm đó cộng phần linh hoạt đã phân bổ. Riêng Trả nợ lấy đúng kỳ nợ đến hạn trong tháng. Hạn mức lưu riêng từng tháng, tháng chưa đặt thì thừa kế tháng gần nhất trước đó.'],
   ['Chi phí cố định đã chi chưa','cộng mọi giao dịch trong tháng có mã đối tác trùng mã nhận diện. Chưa gắn mã thì tìm trong cùng nhóm một khoản chi lệch không quá 15% so với kế hoạch. Chỉ tính khoản CÓ giao dịch thật — không còn đánh dấu "đã trả" bằng tay; trả bằng tiền mặt thì Vy ghi một dòng chi tiền mặt. Ví dụ: yoga tháng 10 trả 12/10 qua BIDV 550.000, ghi đúng nhóm Làm đẹp thì app tự nhận là đã trả.'],
   ['Hạn mức tồn','cộng phần dư của tối đa 6 kỳ gần nhất, chỉ tính tháng có ghi chép, trần bằng 6 lần hạn mức tháng. Chỉ áp cho nhóm bật cộng dồn. Kỳ trước tiêu vượt thì thành số âm và bị trừ vào hạn mức tháng này.'],
   ['Rút hạn mức tồn','không tự cộng vào hạn mức. Chỉ khi Vy bấm rút thì phần rút mới vào hạn mức khả dụng và vào mẫu số nhịp tiêu.'],
   ['Thu nhập trong dự trù','tách giao dịch nhóm Lương thành hai kỳ theo ngày, lấy ngày đầu của kỳ 2 làm ranh giới. Kỳ đã về thì lấy đúng số thật; kỳ chưa về thì ước bằng trung bình kỳ đó của tối đa 3 tháng có ghi chép, chưa có lịch sử mới lấy phần còn thiếu so với kế hoạch. Thưởng và thu khác cộng thêm, không giữ chỗ. Cả hai kỳ đã về thì thu nhập tháng chốt bằng số thực nhận, dù cao hay thấp hơn kế hoạch.'],
   ['Tổng kết tháng đã đóng','mở lại một tháng đã qua thì khối nhịp tiêu biến mất, thay bằng bản tổng kết: (1) số dư đầu tháng + (2) Thực thu − (3) Thực chi − (4) Tiền cho vay ròng − (5) Tiền vay mượn = Số dư cuối tháng. Số dư cuối tháng chính là phần Vy giữ lại được của tháng đó. Bấm vào nó để xem tiền nằm ở BIDV, Ví và Tiền mặt bao nhiêu; ba nguồn cộng lại phải đúng bằng số đầu dòng. Số này cộng lại từ đầu sổ tới hết tháng, không lấy số dư hôm nay, nên xem lại tháng cũ vẫn đúng.'],
   ['Tiết kiệm & Đầu tư (tháng đã đóng)','tiền Vy chuyển vào nhóm Tiết kiệm & Đầu tư trong tháng — tức phần còn dư cuối cùng. Chia theo thứ tự: một là góp mục tiêu tài chính, trích trước, tối đa bằng phần còn phải góp (kế hoạch trừ khoản Vy đã đánh dấu góp trong tháng). Ví dụ: kế hoạch góp 2.500.000, đã góp 1.500.000, Tiết kiệm 100.000 thì còn phải chuyển 1.100.000, không phải 2.600.000; hai là tiết kiệm riêng như vàng, gửi tiết kiệm, nhận phần còn lại, chia theo đúng tỷ lệ số đã chuyển vào từng mục. Tiền này đã rời ba nguồn nên KHÔNG nằm trong Số dư cuối tháng, hai số không cộng với nhau.'],
   ['Chốt sổ tháng','từ ngày 1 tháng sau, đầu Tổng quan hiện khối chốt sổ tháng vừa qua và nằm đó tới khi Vy chốt. App tự kiểm ba điều: ngày nào trong tháng cũng có giao dịch hoặc Vy đã bấm Không tiêu; giao dịch nào cũng có nhóm; chuỗi số dư BIDV không còn chỗ đứt chưa xử lý. Đủ ba điều thì Vy so ba số dư cuối ngày cuối tháng với app ngân hàng, ví và tiền mặt. Lệch thì ghi khoản còn thiếu, hoặc ghi một dòng điều chỉnh có tên rõ ràng — không giấu chỗ lệch. Chỉ nhắc tháng liền trước.'],
   ['Cơ cấu chi tiêu','bằng (3) Thực chi cộng phần cho mượn chưa thu về của tháng. Nhóm Trả nợ chỉ gồm trả góp; trả nợ cá nhân nằm ở dòng (5) nên không tính ở đây. Nhóm Cho mượn = cho mượn trong tháng trừ thu nợ đã về trong tháng, đúng bằng dòng (4); tháng nào thu về nhiều hơn cho mượn thì nhóm này không hiện. Ví dụ: Thực chi 11.671.803 + cho mượn chưa thu về 2.500.000 = 14.171.803.'],
   ['Chi tiêu sáu tháng (Xu hướng)','mỗi cột là Cơ cấu chi tiêu của một tháng, tính cùng cách như trên. Trung bình = tổng chia cho số tháng có ghi chép chi tiêu, không chia cứng cho 6. Tháng đang chạy vẫn được đếm là một tháng dù chưa hết, nên đầu tháng trung bình sẽ hơi thấp.'],
   ['Sửa sau khi chốt','thêm, dời ngày hay xóa giao dịch làm số dư cuối một tháng đã chốt thay đổi thì app hiện hộp xác nhận: từng nguồn đổi từ bao nhiêu sang bao nhiêu, và tháng đã chốt nào phía sau cũng đổi theo. Vy xác nhận thì bản chốt đi theo số mới và việc đó được ghi thành một lần chốt mới. Đổi nhóm, đổi nội dung, tách mục không hỏi vì không làm số dư đổi.'],
   ['Lập ngân sách tháng mới','tháng trước đã chốt sổ thì tháng này phải lập và chốt ngân sách trước; trong lúc chờ, phần dưới Tổng quan mờ đi nhưng ghi giao dịch vẫn bình thường. Bốn bước theo thứ tự: Góp trước → Khấu trừ hạn mức bị vượt → Hạn mức → Chốt. Khung đọc từ trên xuống: thu nhập + thu nợ ròng − chi phí cố định − nợ đến hạn − tiền quỹ phòng phải chuyển = khả dụng để chia; trừ khoản góp trước; trừ khấu trừ hạn mức bị vượt; trừ phần tiêu được của các nhóm (hạn mức − khấu trừ); phần còn lại thành hạn mức Tiết kiệm & Đầu tư của tháng. Hạn mức nhiều hơn tiền còn lại thì báo Chia vượt và chưa chốt được. Chốt rồi vẫn sửa hạn mức tự do ở tab Ngân sách, hoặc bấm Lập lại ngân sách để đi lại đủ các bước.'],
   ['Thu nhập khi lập ngân sách','lấy theo số thật lúc lập. Kỳ lương đã về ghi đúng số đã về. Kỳ chưa về mặc định bằng trung bình kỳ đó của 3 tháng gần nhất; biết tháng này lương đổi thì Vy sửa số ước ngay trong khung (nút Về trung bình để quay lại). Thưởng, thu khác đã về cộng thêm. Đầu tháng thì cả hai kỳ là số ước; lập lại giữa tháng thì kỳ đã về tự thay bằng số thật. Thêm một dòng riêng Thu nợ ròng = thu nợ đã về − cho mượn / ứng ra trong tháng (không gộp vào Thu nhập). Tab Ngân sách dùng cùng con số. Ví dụ: kỳ 1 về 8.000.000, kỳ 2 trung bình 7.300.000, thu nợ 300.000, ứng ra 100.000 → Thu nhập 15.300.000, Thu nợ ròng +200.000.'],
   ['Chia vượt: hẹn thu bù, bớt khoản góp','khi tổng hạn mức nhiều hơn khoản còn lại thì phải bù cho đủ mới chốt được ngân sách. Cách 1: hẹn thu tiền đang cho mượn, mỗi người không hẹn quá số còn chưa thu, ngày hẹn trong tháng; hẹn này vào lịch hẹn thu ở tab Nợ. Cách 2: bớt khoản góp của tháng (mục tiêu, khoản chi biết trước), không bớt được phần đã góp hoặc đã chi; mục tiêu có hạn thì app ghi luôn các tháng sau phải góp thêm bao nhiêu. Dùng một hoặc cả hai, hoặc giảm hạn mức. Phần bù dư vào Tiết kiệm. Ví dụ: vượt 1.400.000, hẹn thu 200.000 + bớt góp 1.200.000 → Tiết kiệm 0.'],
   ['Khấu trừ hạn mức bị vượt','phần vượt chưa bù của tháng trước Vy chọn trả 1–5 kỳ. 1 kỳ = trừ hết trong tháng; N kỳ = phải trừ ÷ N, làm tròn lên nghìn, kỳ cuối nhận phần lẻ. Ví dụ phải trừ 1.000.000, chia 3 kỳ: 334.000 · 334.000 · 332.000. Mỗi tháng trừ đúng một kỳ vào hạn mức của chính nhóm đó, nên hạn mức nhóm phải ít nhất bằng số khấu trừ; tiêu được = hạn mức − khấu trừ. Vượt thêm trong lúc đang trả thì phần mới cộng vào số phải trừ, mỗi kỳ giữ nguyên nên xong muộn hơn. Nhóm chưa có lịch thì như cũ: trừ tối đa bằng hạn mức, còn lại dồn tháng sau.'],
   ['SPayLater khi lập hạn mức','hóa đơn SPayLater chưa trả có hạn trong tháng: mỗi món nằm trong hạn mức của nhóm nó thuộc về, vì ngày trả hóa đơn các món tính vào chi tiêu của nhóm đó. Hạn mức nhóm phải ít nhất bằng khấu trừ + món SPayLater; phần còn lại là tiền cho chi mới. Dòng Nợ đến hạn vẫn hiện hóa đơn để Vy thấy hạn trả nhưng không trừ phần đã nằm trong hạn mức, nên mỗi đồng chỉ trừ một lần. Ví dụ: hóa đơn SPayLater 1.000.000 và một khoản trả góp 2.000.000 → Nợ đến hạn chỉ trừ 2.000.000; hạn mức Làm đẹp 900.000 gồm 600.000 SPayLater, còn 300.000 cho chi mới. Món chưa có nhóm thì còn trừ ở dòng Nợ, và Vy phải chọn nhóm cho nó trước khi lưu hạn mức. Hóa đơn có hạn trong tháng mà Vy đã trả sớm vẫn tính vào hạn mức nhóm khi lập (hay lập lại) ngân sách, vì các món đã nằm trong chi tiêu tháng đó; nó không còn ở dòng Nợ đến hạn nên cũng không bị trừ lần nữa. Ví dụ: hóa đơn 1.000.000 hạn ngày 10, đã trả ngày 7, có 600.000 Làm đẹp → lập lại ngân sách sau ngày 7, hạn mức Làm đẹp vẫn phải ít nhất 600.000, Nợ đến hạn không có hóa đơn này. Tiền thật còn tiêu được vẫn trừ đủ hóa đơn chưa trả. Trong tháng, cho tới ngày trả, phần hạn mức đang giữ cho món SPayLater KHÔNG tính là còn tiêu được: hạn mức linh hoạt còn lại = hạn mức − đã chi − SPayLater chưa trả, và Dự báo cuối tháng cũng bỏ phần đó ra. Ngày trả, các món vào đã chi và phần giữ về 0 nên con số không tụt.'],
   ['Khoản chi biết trước','tiền dành riêng cho một việc trong tháng (vd đám cưới, mục Gia đình › Cưới hỏi), trích ra trước như góp. Giao dịch chi đúng mục trong tháng tự tính vào khoản dành riêng, không trừ hạn mức nhóm; Vy gỡ được ở tab Giao dịch. Chi lố thì phần lố ăn vào hạn mức nhóm và vượt như mọi khoản khác. Thực chi khác số dành riêng thì app hỏi Vy xác nhận; xem và sửa ở tab Mục tiêu. Vy chốt đã chi xong thì phần dư đưa vào Tiết kiệm & Đầu tư của tháng, có ghi chú từ khoản nào. Ví dụ: dành 1.000.000, thực chi 600.000, Tiết kiệm đang 200.000 → khoản này còn 600.000, Tiết kiệm thành 600.000; Số tiền còn lại được dùng để chi không đổi vì phần dư vẫn phải để dành. Phần chưa dùng được giữ lại khi tính tiền thật trừ để dành, như khoản cố định chưa trả. Vẫn vào (3) Thực chi đúng mục.'],
   ['Kế hoạch góp mục tiêu của một tháng','= số Vy chốt ở bước Góp trước khi lập ngân sách tháng đó, lưu cố định — thêm mục tiêu về sau không làm tháng cũ đổi số. Tháng cũ chưa có số lưu: chỉ tính mục tiêu đã có trước hết tháng đó. Ví dụ: mục tiêu tạo hôm nay không làm Tiết kiệm & Đầu tư của các tháng đã chốt đổi số.'],
   ['Lịch sử chốt','nằm dưới dòng Số dư cuối tháng trong Tổng kết. Lần 1 là lúc Vy bấm Khớp với ngân hàng; mỗi lần sửa sau đó là một lần mới. Lần nào có số dư ba nguồn đúng bằng lần 1 thì mang nhãn "Đã đối chiếu ngân hàng". Bấm "Quay về lần N" thì app đưa giao dịch của tháng trở lại như lần đó — gỡ khoản đã thêm, đưa lại khoản đã xóa — và chính việc quay về cũng được ghi thành một lần mới, nên không lần nào bị mất.'],
   ['Ngày gõ tay','mọi ô ngày gõ theo kiểu dd/mm/yy, chỉ cần gõ số, app tự thêm dấu /. Bỏ năm thì: ngày hẹn thu/trả lấy lần gần nhất chưa tới, ngày giao dịch lấy lần gần nhất đã qua. Dưới ô luôn hiện app đã hiểu thành thứ mấy, ngày nào, để Vy kiểm tra trước khi lưu.'],
   ['Mục tiêu chạy song song','mỗi mục tiêu có mức cần mỗi tháng riêng: mục tiêu ghi hạn thì lấy phần còn thiếu chia số tháng còn lại, mục tiêu không ghi hạn thì lấy mốc 12 tháng. Tiền góp mỗi tháng chia cho các mục tiêu theo tỷ lệ mức cần, nên mục tiêu nào cũng nhích chứ không phải đợi mục tiêu trước đầy. Góp đến là tháng đạt đủ nếu giữ mức góp đang có; góp đến muộn hơn hạn mong muốn thì báo màu vàng.'],
   ['Khoản trả góp','tổng phải trả = số kỳ nhân tiền mỗi kỳ. Phí thu hộ = tổng phải trả − gốc. Kỳ kế tiếp = ngày kỳ đầu cộng số kỳ đã thanh toán.'],
   ['Tỷ lệ tiết kiệm','chi nhóm Tiết kiệm chia thu nhập. Mục tiêu từ 25% trở lên.'],
   ['Quỹ dự phòng','cộng dồn mọi khoản đã ghi vào nhóm Tiết kiệm. Mục tiêu mặc định bằng 3 lần chi phí trung bình, lấy tối đa 3 tháng có ghi chép trong 6 tháng gần nhất và không tính tiền chuyển tiết kiệm, tiền cho mượn, tiền trả nợ cá nhân (trả góp vẫn tính). Ví dụ một tháng: chi 10.000.000, trong đó cho mượn 2.000.000, trả nợ bạn 500.000 → chi phí sống 7.500.000; chưa có tháng cũ nào thì tạm quy đổi tháng đang chạy theo số ngày đã qua. Vy đặt tay thì lấy số đặt tay.'],
   ['Góp chưa đủ thì dồn sang tháng sau','tháng này góp được bao nhiêu thì ghi bấy nhiêu, phần còn lại tự cộng vào số còn thiếu ở bước Góp trước của tháng sau. Còn thiếu = số tiền mục tiêu − đã góp ở các tháng trước. Ví dụ: cần 6.000.000, hạn tháng 1, tháng 12 định góp 2.000.000 mà mới góp 1.500.000 → tháng 1 còn thiếu 4.500.000.'],
   ['Góp mục tiêu mỗi tháng','ba cách. Để trống thì app cộng phần còn thiếu của từng mục tiêu có ghi hạn chia cho số tháng còn lại; đặt tay một số chung thì lấy đúng số đó; đặt riêng cho từng mục tiêu thì tổng góp bằng tổng các mức riêng, và mức riêng đó cũng là mức cần mỗi tháng của mục tiêu. Khoản này trừ ngay sau chi phí cố định và nghĩa vụ nợ, trước khi chia hạn mức linh hoạt.'],
   ['Tiền nhàn rỗi','phần còn thừa sau khi trừ cố định, nợ, góp mục tiêu và chia hết hạn mức linh hoạt. Đây là hạn mức nhóm Tiết kiệm & đầu tư.'],
   ['Đã tích lũy cho mục tiêu','ô số ở tab Mục tiêu = tổng đã góp của từng mục tiêu + phần Tiết kiệm & Đầu tư đã đạt các tháng đã chốt sổ (kể cả phần bù). Một mục tiêu góp theo tháng: khoản chi Vy đánh dấu "Góp cho mục tiêu", cộng phần giữ lại lúc chốt sổ cho mục tiêu chưa có giao dịch (như Quỹ dự phòng). Tháng đang chạy chưa chốt sổ thì ghi "Tạm tính", tính đến hôm nay. Mục tiêu có hạn thì các tháng sắp tới chia đều phần còn thiếu, làm tròn lên nghìn.'],
   ['Góp mục tiêu bằng giao dịch','chọn ở nút "Góp mục tiêu" (ô nhóm, hoặc mục GÓP MỤC TIÊU đầu bảng chọn nhóm): nhóm tự theo hạng mục của mục tiêu, mục tiêu không thuộc hạng mục nào (như Quỹ dự phòng) thì là Gửi tiết kiệm. Khoản gửi tiết kiệm đã chọn mục tiêu tính là góp cho mục tiêu đó, không tính vào Tiết kiệm & Đầu tư, để không đếm hai lần. Có hai cách góp. (1) Chuyển sang MB rồi chọn mục tiêu: không phải chi, không vào Thực chi; rút từ MB về thì chọn cùng mục tiêu để trừ ra. (2) Trả thẳng cho mục tiêu (như học phí): khoản chi cùng hạng mục với mục tiêu có ô tick này, ra khỏi hạn mức nhóm, vẫn ở (3) Thực chi (dòng "Góp mục tiêu"). Đã góp trong tháng = chuyển vào − rút ra + đã trả. Phần còn phải giữ = cộng từng mục tiêu (kế hoạch − đã góp), góp dư tính 0, không bù mục tiêu khác. Ví dụ: kế hoạch Học tiếng 3.000.000; chuyển MB 1.500.000, rút về 1.500.000, trả học phí 2.000.000 → đã góp 2.000.000, còn phải giữ 1.000.000.'],
   ['Nguồn để riêng: MB, ZaloPay','MB giữ tiền mục tiêu, Quỹ dự phòng và Tiết kiệm & Đầu tư. ZaloPay chỉ giữ tiền quỹ phòng PCN, là tiền của phòng. Hai nguồn này KHÔNG tính vào tiền chi được: Số dư hiện tại ở đầu Tổng quan và Số tiền còn lại được dùng để chi chỉ đếm BIDV, Ví MoMo, Tiền mặt. Bảng (1)…(5) và chốt sổ vẫn cộng đủ 5 nguồn. Chuyển sang MB mà không tick mục tiêu = Tiết kiệm & Đầu tư, trừ khoản gắn tag Mua hộ. Ví dụ: BIDV 300.000 + Ví 10.000 + MB 1.000 → Số dư hiện tại 310.000, tổng cả 5 nguồn 311.000.'],
   ['Đã chi, Đã thu của một nguồn','bấm dải số dư rồi bấm một nguồn: Đã chi là mọi khoản tiền ra khỏi nguồn đó, gồm cả chuyển sang nguồn khác và cho mượn; Đã thu là mọi khoản tiền vào. Đầu tháng − Đã chi + Đã thu = số dư của nguồn. Vì vậy Đã chi của BIDV có thể lớn hơn (3) Thực chi của cả tháng.'],
   ['Tiết kiệm tự bù trừ','mỗi tháng đã chốt sổ: Tiết kiệm đạt = số nhỏ hơn của (đã chuyển, kế hoạch tháng đó). Lúc chốt, số chuyển trả trước phần góp mục tiêu còn phải giữ, phần còn lại mới là Tiết kiệm. Chuyển nhiều hơn kế hoạch thì phần dư bù tháng thiếu CŨ NHẤT trước. Ví dụ: kế hoạch 1.000.000 / 1.000.000 / 500.000, chuyển 0 / 300.000 / 2.000.000 → tháng thứ ba đủ 500.000, dư 1.500.000 bù tháng đầu 1.000.000 rồi tháng thứ hai 500.000 → đạt 1.000.000 / 800.000 / 500.000, còn thiếu 200.000.'],
   ['Tiết kiệm khả dụng','số dư tiết kiệm trừ phần hạn mức tồn các nhóm đang giữ chỗ.'],
   ['Chống trùng khi nhập','trùng nếu cùng ngày, cùng số tiền và cùng mã đối tác hoặc cùng nội dung gốc, VÀ không khác giờ, không khác số dư sau giao dịch. Hai lần chuyển cùng người, cùng số tiền nhưng khác giờ là hai khoản, ghi đủ cả hai. Cùng ngày, cùng số tiền, cùng nguồn và cùng số dư thì là một khoản dù mã đối tác khác. Đổi tên sau đó vẫn nhận ra vì app giữ nội dung gốc từ ngân hàng.'],
   ['Tiền quỹ phòng lúc nhập','khoản tiền vào là tiền thu hộ quỹ thì Vy bấm "tiền quỹ phòng" rồi chọn người góp: tiền quỹ đang giữ tăng lên, không tính vào Thu nhập. Khoản tiền ra là trả lại tiền quỹ thì chọn người nhận: tiền quỹ đang giữ giảm đi, không tính vào Thực chi. Ví dụ: đang giữ 1.200.000, thu hộ 400.000 rồi trả lại 200.000 → còn giữ 1.400.000. Số dư từng nguồn không đổi vì tiền đã vào, ra đúng như ngân hàng báo.'],
   ['Tổng tiền quỹ NET','đã góp − đã trả lại − đã chi từ quỹ = số tiền quỹ Vy đang giữ hộ, kể cả phần đã để ở ZaloPay.'],
   ['Đã qua ngày hẹn thu','mỗi người một dòng nhắc, kèm số còn thiếu của đợt đã qua ngày. Bấm vào để hẹn ngày khác hoặc bỏ ngày hẹn; bỏ hẹn thì khoản nợ vẫn còn ở tab Nợ. Hẹn ở tab Nợ và hẹn lúc lập ngân sách trùng ngày thì là một lời hẹn, lấy số lớn hơn, không cộng.'],
   ['Tiền quỹ PCN','tiền góp quỹ Vy đang giữ hộ được ghi như một khoản phải trả cho quỹ: nhận góp là tiền vào nhưng không phải của Vy. Tiền quỹ để ở ZaloPay. Thẻ Quỹ phòng PCN đầu Tổng quan ghi Tổng tiền quỹ NET (từng người = góp − trả lại; phòng chi đứng riêng) và phần quỹ đang ở ZaloPay. Còn tiền chưa chuyển thì Số dư hiện tại − Quỹ chưa chuyển = Số dư thực tế, trong đó quỹ chưa chuyển = đang giữ hộ − (số dư ZaloPay − tiền của Vy ở ZaloPay). Ví dụ: 500.000 − 1.200.000 = −700.000; chuyển 200.000 sang ZaloPay thì còn 300.000 − 1.000.000 = −700.000. Chuyển sang ZaloPay không phải chi. Phòng tiêu tiền quỹ (Ghi chi từ quỹ) thì tiền quỹ và nguồn trả cùng giảm, không vào Thực chi hay hạn mức của Vy. Số tiền còn lại được dùng để chi luôn trừ đủ phần quỹ chưa chuyển, nên chuyển sang ZaloPay lúc nào con số đó cũng không đổi. Mục tiêu "Chuyển tiền quỹ" vẫn trích trước khi lập ngân sách, nhưng không bị trừ thêm lần nữa; chuyển sang ZaloPay thì tự tính là đã góp. Trả lại tiền quỹ không tính là nợ của Vy. Góp trước ngày bắt đầu theo dõi ghi không cần ngày.'],
   ['★ Thành tựu','chỉ để ghi nhận: khoản Vy đánh ★ hiện ở thẻ Thành tựu trong tab Mục tiêu và VẪN tính vào hạn mức nhóm như thường.'],
   ['★ Mục tiêu góp đủ','khi tổng đã góp của một mục tiêu bằng hoặc hơn số tiền mục tiêu, app tự ghi ★ vào Thành tựu, lấy ngày của khoản góp làm đủ. Đây là dấu mốc, không phải giao dịch: hạn mức, Thực chi và số dư không đổi. Rút ra làm thiếu lại thì dấu ★ tự mất. Ví dụ: cần 3.000.000, góp 2.000.000 ngày 05/12 và 1.000.000 ngày 20/12 → ★ ngày 20/12.'],
   ['★ Không tính vào hạn mức nhóm','ô riêng, chỉ có ở khoản ★, dành cho khoản lớn bất thường: không làm nhóm vượt, không bị khấu trừ sang tháng sau, không ăn vào nhịp tiêu hay số còn được chi. Tiền vẫn ra thật nên vẫn ở (3) Thực chi (dòng "★ Ngoài hạn mức"), Cơ cấu chi tiêu và số dư. Ví dụ: Gia đình hạn mức 500.000, chi thường 800.000 cộng 2.000.000 ★ tích ô này → nhóm vượt 300.000, không phải 2.300.000. Không áp cho Tiết kiệm, Cho mượn, Trả nợ. Khoản ★ ghi trước bản này đã được tích sẵn để số không đổi.'],
   ['Nhóm vượt hạn mức ở Tổng kết tháng','mọi nhóm còn phải trừ sang tháng sau. Phải trừ = vượt của tháng đó + phần còn dồn từ các tháng trước. Trừ vào tháng sau = số thật sự trừ được theo số kỳ Vy chọn; phần còn lại dồn sang các tháng sau nữa. Ví dụ: vượt 600.000, còn dồn 300.000 → phải trừ 900.000; chia 3 kỳ thì tháng sau trừ 300.000, dồn 600.000.'],
   ['Nhóm vượt hạn mức khi chốt sổ','bắt buộc chọn từng nhóm vượt: bù từ nhóm còn dư (gõ bao nhiêu từ nhóm nào cũng được, không quá phần dư) hoặc trừ hết vào hạn mức tháng sau. Phần chưa bù trừ vào phần linh hoạt của tháng sau; trừ không hết thì dồn tiếp sang tháng kế. Phần bù ghi thành khoản bù trừ của tháng chốt.'],
   ['Khoản cố định đã trả','tự nhận khi có giao dịch cùng mã tài khoản và cùng nhóm, hoặc đúng mục con của khoản cố định (vd Hóa đơn › A.I). Khoản chưa trả đủ (vd trả thêm bằng tiền mặt) thì ở Tình hình thực hiện › Chi phí cố định, Vy bấm khoản đó rồi bấm Đối chiếu, tick một hay nhiều khoản chi đã trả. Còn thiếu = kế hoạch − các lần đã trả. Danh sách gồm khoản chi cùng nhóm không lớn hơn phần còn thiếu, và khoản nhóm khác lệch không quá 30%. Ví dụ: kế hoạch 2.400.000, đã chuyển 2.000.000, tick thêm 400.000 tiền mặt là đủ; 400.000 đó thôi tính vào hạn mức nhóm. Khoản khác nhóm thì app đổi sang nhóm của khoản cố định, để không đếm hai lần. Vy cũng có thể chọn "tháng này không trả" — khi đó khoản đó không giữ chỗ trong hạn mức tháng.'],
   ['Tiền mua hộ','khi có người nhờ Vy mua giúp, Vy chuyển phần tiền cần giữ sang MB rồi gắn tag Mua hộ ở khoản chuyển đó (ghi mua gì, tiền từ khoản tiền vào nào). Phần mua hộ không tính vào thu, chi: khoản tiền vào chỉ còn phần dôi ra là Thực thu, khoản chi trả món hàng từ MB gắn tag Mua hộ cũng không vào (3) Thực chi, không vào hạn mức. Khoản chuyển MB có tag này cũng không tính là đã chuyển Tiết kiệm: kế hoạch Tiết kiệm 200.000 thì vẫn giữ lại đủ 200.000 cho tới khi Vy chuyển thật. Bảng (1)…(5) có dòng ± Tiền mua hộ = nhận để mua hộ − đã trả trong tháng, để (1) + (2) − (3) − (4) − (5) ± mua hộ vẫn khớp số dư cuối tháng. Ví dụ: nhận 500.000, chuyển MB giữ 120.000 + 370.000 → Thực thu Thu khác 10.000, dòng ± Tiền mua hộ +490.000; tháng sau trả món 120.000 từ MB → ± −120.000, Thực chi không đổi. MB xổ Đang giữ theo mục đích ghi món cần giữ; món trả xong chỉ còn ghi ở tháng trả.'],
   ['Sửa, xóa, thêm khoản cố định','ở Tình hình thực hiện › Chi phí cố định, Vy bấm một khoản để sửa hoặc xóa. Số mới chỉ áp từ tháng đang mở, tháng đã qua giữ số cũ. Xóa thì tháng này giữ phần đã trả, từ tháng sau không còn khoản đó. Ngân sách tháng này đã chốt thì khung giữ số lúc chốt, phần chênh ghi ở Phát sinh sau khi chốt: sửa giảm thì cộng, sửa tăng thì trừ, xóa thì cộng phần chưa trả, thêm khoản mới thì trừ số tiền khoản đó. Ví dụ: khoản 300.000 sửa còn 298.800 → +1.200; xóa khoản 1.000.000 đã trả 600.000 → +400.000; thêm khoản 200.000 → −200.000. Chưa chốt ngân sách thì sửa thẳng, không có Phát sinh.'],
   ['Đổi nguồn một khoản chuyển đã lưu','mở giao dịch ở tab Giao dịch, chọn lại Từ nguồn / Sang nguồn. Số dư hai nguồn tự tính lại; ngày, giờ, số tiền giữ nguyên. Ví dụ: 500.000 đang ghi Ví MoMo → BIDV, đổi Từ nguồn thành MB → Ví MoMo cộng lại 500.000, MB trừ 500.000, BIDV không đổi. Khoản chi hay thu thật ra là chuyển nguồn thì bấm vào nhóm, chọn mục "Chuyển giữa các nguồn". Đụng tháng đã chốt thì app hỏi lại.'],
   ['Đổi nhóm khoản cố định','bấm vào hạng mục của khoản đó trong Chi phí cố định. Chỉ áp dụng từ tháng đang mở; các tháng trước vẫn tính theo nhóm cũ, nên số các tháng đã qua không đổi. Ví dụ: Học phí bơi 400.000 chuyển từ Làm đẹp sang Sức khỏe ngày 07/12 → tháng 10, 11 vẫn là cố định của Làm đẹp; từ tháng 12 khoản bơi ghi ở Sức khỏe được tự nhận là đã trả, Làm đẹp thôi giữ chỗ 400.000.'],
   ['Ứng trước','Vy trả trước cho người khác (Cho mượn › Ứng trước). Lúc ghi chỉ đánh dấu "chờ nhận lại", chưa cần biết người ta trả bằng gì. Trong lúc chờ, khoản này nằm ở (4) Tiền cho vay ròng, không vào Thực chi. Nhận lại tiền mặt thì bấm "Ghi nhận lại tiền mặt" trên khoản ứng; nhận chuyển khoản thì gắn lúc nhập.'],
   ['Nhận lại cho nhiều khoản ứng','một lần nhận chọn được nhiều khoản ứng. Tiền trả cho khoản ứng CŨ TRƯỚC. Ví dụ: ứng A 200.000 (05/11), B 150.000 (08/11), nhận 300.000 → A đủ 200.000, B nhận 100.000, còn chờ 50.000. Nhận nhiều hơn tổng số còn chờ thì Vy bấm "Thu khác", phần dư thành một dòng Thu khác riêng.'],
   ['Không nhận lại khoản ứng','bấm lời nhắc → "Không nhận lại nữa" → chọn nhóm. Phần còn chờ thành chi phí của tháng Vy bấm xác nhận: (4) giảm, (3) Thực chi tăng đúng số đó, số dư không đổi (không có đồng tiền thật nào đi). Tháng đã chốt sổ giữ nguyên số. "Vẫn chờ nhận" thì tắt nhắc 3 ngày.'],
   ['Học quy tắc','chỉ học từ giao dịch có mã đối tác rõ ràng. Quét QR và nạp ví không bao giờ được học. Quy tắc chỉ dùng khi A.I để trống mã nhóm. Vy đổi một giao dịch sang nhóm khác cùng loại chi / thu với quy tắc đang có thì app gỡ quy tắc đó và đưa tài khoản vào "Dùng nhiều việc": từ đó không tự xếp nhóm nữa, Vy bấm "Cho học lại" trong Cài đặt nếu muốn. Chỉ đổi mục con trong cùng nhóm thì app học đè như cũ.'],
   ['Mục tiêu đổi sau khi chốt ngân sách','khung đã chốt giữ nguyên mức góp lúc chốt (mục tiêu đã xóa hiện mờ, gạch ngang), phần đổi nằm ở Phát sinh sau khi chốt. Khi Phát sinh cộng lại bằng 0 thì có nút Cập nhật vào ngân sách: khung đổi sang số hiện tại, Tiết kiệm và hạn mức các nhóm giữ nguyên. Xóa mục tiêu: cộng lại phần chưa góp. Thêm khoản chi biết trước: trừ đúng số dành riêng. Sửa mức góp: trừ phần tăng, cộng phần giảm. Ví dụ: xóa mục tiêu 1.000.000 đã góp 300.000 → +700.000; thêm khoản chi biết trước 200.000 → −200.000.'],
   ['Mục tiêu hay khoản chi biết trước','chung một nút Thêm, app tự nhận diện theo tháng cần đủ tiền. Cần đủ ngay trong tháng này là khoản chi biết trước: giữ riêng cả số tiền trong tháng, nằm ở Nợ và chi phí cố định còn phải chi. Từ tháng sau trở đi, hoặc không ghi tháng, là mục tiêu: góp dần nhiều tháng, nằm ở Cần để dành. Thêm khoản chi biết trước sau khi chốt ngân sách thì ghi ở Phát sinh sau khi chốt, và chỉ tính giao dịch ghi sau lúc thêm. Ví dụ: 300.000 cần trong tháng này → chi biết trước 300.000; 900.000 cần sau hai tháng → mục tiêu, 3 tháng × 300.000.'],
   ['Phải bù tiền quỹ phòng','tiền quỹ giữ hộ từ trước tháng này mà Vy đã tiêu vào, tới hẹn phải bù. = tiền quỹ chưa chuyển − tiền quỹ nhận trong tháng (trừ phần đã trả lại). Tiền nhận trong tháng thì chuyển thẳng qua, không phải bù. App báo để Vy xác nhận; xác nhận xong thì thành khoản chi biết trước và ghi ở Phát sinh sau khi chốt. Tiền quỹ chỉ trừ một lần: phần bù nằm ở khoản chi biết trước, phần nhận trong tháng nằm ở Chuyển quỹ phòng. Ví dụ: chưa chuyển 1.000.000, nhận trong tháng 500.000 → phải bù 500.000.'],
   ['Chia khoản chuyển vào ZaloPay','một lần chuyển vào ZaloPay vẫn là một giao dịch (khớp một dòng sao kê), Vy chia ra các phần: Tiền quỹ (tiền người góp Vy chuyển qua), Vy góp quỹ phòng (phần Vy tự góp, vào Thực chi), Tiền của Vy (ghi để làm gì). Tổng các phần phải bằng số chuyển. Ví dụ: chuyển 1.900.000 = Tiền quỹ 1.600.000 + Vy góp 300.000. Chia không làm đổi số dư.'],
   ['Tiền của Vy ở ZaloPay','ZaloPay để tiền quỹ, nhưng có thể có tiền của Vy: lần chuyển vào Vy ghi là tiền của mình (kèm để làm gì), tiền lãi ghi lúc đối chiếu, khoản thu khác. Vy chi từ ZaloPay như giao dịch thường và chọn "Tiền này là" mục nào. Tiền của Vy = các khoản đó cộng lại − phần Vy đã chi. Phần quỹ ở ZaloPay = số dư ZaloPay − tiền của Vy; nhiều hơn Tổng tiền quỹ NET thì báo dư để Vy ghi là tiền góp hay tiền của Vy, ít hơn thì là chưa chuyển. Vy tiêu quá phần của mình là tiêu vào tiền quỹ, phần đó thành chưa chuyển. Tiền lãi vào Thực thu nhưng không cộng vào số được chi cho tới khi rút về ba nguồn. Ví dụ: ZaloPay 2.158.500, tiền của Vy 500.000 + lãi 8.500 − 300.000 đã chi = 208.500 → quỹ ở ZaloPay 1.950.000, bằng NET 1.950.000 là khớp.'],
   ['Phần Vy góp quỹ phòng','tiền Vy tự góp cho quỹ thì thêm một khoản tên "Góp quỹ phòng". Đóng trong tháng này thì là khoản chi biết trước, góp nhiều tháng thì là mục tiêu. Dù là loại nào cũng không cộng vào Chuyển quỹ phòng (chỉ là tiền giữ hộ người khác). Lúc chuyển sang ZaloPay thì chuyển chung: phần giữ hộ là chuyển chỗ, phần Vy góp tính vào Thực chi, không trừ hạn mức nhóm. Ví dụ: giữ hộ 1.000.000, Vy góp 300.000 → chuyển 1.300.000, Thực chi thêm 300.000. Khi xổ ZaloPay chỉ thấy lần chuyển 1.300.000, không có dòng thu / chi 300.000 riêng; tên Vy nằm trong danh sách góp quỹ như mọi người.'],
   ['Chuyển quỹ phòng trong khung ngân sách','tiền quỹ giữ hộ từ trước tháng này, phải chuyển trong tháng, được trừ trước khi ra Khả dụng để chia. = đang giữ chưa chuyển − nhận trong tháng + đã trả lại hoặc chi từ quỹ trong tháng + đã chuyển sang ZaloPay trong tháng. Tiền nhận trong tháng không trừ vì nó cũng không nằm trong Thu nhập. Ví dụ: 1.000.000 − 600.000 + 100.000 + 0 = 500.000. Hẹn chuyển tháng sau thì không trừ.'],
   ['Ngày hẹn chuyển quỹ phòng','Vy đặt ngày phải chuyển tiền quỹ sang ZaloPay ở dải quỹ phòng đầu Tổng quan. Hẹn trong tháng này, hoặc chưa hẹn ngày, thì toàn bộ tiền quỹ chưa chuyển được trừ khỏi tiền thật còn tiêu được, thành mục Chuyển quỹ phòng trong Xem chi tiết. Hẹn tháng sau thì tháng này chưa trừ. Chuyển hết thì ngày hẹn tự bỏ.'],
   ['Phát sinh sau khi chốt ngân sách','khung đã chốt giữ nguyên số lúc chốt. Khoản nào ghi vào sổ sau giờ chốt thì nằm ở đây: lương thật − lương ước, thưởng và thu khác, thu nợ, cho mượn thêm, nợ đến hạn, phần dư khoản chi biết trước. Thu nợ về trước thì lấp phần Vy đã hẹn thu lúc chốt, phần sau mới là phát sinh. Vay rồi trả trong cùng tháng thì ghi cả hai chiều nên cộng lại bằng 0. Tổng dương thì chờ Vy phân bổ: bù vào nhóm vượt hạn mức, còn lại đẩy vào Tiết kiệm, rồi chốt lại với ngày giờ mới; chưa phân bổ thì giữ riêng, chưa được chi, hết tháng tự tính vào Tiết kiệm. Tổng âm thì trừ vào Tiết kiệm. Ví dụ: Tiết kiệm lúc chốt 250.000, phát sinh 550.000, bù nhóm vượt 130.000 → Tiết kiệm 670.000.'],
   ['Lập ngân sách ở tab Ngân sách','cùng khung bốn bước Góp → Khấu trừ → Hạn mức → Chốt như lúc chốt sổ, cùng một bản nháp. Đã chốt thì chỉ đọc; muốn đổi hạn mức, thu nhập kế hoạch hay khoản góp thì bấm "Lập lại ngân sách". Phần còn lại sau hạn mức luôn thành Tiết kiệm của tháng.'],
   ['Tháng đã chốt sổ','chỉ xem: chỉ Tổng quan dùng được, các tab dưới khóa. Vẫn đối chiếu lại, ghi nhận lần chốt mới và quay về lần chốt cũ được. Tháng đã qua mà chưa chốt sổ thì vẫn sửa bình thường.']
  ];
  return `<h2>Cách app tính các con số</h2>
    <div class="stack-note"><span>Ghi lại để sau này Vy đọc số nào cũng biết nó từ đâu ra.</span></div>
    <div class="sp"></div><div class="panel">`
    +R.map(([k,v])=>`<div style="padding:12px 14px;border-bottom:1px solid var(--line-2)">
      <div class="src-n">${k}</div><div class="src-m" style="margin-top:4px;line-height:1.5">${v}</div></div>`).join('')
    +`</div><div class="sp"></div><button class="btn ghost" onclick="go('set')">Quay lại Cài đặt</button>`;
}

function vSet(){
  const ab=(DB.opts&&DB.opts.ab)||'off', ds=daysSinceBackup(), rules=Object.entries(DB.rules), nhieu=Object.keys(DB.nhieuViec||{});
  let h=(GG_ID?`<div id="gg-khoi">${khoiGG()}</div>`:'')+`<h2>Bắt đầu theo dõi</h2><div class="panel"><div class="row bd-row"><label>Bắt đầu theo dõi từ</label>
    <span><span class="bd-v">${DB.batDau?vnd(DB.batDau).slice(0,6)+DB.batDau.slice(0,4):'chưa đặt'}</span>
    <button class="chk-btn" onclick="moBatDau()">Sửa</button></span></div></div>`;
  h+=`<h2>Số dư ban đầu</h2>
    <div class="stack-note"><span>Số tiền có trong mỗi nguồn ngay trước giao dịch đầu tiên ghi vào sổ. Điền một lần rồi thôi.</span></div>
    <div class="sp"></div><div class="panel">`;
  SRC.forEach((s,i)=>{if(s.de&&!(SRC[i-1]||{}).de)h+='<div class="nde-nhom">Tiền để dành</div>'; h+=`<div class="row"><label>${s.n}</label>
    <input inputmode="text" value="${DB.opens[s.id]?money(DB.opens[s.id]):''}" placeholder="0" onchange="setOpen('${s.id}',this.value)"></div>`;});
  h+=`</div>`;

  h+=`<h2>Ngân sách</h2>
    <div class="empty" style="text-align:left">Thu nhập, khoản cố định và hạn mức đã chuyển sang tab <b>Ngân sách</b> ở thanh dưới.
    <div class="sp"></div><button class="btn ghost" onclick="go('budget')">Mở tab Ngân sách</button></div>`;

  /* thu gọn mặc định, Vy bấm mới xổ ra (Vy 24/11/2026) */
  h+=`<div class="panel" style="margin-top:18px"><button class="fold" style="margin:0;border:0" onclick="toggle('qtac')">
      <span>Quy tắc đã học <small style="color:var(--ink-3);font-weight:500">${rules.length}</small></span>
      <span class="xomui" data-mui="qtac" data-a="▴" data-b="▾">${open.qtac?'▴':'▾'}</span></button>
    <div class="xow" data-xo="qtac" data-open="${open.qtac?1:0}">`
    +(rules.length
      ? rules.map(([k,v])=>`<div class="row"><label style="font-size:13.5px">${esc(k.startsWith('p:')?'TK '+k.slice(2):k.slice(2))} → ${esc(labelOf(v))}</label>
        <button style="background:none;border:0;color:var(--ink-3);font-size:13px" onclick="delRule('${esc(k)}')">Bỏ</button></div>`).join('')
      : `<div class="row"><label style="font-size:13px;color:var(--ink-3)">Sửa nhóm của một giao dịch có số tài khoản đối tác, app ghi nhớ để lần sau xếp đúng.</label></div>`)
    +(nhieu.length?`<div class="qt-nv">Dùng nhiều việc — không tự xếp nhóm <small>Vy từng đổi giao dịch của tài khoản này sang nhóm khác, nên app để trống cho Vy tự chọn.</small></div>`
      +nhieu.map(k=>`<div class="row"><label style="font-size:13.5px">${esc(k.startsWith('p:')?'TK '+k.slice(2):k.slice(2))}</label>
        <button style="background:none;border:0;color:var(--jade);font-size:13px;min-height:40px" onclick="hocLai('${esc(k)}')">Cho học lại</button></div>`).join(''):'')
    +`</div></div>`;

  const MODES=[['off','Tắt'],['share','Mở bảng chia sẻ'],['file','Tải file về máy']];
  h+=`<h2>Sao lưu</h2><div class="panel">
      ${ggCo()?'<div class="row gg-row"><label>Sau mỗi lần lưu giao dịch</label><span class="gg-em">Tự lưu lên Google Drive</span></div>'
        :`<div class="fld"><span>Sau mỗi lần lưu giao dịch</span>
      <select onchange="setAB(this.value)">${MODES.map(([v,n])=>`<option value="${v}" ${v===ab?'selected':''}>${n}</option>`).join('')}</select></div>`}
      <div class="row"><label style="font-size:13.5px;color:var(--ink-2)">${ggCo()?'File sao lưu':'Sao lưu'} gần nhất</label>
        <span style="font-size:13.5px;color:${!ggCo()&&(ds===null||ds>30)?'var(--amber)':'var(--ink-2)'}">${ds===null?'chưa lần nào':ds===0?'hôm nay':ds+' ngày trước'}</span></div>
    </div><div class="sp"></div>
    <button class="btn ghost" onclick="runBackup('${ab==='off'?'share':ab}')">Sao lưu ngay</button>
    <div class="sp"></div>
    <div class="panel"><div class="fld"><span>Khôi phục từ file sao lưu</span>
      <input type="file" accept=".json,application/json" onchange="restoreFile(this)"></div></div>
    <div class="sp"></div>
    <details><summary style="font-size:13px;color:var(--ink-3);padding:4px 0">Chép tay bản sao lưu</summary>
      <div class="sp"></div><textarea class="mono" rows="3" readonly onclick="this.select()">${esc(JSON.stringify(DB))}</textarea>
      <div class="sp"></div><textarea id="restore" rows="2" placeholder="Dán bản sao lưu vào đây"></textarea>
      <div class="sp"></div><button class="btn ghost" onclick="doRestore()">Khôi phục từ đoạn đã dán</button></details>`;

  const TH=[['auto','Theo máy'],['light','Luôn sáng'],['dark','Luôn tối']];
  const cur=(DB.opts&&DB.opts.theme)||'auto';
  h+=`<h2>Giao diện</h2><div class="panel"><div class="fld"><span>Nền sáng hay tối</span>
    <select onchange="setTheme(this.value)">${TH.map(([v,n])=>`<option value="${v}" ${v===cur?'selected':''}>${n}</option>`).join('')}</select></div></div>
    <div class="sp"></div><div class="stack-note"><span>Chọn "Theo máy" thì app đổi theo cài đặt điện thoại. Nếu bật tiết kiệm pin mà app không đổi, chọn thẳng "Luôn tối".</span></div>`;

  h+=`<h2>Cách tính</h2>
    <div class="empty" style="text-align:left">Toàn bộ công thức app đang dùng: số dư, nhịp tiêu, hạn mức, dự trù, chỉ số.
    <div class="sp"></div><button class="btn ghost" onclick="go('info')">Mở ghi chú cách tính</button></div>`;

  /* chỉ để nút Chép; nội dung câu lệnh thu gọn, bấm mới xem (Vy 24/11/2026) */
  h+=`<h2>Câu lệnh cho AI</h2>
    <button class="btn ghost" onclick="copyPrompt()">Chép câu lệnh</button>
    <div class="sp"></div><div class="panel"><button class="fold" style="margin:0;border:0" onclick="toggle('cauLenh')">
      <span>Xem câu lệnh</span><span class="xomui" data-mui="cauLenh" data-a="▴" data-b="▾">${open.cauLenh?'▴':'▾'}</span></button>
    <div class="xow" data-xo="cauLenh" data-open="${open.cauLenh?1:0}"><div style="padding:0 12px 12px">
      <textarea class="mono" rows="8" readonly onclick="this.select()">${esc(promptText())}</textarea></div></div></div>`;

  if(msg)h+=`<div class="${msgType==='ok'?'ok':'err'}">${esc(msg)}</div>`;
  const w=PAY();
  h+=`<h2>Lịch lương</h2><div class="panel" style="padding:12px 14px">
    <div class="cat-meta"><span>Kỳ 1</span><span style="color:var(--ink)">ngày ${w.k1[0]}–${w.k1[1]}</span></div>
    <div class="cat-meta" style="margin-top:5px"><span>Kỳ 2</span><span style="color:var(--ink)">ngày ${w.k2[0]}–${w.k2[1]}</span></div></div>
    <div class="sp"></div><button class="btn ghost" onclick="editPayDays()">Sửa lịch lương</button>
    <div class="sp"></div><div class="stack-note"><span>App dùng ranh giới ngày ${w.k2[0]} để tách giao dịch nhóm Lương thành hai kỳ, và dùng khoảng ngày để biết kỳ nào đã trễ.</span></div>
    <div class="sp"></div>`;
  h+=`<h2>Dữ liệu</h2><div class="empty" style="text-align:left">${DB.txns.length} giao dịch đang lưu.<br>
    <span style="font-size:12.5px;color:var(--ink-3)">Phiên bản ${VERSION} · lưu tại ${window.storage?'kho của Claude':'trình duyệt máy này'}</span></div>
    <div class="sp"></div>`;
  const nOK=Object.keys(DB.chainOK||{}).length;
  if(nOK)h+=`<div class="stack-note"><span>Đã xác nhận ${nOK} mốc số dư lệch, bỏ qua.
    <button style="background:none;border:0;padding:0;color:var(--jade);font-weight:600;font-size:12.5px;text-decoration:underline" onclick="chainReset()">Bỏ xác nhận</button></span></div>
    <div class="sp"></div>`;
  h+=`<button class="btn danger" onclick="wipe()">Xóa toàn bộ dữ liệu</button>`;
  return h;
}

/* ==================== hành động ==================== */
/* Thoi luong theo QUANG DUONG, khong co dinh: khoi cao thi chay lau hon mot chut
   nen van toc cam nhan gan nhu khong doi. Do la thu tao cam giac "muot". */
const XODUR=px=>Math.min(480,Math.max(210,Math.round(px*0.55+150)));
const XORA="cubic-bezier(.2,.8,.2,1)";    /* mo: giam toc deu, khong le the o cuoi */
const XOVAO="cubic-bezier(.4,0,.75,.2)";  /* dong: nhanh dan roi dut khoat */
var XODEM=0;
function xoBat(){ XODEM++; document.documentElement.classList.add("xo-chay"); }
function xoTat(){ if(--XODEM<=0){ XODEM=0;
  document.documentElement.classList.remove("xo-chay"); } }
function xoMui(id,mo){
  var m=document.querySelectorAll('.xomui[data-mui="'+id+'"]');
  for(var i=0;i<m.length;i++)m[i].textContent=m[i].getAttribute(mo?"data-a":"data-b");
}
function xoXong(el,d,xong){
  var roi=false;
  var het=function(){ if(roi)return; roi=true;
    el.removeEventListener("transitionend",tr); xoTat(); xong(); };
  var tr=function(e){ if(e.propertyName==="height")het(); };
  el.addEventListener("transitionend",tr); setTimeout(het,d+140);
}
/* Khong con render() truoc khi chay. Than khoi da nam san trong trang,
   bam chi doi chieu cao — trinh duyet khong phai dung lai ca man hinh.
   Chi ve lai MOT lan SAU khi chuyen dong xong, de cap nhat mui ten. */
function toggle(id,xong){
  var el=document.querySelector('[data-xo="'+id+'"]');
  if(!el){ open[id]=!open[id]; render(); return; }
  if(el.classList.contains("chay"))return;
  var mo=el.getAttribute("data-open")==="1";
  open[id]=!mo;
  xoMui(id,!mo);
  var tg=document.querySelector('[data-tg="'+id+'"]'); if(tg)tg.setAttribute('aria-expanded',!mo?'true':'false');
  xoBat();
  if(mo){
    var h0=el.scrollHeight, d0=Math.round(XODUR(h0)*0.82);
    el.style.transition="none"; el.style.height=h0+"px";
    el.getBoundingClientRect();
    el.classList.add("an","chay");
    el.style.transition="height "+d0+"ms "+XOVAO;
    el.style.height="0px";
    xoXong(el,d0,function(){
      el.setAttribute("data-open","0");
      el.classList.remove("an","chay");
      el.style.transition=""; el.style.height=""; if(xong)xong();
    });
  }else{
    el.setAttribute("data-open","1");
    el.style.transition="none"; el.style.height="auto";
    var h1=el.scrollHeight, d1=XODUR(h1);
    el.classList.add("an","chay");
    el.style.height="0px";
    el.getBoundingClientRect();
    el.style.transition="height "+d1+"ms "+XORA;
    el.style.height=h1+"px";
    el.classList.remove("an");
    xoXong(el,d1,function(){
      el.classList.remove("chay");
      el.style.transition=""; el.style.height=""; if(xong)xong();
    });
  }
}
function toggleRoll(g){DB.roll=DB.roll||{};if(DB.roll[g])delete DB.roll[g];else DB.roll[g]=1;save();render()}
function zoomIn(id){open.zoom=id;render()}
function zoomOut(){open.zoom=null;render()}
let filterCode='';
function seeList(code){filterCode=code;go('list');}
function pickTx(code){
  const g=groupOf(code);
  /* chạm ô nhóm lớn: nếu nhóm có mục con và đang ở mức nhóm thì mở giao dịch cả nhóm */
  open.txCode=open.txCode===code?'':code; render();
}
/* xổ bản đồ khối xuống cấp 2 */
function askZoom(){
  const first=coCau(cursor).nhom.find(([id])=>groupOf(id).subs.length);
  if(first){open.zoom=first[0];open.txCode='';render();}
}
function clearFilter(){filterCode='';render();}
/* ---- khoản nợ ---- */
/* ---- Nhập khoản nợ ngay trong trang, không còn hộp thoại ----
   nF: form đang mở — {m:'moi',k:'cho'|'no'} · {m:'sua',id} · {m:'thu',id}. Chỉ một form mở một lúc.
   Giá trị đọc thẳng từ ô lúc bấm Lưu, nên đổi lựa chọn trong form không cần vẽ lại trang. */
let nF=null;
/* báo lỗi ngay trong form, KHÔNG vẽ lại trang — vẽ lại thì mất hết chữ Vy vừa gõ */
function loiO(id,t){const e=document.getElementById(id);if(!e){flash(t,'err');return;}e.textContent=t;e.hidden=false;}
const nfLoi=t=>loiO('nf-loi',t);
function moNo(m,x){nF=m==='moi'?{m,k:x}:{m,id:x};msg='';render();
  setTimeout(()=>{const el=document.querySelector('.nform input');if(el&&m!=='thu')el.focus();},0);}
function dongNo(){nF=null;render();}
/* nút gạt: ghi lựa chọn vào data-v của khung, bật/tắt các phần có data-when="khung:giá trị" */
function segChon(b){
  const p=b.parentElement, f=p.closest('.nform')||document;
  p.dataset.v=b.dataset.v; [...p.children].forEach(x=>x.classList.toggle('on',x===b));
  f.querySelectorAll('[data-when^="'+p.id+':"]').forEach(e=>{e.hidden=e.dataset.when!==p.id+':'+b.dataset.v;});
}
const nfv=id=>{const e=document.getElementById(id);return e?e.value:'';};
/* tạo khoản nợ từ một giao dịch Đi vay / Cho mượn — dùng chung cho dán từ AI và ghi tay.
   ng: khóa người Vy chọn ("cho|Chị Lan") → khoản mới thuộc người đó. */
function noTuGD(t,han,ng){
  const g=groupOf(t.c).id;
  if(t.c==='muon_ung')return null;
  if(!((g==='divay'&&t.t==='thu')||(g==='muon'&&t.t==='chi')))return null;
  const d={id:'d'+Date.now()+Math.random().toString(36).slice(2,6),
    name:cleanName(t.n), kind:g==='divay'?'no':'cho', mode:'canhan', principal:t.a, start:t.d};
  if(ng&&ng.split('|')[0]===d.kind){const cu=(DB.debts||[]).find(x=>ngKhoa(x)===ng); if(cu)d.nguoi=ngOf(cu);}
  if(!han&&d.nguoi){const cu=(DB.debts||[]).find(x=>ngKhoa(x)===ng&&x.due&&!debtInfo(x).done); if(cu)han=cu.due;}
  if(han)d.due=han;
  DB.debts.push(d); return d;
}
/* giao dịch là gì đối với sổ nợ: tạo khoản mới (Cho mượn / Đi vay) hay trả / thu (Thu nợ / Trả nợ) */
function loaiNg(t){
  const g=t.c?groupOf(t.c).id:'';
  if(t.c==='muon_ung'||t.c==='thuno_ung')return null;   /* ứng trước không vào sổ Nợ */
  if(g==='muon'&&t.t==='chi')return {kind:'cho',moi:1,nhan:'Ghi vào khoản của ai?'};
  if(g==='thuno'&&t.t==='thu')return {kind:'cho',moi:0,nhan:'Thu về từ ai?'};
  if(g==='divay'&&t.t==='thu')return {kind:'no',moi:1,nhan:'Vay của ai?'};
  if(g==='trano'&&t.t==='chi')return {kind:'no',moi:0,nhan:'Trả cho ai?'};
  return null;
}
/* lần trả / thu Vy đã chọn người → gắn vào khoản còn dở cũ nhất của người đó (phanBo chia tiếp nếu dư) */
function ganNg(t,ng){
  const l=loaiNg(t); if(!ng||!l||l.moi||ng.split('|')[0]!==l.kind)return;
  const ds=(DB.debts||[]).filter(x=>ngKhoa(x)===ng).sort((a,b)=>(a.start||'').localeCompare(b.start||''));
  const d=ds.find(x=>!debtInfo(x).done)||ds[ds.length-1]; if(d)t.debt=d.id;
}
/* ---- Thu về nhiều hơn số người đó còn nợ (Vy duyệt phác thảo đợt 6, 09/11/2026) ----
   Ví dụ: còn nợ 2.500.000 mà chuyển về 3.500.000 — 1.000.000 là nhờ rút tiền mặt.
   Phần dư không phải tiền trả nợ: hỏi Vy là nhờ rút tiền mặt, thu khác, hay đúng là trả nợ hết. */
/* dòng đang xem lại ở tab Nhập: phần dư so với số còn chờ thu của người Vy chọn */
function duCho(t){
  if(t.t!=='thu'||!t.ng||!t.c||groupOf(t.c).id!=='thuno'||t.ng.split('|')[0]!=='cho')return 0;
  const p=nguoiNo().find(q=>q.khoa===t.ng); return p&&t.a>p.left?t.a-p.left:0;
}
/* khoản đã lưu: tổng đã thu của người đó vượt tổng đã cho mượn → lần thu muộn nhất gánh phần dư */
function duDaLuu(t){
  if(t.t!=='thu'||t.duOK||!t.c||groupOf(t.c).id!=='thuno')return 0;
  const id=debtLinks()[String(t.id)], d=id&&(DB.debts||[]).find(x=>x.id===id); if(!d||d.kind!=='cho')return 0;
  const ds=DB.debts.filter(x=>ngKhoa(x)===ngKhoa(d)), tong=ds.reduce((s,x)=>s+debtInfo(x).total,0);
  const gd=ds.flatMap(x=>debtTxns(x.id)), thu=gd.reduce((s,x)=>s+x.a,0); if(thu<=tong)return 0;
  const cuoi=gd.slice().sort((a,b)=>(a.d+' '+(a.tm||'')).localeCompare(b.d+' '+(b.tm||''))).pop();
  return cuoi===t?Math.min(t.a,thu-tong):0;
}
/* tách thành [thu nợ phần còn nợ, phần dư]. Hai dòng chung sg, cùng giờ và số dư ngân hàng,
   để chuỗi đối chiếu BIDV vẫn thấy đúng một lần nhận 3.500.000 */
function tachDu(t,du,cach){
  const sg=t.sg||maSg('du'), a=Object.assign({},t,{a:t.a-du,sg});
  const b={d:t.d,a:du,n:t.n+(cach==='doi'?' · nhờ rút tiền mặt':' · phần dư'),sg};
  if(t.id)b.id=idMoi();
  if(t.tm)b.tm=t.tm; if(t.b)b.b=t.b; if(t.n0)b.n0=t.n0;
  if(cach==='doi'){b.t='mv';b.s='tm';b.s2=t.s||'bidv';b.doi=1;}
  else{b.t='thu';b.s=t.s||'bidv';b.c='tkhac';}
  delete a.duC; return [a,b];
}
/* hộp hỏi phần dư — dùng chung cho tab Nhập và tab Giao dịch.
   fn = phần đầu lời gọi, ví dụ "duChonP(3," hay "duChonL(" — nút ghép thêm "'doi')". */
function khoiDu(ten,con,du,chon,fn,nutTach){
  const n=(v,nhan)=>`<button class="${chon===v?'on':''}" onclick="event.stopPropagation();${fn}'${v}')">${nhan}</button>`;
  return `<div class="du-hop" onclick="event.stopPropagation()">${esc(ten)} chỉ còn nợ <b>${money(con)}</b>. Phần dư <b>${money(du)}</b> là gì?
    <div class="du-nut">${n('doi','Nhờ rút tiền mặt')}${n('khac','Thu khác')}${n('no','Đúng, thu hết là trả nợ')}</div>
    ${chon==='doi'||chon==='khac'?`<div class="du-tach"><div class="du-r"><span>Thu nợ · ${esc(ten)}</span><b class="du-vao">+${money(con)}</b></div>
      <div class="du-r"><span>${chon==='doi'?'Đổi tiền mặt · vào BIDV, đưa ra tiền mặt':'Thu khác'}</span><b class="${chon==='doi'?'du-mv':'du-vao'}">${chon==='doi'?'':'+'}${money(du)}</b></div>
      ${nutTach?'':`<div class="du-ghi">Lưu sẽ thành 2 dòng.${chon==='doi'?' BIDV vẫn nhận đủ '+money(con+du)+', Tiền mặt bớt '+money(du)+'.':''}</div>`}</div>`:''}
    ${nutTach&&chon?`<button class="btn du-btn" onclick="event.stopPropagation();${nutTach}">${chon==='no'?'Giữ nguyên, thôi hỏi':'Tách thành 2 dòng'}</button>`:''}</div>`;
}
const needDu=t=>t.keep&&duCho(t)>0&&!t.duC;
function duChonP(i,v){pending[i].duC=v;render();}
let duMo=null;   /* tab Giao dịch: {id, c} — khoản đang mở hộp tách phần dư */
function duMoL(id){duMo=duMo&&duMo.id===id?null:{id,c:''};render();}
function duChonL(v){if(duMo)duMo.c=v;render();}
function duTachL(){
  const t=duMo&&DB.txns.find(x=>String(x.id)===duMo.id); if(!t)return;
  const c=duMo.c, du=duDaLuu(t); if(!du)return;
  if(c==='no'){t.duOK=1; duMo=null; save(); flash('Đã giữ nguyên, cả '+money(t.a)+' là trả nợ.','ok'); return;}
  const [a,b]=tachDu(t,du,c);
  hoiChot({bo:[t],them:[a,b]},()=>{DB.txns=DB.txns.filter(x=>x!==t).concat([a,b]); _dl=null; duMo=null; save();
    flash('Đã tách: thu nợ '+money(a.a)+' · '+(c==='doi'?'đổi tiền mặt ':'thu khác ')+money(b.a)+'.','ok');});
}
/* các nút chọn người cho một dòng đang xem lại ở tab Nhập (Vy duyệt phác thảo 17/10/2026) */
function khoiChonNg(t,i){
  const l=t.qn?null:loaiNg(t); if(!l)return '';
  if(t.ng===undefined)t.ng=doanNguoi(t,l.kind);
  const ds=nguoiNo().filter(p=>p.kind===l.kind&&(!p.done||p.khoa===t.ng));
  if(!ds.length&&!l.moi)return '';
  const nut=(on,fn,ten,phu)=>`<button class="${on?'on':''}" onclick="${fn}">${ten} <small>${phu}</small></button>`;
  return `<div class="dt-hop"><b>${l.nhan}</b><div class="dt-chon">`
    +ds.map(p=>{const j=NGK.push(p.khoa)-1;
      return nut(t.ng===p.khoa,`chonNgP(${i},${j})`,esc(p.ten),(l.kind==='cho'?'đang chờ thu ':'đang nợ ')+money(p.left)
        +(!l.moi&&t.ng===p.khoa?' → còn '+money(Math.max(0,p.left-t.a)):''));}).join('')
    +(l.moi?nut(!t.ng,`chonNgP(${i},-1)`,'+ Người mới','tên lấy từ nội dung'):'')
    +'</div></div>';
}
/* đổi một dòng thu / chi thành đổi tiền mặt, và đổi lại */
function doiTMP(i){const t=pending[i]; if(!t||t.t==='mv')return; const s0=t.s||'bidv';
  t.t0=t.t; t.c0=t.c; if(t.t==='thu'){t.s='tm';t.s2=s0;}else{t.s=s0;t.s2='tm';}
  t.t='mv'; t.doi=1; t.decided=1; t.c=''; delete t.ng; render();}
function ungTMP(i){const t=pending[i]; if(!t||t.t!=='chi')return; t.cUng=t.c; t.c='muon_ung'; render();}
function boUngTMP(i){const t=pending[i]; if(!t)return; t.c=t.cUng&&t.cUng!=='muon_ung'?t.cUng:''; delete t.cUng; render();}
function boDoiP(i){const t=pending[i]; if(!t||!t.doi)return; const bank=t.s==='tm'?t.s2:t.s;
  t.t=t.t0||(t.s==='tm'?'thu':'chi'); t.s=bank; delete t.s2; t.c=t.c0||''; delete t.doi; delete t.t0; delete t.c0; render();}
function chonNgP(i,j){pending[i].ng=j<0?'':NGK[j];render();}
function luuNoMoi(){
  const k=nF.k, nm=nfv('nf-ten').trim(), a=parseAmt(nfv('nf-tien'));
  if(!nm){nfLoi('Chưa ghi tên người hoặc tên món.');return;}
  if(!a||isNaN(a)){nfLoi('Số tiền chưa hợp lệ.');return;}
  const gop=k==='no'&&(document.getElementById('nf-cach')||{dataset:{}}).dataset.v==='gop';
  const d={id:'d'+Date.now()+Math.random().toString(36).slice(2,6),name:nm.slice(0,40),kind:k,mode:gop?'gop':'canhan',principal:a,start:iso(new Date())};
  if(gop){
    d.periods=parseInt(nfv('nf-ky'),10)||12;
    d.per=parseAmt(nfv('nf-kytien'))||Math.round(a/d.periods);
    const day=parseInt(nfv('nf-ngay'),10)||15;
    d.start=iso(new Date()).slice(0,8)+String(Math.min(28,Math.max(1,day))).padStart(2,'0');
  }else{
    const h=dtRead(nfv('nf-han'),'toi'); if(h===null){nfLoi('Ngày hẹn chưa đúng — gõ dạng dd/mm/yy.');return;}
    if(h)d.due=h;
  }
  DB.debts.push(d); nF=null; save(); flash('Đã thêm khoản "'+d.name+'".','ok');
}
function luuSuaNo(){
  const d=DB.debts.find(x=>x.id===nF.id); if(!d)return;
  const nm=nfv('nf-ten').trim(); if(nm)d.name=nm.slice(0,40);
  const g=parseAmt(nfv('nf-tien')); if(g&&!isNaN(g))d.principal=g;
  if(d.mode==='gop'){
    const p=parseInt(nfv('nf-ky'),10); if(p)d.periods=p;
    const per=parseAmt(nfv('nf-kytien')); if(per&&!isNaN(per))d.per=per;
    const day=parseInt(nfv('nf-ngay'),10);
    if(day)d.start=d.start.slice(0,8)+String(Math.min(28,Math.max(1,day))).padStart(2,'0');
  }else{
    const h=dtRead(nfv('nf-han'),'toi'); if(h===null){nfLoi('Ngày hẹn chưa đúng — gõ dạng dd/mm/yy.');return;}
    if(h)d.due=h; else delete d.due;
  }
  nF=null; save(); flash('Đã cập nhật.','ok');
}
/* điền ngày hẹn thẳng trên thẻ, cho khoản tạo tự động chưa có ngày */
function luuHan(id){
  const nfLoi=t=>loiO('loi-han-'+id,t);
  const d=DB.debts.find(x=>x.id===id); if(!d)return;
  const h=dtRead(nfv('han-'+id),'toi');
  if(!h){nfLoi(h===''?'Chưa gõ ngày.':'Ngày chưa đúng — gõ dạng dd/mm/yy.');return;}
  d.due=h; save(); flash('Đã đặt ngày hẹn '+vnd(h)+'.','ok');
}
/* các form vẽ trong thẻ nợ */
function formNo(d){
  const cho=(nF.m==='moi'?nF.k:d.kind)==='cho', gop=d&&d.mode==='gop';
  const F=(nhan,o)=>'<div class="nf"><label>'+nhan+'</label>'+o+'</div>';
  const IN=(id,v,them)=>'<input id="'+id+'" value="'+esc(v==null?'':v)+'" '+(them||'')+'>';
  const tien=(id,v,ph)=>IN(id,v?money(v):'','inputmode="numeric" placeholder="'+(ph||'0')+'" oninput="this.value=fmtTien(this.value)"');
  const han=(v)=>F(cho?'Ngày dự kiến thu':'Ngày dự kiến trả',dtInput('nf-han',v,'toi')+dtChips('nf-han'));
  const gopF=(p)=>'<div class="two2">'+F('Số kỳ (tháng)',IN('nf-ky',p.periods||12,'inputmode="numeric"'))
    +F('Ngày trả hằng tháng',IN('nf-ngay',p.day||25,'inputmode="numeric"'))+'</div>'
    +F('Mỗi kỳ trả',tien('nf-kytien',p.per,'để trống = chia đều'));
  const nut=(ten,fn)=>'<div class="err" id="nf-loi" hidden></div><div class="nf-btns"><button class="btn" onclick="'+fn+'()">'+ten+'</button>'
    +'<button class="btn ghost" onclick="dongNo()">Hủy</button></div>';
  let x='<div class="nform">';
  if(nF.m==='moi'){
    x+='<div class="nf-ttl">'+(cho?'Khoản cho mượn mới':'Khoản đi vay mới')+'</div>'
      +F('Tên người hoặc tên món',IN('nf-ten','','placeholder="VD: Chị Mai" autocomplete="off"'))
      +F('Số tiền',tien('nf-tien',0));
    if(!cho)x+=F('Cách trả','<div class="seg" id="nf-cach" data-v="1">'
        +'<button type="button" class="on" data-v="1" onclick="segChon(this)">Trả một lần</button>'
        +'<button type="button" data-v="gop" onclick="segChon(this)">Trả góp</button></div>')
      +'<div data-when="nf-cach:gop" hidden>'+gopF({})+'</div>';
    x+='<div'+(cho?'':' data-when="nf-cach:1"')+'>'+han('')+'</div>'+nut('Lưu khoản','luuNoMoi');
  }else if(nF.m==='sua'){
    x+=F('Tên người hoặc tên món',IN('nf-ten',d.name,'autocomplete="off"'))+F('Số tiền gốc',tien('nf-tien',d.principal));
    x+=gop?gopF({periods:d.periods,per:d.per,day:+String(d.start).slice(8,10)}):han(d.due||'');
    x+=nut('Lưu thay đổi','luuSuaNo');
  }else{
    const i=debtInfo(d);
    x+=F(cho?'Thu về bao nhiêu':'Trả bao nhiêu',tien('nf-a',i.nextAmt||i.left))
      +F(cho?'Tiền vào nguồn nào':'Trả từ nguồn nào','<div class="seg" id="nf-src" data-v="bidv">'
        +SRC_TIEU.map((s,k)=>'<button type="button" class="'+(k?'':'on')+'" data-v="'+s.id+'" onclick="segChon(this)">'+s.n+'</button>').join('')+'</div>')
      +F(cho?'Ngày thu':'Ngày trả',dtInput('nf-d',iso(new Date()),'qua'))
      +nut(cho?'Ghi thu hồi':'Ghi thanh toán','payDebt');
  }
  return x+'</div>';
}
/* gõ toàn số thì tự chấm hàng nghìn; gõ kiểu "1tr", "500k" thì để nguyên, parseAmt đọc được */
const fmtTien=v=>{v=String(v);if(!/^[\d.]*$/.test(v))return v;const d=v.replace(/\D/g,'');return d?money(+d):'';};
function delDebt(id){
  const d=DB.debts.find(x=>x.id===id);if(!d)return;
  if(!confirm('Xóa khoản "'+d.name+'"? Các giao dịch đã ghi vẫn giữ nguyên.'))return;
  DB.txns.forEach(t=>{if(t.debt===id)delete t.debt;});
  DB.debts=DB.debts.filter(x=>x.id!==id);save();render();
}
function payDebt(){
  const d=DB.debts.find(x=>x.id===nF.id);if(!d)return;
  const a=parseAmt(nfv('nf-a'));
  if(!a||isNaN(a)){nfLoi('Số tiền chưa hợp lệ.');return;}
  const s=(document.getElementById('nf-src')||{dataset:{}}).dataset.v||'bidv';
  const ngay=dtRead(nfv('nf-d'),'qua');
  if(!ngay){nfLoi('Ngày chưa đúng — gõ dạng dd/mm/yy.');return;}
  const o={id:idMoi(),d:ngay,a,
    t:d.kind==='cho'?'thu':'chi', c:d.kind==='cho'?'thuno':(d.mode==='gop'?'trano_gop':'trano_cn'),
    s, n:(d.kind==='cho'?'Thu về từ ':'Trả nợ ')+d.name, debt:d.id};
  hoiChot({them:[o]},()=>{nF=null; DB.txns.push(o); save(); flash('Đã ghi '+money(a)+'.','ok');});
}
function tog(i){pending[i].keep=!pending[i].keep;render()}
/* ngày hẹn cho dòng Cho mượn / Đi vay trong màn xem lại — lưu vào dòng chờ, KHÔNG vẽ lại */
function setHanP(i,v){const h=dtRead(v,'toi');if(h===null)return;if(h)pending[i].han=h;else delete pending[i].han;giuNhap();}
/* chọn hoặc bỏ chọn cả danh sách một lượt */
function togAll(v){pending.forEach(t=>{t.keep=!!v});render()}
function askSpend(i){const t=pending[i];t.t='chi';t.s='bidv';delete t.s2;t.decided=1;t.spend=true;t.c='';render()}
function askKeep(i){const t=pending[i];t.decided=1;render()}
function setName(i,v){const t=pending[i],s=String(v).trim().slice(0,60);
  if(s){t.n=s;t.named=true;}else{t.n=t.n0||t.n;t.named=false;}giuNhap();}
/* Học quy tắc (Vy duyệt 06/12/2026): đổi sang NHÓM KHÁC cùng loại chi/thu với quy tắc đang có nghĩa là tài khoản
   dùng nhiều việc (tài khoản mẹ: tiền ăn và cho mượn) → gỡ quy tắc, ghi vào DB.nhieuViec, từ đó không tự xếp nhóm nữa.
   Đổi mục con trong cùng nhóm, hoặc quy tắc cũ khác loại (thu ↔ chi), thì học đè như trước. */
function ruleKey(t){return t.p?'p:'+t.p:(!t.q&&!t.w)?'k:'+merchantKey(t.n0||t.n):'';}
function learn(t,code){
  const k=ruleKey(t); if(!code||!k||(DB.nhieuViec||{})[k])return;
  const cu=DB.rules[k], gc=cu&&groupOf(cu), gm=groupOf(code);
  if(gc&&gc.id!==gm.id&&gc.k===gm.k){
    delete DB.rules[k]; DB.nhieuViec=Object.assign({},DB.nhieuViec||{}); DB.nhieuViec[k]=1; return;
  }
  DB.rules[k]=code;
}
function hocLai(k){if(DB.nhieuViec){delete DB.nhieuViec[k];} save(); render();}
/* dòng đang chờ lưu thật ra là chuyển giữa các nguồn của Vy: chọn trong bảng nhóm, mục "Chuyển giữa các nguồn" (Vy duyệt 14/12/2026) */
const cnLoai=t=>t.t!=='mv'?t.t:(t.t0||((t.s2||'tm')==='bidv'?'thu':'chi'));          /* ảnh chụp là tiền vào hay tiền ra */
const cnNha=t=>t.t!=='mv'?(t.s||'bidv'):cnLoai(t)==='thu'?(t.s2||'tm'):(t.s||'bidv'); /* tài khoản của ảnh chụp */
const cnTen=t=>cnLoai(t)==='thu'?'Rút từ '+srcOf(t.s||'bidv').n:'Chuyển sang '+srcOf(t.s2||'tm').n;
function cnDat(t,ng){const l=cnLoai(t), nha=cnNha(t); if(t.t!=='mv')t.c0=t.c; t.t0=l; t.t='mv'; t.decided=1; t.c=''; delete t.doi; delete t.ng;
  if(l==='thu'){t.s=ng;t.s2=nha;}else{t.s=nha;t.s2=ng;} if(!mtDs(t).some(g=>g.id===t.mt))delete t.mt;}
function setCat(i,v){const t=pending[i];
  if(String(v).slice(0,3)==='mv_'){cnDat(t,v.slice(3));save();render();return;}
  if(t.t==='mv'){const l=cnLoai(t), nha=cnNha(t); t.t=l; t.s=nha; delete t.s2; delete t.t0; delete t.c0; delete t.doi;}
  t.c=v; if(t.mt&&!mtDs(t).some(g=>g.id===t.mt))delete t.mt; if(!t.mt)learn(t,v);save();render()}
/* mục Sinh nhật: ghi sinh nhật của ai (Vy 24/11/2026) — để tổng kết năm biết đã mừng ai, bao nhiêu */
function setAiP(i,v){const t=pending[i],s=String(v).trim().slice(0,40); if(s)t.ai=s; else delete t.ai;giuNhap();}
function setAi(id,v){const t=DB.txns.find(x=>String(x.id)===id); if(!t)return;
  const s=String(v).trim().slice(0,40); if(s)t.ai=s; else delete t.ai; save(); render();}
function reCat(id,v){const t=DB.txns.find(x=>String(x.id)===id);if(!t)return;t.c=v;if(t.mt&&!mtDs(t).some(g=>g.id===t.mt))delete t.mt;if(!t.mt)learn(t,v);save();render()}
/* dòng CHI đã lưu thực ra là rút tiền mặt (ung=0) hoặc ứng trước rồi nhận lại tiền mặt (ung=1)
   → chuyển nguồn BIDV/Ví → Tiền mặt, giữ giờ và số dư ngân hàng (Vy duyệt phác thảo đợt 7, 24/11/2026).
   Bỏ luôn quy tắc nhóm đã học từ dòng này để lần sau không ghi sai lại. */
const coRut=t=>t.t==='chi'&&(t.s||'bidv')!=='tm'&&!['muon','trano'].includes(groupOf(t.c).id);
function doiRut(id,ung){
  const t=DB.txns.find(x=>String(x.id)===id); if(!t||!coRut(t))return;
  const moi=Object.assign({},t,{t:'mv',s:t.s||'bidv',s2:'tm'}); delete moi.c; if(ung)moi.doi=1;
  hoiChot({bo:[t],them:[moi]},()=>{
    const cu=t.c, kp='p:'+t.p, kk='k:'+merchantKey(t.n0||t.n);
    if(t.p&&DB.rules[kp]===cu)delete DB.rules[kp];
    if(DB.rules[kk]===cu)delete DB.rules[kk];
    DB.txns=DB.txns.map(x=>x===t?moi:x); rowOpen=''; save();
    flash((ung?'Đã ghi là ứng trước, nhận lại tiền mặt: ':'Đã ghi là rút tiền mặt: ')+srcOf(moi.s).n+' → Tiền mặt '+money(moi.a)+'.','ok');});
}
/* dòng thuộc cặp "không nhận lại khoản ứng" thì xóa luôn dòng đi kèm (chung sg) — để riêng một dòng là lệch số */
const kemXoa=t=>t&&t.xoa&&t.sg?DB.txns.filter(x=>x.xoa&&x.sg===t.sg):t?[t]:[];
function del(id){const t=DB.txns.find(x=>String(x.id)===id), bo=kemXoa(t), ids=new Set(bo.map(x=>String(x.id)));
  hoiChot({bo,them:[]},()=>{DB.txns=DB.txns.filter(x=>!ids.has(String(x.id)));save();render();});}
/* khoản chi đã lưu thực ra là ứng trước: chỉ đổi nhóm, KHÔNG học quy tắc (đối tác này không phải lúc nào cũng là ứng) */
function laUngL(id){const t=DB.txns.find(x=>String(x.id)===id); if(!t||t.t!=='chi')return;
  t.c='muon_ung'; save(); flash('Đã ghi là ứng trước, chờ nhận lại '+money(t.a)+'.','ok');}
/* ---- Dòng "chuyển tiền" bấm nhầm → đổi lại (Vy duyệt phác thảo đợt 10, 30/11/2026) ----
   BIDV/Ví → Tiền mặt (rút tiền mặt, ứng trước · nhận lại tiền mặt): đổi về khoản CHI, hoặc thành Ứng trước.
   Tiền mặt → BIDV/Ví có cờ đổi tiền mặt: đổi về khoản THU. Giữ id, giờ, số dư ngân hàng; tiền mặt trong sổ
   đổi theo (thật ra không có tiền mặt nào đi / về). Đi qua hoiChot như mọi lần sửa. */
/* qua MB / ZaloPay (Vy 14/12/2026): nguồn kia là nơi để riêng thì bên tiêu được là tài khoản của khoản chi / thu */
const mvKia=t=>srcOf(t.s2||'tm').de?t.s2:srcOf(t.s||'bidv').de?t.s:'tm';
const mvLoai=t=>t.t!=='mv'?'':srcOf(t.s2||'tm').de?(srcOf(t.s||'bidv').de?'':'chi'):srcOf(t.s||'bidv').de?'thu':(t.s||'bidv')!=='tm'&&t.s2==='tm'?'chi':t.s==='tm'&&t.s2&&t.s2!=='tm'&&t.doi?'thu':'';
const mvVeC={};
function mvMo(id,k){const kia=k==='c'?'mvu'+id:'mvc'+id;
  const e=document.querySelector('[data-xo="'+kia+'"]'), mo=!open['mv'+k+id];
  const bt=(x,on)=>{const b=document.getElementById('mvb-'+x+'-'+id); if(b)b.classList.toggle('on',on);};
  bt(k,mo); bt(k==='c'?'u':'c',false);
  if(e&&e.getAttribute('data-open')==='1'){toggle(kia); setTimeout(()=>toggle('mv'+k+id),330);} else toggle('mv'+k+id);}
/* ---- Sửa nguồn của khoản chuyển đã lưu (Vy 14/12/2026) ----
   Khoản "Rút ví MoMo" thật ra là rút từ MB: chọn lại Từ nguồn / Sang nguồn ngay trong giao dịch, không phải xóa rồi ghi
   lại. Giữ id, ngày, giờ, số dư ngân hàng, nội dung gốc. Chọn trùng nguồn bên kia thì hai bên đổi chỗ cho nhau. */
function mvSach(t,s,s2){
  const m=Object.assign({},t,{t:'mv',s,s2}), co=x=>s===x||s2===x;
  ['c','t0','c0','nhm','fx','dcBo','ai'].forEach(k=>delete m[k]);
  if(!co('tm')||t.s!==s||t.s2!==s2)delete m.doi;
  if(!co('vi')){ delete m.w;
    if(/\b(rut|nap) (tien )?(tu )?vi\b/.test(noAccent(m.n))){ if(!m.n0)m.n0=m.n; m.n='Chuyển '+srcOf(s).n+' → '+srcOf(s2).n; } }
  if(m.mt&&!mtDs(m).some(g=>g.id===m.mt))delete m.mt;
  return m;
}
function khoiMvNg(t){
  if(t.t!=='mv')return '';
  /* gọn (Vy duyệt phác thảo 57): không nhãn, mũi tên giữa hai nguồn */
  const o=(k,ten,v)=>`<select class="mtg-chon tg-ng" aria-label="${ten}" onchange="mvNguon('${t.id}','${k}',this.value)">${SRC.map(x=>`<option value="${x.id}"${x.id===v?' selected':''}>${x.n}</option>`).join('')}</select>`;
  return `<div class="tg-hang" onclick="event.stopPropagation()">${o('s','Từ nguồn',t.s||'bidv')}<span class="tg-mui">→</span>${o('s2','Sang nguồn',t.s2||'tm')}</div>`;
}
function mvNguon(id,k,v){
  const t=DB.txns.find(x=>String(x.id)===String(id)); if(!t||t.t!=='mv'||!SRC.some(x=>x.id===v))return;
  let s=t.s||'bidv', s2=t.s2||'tm'; const cu=k==='s'?s:s2; if(cu===v)return;
  if(k==='s'){if(s2===v)s2=cu; s=v;}else{if(s===v)s=cu; s2=v;}
  const moi=mvSach(t,s,s2);
  hoiChot({bo:[t],them:[moi]},()=>{DB.txns=DB.txns.map(x=>x===t?moi:x); save();
    flash('Đã đổi nguồn: '+srcOf(s).n+' → '+srcOf(s2).n+' '+money(t.a)+(t.mt&&!moi.mt?' (bỏ đánh dấu mục tiêu vì không qua MB)':'')+'.','ok');},render);
}
/* khoản chi / thu đã lưu thật ra là chuyển giữa các nguồn của Vy: chọn trong bảng nhóm, mục "Chuyển giữa các nguồn".
   Không cho với khoản đang dính việc khác (cho mượn, nợ, ứng trước, SPayLater, hoàn tiền, tách nhiều mục). */
const coMvL=t=>!!t&&(t.t==='chi'||t.t==='thu')&&!t.sg&&!t.spl&&!t.xoa&&!t.hoan&&!t.ung&&!t.debt&&!laUng(t)
  &&!['muon','trano','thuno','divay'].includes(groupOf(t.c).id)&&!debtLinks()[String(t.id)]&&!daHoan()[String(t.id)];
function doiMvL(id,ng){
  const t=DB.txns.find(x=>String(x.id)===String(id)); if(!coMvL(t)||!SRC.some(x=>x.id===ng))return;
  const nha=t.s||'bidv'; if(ng===nha)return;
  const moi=t.t==='thu'?mvSach(t,ng,nha):mvSach(t,nha,ng);
  hoiChot({bo:[t],them:[moi]},()=>{
    const cu=t.c, kp='p:'+t.p, kk='k:'+merchantKey(t.n0||t.n);
    if(t.p&&DB.rules[kp]===cu)delete DB.rules[kp];
    if(DB.rules[kk]===cu)delete DB.rules[kk];
    DB.txns=DB.txns.map(x=>x===t?moi:x); save();
    flash('Đã đổi thành chuyển nguồn: '+srcOf(moi.s).n+' → '+srcOf(moi.s2).n+' '+money(t.a)+'.','ok');},render);
}
function khoiMvVe(t){
  const tag=khoiMvTag(t); if(!tag)return (coZpc(t)?zpcKhoi(t):'')+khoiMvVe0(t);
  /* đã có hàng tag: bỏ dòng "Đang ghi là" và nút đổi riêng của khoiMvVe0, chỉ giữ khối xổ khi bấm tag đổi */
  const h0=mvMtXong(t)?'':khoiMvVe0(t), i=h0.indexOf('<div class="xow"');
  return tag+(coZpc(t)?zpcKhoi(t):'')+(i>0?'<div onclick="event.stopPropagation()">'+h0.slice(i):'');
}
const mvMtXong=t=>!!mvGoal(t)||laMhMv(t);
function khoiMvVe0(t){
  const loai=mvLoai(t); if(!loai)return '';
  const id=String(t.id), a=t.a, c=mvVeC[id], thang=MONTH(+t.d.slice(5,7)-1).toLowerCase();
  const kia=mvKia(t), tmat=kia==='tm', tenKia=srcOf(kia).n;
  const dang=!tmat?srcOf(t.s||'bidv').n+' → '+srcOf(t.s2||'tm').n:loai==='thu'?'đổi tiền mặt':t.doi?'đổi tiền mặt (ứng trước · nhận lại tiền mặt)':'rút tiền mặt';
  const r=(l,v,cls)=>`<div class="ung-r"><span>${l}</span><b class="${cls}">${v}</b></div>`;
  return `<div onclick="event.stopPropagation()">
    <div class="cat-meta" style="margin:0 0 2px"><span>Đang ghi là: ${dang}</span></div>
    <div class="ung-nut"><button id="mvb-c-${id}" class="${open['mvc'+id]?'on':''}" onclick="mvMo('${id}','c')">Không phải · đổi về khoản ${loai}</button>
      ${loai==='chi'&&tmat?`<button id="mvb-u-${id}" class="${open['mvu'+id]?'on':''}" onclick="mvMo('${id}','u')">Đây là Ứng trước · chờ nhận lại</button>`:''}</div>
    <div class="xow" data-xo="mvc${id}" data-open="${open['mvc'+id]?1:0}"><div class="ung-kq">
      <div class="cat-meta" style="margin:0"><span>Khoản ${loai} ${srcOf(loai==='chi'?t.s:t.s2).n} ${money(a)} vào nhóm:</span></div>
      <button class="ung-chon${c?' da':''}" onclick="openPicker('mvve','${id}','${loai}')">${c?esc(labelOf(c)):'chọn nhóm'} ▾</button>
      ${loai==='chi'?r(tenKia+' trong sổ','−'+money(a),'am')+r('(3) Thực chi '+thang,'+'+money(a),'am')
        :r(tenKia+' trong sổ','+'+money(a),'duong')+r('(2) Thực thu '+thang,'+'+money(a),'duong')}
      <div class="du-ghi">${tenKia} ${loai==='chi'?'bớt':'thêm'} vì thật ra không có ${tmat?'tiền mặt':'tiền '+tenKia} nào ${loai==='chi'?'về':'đi'}. Tháng đã chốt sổ thì app hỏi lại như mọi lần sửa.</div>
      ${c?`<button class="btn" style="margin-top:10px" onclick="mvVeLuu('${id}','c')">Đổi thành khoản ${loai}</button>`:''}</div></div>
    ${loai==='chi'&&tmat?`<div class="xow" data-xo="mvu${id}" data-open="${open['mvu'+id]?1:0}"><div class="ung-kq">
      ${r('Tiền mặt trong sổ','−'+money(a),'am')+r('(4) Tiền cho vay ròng','+'+money(a),'am')+r('Khoản ứng','chờ nhận lại '+money(a),'')}
      <div class="du-ghi">Khi nhận lại thì bấm "Ghi nhận lại tiền mặt" trên khoản ứng, hoặc gắn khoản chuyển khoản lúc nhập.</div>
      <button class="btn" style="margin-top:10px" onclick="mvVeLuu('${id}','u')">Đổi thành Ứng trước</button></div></div>`:''}
  </div>`;
}
function mvVeLuu(id,k){
  const t=DB.txns.find(x=>String(x.id)===id), loai=t&&mvLoai(t); if(!loai)return;
  const c=k==='u'?'muon_ung':mvVeC[id]; if(!c)return;
  const moi=Object.assign({},t,{t:loai,s:loai==='chi'?(t.s||'bidv'):t.s2,c});
  delete moi.s2; delete moi.doi; delete moi.t0; delete moi.c0; if(moi.mt&&!mtDs(moi).some(g=>g.id===moi.mt))delete moi.mt;
  hoiChot({bo:[t],them:[moi]},()=>{DB.txns=DB.txns.map(x=>x===t?moi:x); delete mvVeC[id];
    delete open['mvc'+id]; delete open['mvu'+id]; rowOpen=''; save();
    flash(k==='u'?'Đã đổi thành ứng trước, chờ nhận lại '+money(t.a)+'.':'Đã đổi thành khoản '+loai+' '+labelOf(c)+'.','ok');});
}
function setDate(id,v){
  v=dtRead(v,'qua'); if(v===null||v===''){if(v===null)flash('Ngày chưa đúng — gõ dạng dd/mm/yy.','err');return;}
  const t=DB.txns.find(x=>String(x.id)===id); if(!t||t.d===v)return;
  /* Hủy thì vẽ lại để ô ngày trở về ngày cũ */
  hoiChot({bo:[t],them:[Object.assign({},t,{d:v})]},()=>{t.d=v; save(); flash('Đã đổi ngày thành '+vnd(v)+'.','ok');},render);
}
function setTime(id,v){
  const t=DB.txns.find(x=>String(x.id)===id); if(!t)return;
  if(/^\d{2}:\d{2}$/.test(v))t.tm=v; else delete t.tm;
  save(); render();
}
function editName(id){const t=DB.txns.find(x=>String(x.id)===id);if(!t)return;
  const v=prompt('Nội dung giao dịch:',t.n); if(v===null)return;
  const s2=v.trim().slice(0,60); if(s2){t.n=s2;save();render();}}
function delRule(k){delete DB.rules[k];save();render()}
function setOpen(id,v){const n=parseAmt(v);DB.opens[id]=(!String(v).trim()||isNaN(n))?0:n;save();render()}
function setAB(v){DB.opts=Object.assign({},DB.opts,{ab:v});save();render()}
/* dồn phần chưa chia vào Tiết kiệm để tổng luôn khớp số còn lại */
function balanceToSavings(){
  const p=budgetPlan(cursor); if(!p.inc)return;
  let other=0;
  FLEX().forEach(g=>{if(g.id!=='tk')other+=bud(g.id,cursor);});
  setBud('tk',Math.max(0,p.conLai-other));
}
let fxEdit=null, fxAmt=false, fxCode='', manualCode='';
/* nhóm cũ của khoản cố định giữ cho các tháng đã qua khi đổi sang code mới (codeOf đọc lại) */
function fxNhomCu(cu,code){
  const truoc=ym(new Date(new Date().getFullYear(),new Date().getMonth()-1,1)), ds=(cu&&cu.nhomCu)||[];
  return cu&&cu.code&&cu.code!==code&&!ds.some(x=>x.den>=truoc)?{nhomCu:ds.concat([{den:truoc,code:cu.code}])}:{};
}
/* bấm hạng mục trên dòng khoản cố định (Vy 14/12/2026): đổi và lưu ngay. Số tiền không đổi nên hạn mức Tiết kiệm giữ nguyên. */
function fxDoiMuc(id,code){
  const cu=fixedItems().find(x=>x.id===id); if(!cu||!code||cu.code===code){render();return;}
  const ten=labelOf(cu.code); DB.fixedItems=fixedItems().map(x=>x===cu?Object.assign({},x,{code},fxNhomCu(cu,code)):x);
  if(fxEdit===id)fxCode=code;
  save(); flash('Đã đổi "'+cu.name+'" từ '+ten+' sang '+labelOf(code)+', áp dụng từ '+MONTH(new Date().getMonth()).toLowerCase()+'.','ok');
}
function editFixed(id){const it=fixedItems().find(x=>x.id===id);fxEdit=id;fxAmt=!!(it&&it.ma);fxCode=it?it.code:'';render();}
function saveFixed(){
  const n=(document.getElementById('fxn').value||'').trim();
  const a=parseAmt(document.getElementById('fxa').value||'');
  const day=parseInt(document.getElementById('fxd').value,10);
  const code=fxCode||'';
  if(!n){flash('Chưa đặt tên khoản.','err');return;}
  if(!a||isNaN(a)){flash('Số tiền chưa hợp lệ.','err');return;}
  if(!code){flash('Chưa chọn nhóm cho khoản này.','err');return;}
  const mp=(document.getElementById('fxm').value||'').trim();
  const rec={name:n.slice(0,40),a,code,day:(day>=1&&day<=31)?day:0,mp,ma:fxAmt?1:0};
  if(fxEdit){
    /* chỉ đổi tên / nhóm / mã nhận diện thì KHÔNG tính lại hạn mức Tiết kiệm (Vy 01/12/2026): tổng cố định
       không đổi, mà tính lại thì hạn mức Tiết kiệm của tháng đang xem bị ghi đè âm thầm. */
    /* đã chốt ngân sách tháng đang mở: không đụng hạn mức Tiết kiệm, phần chênh ghi ở Phát sinh (phác thảo 56) */
    const cu=fixedItems().find(x=>x.id===fxEdit), doiTien=!cu||fxA(cu,ym(new Date()))!==a, chot=!!fxChotC();
    Object.assign(rec,fxNhomCu(cu,code));
    fxSua(fxEdit,rec);
    fxEdit=null; fxAmt=false; fxCode=''; if(doiTien&&!chot)balanceToSavings(); save(); flash('Đã cập nhật khoản cố định'+(doiTien&&chot?' · '+soDau(fxA(cu,ym(new Date()))-a)+' ghi ở Phát sinh sau khi chốt':'')+'.','ok');
  }else{
    const chot=!!fxChotC(); fxThem(rec);
    fxAmt=false; fxCode=''; if(!chot)balanceToSavings(); save(); flash('Đã thêm khoản cố định'+(chot?' · −'+money(a)+' ghi ở Phát sinh sau khi chốt':'')+'.','ok');
  }
}
function delFixed(id){
  if(fxEdit===id)fxEdit=null;
  const chot=!!fxChotC(); fxXoa(id);
  if(!chot)balanceToSavings(); save(); render();
}
function setIncome(v){const n=parseAmt(v);DB.income=(!String(v).trim()||isNaN(n))?0:n;save();render()}
function addManual(){
  const type=document.getElementById('mt').value;
  const a=parseAmt(document.getElementById('ma').value), n=document.getElementById('mn').value.trim();
  if(!a||isNaN(a)){flash('Số tiền chưa hợp lệ.','err');return;}
  const ngay=dtRead(document.getElementById('md').value,'qua');
  if(!ngay){flash(ngay===''?'Chưa gõ ngày.':'Ngày chưa đúng — gõ dạng dd/mm/yy.','err');return;}
  const hEl=document.getElementById('mhan'), han=hEl?dtRead(hEl.value,'toi'):'';
  if(han===null){flash('Ngày hẹn chưa đúng — gõ dạng dd/mm/yy.','err');return;}
  const o={id:idMoi(),d:ngay,
    a,t:type,n:n||(type==='mv'?'Chuyển tiền':type==='doi'?'Đổi tiền mặt':'Giao dịch'),s:document.getElementById('msrc').value};
  let themDu=null;   /* dòng Thu khác cho phần nhận dư tiền ứng */
  if(type==='doi'){
    /* đổi tiền mặt (Vy 17/10/2026): người khác chuyển vào → tiền mặt sang tài khoản; Vy chuyển đi → ngược lại */
    const tk=o.s; o.t='mv'; o.doi=1;
    if((mNhap.doi||'vao')==='vao'){o.s='tm';o.s2=tk;}else{o.s=tk;o.s2='tm';}
  }else if(type==='mv'){o.s2=document.getElementById('ms2').value;
    if(o.s2===o.s){flash('Hai nguồn phải khác nhau.','err');return;}}
  else{o.c=manualCode;
    if(!o.c){flash('Chưa chọn nhóm.','err');return;}
    if(laHoan(o)){
      if(!mNhap.hoan){flash('Chưa chọn khoản hoàn này là hoàn cho khoản chi nào.','err');return;}
      if(mNhap.hoan!=='khong'){if(!hoanDuoc(txById()[mNhap.hoan])){flash('Khoản chi gốc không còn trong sổ — chọn lại.','err');return;}
        o.hoan=mNhap.hoan;}}
    if(laNhanUng(o)){
      /* chọn được nhiều khoản ứng, khoản cũ trước; dư thì Vy chọn "Thu khác" → 2 dòng (Vy 30/11/2026) */
      const c=chiaUng(a,mUngDs()), ds=c.ds.filter(p=>p.a>0);
      if(!c.dung){flash('Chưa chọn khoản ứng trước được trả lại.','err');return;}
      if(c.du>0&&mNhap.ungDu!=='khac'){flash('Nhận '+money(a)+' nhiều hơn số còn chờ '+money(c.dung)+' — chọn "Thu khác" cho phần dư.','err');return;}
      o.ungDs=ds;
      if(c.du>0){o.a=c.dung; o.sg=maSg('s');
        themDu={id:idMoi(),d:o.d,a:c.du,t:'thu',c:'tkhac',n:o.n,s:o.s,sg:o.sg};}}}
  if(mNhap.mt&&mtDs(o).some(g=>g.id===mNhap.mt))o.mt=mNhap.mt;
  const ngEl=document.getElementById('mng'), ng=ngEl?ngEl.value:'';
  const them=themDu?[o,themDu]:[o];
  hoiChot({them},()=>{
    DB.txns.push(...them); noTuGD(o,han,ng); ganNg(o,ng);
    manualCode=''; mNhap={a:'',n:'',s:'',d:'',han:''}; save();msg='';cursor=new Date();go('home');autoBackup();
  });
}
/* dựng sổ từ một bản sao lưu: dùng chung cho khôi phục và đồng bộ Google */
function soTu(d){
  if((d.v||1)<16)d=migrate(d);
  tachMaTrung(d.txns,d.spl);
  return Object.assign({},d,{txns:d.txns,debts:Array.isArray(d.debts)?d.debts:[],budgets:d.budgets||{},
    fixedItems:Array.isArray(d.fixedItems)?d.fixedItems:[],roll:d.roll||{},offsets:Array.isArray(d.offsets)?d.offsets:[],draws:Array.isArray(d.draws)?d.draws:[],income:d.income||0,rules:d.rules||{},
    opens:Object.assign({bidv:0,vi:0,tm:0,mb:0,zp:0},d.opens||{}),checks:d.checks||{},
    opts:Object.assign({ab:'off'},d.opts||{}),efGop:d.efGop||0,chot:d.chot||{},chotLS:Array.isArray(d.chotLS)?d.chotLS:[],nsChot:d.nsChot||{},lichThu:d.lichThu||{},batDau:d.batDau||'',lastBackup:d.lastBackup||0,v:16});
}
function applyBackup(d,ten){
  if(!d||!Array.isArray(d.txns))throw 0;
  DB=soTu(d);
  save();flash('Đã khôi phục '+d.txns.length+' giao dịch'+(ten?' từ file "'+ten+'"':'')+'.','ok');
}
/* câu báo ghi kèm tên file, để Vy thấy ngay đã chọn đúng file chưa (Vy 24/11/2026 từng chọn nhầm file gốc
   237 giao dịch thay vì bản đã sửa 239). Xóa ô chọn sau khi đọc: chọn lại cùng file vẫn chạy. */
function restoreFile(el){const f=el.files&&el.files[0];if(!f)return;
  const r=new FileReader(), ten=f.name;
  r.onload=()=>{try{applyBackup(JSON.parse(r.result),ten);}catch(e){flash('File sao lưu không đọc được.','err');}};
  r.onerror=()=>flash('Không mở được file.','err'); r.readAsText(f); el.value='';}
function doRestore(){try{applyBackup(JSON.parse(document.getElementById('restore').value));}
  catch(e){flash('Bản sao lưu không đọc được.','err');}}
function wipe(){if(confirm('Xóa hết giao dịch, hạn mức và quy tắc? Không khôi phục được.')){
  DB={txns:[],debts:[],budgets:{},bm:{},goals:[],fixedItems:DB.fixedItems,roll:DB.roll,offsets:[],draws:[],income:DB.income,rules:{},opens:DB.opens,checks:{},opts:DB.opts,efGop:0,chot:{},chotLS:[],nsChot:{},lichThu:{},batDau:DB.batDau||'',lastBackup:0,v:16};save();msg='';go('home');}}
function move(n){cursor=new Date(cursor.getFullYear(),cursor.getMonth()+n,1);selIds={};loc.tu='';loc.den='';toTop=true;render()}

/* ==================== vẽ ==================== */
const TABS=[['home','Tổng quan','◉'],['add','Nhập','＋'],['list','Giao dịch','☰'],['debt','Nợ','◈'],['budget','Ngân sách','◐'],['goal','Mục tiêu','★']];
let toTop=true;
function render(){
  NGK=[];
  memoClear();
  /* tháng đã chốt sổ chỉ xem (Vy duyệt phác thảo 18): chỉ Tổng quan, các tab dưới khóa */
  const xem=daChotXem(cursor);
  if(xem&&tab!=='home'&&TABS.some(x=>x[0]===tab))tab='home';
  const y=window.scrollY||window.pageYOffset||0;
  const showMonth=tab==='home'||tab==='list';
  let h=`<div class="top">`;
  h+= showMonth
    ? `<div class="month"><button class="arrow" onclick="move(-1)" aria-label="Tháng trước">‹</button>
       <h1>${MONTH(cursor.getMonth())}, ${cursor.getFullYear()}</h1>
       <button class="arrow" onclick="move(1)" ${ym(cursor)>=ym(new Date())?'disabled':''} aria-label="Tháng sau">›</button></div>`
    : `<h1 style="font-size:17px;font-weight:600;margin:0">${tab==='add'?'Nhập chi tiêu':tab==='trend'?'Xu hướng':tab==='goal'?'Mục tiêu':tab==='debt'?'Sổ nợ':tab==='budget'?'Ngân sách':tab==='fixed'?'Chi phí cố định':tab==='info'?'Cách tính':'Cài đặt'}</h1>`;
  h+=`<button class="gear" onclick="go('${tab==='set'?'home':'set'}')" aria-label="Cài đặt">${tab==='set'?'✕':'⚙'}</button></div>`;
  let vw=(picker?vPicker():splitting?vSplit():tab==='debt'&&open.lsNo?vLsNo():tab==='home'&&open.lns?vLapNS():
      tab==='home'?vHome():tab==='add'?vImport():tab==='list'?vList():
      tab==='debt'?vDebt():tab==='budget'?vBudget():tab==='fixed'?vFixed():tab==='trend'?vTrend():tab==='goal'?vGoal():tab==='info'?vInfo():vSet());
  /* chưa chốt ngân sách tháng mới: mọi thứ dưới khối "Sang tháng N" mờ đi, không bấm được */
  const mi=vw.indexOf('<!--nsmo-->');
  if(mi>=0)vw=vw.slice(0,mi)+'<div class="ns-mo" aria-hidden="true">'+vw.slice(mi+11)+'</div>';
  h+=`<div class="view">`+vw+`</div>`;
  /* sổ chưa có ngày bắt đầu theo dõi → hộp thoại bắt buộc, phủ lên mọi tab */
  if(!DB.batDau||open.batDau)h+=khoiBatDau();
  document.getElementById('app').innerHTML=h;
  document.getElementById('nav').innerHTML=TABS.map(([k,n,i])=>
    `<button class="${tab===k?'on':''}${xem&&k!=='home'?' khoa" disabled aria-disabled="true':''}" onclick="goTab('${k}')"><b>${i}</b>${n}</button>`).join('');
  /* Bảng chọn nhóm và màn chia mục phủ kín trang. Trước đây chọn xong là trang nền nhảy về đầu,
     vì vị trí cuộn đọc được lúc đó là của bảng chọn. Giờ nhớ chỗ đang xem lúc mở, đóng thì trả lại. */
  const phu=!!(picker||splitting||(tab==='debt'&&open.lsNo)||(tab==='home'&&open.lns));
  let dich=toTop?0:y;
  if(phu&&cuonNen===null){cuonNen=y; dich=0;}
  else if(!phu&&cuonNen!==null){if(!toTop)dich=cuonNen; cuonNen=null;}
  window.scrollTo(0, dich);
  if(!phu&&!toTop)vaoNeo(); else if(toTop)neo=null;
  toTop=false;
  giuNhap(); giuChot(); giuTab();
}
/* Tải lại trang (kéo xuống, hay trình duyệt tự tải lại) vẫn ở đúng tab (Vy 19/12/2026): nhớ tab, mục con của Ngân sách và
   tháng đang xem. Dùng sessionStorage: chỉ sống trong lần mở app này — tắt hẳn rồi mở lại thì vào Tổng quan như cũ. */
const TAB_KHO='sochi-tab', TAB_OK=['home','add','list','debt','budget','fixed','trend','goal','info','set'];
function giuTab(){try{sessionStorage.setItem(TAB_KHO,JSON.stringify({tab,bTab,thang:ym(cursor)===ym(new Date())?'':ym(cursor)}));}catch(e){}}
function layTab(){try{const d=JSON.parse(sessionStorage.getItem(TAB_KHO)||'null'); if(!d)return;
  if(TAB_OK.includes(d.tab))tab=d.tab;
  if(d.bTab==='plan'||d.bTab==='run')bTab=d.bTab;
  if(/^\d{4}-(0[1-9]|1[0-2])$/.test(d.thang||'')&&d.thang<ym(new Date()))cursor=new Date(+d.thang.slice(0,4),+d.thang.slice(5)-1,1);}catch(e){}}
let cuonNen=null;
/* Neo vị trí (Vy 30/11/2026): chọn nhóm cho một dòng ở màn Kiểm tra xong vẫn bị đẩy về đầu trang trên điện thoại.
   Con số cuộn chưa đủ — bàn phím vừa đóng làm khung nhìn đổi cỡ, khối phía trên dòng đó co giãn. Nên nhớ DÒNG
   đang chọn nằm cách mép trên bao nhiêu, đóng bảng chọn thì đặt dòng đó về đúng chỗ cũ, làm lại sau khi vẽ xong. */
let neo=null;
function ghiNeo(id){const e=id&&document.getElementById(id); neo=e?{id,top:e.getBoundingClientRect().top}:null;}
function vaoNeo(){
  if(!neo)return; const n=neo; neo=null;
  const dat=()=>{const e=document.getElementById(n.id); if(e)window.scrollBy(0,e.getBoundingClientRect().top-n.top);};
  dat(); if(window.requestAnimationFrame)requestAnimationFrame(dat); setTimeout(dat,350);
}
/* đổi tab hay đổi tháng mới cuộn lên đầu; bấm trong trang thì giữ nguyên chỗ đang xem */
function go(t){msg='';tab=t;toTop=true;render();}
/* tháng đã chốt sổ và đã qua: chỉ xem. Tháng đã qua mà CHƯA chốt thì vẫn sửa (còn phải làm cho khớp mới chốt được). */
const daChotXem=d=>ym(d)<ym(new Date())&&!!(DB.chot||{})[ym(d)];
function khoiChiXem(){
  const c=DB.chot[ym(cursor)], g=c.goc||c, now=new Date();
  return `<div class="chi-xem"><span class="chi-xem-i">🔒</span><span><b>${MONTH(cursor.getMonth())} · đã chốt sổ${g.luc?' '+vnd(iso(new Date(g.luc))).slice(0,5):''}</b><br>chỉ xem</span><button onclick="veThangNay()">Về ${MONTH(now.getMonth()).toLowerCase()}</button></div>`;
}
function veThangNay(){const n=new Date();cursor=new Date(n.getFullYear(),n.getMonth(),1);selIds={};loc.tu='';loc.den='';toTop=true;render();}
function goTab(t){if(t!=='home'&&daChotXem(cursor))return; if(t!=='list'){filterCode='';selMode=false;selIds={};loc={nhom:[],nguon:[],tu:'',den:''};}delete open.lsNo;delete open.lns;go(t);}
/* ==================== Ứng trước (Vy duyệt 27/11/2026) ====================
   Cho mượn › Ứng trước (muon_ung): Vy trả trước cho người khác, PHẢI nhận lại đủ. Trong lúc chờ tính như
   cho mượn — nằm ở dòng (4), không vào Thực chi. Tiền trả lại (tiền mặt hay chuyển khoản, nhiều lần) ghi
   Thu nợ › Nhận lại tiền ứng (thuno_ung) và BẮT BUỘC gắn khoản ứng: t.ung = id khoản ứng. Không tạo thẻ
   ở tab Nợ. Chưa nhận đủ từ ngày thứ 2 thì Tổng quan nhắc. */
const laUng=t=>t.t==='chi'&&t.c==='muon_ung';
const laNhanUng=t=>t.t==='thu'&&t.c==='thuno_ung';
/* Một khoản nhận lại có thể trả cho NHIỀU khoản ứng (Vy duyệt phác thảo đợt 10, 30/11/2026):
   t.ungDs = [{id, a}] — phần tiền trả cho từng khoản ứng. Sổ cũ còn t.ung (một khoản, trả cả t.a). */
const ungPhan=t=>!laNhanUng(t)?[]:Array.isArray(t.ungDs)?t.ungDs:t.ung?[{id:String(t.ung),a:t.a}]:[];
const ungDaNhan=()=>{if('un' in _memo)return _memo.un; const m={};
  DB.txns.forEach(t=>ungPhan(t).forEach(p=>{m[p.id]=(m[p.id]||0)+p.a;})); return _memo.un=m;};
const ungCon=x=>x.a-(ungDaNhan()[String(x.id)]||0);
const ungDangCho=()=>DB.txns.filter(t=>laUng(t)&&ungCon(t)>0).sort((a,b)=>a.d<b.d?-1:1);
/* tab Nhập: khoản ứng v = id trong sổ hoặc 'p'+chỉ số dòng cùng lần nhập */
const ungX=v=>v[0]==='p'?pending&&pending[+v.slice(1)]:txById()[v];
const ungChon=t=>t.ungPs||(t.ungP?[t.ungP]:[]);
/* Chia tiền nhận lại cho các khoản đã chọn: KHOẢN ỨNG CŨ TRƯỚC (Vy duyệt 30/11/2026). Các dòng cùng lần nhập
   được chia lần lượt theo thứ tự trên màn, dòng trước lấy trước. Trả về Map dòng → {ds:[{v,a}], dung, du, loi} */
function phanUngP(){
  const con={}, kq=new Map();
  const conV=v=>{if(!(v in con)){const x=ungX(v); con[v]=!x?0:v[0]==='p'?x.a:x.a-(ungDaNhan()[v]||0);} return con[v];};
  (pending||[]).forEach(t=>{
    if(!t.keep||!laNhanUng(t))return;
    const vs=ungChon(t).filter(v=>{const x=ungX(v); return x&&laUng(x)&&(v[0]!=='p'||x.keep);})
      .sort((a,b)=>(ungX(a).d||'').localeCompare(ungX(b).d||''));
    let con2=t.a; const ds=[];
    vs.forEach(v=>{const x=Math.min(con2,Math.max(0,conV(v))); ds.push({v,a:x}); con[v]=conV(v)-x; con2-=x;});
    const dung=t.a-con2;
    kq.set(t,{ds,dung,du:vs.length?con2:0,loi:!vs.length||!dung});
  });
  return kq;
}
const ungP=t=>phanUngP().get(t)||{ds:[],dung:0,du:0,loi:true};
/* chưa chọn khoản nào, hoặc nhận nhiều hơn số còn chờ mà chưa bấm "Thu khác" → khóa nút Lưu */
const needUng=t=>{if(!t.keep||!laNhanUng(t))return false; const p=ungP(t); return p.loi||(p.du>0&&t.ungDu!=='khac');};
function ungChonP(i,v){const t=pending[i], s=ungChon(t).slice(), k=s.indexOf(v);
  if(k>=0)s.splice(k,1); else s.push(v); t.ungPs=s; delete t.ungP; delete t.ungDu; render();}
function ungDuP(i){const t=pending[i]; t.ungDu=t.ungDu==='khac'?'':'khac'; render();}
/* phần dư "Thu khác": lưu thành 2 dòng chung sg, cùng giờ và số dư — vẫn là một lần nhận */
function tachUngDu(t){const p=ungP(t), sg=maSg('s');
  return [splitDong(t,{code:'thuno_ung',a:p.dung},sg),splitDong(t,{code:'tkhac',a:p.du},sg)];}
/* Hộp chọn khoản ứng — DÙNG CHUNG cho tab Nhập, tab Giao dịch (gắn sau khi lưu) và Ghi tay (Vy 30/11/2026),
   để ba chỗ chia tiền giống hệt nhau: chọn được nhiều khoản, khoản cũ trước, dư thì Vy bấm "Thu khác".
   o = {a, nhom:[{ten, ds:[{v,x,con}]}], chon:[v], phan:{v:a}, dung, du, duOn, fnChon:v=>'gọi()', fnDu:'gọi()', ghiDu} */
function hopUng(o){
  const nut=it=>{const on=o.chon.includes(it.v), a=o.phan[it.v]||0;
    return '<button class="ung-chk'+(on?' on':'')+'" onclick="event.stopPropagation();'+o.fnChon(it.v)+'"><span class="ung-bx">'+(on?'✓':'')+'</span>'
      +'<span class="ung-t">'+esc(it.x.n)+'<span class="ung-m"><small>'+ddmm(it.x.d)+' · còn chờ '+money(it.con)+'</small>'
      +(on?'<span class="ung-v"><b>nhận '+money(a)+'</b><i>'+(a===it.con?'đủ ✓':a?'còn chờ '+money(it.con-a):'chưa tới lượt')+'</i></span>':'')
      +'</span></span></button>';};
  const co=o.nhom.some(g=>g.ds.length), soKhoan=Object.values(o.phan).filter(Boolean).length;
  let h='<div class="ho-hop ho-bb" style="margin-top:0" onclick="event.stopPropagation()"><b>Nhận lại cho khoản ứng nào?</b> <span class="ho-req">bắt buộc · chọn được nhiều</span>'
    +o.nhom.filter(g=>g.ds.length).map(g=>'<div class="ho-nh">'+g.ten+'</div>'+g.ds.map(nut).join('')).join('')
    +(!co?'<div class="cat-meta" style="margin-top:6px"><span>Không có khoản ứng nào đang chờ. Ghi khoản ứng trước (Cho mượn › Ứng trước) rồi mới gắn được.</span></div>':'')
    +(o.chon.length?'<div class="ung-tong"><span>Trả cho '+soKhoan+' khoản</span><span>'+money(o.dung)+(o.du?' · dư '+money(o.du):'')+'</span></div>':'')
    +'</div>';
  if(o.du>0&&o.dung>0)h+='<div class="du-hop" onclick="event.stopPropagation()">Các khoản đã chọn chỉ còn chờ <b>'+money(o.dung)+'</b>. Phần dư <b>'+money(o.du)+'</b> là gì?'
    +'<div class="du-nut"><button class="'+(o.duOn?'on':'')+'" onclick="'+o.fnDu+'">Thu khác</button></div>'
    +(o.duOn?'<div class="du-tach"><div class="du-r"><span>Nhận lại tiền ứng · '+soKhoan+' khoản</span><b class="du-vao">+'+money(o.dung)+'</b></div>'
      +'<div class="du-r"><span>Thu khác</span><b class="du-vao">+'+money(o.du)+'</b></div>'
      +'<div class="du-ghi">'+o.ghiDu+'</div></div>':'')+'</div>';
  return h;
}
/* chia số tiền a cho các khoản ứng ĐÃ LƯU trong sổ (id), khoản cũ trước */
function chiaUng(a,ids){
  let con=a; const ds=[];
  ids.map(id=>txById()[id]).filter(x=>x&&laUng(x)).sort((p,q)=>p.d.localeCompare(q.d))
    .forEach(x=>{const v=Math.min(con,Math.max(0,ungCon(x))); ds.push({id:String(x.id),a:v}); con-=v;});
  return {ds,dung:a-con,du:ds.length?con:0};
}
const ungSo=(bo)=>ungDangCho().filter(x=>!bo||String(x.id)!==String(bo)).map(x=>({v:String(x.id),x,con:ungCon(x)}));
function khoiUngP(t,i){
  if(!laNhanUng(t)||!t.keep)return '';
  const p=ungP(t), phan={}; p.ds.forEach(o=>{phan[o.v]=o.a;});
  const cung=pending.map((x,j)=>({x,j})).filter(o=>o.j!==i&&o.x.keep&&laUng(o.x)).map(o=>({v:'p'+o.j,x:o.x,con:o.x.a}));
  return '<div class="du-ngoai">'+hopUng({a:t.a,nhom:[{ten:'Cùng lần nhập này',ds:cung},{ten:'Khoản ứng đang chờ · cũ trước',ds:ungSo()}],
    chon:ungChon(t),phan,dung:p.dung,du:p.loi?0:p.du,duOn:t.ungDu==='khac',
    fnChon:v=>"ungChonP("+i+",'"+v+"')",fnDu:'ungDuP('+i+')',
    ghiDu:'Lưu sẽ thành 2 dòng, cùng giờ và số dư — vẫn là một lần nhận '+money(t.a)+'.'})+'</div>';
}
/* Ghi tay: tiền mặt (hay chuyển khoản) trả lại — chọn nhiều khoản như tab Nhập */
const mUngDs=()=>mNhap.ungs||(mNhap.ung?[mNhap.ung]:[]);
function khoiUngTay(){
  const a=parseAmt(mNhap.a||'')||0, chon=mUngDs(), c=chiaUng(a,chon), phan={}; c.ds.forEach(o=>{phan[o.id]=o.a;});
  return '<div style="margin:4px 0 10px">'+hopUng({a,nhom:[{ten:'Khoản ứng đang chờ · cũ trước',ds:ungSo()}],chon,phan,
    dung:c.dung,du:c.du,duOn:mNhap.ungDu==='khac',fnChon:v=>"mUng('"+v+"')",fnDu:'mUngDu()',
    ghiDu:'Lưu sẽ thành 2 dòng cùng ngày: nhận lại tiền ứng và Thu khác.'})+'</div>';
}
function mUng(v){const s=mUngDs().slice(), k=s.indexOf(v); if(k>=0)s.splice(k,1); else s.push(v);
  mNhap.ungs=s; delete mNhap.ung; delete mNhap.ungDu; render();}
function mUngDu(){mNhap.ungDu=mNhap.ungDu==='khac'?'':'khac'; render();}
/* tab Giao dịch: khoản nhận lại đã lưu mà chưa gắn — chọn nhiều, bấm "Gắn" mới lưu */
const ungGan={};   /* id dòng nhận lại → {ids:[], du:''} đang chọn, chưa lưu */
function khoiUngL(t){
  if(laUng(t))return khoiUngTM(t);
  if(!laNhanUng(t)||t.xoa)return '';
  const ds=ungPhan(t).map(p=>({p,g:txById()[p.id]})).filter(o=>o.g);
  if(ds.length)return `<div class="ho-hop" onclick="event.stopPropagation()"><b>Nhận lại cho:</b>
    ${ds.map(o=>`<div class="ung-r"><span>${esc(o.g.n)} · ${ddmm(o.g.d)}</span><b>${money(o.p.a)}</b></div>`).join('')}
    <button class="chk-btn" onclick="boUng('${t.id}')">Bỏ gắn</button></div>`;
  const id=String(t.id), g=ungGan[id]||{ids:[],du:''}, c=chiaUng(t.a,g.ids), phan={}; c.ds.forEach(o=>{phan[o.id]=o.a;});
  const duoc=c.dung>0&&(!c.du||g.du==='khac');
  return hopUng({a:t.a,nhom:[{ten:'Khoản ứng đang chờ · cũ trước',ds:ungSo(id)}],chon:g.ids,phan,dung:c.dung,du:c.du,duOn:g.du==='khac',
      fnChon:v=>"ungGanChon('"+id+"','"+v+"')",fnDu:"ungGanDu('"+id+"')",ghiDu:'Gắn xong dòng này tách thành 2 dòng, cùng giờ và số dư — số dư không đổi.'})
    +(g.ids.length?`<button class="btn" style="margin-top:10px" ${duoc?'':'disabled'} onclick="event.stopPropagation();ungGanLuu('${id}')">Gắn vào ${c.ds.filter(o=>o.a).length} khoản ứng</button>`:'');
}
function ungGanChon(id,v){const g=ungGan[id]=ungGan[id]||{ids:[],du:''}, k=g.ids.indexOf(v);
  if(k>=0)g.ids.splice(k,1); else g.ids.push(v); g.du=''; render();}
function ungGanDu(id){const g=ungGan[id]; if(g){g.du=g.du==='khac'?'':'khac'; render();}}
function ungGanLuu(id){
  const t=DB.txns.find(x=>String(x.id)===id), g=ungGan[id]; if(!t||!g)return;
  const c=chiaUng(t.a,g.ids), ds=c.ds.filter(o=>o.a>0);
  if(!c.dung){flash('Các khoản đã chọn không còn chờ đồng nào.','err');return;}
  if(c.du>0&&g.du!=='khac'){flash('Nhận nhiều hơn số còn chờ — chọn "Thu khác" cho phần dư.','err');return;}
  if(!c.du){t.ungDs=ds; delete t.ung; delete ungGan[id]; save(); flash('Đã gắn vào '+ds.length+' khoản ứng.','ok'); return;}
  /* dư → tách dòng đã lưu thành 2 dòng: nhận lại tiền ứng + Thu khác (giữ id dòng đầu) */
  const sg=t.sg||maSg('s');
  const p1=Object.assign(splitDong(t,{code:'thuno_ung',a:c.dung},sg),{id:t.id,ungDs:ds}), p2=Object.assign(splitDong(t,{code:'tkhac',a:c.du},sg),{id:idMoi()});
  delete p1.ung; delete p2.ung; delete p2.ungDs;
  hoiChot({bo:[t],them:[p1,p2]},()=>{DB.txns=DB.txns.filter(x=>x!==t).concat([p1,p2]); delete ungGan[id]; save();
    flash('Đã gắn '+money(c.dung)+' vào '+ds.length+' khoản ứng, '+money(c.du)+' ghi là Thu khác.','ok');});
}
function ganUng(rid,aid){const t=DB.txns.find(x=>String(x.id)===rid); if(!t)return; t.ung=aid; delete t.ungDs; save(); flash('Đã gắn vào khoản ứng trước.','ok');}
function boUng(rid){const t=DB.txns.find(x=>String(x.id)===rid); if(!t)return; delete t.ung; delete t.ungDs; save(); render();}
/* nhãn trên dòng giao dịch */
function tagUng(t){
  if(laUng(t)){const con=ungCon(t), da=t.a-con;
    return '<span class="tag-ung'+(con<=0?' xong':'')+'">'+(con<=0?'đã nhận lại đủ':'chờ nhận lại '+money(con))+'</span>'
      +(da>0&&con>0?'<div class="ung-da">đã nhận '+money(da)+'</div>':'');}
  if(laNhanUng(t)){const ds=ungPhan(t).map(p=>txById()[p.id]).filter(Boolean);
    return ds.length?'<div class="ho-ghi">nhận lại cho "'+esc(ds[0].n)+'" · '+ddmm(ds[0].d)+(ds.length>1?' và '+(ds.length-1)+' khoản khác':'')+'</div>'
      :'<div class="ho-ghi" style="color:var(--warntx)">chưa gắn khoản ứng</div>';}
  return '';
}
/* Nhắc từ ngày thứ 2 (Vy 27/11/2026): hôm nay − ngày ứng ≥ 2. "Vẫn chờ nhận" tắt nhắc 3 ngày (x.ungHen, Vy 30/11/2026).
   Bấm lời nhắc → mở khối khoiUngNhac() ngay dưới, không sang tab khác. */
function ungNhac(){
  const hn=iso(new Date()), hom=new Date(hn+'T00:00');
  return ungDangCho().filter(x=>!(x.ungHen&&x.ungHen>hn))
    .map(x=>({x,ngay:Math.round((hom-new Date(x.d+'T00:00'))/864e5)})).filter(o=>o.ngay>=2)
    .map(o=>({cls:'amber',t:'Ứng trước "'+esc(o.x.n)+'": còn '+money(ungCon(o.x))+' chưa nhận lại · '+o.ngay+' ngày',k:'ung',x:o.x}));
}
const ungBoC={};   /* id khoản ứng → nhóm Vy chọn cho phần "không nhận lại nữa" (chưa lưu) */
function khoiUngNhac(ds){
  ds=ds||ungNhac(); if(!ds.length)return '';
  return ds.map(({x})=>{const con=ungCon(x), da=x.a-con, id=String(x.id), c=ungBoC[id], k='ubo'+id;
    return `<div class="ung-the">
      <div class="ung-h"><div><b>${esc(x.n)}</b><small>ứng ${ddmm(x.d)} · ${money(x.a)}${da>0?' · đã nhận '+money(da):''}</small></div><b class="ung-con">còn ${money(con)}</b></div>
      <div class="ung-nut"><button onclick="ungCho('${id}')">Vẫn chờ nhận</button>
        <button class="do${open[k]?' on':''}" onclick="this.classList.toggle('on');toggle('${k}')">Không nhận lại nữa</button></div>
      <div class="xow" data-xo="${k}" data-open="${open[k]?1:0}"><div class="ung-kq">
        <div class="cat-meta" style="margin:0"><span>${money(con)} này tính vào nhóm nào?</span></div>
        <button class="ung-chon${c?' da':''}" onclick="openPicker('ungbo','${id}','chi')">${c?esc(labelOf(c)):'chọn nhóm'} ▾</button>
        ${c?`<div class="ung-r" style="margin-top:8px"><span>(4) Tiền cho vay ròng</span><b class="duong">−${money(con)}</b></div>
          <div class="ung-r"><span>(3) Thực chi · ${esc(labelOf(c))}</span><b class="am">+${money(con)}</b></div>
          <div class="ung-r"><span>Số dư</span><b class="xam">không đổi</b></div>
          <div class="du-ghi">Tính vào ${MONTH(new Date().getMonth()).toLowerCase()} — tháng Vy bấm xác nhận. Khoản ứng thuộc tháng đã chốt sổ thì tháng đó vẫn giữ nguyên số.</div>
          <button class="btn" style="margin-top:10px" onclick="ungBoLuu('${id}')">Xác nhận không nhận lại ${money(con)}</button>`:''}
      </div></div></div>`;}).join('');
}
function ungCho(id){const x=txById()[id]; if(!x)return; const h=new Date(); h.setDate(h.getDate()+3);
  x.ungHen=iso(h); save(); flash('Đã tắt nhắc 3 ngày — '+ddmm(x.ungHen)+' nhắc lại nếu vẫn chưa nhận.','ok');}
/* Không nhận lại nữa (Vy duyệt bằng số 30/11/2026): phần còn chờ thành chi phí của THÁNG BẤM XÁC NHẬN, số dư
   không đổi. Ghi một CẶP dòng cùng ngày, cùng nguồn Tiền mặt, chung sg, cờ xoa: "nhận lại" X (khép khoản ứng,
   (4) giảm X) + "chi" X ở nhóm Vy chọn ((3) tăng X). Cặp cộng lại bằng 0 nên bảng (1)…(5), Cơ cấu chi tiêu, số dư
   tự đúng. Tab Giao dịch chỉ hiện dòng chi; xóa dòng đó thì xóa cả cặp.
   Ví dụ: ứng 150.000, đã nhận 100.000, bấm không nhận lại 50.000 vào Giải trí → (4) −50.000, (3) +50.000. */
function ungBoLuu(id){
  const x=txById()[id], c=ungBoC[id]; if(!x||!c)return; const con=ungCon(x); if(con<=0)return;
  const d=iso(new Date()), sg=maSg('u'), n='Không nhận lại · '+x.n;
  const r1={id:idMoi(),d,t:'thu',c:'thuno_ung',a:con,s:'tm',n,ungDs:[{id,a:con}],xoa:1,sg};
  const r2={id:idMoi(),d,t:'chi',c,a:con,s:'tm',n,xoa:1,sg,xoaTu:id};
  hoiChot({bo:[],them:[r1,r2]},()=>{DB.txns=DB.txns.concat([r1,r2]); delete ungBoC[id]; delete open['ubo'+id];
    save(); flash('Đã ghi '+money(con)+' thành chi phí '+labelOf(c)+'. Số dư không đổi.','ok');});
}
/* tab Giao dịch, khoản ứng còn chờ: ghi nhận lại tiền mặt ngay tại đây (Vy duyệt phác thảo đợt 10) */
function khoiUngTM(t){
  const con=ungCon(t); if(con<=0)return '';
  const id=String(t.id);
  return `<div class="ho-hop" onclick="event.stopPropagation()"><b>Ghi nhận lại tiền mặt</b>
    <div class="ung-o"><div style="flex:1"><div class="cat-meta" style="margin:0 0 4px"><span>Số tiền</span></div>
        <input class="so" id="utm-a-${id}" inputmode="numeric" value="${money(con)}" oninput="this.value=fmtTien(this.value);ungTMXem('${id}')"></div>
      <div style="width:128px"><div class="cat-meta" style="margin:0 0 4px"><span>Ngày nhận</span></div>
        ${dtInput('utm-d-'+id,iso(new Date()),'qua','')}</div></div>
    <div class="ung-kq" id="utm-kq-${id}">${ungTMKq(con,con)}</div>
    <button class="btn" style="margin-top:10px" id="utm-bt-${id}" onclick="ungTMLuu('${id}')">Ghi nhận lại ${money(con)} tiền mặt</button></div>`;
}
const ungTMKq=(a,con)=>a>con?'<div class="ho-loi">Nhận '+money(a)+' nhiều hơn số còn chờ '+money(con)+' — kiểm lại.</div>'
  :'<div class="ung-r"><span>Tiền mặt</span><b class="duong">+'+money(a)+'</b></div>'
   +'<div class="ung-r"><span>(4) Tiền cho vay ròng</span><b class="duong">−'+money(a)+'</b></div>'
   +'<div class="ung-r"><span>Khoản ứng</span><b>'+(con-a?'còn chờ '+money(con-a):'đã nhận đủ ✓')+'</b></div>';
/* gõ số: chỉ đổi phần xem trước, KHÔNG vẽ lại trang (giữ con trỏ trong ô) */
function ungTMXem(id){const x=txById()[id]; if(!x)return; const con=ungCon(x);
  const a=parseAmt((document.getElementById('utm-a-'+id)||{}).value||'')||0;
  const kq=document.getElementById('utm-kq-'+id), bt=document.getElementById('utm-bt-'+id);
  if(kq)kq.innerHTML=ungTMKq(a,con); if(bt){bt.disabled=!a||a>con; bt.textContent='Ghi nhận lại '+money(a)+' tiền mặt';}}
function ungTMLuu(id){
  const x=txById()[id]; if(!x)return; const con=ungCon(x);
  const a=parseAmt((document.getElementById('utm-a-'+id)||{}).value||'')||0;
  const d=dtRead((document.getElementById('utm-d-'+id)||{}).value||'','qua');
  if(!a||a>con){flash('Số tiền phải lớn hơn 0 và không quá '+money(con)+'.','err');return;}
  if(!d){flash('Ngày chưa đúng — gõ dạng dd/mm/yy.','err');return;}
  const r={id:idMoi(),d,t:'thu',c:'thuno_ung',a,s:'tm',n:'Nhận lại tiền mặt · '+x.n,ungDs:[{id,a}]};
  hoiChot({bo:[],them:[r]},()=>{DB.txns=DB.txns.concat([r]); save();
    flash('Đã ghi nhận lại '+money(a)+' tiền mặt'+(con-a?', còn chờ '+money(con-a)+'.':' — khoản ứng đã nhận đủ.'),'ok');});
}

/* ==================== SPayLater (Vy duyệt 27/11/2026) ====================
   DB.spl = [{k:'YYYY-MM' (tháng hóa đơn), han:'YYYY-MM-DD', tong, mon:[{n,a,c,gop}], tra:{d,id}|null}].
   Hóa đơn chưa trả = khoản phải trả, dự trù vào tháng có hạn (debtDue). Khoản BIDV trả hóa đơn được tách theo
   món, ghi vào ngày trả (chi tiêu tháng trả), mỗi món mang t.spl = tháng hóa đơn (+ t.gop = kỳ góp).
   Trả xong thì hóa đơn sang Lịch sử. Không có hóa đơn ước tính. Trường tùy chọn: sổ cũ không có = []. */
const splDS=()=>DB.spl||[];
const splTen=k=>'HĐ tháng '+(+k.slice(5))+(k.slice(0,4)!==String(new Date().getFullYear())?'/'+k.slice(0,4):'');
/* hanTrong: cho để trống hạn trả (hóa đơn đã trả, dán cùng khoản thanh toán ở tab Nhập) */
function splDoc(txt,hanTrong){
  const out={k:'',han:'',tong:0,mon:[],loi:[]};
  String(txt||'').split(/\r?\n/).map(l=>l.trim()).filter(Boolean).forEach(l=>{
    const p=l.split('|').map(s=>s.trim()), ma=(p[0]||'').toLowerCase();
    if(ma==='splhd'){
      if(!/^\d{4}-\d{2}$/.test(p[1]||''))out.loi.push('Tháng hóa đơn phải dạng 2026-11: '+l);
      if(!(hanTrong&&!p[2])&&!/^\d{4}-\d{2}-\d{2}$/.test(p[2]||''))out.loi.push('Hạn trả phải dạng 2026-12-10: '+l);
      out.k=p[1]||''; out.han=p[2]||''; out.tong=+String(p[3]||'').replace(/[^0-9]/g,'')||0;
    }else if(ma==='spl'){
      /* mã nhóm luôn chữ thường; A.I hay đọc "ld" thành "Id" (I hoa) — sửa lại cho khớp */
      let c=(p[3]||'').toLowerCase(); if(!groupOf(c).id&&groupOf(c.replace(/^i/,'l')).id)c=c.replace(/^i/,'l');
      const a=+String(p[2]||'').replace(/[^0-9]/g,'')||0, g=groupOf(c);
      if(!p[1]||!a){out.loi.push('Dòng thiếu tên hoặc số tiền: '+l);return;}
      out.mon.push({n:p[1],a,c:g.id&&g.k==='chi'?c:'',gop:/^\d+\/\d+$/.test(p[4]||'')?p[4]:''});
    }
  });
  if(!out.k)out.loi.push('Thiếu dòng đầu "splhd | tháng | hạn | tổng".');
  if(!out.mon.length)out.loi.push('Chưa có món nào.');
  const cong=out.mon.reduce((s,m)=>s+m.a,0);
  if(out.k&&out.mon.length&&cong!==out.tong)out.loi.push('Cộng các món '+money(cong)+' khác tổng hóa đơn '+money(out.tong)+'.');
  return out;
}
let splNhap='', splLoi='';
function splLuuHD(){
  const el=document.getElementById('spl-ta'); splNhap=el?el.value:splNhap;
  const h=splDoc(splNhap); if(h.loi.length){splLoi=h.loi.join(' ');render();return;}
  DB.spl=splDS().slice(); const i=DB.spl.findIndex(x=>x.k===h.k);
  if(i>=0&&DB.spl[i].tra){splLoi=splTen(h.k)+' đã trả rồi, không cập nhật được.';render();return;}
  const hd={k:h.k,han:h.han,tong:h.tong,mon:h.mon,tra:null};
  if(i>=0)DB.spl[i]=hd; else DB.spl.push(hd);
  splNhap=''; splLoi=''; open.splThem=false; save(); flash((i>=0?'Đã cập nhật ':'Đã ghi ')+splTen(h.k)+' · '+h.mon.length+' món.','ok');
}
/* nợ SPayLater còn phải trả trong tháng d (vào debtDue → thanhKhoan) */
const splChuaTra=()=>splDS().filter(x=>!x.tra).sort((a,b)=>a.han.localeCompare(b.han));
/* tab Giao dịch: dòng chi BIDV / Ví chưa tách, không dính nợ */
/* A.I hay gán "Trả nợ" cho dòng "Thanh toán SPayLater": vẫn cho tách nếu dòng đó chưa gắn khoản nợ nào (Vy 28/11/2026) */
const coSpl=t=>t.t==='chi'&&t.s!=='tm'&&!t.sg&&!t.spl&&(!['muon','trano','tk'].includes(groupOf(t.c).id)
  ||(groupOf(t.c).id==='trano'&&!t.debt&&/spaylater/.test(noAccent(t.n0||t.n||''))));
let splMo=null;   /* id dòng đang mở hộp SPayLater */
function splMoL(id){splMo=splMo===id?null:id; splNhap=''; splLoi=''; render();}
function splTach(id,k){
  const t=DB.txns.find(x=>String(x.id)===id), hd=splDS().find(x=>x.k===k);
  if(!t||!hd||hd.tra||hd.tong!==t.a)return;
  const sg=maSg('s');
  const parts=hd.mon.map(m=>{const o=Object.assign(splitDong(t,{code:m.c||'',a:m.a},sg),{id:idMoi(),n:m.n,spl:hd.k});
    if(!m.c)delete o.c; if(m.gop)o.gop=m.gop; return o;});
  hoiChot({bo:[t],them:parts},()=>{
    DB.txns=DB.txns.filter(x=>x!==t).concat(parts);
    DB.spl=splDS().map(x=>x.k===k?Object.assign({},x,{tra:{d:t.d,id:String(parts[0].id)}}):x);
    splMo=null; save(); flash('Đã tách thành '+parts.length+' khoản theo '+splTen(k)+'.','ok');});
}
/* chưa có hóa đơn: dán ngay tại dòng, khớp số tiền thì lưu hóa đơn rồi tách */
function splDanTach(id){
  const t=DB.txns.find(x=>String(x.id)===id), el=document.getElementById('spl-ta-'+id); if(!t)return;
  splNhap=el?el.value:splNhap; const h=splDoc(splNhap);
  if(!h.loi.length&&h.tong!==t.a)h.loi.push('Tổng hóa đơn '+money(h.tong)+' khác khoản BIDV '+money(t.a)+'.');
  if(!h.loi.length&&splDS().some(x=>x.k===h.k&&x.tra))h.loi.push(splTen(h.k)+' đã trả rồi.');
  if(h.loi.length){splLoi=h.loi.join(' ');render();return;}
  DB.spl=splDS().filter(x=>x.k!==h.k).concat([{k:h.k,han:h.han,tong:h.tong,mon:h.mon,tra:null}]);
  splTach(id,h.k);
}
function khoiSplL(t){
  if(splMo!==String(t.id))return '';
  const hd=splChuaTra().find(x=>x.tong===t.a);
  if(hd)return `<div class="ho-hop" onclick="event.stopPropagation()"><b>Khớp SPayLater ${splTen(hd.k)}</b> · ${money(hd.tong)} · ${hd.mon.length} món
    <div class="cat-meta" style="margin-top:4px"><span>Tách theo hóa đơn đã ghi, không cần dán lại.</span></div>
    <button class="btn" style="margin-top:8px" onclick="splTach('${t.id}','${hd.k}')">Tách thành ${hd.mon.length} khoản</button></div>`;
  return `<div class="ho-hop ho-bb" onclick="event.stopPropagation()"><b>Hóa đơn SPayLater gồm những gì?</b>
    <div class="cat-meta" style="margin-top:4px"><span>Chưa có hóa đơn nào ${money(t.a)}. Gửi ảnh "Chi tiết hóa đơn" trong Shopee cho A.I, dán kết quả vào đây.</span></div>
    <textarea id="spl-ta-${t.id}" class="spl-ta" placeholder="splhd | 2026-10 | 2026-11-10 | ${t.a}&#10;spl | Tên món | số tiền | mã nhóm | kỳ góp">${esc(splNhap)}</textarea>
    ${splLoi?`<div class="ho-loi">${esc(splLoi)}</div>`:''}
    <button class="btn" style="margin-top:8px" onclick="splDanTach('${t.id}')">Đọc và tách</button></div>`;
}
/* nhãn khoản chi biết trước: bấm để gỡ ra / tính lại (Vy duyệt 06/12/2026) */
function tagDc(t){const x=dcCuaTx(t); if(!x)return '';
  return `<button class="dc-tag${x.bo?' bo':''}" onclick="event.stopPropagation();dcBoL('${t.id}')">${x.bo?'không tính vào dành riêng · tính lại':'dành riêng · '+esc(x.r.ten)+' · gỡ ra'}</button>`;}
/* dòng giao dịch: khoản chuyển mua hộ / khoản tiền vào có phần mua hộ */
function tagMhD(t){
  if(laMhMv(t))return '<span class="mh-tag">Mua hộ · '+esc(t.mh.n)+'</span>';
  const tr=mhTru(t); return tr?'<div class="ho-ghi" style="color:var(--ink-3)">mua hộ '+money(tr)+' không tính · Thực thu '+money(t.a-tr)+'</div>':'';
}
function tagSpl(t){return t.spl?'<span class="spl-tag">SPayLater · '+(t.gop?'góp '+esc(t.gop):'HĐ T'+(+t.spl.slice(5)))+'</span>':'';}
/* tab Nợ: khối SPayLater theo cách sắp xếp của Tổng quan (hai ô + bảng nhiều cấp); trả xong sang Lịch sử */
function khoiSpl(){
  const ds=splChuaTra(), hom=new Date(iso(new Date())+'T00:00');
  const them=`<button class="fold" style="margin-top:${ds.length?0:4}px" onclick="toggle('splThem')"><span style="font-size:13.5px">
      <span class="xomui" data-mui="splThem" data-a="▾" data-b="▸">${open.splThem?'▾':'▸'}</span> ${ds.length?'Thêm / cập nhật hóa đơn':'Thêm hóa đơn SPayLater'}</span></button>
    <div class="xow" data-xo="splThem" data-open="${open.splThem?1:0}"><div class="panel" style="border-radius:0 0 var(--r) var(--r);border-top:0;padding:12px 14px">
      <div class="sm-m">Gửi ảnh "Chi tiết hóa đơn tháng …" trong Shopee cho A.I, dán kết quả vào đây. Hóa đơn cùng tháng đã có thì app cập nhật đè.</div>
      <textarea id="spl-ta" class="spl-ta" placeholder="splhd | 2026-11 | 2026-12-10 | 1311850&#10;spl | Tên món | số tiền | mã nhóm | kỳ góp">${esc(splNhap)}</textarea>
      ${splLoi&&!splMo?`<div class="ho-loi">${esc(splLoi)}</div>`:''}
      <button class="btn" style="margin-top:8px" onclick="splLuuHD()">Đọc hóa đơn</button></div></div>`;
  let h=`<h2 class="hl"><i style="background:${gcA('#C7553A')}"></i><b>SPayLater</b><em>${ds.length?ds.length+' hóa đơn chưa trả':'không có hóa đơn chưa trả'}</em></h2>`;
  if(!ds.length)return h+them;
  const tong=ds.reduce((s,x)=>s+x.tong,0), gan=ds[0], con=Math.round((new Date(gan.han+'T00:00')-hom)/864e5);
  const conChu=d=>d>0?'còn '+d+' ngày':d===0?'hôm nay':'quá hạn '+(-d)+' ngày';
  h+=`<div class="nohai"><div class="nomot ra"><div class="nonhan">CHƯA TRẢ</div><div class="noso">${money(tong)}</div><div class="noph">${ds.length} hóa đơn</div></div>
    <div class="nomot han"><div class="nonhan">HẠN GẦN NHẤT · ${ddmm(gan.han)}</div><div class="noso">${money(gan.tong)}</div><div class="noph">${splTen(gan.k)} · ${conChu(con)}</div></div></div><div class="sp"></div>`;
  const mon=m=>'<div class="c3-r"><span class="c3-n sm-wrap">'+esc(m.n)+'<small class="sm-c">'+(m.c?esc(labelOf(m.c)):'chưa chọn nhóm')+(m.gop?' · góp '+esc(m.gop):'')+'</small></span><b>'+money(m.a)+'</b></div>';
  let x='';
  ds.forEach(hd=>{
    const sau=hd.mon.filter(m=>!m.gop), gop=hd.mon.filter(m=>m.gop), d=Math.round((new Date(hd.han+'T00:00')-hom)/864e5);
    const c=(sau.length?ct2('spa'+hd.k,'Trả sau 1 kỳ',sum(sau),sau.map(mon).join(''),sau.length+' món'):'')
      +(gop.length?ct2('spb'+hd.k,'Trả góp',sum(gop),gop.map(mon).join(''),gop.length+' món'):'');
    x+=ctX('sp'+hd.k,'',splTen(hd.k),hd.tong,'hạn '+ddmm(hd.han)+' · '+conChu(d),c);
  });
  x+=ctT('Chưa trả',ds.map(hd=>splTen(hd.k)).join(' + '),'<b class="am">'+money(tong)+'</b>');
  return h+`<div class="panel"><div class="tk-bang">${x}</div></div><div class="sp"></div>`+them;
}

/* ==================== Đồng bộ Google Drive (Vy duyệt phác thảo 38, 19/12/2026) ====================
   Sổ nằm ở máy như cũ; Drive giữ thêm một bản trong thư mục "Sổ chi tiêu (app tự lưu)" mà Vy mở xem được.
   Quyền drive.file: app chỉ thấy đúng các file do chính nó tạo, không đọc được file khác trong Drive.
   GG = {em, tok, het, md5, bam, doi, luc}: md5 = bản trên Drive lúc khớp lần cuối; bam = vân tay sổ ở máy lúc đó.
     Drive còn đúng md5, máy đổi      → gửi lên.        Drive đổi, máy chưa đổi → lấy về.
     cả hai cùng đổi                  → hỏi Vy, bản không chọn cất vào "Bản cũ".
   Sổ trống KHÔNG BAO GIỜ tự ghi đè sổ trên Drive. */
const GG_ID='865598577039-uv88b78js79k9vj1nglkas9etjaonisg.apps.googleusercontent.com';   /* mã ứng dụng Google của Vy — mã công khai, không phải mật khẩu. Trống = ẩn mục này */
const GG_KHO='sochi:gg', GG_TEN='so-chi-tieu.json', GG_THU='Sổ chi tiêu (app tự lưu)', GG_API='https://www.googleapis.com/';
const GG_QUYEN='https://www.googleapis.com/auth/drive.file';
let GG=null, ggDang=false, ggLai=false, ggLoi='', ggHop=null, ggChon='may', ggBanDs=null, ggT=null, ggHoan=false, ggCham=0;
function ggLuu(){try{GG?localStorage.setItem(GG_KHO,JSON.stringify(GG)):localStorage.removeItem(GG_KHO);}catch(e){}}
/* đã nối và đã gửi được ít nhất một lần */
const ggCo=()=>!!(GG_ID&&GG&&GG.luc);
const ggCoTok=()=>!!(GG&&GG.tok&&GG.het>Date.now());
/* vân tay sổ: không phụ thuộc thứ tự khóa; khóa ngoài cùng đang trống coi như không có; bỏ qua ngày sao lưu */
function ggBam(d){
  const xep=v=>Array.isArray(v)?v.map(xep):v&&typeof v==='object'?Object.keys(v).sort().reduce((o,k)=>{if(v[k]!==undefined)o[k]=xep(v[k]);return o;},{}):v;
  const g={}; Object.keys(d).forEach(k=>{const v=d[k]; if(k==='lastBackup'||!v||(typeof v==='object'&&!Object.keys(v).length))return; g[k]=v;});
  const s=JSON.stringify(xep(g)); let a=0xdeadbeef, b=0x41c6ce57;
  for(let i=0;i<s.length;i++){const c=s.charCodeAt(i); a=Math.imul(a^c,2654435761); b=Math.imul(b^c,1597334677);}
  a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909); b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);
  return s.length+'-'+(b>>>0).toString(36)+(a>>>0).toString(36);
}
/* sau mỗi lần sổ ghi xuống máy: đếm thay đổi chưa gửi, 3 giây sau thì gửi */
function ggSau(){
  if(!GG||!GG_ID)return; const b=ggBam(DB); if(b===GG.cuoi)return;
  GG.cuoi=b; GG.doi=b===GG.bam?0:(GG.doi||0)+1; ggLuu(); ggVeLai();
  clearTimeout(ggT); ggT=setTimeout(()=>ggDong(),3000);
}
async function ggGoi(duong,o){
  let r; try{r=await fetch(GG_API+duong,Object.assign({},o,{headers:Object.assign({Authorization:'Bearer '+GG.tok},(o||{}).headers||{})}));}
  catch(e){throw {ma:'mang'};}
  if(r.status===401){GG.tok='';ggLuu();throw {ma:'quyen'};}
  if(!r.ok)throw {ma:'loi',so:r.status};
  return r;
}
const GG_COT='id,md5Checksum,modifiedTime,parents,appProperties';
const ggDs=async(q,cot)=>(await (await ggGoi('drive/v3/files?spaces=drive&pageSize=100&orderBy='+encodeURIComponent('modifiedTime desc')+'&fields='+encodeURIComponent('files('+(cot||GG_COT)+')')+'&q='+encodeURIComponent(q+' and trashed=false'))).json()).files||[];
const ggTim=async()=>(await ggDs("name='"+GG_TEN+"'"))[0]||null;
const ggTai=async id=>JSON.parse(await (await ggGoi('drive/v3/files/'+id+'?alt=media')).text());
async function ggThuMuc(){
  const c=(await ggDs("name='"+GG_THU+"' and mimeType='application/vnd.google-apps.folder'",'id'))[0]; if(c)return c.id;
  return (await (await ggGoi('drive/v3/files?fields=id',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({name:GG_THU,mimeType:'application/vnd.google-apps.folder'})})).json()).id;
}
async function ggGhi(id,meta,than){
  const v='sochi'+Math.random().toString(36).slice(2);
  const body='--'+v+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+JSON.stringify(meta)+'\r\n--'+v+'\r\nContent-Type: application/json\r\n\r\n'+than+'\r\n--'+v+'--';
  return (await ggGoi('upload/drive/v3/files'+(id?'/'+id:'')+'?uploadType=multipart&fields='+encodeURIComponent(GG_COT),
    {method:id?'PATCH':'POST',headers:{'Content-Type':'multipart/related; boundary='+v},body})).json();
}
const ggTenBan=t=>{const d=new Date(t);return 'ban-cu '+iso(d)+' '+String(d.getHours()).padStart(2,'0')+String(d.getMinutes()).padStart(2,'0')+'.json';};
/* cất bản đang có trên Drive / trên máy thành "bản cũ" trước khi bị thay */
const ggCatDrive=async r=>ggGoi('drive/v3/files/'+r.id+'/copy?fields=id',{method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({name:ggTenBan(r.modifiedTime),parents:r.parents,appProperties:{ban:'1',gd:(r.appProperties||{}).gd||'',luc:r.modifiedTime}})});
const ggCatMay=async()=>ggGhi('',{name:ggTenBan(Date.now()),parents:[await ggThuMuc()],appProperties:{ban:'1',gd:String(DB.txns.length),luc:new Date().toISOString()}},JSON.stringify(DB));
function ggKhop(r,bam){GG.md5=r.md5Checksum; GG.bam=bam; GG.luc=Date.now(); GG.doi=ggBam(DB)===bam?0:Math.max(1,GG.doi||0); ggLoi=''; ggLuu();}
async function ggDay(r){
  if(r&&iso(new Date(r.modifiedTime))!==iso(new Date())){ await ggCatDrive(r); ggBanDs=null; await ggDon(); }   /* mỗi ngày giữ một bản */
  const bam=ggBam(DB), than=JSON.stringify(DB), m={appProperties:{gd:String(DB.txns.length)}};
  if(!r)Object.assign(m,{name:GG_TEN,parents:[await ggThuMuc()]});
  ggKhop(await ggGhi(r?r.id:'',m,than),bam);
}
const ggBanTim=()=>ggDs("appProperties has { key='ban' and value='1' }");
/* bản cũ hơn 30 ngày thì cho vào thùng rác của Drive, nhưng luôn giữ ít nhất 10 bản */
async function ggDon(){try{const ds=(await ggBanTim()).sort(ggMoi), han=Date.now()-30*864e5;
  for(const b of ds.slice(10))if(ggLuc(b)<han)await ggGoi('drive/v3/files/'+b.id+'?fields=id',{method:'PATCH',headers:{'Content-Type':'application/json'},body:'{"trashed":true}'});}catch(e){if(e&&e.ma!=='loi')throw e;}}
const ggLuc=b=>+new Date((b.appProperties||{}).luc||b.modifiedTime), ggMoi=(a,b)=>ggLuc(b)-ggLuc(a);
/* đang gõ hay đang mở hộp thoại */
function ggGo(){const a=document.activeElement, coHop=i=>{const e=document.getElementById(i);return !!(e&&e.innerHTML);};
  return !!(picker||splitting||chotHoi||coHop('hop')||coHop('nshop')||(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName||'')));}
/* Vy đang nhập dở (kể cả màn Kiểm tra, bản nháp ngân sách) thì không thay sổ dưới tay */
const ggRanh=()=>!(pending||NS||ggGo());
function ggNhan(d,r){ DB=soTu(d); memoClear(); clearTimeout(saveT); saveT=null; store.set(JSON.stringify(DB));
  const b=ggBam(DB); GG.cuoi=b; GG.doi=0; if(r)ggKhop(r,b); applyTheme(); render(); }
function ggHopLe(d){ if(!d||!Array.isArray(d.txns))throw {ma:'hong'}; if((d.v||1)>16)throw {ma:'cu'}; return soTu(d); }
async function ggDong(tay){
  if(!GG_ID||!GG||ggHop)return; if(ggHoan&&!tay)return; if(tay)ggHoan=false;
  if(ggDang){ggLai=true;return;}
  if(navigator.onLine===false){ggVeLai();return;}
  if(!ggCoTok()){ggLoi='quyen';ggVeLai();return;}
  ggDang=true; ggLoi=''; ggVeLai();
  try{
    if(!GG.em){const u=(await (await ggGoi('drive/v3/about?fields=user(emailAddress)')).json()).user; GG.em=u.emailAddress;
      if(GG.emCu&&GG.emCu!==GG.em){GG.md5=''; GG.bam=''; GG.luc=0; ggBanDs=null;}   /* tài khoản khác: coi như nối lần đầu */
      delete GG.emCu; ggLuu();}
    const r=await ggTim(), trong=()=>!DB.txns.length, doi=()=>ggBam(DB)!==GG.bam;
    if(!r){ if(!trong())await ggDay(null); }
    else if(r.md5Checksum===GG.md5){
      if(!doi())ggKhop(r,GG.bam);
      else if(trong()&&+(r.appProperties||{}).gd>0)ggHoi('hai',r,ggHopLe(await ggTai(r.id)));
      else await ggDay(r);
    }else{
      const d=ggHopLe(await ggTai(r.id)), b=ggBam(d);
      if(b===ggBam(DB))ggKhop(r,b);
      else if(trong())ggHoi('moi',r,d);
      else if(GG.md5&&!doi()){ if(ggRanh())ggNhan(d,r); else{ggLoi='doi'; clearTimeout(ggT); ggT=setTimeout(()=>ggDong(),15000);} }
      else ggHoi('hai',r,d);
    }
  }catch(e){ggLoi=e&&e.ma||'loi';}
  ggDang=false; ggVeLai();
  if(ggLai){ggLai=false; if(!ggLoi&&!ggHop){clearTimeout(ggT); ggT=setTimeout(()=>ggDong(),500);}}
}
/* ---- hộp hỏi ---- */
function ggHoi(kieu,r,d){ggHop={kieu,r,d,loi:'',dang:false}; ggChon='may'; ggHopVe();}
function ggDeSau(){ggHop=null; ggHoan=true; ggHopVe(); ggVeLai();}
async function ggHopLam(){
  const h=ggHop; if(!h||h.dang)return; h.dang=true; h.loi=''; ggHopVe();
  try{
    const r=await ggTim();   /* trên Drive vừa đổi lần nữa trong lúc hộp đang mở → hỏi lại với bản mới */
    if(!r||r.md5Checksum!==h.r.md5Checksum){ggHop=null; ggHopVe(); ggDong(true); return;}
    if(h.kieu==='moi'||ggChon==='gg'){ if(DB.txns.length)await ggCatMay(); ggHop=null; ggHopVe(); ggNhan(h.d,r); }
    else{ if(iso(new Date(r.modifiedTime))===iso(new Date()))await ggCatDrive(r); await ggDay(r); ggHop=null; ggHopVe(); }
    ggBanDs=null; ggVeLai();
  }catch(e){h.dang=false; h.loi=ggChuLoi(e&&e.ma||'loi'); ggHopVe();}
}
function ggHopVe(){
  let e=document.getElementById('gghop'); if(!e){e=document.createElement('div'); e.id='gghop'; document.body.appendChild(e);}
  e.innerHTML=ggHop?khoiGGHop(ggHop):'';
}
function khoiGGHop(h){
  const khac=(x,y)=>{const co=new Set(y.txns.map(t=>String(t.id))), ds=x.txns.filter(t=>!co.has(String(t.id)));
    return ds.length?' · thêm: '+ds.slice(-3).map(t=>esc(t.n||'')+' '+money(t.a)).join(', ')+(ds.length>3?' và '+(ds.length-3)+' khoản nữa':''):'';};
  const loi=h.loi?`<div class="err">${h.loi}</div>`:'', sau='<button class="btn ghost bd-huy" onclick="ggDeSau()">Để sau</button>';
  if(h.kieu==='moi')return `<div class="bd-veil"><div class="bd-hop"><h3>Đã tìm thấy sổ trên Google</h3>
    <p>${h.d.txns.length} giao dịch · cập nhật ${ggGio(h.r.modifiedTime)}.<br>Máy này chưa có giao dịch nào.</p>${loi}
    <button class="btn" ${h.dang?'disabled':''} onclick="ggHopLam()">${h.dang?'Đang lấy…':'Lấy sổ này về máy'}</button>${sau}</div></div>`;
  const o=(k,ten,d)=>`<button class="gg-o${ggChon===k?' on':''}" onclick="ggChon='${k}';ggHopVe()"><b><span>${ten}</span>${ggChon===k?'<em>✓ chọn</em>':''}</b><small>${d}</small></button>`;
  return `<div class="bd-veil"><div class="bd-hop"><h3>Sổ trên máy và trên Google khác nhau</h3><p>Chọn bản muốn dùng tiếp. Bản còn lại được cất vào "Bản cũ trên Google", không mất.</p>
    <div class="gg-hai">${o('may','Sổ trên máy này',DB.txns.length+' giao dịch'+khac(DB,h.d))}${o('gg','Sổ trên Google',h.d.txns.length+' giao dịch · cập nhật '+ggGio(h.r.modifiedTime)+khac(h.d,DB))}</div>${loi}
    <button class="btn" ${h.dang?'disabled':''} onclick="ggHopLam()">${h.dang?'Đang xử lý…':'Dùng '+(ggChon==='may'?'sổ trên máy này':'sổ trên Google')}</button>${sau}</div></div>`;
}
/* ---- mục trong Cài đặt ---- */
const ggGio=t=>{const d=new Date(t), g=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
  return g+(iso(d)===iso(new Date())?' hôm nay':' ngày '+ddmm(iso(d)));};
const ggChuLoi=m=>({mang:'Chưa kết nối được, app sẽ thử lại',quyen:'Cần nối lại Google',cu:'Sổ trên Google mới hơn bản app này. Tải lại trang để cập nhật app',
  hong:'File sổ trên Google không đọc được',doi:'Có bản mới trên Google, chờ Vy nhập xong',tick:'Chưa tick ô cho phép lưu file vào Drive. Đăng nhập lại và tick ô đó'})[m]||'Google báo lỗi, app sẽ thử lại';
function ggTrangThai(){
  const n=GG.doi||0, c=n?' · '+n+' thay đổi':'';
  if(ggDang)return ['cho','Đang đồng bộ…'];
  if(navigator.onLine===false&&n)return ['cho','Chờ mạng'+c];
  if(!ggCoTok()&&(n||!GG.luc))return ['cho','Cần nối lại'+c];
  if(ggLoi&&ggLoi!=='quyen')return ['cho',ggChuLoi(ggLoi)];
  if(ggHoan)return ['cho','Chưa chọn sổ để dùng'];
  if(!GG.luc)return ['cho','Chưa gửi lần nào'];
  return n?['cho','Chờ gửi'+c]:['xong','Đã đồng bộ '+ggGio(GG.luc)];
}
function khoiGG(){
  if(!GG_ID)return '';
  if(!GG)return `<h2>Đồng bộ Google</h2><div class="empty" style="text-align:left">Sổ tự lưu lên Google Drive của Vy. Đổi máy hay mất máy thì đăng nhập lại là có đủ.
    ${ggLoi?`<div class="err" style="margin-top:8px">${ggChuLoi(ggLoi)}</div>`:''}<div class="sp"></div><button class="btn" onclick="ggXin()">Đăng nhập bằng Google</button></div>`;
  const [l,c]=ggTrangThai();
  return `<h2>Đồng bộ Google</h2><div class="panel">
    <div class="row gg-row"><label>Tài khoản</label><span class="gg-em">${esc(GG.em||'…')}</span></div>
    <div class="row gg-row"><label>Trạng thái</label><span class="gg-tt ${l}"><i></i>${c}</span></div>
    <button class="fold" style="margin:0;border:0" onclick="ggMoBan()"><span>Bản cũ trên Google <small style="color:var(--ink-3);font-weight:500">30 ngày gần nhất</small></span>
      <span class="xomui" data-mui="ggBan" data-a="▴" data-b="▾">${open.ggBan?'▴':'▾'}</span></button>
    <div class="xow" data-xo="ggBan" data-open="${open.ggBan?1:0}"><div>${!ggBanDs?'<div class="gg-ban"><span>Chưa tải được danh sách</span></div>':!ggBanDs.length?'<div class="gg-ban"><span>Chưa có bản cũ nào</span></div>'
      :ggBanDs.map((b,i)=>`<div class="gg-ban"><span>${ggGio(ggLuc(b))}<small>${esc((b.appProperties||{}).gd||'?')} giao dịch</small></span><button class="chk-btn" onclick="ggDungBan(${i})">Dùng lại bản này</button></div>`).join('')}</div></div>
    </div><div class="sp"></div>
    ${ggCoTok()?`<button class="btn ghost" ${ggDang?'disabled':''} onclick="ggDong(true)">Đồng bộ ngay</button>`:`<button class="btn" onclick="ggXin()">Nối lại Google</button>`}
    <div class="sp"></div><button class="btn ghost" onclick="ggThoat()">Đăng xuất Google</button>`;
}
/* chỉ vẽ lại riêng mục này, không render() cả trang */
function ggVeLai(){if(tab!=='set')return; const e=document.getElementById('gg-khoi'); if(e)e.innerHTML=khoiGG();}
async function ggMoBan(){ if(!ggBanDs&&ggCoTok()&&!open.ggBan){try{ggBanDs=(await ggBanTim()).sort(ggMoi);}catch(e){} ggVeLai();} toggle('ggBan'); }
async function ggDungBan(i){
  const b=(ggBanDs||[])[i]; if(!b||!confirm('Dùng lại bản '+ggGio(ggLuc(b))+'? Sổ hiện tại được cất vào "Bản cũ" trước khi thay.'))return;
  try{const d=ggHopLe(await ggTai(b.id)); if(DB.txns.length)await ggCatMay(); ggBanDs=null;
    ggNhan(d); GG.doi=1; ggLuu(); flash('Đã dùng lại bản '+ggGio(ggLuc(b))+' · '+d.txns.length+' giao dịch.','ok'); ggDong(true);}
  catch(e){flash(ggChuLoi(e&&e.ma||'loi')+'.','err');}
}
function ggThoat(){ if(!confirm((GG.doi?'Còn '+GG.doi+' thay đổi chưa gửi lên Google. ':'')+'Đăng xuất? Sổ vẫn còn trên máy này và trên Drive.'))return;
  GG=null; ggBanDs=null; ggLoi=''; ggHoan=false; clearTimeout(ggT); ggLuu(); render(); }
/* ---- xin quyền: sang trang Google rồi quay về. im=1: Google trả lời ngay, không hiện màn nào ---- */
function ggXin(im){
  ghiNgay(); const s=Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2);
  try{localStorage.setItem(GG_KHO+':st',JSON.stringify({s,im:im?1:0}));}catch(e){return;}
  const p={client_id:GG_ID,redirect_uri:location.origin+location.pathname,response_type:'token',scope:GG_QUYEN,state:s};
  if(im)p.prompt='none'; else if(!GG)p.prompt='select_account'; if(GG&&GG.em)p.login_hint=GG.em;
  location.assign('https://accounts.google.com/o/oauth2/v2/auth?'+Object.keys(p).map(k=>k+'='+encodeURIComponent(p[k])).join('&'));
}
/* chạy lúc mở app: đọc sổ tay GG, nhận mã Google vừa trả về rồi xóa ngay khỏi thanh địa chỉ */
function ggMo(){
  if(!GG_ID)return; try{GG=JSON.parse(localStorage.getItem(GG_KHO)||'null');}catch(e){GG=null;}
  const t=String(location.hash||'').slice(1); if(!/(^|&)state=/.test(t))return;
  const q={}; t.split('&').forEach(x=>{const i=x.indexOf('='); q[x.slice(0,i)]=decodeURIComponent(x.slice(i+1).replace(/\+/g,' '));});
  let c=null; try{history.replaceState(null,'',location.pathname); c=JSON.parse(localStorage.getItem(GG_KHO+':st')||'null'); localStorage.removeItem(GG_KHO+':st');}catch(e){}
  if(!c||c.s!==q.state)return;
  if(!c.im)tab='set';
  if(!q.access_token){ if(c.im&&GG){GG.hong=1;ggLuu();} return; }
  if(!String(q.scope||'').split(' ').includes(GG_QUYEN)){ggLoi='tick';return;}
  GG=Object.assign({},GG||{},{tok:q.access_token,het:Date.now()+(+q.expires_in-120)*1000,hong:0});
  if(!c.im){GG.emCu=GG.em||''; GG.em='';}   /* có thể vừa chọn tài khoản khác: hỏi lại Google là ai */
  ggLuu();
}
/* mã của Google chỉ sống khoảng 1 giờ. Mở app mà mã đã hết: xin lại lặng lẽ, chỉ khi có mạng thật và Vy chưa chạm vào gì */
async function ggTuNoi(){
  if(!GG||!GG_ID)return; if(ggCoTok()){ggDong();return;} if(GG.hong||navigator.onLine===false)return;
  const l=Date.now(); if(l-(GG.im||0)<10*60e3)return;
  try{await fetch(GG_API+'generate_204',{mode:'no-cors',cache:'no-store',signal:AbortSignal.timeout(3000)});}catch(e){return;}
  if(ggCham>l||ggGo())return;
  GG.im=l; ggLuu(); ggXin(1);
}
function ggBat(){
  if(!GG_ID)return;
  document.addEventListener('pointerdown',()=>{ggCham=Date.now();},true);
  window.addEventListener('online',()=>{ggVeLai();ggDong();}); window.addEventListener('offline',()=>ggVeLai());
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&GG){ggCoTok()?ggDong():GG.doi?ggTuNoi():0;}});
  ggTuNoi();
}

try{
  const mf={name:'Sổ chi tiêu',short_name:'Sổ chi',display:'standalone',start_url:'.',
    background_color:'#F3F6FB',theme_color:'#F3F6FB',
    icons:[{src:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAWgAAAFoCAYAAAB65WHVAAAIvUlEQVR4nO3dzXEaSxiGUVB5LW0UnhSBFI4dgR2eN3YCugsX1xjxM0BPf2/PnBMA091FPfrcRmK74azHt5eP6jXAUv3+9mNbvYZkDmcjwpBIvFcaaEGG8awx2KvYsCDD8qwh2IvdoCjDeiw11ovalCgDS4r1IjYizMChJYR66A0IM3DJyKEecuHCDFxrxFAPtWBhBu41UqiHWKgwA62NEOroBQozMLfkUD9UL+AUcQZ6SG5N3E+O5MMCli1tmo6aoMUZqJTWoIifFmmHApAwTZdP0OIMJEpoU2mgEw4A4JTqRpWM8NWbBrhWxZVH9wlanIERVbSra6DFGRhZ74Z1C7Q4A0vQs2VdAi3OwJL0atrsgRZnYIl6tG3WQIszsGRzN262QIszsAZztm6WQIszsCZzNa95oMUZWKM52tc00OIMrFnrBjYLtDgDtG1h+V+zA+C4JoE2PQP81aqJdwdanAE+a9HGuwItzgCn3dtId9AAoW4OtOkZ4LJ7WnlToMUZYLpbm+mKAyDU1YE2PQNc75Z2XhVocQa43bUNdcUBEGpyoE3PAPe7pqUmaIBQkwJtegZoZ2pTTdAAoS4G2vQM0N6UtpqgAUKdDbTpGWA+lxprggYIdTLQpmeA+Z1rrQkaINTRQJueAfo51VwTNEAogQYI9SnQrjcA+jvWXhM0QCiBBgj1T6BdbwDUOWywCRoglEADhBJogFD/B9r9M0C9/RaboAFCCTRAKIEGCPWw2bh/Bkiya7IJGiCUQAOEEmiAUAINEEqgAUIJNECorY/YAWQyQQOEEmiAUAINEEqgAUIJNEAogQYIJdAAoQQaIJRAA4QSaIBQAg0QSqABQgk0QCiBBggl0AChBBoglEADhBJogFACDRBKoAFCCTRAKIEGCCXQAKEEGiCUQAOEEmiAUAINEEqgAUIJNEAogQYIJdAAoQQaIJRAA4QSaIBQAg0QSqABQgk0QCiBBgj1pXoBADu/vn7/2fo1n95fn1u/Zi/bx7eXj+pFAOs2R5gPjRhqVxxAqR5x7vmclgQaKNM7mqNFWqCBElWxHCnSAg10Vx3J6udPJdAAoQQa6Cplek1ZxzkCDRBKoAFCCTRAKIEGCCXQAKEEGiCUQAOEEmiAUAINEEqgAUIJNEAogQYIJdAAoQQaIJRAA4QSaIBQAg0QSqABQgk0QCiBBggl0AChBBoglEADhBJogFACDRBKoAFCCTRAKIEGCCXQAKEEGiDUl+oFwM6vr99/tn7Np/fX59avCb0INOXmCPPhaws1I3LFQak541zxHGhJoCnTO5oizWgEmhJVsRRpRiLQdFcdyernw1QCDRBKoOkqZXpNWQecI9AAoQQaIJRAA4QSaIBQAg0QSqABQgk0QCiBBggl0AChBBoglEADhBJogFACDRBKoAFCCTRAKIEGCCXQAKEEGiCUQAOEEmiAUAINEOpL9QKAv+b4tvGn99fn1q9JHwINAeYI8+FrC/V4XHFAsTnjXPEc2hFoKNQ7miI9FoGGIlWxFOlxCDQUqI5k9fOZRqABQgk0dJYyvaasg9MEGiCUQAOEEmiAUAINEEqgAUIJNEAogQYIJdAAoQQaIJRAA4TyB/tD+CYN4JBAF/NNGsAprjgK+SYN4ByBLuKbNIBLBLqAb9IAphDozqojWf18YDqBBggl0B2lTK8p6wDOE2iAUAINEEqgAUIJNEAogQYIJdAAoQQaIJRAA4QSaIBQAg0QSqABQgk0QCiBBggl0AChBBoglEADhBJogFACDRBKoAFCCTRAKIEGCCXQAKEEGiCUQAOEEmiAUAINEEqgAUIJNEAogQYIJdAAoQQaIJRAA4QSaIBQAg0QSqABQgk0QCiBBggl0AChBBoglEADhBJogFACDRBKoAFCCTRAKIEGCCXQAKEEGiCUQAOEEmiAUAINEEqgAUIJNEAogQYIJdAAoQQaIJRAA4QSaIBQAg0QSqABQgk0QCiBBggl0AChBLqjp/fX5+o1bDa163AGzmDt+7+GQAOEEujOqn9qVz8/YQ3Vz09Yg+fXvwemEOgCa/+n5WbjDDYbZ7D2/U8h0EV6v0kS35TOwBmsff+XCHShXm+W5DelM3AGa9//OdvHt5eP6kWw2fz6+v1n69cc7Q3pDJzB2vd/SKABQrniAAgl0AChBBoglEADhBJogFACDRBKoAFCCTRAKIEGCCXQAKEEGiCUQAOEEmiAUAINEOrh97cf2+pFAPCv399+bE3QAKEEGiCUQAOEEmiAUAINEEqgAUI9bDZ/Ps5RvRAA/tg12QQNEEqgAUIJNECo/wPtHhqg3n6LTdAAoQQaIJRAA4T6J9DuoQHqHDbYBA0QSqABQn0KtGsOgP6OtdcEDRBKoAFCHQ20aw6Afk411wQNEOpkoE3RAPM711oTNECos4E2RQPM51JjTdAAoS4G2hQN0N6UtpqgAUJNCrQpGqCdqU01QQOEmhxoUzTA/a5pqQkaINRVgTZFA9zu2oZePUGLNMD1bmmnKw6AUDcF2hQNMN2tzbx5ghZpgMvuaaUrDoBQdwXaFA1w2r2NvHuCFmmAz1q0sckVh0gD/NWqie6gAUI1C7QpGqBtC5tO0CINrFnrBja/4hBpYI3maN8sd9AiDazJXM2b7T8JRRpYgzlbN+unOEQaWLK5Gzf7x+xEGliiHm3r8jlokQaWpFfTuv2iikgDS9CzZV1/k1CkgZH1blj3X/UWaWBEFe0qjeXj28tH5fMBLqkcKkv/WJJpGkhW3ajyv2ZXfQAAxyS0qXwB+1x5ANUSwrxTPkHvSzoYYH3SGhS1mH2maaCXtDDvRE3Q+1IPDFiW5NbELmyfaRpoLTnMO/EL3CfUwL1GCPPOMAvdJ9TAtUYK885wC94n1MAlI4Z5Z9iF7xNq4NDIYd4ZfgP7hBpYQph3FrORQ2IN67GkKO9b5KYOiTUsz1KjvG/xGzxGsGE8awjyodVt+BjBhjxrDPKh1R/AJeIN8xHh8/4DSbVbwJ9tnKUAAAAASUVORK5CYII=',sizes:'360x360',type:'image/png',purpose:'any'}]};
  const l=document.createElement('link'); l.rel='manifest';
  l.href=URL.createObjectURL(new Blob([JSON.stringify(mf)],{type:'application/manifest+json'}));
  document.head.appendChild(l);
}catch(e){}
try{const mq=window.matchMedia('(prefers-color-scheme: dark)');
  const on=()=>{applyTheme();render();};
  mq.addEventListener?mq.addEventListener('change',on):mq.addListener(on);}catch(e){}
try{window.addEventListener('pagehide',ghiNgay);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')ghiNgay();});}catch(e){}
load().then(()=>{applyTheme();layNhap();layChot();layNS();layTab();ggMo();render();ggBat();});
/* mở app khi mất mạng: xem sw.js. Không chạy trong kho của Claude hay khi mở thẳng file */
try{if('serviceWorker' in navigator&&!window.storage&&/^https?:$/.test(location.protocol)){
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{});
  /* xin trình duyệt đừng tự dọn sổ khi máy gần đầy */
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});}}catch(e){}
