$ErrorActionPreference = 'Stop'
$mainPath = Join-Path (Get-Location) 'src\main.tsx'
if (-not (Test-Path $mainPath)) { throw "Cannot find src\main.tsx. Run this script from the portfolio project root." }
$content = [System.IO.File]::ReadAllText($mainPath)
$oldEmail = 'shyaru1@gmail.com'
$newEmail = 'ak3.creator.ai@gmail.com'
$whatsappPattern = '<a className="v10-contact-button" href="https://wa\.me/447767935595"[^>]*><MessageCircle size=\{21\}/><span>Chat on WhatsApp</span><ArrowUpRight size=\{19\}/></a>'
if ($content -notmatch $oldEmail -and $content -notmatch 'wa\.me/447767935595') { Write-Host 'No old email or WhatsApp button found in src/main.tsx.' }
$content = $content.Replace($oldEmail, $newEmail)
$content = [regex]::Replace($content, $whatsappPattern, '')
if ($content -match 'wa\.me/447767935595') { throw 'WhatsApp button structure differs from expected. No changes written.' }
[System.IO.File]::WriteAllText($mainPath, $content, [System.Text.UTF8Encoding]::new($false))
$readme = Join-Path (Get-Location) 'README.md'
if (Test-Path $readme) {
  $readmeContent = [System.IO.File]::ReadAllText($readme)
  $readmeContent = $readmeContent.Replace($oldEmail, $newEmail)
  $readmeContent = [regex]::Replace($readmeContent, '(?m)^- \*\*WhatsApp[^\r\n]*(?:\r?\n)?', '')
  [System.IO.File]::WriteAllText($readme, $readmeContent, [System.Text.UTF8Encoding]::new($false))
}
Write-Host 'Updated email and removed WhatsApp button. Run npm run build, then commit and push.'
