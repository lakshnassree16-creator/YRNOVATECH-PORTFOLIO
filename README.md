# Lakshna Sree — Developer Portfolio

A responsive, single-page portfolio built with semantic HTML, custom CSS and vanilla JavaScript. The visual direction uses a deep midnight canvas with mint, lavender and warm coral accents, editorial typography, subtle grain, abstract CSS illustrations and motion that stays lightweight.

## Sections and requirements

- Responsive navigation with a mobile menu
- Hero section with introduction and calls to action
- About section with background and approach
- Skills grouped by area
- Projects gallery with technology tags and project links
- Contact form with required-field, length and email validation
- Scroll-reveal transitions using `IntersectionObserver`
- Keyboard-friendly labels, focus states and reduced-motion support

## Tech stack

- HTML5 for semantic structure
- CSS3 for layout, responsive breakpoints, gradients, transitions and animations
- Vanilla JavaScript for navigation, reveal effects and form validation

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a browser, or use the VS Code **Live Server** extension.
3. Edit the content and links in `index.html`; adjust colors in the `:root` variables in `style.css`.

No build step or package installation is required.

## Contact form note

The form validates all fields in the browser and then opens the visitor's default email application using a `mailto:` link. It does **not** store or send submissions to a server. For production, connect it to a backend or a form provider such as Formspree, Netlify Forms or your own API.

## Personalise before publishing

- Confirm the display name, replace `your.email@example.com` in `index.html` and `script.js`, and update your social profile URLs.
- Replace any project links that are placeholders or point to a different repository.
- Add project screenshots or a resume link if you want them displayed.
- Keep project descriptions accurate to your contribution, especially for team projects.

## Deploy

### GitHub Pages
1. Create a public repository on GitHub, for example `lakshna-portfolio`.
2. Upload `index.html`, `style.css`, `script.js` and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. Wait for GitHub Pages to publish. Your URL will appear in the Pages section.

### Vercel
1. Push the project to GitHub.
2. Sign in to Vercel and import the repository.
3. Choose **Other** as the framework preset if prompted.
4. Leave the build command and output directory empty; deploy the static project.
5. Copy the generated deployment URL.

## Suggested repository description

`Responsive developer portfolio built with HTML, CSS and JavaScript. Features animated sections, project gallery, skills and validated contact form.`
