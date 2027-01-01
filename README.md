# Rishi YK portfolio

Use Node.js 22 and run `npm ci`, then `npm run dev` for local development.
Edit the project cards in `app/projects.json`. Referenced media lives in `public/`.

`npm run build` generates a static site in `out/`. The default production
URL is https://rishiyk.github.io/my-portfolio-ryk/. To host elsewhere,
set SITE_URL to the full public URL before building.

For GitHub Pages, select GitHub Actions in Settings > Pages before pushing to main.
For a custom domain, also set the SITE_URL repository variable.
On a project subpath, submit sitemap.xml directly in Search Console because
crawlers look for robots.txt at the domain root.
