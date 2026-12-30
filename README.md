# MNAAR – AI/ML Developer Portfolio

React, Vite, Tailwind CSS, Framer Motion and Lucide icons. Deploys to GitHub Pages with GitHub Actions.

## Run locally
Needs Node.js 20.19 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # output in dist/
npm run preview
```

## Deploy to GitHub Pages
1. Create a repository, for example `portfolio`, under `mnaar454-source`.
2. Upload the project so that `package.json` is at the repository root. Keep the `.github` folder.
   ```bash
   git init -b main
   git add .
   git commit -m "Add portfolio"
   git remote add origin https://github.com/mnaar454-source/portfolio.git
   git push -u origin main
   ```
3. In the repository: **Settings → Pages → Source → GitHub Actions**.
4. Open the **Actions** tab and wait for the run to finish (re-run it if it failed before step 3).
5. Site address: `https://mnaar454-source.github.io/portfolio/`

To use `https://mnaar454-source.github.io/` instead, name the repository `mnaar454-source.github.io`. No config change is needed.

## Edit content
| What | File |
|---|---|
| Email, LinkedIn, socials, form endpoint | `src/data/profile.js` |
| Projects and data-study links | `src/data/projects.js` |
| Skills, education, certificates | `src/data/content.js` |
| Screenshots | `public/images/` |

The contact form sends to `formEndpoint` if set, otherwise opens the visitor's email app if `email` is set, otherwise copies the message.

The repository list uses the public GitHub API (limited requests per visitor per hour) and falls back to a saved list.
