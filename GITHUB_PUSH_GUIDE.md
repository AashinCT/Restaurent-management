# GitHub Push Guide - RestaurantHub

## Issue: Authentication Failed

**Error Message:**
```
remote: Invalid username or token. Password authentication is not supported for Git operations.
fatal: Authentication failed for 'https://github.com/AashinCT/Restaurent-management.git/'
```

**Cause:** GitHub no longer allows password authentication. You must use a **Personal Access Token (PAT)**.

---

## ✅ Solution: Use Personal Access Token (PAT)

### Step 1: Create Personal Access Token on GitHub

1. **Go to:** https://github.com/settings/tokens
2. **Click:** "Generate new token" → "Generate new token (classic)"
3. **Fill in the form:**
   - **Note:** `RestaurantHub-Dev`
   - **Expiration:** 90 days
   - **Scopes:** Select these checkboxes:
     - ✅ `repo` (Full control of private repositories)
     - ✅ `workflow` (Update GitHub workflows)
     - ✅ `read:user` (Read user profile data)

4. **Click:** "Generate token"
5. **⚠️ COPY THE TOKEN** (You won't see it again!)

Example token format: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxx`

---

### Step 2: Update Git Remote URL with Token

**Open PowerShell and run:**

```powershell
git remote set-url origin https://YOUR_USERNAME:YOUR_TOKEN@github.com/AashinCT/Restaurent-management.git
```

**Replace:**
- `YOUR_USERNAME` = Your GitHub username (e.g., `AashinCT`)
- `YOUR_TOKEN` = The token you just copied (e.g., `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxx`)

**Full Example:**
```powershell
git remote set-url origin https://AashinCT:ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxx@github.com/AashinCT/Restaurent-management.git
```

---

### Step 3: Verify Remote URL

```powershell
git remote -v
```

**You should see:**
```
origin  https://AashinCT:ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxx@github.com/AashinCT/Restaurent-management.git (fetch)
origin  https://AashinCT:ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxx@github.com/AashinCT/Restaurent-management.git (push)
```

---

### Step 4: Push Your Code

```powershell
git push -u origin main
```

---

## Alternative: Use SSH (More Secure)

If you prefer SSH (recommended for long-term):

### Step 1: Generate SSH Key

```powershell
ssh-keygen -t ed25519 -C "your_email@example.com"
```

Press Enter for all prompts to use defaults.

### Step 2: Add SSH Key to GitHub

1. **Copy your public key:**
```powershell
Get-Content $env:USERPROFILE\.ssh\id_ed25519.pub | Set-Clipboard
```

2. **Go to:** https://github.com/settings/ssh/new
3. **Paste the key** and click "Add SSH key"

### Step 3: Update Git Remote URL

```powershell
git remote set-url origin git@github.com:AashinCT/Restaurent-management.git
```

### Step 4: Push

```powershell
git push -u origin main
```

---

## Troubleshooting

### If Still Getting Auth Error:

**Clear Windows Credential Manager:**
1. Open Windows Credential Manager
2. Go to "Credentials" tab
3. Find `git:https://github.com` entries
4. Delete them
5. Try pushing again (it will prompt for new credentials)

Or via PowerShell:
```powershell
cmdkey /delete:git:https://github.com
git push -u origin main
```

### If Token Expires:

1. Generate a new token (https://github.com/settings/tokens)
2. Update the remote URL again with the new token
3. Push

---

## ✅ Quick Summary

**To fix the error and push:**

1. Create PAT: https://github.com/settings/tokens (copy it)
2. Update remote:
   ```powershell
   git remote set-url origin https://AashinCT:YOUR_TOKEN@github.com/AashinCT/Restaurent-management.git
   ```
3. Push:
   ```powershell
   git push -u origin main
   ```

---

## Current Status

✅ Dependencies installed (react-hot-toast)
✅ Build successful
✅ Changes committed
⏳ Ready to push (needs authentication setup)

---

**Next:** Follow the steps above to set up authentication and push your code! 🚀
