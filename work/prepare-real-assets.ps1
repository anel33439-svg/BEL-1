Add-Type -AssemblyName System.Drawing

$assets = Join-Path $PSScriptRoot '..\assets\works'
$letters = Join-Path $PSScriptRoot '..\assets\letters'
New-Item -ItemType Directory -Force -Path $assets, $letters | Out-Null

$items = @(
  @{ Source = 'C:\Users\PC29122023\Desktop\Работы\Работы\Наши работы\Квартира монтаж сплит-системы.jpg'; Name = 'apartment.jpg' },
  @{ Source = 'C:\Users\PC29122023\Desktop\Работы\Работы\Наши работы\Производсттвенный цех монтаж вентиляции.jpg'; Name = 'factory-ventilation.jpg' },
  @{ Source = 'C:\Users\PC29122023\Desktop\Работы\Работы\Наши работы\Офис 320 м2 монтаж вентиляции и кассетных сплит-систем.jpeg'; Name = 'office-320.jpg' },
  @{ Source = 'C:\Users\PC29122023\Desktop\Работы\Работы\Наши работы\Торговый центр монтаж полупромышленных кондиционеров.jpg'; Name = 'shopping-center.jpg' },
  @{ Source = 'C:\Users\PC29122023\Desktop\Работы\Работы\Наши работы\Крышные вентиляторы на кровле.jpg'; Name = 'roof-fans.jpg' },
  @{ Source = 'C:\Users\PC29122023\Desktop\Работы\Работы\Наши работы\Производственный цех Монтаж смесительного узла системы вентиляции.jpg'; Name = 'mixing-unit.jpg' },
  @{ Source = 'C:\Users\PC29122023\Desktop\Работы\Работы\Наши работы\Магазин 90 м2 Монтаж потолочной сплит-системы.jpg'; Name = 'shop-90.jpg' }
)

$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
$quality = [System.Drawing.Imaging.EncoderParameters]::new(1)
$quality.Param[0] = [System.Drawing.Imaging.EncoderParameter]::new([System.Drawing.Imaging.Encoder]::Quality, [long]88)

foreach ($item in $items) {
  $sourceImage = [System.Drawing.Image]::FromFile($item.Source)
  try {
    $scale = [Math]::Min(1, 1800 / [Math]::Max($sourceImage.Width, $sourceImage.Height))
    $width = [Math]::Max(1, [int][Math]::Round($sourceImage.Width * $scale))
    $height = [Math]::Max(1, [int][Math]::Round($sourceImage.Height * $scale))
    $bitmap = [System.Drawing.Bitmap]::new($width, $height)
    try {
      $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
      try {
        $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $graphics.DrawImage($sourceImage, 0, 0, $width, $height)
      } finally { $graphics.Dispose() }
      $destination = Join-Path $assets $item.Name
      $bitmap.Save($destination, $jpegCodec, $quality)
    } finally { $bitmap.Dispose() }
  } finally { $sourceImage.Dispose() }
}

Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'pdfs\aleysk.pdf') -Destination (Join-Path $letters 'aleysk.pdf') -Force
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'pdfs\gorelektroset.pdf') -Destination (Join-Path $letters 'gorelektroset.pdf') -Force
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'pdfs\holod.pdf') -Destination (Join-Path $letters 'holod.pdf') -Force
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'pdf-renders\aleysk-1.png') -Destination (Join-Path $letters 'aleysk.png') -Force
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'pdf-renders\gorelektroset-1.png') -Destination (Join-Path $letters 'gorelektroset.png') -Force
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'pdf-renders\holod-1.png') -Destination (Join-Path $letters 'holod.png') -Force
