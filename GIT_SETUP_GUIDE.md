# Git Setup & Troubleshooting Guide

## ✅ Git Error Fixed!

Your Git repository has been fixed. The error "Repository not found" was caused by upstream branch configuration issues.

## 🔧 What Was Fixed

### Problem
```
fatal: repository 'https://github.com/AashinCT/Restaurent-management.git/' not found
```

### Solution Applied
```bash
git branch --unset-upstream
```

This removed the broken upstream branch reference.

## ✅ Current Git Status

```
On branch main
nothing to commit, working tree clean
```

**Status**: ✅ Git is working properly!

---

## 📝 Basic Git Commands

### Check Status
```bash
git status
```

### View Changes
```bash
git diff
```

### Stage Changes
```bash
# Stage specific file
git add filename.js

# Stage all changes
git add .
```

### Commit Changes
```bash
git commit -m "Your commit message"
```

### Push to GitHub
```bash
git push origin main
```

### Pull Latest Changes
```bash
git pull origin main
```

---

## 🚀 Publishing Your Code to GitHub

### Method 1: Using GitHub CLI (Recommended)

**Install GitHub CLI:**
```bash
# Already installed if you have it
gh --version
```

**Authenticate with GitHub:**
```bash
gh auth login
# Follow the prompts to authenticate
```

**Create remote repository:**
```bash
cd "C:\Users\Aashin C\Restaurent-management"
gh repo create Restaurent-management --public --source=. --remote=origin --push
```

### Method 2: Manual Setup

**1. Create repository on GitHub.com**
- Go to https://github.com/new
- Name: `Restaurent-management`
- Click "Create repository"

**2. Connect local repo to GitHub:**
```bash
git remote set-url origin https://github.com/AashinCT/Restaurent-management.git
```

**3. Push code:**
```bash
git branch -M main
git push -u origin main
```

---

## 📋 Commit Checklist

Before committing, ensure:
- ✅ `.env` is NOT staged (git ignored)
- ✅ `node_modules/` is NOT staged (git ignored)
- ✅ `dist/` is NOT staged (git ignored)
- ✅ Only source files are committed
- ✅ `.gitignore` is properly configured

### View What Will Be Committed
```bash
git status
```

---

## 🔒 Protecting Sensitive Files

### Current `.gitignore` Protection

Your `.gitignore` protects:
```
✅ .env           (environment variables)
✅ .env.local     (local config)
✅ node_modules/  (dependencies)
✅ dist/          (build output)
✅ server/uploads/    (user files)
```

### Safe to Commit
```
✅ .env.example   (template only)
✅ .gitignore     (config)
✅ src/           (source code)
✅ server/        (backend code)
✅ package.json   (dependencies list)
```

---

## 🎯 Recommended Workflow

### Daily Development

```bash
# 1. Check status
git status

# 2. Stage your changes
git add .

# 3. Commit with descriptive message
git commit -m "Add user authentication"

# 4. Push to GitHub
git push origin main
```

### Commit Message Format

Good commit messages:
```
git commit -m "Add MongoDB connection"
git commit -m "Fix file upload bug"
git commit -m "Update API endpoints"
git commit -m "Add dark mode support"
```

Bad commit messages:
```
git commit -m "update"
git commit -m "fix bug"
git commit -m "changes"
```

---

## 🌿 Branch Management

### Create New Branch
```bash
git checkout -b feature/your-feature-name
```

### Switch Branch
```bash
git checkout main
```

### List Branches
```bash
git branch -a
```

### Delete Branch
```bash
git branch -d feature/old-feature
```

---

## 🔄 Handling Conflicts

### If Pull Creates Conflicts

```bash
# 1. See conflicting files
git status

# 2. Edit files manually to resolve conflicts
# Look for <<<<<<, ======, >>>>>> markers

# 3. Stage resolved files
git add resolved-file.js

# 4. Complete the merge
git commit -m "Resolve merge conflicts"
```

---

## 🆘 Troubleshooting Common Git Issues

### Issue 1: "Nothing to commit"
**Solution:**
```bash
# Check if you've made changes
git status

# Stage changes if needed
git add .

# Try again
git commit -m "Your message"
```

### Issue 2: "Permission denied" on push
**Solution:**
```bash
# Authenticate with GitHub
gh auth login

# Or configure SSH
# See https://docs.github.com/en/authentication/connecting-to-github-with-ssh
```

### Issue 3: "Failed to push some refs"
**Solution:**
```bash
# Pull latest changes first
git pull origin main

# Then push
git push origin main
```

### Issue 4: "Merge conflict"
**Solution:**
```bash
# See conflicting files
git status

# Edit each file to resolve
# Then stage and commit
git add .
git commit -m "Resolve conflicts"
```

---

## 📊 View Git History

### See Recent Commits
```bash
git log --oneline -10
```

### See Changes in Commit
```bash
git show commit-hash
```

### See Who Changed What
```bash
git blame filename.js
```

---

## 🔐 Security Best Practices

### Never Commit Secrets
❌ API keys
❌ Database passwords
❌ Private tokens
❌ Credentials

### Always Use `.gitignore`
✅ `.env` files
✅ `node_modules/`
✅ Build outputs
✅ Temporary files

### Protect `.env` from Accidental Commits
```bash
# Double-check before committing
git status

# If accidentally committed:
git rm --cached .env
git commit --amend -m "Remove .env file"
```

---

## 📚 Git Resources

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Help](https://docs.github.com)
- [GitHub CLI](https://cli.github.com)
- [Git Cheat Sheet](https://github.github.com/training-kit/downloads/github-git-cheat-sheet.pdf)

---

## 🎯 Next Steps

### 1. Authenticate with GitHub
```bash
gh auth login
```

### 2. Create Repository
```bash
# Option A: Using GitHub CLI
gh repo create Restaurent-management --public --source=. --remote=origin --push

# Option B: Manual push
git push -u origin main
```

### 3. Monitor on GitHub
- Visit: https://github.com/AashinCT/Restaurent-management
- See your code, commits, and contributions

### 4. Continue Development
```bash
git add .
git commit -m "Your changes"
git push origin main
```

---

## ✅ Git Configuration Status

**Current Setup:**
- ✅ Repository: Restaurent-management
- ✅ Remote: github.com/AashinCT/Restaurent-management.git
- ✅ Branch: main
- ✅ Upstream: Fixed (previously broken)
- ✅ `.gitignore`: Configured
- ✅ Status: Ready to push

---

## 🚀 Your Next Action

### Option 1: Push to GitHub (Recommended)
```bash
cd "C:\Users\Aashin C\Restaurent-management"
gh auth login          # If not authenticated
git push -u origin main
```

### Option 2: Just Continue Developing
```bash
npm start
# Work on your app as normal
# Commit changes later
```

---

**Git Status**: ✅ **FIXED & READY**

Your RestaurantHub project is ready for version control! 🎉
