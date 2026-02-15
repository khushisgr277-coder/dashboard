Write-Host "Attempting to repair Node.js installation..."

# 1. Try to uninstall existing (broken) versions
Write-Host "Uninstalling old versions..."
winget uninstall OpenJS.NodeJS.LTS --silent --accept-source-agreements
winget uninstall OpenJS.NodeJS --silent --accept-source-agreements

# 2. Install fresh
Write-Host "Installing fresh Node.js (LTS)..."
winget install OpenJS.NodeJS.LTS --silent --accept-package-agreements --accept-source-agreements --force

# 3. Update Path for this session
$env:Path = $env:Path + ";C:\Program Files\nodejs"

# 4. Check if npm exists now
if (Test-Path "C:\Program Files\nodejs\npm.cmd") {
    Write-Host "Node.js found! Installing dependencies..."
    & "C:\Program Files\nodejs\npm.cmd" install
    
    Write-Host "Starting Dashboard..."
    & "C:\Program Files\nodejs\npm.cmd" run dev
} else {
    Write-Host "--------------------------------------------------------"
    Write-Host "Error: Node.js installation still not detected."
    Write-Host "Please restart your computer or install manually from:"
    Write-Host "https://nodejs.org/"
    Write-Host "--------------------------------------------------------"
}
