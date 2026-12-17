# TrimUI Cover Studio

**[Mở công cụ trên web](https://bigfjsh.github.io/trimui-cover-studio/)** · [Tải bản HTML dùng offline](https://github.com/Bigfjsh/trimui-cover-studio/raw/refs/heads/main/docs/index.html)

Thả ảnh PNG, JPG hoặc WebP vào trang rồi bấm **Tải icon.png**. Công cụ xử lý ảnh ngay trong trình duyệt. Ảnh bạn chọn không được gửi lên máy chủ.

![Bản xem trước của TrimUI Cover Studio với mẫu hộp 3D](preview.png)

## Tạo bìa cho game port

- Chọn **Hộp 3D**, **Thẻ SD** hoặc **Ngang**. Đổi tên máy in trên bìa bằng menu phía trên bản xem trước.
- Với **Hộp 3D**, chọn một trong tám màu có sẵn, dùng vòng màu hoặc nhập mã HEX như `#1E88E5`. Màu áp dụng cho tem GAME PORT và gáy hộp, giữ nguyên màu tranh.
- **Lấp đầy** là mặc định khi chọn ảnh bìa mới hoặc bấm **Đặt lại**. Kéo ảnh để chọn vùng hiển thị. Chọn **Vừa khung** nếu muốn giữ trọn ảnh gốc.
- Mặc định **Ports · 500 × 500 · Cả 3 mức** dành cho Brick Pro StockOS. Hộp 3D nằm trong khung 200 × 300 px trên nền trong suốt. Lề được tính theo số đo của lưới 3 × 2 để chừa chỗ cho tên game.
- Nếu chỉ xem ở mức lớn, chọn **Ports · 500 × 500 · Mức lớn** để dùng hộp 250 × 375 px. Bản này có thể đè lên tên game ở lưới 3 × 2.
- **Ports · 200 × 200** giữ cách căn cũ với hộp 100 × 150 px. Khi phóng lớn, hình có thể lộ điểm ảnh.
- **200 × 200 sát mép** và **300 × 300** tận dụng toàn bộ chiều cao hoặc chiều rộng, có thể lấn tên game ở lưới 3 × 2. **400 × 300** có thể bị kéo dài ở lưới vừa và nhỏ.

Nên thả ảnh gốc có độ phân giải cao vào trang. Khi xuất PNG nhỏ, công cụ thu trực tiếp từ bản dựng lớn bằng bộ lọc Lanczos 3 và tăng nhẹ tương phản ở các chi tiết. Phóng lại một PNG đã thu nhỏ sẽ không khôi phục được chi tiết gốc.

Kiểm tra trường `icon` trong `config.json` của port. Nếu giá trị là `icon.png`, sao lưu ảnh cũ rồi chép ảnh mới vào cùng thư mục với `config.json`. Một số port kiểm tra mã băm của icon khi khởi động.

## [Tạo icon ứng dụng](https://bigfjsh.github.io/trimui-cover-studio/#apps)

Thả ảnh vào tab **Icon ứng dụng**. Với app đã có sẵn, thả kèm `config.json` để công cụ tự chọn cách căn và giữ đúng tên tệp PNG. Cả hai tệp chỉ được đọc trong trình duyệt.

- **App mới** dùng `icontop` như các ứng dụng mặc định trên Brick Pro StockOS 1.1.1. Đặt `"icon": ""` và `"icontop": "icon.png"` trong `config.json`. Ảnh nằm trong khung 200 × 200 px, lề đều 50 px.
- **App đang dùng `icon`** có thể giữ nguyên cấu hình. Công cụ căn hình vào khung 160 × 160 px, cách mép trái 70 px và mép trên 40 px để khớp vùng nhám của lưới 3 × 2. Ở các mức khác, hình có thể nhỏ hơn hoặc lệch so với app dùng `icontop`.

Công cụ tự bỏ lề trong suốt, giữ tỉ lệ và bo góc. Chọn **Trên máy** để so với hai icon mẫu hoặc **Ảnh PNG** để xem phần trong suốt. Tải PNG 300 × 300 px rồi chép vào đúng đường dẫn của app sau khi sao lưu ảnh cũ. Tên app và hình nền chỉ xuất hiện trong bản mô phỏng.

## Khung hộp trong suốt

Mẫu vỏ hộp của **fbsgames** được tải từ [Cover Generator của xErik444x](https://xerik444x.github.io/caratula_generator/). Công cụ chỉ giữ viền nhựa và bản lề, bỏ toàn bộ phần in cũ rồi ghép tem TrimUI mới trên máy của bạn. Yêu cầu tải [khung PNG](https://xerik444x.github.io/caratula_generator/img/cover.png) không chứa ảnh bìa hoặc tên game. Nếu không tải được đúng phiên bản của khung, công cụ dùng mẫu 3D dự phòng có sẵn trong HTML.

## Phát triển

Mở `docs/index.html` trực tiếp để dùng offline. Sau khi chỉnh sửa mã trong `src/`, chạy `node build.cjs` để tạo lại trang và bản HTML độc lập. Không cần cài thêm gói npm.

GitHub Pages phục vụ thư mục `/docs` trên nhánh `main`. Khi cập nhật mã nguồn, hãy đưa cả `docs/index.html` đã tạo lại vào commit.

Đây là công cụ cộng đồng độc lập. Phông chữ [Inter](src/vendor/inter.txt) và [Barlow Condensed](src/vendor/barlow.txt) đi kèm theo giấy phép SIL Open Font License 1.1.
