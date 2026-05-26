# Funchin

Personal media creator portfolio for Nguyễn Hoàng Phương Trinh, built with Next.js App Router, Tailwind CSS, and Framer Motion.

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Checks

```bash
npm run lint
npm run build:pages
```

`build:pages` creates a static export in `out/`, which is what GitHub Pages deploys.

## GitHub Pages Deployment

This repo deploys through GitHub Actions using `.github/workflows/deploy-pages.yml`.

On GitHub, set:

- `Settings` -> `Pages`
- `Build and deployment` -> `Source: GitHub Actions`

Then push to `main`:

```bash
git push origin main
```

The site URL will be:

```text
https://haihttt974.github.io/funchin/
```
