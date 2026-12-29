# Bộ kiểm tra và máy chủ xem thử

`app.js` chạy được dưới Node với DOM giả, nên kiểm tra được từng con số mà
không cần mở trình duyệt. Tiền lệ và cách làm ghi trong `CLAUDE.md`.

## Chạy kiểm tra

```
node kiemtra/chay-tat-ca.js
```

| File | Kiểm cái gì |
|---|---|
| `kt-tongquan.js` | Tab Tổng quan: công thức, thứ tự khối, màu, nền, tháng cũ |
| `kt-nhap-tong.js` | Tab Nhập: dòng tổng, chọn / bỏ chọn tất cả |
| `kt-nhap-loi.js` | Tab Nhập: báo dòng dán hỏng, câu lệnh AI ở Cài đặt |
| `kt-nhac-ghi-so.js` | Khối nhắc khi sổ lâu chưa cập nhật |
| `kt-spl-nhap.js` | Tab Nhập: hóa đơn SPayLater chờ bấm Lưu, tự tách khoản thanh toán theo món, bắt trùng theo số dư |
| `kt-dot10.js` | Ứng trước: nhận lại nhiều khoản (khoản cũ trước), dư thành Thu khác, không nhận lại nữa, vẫn chờ 3 ngày, ghi nhận lại tiền mặt; đổi lại dòng chuyển tiền bấm nhầm |
| `kt-dot11.js` | Chuỗi BIDV cùng phút + sửa số dư đọc sai, đối chiếu lại tháng đã chốt, dải số dư theo tháng, khoản cố định tự nhận / chọn tay / không trả, Quỹ phòng PCN, chốt sổ bước 5 nhóm vượt hạn mức |
| `kt-dot12.js` | Lập ngân sách tháng mới bốn bước (Góp → Khấu trừ 1–5 kỳ → Hạn mức → Chốt), khoản chi biết trước, kế hoạch góp cố định theo tháng, Lập lại ngân sách |
| `kt-dot14.js` | SPayLater trong bước lập hạn mức: món đến hạn nằm trong hạn mức nhóm, dòng Nợ hiện nhưng không trừ lần hai, món chưa có nhóm phải chọn nhóm, ngày trả khả dụng không nhảy |
| `kt-dot15.js` | ★ Thành tựu (cho đi không nhận lại) không tính vào hạn mức nhóm: không vượt, không khấu trừ, không ăn khoản chi biết trước; vẫn ở (3) Thực chi và số dư; không áp cho Tiết kiệm, Cho mượn, Trả nợ; bấm ★ báo rõ · Hộp Góp trước nhập nhiều khoản một lần: mọi mục tiêu cùng lúc (nút Chia đều luôn thấy), thêm mục tiêu mới kèm hạng mục, thêm nhiều khoản chi biết trước, dòng sai khóa nút Xong |
| `kt-dot16.js` | Đổi nhóm của khoản cố định chỉ áp dụng từ tháng đang mở: tháng đã qua giữ nhóm cũ (`nhomCu`), không tự vượt; tháng này tự nhận giao dịch ở nhóm mới; sửa nhiều lần trong tháng không thêm mốc |
| `kt-dot17.js` | ★ Thành tựu chỉ để ghi nhận, ô "Không tính vào hạn mức nhóm" riêng (`t.nhm`, sổ v16); đánh dấu khoản chi góp cho mục tiêu (`t.mt`, `gopConGiu`); Tiết kiệm tự bù trừ tháng thiếu cũ nhất (`soTK`, `henChia`); tab Mục tiêu |
| `kt-dot18.js` | Hai nguồn để dành MB, ZaloPay: nằm trong Số dư, không tính vào tiền tiêu được; góp / rút mục tiêu bằng chuyển vào / ra MB (`deDong`, `mvGoal`, `gopTx`, `tkMv`); ZaloPay = Quỹ dự phòng; chốt khớp 5 nguồn, bản chốt cũ không báo lệch; hiển thị xếp riêng |
| `kt-dot19.js` | Đổi nguồn khoản chuyển đã lưu (`mvNguon`), chi / thu đã lưu ↔ chuyển nguồn (`doiMvL`, `mvVeLuu`), tháng đã chốt thì hỏi; đổi hạng mục khoản cố định ngay trên dòng (`fxDoiMuc`) |
| `kt-dot20.js` | Nhắc góp cuối tháng thay khối Mục tiêu ở Tổng quan (`gopNhac`, `khoiGopNhac`), thẻ Đã chi (nhãn Thực chi, Đã thu · tính đến), xổ từng nguồn − đỏ / + xanh lá (`ngBen`); v=56: Xem chi tiết xổ tới giao dịch, Chi linh hoạt không lẫn góp mục tiêu, KẾT QUẢ (dòng (8) gồm khoản chi biết trước, Cần để dành xổ, ô Đang dùng) |
| `kt-dot21.js` | v=58: lập (lại) ngân sách sau ngày trả hóa đơn SPayLater vẫn theo quy tắc v=49 — `splHan(d,1)` tính cả hóa đơn đã trả có hạn trong tháng vào hạn mức nhóm; `noLapNS` không trừ lần nữa |
| `kt-dot22.js` | v=59 (phác thảo 35): lập ngân sách lấy thu theo số thật (`thuNS`: kỳ đã về đúng số, kỳ chưa về trung bình 3 tháng / Vy sửa `NS.uoc`, Thu nợ ròng), tab Ngân sách dùng cùng số; chia vượt bắt buộc hẹn thu bù (`nsHopHT`, `nsGhiHT` ghi `DB.lichThu` đợt `ns:1`), chốt lưu `uoc` / `ht` |
| `kt-dot23.js` | v=62 (phác thảo 37): thẻ Số tiền còn lại được dùng để chi — cả hai âm lấy số thiếu ít hơn + nút bắt buộc Lập lại ngân sách; Số dư hiện tại + tag tạm tính → số sau khi tiền về, mốc `kdDongTien`; (10) Tiết kiệm & Đầu tư cùng cấp Góp mục tiêu; Ngân sách › Tình hình thực hiện: Hạn mức linh hoạt (không cộng cố định), nút Bù phần vượt chỉ ở nhóm vượt |
| `kt-dot24.js` | v=64: tải lại trang vẫn đúng tab / mục con / tháng (`giuTab`, `layTab`), ghi sổ ngay khi trang sắp đóng (`ghiNgay`), điều kiện của `sw.js` (mở app khi mất mạng) |
| `kt-dot25.js` | v=65 (phác thảo 38): đồng bộ Google Drive với Drive giả và hai máy giả — nối, mất mạng, máy mới, hai máy cùng sửa, mã hết hạn, bản cũ; sổ trống không bao giờ ghi đè Drive; v=66 (phác thảo 39): đã nối thì thôi tải file sao lưu, nhắc theo ngày đồng bộ |
| `kt-dot26.js` | v=67: mã giao dịch không trùng khi lưu nhiều khoản cùng lúc; sổ cũ có mã trùng thì tự tách, giữ mã cho khoản hóa đơn SPayLater trỏ tới, hai máy ra cùng kết quả |
| `kt-dot27.js` | v=67 (phác thảo 40): khoản đã nhập / đang nhập là tiền quỹ phòng — góp, trả lại, đổi lại, xóa; số dư không đổi; Thu khác chung chung thì bắt chọn nhóm |
| `kt-dot28.js` | hẹn thu tự đặt và hẹn thu lúc lập ngân sách trùng ngày là một lời hẹn: thu đủ thì hết báo, thu thiếu vẫn báo |
| `kt-dot29.js` | v=68 (phác thảo 41): chốt / sửa / mở lại khoản chi biết trước, phần dư vào Tiết kiệm; hẹn thu lại; cảnh báo xổ tại dòng; tổng quỹ NET |
| `kt-dot30.js` | v=69 (phác thảo 21): mục tiêu góp đủ tự ghi ★ Thành tựu, ngày đạt, bốn chỗ hiện, Đã xem |
| `kt-dot31.js` | v=69: phát sinh sau khi chốt ngân sách vào Tiết kiệm (`nsPS`, `thuGoc`); tiền quỹ phòng luôn giữ đủ, không trừ hai lần (`quyCon`, `laMtQuy`) |
| `kt-dot32.js` | v=70: phân bổ khoản phát sinh rồi chốt lại (`psLuu`), vay và trả trong tháng ghi hai chiều, ngày hẹn chuyển quỹ phòng (`quyHen`), thẻ Đã chốt, chi tiết nhóm xổ theo cấp |
| `kt-dot33.js` | v=73: mục tiêu Góp quỹ phòng (phần Vy góp) nằm trong Cần để dành, tách khỏi tiền giữ hộ; chuyển chung một lần; dòng Chuyển quỹ phòng trong khung ngân sách (`quyNS`); v=76: phải bù tiền quỹ phòng (`quyBuCan`) |
| `kt-dot34.js` | v=75: một nút Thêm mục tiêu / khoản chi, tự nhận diện theo tháng cần đủ tiền (`loaiThem`, `themDc`, `mtVeDc`), phần Vy góp quỹ phòng là khoản chi biết trước |
| `kt-dot35.js` | v=79: còn phải chuyển lúc chốt sổ đã trừ khoản góp (`chiaGop`), góp thiếu dồn sang tháng sau (`mtConThieu`), khối Nhóm vượt hạn mức ở Tổng kết (`nvDs`, `khoiNhomVuot`) |
| `kt-dot36.js` | v=80: khoản chuyển MB có tick mục tiêu trả lời hẹn lúc chốt sổ tháng trước (`traHenCT`), không cộng hai lần |
| `kt-dot37.js` | v=83: phần Vy góp quỹ phòng không hiện thành Đã thu / Đã chi riêng khi xổ ZaloPay (`laVyGop`), vẫn ở danh sách góp quỹ và Thực chi |
| `kt-dot38.js` | v=84: thẻ Quỹ phòng PCN (NET, khớp / dư / chưa chuyển), tiền của Vy ở ZaloPay (`zpVy`, `zpQuyCo`, `zpLech`, `zpDuMax`), xổ ZaloPay theo mục (`zpPhan`), "Tiền này là" (`zpmO`, Chi quỹ phòng), đối chiếu ra tiền lãi, ô nhóm một lựa chọn |
| `kt-dot39.js` | v=85: tab Mục tiêu sửa bằng hộp thoại (`mtNoi`: thêm, sửa, xóa hỏi lại, sửa số tiền khoản chi biết trước, Quỹ dự phòng) |
| `kt-dot40.js` | v=86: nút Góp mục tiêu ở ô nhóm (`coMTp`, `pkMT`, `mtMa`), gửi tiết kiệm cho mục tiêu không tính vào Tiết kiệm, nút mục tiêu ở khoản chuyển MB (`mvMtPill`, `mtcLuu`), chia khoản chuyển vào ZaloPay (`zpcMo`, `zpcLuu`, `zpcVy`, `zpcBo`) |
| `kt-dot41.js` | v=87: khoản nạp ZaloPay đã chia phần hiện + xanh (`ngZp`), khoản cố định trả từ 85% ghi đúng số đã chuyển ở bảng Chi phí cố định (`vBudRun`) |
| `kt-dot42.js` | v=88: sửa / xóa / thêm khoản cố định ở Tình hình thực hiện (`fxThang`, `fxSua`, `fxXoa`, `fxThem`, `fxPSDs`, `fxKhung`): tháng đã qua giữ số cũ, đã chốt ngân sách thì chênh lệch vào Phát sinh |
| `kt-dot43.js` | v=89: tag Mua hộ (`mhThang`, `dongMuaHo`, `mbMucDich`): tiền mua hộ không vào thu, chi; dòng ± Tiền mua hộ giữ bảng (1)…(5) khớp số dư; tag ngoài ô nhóm, bảng Chọn nhóm không còn khối quỹ / góp mục tiêu |
| `kt-dot44.js` | v=90: hộp Đối chiếu khoản cố định chưa trả đủ (`fxdcSo`, `fxdcNoi`, `fxdcLuu`): tick một hay nhiều khoản đã trả, bỏ từng khoản; khoản đã trả không có nút Đối chiếu |
| `kt-dot45.js` | v=91: khoản chuyển MB có tag Mua hộ không tính là đã chuyển Tiết kiệm (`tkMv`, `traHenCT`, `tongKet`) |
| `kt-dot13.js` | Tab Ngân sách › Lập ngân sách dùng chung khung bốn bước (đang lập / đã chốt chỉ đọc / tháng trước chưa chốt sổ), học quy tắc "dùng nhiều việc", tháng đã chốt sổ chỉ xem |
| `kt-ung-nhieu.js` | Chọn nhiều khoản ứng ở tab Giao dịch (gắn sau khi lưu) và Ghi tay, dư thành Thu khác |
| `kt-nhap-giu.js` | Tab Nhập: không bỏ khoản trùng ngày-số tiền-người khác giờ, giữ màn Kiểm tra khi thoát app, nhóm Gia đình & Mối quan hệ XH |

Mỗi bài dựng `Date` giả nên kết quả không đổi theo ngày chạy.
`so-mau.js` sinh sổ mẫu bằng hạt giống cố định — chạy bao nhiêu lần cũng ra
đúng một sổ, nên số liệu trong bài kiểm tra so sánh được.

`nap-app.js` không phải bài kiểm tra: nạp `app.js` dưới Node rồi đổ một sổ vào để lấy số
(`const {E,dat,M}=require('./nap-app.js')({hom:'2026-12-06'}); dat('<file sổ>.json', new Date(2026,11,1));`).
Dùng trong script tạm để NGOÀI thư mục dự án; file này không chứa số liệu thật.

## Xem thử trên trình duyệt

```
node kiemtra/server-so-that.js    # cổng 8765 — SỔ THẬT của Vy
node kiemtra/server-so-mau.js     # cổng 8767 — sổ mẫu, mở /nap một lần để nạp
```

Hai cổng khác nhau là **cố ý**: kho dữ liệu của trình duyệt tách theo cổng,
nên nghịch sổ mẫu ở 8767 không bao giờ đụng được vào sổ thật ở 8765, cũng
không đụng bản trên điện thoại.

Sổ mẫu cố ý để trống 3 ngày gần nhất để thấy khối nhắc ghi sổ.

## Khi thêm công thức mới

Theo rule `.claude/rules/calculations.md`: đưa ví dụ bằng số cho Vy duyệt
trước, viết code sau, rồi thêm điểm kiểm vào đây và cập nhật mảng `R` trong
`vInfo()`. Bài kiểm tra nên có cả **điểm canh ngược** — thứ gì KHÔNG được
xuất hiện — vì phần lớn lỗi bắt được trong dự án này là loại đó.
