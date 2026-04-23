# Developer Portfolio - Jorepally Pradham Reddy

This is a React portfolio website built with React Router, GitHub Pages support, Framer Motion animations, and a dynamic pinned-projects section.

## Run locally

```bash
npm install
npm start
```

## Deploy to GitHub Pages

```bash
git init
git add .
git commit -m "portfolio"
git branch -M main
git remote add origin https://github.com/PradhamReddy/portfolio.git
git push -u origin main
npm run deploy
```

Then go to **GitHub → Settings → Pages** and select the `gh-pages` branch.

## How to edit the portfolio

### Change personal details
Edit:
- `src/pages/Home.js`

### Change pinned repositories shown on the Projects page
Edit the array inside:
- `src/pages/Projects.js`

```js
const pinnedRepoNames = [
  'Green-commute-planner',
  'job-profile-matcher-kaggle',
  'SMART-RESUME-BUILDER',
  'Task-Manager'
];
```

### Change colors, cards, spacing, fonts, and overall look
Edit:
- `src/index.css`

### Replace the avatar image
Replace:
- `public/profile-avatar.svg`

You can also use your own image file and update the `src` in `src/pages/Home.js`.

### Replace the resume file
Replace:
- `public/Jorepally_Pradham_Reddy_Resume.pdf`

Keep the same filename, or change the button link in `src/pages/Home.js`.

## Notes
- The Projects page loads pinned repository details using GitHub's API.
- GitHub does not provide pinned repos directly in the public REST API, so the pinned repo names are configured manually based on your current GitHub profile.

## Theme update
This ZIP uses a black theme with red accents.

## Avatar note
The avatar file is `public/profile-avatar.svg`. Replace it with your own image later if needed, or update the `src` in `src/pages/Home.js`.
