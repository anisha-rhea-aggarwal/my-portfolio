# Anisha Rhea Aggarwal - Portfolio Website

A bold, editorial-style single-page portfolio for Anisha Rhea Aggarwal, a final-year Computer Science student at Universiti Sains Malaysia and aspiring Junior AI Engineer.

## Live Sections

- Hero with animated typewriter roles
- About
- Skills
- Projects and Leadership
- Experience timeline
- Contact with social and email links

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript

## Project Structure

```text
.
|- index.html
|- style.css
|- script.js
|- resume.pdf
|- README.md
```

## Features

- Creative dark editorial design using a custom palette
- Serif + monospace typography pairing
- Sticky blurred navigation on scroll
- Smooth scroll behavior
- Scroll-triggered reveal animations with Intersection Observer
- Typewriter subtitle animation
- Intro preloader animation
- Mobile responsive layout
- Downloadable resume button

## Color Palette

Defined as CSS variables in `style.css`:

- `--color-darkest: #01161E`
- `--color-dark: #124559`
- `--color-mid: #598392`
- `--color-light: #AEC3B0`
- `--color-lightest: #EFF6E0`

## Personalization

Update the following values in `index.html`:

- GitHub profile link:
  - `https://github.com/your-username`
- LinkedIn profile link:
  - `https://linkedin.com/in/your-linkedin-handle`

If needed, replace the resume file:

- Keep the filename as `resume.pdf` in the root folder, or update the hero resume button path.

## Run Locally

Since this is a static website, you can open `index.html` directly in your browser.

For a local server experience:

```bash
python3 -m http.server 8000
```

Then open:

- `http://localhost:8000`

## Deploy on GitHub Pages

1. Push this repository to GitHub.
2. Go to repository **Settings** -> **Pages**.
3. Under **Build and deployment**:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/ (root)`
4. Save.

GitHub will publish your site at:

- `https://<your-username>.github.io/<repo-name>/`

## Contact

- Email: `anisha240230@gmail.com`
- Location: `Penang, Malaysia`

