# Từ kịch bản đến thao tác chơi

Đề xuất thiết kế dựa trên [bản thảo năm chương](STORY.md). Bản 0.6 đã triển khai chương 1 với một số điều chỉnh. Xem [hướng dẫn bản chơi](OPENING.md). Các chương sau là đề xuất.

## Điều người chơi có thể tự nhận ra

Ở đầu game, cậu muốn biết lúc nào cha về ăn cơm. Ở cuối game, chính cậu là người lo những gia đình khác có cơm ăn hay chưa. Giữ kết thúc mở về cha. Không dùng thư hồi âm hoặc bóng người ở cuối đường để ngầm xác nhận số phận cha.

| Chương | Việc người chơi làm | Dấu hiệu cậu đã thay đổi |
|---|---|---|
| 1 · Khi chiều buông xuống | Nhận gùi ông sửa, thi gom lúa với bạn, nhìn về chỗ để lúa trong bữa khoai | Cậu chọn một giỏ cụ thể để dành cho cha. Dùng một đoạn dây mây mới ở miệng giỏ để người chơi nhận ra nó. |
| 2 · Chuẩn bị cho đêm nay | Cậu giữ miệng giỏ khi mẹ định nhấc lên. Sau câu hỏi của ông, trả quyền điều khiển và chờ người chơi chủ động đến lấy. | Lặp lại động tác nhận gùi ở chương 1. Ông không nhắc, mẹ cũng không thúc. Cho phép đứng lại, nhìn quanh và hỏi chuyện. |
| 3 · Ánh lửa giữa rừng | Lắng nghe người đối diện, thử giã, đổi lượt, đưa võng cho em rồi quay lại cối. | Lúc đầu cậu cố vượt cô bạn. Khi quay lại, cậu đợi bạn nhấc chày mới giã. Lỡ nhịp thì bạn đỡ lượt, không trừ điểm. |
| 4 · Tiếng chày trên sóc Bom Bo | Chia khoai với mẹ, tìm em theo tiếng khóc, trở lại chiếc cối sau khi nguy hiểm qua đi. | Lúc này mọi người đều đang đợi. Chính cú giã của người chơi khởi động lại nhịp cả sóc. Để người chơi nghe rõ tiếng chày đầu tiên rồi những người xung quanh mới nhập vào. |
| 5 · Gửi gạo ra tiền tuyến | Tìm giỏ lúa quen, đem chong chóng và thư đến cho anh chiến sĩ, tiễn đoàn đi rồi về chơi với em. | Giỏ buộc dây mây vẫn còn đó, đã trống. Gạo nhà cậu đã trộn với gạo cả sóc. Cuối cùng cậu cầm chong chóng mới cho em nhìn. |

## Đề xuất triển khai chương 1 trên tuyến liền mạch

| Cảnh | Tích hợp vào game | Phản hồi và điều kiện qua cảnh |
|---|---|---|
| 1.1 · Giấc mơ | Mở bằng tiếng mưa và ký ức cha trao chong chóng. Nối cánh quay trong ký ức với chiếc cũ treo ở nhà. | Cho phép bỏ qua hồi tưởng. Khi trở lại hiện tại vẫn thấy chong chóng. |
| 1.2 · Nhà | Giữ vị trí gùi hiện tại. Ông ngồi ngay bên, kéo nốt sợi mây rồi đẩy gùi ra. Mẹ gọi từ cửa, đi trước ra nương. Võng cạnh chỗ ngủ. | E nhận gùi. Trêu em là tương tác tùy chọn. Chiếc chong chóng vẫn ở nhà đến chương 5. |
| 1.3 · Lối tre | Giữ đường cuộn liên tục. Đặt bà cụ ở hiên nhà trước khoảng rừng. Giữ anh lính đội mũ cối vẫy chào ở bản chơi hiện tại. | Cậu có thể chạy qua. Nếu dừng lại, nghe bà cụ nhắc về con trai. Anh lính chưa kể chuyện gia đình ở đây. |
| 1.4 · Nương | Bạn chờ cạnh bó đầu. Lúc người chơi cúi nhặt, bạn đã đưa được một bó lên vai. Bó thứ hai gợi câu hỏi về cha. | E vẫn gom hai bó. Đợi câu trả lời về bữa cơm và chong chóng kết thúc trước khi đưa âm thanh máy bay vào. Không hiện bảng xếp hạng. |
| 1.5 · Đường về | Tiếng động cơ đến từ xa. Người lớn dừng gặt, cô bạn nép gần cậu. Khi tiếng xa dần, cả hai về qua vạt cây cháy đã thấy lấp ló ở lượt đi. | Nhạc hạ dần. Bạn thôi trêu, bước chậm theo gùi nặng của cậu. Câu hỏi về vạt đất chỉ phát một lần. |
| 1.6 · Bên bếp | E đặt gùi mở chuyện ông kể về sóc cũ. Giữ tiếng bếp trong lúc hiện những mảnh hồi ức. | Chuyển sang bữa ăn, chưa phát trạng thái complete. |
| 1.7 · Bữa khoai | Mẹ đặt khoai vào phần cậu. Cậu nhìn giỏ lúa rồi ngước lên chong chóng. Để mẹ im lặng sau câu hỏi về cha. | Tiếng gọi ngoài sóc vang lên. Mẹ đứng dậy, cậu đi theo. Kết chương ở ngưỡng cửa. |

## Những điểm cần thống nhất

- **Giã gạo ban ngày.** Lời kể trước đó của người dùng nhấn mạnh phá lệ giã cả ngày lẫn đêm. Cảnh 2.1 và 4.2 hiện thiên về ngày làm nương, đêm giã. Có thể để một nhóm ở lại thay phiên giã sau bình minh trong khi nhóm khác ra nương. Cần đối chiếu tư liệu địa phương trước khi gọi đây là tục lệ chung.
- **Lúa vừa gặt và lúa dự trữ.** Cho thấy bó mới gặt được mang đi phơi. Giỏ cậu muốn giữ cho cha là phần đã phơi khô từ trước. Chi tiết này giải thích vì sao có lúa trên sân mà bữa ăn vẫn là khoai.
- **Anh chiến sĩ.** Đề xuất dùng cùng một người ở lần vẫy chào 1.3, lần đỡ gùi 2.3 và lần chia tay 5.4. Giữ một dấu hiệu nhận biết trên ba lô. Lần cuối để cậu vẫy trước, nếu muốn nhấn mạnh việc cậu đã chủ động hơn.
- **Cô bạn.** Cho cô có việc riêng khi không đi cùng cậu. Chẳng hạn cô muốn xong sớm để ra suối bắt cá. Câu rủ ở 5.5 sẽ nối lại một lời hẹn từ 1.4.
- **Ghi âm và tư liệu.** Bản phối hiện có dùng trang nhạc do người dùng cung cấp. Bản thu ghi tháng 8/1970 trong kịch bản cần xác nhận nguồn, tệp và quyền sử dụng trước khi đưa vào game. Các cảnh 3.5, 4.1 và phần kết có thể thử nhịp bằng âm thanh môi trường và chày gỗ.

## Kiểm thử kể chuyện

1. Đi nhanh nhất có thể từ nhà ra nương vẫn biết chong chóng do ai làm và cậu mong điều gì.
2. Quay lại giữa đường không phát lặp lời thoại, không mất bạn đồng hành, không xuất hiện lại đoàn bộ đội.
3. Bỏ qua hồi tưởng vẫn hiểu vì sao cậu giữ giỏ lúa ở chương 2.
4. Khi tắt tiếng, nhìn được nhịp nhấc chày, phản ứng với máy bay và hướng tìm em qua cử chỉ hoặc phụ đề.
5. Kết chương 5, người chơi biết cậu đã trao gì cho ai nhưng vẫn chưa biết cha có nhận thư hay không.
