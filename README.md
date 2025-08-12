# Student Registration System (Assignment)

This project is a small student registration system using HTML/CSS/JS with localStorage persistence.

## Features
- Add / Edit / Delete student records
- Validation: name (letters), studentId (numbers), email (valid), contact (10+ digits)
- Data persists after refresh using localStorage
- Responsive layout for mobile (<=640px), tablet (641-1024px), desktop (>=1025px)
- Dynamic vertical scrollbar: enabled by JS when content overflows
- Files: index.html, style.css, script.js, README.md

## Git — Submission checklist (required by assignment)
Make sure to commit each file separately as the assignment requires separate commits for HTML, CSS, JS, README.

Example commands (run inside project folder):

```bash
git init
git remote add origin https://github.com/YourUsername/YourRepoName.git

# Commit HTML
git add index.html
git commit -m "Add index.html - basic structure and markup"

# Commit CSS
git add style.css
git commit -m "Add style.css - responsive styling"

# Commit JS
git add script.js
git commit -m "Add script.js - validation and localStorage CRUD"

# Commit README
git add README.md
git commit -m "Add README.md - project and submission instructions"

# Push (set main branch)
git branch -M main
git push -u origin main
```

If using Tailwind or node_modules, remove `node_modules` before zipping/submitting.

---
Good luck! — Use this folder to zip and upload.