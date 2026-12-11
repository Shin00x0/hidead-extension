Add-Type -AssemblyName System.Drawing

foreach ($size in @(16, 32, 48, 128)) {
    $bitmap = New-Object System.Drawing.Bitmap $size, $size
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $graphics.ScaleTransform($size / 128.0, $size / 128.0)

    $background = New-Object System.Drawing.Drawing2D.GraphicsPath
    $background.AddArc(0, 0, 60, 60, 180, 90)
    $background.AddArc(68, 0, 60, 60, 270, 90)
    $background.AddArc(68, 68, 60, 60, 0, 90)
    $background.AddArc(0, 68, 60, 60, 90, 90)
    $background.CloseFigure()
    $dark = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#087f73'))
    $graphics.FillPath($dark, $background)

    $pen = New-Object System.Drawing.Pen ([System.Drawing.ColorTranslator]::FromHtml('#ffffff')), 9
    $pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
    $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
    $graphics.DrawLine($pen, 29, 40, 72, 40)
    $graphics.DrawLine($pen, 29, 64, 60, 64)
    $graphics.DrawLine($pen, 29, 88, 72, 88)

    $large = New-Object System.Drawing.Drawing2D.GraphicsPath
    $large.AddBezier(88, 20, 90, 33, 95, 38, 108, 40)
    $large.AddBezier(108, 40, 95, 42, 90, 47, 88, 60)
    $large.AddBezier(88, 60, 86, 47, 81, 42, 68, 40)
    $large.AddBezier(68, 40, 81, 38, 86, 33, 88, 20)
    $large.CloseFigure()
    $lime = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#faff4b'))
    $graphics.FillPath($lime, $large)

    $small = New-Object System.Drawing.Drawing2D.GraphicsPath
    $small.AddBezier(94, 70, 95.5, 79, 99, 82.5, 108, 84)
    $small.AddBezier(108, 84, 99, 85.5, 95.5, 89, 94, 98)
    $small.AddBezier(94, 98, 92.5, 89, 89, 85.5, 80, 84)
    $small.AddBezier(80, 84, 89, 82.5, 92.5, 79, 94, 70)
    $small.CloseFigure()
    $mint = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#a4ffcf'))
    $graphics.FillPath($mint, $small)

    $bitmap.Save((Join-Path $PSScriptRoot "icon-$size.png"), [System.Drawing.Imaging.ImageFormat]::Png)
    $mint.Dispose(); $small.Dispose(); $lime.Dispose(); $large.Dispose()
    $pen.Dispose(); $dark.Dispose(); $background.Dispose(); $graphics.Dispose(); $bitmap.Dispose()
}
