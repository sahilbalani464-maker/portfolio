# Engineering Skill Graph

A GitHub Pages-ready, responsive portfolio skill graph built with HTML, CSS, JavaScript, and D3.js.

## Run locally
Open `index.html` in a browser. An internet connection is needed to load D3.js and the Google Fonts CDN.

## Publish with GitHub Pages
1. Create a new GitHub repository (or open your existing portfolio repository).
2. Upload `index.html`, `styles.css`, `skills.js`, and `skills-data.js` to the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site.

## Customize the graph
Edit `skills-data.js`:
- Add or remove entries in `skills`.
- Set `discipline` to one of the IDs in `disciplines`.
- Set `level` from 1 to 5.
- Add IDs to `related` to create graph connections.
- Keep descriptions and levels accurate to your actual experience.

This is a custom, GitHub-ready recreation inspired by the visible structure of the reference portfolio, not the original site's source code or a pixel-perfect copy. Replace the sample skill list with your confirmed skills and projects before publishing.
