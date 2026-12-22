<#
.SYNOPSIS
  Reusable FFmpeg prep pipeline for BDS Luxury 9:16 videos:
  1. Studio-master voiceover clips (silenceremove + atempo 1.08 + warm male EQ + loudnorm -16 LUFS)
  2. Compute exact voice-driven beat slots (0.5s increments + breath gaps)
  3. Generate restrained SFX (whoosh.wav, chime.wav) and 3-act ducked luxury BGM
  4. Helper snippets for cropping clean 9:16 footage (zero old baked UI) & contact-sheet QA
#>
param(
  [string]$ProjectRoot = (Get-Location).Path,
  [string]$FfmpegPath  = 'ffmpeg',
  [string]$FfprobePath = 'ffprobe',
  [double]$TotalDurationSec = 41.5
)

$ErrorActionPreference = 'Stop'

$voDir  = Join-Path $ProjectRoot '03_audio\voiceover'
$sfxDir = Join-Path $ProjectRoot 'sfx'
$audOut = Join-Path $ProjectRoot 'videos\shared_assets\audio'
New-Item -ItemType Directory -Path $voDir, $sfxDir, $audOut -Force | Out-Null

# 1. Master raw Edge TTS clips (vo_s1_raw.mp3 .. vo_s7_raw.mp3)
$voiceFilter = 'silenceremove=start_periods=1:start_silence=0.04:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_silence=0.04:start_threshold=-45dB,areverse,atempo=1.08,highpass=f=75,equalizer=f=150:t=q:w=1.2:g=2.5,equalizer=f=3200:t=q:w=1.5:g=2.0,acompressor=threshold=-16dB:ratio=3:attack=8:release=120,loudnorm=I=-16:TP=-2.0:LRA=7,aresample=48000'

$cursor = 0.0
$rawClips = Get-ChildItem -Path $voDir -Filter 'vo_s*_raw.mp3' | Sort-Object Name
foreach ($file in $rawClips) {
  $base = $file.BaseName -replace '_raw$', ''
  $wavOut = Join-Path $voDir "$base.wav"
  & $FfmpegPath -hide_banner -loglevel error -i $file.FullName -af $voiceFilter -ac 2 -c:a pcm_s16le $wavOut -y
  $dur = [double](& $FfprobePath -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 $wavOut)
  $pad = if ($base -eq 'vo_s7') { 1.40 } else { 0.55 }
  $slot = [math]::Ceiling(($dur + $pad) * 2) / 2
  Write-Output ("{0}: voice={1:N2}s -> slot={2:N2}s ({3:N2}s .. {4:N2}s)" -f $base, $dur, $slot, $cursor, ($cursor + $slot))
  $cursor += $slot
  Copy-Item $wavOut $audOut -Force
}

if ($cursor -gt 0) {
  $TotalDurationSec = $cursor
  Write-Output ("TOTAL: {0:N2}s ({1} frames @ 30fps)" -f $TotalDurationSec, [int][math]::Round($TotalDurationSec * 30))
}

# 2. Generate clean restrained SFX (soft whoosh & crystalline chime)
& $FfmpegPath -hide_banner -loglevel error -f lavfi -i "anoisesrc=d=0.45:c=pink:r=48000" -af "lowpass=f=900,highpass=f=180,afade=t=in:st=0:d=0.14,afade=t=out:st=0.18:d=0.27,volume=-14dB" -c:a pcm_s16le "$sfxDir\whoosh.wav" -y
& $FfmpegPath -hide_banner -loglevel error -f lavfi -i "aevalsrc='0.35*sin(2*PI*1046.5*t)*exp(-5*t)+0.25*sin(2*PI*1568*t)*exp(-6*t)+0.18*sin(2*PI*2093*t)*exp(-7*t)':s=48000:d=0.65" -af "afade=t=in:st=0:d=0.015,afade=t=out:st=0.4:d=0.25,volume=-12dB" -c:a pcm_s16le "$sfxDir\chime.wav" -y
Copy-Item "$sfxDir\whoosh.wav","$sfxDir\chime.wav" $audOut -Force

# 3. Generate 3-act ducked warm luxury ambient BGM (-22 dB under voice)
$act2Start = [math]::Round($TotalDurationSec * 0.52, 2)
$act3Start = [math]::Round($TotalDurationSec * 0.83, 2)
$fadeOutStart = [math]::Max(0, [math]::Round($TotalDurationSec - 2.3, 2))
$bgmExpr = "0.14*sin(2*PI*130.81*t)+0.10*sin(2*PI*196.00*t)+0.08*sin(2*PI*261.63*t)+0.06*sin(2*PI*311.13*t)*(0.7+0.3*sin(2*PI*0.25*t))+if(between(t,$act2Start,$act3Start),0.08*sin(2*PI*110*t)*pow(0.5+0.5*sin(2*PI*1.75*t),8),0)+if(gte(t,$act3Start),0.07*sin(2*PI*392.00*t)+0.05*sin(2*PI*523.25*t),0)"
& $FfmpegPath -hide_banner -loglevel error -f lavfi -i "aevalsrc='$bgmExpr':s=48000:d=$TotalDurationSec" -af "lowpass=f=1300,afade=t=in:st=0:d=1.2,afade=t=out:st=$fadeOutStart:d=2.3,volume=-22dB" -c:a aac -b:a 192k "$audOut\bgm_3act.m4a" -y

Write-Output "Audio & SFX assets ready in $audOut"

<#
# --- Reference snippet: Crop clean 9:16 footage (removes baked top/bottom UI) ---
# Standard center crop:   crop=1080:900:0:480
# Tight crop (for CTA):   crop=1080:840:0:440
# ffmpeg -ss <start> -t <dur> -i <input.mp4> -vf "crop=1080:900:0:480,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,format=yuv420p" -an -c:v libx264 -preset fast -crf 18 -g 30 -movflags +faststart <out.mp4> -y

# --- Reference snippet: Post-render QA (contact sheet + audio loudness) ---
# ffmpeg -i <final.mp4> -vf "fps=0.5,scale=360:-1,tile=4x4" -frames:v 1 -q:v 2 verify.jpg -y
# ffmpeg -i <final.mp4> -af volumedetect -f null -
#>
