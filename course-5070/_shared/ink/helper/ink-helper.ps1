# Catalyze Ink helper: a tiny local server for the slide decks.
# Listens on http://localhost:5071 only. Nothing is installed; it uses Windows PowerShell 5.1.
# Stage 1: saves and loads each deck's annotations as <deck>/slides/ink.json
#          (plus one dated backup per day in <deck>/slides/ink-backups/).
# Stage 2: POST /recognize  {strokes:[[x,y,x,y,...],...], modes:['dict','nodict','winrt']}
#          -> Windows handwriting recognition; POST /samples?name=... saves test handwriting.
# Only pages opened from this computer (file:// or localhost) may use it.
# Stop it with Ctrl+C or by closing the window.

param([int]$Port = 5071)
$ErrorActionPreference = 'Stop'
$Root = (Resolve-Path (Join-Path $PSScriptRoot '..\..\..')).Path   # course-5070
$Utf8 = New-Object System.Text.UTF8Encoding($false)
. (Join-Path $PSScriptRoot 'recognize.ps1')
$SamplesDir = Join-Path $Root '_shared\ink\test\samples'

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
try { $listener.Start() } catch {
  Write-Host "Could not start on port $Port. Is the helper already running?" -ForegroundColor Red
  Read-Host 'Press Enter to close'; exit 1
}
Write-Host "Catalyze Ink helper running on http://localhost:$Port" -ForegroundColor Green
Write-Host "Decks folder: $Root"
Write-Host 'Leave this window open while you record. Ctrl+C to stop.'

function Send($ctx, [int]$code, [string]$body, [string]$type = 'application/json') {
  $r = $ctx.Response
  $r.StatusCode = $code
  $r.ContentType = "$type; charset=utf-8"
  $b = $Utf8.GetBytes($body)
  $r.ContentLength64 = $b.Length
  $r.OutputStream.Write($b, 0, $b.Length)
  $r.OutputStream.Close()
}

function DeckDir([string]$deck) {
  if ($deck -notmatch '^ch\d{2}-[a-z0-9-]+$') { return $null }
  $d = Join-Path $Root "$deck\slides"
  if (Test-Path -LiteralPath $d -PathType Container) { return $d }
  return $null
}

while ($listener.IsListening) {
  try { $ctx = $listener.GetContext() } catch { break }
  try {
    $req = $ctx.Request
    $origin = $req.Headers['Origin']
    # allow only local pages: file:// sends "null", local servers send http://localhost or 127.0.0.1
    if ($origin -and $origin -ne 'null' -and $origin -notmatch '^https?://(localhost|127\.0\.0\.1)(:\d+)?$') {
      Send $ctx 403 '{"error":"origin not allowed"}'; continue
    }
    $h = $ctx.Response.Headers
    $h.Add('Access-Control-Allow-Origin', $(if ($origin) { $origin } else { '*' }))
    $h.Add('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    $h.Add('Access-Control-Allow-Headers', 'content-type')
    $h.Add('Access-Control-Allow-Private-Network', 'true')
    $h.Add('Cache-Control', 'no-store')
    if ($req.HttpMethod -eq 'OPTIONS') { Send $ctx 204 ''; continue }

    $path = $req.Url.AbsolutePath
    $deck = $req.QueryString['deck']

    if ($path -eq '/health') { Send $ctx 200 '{"ok":true,"stage":4}'; continue }

    # PDF export: runs tools/export-pdf.js for one deck in the background (only from pages this helper serves)
    if ($path -eq '/export' -and $req.HttpMethod -eq 'POST') {
      if ($origin -notmatch '^http://(localhost|127\.0\.0\.1):5071$') { Send $ctx 403 '{"error":"open the slides through http://localhost:5071/ to export"}'; continue }
      $d = DeckDir $deck; if (-not $d) { Send $ctx 400 '{"error":"bad deck"}'; continue }
      $js = Join-Path $PSScriptRoot '..\tools\export-pdf.js'
      Start-Process -FilePath 'node' -ArgumentList @("`"$js`"", $deck) -WindowStyle Hidden | Out-Null
      Write-Host ("{0}  exporting {1} to PDF" -f (Get-Date -Format 'HH:mm:ss'), $deck)
      Send $ctx 200 '{"ok":true}'; continue
    }
    if ($path -eq '/export-status' -and $req.HttpMethod -eq 'GET') {
      $d = DeckDir $deck; if (-not $d) { Send $ctx 400 '{"error":"bad deck"}'; continue }
      $f = Join-Path $Root "$deck\exports\.export-status.json"
      if (Test-Path -LiteralPath $f) { Send $ctx 200 ([System.IO.File]::ReadAllText($f, $Utf8)) } else { Send $ctx 200 '{}' }
      continue
    }

    if (($path -eq '/recognize' -or $path -eq '/samples') -and $req.HttpMethod -eq 'POST') {
      $sr = New-Object System.IO.StreamReader($req.InputStream, $Utf8)
      $body = $sr.ReadToEnd(); $sr.Close()
      if ($body.Length -gt 20MB) { Send $ctx 413 '{"error":"too big"}'; continue }
      if ($path -eq '/samples') {
        $name = $req.QueryString['name']
        if ($name -notmatch '^[A-Za-z0-9_-]{1,60}$') { Send $ctx 400 '{"error":"bad name"}'; continue }
        $null = $body | ConvertFrom-Json
        if (-not (Test-Path $SamplesDir)) { New-Item -ItemType Directory -Force $SamplesDir | Out-Null }
        [System.IO.File]::WriteAllText((Join-Path $SamplesDir "$name.json"), $body, $Utf8)
        Write-Host ("{0}  saved samples {1}" -f (Get-Date -Format 'HH:mm:ss'), $name)
        Send $ctx 200 '{"ok":true}'; continue
      }
      $sw = [System.Diagnostics.Stopwatch]::StartNew()
      $q = $body | ConvertFrom-Json
      $modes = @($q.modes); if (-not $modes.Count -or -not $modes[0]) { $modes = @('dict', 'nodict') }
      $strokes = @($q.strokes | ForEach-Object { , @($_) })
      $r = Invoke-InkRecognize $strokes $modes
      $r['ms'] = $sw.ElapsedMilliseconds
      Send $ctx 200 ($r | ConvertTo-Json -Depth 6 -Compress); continue
    }

    if ($path -eq '/load' -and $req.HttpMethod -eq 'GET') {
      $d = DeckDir $deck; if (-not $d) { Send $ctx 400 '{"error":"bad deck"}'; continue }
      $f = Join-Path $d 'ink.json'
      if (Test-Path -LiteralPath $f) { Send $ctx 200 ([System.IO.File]::ReadAllText($f, $Utf8)) }
      else { Send $ctx 200 '{}' }
      continue
    }

    if ($path -eq '/save' -and $req.HttpMethod -eq 'POST') {
      $d = DeckDir $deck; if (-not $d) { Send $ctx 400 '{"error":"bad deck"}'; continue }
      $sr = New-Object System.IO.StreamReader($req.InputStream, $Utf8)
      $body = $sr.ReadToEnd(); $sr.Close()
      if ($body.Length -gt 50MB) { Send $ctx 413 '{"error":"too big"}'; continue }
      $null = $body | ConvertFrom-Json   # must be valid JSON, throws otherwise
      $f = Join-Path $d 'ink.json'
      if (Test-Path -LiteralPath $f) {
        $bk = Join-Path $d 'ink-backups'
        if (-not (Test-Path $bk)) { New-Item -ItemType Directory $bk | Out-Null }
        $bf = Join-Path $bk ("ink-" + (Get-Date -Format 'yyyy-MM-dd') + '.json')
        if (-not (Test-Path -LiteralPath $bf)) { Copy-Item -LiteralPath $f $bf }
      }
      $tmp = "$f.tmp"
      [System.IO.File]::WriteAllText($tmp, $body, $Utf8)
      Move-Item -LiteralPath $tmp $f -Force
      Write-Host ("{0}  saved {1} ({2:N0} KB)" -f (Get-Date -Format 'HH:mm:ss'), $deck, ($body.Length / 1KB))
      Send $ctx 200 '{"ok":true}'
      continue
    }

    # read-only file server for the decks, so a deck opened at http://localhost:5071/chNN-.../slides/
    # talks to this helper from the same address (no browser "local network" blocking)
    if ($req.HttpMethod -eq 'GET') {
      if ($path -eq '/') {
        $links = Get-ChildItem -LiteralPath $Root -Directory | Where-Object { $_.Name -match '^ch\d{2}-' -and (Test-Path -LiteralPath (Join-Path $_.FullName 'slides\index.html')) } |
          ForEach-Object { "<li><a href=""/$($_.Name)/slides/index.html"">$($_.Name)</a></li>" }
        Send $ctx 200 ("<!DOCTYPE html><meta charset=utf-8><title>Catalyze Ink decks</title><body style=""font:20px system-ui;padding:40px;color:#002141;background:#F6F1E7""><h1>O Level 5070 slide decks</h1><ul style=""line-height:1.8"">" + ($links -join '') + "</ul><p style=""font-size:15px"">Catalyze Ink helper is running. Keep its window open.</p></body>") 'text/html'
        continue
      }
      $rel = [Uri]::UnescapeDataString($path).TrimStart('/').Replace('/', '\')
      $full = [System.IO.Path]::GetFullPath((Join-Path $Root $rel))
      $types = @{ '.html' = 'text/html'; '.js' = 'text/javascript'; '.css' = 'text/css'; '.json' = 'application/json'; '.svg' = 'image/svg+xml';
        '.png' = 'image/png'; '.jpg' = 'image/jpeg'; '.jpeg' = 'image/jpeg'; '.webp' = 'image/webp'; '.gif' = 'image/gif';
        '.woff2' = 'font/woff2'; '.woff' = 'font/woff'; '.ttf' = 'font/ttf'; '.otf' = 'font/otf'; '.pdf' = 'application/pdf'; '.mp4' = 'video/mp4' }
      $ext = [System.IO.Path]::GetExtension($full).ToLower()
      if ($full.StartsWith($Root + '\', [StringComparison]::OrdinalIgnoreCase) -and $types.ContainsKey($ext) -and (Test-Path -LiteralPath $full -PathType Leaf)) {
        $bytes = [System.IO.File]::ReadAllBytes($full)
        $r = $ctx.Response; $r.StatusCode = 200; $r.ContentType = $types[$ext]; $r.ContentLength64 = $bytes.Length
        $r.OutputStream.Write($bytes, 0, $bytes.Length); $r.OutputStream.Close()
        continue
      }
    }

    Send $ctx 404 '{"error":"not found"}'
  } catch {
    Write-Host "Error: $_" -ForegroundColor Yellow
    try { Send $ctx 500 '{"error":"server error"}' } catch {}
  }
}
