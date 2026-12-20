/* Chạy hết bài kiểm tra: node kiemtra/chay-tat-ca.js */
const {execFileSync}=require('child_process'), path=require('path');
const bo=['kt-tongquan.js','kt-nhap-tong.js','kt-nhap-loi.js','kt-nhac-ghi-so.js','kt-ngay-no.js','kt-chot-so.js','kt-hen-thu.js','kt-trung.js','kt-thu-du.js','kt-rut-tien.js','kt-dot8.js','kt-tong-ket.js','kt-dot9.js','kt-spl-nhap.js','kt-nhap-giu.js','kt-dot10.js','kt-ung-nhieu.js','kt-dot11.js','kt-dot12.js','kt-dot13.js','kt-dot14.js','kt-dot15.js','kt-dot16.js','kt-dot17.js','kt-dot18.js','kt-dot19.js','kt-dot20.js','kt-dot21.js','kt-dot22.js','kt-dot23.js','kt-dot24.js','kt-dot25.js','kt-dot26.js','kt-dot27.js','kt-dot28.js','kt-dot29.js','kt-dot30.js','kt-dot31.js','kt-dot32.js','kt-dot33.js'];
let loi=0, diem=0;
for(const f of bo){
  let r, chet=false;
  try{ r=execFileSync(process.execPath,[path.join(__dirname,f)],{encoding:'utf8'}); }
  catch(e){ r=(e.stdout||'')+(e.stderr||''); loi++; chet=!/✗/.test(r); }
  const d=(r.match(/✓ /g)||[]).length; diem+=d;
  const x=r.split('\n').filter(l=>l.includes('✗'));
  /* file chết giữa chừng (lỗi JS) thì không có dòng ✗ nào — vẫn phải báo ✗, không được ✓ */
  if(chet)x.push('✗ CHẾT GIỮA CHỪNG: '+((r.match(/\w*Error[^\n]*/)||[''])[0]));
  console.log((x.length?'✗':'✓')+'  '+f.padEnd(20)+d+' điểm');
  x.forEach(l=>console.log('      '+l.trim()));
  if(x.length)loi++;
}
console.log('\n'+(loi?'✗ CÒN LỖI':'✓ TẤT CẢ ĐỀU ĐẠT')+' — tổng '+diem+' điểm');
process.exit(loi?1:0);
