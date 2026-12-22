# bds-luxury-video-editor

Antigravity Skill trọn gói để thiết lập dự án, chốt bộ quy chuẩn thương hiệu, phân tích video mẫu từng khung hình, tạo giọng đọc nam tiếng Việt truyền cảm (`vi-VN-NamMinhNeural`), và dựng/render video dọc `9:16` (`1080×1920`, `30 fps`) cho ngành **Bất động sản cao cấp** bằng **HyperFrames** và **Remotion**.

## Cấu trúc Repository

```text
bds-luxury-video-editor/
├── .gitignore
├── README.md
└── skills/
    └── bds-luxury-video-editor/
        ├── SKILL.md                                 # Quy trình chuẩn 7 bước
        ├── references/
        │   ├── brand-and-editing-style.md           # Quy chuẩn Luxury Coastal Emerald & Gold, UI 9:16, pacing, audio
        │   └── windows-troubleshooting.md           # Kinh nghiệm xử lý lỗi thực chiến trên Windows/PowerShell
        └── templates/
            ├── design.json                          # Token màu, font, pacing, audio chuẩn
            ├── house-tour-script-template.md        # Mẫu kịch bản 7 đoạn 40–60s
            ├── hyperframes-index.html               # Khung dựng HyperFrames 9:16 (hf-seek + __timelines)
            ├── remotion-reel.tsx                    # Khung dựng Remotion 9:16 (React/TSX)
            ├── generate_vo.mjs                      # Script tạo voice nam vi-VN-NamMinhNeural có retry
            └── ffmpeg-prep.ps1                      # Script FFmpeg master voice, cắt footage sạch, tạo BGM/SFX
```

---

## Cách cài lại sang tài khoản / máy Antigravity khác

Repo này được lưu tại `https://github.com/topirama16-pixel/Edit-video-bds` (chế độ **Private**). Đảm bảo máy đích đã đăng nhập GitHub (`gh auth login` hoặc đã cấu hình quyền truy cập Git/GitHub cho repo Private), sau đó gửi 1 trong 2 câu lệnh dưới đây vào khung chat Antigravity:

### 1. Cài toàn cục (dùng cho mọi dự án trên máy → `~/.gemini/config/skills/`)
```text
Cài cho tôi skill bds-luxury-video-editor vào global (~/.gemini/config/skills/) từ repo này: https://github.com/topirama16-pixel/Edit-video-bds
```

### 2. Cài riêng vào một dự án cụ thể (→ `.agents/skills/`)
```text
Cài cho tôi skill bds-luxury-video-editor vào thư mục dự án hiện tại (.agents/skills/) từ repo này: https://github.com/topirama16-pixel/Edit-video-bds
```

> **Mẹo cho repo Private:** Nếu máy đích chưa đăng nhập `git`/`gh`, bạn có thể tải trực tiếp nút **Code → Download ZIP** trên GitHub về máy rồi gửi cho Antigravity: *"Giải nén file zip này và cài thư mục `skills/bds-luxury-video-editor` vào `~/.gemini/config/skills/`"*.

---

## Ví dụ sử dụng sau khi cài

- *"Dùng skill `bds-luxury-video-editor` để thiết lập thư mục dự án dựng video BĐS mới và phỏng vấn nút bấm chốt quy chuẩn thương hiệu."*
- *"Dùng skill `bds-luxury-video-editor` để phân tích 3 video mẫu này từng khung hình, tạo voice nam truyền cảm và dựng thành video 9:16 bằng cả HyperFrames và Remotion."*

## Yêu cầu môi trường chạy render cục bộ

- **Node.js `>= 22.19`** (có thể dùng bản portable ZIP trong `.tools/node/` mà không cần quyền Admin).
- **FFmpeg đầy đủ bộ lọc** (khuyến nghị Gyan.dev essentials trên Windows — xem chi tiết trong `references/windows-troubleshooting.md`).
- **Google Chrome / Edge** (cho HyperFrames & Remotion render khung hình).
