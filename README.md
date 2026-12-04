# christneranesthesia.com

Marketing website for **Christner Anesthesia**: Maria Christner, MSN, CRNA, an independent nurse anesthetist providing 1099, per diem and locum anesthesia coverage to surgery centers, plastic surgery practices, dental and oral surgery offices, pain clinics and other facilities in Northern California.

Live site: https://christneranesthesia.com

## Structure

```
index.html        Page markup
styles.css        Styles, including light and dark themes
script.js         Theme toggle, scroll effects, footer year
assets/           Portrait images and favicon
CNAME             Custom domain for GitHub Pages
.nojekyll         Serve files as-is (skip Jekyll processing)
```

It is a static site with no build step and no dependencies. Fonts (Cormorant Garamond and Manrope) load from Google Fonts.

## Local preview

```bash
python3 -m http.server 8080
```

Then open http://127.0.0.1:8080.

## Deployment

GitHub Pages serves the site from the root of the `main` branch. Every push to `main` goes live automatically.

- **Settings > Pages > Source:** Deploy from a branch, `main`, `/ (root)`
- **Custom domain:** `christneranesthesia.com` (from the `CNAME` file)
- **DNS:** apex `A` records pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, plus a `www` `CNAME` record pointing to `jchristn.github.io`
- Enable **Enforce HTTPS** once the certificate has been issued.

## Editing content

All copy is in `index.html`. The contact email appears in the `mailto:` links. Search for `mchristner.crna@gmail.com` to update every occurrence.

## Privacy

This repository is public. Do not commit credentialing documents, license or NPI numbers, home addresses, phone numbers, or any patient information. `.gitignore` blocks common document formats as a safeguard.

## License

Source code is MIT licensed (see [LICENSE.md](LICENSE.md)). Photographs and biographical content are not licensed for reuse.
