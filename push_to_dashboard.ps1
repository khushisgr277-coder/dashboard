$ErrorActionPreference = "Stop"
$repoUrl = "https://github.com/khushisgr277-coder/dashboard.git"

Write-Host "=========================================="
Write-Host "   PUSHING TO: $repoUrl"
Write-Host "=========================================="

# 1. Configure Remote
Write-Host "Step 1: Configuring git remote..."
git remote remove origin 2>$null
git remote add origin $repoUrl
git branch -M main

# 2. Check Authentication
Write-Host "Step 2: Checking GitHub authentication..."
try {
    & "C:\Program Files\GitHub CLI\gh.exe" auth status
} catch {
    Write-Host "You are not logged in."
}

if ($LASTEXITCODE -ne 0) {
    Write-Host "Initiating login... Please authorize in your browser."
    & "C:\Program Files\GitHub CLI\gh.exe" auth login --web
    Pause
}

# 3. Push
Write-Host "Step 3: Pushing code to main branch..."
try {
    git push -u origin main
    Write-Host "SUCCESS! Project is live at $repoUrl"
} catch {
    Write-Host "Push failed. The repository might not exist yet."
    Write-Host "Attempting to create it just in case..."
    try {
        & "C:\Program Files\GitHub CLI\gh.exe" repo create khushisgr277-coder/dashboard --public --source=. --push
        Write-Host "CREATED and PUSHED successfully!"
    } catch {
        Write-Host "Could not create or push. Please check if 'dashboard' repo exists on your GitHub."
        Write-Host "Error details: $_"
    }
}
Pause
