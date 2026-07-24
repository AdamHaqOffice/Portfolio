# Mohammed Adam Haq Developer Portfolio

A responsive, ready for Netlify portfolio website built with semantic HTML, CSS, TypeScript, and a working browser telemetry demo.

## Included

- Responsive dark and light portfolio
- Project filtering and detail dialogs
- Screenshot galleries
- MonSuite, Abatement Link, AGIM1, AGIM2, and RPM/PPM4 project project notes
- A real TypeScript project: **Telemetry Lab**
- Printable web resume with the street address intentionally removed
- Netlify contact form configuration
- Optimized WebP project images

## Run locally

Open `index.html` directly, or serve the folder for the best experience:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deploy to Netlify

Drag this entire folder into Netlify Drop, or connect it to a Git repository. There is no build command; the publish directory is the project root.

## TypeScript source

The browser version JavaScript is already compiled. To rebuild after editing:

```bash
tsc src/script.ts --target ES2020 --lib ES2020,DOM,DOM.Iterable --strict --outFile script.js
tsc src/telemetry-lab.ts --target ES2022 --lib ES2022,DOM,DOM.Iterable --strict --outFile telemetry-lab.js
```

## Before publishing

1. Confirm every technology and skill rating is accurate.
2. Confirm that the work screenshots are approved for public use.
3. Keep private source code and NDA details out of the repository.
4. Add a LinkedIn URL when available.
5. Replace or add a professional headshot only if desired.

The site avoids claiming that Mohammed wrote the primary RPM/PPM4 firmware; that project is described as project management and integration work.
