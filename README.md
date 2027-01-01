# Bom Bo · Chương 01

Mở index.html trong Chrome hoặc Edge để chơi ngoại tuyến. Không cần cài thư viện. Đây là bản phát triển của đoạn mở đầu, sử dụng Canvas 2D và JavaScript. Chọn Bắt đầu hoặc nhấn E. Nhấn E lần nữa để bỏ qua giấc mơ. Lời thoại tự chạy, E chuyển sang câu kế tiếp.

- A/D hoặc ← → để đi. Đi liền một mạch từ nhà qua lối tre ra nương và quay về. E để trêu em bên trái, nhận gùi của ông bên phải, vỗ tay đuổi chim, tuốt lúa, đặt gùi rồi ngồi vào mâm. Khi có tin, đi theo mẹ ra cửa.
- Giữ Shift để chạy hoặc C để đi chân sáo, Space / W / ↑ để nhảy. Dùng được ngay trong nhà và ngoài đường cho đến khi gùi đầy. Esc tạm dừng hoặc tiếp tục.
- Cốt truyện và tuyến kiểm thử nằm trong docs/OPENING.md.
- Chuyển giao UI qua ui/CLAUDE.md. Tài nguyên giao diện đặt trong ui/assets/.
- core/chapter.js điều khiển trạng thái và camera. core/motion.js xử lý khớp chân. core/nature.js xử lý môi trường, hiệu ứng và âm thanh. core/art/ chứa tranh nguồn.

Bản 0.8.1 kết thúc khi cậu theo mẹ ra cửa sau bữa khoai. Chưa có lưu tiến độ hoặc lồng tiếng. Kịch bản trong core/story.js, nhân vật trong core/people.js, cử chỉ trong core/acting.js và hồi tưởng trong core/memories.js. Xem docs/REVIEW-CH01.md để đọc đánh giá từng cảnh. Lối tre mở ra một khoảng rừng có đoàn bộ đội hành quân. Mở march.html để tự chạy đến cảnh chào nhau, nhấn R để xem lại. Tóc, đai áo và gùi chuyển động theo các khớp và lò xo mô phỏng. Tay người lớn được dựng theo khớp, có thế nắm chày và đỡ đùi riêng. Tay trẻ em vẫn dùng tư thế ngón cố định. Bản này chưa phải dự án Godot.

Bản thử cũ trong workspace gồm wide.html (góc ngang), compare.html (hai góc máy) và pixel.html. Chúng không cần thiết cho bản phát triển mới.

## V0.4.2 · Nhịp chân sáo
Mở motion.html để xem chậm, chọn gùi hoặc kéo thanh thời gian. Trang này dùng bộ khớp và nhịp chân của core/motion.js. Mỗi chân bước, bật và đáp lại trước khi đổi bên. Tốc độ, góc và độ nảy là lựa chọn hoạt họa cho nhân vật. Tham khảo hướng dẫn vận động của NSW Health tại https://www.health.nsw.gov.au/heal/schools/Documents/skip.pdf

## V0.4.3 · Gian nhà và chuyển động
Trang motion.html cho phép chọn chân sáo, đi bộ, đeo gùi, nhặt lúa và hạ gùi. Kéo thanh trượt để xem từng tư thế. Trong game nhấn E một lần, chờ nhân vật đến đúng tầm với và kết thúc động tác. UI theo dõi busy thay vì dựa vào thời lượng cố định. Tệp ảnh đang dùng gồm bay.png, heads.png, parts.png, props.png, field.png, harvest.png và grove.png trong core/art. Mở docs/OPENING.md để đọc phạm vi tham chiếu văn hóa.

## V0.5 · Chiều có gió
- Shift để chạy, C để đi chân sáo, kết hợp A/D hoặc phím mũi tên. Xem chậm từng kiểu ở motion.html.
- Trên lối tre hãy đi bộ vào nắng hoặc đứng yên gần bướm ở phía trước. Khi đến nương hãy thử chạy qua bầy chim hoặc đứng lại vỗ tay.
- core/behavior.js chọn cử chỉ theo tình huống. core/landscape.js vẽ cây, nắng, lúa, bướm và hai người trên nương. Chi tiết trong docs/LIVING.md.

Nhạc nền guitar, piano, sáo, violin, bè dây và kèn horn từ trang 1/2 bản Tiếng chày trên sóc Bom Bo của Xuân Hồng, chuyển soạn Tạ Tấn, bản nhạc Duytieu Music & Arts do người dùng cung cấp. Bản thử dài 61,5 giây phát lặp. Nhấn M hoặc nút nhạc để bật tắt riêng. Âm thanh bắt đầu sau lần bấm phím hoặc chạm đầu tiên.

Bản phối mặc định nằm trong core/ensemble.wav. Bản guitar riêng nằm trong core/guitar.wav. Dùng python tools/guitar.py rồi python tools/ensemble.py để dựng lại âm thanh với NumPy, SciPy và bộ nhạc cụ gm.dls trên Windows.

## Chuyển động 0.6.2

core/grown.js định nghĩa chiều dài chi, nhịp chân và cách gập gối, khuỷu tay của cha, ông và phụ nữ trưởng thành. core/memories.js điều khiển cõng con, cầm chày và gợn nước. Khung trẻ em vẫn ở core/motion.js. Bộ đội có chuyển động riêng trong core/march.js.

Chạy python tools/story.py --ford để kiểm tra từng khung và xuất đoạn vượt suối vào docs/ford.mp4. Cần Playwright, Chrome và FFmpeg để xuất video. Bản chơi chỉ cần mở index.html.

## Trang phục và bàn tay 0.6.3

core/costume.js vẽ tay áo, đường viền, nếp áo và bàn tay của khung người lớn. Trong cảnh suối, điểm đỡ tay cha lấy từ vị trí đùi con trong core/memories.js. Cán chày đi qua lòng bàn tay ông, các ngón được vẽ ở lớp ngoài. Họa tiết là thiết kế minh họa cho trò chơi.

docs/grip0.png và docs/grip1.png là hình phóng gần dùng kiểm tra khớp. docs/ford.mp4 ghi chuyển động ở góc máy khi chơi, không tiếng.

## Trao gùi 0.6.4

Ông đưa quai cho cháu. Khi ông bắt đầu đưa quai, phím E tăng tốc phần chuyển động còn lại để giữ liên tục từ lúc đón quai đến lúc đeo xong. Chạy python tools/story.py --gift để xuất video không tiếng docs/gift.mp4 và kiểm tra nhận gùi từ ba vị trí.

Tỷ lệ đầu người lớn trong bản 0.6.5 được điều chỉnh quanh cổ theo từng vai ở portraitScale trong core/grown.js.

## Nương lúa và tiếng máy bay · 0.8.0

Chạy lại gần đàn chim hoặc nhấn E để vỗ tay. Đi theo hướng dẫn đặt gùi. Tới từng bụi lúa, giữ E hoặc giữ nút cảm ứng cho tới khi tuốt hết. Có thể thả tay giữa chừng và quay lại. Có ba bụi, mỗi bụi ba lượt. Châu chấu ở bên trái nương sau khi chim bay đi. Khi tuốt xong, có thể lấy bầu nước ở gốc cây bên trái rồi mang cho mẹ, hoặc tới gần gùi để nghỉ cùng bạn.

Cảnh máy bay tự chạy. E tăng tốc phần còn lại. Khi đeo gùi xong, đi trái về nhà. Chi tiết cảnh và những cử chỉ của các nhân vật là hư cấu.

Chạy python tools/flyby.py rồi python tools/story.py --harvest với Chrome, Playwright và FFmpeg. Video docs/field-preview.mp4 ghép riêng tiếng động cơ stereo. Bản chơi có thêm tiếng môi trường và nhạc. Dùng python tools/trail.py để thử tuyến không làm hai việc tùy chọn.

## Cảnh máy bay · 0.8.1

Xem docs/embrace.mp4 để kiểm tra đoạn giây 7 đến 24 của cảnh. Clip phóng to có tiếng động cơ riêng. Hai đứa đứng hai phía, mẹ chạy phía sau và đỡ từng vai. Trong lúc kéo, cô bạn giữ ngay cổ tay, cậu bé nghiêng người theo lực kéo.

Chạy python tools/embrace.py để kiểm tra từng bước mô phỏng 1/60 giây. Bài thử đo tầm với và vị trí tiếp xúc khi bàn tay đã nắm hoặc đặt lên vai. Chạy thêm với --video để xuất clip 30 hình/giây. Cần có docs/flyby.wav trước khi xuất.

## Chơi thử trên Vercel

Import kho GitHub, giữ thư mục gốc và chọn Other. vercel.json gọi node tools/web.mjs để chép game vào dist. Chỉ dist được phục vụ trên web. Không cần biến môi trường. Kiểm tra cục bộ bằng node tools/web.mjs rồi python -m http.server 8080 --directory dist. Các video và ảnh kiểm thử chỉ có trong bản lưu cục bộ hoặc sau khi chạy các công cụ xuất tương ứng.
