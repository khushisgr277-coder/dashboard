$gh = "C:\Program Files\GitHub CLI\gh.exe"
$repoUrl = "https://github.com/khushisgr277-coder/dashbaord.git"

Write-Host "Resetting git remote to: $repoUrl"
git remote remove origin 2>$null
git remote add origin $repoUrl
git branch -M main

Write-Host "Checking GitHub authentication..."
& $gh auth status
if ($LASTEXITCODE -ne 0) {
    Write-Host "Not authenticated. Starting login..."
    & $gh auth login --web
    Pause
}

Write-Host "Pushing to existing repo '$repoUrl'..."
git push -u origin main

if ($LASTEXITCODE -ne 0) {
    Write-Host "Push failed. The repository 'dashbaord' might not exist or is named differently."
    Write-Host "Trying 'dashboard' instead..."
    git remote set-url origin "https://github.com/khushisgr277-coder/dashboard.git"
    git push -u origin main
}
