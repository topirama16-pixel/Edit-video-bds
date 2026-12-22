import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

/**
 * Luxury Coastal Emerald & Champagne Gold — Reusable 9:16 Remotion Reel Template
 * Requirements:
 * - Install `@fontsource/be-vietnam-pro` and import weights 500..900 in Root.tsx
 * - Place clean cropped 1080x1920 clips in `public/clips/`, maps in `public/images/`, audio in `public/audio/`
 * - Total duration: 1245 frames @ 30fps (41.5s) — adjust sequence frames to match measured voiceover durations
 */

export const BRAND = {
  projectName: 'TÊN DỰ ÁN BĐS CAO CẤP',
  projectSub: 'ĐẠI ĐÔ THỊ BIỂN • KHU VỰC',
  product1Title: 'ƯU ĐÃI [SẢN PHẨM 1]',
  product1Old: '[X] TỶ',
  product1New: '[Y] TỶ',
  product2Title: 'DÒNG [SẢN PHẨM 2]',
  product2Old: '[A] TỶ',
  product2New: '[B] TỶ',
  ctaMain: 'INBOX NGAY NHẬN BẢNG GIÁ',
  ctaSub: '& MẶT BẰNG QUỸ CĂN ƯU ĐÃI CHI TIẾT',
};

const COLORS = {
  glass: 'rgba(13, 34, 39, 0.90)',
  goldCta: '#E0BC58',
  goldHi: '#FCE088',
  goldBorder: '#DCB868',
  white: '#FFFFFF',
  muted: '#CBD5E1',
  inkGold: '#1A3429',
  strike: '#E45C60',
};

const FONT = "'Be Vietnam Pro', sans-serif";

const glassStyle: React.CSSProperties = {
  background: COLORS.glass,
  border: `2px solid ${COLORS.goldBorder}`,
  borderRadius: 26,
  boxShadow: '0 14px 36px rgba(0, 0, 0, 0.48)',
};

const KenBurnsClip: React.FC<{ src: string; durationInFrames: number; zoomEnd?: number }> = ({
  src,
  durationInFrames,
  zoomEnd = 1.09,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, durationInFrames], [1.0, zoomEnd], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <OffthreadVideo
        src={staticFile(src)}
        muted
        style={{
          width: 1080,
          height: 1920,
          objectFit: 'cover',
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      />
    </AbsoluteFill>
  );
};

const SubtitleBox: React.FC<{ children: React.ReactNode; source?: string }> = ({ children, source }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 4, fps, config: { damping: 20, stiffness: 160 } });
  return (
    <>
      <div
        style={{
          ...glassStyle,
          position: 'absolute',
          bottom: 248,
          left: 72,
          right: 72,
          padding: '26px 34px',
          textAlign: 'center',
          fontSize: 38,
          fontWeight: 700,
          lineHeight: 1.32,
          color: COLORS.white,
          opacity: enter,
          transform: `translateY(${interpolate(enter, [0, 1], [22, 0])}px)`,
        }}
      >
        {children}
      </div>
      {source && (
        <div
          style={{
            position: 'absolute',
            bottom: 184,
            left: '50%',
            marginLeft: -240,
            width: 480,
            textAlign: 'center',
            background: 'rgba(13, 34, 39, 0.78)',
            border: '1px solid rgba(255, 255, 255, 0.24)',
            borderRadius: 999,
            padding: '8px 22px',
            fontSize: 20,
            fontWeight: 500,
            color: COLORS.muted,
          }}
        >
          {source}
        </div>
      )}
    </>
  );
};

const PriceCard: React.FC<{ eyebrow: string; oldPrice: string; newPrice: string; note: string }> = ({
  eyebrow,
  oldPrice,
  newPrice,
  note,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 150 } });
  const strikeProgress = interpolate(frame, [9, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const newPop = spring({ frame: frame - 12, fps, config: { damping: 14, stiffness: 180 } });

  return (
    <div
      style={{
        ...glassStyle,
        position: 'absolute',
        top: 232,
        left: 64,
        right: 64,
        padding: '22px 36px 24px',
        textAlign: 'center',
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [-24, 0])}px)`,
      }}
    >
      <div
        style={{
          fontSize: 30,
          fontWeight: 800,
          color: COLORS.goldHi,
          paddingBottom: 12,
          borderBottom: '1.5px solid rgba(220, 184, 104, 0.45)',
        }}
      >
        {eyebrow}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '16px 0 10px' }}>
        <div>
          <div style={{ fontSize: 20, fontWeight: 600, color: COLORS.muted, letterSpacing: 0.8 }}>GIÁ NIÊM YẾT</div>
          <div style={{ position: 'relative', display: 'inline-block', marginTop: 6, fontSize: 50, fontWeight: 800, color: COLORS.muted }}>
            {oldPrice}
            <span
              style={{
                position: 'absolute',
                left: -8,
                top: '52%',
                height: 6,
                width: 'calc(100% + 16px)',
                background: COLORS.strike,
                borderRadius: 3,
                transform: `scaleX(${strikeProgress})`,
                transformOrigin: 'left center',
              }}
            />
          </div>
        </div>
        <div style={{ fontSize: 44, fontWeight: 700, color: COLORS.goldHi }}>→</div>
        <div>
          <div style={{ fontSize: 20, fontWeight: 600, color: COLORS.goldHi, letterSpacing: 0.8 }}>SAU ƯU ĐÃI CHỈ CÒN</div>
          <div
            style={{
              marginTop: 16,
              fontSize: 72,
              fontWeight: 900,
              color: COLORS.goldHi,
              lineHeight: 1.15,
              transform: `scale(${interpolate(newPop, [0, 1], [0.85, 1])})`,
              opacity: newPop,
            }}
          >
            {newPrice}
          </div>
        </div>
      </div>
      <div style={{ fontSize: 21, color: COLORS.white, opacity: 0.9 }}>{note}</div>
    </div>
  );
};

export const BdsLuxuryReel: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const progressWidth = `${(frame / durationInFrames) * 100}%`;

  const kpiRows = [
    { title: 'GIÃN TIẾN ĐỘ', desc: 'Giảm áp lực thanh toán ban đầu', val: '18 THÁNG', delay: 5 },
    { title: 'HỖ TRỢ LÃI SUẤT', desc: 'Tối ưu dòng vốn đầu tư', val: '0% / 3 NĂM', delay: 11 },
    { title: 'PHÁP LÝ MINH BẠCH', desc: 'Tài sản truyền đời lâu dài', val: 'SỔ ĐỎ LÂU DÀI', delay: 17 },
  ];

  return (
    <AbsoluteFill style={{ background: '#071317', fontFamily: FONT, color: COLORS.white }}>
      {/* Clean Footage Track */}
      <Sequence from={0} durationInFrames={165}><KenBurnsClip src="clips/s1_hero.mp4" durationInFrames={165} /></Sequence>
      <Sequence from={165} durationInFrames={165}><KenBurnsClip src="clips/s2_villa.mp4" durationInFrames={165} zoomEnd={1.08} /></Sequence>
      <Sequence from={330} durationInFrames={135}><KenBurnsClip src="clips/s3_bay.mp4" durationInFrames={135} zoomEnd={1.08} /></Sequence>
      <Sequence from={465} durationInFrames={180}><KenBurnsClip src="clips/s4_townhouse.mp4" durationInFrames={180} zoomEnd={1.08} /></Sequence>
      <Sequence from={645} durationInFrames={210}><KenBurnsClip src="clips/s5_finance.mp4" durationInFrames={210} zoomEnd={1.08} /></Sequence>
      <Sequence from={855} durationInFrames={90}><KenBurnsClip src="clips/s6a_amenity1.mp4" durationInFrames={90} zoomEnd={1.06} /></Sequence>
      <Sequence from={945} durationInFrames={90}><KenBurnsClip src="clips/s6b_amenity2.mp4" durationInFrames={90} zoomEnd={1.06} /></Sequence>
      <Sequence from={1035} durationInFrames={210}><KenBurnsClip src="clips/s7_closing.mp4" durationInFrames={210} /></Sequence>

      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(7,19,23,0.62) 0%, rgba(7,19,23,0.14) 24%, rgba(7,19,23,0.10) 64%, rgba(7,19,23,0.72) 100%)' }} />

      {/* Persistent Top Brand Pill */}
      <div style={{ ...glassStyle, position: 'absolute', top: 96, left: '50%', marginLeft: -270, width: 540, padding: '16px 32px', textAlign: 'center', zIndex: 30 }}>
        <div style={{ fontSize: 30, fontWeight: 800, color: COLORS.goldHi, letterSpacing: 1 }}>{BRAND.projectName}</div>
        <div style={{ marginTop: 4, fontSize: 20, fontWeight: 600, color: COLORS.white, letterSpacing: 1.5, opacity: 0.92 }}>{BRAND.projectSub}</div>
      </div>

      {/* Beat 1: Hero Hook */}
      <Sequence from={0} durationInFrames={165}>
        <AbsoluteFill>
          <div style={{ ...glassStyle, position: 'absolute', top: 232, left: 68, right: 68, padding: '24px 36px', textAlign: 'center' }}>
            <div style={{ fontSize: 46, fontWeight: 900, color: COLORS.goldHi }}>[TIÊU ĐỀ SẢN PHẨM CHỦ LỰC]</div>
            <div style={{ marginTop: 8, fontSize: 24, fontWeight: 600 }}>[QUY MÔ DỰ ÁN • TỔNG VỐN ĐẦU TƯ]</div>
          </div>
          <SubtitleBox source="Quay thực tế hệ sinh thái dự án">
            [Câu Hook mở đầu nhấn mạnh <span style={{ color: COLORS.goldHi }}>quy mô &amp; vị trí đắt giá</span> của dự án,]
          </SubtitleBox>
        </AbsoluteFill>
      </Sequence>

      {/* Beat 2: Price Reveal */}
      <Sequence from={165} durationInFrames={165}>
        <AbsoluteFill>
          <PriceCard eyebrow={BRAND.product1Title} oldPrice={BRAND.product1Old} newPrice={BRAND.product1New} note="Mức giá tham khảo sau ưu đãi • Quỹ căn giới hạn" />
          <SubtitleBox source="Quay thực tế hệ sinh thái dự án">
            giá niêm yết {BRAND.product1Old}, sau ưu đãi hiện chỉ còn <span style={{ color: COLORS.goldHi }}>khoảng {BRAND.product1New}.</span>
          </SubtitleBox>
        </AbsoluteFill>
      </Sequence>

      {/* Beat 3: Pattern Interrupt */}
      <Sequence from={330} durationInFrames={135}>
        <AbsoluteFill>
          <div style={{ ...glassStyle, position: 'absolute', top: 790, left: 72, right: 72, padding: '34px 40px', textAlign: 'center' }}>
            <div style={{ fontSize: 56, fontWeight: 900, color: COLORS.goldHi }}>CHƯA DỪNG LẠI Ở ĐÓ!</div>
            <div style={{ marginTop: 12, fontSize: 28, fontWeight: 600 }}>Xem ngay mức giá dòng {BRAND.product2Title}</div>
          </div>
          <SubtitleBox source="Flycam thực tế khu vực">Và đây chưa phải là điều đáng chú ý duy nhất.</SubtitleBox>
        </AbsoluteFill>
      </Sequence>

      {/* Beat 4: Product 2 + Masterplan Map */}
      <Sequence from={465} durationInFrames={180}>
        <AbsoluteFill>
          <PriceCard eyebrow={BRAND.product2Title} oldPrice={BRAND.product2Old} newPrice={BRAND.product2New} note="Quỹ căn giãn xây • Đòn bẩy đầu tư linh hoạt" />
          <div style={{ ...glassStyle, position: 'absolute', top: 540, left: 64, right: 64, padding: 16 }}>
            <div style={{ textAlign: 'center', fontSize: 24, fontWeight: 800, color: COLORS.goldHi, marginBottom: 12 }}>MẶT BẰNG QUY HOẠCH TỔNG QUAN</div>
            <div style={{ width: '100%', height: 520, borderRadius: 16, overflow: 'hidden', border: '1.5px solid rgba(220,184,104,0.55)' }}>
              <Img src={staticFile('images/map_masterplan.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
          <SubtitleBox source="Tài liệu mặt bằng dự án">
            Dòng sản phẩm thứ 2 từ {BRAND.product2Old} đang đưa về <span style={{ color: COLORS.goldHi }}>khoảng {BRAND.product2New}.</span>
          </SubtitleBox>
        </AbsoluteFill>
      </Sequence>

      {/* Beat 5: 3-Row Stacked KPI */}
      <Sequence from={645} durationInFrames={210}>
        <AbsoluteFill>
          <div style={{ ...glassStyle, position: 'absolute', top: 232, left: 68, right: 68, padding: '24px 36px', textAlign: 'center' }}>
            <div style={{ fontSize: 44, fontWeight: 900, color: COLORS.goldHi }}>BÀI TOÁN DÒNG TIỀN TỐI ƯU</div>
            <div style={{ marginTop: 8, fontSize: 24, fontWeight: 600 }}>CHÍNH SÁCH HỖ TRỢ TÀI CHÍNH ĐỘT PHÁ</div>
          </div>
          <div style={{ position: 'absolute', top: 860, left: 64, right: 64, display: 'flex', flexDirection: 'column', gap: 18 }}>
            {kpiRows.map((r) => {
              const localFrame = frame - 645 - r.delay;
              const p = spring({ frame: localFrame, fps, config: { damping: 18, stiffness: 150 } });
              return (
                <div key={r.title} style={{ ...glassStyle, borderRadius: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px 32px', opacity: p, transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px)` }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                    <div style={{ width: 8, height: 64, borderRadius: 4, background: COLORS.goldCta }} />
                    <div>
                      <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.muted }}>{r.title}</div>
                      <div style={{ marginTop: 4, fontSize: 25, fontWeight: 600 }}>{r.desc}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 38, fontWeight: 900, color: COLORS.goldHi }}>{r.val}</div>
                </div>
              );
            })}
          </div>
          <SubtitleBox>
            Giãn tiến độ <span style={{ color: COLORS.goldHi }}>18 tháng</span>, hỗ trợ lãi suất <span style={{ color: COLORS.goldHi }}>0% trong 3 năm</span>, sổ đỏ lâu dài.
          </SubtitleBox>
        </AbsoluteFill>
      </Sequence>

      {/* Beat 6: Amenities */}
      <Sequence from={855} durationInFrames={180}>
        <AbsoluteFill>
          <div style={{ ...glassStyle, position: 'absolute', top: 232, left: 68, right: 68, padding: '24px 36px', textAlign: 'center' }}>
            <div style={{ fontSize: 44, fontWeight: 900, color: COLORS.goldHi }}>HỆ SINH THÁI ALL-IN-ONE 5 SAO</div>
            <div style={{ marginTop: 8, fontSize: 24, fontWeight: 600 }}>[TIỆN ÍCH 1] • [TIỆN ÍCH 2] • [TIỆN ÍCH 3]</div>
          </div>
          <SubtitleBox source="Hình ảnh tiện ích thực tế">
            Trọn bộ <span style={{ color: COLORS.goldHi }}>hệ sinh thái 5 sao</span> chuẩn nghỉ dưỡng cao cấp.
          </SubtitleBox>
        </AbsoluteFill>
      </Sequence>

      {/* Beat 7: Closing Offer Dashboard */}
      <Sequence from={1035} durationInFrames={210}>
        <AbsoluteFill>
          <AbsoluteFill style={{ background: 'rgba(7, 19, 23, 0.54)' }} />
          <div style={{ ...glassStyle, position: 'absolute', top: 230, left: 56, right: 56, padding: '22px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.goldHi, marginBottom: 14 }}>TỔNG HỢP ƯU ĐÃI ĐỢT NÀY</div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              {[
                { l: 'SẢN PHẨM 1', v: `~${BRAND.product1New}`, n: `Niêm yết ${BRAND.product1Old}` },
                { l: 'SẢN PHẨM 2', v: `~${BRAND.product2New}`, n: `Niêm yết ${BRAND.product2Old}` },
                { l: 'HỖ TRỢ LÃI SUẤT', v: '0% / 3 NĂM', n: 'Giãn tiến độ 18T' },
              ].map((col, idx) => (
                <div key={col.l} style={{ flex: 1, padding: '6px 10px', borderRight: idx < 2 ? '1px solid rgba(220,184,104,0.4)' : 'none' }}>
                  <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.muted }}>{col.l}</div>
                  <div style={{ marginTop: 4, fontSize: 38, fontWeight: 900, color: COLORS.goldHi }}>{col.v}</div>
                  <div style={{ marginTop: 4, fontSize: 18, opacity: 0.85 }}>{col.n}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: 'absolute', top: 468, left: 56, right: 56, display: 'flex', gap: 18 }}>
            <div style={{ ...glassStyle, flex: 1, padding: 14 }}>
              <div style={{ textAlign: 'center', fontSize: 20, fontWeight: 800, color: COLORS.goldHi, marginBottom: 10 }}>MẶT BẰNG PHÂN KHU</div>
              <Img src={staticFile('images/map_subzone.jpg')} style={{ width: '100%', height: 290, objectFit: 'cover', borderRadius: 14 }} />
            </div>
            <div style={{ ...glassStyle, flex: 1, padding: 14 }}>
              <div style={{ textAlign: 'center', fontSize: 20, fontWeight: 800, color: COLORS.goldHi, marginBottom: 10 }}>QUY HOẠCH TỔNG THỂ</div>
              <Img src={staticFile('images/map_masterplan.jpg')} style={{ width: '100%', height: 290, objectFit: 'cover', borderRadius: 14 }} />
            </div>
          </div>
          <div style={{ ...glassStyle, position: 'absolute', top: 862, left: 56, right: 56, padding: '24px 34px' }}>
            <div style={{ textAlign: 'center', fontSize: 24, fontWeight: 800, color: COLORS.goldHi, marginBottom: 14 }}>NHẬN TRỌN BỘ TÀI LIỆU CHÍNH THỨC QUA INBOX</div>
            <div style={{ fontSize: 25, fontWeight: 600, lineHeight: 1.55 }}>• Bảng giá chi tiết từng mã căn &amp; chính sách ưu đãi</div>
            <div style={{ fontSize: 25, fontWeight: 600, lineHeight: 1.55 }}>• Mặt bằng vị trí quỹ căn đẹp &amp; tiến độ giãn xây</div>
            <div style={{ fontSize: 25, fontWeight: 600, lineHeight: 1.55 }}>• Bảng tính dòng tiền 18 tháng &amp; HTLS 0%/3 năm</div>
          </div>
          <div style={{ position: 'absolute', top: 1152, left: 64, right: 64, textAlign: 'center' }}>
            <div style={{ background: 'linear-gradient(180deg, #EBC96E 0%, #D9B14C 100%)', color: COLORS.inkGold, border: '2.5px solid #FFF3C4', borderRadius: 26, padding: '24px 36px' }}>
              <div style={{ fontSize: 40, fontWeight: 900 }}>{BRAND.ctaMain}</div>
              <div style={{ marginTop: 4, fontSize: 22, fontWeight: 700 }}>{BRAND.ctaSub}</div>
            </div>
          </div>
          <SubtitleBox>Inbox ngay nhận bảng giá, mặt bằng quỹ căn &amp; kiểm tra ưu đãi đợt đầu!</SubtitleBox>
        </AbsoluteFill>
      </Sequence>

      {/* Bottom Thin Gold Progress Bar */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 8, background: 'rgba(255,255,255,0.16)', zIndex: 40 }}>
        <div style={{ width: progressWidth, height: '100%', background: COLORS.goldCta }} />
      </div>

      {/* Audio Layers: Voiceover + Ducked 3-Act BGM + Restrained SFX */}
      <Sequence from={6} durationInFrames={150}><Audio src={staticFile('audio/vo_s1.wav')} volume={1.0} /></Sequence>
      <Sequence from={171} durationInFrames={155}><Audio src={staticFile('audio/vo_s2.wav')} volume={1.0} /></Sequence>
      <Sequence from={336} durationInFrames={120}><Audio src={staticFile('audio/vo_s3.wav')} volume={1.0} /></Sequence>
      <Sequence from={471} durationInFrames={160}><Audio src={staticFile('audio/vo_s4.wav')} volume={1.0} /></Sequence>
      <Sequence from={651} durationInFrames={195}><Audio src={staticFile('audio/vo_s5.wav')} volume={1.0} /></Sequence>
      <Sequence from={861} durationInFrames={160}><Audio src={staticFile('audio/vo_s6.wav')} volume={1.0} /></Sequence>
      <Sequence from={1041} durationInFrames={165}><Audio src={staticFile('audio/vo_s7.wav')} volume={1.0} /></Sequence>

      <Audio src={staticFile('audio/bgm_3act.m4a')} volume={0.65} />

      <Sequence from={164} durationInFrames={20}><Audio src={staticFile('audio/chime.wav')} volume={0.35} /></Sequence>
      <Sequence from={327} durationInFrames={15}><Audio src={staticFile('audio/whoosh.wav')} volume={0.38} /></Sequence>
      <Sequence from={464} durationInFrames={20}><Audio src={staticFile('audio/chime.wav')} volume={0.35} /></Sequence>
      <Sequence from={642} durationInFrames={15}><Audio src={staticFile('audio/whoosh.wav')} volume={0.38} /></Sequence>
      <Sequence from={852} durationInFrames={15}><Audio src={staticFile('audio/whoosh.wav')} volume={0.35} /></Sequence>
      <Sequence from={1034} durationInFrames={20}><Audio src={staticFile('audio/chime.wav')} volume={0.4} /></Sequence>
    </AbsoluteFill>
  );
};
