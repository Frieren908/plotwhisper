# PlotWhisper

PlotWhisper is a lightweight story website built with HTML, CSS, and JavaScript (jQuery).

## What this project includes

- Landing page with featured stories: `index.html`
- Individual story pages under `story/<slug>/index.html`
- Legal/info pages: `disclaimer.html`, `privacy.html`, `contact.html`
- Frontend assets: `css/`, `js/`, `img/`, `icons/`, `webfonts/`

## Local development

Use any static web server and point the document root to this folder.

Quick test with Python built-in server:

```bash
cd /var/www/html/plotwhisper
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deployment notes

- Ensure HTTPS is enabled for production.