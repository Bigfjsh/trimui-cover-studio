# TrimUI Cover Studio

**[Mở công cụ trên web](https://bigfjsh.github.io/trimui-cover-studio/)** · [Tải bản HTML dùng offline](https://github.com/Bigfjsh/trimui-cover-studio/raw/refs/heads/main/docs/index.html)

Thả ảnh PNG, JPG hoặc WebP vào trang rồi bấm **Tải icon.png**. Công cụ xử lý ảnh ngay trong trình duyệt. Ảnh bạn chọn không được gửi lên máy chủ.

![Bản xem trước của TrimUI Cover Studio với mẫu thẻ SD](preview.png)

## Tạo bìa cho game port

- Chọn **Thẻ SD**, **Hộp game** hoặc **Ngang**. Đổi tên máy in trên bìa bằng menu phía trên bản xem trước.
- **Vừa khung** giữ trọn ảnh gốc. **Lấp đầy** cho phép cắt ảnh và kéo để chọn vùng hiển thị.
- Mặc định ảnh xuất có kích thước **400 × 300 px**. Với mẫu dọc, hai bên trong suốt. Chọn kích thước khác ở menu dưới bản xem trước nếu port cần.

Kiểm tra trường `icon` trong `config.json` của port. Nếu giá trị là `icon.png`, sao lưu ảnh cũ rồi chép ảnh mới vào cùng thư mục với `config.json`. Một số port kiểm tra mã băm của icon khi khởi động.

## Phát triển

Mở `docs/index.html` trực tiếp để dùng offline. Sau khi chỉnh sửa mã trong `src/`, chạy `node build.cjs` để tạo lại trang và bản HTML độc lập. Không cần cài thêm gói npm.

GitHub Pages phục vụ thư mục `/docs` trên nhánh `main`. Khi cập nhật mã nguồn, hãy đưa cả `docs/index.html` đã tạo lại vào commit.

Đây là công cụ cộng đồng độc lập. Phông chữ [Inter](src/vendor/inter.txt) và [Barlow Condensed](src/vendor/barlow.txt) đi kèm theo giấy phép SIL Open Font License 1.1.
