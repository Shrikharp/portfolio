# Photo and Deployment Checklist

## Add Your Photo

1. Copy your photo into `public`.
2. Rename it to `profile-picture.jpeg`.
3. Refresh the site.

The portfolio reads the photo from:

```text
public/profile-picture.jpeg
```

If your file is PNG instead, rename it to `profile-photo.png` and update `photo` in `src/data/profile.js`.

## Add GitHub Project Links

Update each `github` field in:

```text
src/data/profile.js
```

Replace every `https://github.com/your-username/...` placeholder with the real project repository link.

## Set Your GitHub Pages URL

In `package.json`, replace:

This has already been set to:

```json
"homepage": "https://Shrikharp.github.io/portfolio"
```

## Push to GitHub

Run these commands from this folder:

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/Shrikharp/portfolio.git
git push -u origin main
```

## Deploy

Run:

```bash
npm run deploy
```

Then open the GitHub repository settings:

```text
Settings -> Pages -> Source: Deploy from a branch -> Branch: gh-pages
```

## Submit

Submit these two links:

```text
GitHub Repository Link: https://github.com/Shrikharp/portfolio
Live Website Link: https://Shrikharp.github.io/portfolio
```
