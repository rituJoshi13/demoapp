@echo off
set PATH=%PATH%;C:\Program Files\GitHub CLI;C:\Program Files\Git\bin
git add .
git commit -m "Initial commit"
gh repo create demoapp --public --source=. --push

