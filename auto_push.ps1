$ErrorActionPreference = "Stop"
$gh = "C:\Program Files\GitHub CLI\gh.exe"
if (-not (Test-Path $gh)) { $gh = "gh" }

Write-Host "Step 1: Checking GitHub Authentication..."
try {
    & $gh auth status
} catch {
    Write-Host "You are not logged in."
}

if ($LASTEXITCODE -ne 0) {
    Write-Host "Please authorize GitHub in your browser window that opens..."
    & $gh auth login --web
}

Write-Host "Step 2: Configuring Repository..."
# Remove existing origin if it exists to clean up
git remote remove origin 2>$null

# Create repository (ignore error if it already exists, then we'll handle it)
Write-Host "Creating/Linking repository 'react-pro-dashboard'..."
try {
    & $gh repo create react-pro-dashboard --public --source=. --remote=origin --push
} catch {
    Write-Host "Repo creation might have failed (maybe it exists). Trying to push to existing..."
    git remote add origin "https://github.com/$(& $gh api user --jq .login)/react-pro-dashboard.git" 2>$null
    git push -u origin main
}

Write-Host "Step 3: Verifying..."
git remote -v
Write-Host "Deployment Complete! Project is on GitHub."
Pause
