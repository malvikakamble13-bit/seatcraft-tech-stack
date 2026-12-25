# SeatCraft – Interactive Tech Stack Documentation

A dark, animated, responsive documentation website describing the technology stack and client-side architecture of **SeatCraft – Exam Seating Optimizer**.

## Features

- Animated dark visual theme with floating elements and gradient accents
- Responsive layout for desktop, tablet and mobile
- Technology cards with category filters
- Click-to-open technology details
- Interactive architecture stages
- Local-first data and security explanations
- No backend server or server-side database required for this documentation website

## Files

```text
seatcraft-tech-stack/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Run locally

1. Download or clone this repository.
2. Open the folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.

The page uses Google Fonts from the web. If fonts are unavailable, it falls back to system sans-serif fonts.

## Deploy with GitHub Pages

1. Create a GitHub repository, for example `seatcraft-tech-stack`.
2. Upload `index.html`, `styles.css`, `script.js` and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish the website. The URL will look like:
   `https://YOUR-USERNAME.github.io/seatcraft-tech-stack/`

## Project architecture note

SeatCraft is planned as a client-side browser application. GitHub Pages serves the static website; it is not an application backend. IndexedDB is browser-local storage, not a server-side database. Browser data may be cleared or lost, so important data should have export and restore options.

HTTPS protects information in transit. It does not automatically encrypt data stored in IndexedDB. Do not commit real student records or private backup files to a public repository.

## Customization

- Edit content and page structure in `index.html`.
- Change colours, spacing and animations in `styles.css`.
- Change filters, modal details and architecture interactions in `script.js`.

---
**SeatCraft | Stage 01 – Technology Stack**
