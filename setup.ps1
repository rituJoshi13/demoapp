$env:PATH = "C:\Program Files\Git\bin;C:\Program Files\GitHub CLI;" + $env:PATH
Set-Location "d:\practice\demoapp"
git add .
git commit -m "Initial commit"
gh repo create demoapp --public --source=. --push

