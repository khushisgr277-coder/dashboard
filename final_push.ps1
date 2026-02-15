$ErrorActionPreference = "Continue"

Write-Host "=========================================="
Write-Host "   GITHUB DEPLOYMENT SCRIPT"
Write-Host "=========================================="
Write-Host ""

# 1. Authentication Check
Write-Host "Checking GitHub login status..."
gh auth status
if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "IMPORTANT: You are not logged in yet."
    Write-Host "A browser window will open shortly."
    Write-Host "1. Please COMPLETE the login process in the browser."
    Write-Host "2. After you see 'Success' in the browser, come back here."
    Write-Host ""
    Write-Host "Press Enter to start login..."
    Read-Host
    gh auth login --web
}

# 2. Configure Remote
$user = "khushisgr277-coder"
$repoName = "dashbord" # User mentioned this specific name
$remoteUrl = "https://github.com/$user/$repoName.git"

Write-Host ""
Write-Host "Setting remote repository to: $remoteUrl"
git remote remove origin 2>$null
git remote add origin $remoteUrl
git branch -M main

# 3. Push
Write-Host "Pushing code to GitHub..."
git push -u origin main

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "Push to 'dashbord' failed. The repository might not exist or is named differently."
    Write-Host "If you named it 'dashboard' (correct spelling), let's try that..."
    
    $repoName = "dashboard"
    $remoteUrl = "https://github.com/$user/$repoName.git"
    git remote set-url origin $remoteUrl
    git push -u origin main
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host ""
        Write-Host "Push failed again. Trying 'dashbaord' (original name)..."
        $repoName = "dashbaord"
        $remoteUrl = "https://github.com/$user/$repoName.git"
        git remote set-url origin $remoteUrl
        git push -u origin main
    }
}

Write-Host ""
if ($LASTEXITCODE -eq 0) {
    Write-Host "SUCCESS! Your project is live at: https://github.com/$user/$repoName"
} else {
    Write-Host "ERROR: Could not push to any repository. Please check the repository name on GitHub."
}
Pause
