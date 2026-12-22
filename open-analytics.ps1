$ErrorActionPreference = "Stop"
Set-Location "C:\Users\harle\asi-hub"
$bytes = New-Object byte[] 32
[System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
$ticket = ($bytes | ForEach-Object { $_.ToString("x2") }) -join ""
$sha = [System.Security.Cryptography.SHA256]::Create()
$hashBytes = $sha.ComputeHash([System.Text.Encoding]::UTF8.GetBytes($ticket))
$digest = ($hashBytes | ForEach-Object { $_.ToString("x2") }) -join ""
npx.cmd wrangler d1 execute asi-fleet-analytics --remote --command "INSERT OR REPLACE INTO fleet_access (slot, digest, expires) VALUES ('ticket', '$digest', unixepoch() + 600);"
Start-Process "https://asi.advancedsuperintelligence.workers.dev/analytics#$ticket"
Write-Host "Opened private ASI Fleet Analytics dashboard."
