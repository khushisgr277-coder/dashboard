$gh = "C:\Program Files\GitHub CLI\gh.exe"

Write-Host "Step 1: Authenticating with GitHub..."
# This will open your default browser.
# Please copy the code shown in the terminal and paste it into the browser window.
& $gh auth login --web

Write-Host "Step 2: Creating Repository and Pushing Code..."
# Create the repo 'pro-dashboard' on GitHub, link it, and push the code
& $gh repo create pro-dashboard --public --source=. --push --remote=origin

Write-Host "Done! Your code is now live on GitHub."
Pause
