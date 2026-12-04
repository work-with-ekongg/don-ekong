# Don Ekong — personal website

A lightweight, responsive personal website built with plain HTML, CSS, and JavaScript. It has no build step or runtime dependencies and is designed to deploy as a static GitHub Pages site.

## Preview locally

Open `index.html` in a browser. For a local web server, run `python -m http.server 8000` from this folder, then visit `http://localhost:8000`.

## Update the content

- **Current interests and timeline:** edit the `now` and `journey` collections in `content.js`. Update the `now.updated` value whenever you refresh the snapshot.
- **Writing:** add an item to the `writing` array in `content.js` with `date`, `title`, and `description`. Add `url` when a published article is available. Text is escaped before it is rendered.
- **Projects and personal introduction:** edit the relevant sections in `index.html`. The Tech Convergence website screenshot is stored at `assets/tech-convergence-2027.png` and can be replaced with a newer capture.
- **Personal and OFFSCRIPT images:** replace `assets/don-ekong.jpg` or `assets/offscript-identity.jpg` to update the portrait or brand identity board.
- **Social profiles:** update the profile links in the contact section of `index.html`. Add email, GitHub, or LinkedIn only when you have the correct addresses.
- **Site identity and SEO:** update the title and description metadata in the `<head>` of `index.html`; replace the SVG in `favicon.svg` if you want a different identity.

The contact email is `officially.ekongg@gmail.com`. The supplied portrait and OFFSCRIPT identity board, along with a Tech Convergence 2027 website screenshot, are included in `assets/`. No GitHub or LinkedIn profile was supplied, so neither has been invented. The conference date and involvement shown are based on the provided brief.

## Deploy to GitHub Pages

1. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. (This repository is already configured.)
2. Push changes to `main`, or run **Actions → Deploy to GitHub Pages → Run workflow** to publish the static files.
3. Check the workflow run for deployment status and the deployed address; it also appears in **Settings → Pages**. No temporary project URL is hardcoded in the site.

The site uses relative asset paths and in-page navigation, so it works both at a project-site base path and at a custom domain.

## Connect a custom domain later

1. Add the purchased hostname in **Settings → Pages → Custom domain**. GitHub Pages will create a `CNAME` file in the publishing source; keep that file when making future changes.
2. At the domain provider, configure DNS using the current GitHub Pages instructions for the chosen hostname (A/AAAA records for an apex domain, or a CNAME for a subdomain). DNS targets can change, so use GitHub's official documentation rather than copying stale IP addresses.
3. Wait for DNS verification in the Pages settings, then enable **Enforce HTTPS** when it becomes available.
4. Check the custom-domain site and the Actions deployment after DNS has propagated.

For authoritative DNS details, see [GitHub's custom-domain documentation](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site).
