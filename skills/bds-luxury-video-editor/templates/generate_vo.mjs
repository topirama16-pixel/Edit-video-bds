/**
 * Generate expressive Vietnamese male voiceover clips using Microsoft Edge Neural TTS (vi-VN-NamMinhNeural).
 *
 * Prerequisites:
 *   npm install msedge-tts
 *   FFprobe available on PATH (or set FFPROBE_PATH env var)
 *
 * Usage:
 *   OUT_DIR=./03_audio/voiceover node generate_vo.mjs
 */

import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const outDir = path.resolve(process.env.OUT_DIR || './03_audio/voiceover');
const ffprobe = process.env.FFPROBE_PATH || 'ffprobe';
const voiceName = process.env.TTS_VOICE || 'vi-VN-NamMinhNeural';

fs.mkdirSync(outDir, { recursive: true });

// Replace with your project's 7 voiceover lines (UTF-8 Vietnamese)
const lines = [
  { id: 'vo_s1', text: 'Siêu đô thị biển quy mô lớn ngay bên vịnh di sản, hội tụ trọn vẹn chuẩn sống thượng lưu.' },
  { id: 'vo_s2', text: 'Dòng sản phẩm chủ lực giá niêm yết hấp dẫn, sau ưu đãi hiện chỉ còn mức giá cực kỳ tốt.' },
  { id: 'vo_s3', text: 'Chưa dừng lại ở đó! Đây chưa phải điều đáng chú ý duy nhất.' },
  { id: 'vo_s4', text: 'Dòng sản phẩm thứ hai tối ưu diện tích, cũng đang có chính sách ưu đãi rất mạnh đợt này.' },
  { id: 'vo_s5', text: 'Bài toán dòng tiền cực tối ưu: giãn tiến độ 18 tháng, hỗ trợ lãi suất 0% trong 3 năm, sổ đỏ lâu dài.' },
  { id: 'vo_s6', text: 'Trọn bộ hệ sinh thái tiện ích 5 sao đáp ứng hoàn hảo nhu cầu an cư và nghỉ dưỡng.' },
  { id: 'vo_s7', text: 'Inbox ngay để nhận bảng giá chi tiết, mặt bằng quỹ căn đẹp và kiểm tra chính xác ưu đãi đợt đầu anh chị nhé!' },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function synthWithRetry(item, maxAttempts = 6) {
  let lastErr;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const tts = new MsEdgeTTS();
    try {
      // IMPORTANT: Edge Read Aloud requires AUDIO_24KHZ_48KBITRATE_MONO_MP3 and default prosody
      await tts.setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
      const { audioStream } = tts.toStream(item.text);
      const chunks = [];
      for await (const chunk of audioStream) {
        chunks.push(chunk);
      }
      tts.close();
      const buf = Buffer.concat(chunks);
      if (buf.length < 1000) throw new Error('Audio buffer too small');
      return buf;
    } catch (err) {
      lastErr = err;
      try { tts.close(); } catch {}
      console.log(`  [${item.id}] attempt ${attempt} retry: ${err.message}`);
      await sleep(700 * attempt);
    }
  }
  throw lastErr;
}

async function main() {
  for (const item of lines) {
    const buf = await synthWithRetry(item);
    const filePath = path.join(outDir, `${item.id}_raw.mp3`);
    fs.writeFileSync(filePath, buf);
    const dur = parseFloat(
      execFileSync(ffprobe, [
        '-v', 'error',
        '-show_entries', 'format=duration',
        '-of', 'default=noprint_wrappers=1:nokey=1',
        filePath,
      ]).toString().trim()
    );
    console.log(`${item.id}: raw=${dur.toFixed(2)}s (${buf.length} bytes)`);
    await sleep(450);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
