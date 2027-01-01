# Tính COD cho shop bán hàng online

[Tính tiền thu hộ miễn phí](https://goidon-hieu.pages.dev/tinh-cod) hoặc tải `index.html` rồi mở trên trình duyệt. Không cần máy chủ, thư viện ngoài hay tài khoản. Công cụ không ghi dữ liệu đơn hàng vào bộ nhớ trình duyệt.

## Ví dụ

| Khoản | Thành tiền |
| --- | ---: |
| 2 áo giá 129.000 đ | 258.000 đ |
| 1 túi giá 59.000 đ | 59.000 đ |
| Phí giao | 25.000 đ |
| Khách đã đặt cọc | −50.000 đ |
| **Còn thu khi giao** | **292.000 đ** |

Nhập từng mức giá và số lượng, sau đó thêm phí giao và tiền cọc. Bấm **Sao chép tin nhắn** để lấy nội dung xác nhận cho khách. Nếu khách cọc nhiều hơn tổng đơn, số tiền cần hoàn sẽ hiện thay cho số phải thu.

Nhập 129000 hoặc 129.000, tránh ghi 129k. Giới hạn mỗi đơn là 30 dòng hàng, giá từng món tối đa 999.999.999 đồng và số lượng mỗi dòng từ 1 đến 999. Tải lại trang sẽ xóa dữ liệu vừa nhập. Hãy tự đối chiếu tiền cọc trước khi xác nhận.

## Kiểm tra

Chạy `node test.mjs` bằng Node.js 20 trở lên. Các ca kiểm thử dùng dữ liệu giả định. Mã có sử dụng AI hỗ trợ.

Nếu cần quản lý nhiều đơn trong một buổi live, [Gói Đơn](https://goidon-hieu.pages.dev/) là bản thương mại riêng có kiểm tra trùng, in phiếu và xuất Excel.