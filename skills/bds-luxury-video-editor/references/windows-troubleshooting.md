# Kinh Nghiệm Xử Lý Lỗi Thực Tế Trên Windows (Troubleshooting)

Tài liệu này ghi nhận toàn bộ lỗi kỹ thuật thực chiến đã gặp và cách khắc phục triệt để khi chạy pipeline **Node.js + FFmpeg + Edge Neural TTS + HyperFrames + Remotion** trên Windows (PowerShell 5.1).

---

## 1. Cài Node.js 22+ không cần quyền Admin & lỗi ExecutionPolicy PowerShell

- **Triệu chứng 1:** `node` chưa có trên máy, hoặc `winget`/installer yêu cầu quyền Administrator.
  - **Khắc phục:** Tải gói ZIP di động chính thức `node-v22.x.x-win-x64.zip` (`>= 22.19` cho HyperFrames) từ `https://nodejs.org/dist/`, giải nén vào `.tools/node-v22/` (đưa `.tools/` vào `.gitignore`), và thêm vào `$env:PATH` trước khi chạy lệnh.
- **Triệu chứng 2:** Chạy `npm` hoặc `npx` trong Windows PowerShell 5.1 báo lỗi:
  `npm.ps1 cannot be loaded because running scripts is disabled on this system`.
  - **Khắc phục:** Luôn gọi **`npm.cmd`** và **`npx.cmd`** thay vì `npm`/`npx` để chạy trực tiếp batch shim mà không cần đổi ExecutionPolicy hệ thống.

---

## 2. Lỗi FFmpeg khi render HyperFrames (`VIDEO_SOURCE_UNRENDERABLE` ở 10%)

- **Triệu chứng:** Khi dùng `ffmpeg.exe` đi kèm trong `node_modules/@remotion/compositor-win32-x64-msvc/`, HyperFrames báo lỗi ở bước `Extracting video frames`:
  `ffmpeg said: ... setparams=color_primaries=bt709 ... Error opening output files: Invalid argument`.
- **Nguyên nhân:** Bản FFmpeg đi kèm Remotion được biên dịch với `--disable-filters` (thiếu `setparams`, `crop`, `fps`, `f32le`...), còn bản FFmpeg đi kèm CapCut lại thiếu bộ mã hóa `libx264` (chỉ có `h264_mf`).
- **Khắc phục:** Tải bản **FFmpeg Windows essentials đầy đủ** (ví dụ từ `https://www.gyan.dev/ffmpeg/builds/ffmpeg-release-essentials.zip`), giải nén `ffmpeg.exe` và `ffprobe.exe` vào `.tools/ffmpeg/` và đặt `.tools/ffmpeg` **đứng đầu `$env:PATH`** khi chạy HyperFrames và xử lý video/audio.
- **Lưu ý FFmpeg 9.x khi xuất 1 ảnh contact sheet:** Bắt buộc thêm cờ `-frames:v 1` khi đầu ra là 1 file ảnh đơn không có mẫu `%02d`:
  ```powershell
  ffmpeg -i input.mp4 -vf "fps=0.5,scale=360:-1,tile=4x4" -frames:v 1 -q:v 2 verify.jpg -y
  ```

---

## 3. Lỗi tràn RAM hoặc chậm khi máy còn ít RAM trống (`< 3 GB`)

- **Triệu chứng:** `hyperframes doctor --json` cảnh báo `Low memory — renders may fail`; chạy song song nhiều Chrome worker dễ treo hoặc crash.
- **Khắc phục:**
  1. Không bao giờ chạy `hyperframes render` và `remotion render` cùng lúc — luôn chạy **tuần tự**.
  2. Giới hạn số luồng render:
     - HyperFrames: `--workers 2 --quality looks`
     - Remotion: `--concurrency=2 --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe"` (tận dụng Chrome có sẵn trên máy thay vì tải bản thứ hai).

---

## 4. Hợp đồng HyperFrames: StaticGuard, Font cục bộ & Sparse Keyframes

- **Lỗi `Missing window.__timelines registration`:** Dù đã dùng giao thức seek gốc `window.addEventListener("hf-seek", ...)`, trình kiểm tra `hyperframes check` vẫn yêu cầu có đăng ký `window.__timelines["<composition-id>"]`.
  - **Khắc phục:** Đăng ký thêm đối tượng adapter gọn ngay dưới `hf-seek`:
    ```js
    window.__timelines = window.__timelines || {};
    window.__timelines['vinhomes-reel'] = {
      duration: () => 41.5,
      seek: (t) => { renderAt(t); },
      pause: () => {},
    };
    ```
- **Lỗi font tiếng Việt / `font_family_without_font_face`:** Không dựa vào CDN Google Fonts khi render offline. Cài `@fontsource/be-vietnam-pro`, chép đủ file `vietnamese-*-normal.woff2` và `latin-*-normal.woff2` vào `assets/fonts/` và khai báo `@font-face` cục bộ.
- **Cảnh báo `sparse keyframes` (GOP dài):** Khi cắt clip nguồn bằng FFmpeg, luôn thêm `-g 30 -movflags +faststart` để đặt keyframe mỗi 1 giây (`30 fps`), giúp preview và seek mượt.

---

## 5. Lỗi tạo giọng đọc nam tiếng Việt (`msedge-tts` + `vi-VN-NamMinhNeural`)

- **Lỗi 1 — Sai định dạng bitrate:** Dùng `AUDIO_24KHZ_96KBITRATE_MONO_MP3` khiến máy chủ Edge ngắt kết nối ngay sau `Path:response` với `0 bytes`.
  - **Khắc phục:** Bắt buộc dùng **`OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3`**.
- **Lỗi 2 — Truyền chuỗi prosody sai chuẩn (`rate: '+10%'`, `volume: '+10%'`):** Một số bản `msedge-tts` tạo SSML lỗi khi truyền tùy chọn prosody tùy biến.
  - **Khắc phục:** Gọi `tts.toStream(text)` mặc định (không truyền prosody) để lấy giọng gốc sạch nhất, sau đó tinh chỉnh tốc độ (`atempo=1.08`), EQ ấm giọng nam và `loudnorm` bằng FFmpeg.
- **Lỗi 3 — PowerShell 5.1 làm hỏng UTF-8 khi chạy `node -e "tiếng Việt"`:** Chuỗi tiếng Việt truyền trực tiếp qua dòng lệnh PowerShell bị biến dạng sang CP1252, làm SSML bị máy chủ từ chối.
  - **Khắc phục:** Luôn ghi kịch bản tiếng Việt vào file `.mjs` mã hóa **UTF-8** và chạy `node.exe generate_vo.mjs`.
- **Lỗi 4 — Ngắt WebSocket ngẫu nhiên (`Stream closed before the synthesis completed`):** Endpoint Edge TTS thỉnh thoảng đóng socket đột ngột.
  - **Khắc phục:** Bọc mỗi câu trong vòng **retry tối đa 6 lần** với backoff tăng dần (`700ms * attempt`) và khởi tạo `new MsEdgeTTS()` mới ở mỗi lần thử, cách nhau `450ms` giữa các câu.
- **Lỗi 5 — Giọng đọc bị ép nhanh mất truyền cảm:** Đừng ép câu dài `6s` vào khung `3.8s` (`atempo > 1.3` nghe rất gấp và giả).
  - **Khắc phục:** Cắt khoảng lặng đầu/cuối bằng `silenceremove`, chỉ tăng tốc tối đa `atempo=1.08`, đo độ dài thực bằng `ffprobe` rồi kéo dài `beat_slot` của video khớp tự nhiên với giọng đọc.

---

## 6. Lỗi lọt chữ cũ từ footage mẫu & chạm dấu tiếng Việt

- **Lọt chữ/thẻ cũ ở mép đầu/cuối clip nguồn:** Khi cắt footage từ video đã dựng sẵn, các đoạn cuối của cảnh gốc thường bắt đầu hiện banner/bản đồ/nút CTA cũ.
  - **Khắc phục:** Chọn đoạn thời gian sạch tuyệt đối (dừng sớm hơn điểm chuyển cảnh gốc ít nhất `0.5s`), dùng `crop=1080:900:0:480` (hoặc `crop=1080:840:0:440` cho cảnh có CTA thấp), và **bắt buộc xem ảnh contact sheet sau khi render** để kiểm chứng từng khung hình.
- **Chạm dấu hỏi chữ `Ỷ` trên số giá lớn (`8,6 TỶ`):** Ở cỡ `72–74px` với `line-height: 1.05`, dấu hỏi có thể chạm nhãn `SAU ƯU ĐÃI CHỈ CÒN` phía trên.
  - **Khắc phục:** Đặt `margin-top: 16px` và `line-height: 1.15` cho khối số giá lớn trên cả HyperFrames lẫn Remotion.

---

## 7. Lỗi giới hạn truy vấn Google Drive (`403 RATE_LIMIT_EXCEEDED`)

- **Triệu chứng:** `gdrive readonly ls` hoặc `download` báo `Quota exceeded ... defaultPerMinutePerProject` kèm trường `window_start_time`.
- **Khắc phục:** Cộng thêm 60 giây vào `window_start_time` để biết chính xác giây mở cửa sổ hạn mức tiếp theo, hẹn thử lại đúng thời điểm reset thay vì spam liên tục trong cùng một phút.

---

## 8. Đẩy repo Private lên GitHub khi máy chưa cài `git` / `gh`

- Tải bản ZIP portable chính thức của **MinGit** (`git-for-windows/git`) và **GitHub CLI** (`cli/cli`) vào `.tools/mingit` và `.tools/gh`.
- Chạy `gh.exe auth login --hostname github.com --git-protocol https --web --skip-ssh-key` để lấy mã xác thực 8 ký tự cho `https://github.com/login/device`.
- Sau khi người dùng xác nhận trên trình duyệt, chạy `gh.exe auth setup-git --hostname github.com` rồi `git.exe push -u origin main`.
