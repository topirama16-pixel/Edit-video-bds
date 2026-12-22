---
name: bds-luxury-video-editor
description: >-
  End-to-end production skill for vertical 9:16 Luxury Real Estate (Bất động sản) short-form videos
  in Vietnam (TikTok, Instagram Reels, YouTube Shorts). Use when setting up a video production
  workspace, running an interactive button-based interview to lock brand guidelines, analyzing
  reference real-estate videos frame-by-frame, synthesizing expressive Vietnamese male voiceover
  (vi-VN-NamMinhNeural), cleaning/cropping footage, and editing + rendering deterministic 1080x1920
  MP4 videos with HyperFrames and Remotion.
---

# BDS Luxury Video Editor (9:16 HyperFrames + Remotion)

Quy trình sản xuất video dọc `9:16` (`1080×1920`, `30 fps`) khép kín cho kênh **Bất động sản cao cấp / Review dự án & House Tour**, tối ưu cho nền tảng TikTok, Instagram Reels và YouTube Shorts, hỗ trợ dựng song song bằng **HyperFrames** (HTML/CSS/JS) và **Remotion** (React/TSX) trên Windows và macOS/Linux.

## Tài liệu tham chiếu & Mẫu dựng đi kèm

- **Quy chuẩn thương hiệu & hệ thống UI 9:16:** [references/brand-and-editing-style.md](./references/brand-and-editing-style.md)
- **Cẩm nang xử lý lỗi thực chiến trên Windows:** [references/windows-troubleshooting.md](./references/windows-troubleshooting.md)
- **Bộ mẫu tái sử dụng (`templates/`):**
  - Token thiết kế chuẩn: [templates/design.json](./templates/design.json)
  - Mẫu kịch bản House Tour 45–60s: [templates/house-tour-script-template.md](./templates/house-tour-script-template.md)
  - Khung dựng HyperFrames 9:16: [templates/hyperframes-index.html](./templates/hyperframes-index.html)
  - Khung dựng Remotion 9:16: [templates/remotion-reel.tsx](./templates/remotion-reel.tsx)
  - Script tạo voiceover nam tiếng Việt (Edge Neural TTS): [templates/generate_vo.mjs](./templates/generate_vo.mjs)
  - Script FFmpeg cắt footage sạch, master voice & tạo SFX/nhạc nền: [templates/ffmpeg-prep.ps1](./templates/ffmpeg-prep.ps1)

---

## Quy trình thực hiện 7 bước

> **Nguyên tắc bắt buộc (Mặc định luôn có Voiceover):** Mọi video BĐS 9:16 khi xuất bản bằng HyperFrames hoặc Remotion **bắt buộc phải có giọng đọc nam tiếng Việt truyền cảm (`vi-VN-NamMinhNeural`, master `-16 LUFS`, nhạc nền hạ thấp dưới giọng đọc)** khớp toàn bộ text phụ đề trên màn hình. Không bao giờ bàn giao bản chỉ có nhạc nền/không voice trừ khi người dùng yêu cầu rõ "không lồng tiếng".

### Bước 1 — Thiết lập thư mục dự án chuẩn hóa
Khởi tạo cấu trúc thư mục tách bạch tài nguyên, kịch bản, mã dựng và thành phẩm xuất bản:

```text
<project-root>/
├── 00_brand/                # BRAND_GUIDELINES.md, logos/, fonts/, color-palettes/
├── 01_scripts/              # Kịch bản theo template, hook, shot list
├── 02_footage/              # Quay thô (a-roll/, b-roll/, screen-recordings/)
├── 03_audio/                # voiceover/, music/, sfx/
├── 04_graphics/             # overlays/, lower-thirds/, thumbnails/
├── 05_project-files/        # File dự án dựng truyền thống (CapCut/Premiere/DaVinci)
├── 06_exports/              # drafts/, final/
├── brand/                   # design.md, design.json, style.md (tương thích các skill edit/research)
├── research/                # reference-videos/, analysis/
├── sfx/                     # whoosh.wav, chime.wav
└── videos/                  # shared_assets/, <slug>-hyperframes/, <slug>-remotion/
```

Sao chép [templates/design.json](./templates/design.json) vào `brand/design.json` và [templates/house-tour-script-template.md](./templates/house-tour-script-template.md) vào `01_scripts/` khi khởi tạo dự án mới.

### Bước 2 — Phỏng vấn tương tác chốt bộ quy chuẩn thương hiệu
Khi dự án chưa có `brand/design.json` hoặc người dùng muốn chốt quy chuẩn mới, phỏng vấn theo cây quyết định (**design tree frontier**) bằng công cụ câu hỏi nút bấm (`ask_question`), mỗi vòng chỉ hỏi các nhánh độc lập và luôn đưa phương án khuyến nghị `(Recommended)` lên đầu:
1. **Vòng 1 (Định vị):** Loại hình dự án/kênh, nền tảng & tỷ lệ khung hình, tính cách thương hiệu, công cụ dựng chính.
2. **Vòng 2 (Nhận diện thị giác):** Phân khúc sản phẩm, hướng bảng màu, typography & kiểu phụ đề, cách đặt logo/thẻ thông số.
3. **Vòng 3 (Nhịp dựng, âm thanh & CTA):** Format nội dung chủ lực, pacing & góc quay, phong cách dẫn dắt/giọng đọc, quy chuẩn CTA mềm tránh bóp tương tác.
4. **Chốt đồng thuận:** Tóm tắt toàn bộ quyết định và chỉ ghi file (`00_brand/BRAND_GUIDELINES.md`, `brand/design.md`, `brand/design.json`) sau khi người dùng xác nhận.

### Bước 3 — Phân tích video mẫu từng khung hình (nếu có video tham chiếu)
1. Tải video mẫu về `research/reference-videos/` (nếu từ Google Drive gặp `403 RATE_LIMIT_EXCEEDED`, đọc `window_start_time` và hẹn thử lại sau khi reset cửa sổ 60s).
2. Trích xuất dữ liệu đo lường thực tế bằng FFmpeg đầy đủ (không đoán bằng mắt):
   - **Contact sheets `1 fps`:** `ffmpeg -i <video> -vf "fps=1,scale=360:-1,tile=4x4" -vsync vfr sheet_%02d.jpg` và đọc toàn bộ ảnh.
   - **Full-res keyframes (`1080×1920`):** trích các mốc có Header, Price Card, KPI Table, CTA để kiểm tra kích thước chữ, bo góc và khoảng cách dấu tiếng Việt.
   - **Đo mã màu pixel chính xác:** lấy mẫu RGB/HEX trực tiếp từ vùng thẻ kính, viền vàng, nút CTA, gạch ngang giá cũ.
   - **Đo cắt cảnh & âm thanh:** chạy `select='gt(scene,0.22)',showinfo`, `volumedetect` (`mean_volume`, `max_volume`) và `showspectrumpic=s=1200x320:legend=1` để nhận diện tầng nhạc nền và vị trí SFX.
3. Lưu kết quả vào `research/reference-videos/STYLE_BREAKDOWN.md` và cập nhật đồng bộ sang `brand/design.md`, `brand/design.json`, `brand/style.md`.

### Bước 4 — Tạo giọng đọc nam tiếng Việt truyền cảm & chốt timeline theo voice
Luôn dựng **nhịp hình theo độ dài thực tế của giọng đọc**, không ép tốc độ giọng vượt `1.12x`:
1. Dùng [templates/generate_vo.mjs](./templates/generate_vo.mjs) với giọng **`vi-VN-NamMinhNeural`** (`msedge-tts`, bắt buộc định dạng `AUDIO_24KHZ_48KBITRATE_MONO_MP3`, không truyền chuỗi prosody thô, luôn bọc vòng retry 6 lần).
2. Chạy hậu kỳ chuẩn studio trong [templates/ffmpeg-prep.ps1](./templates/ffmpeg-prep.ps1):
   - Cắt khoảng lặng đầu/cuối (`silenceremove`), tăng nhịp nhẹ tự nhiên (`atempo=1.08`), lọc tần số trầm rác (`highpass=f=75`), tăng ấm giọng nam (`150 Hz +2.5 dB`), tăng rõ lời (`3.2 kHz +2.0 dB`), nén nhẹ (`acompressor`) và chuẩn hóa âm lượng **`loudnorm=I=-16:TP=-2.0:LRA=7`** ra `48 kHz` stereo WAV.
3. Đo thời lượng chính xác từng câu bằng `ffprobe`, cộng khoảng thở `0.50–0.75s` (và `+1.4s` ở End-Card CTA) rồi làm tròn bội `0.5s` để khóa `beat_slot` và tổng `durationInFrames` (`30 fps`).

### Bước 5 — Chuẩn bị footage sạch, bản đồ, nhạc nền 3 tầng & SFX
Xem chi tiết lệnh trong [templates/ffmpeg-prep.ps1](./templates/ffmpeg-prep.ps1):
1. **Cắt footage sạch không dính chữ cũ:** Với video mẫu đã có chữ/header ở vùng trên & dưới, crop vùng giữa sạch (`crop=1080:900:0:480` hoặc crop chặt `crop=1080:840:0:440` cho cảnh có nút CTA dưới), kéo mượt bằng `setpts` nếu cần khớp độ dài voice, scale về `1080×1920`, mã hóa `libx264 -crf 18 -g 30 -movflags +faststart`.
2. **Cắt bản đồ mặt bằng:** Crop đúng khung bản đồ sạch (`crop=960:540:60:555`) để đặt vào thẻ kính viền vàng `#DCB868`.
3. **Nhạc nền 3 tầng & SFX tiết chế:** Tạo hoặc trộn nhạc nền dài đúng tổng thời lượng video ở mức `-22 dB` dưới giọng đọc; tạo/dùng `sfx/whoosh.wav` và `sfx/chime.wav` đặt đúng vào khoảng nghỉ giữa các phân cảnh (không đè lên âm tiết giọng nói).
4. **Font tiếng Việt cục bộ:** Cài `@fontsource/be-vietnam-pro` và sao chép các file `be-vietnam-pro-vietnamese-*-normal.woff2` + `latin-*-normal.woff2` vào `assets/fonts/` của HyperFrames (để render offline 100%, tránh lỗi mất dấu tiếng Việt).

### Bước 6 — Dựng & render song song bằng HyperFrames và Remotion
Đọc [references/brand-and-editing-style.md](./references/brand-and-editing-style.md) để áp đúng bộ mã màu Luxury Coastal Emerald & Gold và cấu trúc 7 đoạn, đồng thời đọc [references/windows-troubleshooting.md](./references/windows-troubleshooting.md) trước khi chạy lệnh trên Windows:
1. **Bản HyperFrames (`videos/<slug>-hyperframes/`):**
   - Dùng [templates/hyperframes-index.html](./templates/hyperframes-index.html) làm nền: đặt `data-duration`, `data-width="1080"`, `data-height="1920"`, `data-fps="30"`; khai báo đủ `@font-face` cục bộ; dùng giao thức `hf-seek` kèm đăng ký `window.__timelines["<composition-id>"]`; gắn đủ `id` cho mọi `<audio>` và `muted playsinline` cho mọi `<video>`.
   - Chạy `npx.cmd hyperframes lint --json` (đảm bảo `errorCount: 0`), sau đó render bằng **FFmpeg đầy đủ** (không dùng FFmpeg bị lược filter của Remotion): `npx.cmd hyperframes render --workers 2 --quality looks -o <output.mp4>`.
2. **Bản Remotion (`videos/<slug>-remotion/`):**
   - Dùng [templates/remotion-reel.tsx](./templates/remotion-reel.tsx) làm nền (`<Composition>`, `<Sequence>`, `<OffthreadVideo>`, `<Audio>`, `spring()`, `interpolate()`, import `@fontsource/be-vietnam-pro`).
   - Chạy `npx.cmd tsc --noEmit` (0 lỗi), render thử 1 khung hình Price Card bằng `remotion still` để kiểm tra dấu tiếng Việt (`Ỷ`), sau đó render đầy đủ với `--concurrency=2 --browser-executable="<path-to-chrome>"`.
   - **Quan trọng trên máy RAM < 16 GB:** Render tuần tự từng engine (xong HyperFrames rồi mới chạy Remotion) để tránh tràn RAM.

### Bước 7 — Kiểm duyệt khung hình, âm thanh & mở HyperFrames Studio trước khi bàn giao
**Không bàn giao video khi chưa hoàn thành đủ 3 tiêu chí:**
1. **Kiểm duyệt hình ảnh:** Trích contact sheet `0.5 fps` (`ffmpeg -i <out.mp4> -vf "fps=0.5,scale=360:-1,tile=4x4" -frames:v 1 verify.jpg`) và xem từng ô ảnh bằng `read_file`:
   - Kiểm tra tuyệt đối không lọt chữ/thẻ cũ từ video nguồn ở đầu hoặc cuối mỗi clip.
   - Kiểm tra dấu tiếng Việt (`Ỷ`, `Ử`, `Ộ`) trên số giá lớn (`72px`) không chạm nhãn trên (`margin-top >= 16px`, `line-height >= 1.15`).
   - Kiểm tra toàn bộ chữ nằm gọn trong khung kính và không bị che ở vùng giao diện TikTok/Reels.
2. **Kiểm duyệt âm thanh:** Chạy `ffmpeg -i <out.mp4> -af volumedetect -f null -` và `showspectrumpic`:
   - `mean_volume` nằm quanh **`-20 dB` đến `-17 dB`**, `max_volume` nằm quanh **`-6 dB` đến `-3 dB`** (không clipping `0 dB`).
   - Phổ âm thanh cho thấy đủ các đoạn giọng nói rõ ràng, có khoảng nghỉ sạch và SFX không đè lên chữ.
3. **Mở sẵn bản chỉnh sửa trực tiếp trên HyperFrames Studio (bắt buộc trước khi trả sản phẩm):**
   - Khởi chạy máy chủ Studio từ thư mục `videos/<slug>-hyperframes/` để người dùng có thể chỉnh sửa trực tiếp từng khung hình, text và track voiceover trước khi chốt xuất bản cuối cùng.
   - Trên Windows, chạy `npx.cmd hyperframes preview --foreground --no-open --port 3002` với chế độ chạy nền `IsDaemon: true` và `BypassSandbox: true` (tránh dùng `--background` khiến Windows tự đóng tiến trình khi lệnh kết thúc).
   - Mở trực tiếp `studioUrl` đầy đủ (`http://127.0.0.1:<port>/?hf_key=<key>#project/<project-name>`) trong khung trình duyệt và gửi kèm cho người dùng cả link Studio web đang chạy lẫn link tải ứng dụng desktop HyperFrames (`https://hyperframes.studio/studio/download?os=windows&src=cli`, lưu ý dừng preview web trước khi chạy `hyperframes open .`).
