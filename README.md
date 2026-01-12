# OpenFIT.care Website

A static website for OpenFIT - Patient Outcomes and Engagement Data Platform.

## Tech Stack

- Static HTML
- Tailwind CSS v3
- No framework dependencies

## Development

Install dependencies:
```bash
npm install
```

Build CSS and watch for changes:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Serve locally:
```bash
npm run serve
```

## Project Structure

```
openfitdotcare/
├── index.html          # Main HTML file
├── output.css          # Generated Tailwind CSS (auto-generated)
├── src/
│   └── index.css       # Tailwind source file
├── package.json
└── tailwind.config.js
```

## Deployment

Run `npm run build` to generate the production CSS, then upload these files to any static hosting service:
- `index.html`
- `output.css`

Hosting options:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any web server

## Contact

- General: info@openfit.care
- Sales: sales@openfit.care
- Website: www.openfit.care
