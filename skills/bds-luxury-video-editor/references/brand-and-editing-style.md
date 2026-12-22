# Quy Chuẩn Thương Hiệu & Phong Cách Dựng Video BĐS 9:16

> Bộ quy chuẩn **Luxury Coastal Emerald & Champagne Gold**, được đo trực tiếp từ pixel khung hình gốc (`1080×1920`), nhịp cắt cảnh và phổ âm thanh của các video bất động sản cao cấp hiệu suất chuyển đổi cao.

---

## 1. Hệ thống Màu sắc (Pixel-Matched Palette)

| Vai trò | Tên màu | Mã HEX | Mã RGB / Alpha | Ứng dụng chuẩn |
| :--- | :--- | :--- | :--- | :--- |
| **Card Glass Fill (Chính)** | Deep Emerald Teal | `#0D2227` | `rgba(13, 34, 39, 0.90)` | Nền Top Brand Pill, Price Card, KPI Row, Subtitle Box, Offer Panel |
| **Card Glass Fill (Phụ)** | Dark Slate Teal | `#1B2D31` | `rgba(27, 45, 49, 0.85)` | Biến thể nền sáng hơn cho header cố định kiểu Editorial |
| **Gold Primary / CTA** | Champagne Gold | `#E0BC58` | `rgb(224, 188, 88)` | Nút CTA bo tròn (gradient `#EBC96E → #D9B14C`), thanh dọc KPI, thanh progress đáy |
| **Gold Highlight Text** | Pale Luxury Gold | `#FCE088` | `rgb(252, 224, 136)` | Tiêu đề lớn ALL CAPS, số giá sau ưu đãi (`8,6 TỶ`, `4,6 TỶ`), từ khóa nhấn trong phụ đề |
| **Gold Border / Hairline** | Muted Metallic Gold | `#DCB868` | `1.5px – 2px solid` | Viền mảnh bo quanh mọi thẻ kính, khung bản đồ, hộp phụ đề và đường kẻ phân cách |
| **Strikethrough Accent** | Coral Crimson | `#E45C60` | `rgb(228, 92, 96)` | Đường gạch ngang dày `6px` trượt cắt qua giá niêm yết cũ (`12,5 TỶ`, `6,2 TỶ`) |
| **Text on Gold CTA** | Deep Forest Ink | `#1A3429` | `rgb(26, 52, 41)` | Chữ đậm in hoa đặt trên nút CTA vàng |
| **Primary Text** | Crisp White | `#FFFFFF` | `rgb(255, 255, 255)` | Phụ đề chính, nội dung mô tả, tiêu đề phụ (tương phản > 16:1 trên `#0D2227`) |
| **Muted / Source Tag** | Cool Silver | `#CBD5E1` | `rgb(203, 213, 225)` | Giá cũ niêm yết, nhãn phụ KPI, thẻ nguồn footage nhỏ |

### Quy tắc màu trên footage Bất động sản
- Giữ màu thật của kiến trúc, biển và cảnh quan; không phủ LUT gắt làm sai màu vật liệu.
- Phủ lớp gradient đọc chữ cực nhẹ (`vignette`: tối 60% ở mép trên & 70% ở mép dưới, trong suốt ở vùng trung tâm) để thẻ kính luôn nổi bật mà không làm xỉn cảnh quay.

---

## 2. Hệ thống Chữ & Quy tắc Tiếng Việt (Typography)

- **Font chuẩn:** `Be Vietnam Pro` (`500`, `600`, `700`, `800`, `900`) — bắt buộc nhúng đầy đủ tập ký tự `vietnamese` + `latin` cục bộ (`.woff2` hoặc `@fontsource/be-vietnam-pro`).
- **Phong cách hiển thị:** Phẳng, sắc nét bên trong hộp kính tối bo góc `22–28px` có viền vàng `#DCB868` và bóng đổ mềm (`0 14px 36px rgba(0, 0, 0, 0.48)`). **Không dùng viền chữ đen dày (stroke)** kiểu TikTok đại trà.
- **Quy tắc chống chạm dấu tiếng Việt:** Với số liệu/tiêu đề cỡ lớn chứa dấu hỏi/mũ (`8,6 TỶ`, `4,6 TỶ`, `BÀI TOÁN`), luôn để `margin-top >= 16px` và `line-height >= 1.15` để dấu hỏi chữ `Ỷ` không chạm dòng nhãn phía trên.

---

## 3. Hệ thống Thành phần UI trên Khung 9:16 (`1080 × 1920`)

1. **Top Brand Pill (`top: 96px`, rộng `~540px`, cố định toàn video):**
   - Dòng 1: Tên dự án / kênh (`30px`, ExtraBold, `#FCE088`, ALL CAPS).
   - Dòng 2: Địa danh / định vị (`20px`, SemiBold, `#FFFFFF`, tracking `1.5px`).
2. **Scene Headline Card (`top: 232px`, lề trái/phải `68px`):**
   - Tiêu đề chính `44–46px` Black `#FCE088`, dòng phụ `24px` SemiBold `#FFFFFF`.
3. **Price Comparison Card (`top: 232px`, lề trái/phải `64px`):**
   - Dòng eyebrow vàng + đường kẻ ngang mảnh `rgba(220, 184, 104, 0.45)`.
   - Cột trái: `GIÁ NIÊM YẾT` + giá cũ `50px` màu `#CBD5E1` có thanh gạch ngang đỏ `#E45C60` trượt từ trái sang phải (`0.35s`).
   - Giữa: mũi tên `→` màu `#FCE088`.
   - Cột phải: `SAU ƯU ĐÃI CHỈ CÒN` + giá mới `72px` Black `#FCE088` bật nhẹ `scale 0.86 → 1.0`.
4. **Mid-Screen Pattern Interrupt (`top: 790px`, lề `72px`):**
   - Banner lớn căn giữa màn hình (*"CHƯA DỪNG LẠI Ở ĐÓ!"*, `56px` Black `#FCE088`) bật nhẹ trên nền flycam thoáng mắt để reset sự chú ý của người xem.
5. **Framed Masterplan / Document Card (`top: 540px`, lề `64px`):**
   - Tiêu đề vàng `24px` phía trên + khung ảnh bản đồ `height: 520px` bo góc `16px` viền vàng mờ, ảnh bên trong zoom chậm `1.00 → 1.06`.
6. **3-Row Stacked Cashflow KPI (`top: 860px`, lề `64px`, `gap: 18px`):**
   - Mỗi hàng là một thẻ kính bo góc `22px`, vào tuần tự cách nhau `0.20–0.25s`: thanh nhấn dọc màu `#E0BC58` (`8×64px`) bên trái + tiêu đề phụ & mô tả + con số lớn `38px` Black `#FCE088` bên phải.
7. **Closing Offer Dashboard (End-Card cuối video):**
   - Lớp phủ nền dịu `rgba(7, 19, 23, 0.54)`.
   - Hộp tổng hợp 3 cột có đường chia dọc vàng mờ (`top: 230px`).
   - 2 thẻ bản đồ mặt bằng đặt cạnh nhau (`top: 468px`, ảnh cao `290px`).
   - Hộp 3 gạch đầu dòng tài liệu nhận qua Inbox (`top: 862px`).
   - Nút CTA vàng lớn (`top: 1152px`, gradient `#EBC96E → #D9B14C`, chữ `#1A3429` `40px` Black, nhịp pulse tinh tế `±1.8%`).
8. **Bottom Subtitle Glass Box (`bottom: 248px`, lề `72px`) & Source Tag (`bottom: 184px`):**
   - Tối đa 2 dòng căn giữa (`38px`, Bold, `#FFFFFF`, highlight số liệu chính bằng `#FCE088`).
   - Source Tag hình viên thuốc nhỏ (`20px`, `#CBD5E1`) ghi rõ nguồn footage (*"Quay thực tế hệ sinh thái..."*).
9. **Bottom Thin Gold Progress Bar (`bottom: 0`, cao `8px`):**
   - Thanh `#E0BC58` chạy tuyến tính `0% → 100%` xuyên suốt toàn bộ thời lượng video.

---

## 4. Hai Nhịp Dựng (Pacing Templates) & Blueprint 7 Đoạn

- **Template A — Editorial Luxury Showcase:** `7.5–11s/cảnh`, 100% chuyển cảnh crossfade dissolve mượt (`0.6–0.8s`), phù hợp giới thiệu tổng quan đại đô thị trang trọng.
- **Template B — High-Conversion Sales Reel (khuyến nghị mặc định):** Hard cut dứt khoát theo từng câu voiceover (`max_hold ≈ 4.5–7.0s` bám sát độ dài voice + `0.5s` khoảng nghỉ), cấu trúc 7 đoạn chuẩn:
  1. **Hero Flycam & Quy mô** (Hook thị giác + con số ấn tượng)
  2. **Anchor Price Reveal** (Đối chiếu giá niêm yết gạch đỏ → giá ưu đãi)
  3. **Pattern Interrupt** (Banner *"CHƯA DỪNG LẠI Ở ĐÓ!"* trên nền cảnh đẹp)
  4. **Sản phẩm thứ 2 + Bản đồ quy hoạch** (Price Card + Framed Map Card)
  5. **Bài toán dòng tiền & Pháp lý** (3 thanh KPI xếp tầng + B-roll tài chính/nghỉ dưỡng)
  6. **Hệ sinh thái tiện ích** (Cắt đôi 2 cảnh tiện ích thực tế, mỗi cảnh `2.25–3.0s`)
  7. **Closing Offer Dashboard & CTA mềm** (Giữ `6–8.5s`, kết bằng `1.5–2s` dư âm nhạc)

---

## 5. Chuyển động Camera (Zooms), Âm thanh & Danh sách Cấm (Never List)

- **Zooms & Camera:** Toàn bộ cảnh nền dùng **Slow Ken Burns `scale 1.00 → 1.06–1.09`** (tuyến tính mượt) hoặc flycam bay tiến đều. Ảnh trong khung bản đồ zoom nhẹ `1.00 → 1.06`.
- **Âm thanh (Voiceover-first):**
  - Giọng nam truyền cảm chuẩn hóa `-16 LUFS`, peak `-4` đến `-6 dB`, `mean_volume` tổng bản mix quanh `-19 dB`.
  - Nhạc nền 3 tầng năng lượng: mở đầu ambient pad dịu → đoạn tài chính thêm nhịp beat nhẹ ~105 BPM → đoạn cuối mở rộng âm sắc ấm áp; luôn hạ thấp (`~ -22 dB`) dưới giọng đọc.
  - SFX tiết chế: chỉ dùng `soft_whoosh` và `subtle_chime` (`volume 0.35–0.40`) tại mốc chuyển cảnh, không đè lên tiếng nói.
- **CTA an toàn nền tảng (Anti-Shadowban):** Dùng CTA mềm (*"Inbox ngay nhận bảng giá..."* / *"Bình luận chữ GIÁ hoặc VỊ TRÍ"*). Không in SĐT, số Zalo hoặc mã QR lên khung hình.
- **Never List:** Không dùng whip-pan/zoom giật, glitch, phụ đề viền đen dày nhảy chữ kiểu meme, SFX ồn ào/hài hước, và không dùng lại clip chứa chữ/watermark cũ chưa được cắt sạch.
