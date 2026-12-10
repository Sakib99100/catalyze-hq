# Catalyze Ink: Windows handwriting recognition (no install; uses the recogniser built into Windows).
# Dot-source this file, then call Invoke-InkRecognize.
#   $strokes : array of strokes; each stroke is a flat array x0,y0,x1,y1,... in slide pixels (1600x900)
#   $modes   : 'winrt'  = modern Windows.UI.Input.Inking recogniser (dictionary on)
#              'dict'   = classic Tablet PC recogniser, dictionary on
#              'nodict' = classic recogniser, dictionary off (letter by letter: better for formulas)
# Returns a hashtable mode -> @{ top = '...'; alts = @('...', ...) }

Add-Type -Path 'C:\Program Files\Common Files\microsoft shared\ink\Microsoft.Ink.dll'
Add-Type -AssemblyName System.Drawing
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.UI.Input.Inking.InkStrokeBuilder, Windows.UI.Input.Inking, ContentType = WindowsRuntime]
$null = [Windows.UI.Input.Inking.InkRecognizerContainer, Windows.UI.Input.Inking, ContentType = WindowsRuntime]
$script:InkAsTask = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
    $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0].
  MakeGenericMethod([System.Collections.Generic.IReadOnlyList[Windows.UI.Input.Inking.InkRecognitionResult]])
$script:InkWinRT = New-Object Windows.UI.Input.Inking.InkRecognizerContainer
$script:InkBuilder = New-Object Windows.UI.Input.Inking.InkStrokeBuilder

function Invoke-InkRecognize($strokes, [string[]]$modes = @('dict', 'nodict')) {
  $out = @{}
  if ($modes -contains 'dict' -or $modes -contains 'nodict') {
    $ink = New-Object Microsoft.Ink.Ink
    foreach ($s in $strokes) {
      $n = [int]($s.Count / 2); if ($n -lt 1) { continue }
      $pts = New-Object 'System.Drawing.Point[]' $n
      for ($i = 0; $i -lt $n; $i++) { $pts[$i] = New-Object System.Drawing.Point ([int]($s[2 * $i] * 26.46)), ([int]($s[2 * $i + 1] * 26.46)) }
      [void]$ink.CreateStroke($pts)
    }
    foreach ($m in @('dict', 'nodict')) {
      if ($modes -notcontains $m) { continue }
      $rc = New-Object Microsoft.Ink.RecognizerContext
      if ($m -eq 'nodict') { $rc.Factoid = [Microsoft.Ink.Factoid]::None }
      $rc.Strokes = $ink.Strokes
      $st = [Microsoft.Ink.RecognitionStatus]::NoError
      $res = $rc.Recognize([ref]$st)
      if ($res) {
        $alts = @($res.GetAlternatesFromSelection(0, -1, 10) | ForEach-Object { $_.ToString() })
        # alternates word by word, so the chooser can mix the best reading of each word
        $words = @(); $top = $res.TopString; $i = 0
        foreach ($w in ($top -split ' ')) {
          if ($w.Length) {
            $wa = @($res.GetAlternatesFromSelection($i, $w.Length, 8) | ForEach-Object { $_.ToString() })
            if (-not $wa.Count) { $wa = @($w) }
            $words += , $wa
          }
          $i += $w.Length + 1
        }
        $out[$m] = @{ top = $top; alts = $alts; words = $words; conf = [string]$res.TopConfidence }
      } else { $out[$m] = @{ top = ''; alts = @() } }
      $rc.Dispose()
    }
    $ink.Dispose()
  }
  if ($modes -contains 'winrt') {
    $cont = New-Object Windows.UI.Input.Inking.InkStrokeContainer
    foreach ($s in $strokes) {
      $ipts = New-Object 'System.Collections.Generic.List[Windows.UI.Input.Inking.InkPoint]'
      for ($i = 0; $i + 1 -lt $s.Count; $i += 2) { $ipts.Add((New-Object Windows.UI.Input.Inking.InkPoint (New-Object Windows.Foundation.Point $s[$i], $s[$i + 1]), 0.5)) }
      if ($ipts.Count) { $cont.AddStroke($script:InkBuilder.CreateStrokeFromInkPoints($ipts, [System.Numerics.Matrix3x2]::Identity)) }
    }
    $t = $script:InkAsTask.Invoke($null, @($script:InkWinRT.RecognizeAsync($cont, [Windows.UI.Input.Inking.InkRecognitionTarget]::All)))
    [void]$t.Wait(5000)
    # one result per word; candidates per word (best first)
    $words = @($t.Result | ForEach-Object { , @($_.GetTextCandidates()) })
    $top = ($words | ForEach-Object { $_[0] }) -join ' '
    $out['winrt'] = @{ top = $top; alts = @($top); words = $words }
  }
  return $out
}
