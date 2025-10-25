# The Grand Luxe Hotel — Static Site

This is a responsive, elegant 5-star hotel landing site built with HTML, CSS and vanilla JavaScript. It is designed to be hosted on GitHub Pages (no backend required).

## Features

- Modern, minimal luxe design using gold / black / white color theme
- Responsive layout for mobile and desktop
- Hero banner, About, Rooms, Amenities, Gallery, Contact sections
- Image carousel, gallery lightbox, floating "Book Now" button
- Client-side booking form validation (no backend)
- Local assets only (images in `images/`)

## Files

- `index.html` — single-page site
- `css/styles.css` — styles and responsive rules
- `js/scripts.js` — interactions, carousel, lightbox, validation
- `images/` — local images used by the site

## Deploy to GitHub Pages

1. Create a new GitHub repository (or use an existing one).
2. Commit and push all files to the repository's `main` (or `master`) branch.
3. In the repository settings > Pages, set the source to `gh-pages` branch or `main` branch (root) depending on your choice.
   - If you pick `main` branch, select `/ (root)` as the folder.
4. Save and wait a minute — your site will be available at `https://<your-username>.github.io/<repo-name>/`.

Tip: To preview locally, open `index.html` in a browser. For more accurate testing (some map embeds require a server), you can run a simple local server, for example in PowerShell:

```powershell
# Using Python (if installed)
python -m http.server 8000
# Then visit http://localhost:8000
```

## Notes & Next steps

- Fonts use system fallbacks (serif for headings, sans-serif for body) to avoid external dependencies.
- You can replace the images in `images/` with optimized photos for faster load times.
- If you want custom webfonts, add them locally (self-hosted) or use a font provider and update the CSS.

Enjoy — if you'd like I can add a small GitHub Actions workflow to build and auto-deploy to GitHub Pages.
