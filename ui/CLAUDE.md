# Bom Bo · Bàn giao UI cho Claude

Bạn phụ trách màn chào, menu, hướng dẫn, phụ đề, HUD, tạm dừng và màn kết đoạn. Mở index.html tại gốc dự án để thử trực tiếp. Game hiện chạy HTML Canvas 2D offline, không có bước build. Đọc thêm docs/OPENING.md. Mã mẫu ui/main.js và ui/style.css đang cho vào chơi ngay để thử nghiệm. Hãy thay hai tệp đó và đặt tài nguyên riêng trong ui/assets/. Đường dẫn ảnh trong CSS tính từ ui/style.css, đường dẫn đặt bằng JS tính từ index.html.

## Phạm vi
- Gắn toàn bộ giao diện vào #ui, nằm trên canvas #world trong #stage 16:9. Không sửa core/, không tạo vòng lặp game thứ hai. Dùng IIFE để tránh đụng biến toàn cục của script cổ điển. Không cần sửa index.html nếu giữ tên tệp.
- #ui mặc định pointer-events:none. Bật pointer-events:auto trên menu, lớp chặn khi tạm dừng và điều khiển cảm ứng. Chỉ canvas pixel hóa. Để chữ tiếng Việt rõ và kiểm tra dấu. Giữ khoảng trống cho chân nhân vật, gùi và dấu tương tác.
- Trang mở đầu bình dị. Đề xuất dùng tranh core/art/bay.png làm nền chờ khi vào game, tên game và nút Bắt đầu. Tránh lộ nhiệm vụ tiếp tế ngay đầu. Không thêm nút tiếp tục từ ổ đĩa vì chưa có lưu game. Không thêm bản thu hay nhạc bên ngoài.
- Màn chào sở hữu thời điểm bắt đầu. Bỏ nhánh tự gọi start() trong render của UI mẫu. Đợi ready và người chơi bấm Bắt đầu rồi mới gọi start(). Khi thời gian tải quá ngắn vẫn phải hiển thị màn chào. Chỉ hiện địa điểm và năm lúc mở chương. Khi scene thay đổi, camera vẫn chạy liền mạch, giữ nguyên nút đang nhấn và không phủ màn hình chuyển cảnh. Không làm người chơi phải bấm hai lần.

## API thực tế
window.BomBo là EventTarget, có sẵn trước khi ui/main.js chạy. Đọc snapshot ngay lúc gắn UI, sau đó theo dõi thay đổi. Mỗi lần nhận state hãy coi detail là bản sao chỉ đọc. Không gọi start trong render nếu muốn giữ màn chào.

~~~js
(() => {
  const game = window.BomBo
  const root = document.querySelector('#ui')
  function render(state) {
    // Cập nhật các phần tử theo state, giữ nguyên focus và pointer capture.
    root.dataset.status = state.status
  }
  game.addEventListener('state', event => render(event.detail))
  render(game.snapshot())
  // Nút Bắt đầu gọi game.start() khi status là ready.
})()
~~~

| Trường | Ý nghĩa |
|---|---|
| status | loading → ready → playing ↔ paused → complete. error nếu thiếu ảnh, cho phép tải lại trang |
| scene | home = nhà dài, grove = lối tre, wide = nương lúa |
| task | baby tùy chọn → basket → arrival → clap → drop → strip → rest → store → meal → call |
| label | Nội dung mục tiêu hiện tại bằng tiếng Việt |
| load | -1 chưa có gùi, 0 gùi trống, 1 đã tuốt xong, 2 đã đeo gùi đầy hoặc giao xong |
| near, busy | Hiện nút E khi playing và near và không busy. Riêng strip cần giữ nút khi busy để nhận thao tác thả |
| direction | -1 trái, 1 phải, 0 ngay tại mục tiêu. Dùng khi chưa near |
| message | Lời ngắn hoặc hướng dẫn tạm thời, tự xóa sau 3,4 giây chơi. Ưu tiên hơn label |
| canRun, canSkip, canJump, airborne | Cho phép chân sáo và nhảy từ đầu, kể cả trong nhà. Khi load bằng 2 chỉ đi bộ. Ẩn nút tương tác lúc airborne. |
| muted | Trạng thái tắt âm thanh |

| Lệnh | Hành vi |
|---|---|
| start() | Vào đoạn đầu khi ready hoặc complete |
| pause(), resume() | Dừng và tiếp tục. Core tự dừng khi tab ẩn. UI cần cho phép tiếp tục |
| restart() | Đặt lại toàn đoạn và chơi ngay, không quay lại màn chào |
| mute(true), mute(false) | Tắt hoặc cho phép âm thanh. Âm thanh khởi động sau thao tác chơi |
| input('left', true) | Bắt đầu giữ phím. Tương tự right, run, skip. Gọi với false khi nhả |
| input('use'), input('jump') | Thao tác một lần |

Core xử lý A/D, ←/→, Shift (chạy), C (chân sáo), Space / W / ↑ và E. UI xử lý Escape, focus menu, thao tác cảm ứng. Dùng pointerdown, setPointerCapture và lostpointercapture để không bị kẹt phím. Khi mở menu giữa lượt, gọi pause() trước. Khi complete, dừng ở gùi lúa cạnh bếp, hiện kết đoạn và lựa chọn chơi lại. Chưa chuyển sang chapter 02. Muốn trở về màn chào có thể dùng location.reload().

## Kiểm tra trước bàn giao
1. Mở offline bằng file URL. Không cần mạng, không lỗi console, không tự bắt đầu sau ready.
2. Tab, Enter, Escape và điều khiển chạm dùng được. Thử ở màn hình ngang 1366×768 và 844×390.
3. Khi pause, vị trí, vật lý và đồng hồ đều dừng. Không để phím cũ tiếp tục chạy sau resume.
4. Thử toàn tuyến trong docs/OPENING.md. Không che lời thoại bằng nhãn nhiệm vụ. Thử chơi lại sau complete.
5. tools/chapter.py hiện kiểm UI tạm. Sau khi thay UI cần cập nhật bước bấm Bắt đầu, nút chơi lại và Escape trong bài thử tương ứng.

Tệp tham chiếu hình ảnh gồm docs/home.png, docs/grove.png và docs/field.png. Các tệp này là ảnh chụp bản thử với UI tạm.

## Cuộc gặp ở lối tre
Trong Chapter 1, core/march.js điều khiển cuộc gặp khi đi ra nương. Không cần hộp thoại hoặc nút tương tác. Giữ trống vùng giữa hai nhân vật. march.html mở bản thử tự đi, R để xem lại. Giữ luồng gọi BomBo.start() khi ready trong bản thử.

Nhạc guitar có nút bật tắt riêng qua BomBo.toggleGuitar() và BomBo.snapshot().music. Core nhận phím M, Esc do UI quản lý. Tôn trọng mute toàn cục và tạm dừng.

## Chương 1 bản 0.6

UI mẫu tự gọi start() khi ready để vào trang bìa. Nút Bắt đầu gửi input('use') để mở giấc mơ và bật âm thanh. Nếu thay bằng menu riêng, gọi start() và input('use') cùng lúc trong sự kiện bấm nút.

Đọc chapterScene (1.1 đến 1.7), sequence, cinema, speaker, caption. Hiện phụ đề cả khi cinema bằng false vì có lời chào ngoài đường. Khi cinema bằng true, ẩn di chuyển, vẫn cho phép input('use') ngay cả khi busy để bỏ qua giấc mơ hoặc sang câu sau. Kết thúc chỉ khi status là complete. Không đặt lại camera hoặc thay DOM nút cảm ứng khi chuyển khu vực.

## Nương lúa bản 0.8

- Các task tùy chọn gồm bug, water và giveWater. Dùng label của core. Không yêu cầu hoàn thành trước khi nghỉ.
- Với strip, gọi input('use', true) khi chạm, giữ pointer capture và gửi input('use', false) khi thả hoặc mất capture. Chặn click lặp. Đừng thay DOM nút đang giữ.
- farm cho biết giai đoạn. harvested là chuỗi ba chữ số từ 0 tới 3, theo thứ tự bụi lúa từ trái sang phải. Không cần thanh điểm.
- Khi sequence bằng plane, E tăng tốc cảnh. Phụ đề có cả tín hiệu âm thanh. Khi cinema tắt, kiểm tra busy trước khi nhận thao tác mới.
