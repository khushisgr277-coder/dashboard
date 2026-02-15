$ErrorActionPreference = "Stop"

function Check-Repo ($repoName) {
    Write-Host "Checking for repository '$repoName'..."
    $result = gh repo view "khushisgr277-coder/$repoName" 2>$null
    if ($LASTEXITCODE -eq 0) {
        return $true
    }
    return $false
}

Write-Host "Step 1: Authenticating..."
gh auth status
if ($LASTEXITCODE -ne 0) {
    Write-Host "Please login to GitHub in the browser..."
    gh auth login --web
    Pause
}

# User mentioned "dashbord"
$targetRepo = "dashbord"
$user = "khushisgr277-coder"

if (Check-Repo $targetRepo) {
    Write-Host "Found existing repository: $targetRepo"
} else {
    Write-Host "Repo '$targetRepo' not found. Checking 'dashbaord' (current remote)..."
    $targetRepo = "dashbaord" 
    if (Check-Repo $targetRepo) {
         Write-Host "Found existing repository: $targetRepo"
    } else {
        Write-Host "Repo '$targetRepo' not found. Checking 'dashboard'..."
        $targetRepo = "dashboard"
        if (Check-Repo $targetRepo) {
             Write-Host "Found existing repository: $targetRepo"
        } else {
            Write-Host "Could not find 'dashbord', 'dashbaord', or 'dashboard'."
            Write-Host "Creating 'dashbord' now..."
            gh repo create "$user/dashbord" --public --source=. --push
            exit
        }
    }
}

$remoteUrl = "https://github.com/$user/$targetRepo.git"
Write-Host "Setting remote to $remoteUrl"
git remote remove origin 2>$null
git remote add origin $remoteUrl

Write-Host "Pushing code..."
git branch -M main
git push -u origin main

Write-Host "Success! Code pushed to $remoteUrl"
Pause
