# Nhà Xe Lan Đạo

Website Next.js 14 + Tailwind cho dịch vụ xe ghép liên tỉnh.

## Chạy website

1. Cài Node.js 18.17 trở lên.
2. Mở Terminal trong thư mục dự án và chạy `npm install`.
3. Chạy `npm run dev`, sau đó mở `http://localhost:3000`.

## Kết nối Google Sheet

1. Mở dự án Google Apps Script đã cung cấp.
2. Dán toàn bộ nội dung của `APPS_SCRIPT.gs` vào file `.gs` rồi triển khai dưới dạng **Web app**.
3. Chọn quyền chạy là tài khoản của bạn và quyền truy cập là **Anyone**.
4. Sao chép URL `/exec` sau khi triển khai, thay URL mẫu `AKfycbz-xxx` tại `config/site.js`.

Đơn đặt xe đi vào sheet **Khách Hàng**; đánh giá đi vào sheet **Đánh Giá**. Apps Script tự tạo dòng tiêu đề khi sheet rỗng và gửi email thông báo đơn về `landao899@gmail.com`.

## Quản trị

Mở `/admin` và đăng nhập bằng tài khoản `admin`, mật khẩu `123456`. Trang này có bảng theo dõi đơn, điểm và đánh giá; nút Google Sheet mở dữ liệu gốc để quản lý trực tiếp.

> Mật khẩu quản trị hiện là mật khẩu mẫu theo yêu cầu và được kiểm tra ở trình duyệt. Khi đưa website lên dùng thật, nên thay bằng cơ chế đăng nhập phía máy chủ.
