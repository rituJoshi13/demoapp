$env:PATH = "C:\Program Files\Git\bin;C:\Program Files\GitHub CLI;" + $env:PATH
Set-Location "d:\practice\demoapp"
git add .
git commit -m "Sort tasks by dates ascending and highlight past dates"
git push -u origin blackboxai/sort-tasks
gh pr create --title "Sort tasks by dates ascending and highlight past dates" --body "This PR implements:\n1. Sort tasks by dates ascending\n2. Highlight past date tasks in red"

