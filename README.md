# Dhruv Gupta — portfolio

A single-page portfolio: about, experience, selected work, stack, merged pull requests, a GitHub heat map that turns into a 3D skyline, and contact. The layout and motion are modelled on [anshx.tech](https://www.anshx.tech/); the code is written from scratch.

- Static site with no build step. Deploys as-is on Vercel (`vercel.json`).
- Edit `assets/data.js` to change the text, links, projects, tools and pull requests. The hero, about and contact text is in `index.html`.
- `assets/main.js` runs the page and `assets/activity.js` draws the heat map and skyline.
- Commit, LeetCode and pull request figures are a snapshot from December 2026.
- Bundled third-party files: Geist fonts (OFL), Lenis (MIT), logos from Devicon (MIT) and Simple Icons (CC0).

The previous Next.js "Gupta Gazette" version lives on the `gazette-archive` branch.
