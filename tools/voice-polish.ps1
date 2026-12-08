<#
  Voice clean-up and polish for reels (FFmpeg built-in filters only, no extra installs).
  Built and tested on reel_01 (2026-12-08). Keeps the video stream untouched; never overwrites the input.

  Usage:  .\tools\voice-polish.ps1 -In <video.mp4> -Out <new.mp4>

  Chain:
    1. High-pass 75 Hz                    rumble, handling noise
    2. Notches 50/100/150 Hz              mains hum (Bangladesh grid is 50 Hz)
    3. Above 1.8 kHz only:                hiss lives here; the low music bed does not, so it is left alone
         noise reduction (afftdn, 20 dB) + a soft gate that turns the hiss down 20 dB between words
    4. EQ                                 -3 dB mud at 300 Hz, -1.5 dB boom at 160 Hz, +3 dB presence at 3.5 kHz, +1 dB air at 9 kHz
    5. De-esser                           tames the extra "s" from the presence boost
    6. Compressor 2.5:1 at -18 dB         evens out the voice only (the bed sits far below the threshold)
    7. One fixed gain to -14 LUFS + peak limiter at -2 dBFS
       (fixed gain, not loudnorm's dynamic mode, so the music bed keeps its level under the voice)
#>
param(
  [Parameter(Mandatory)] [string]$In,
  [Parameter(Mandatory)] [string]$Out,
  [double]$TargetLufs = -14
)
# Not 'Stop': ffmpeg writes progress to stderr, which PowerShell 5.1 would treat as an error. Failures are checked below.
$ErrorActionPreference = 'Continue'
$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
if (-not (Test-Path $In)) { throw "Input not found: $In" }
if (Test-Path $Out) { throw "Output already exists, not overwriting: $Out" }

$chain = "highpass=f=75:poles=2," +
  "equalizer=f=50:t=q:w=8:g=-15,equalizer=f=100:t=q:w=8:g=-10,equalizer=f=150:t=q:w=8:g=-6," +
  "acrossover=split=1800[lo][hi];" +
  "[hi]afftdn=nr=20:nf=-50:tn=1,agate=threshold=0.004:ratio=3:range=0.1:attack=3:release=150[hid];" +
  "[lo][hid]amix=inputs=2:normalize=0," +
  "equalizer=f=300:t=q:w=1.2:g=-3,equalizer=f=160:t=q:w=1:g=-1.5," +
  "equalizer=f=3500:t=q:w=1:g=3,highshelf=f=9000:g=1," +
  "deesser=i=0.3," +
  "acompressor=threshold=-18dB:ratio=2.5:attack=10:release=150:knee=4"

# Pass 1: loudness after the chain
$m = ffmpeg -hide_banner -nostats -i $In -filter_complex "[0:a]$chain,ebur128" -f null - 2>&1 | Out-String
if ($LASTEXITCODE -ne 0 -or $m -notmatch 'Summary') { Write-Host $m; throw "Loudness measurement failed" }
$summary = $m.Substring($m.LastIndexOf('Summary'))
$measured = [double]([regex]::Match($summary, 'I:\s+(-?[\d.]+) LUFS').Groups[1].Value)
$gain = [math]::Round($TargetLufs - $measured, 2)
Write-Host "Chain output: $measured LUFS -> gain $gain dB"

# Pass 2: apply chain, fixed gain, limiter
ffmpeg -hide_banner -v error -i $In -filter_complex "[0:a]$chain,volume=$($gain)dB,alimiter=limit=0.79:level=false:attack=5:release=50,aresample=48000[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart $Out
if ($LASTEXITCODE -ne 0) { throw "ffmpeg failed" }
Write-Host "Done: $Out"
