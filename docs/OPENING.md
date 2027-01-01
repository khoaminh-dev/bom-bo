# Chương 01 · Khi chiều buông xuống

## Bản chơi 0.8.0

Khoảng ba đến bốn phút theo tuyến chính nếu chờ hết lời thoại và dùng chân sáo ra nương. Chọn Bắt đầu. E bỏ qua giấc mơ hoặc sang câu thoại tiếp theo. Esc tạm dừng. M bật tắt nhạc riêng.

| Cảnh | Thao tác và phản hồi |
|---|---|
| 1.1 | Mưa, cha cõng con, hai bàn tay trao chong chóng. Mẹ gọi về hiện tại. |
| 1.2 | Tùy chọn đi trái và E trêu em. Đi phải, E nhận gùi ông vừa buộc lại. Mẹ lên nương trước. |
| 1.3 | Qua hiên nhà, chào bà, gặp đoàn người hành quân. Dừng hoặc đi tiếp tùy ý. |
| 1.4 | Chạy đuổi chim hoặc E vỗ tay. Tùy chọn bắt châu chấu. Đặt gùi, giữ E tuốt ba bụi lúa. Hai đứa nói chuyện trong lúc làm. Có thể mang nước cho mẹ trước khi nghỉ cùng bạn. |
| 1.5 | Đến cạnh gùi, E nghỉ. Mẹ nghe tiếng động cơ, chim vụt lên, bạn gọi cậu bé và mẹ cúi che cả hai. E tăng tốc. Đeo gùi xong đi trái về cùng bạn và mẹ. Dừng ở vạt cây cháy. |
| 1.6 | E đặt gùi bên bếp. Ông kể về lần qua suối đến Nửa Lon. |
| 1.7 | Đi trái lại gần mâm rồi E. Mẹ chia khoai. Khi nghe tiếng gọi, đi phải theo mẹ ra cửa để kết chương. |

Đối thoại được rút gọn cho nhịp chơi. Giấc mơ và ký ức vượt suối được dựng trực tiếp trong game, có chuyển động nhân vật trên nền tranh. Màn tiêu đề vẫn dùng tranh có hiệu ứng mưa. Chưa lồng tiếng. Khung cảnh và lời thoại gia đình là hư cấu. Xem STORY.md để đối chiếu bản thảo.

Chạy python tools/story.py với Playwright và Chrome để kiểm thử tuyến chính. tools/trail.py kiểm tra các điểm nối. tools/march.py kiểm tra phản ứng của đoàn quân theo tốc độ người chơi.

## Căn cứ cho gian nhà
- [Bảo tàng Dân tộc học Việt Nam, Người Xtiêng](https://www.vme.org.vn/vi/c/category-194/nguoi-xtieng-p1.html) mô tả nhiều gia đình trong nhà dài, mỗi gia đình có một bếp. Cảnh mở đầu chỉ thể hiện gian sinh hoạt của gia đình cậu bé.
- [Địa chí Bình Phước, tập II, tr. 341](https://binhphuoc.gov.vn/uploads/binhphuoc/about/dia-chi-tinh-binh-phuoc-tap-2.pdf#page=341) mô tả mái cỏ tranh hoặc lá mây xuống thấp, phên tre nứa, cửa đầu hồi và nhà không có cửa sổ của nhóm Bù Lơ.
- [Tư liệu phục dựng tại sóc Bom Bo](https://binhphuoc.gov.vn/vi/news/Hoat-dong-huyen-thi/Tai-hien-khong-gian-sinh-hoat-nha-dai-truyen-thong-cua-dong-bao-S-Tieng-tai-soc-Bom-Bo-9729.html) là cơ sở cho sạp ngủ lồ ô, sạp chén bát, củi và bếp. Phục dựng dựa một phần vào khảo sát ở sóc Bù Môn. Chưa có tư liệu xác nhận căn nhà cụ thể tại Nửa Lon năm 1965. Vị trí đạo cụ, tỷ lệ cửa và ánh nắng là lựa chọn dàn cảnh.

## Lối tre năm 1965

Người S’tiêng ở sóc Bom Bo giã gạo nuôi quân trong thời gian chuẩn bị chiến dịch Đồng Xoài – Phước Long. Xem [ký sự của huyện Bù Đăng](https://budang.binhphuoc.gov.vn/vi/news/tuyen-truyen-le-hoi/ky-su-nghe-tieng-chay-tay-nho-bom-bo-huyen-thoai-4224.html) và [lời kể trên Báo Bình Phước](https://baobinhphuoc.com.vn/news/1/158165/noi-cuoi-duong-truong-son-huyen-thoai).

Ảnh tham khảo về cách mang hành lý và dáng đi gồm [ảnh Trường Sơn của TTXVN](https://dantocmiennui.baotintuc.vn/nho-nhung-ngay-xe-doc-truong-son-di-cuu-nuoc-post174253.html) và [ảnh đồng bào Tây Nguyên trên báo Nhân Dân](https://special.nhandan.vn/lich-su-lau-doi/index.html). Tư liệu về nghề đan gùi S’tiêng có trong [Di sản Bình Phước, tr. 42](https://binhphuoc.gov.vn/uploads/binhphuoc/news/2024_06/noi-dung-tap-chi-so-87-2024.pdf#page=42).

Cuộc gặp giữa em bé, hai người mang gùi và bảy anh bộ đội là tình tiết hư cấu. Chưa có ảnh đối chứng tại chính sóc Bom Bo năm 1965 cho đội hình, trang phục và địa hình trong cảnh.
