# e-plantShopping

A React + Redux Toolkit **plant shopping/cart frontend** built with Vite. The app demonstrates browsing plants and managing a shopping cart as a static portfolio exercise.

## Tech stack

- React 18 and React DOM
- Redux Toolkit and React Redux
- Vite 5 and the React plugin
- Plain CSS

## Run locally

Requires Node.js and npm. From the repository root:

```bash
npm ci
npm run dev
```

Open the local URL shown by Vite (usually `http://localhost:5173`). The app is a frontend demo and does not require a shopping/payment backend.

## Production build

```bash
npm run build
npm run preview
```

Vite writes the site to **`dist/`**. The configured `base` is `/e-plantShopping/` so built assets resolve correctly from the repository's GitHub Pages subpath. The local Vite dev server still serves the application normally.

## Publish to GitHub Pages

Target URL: **https://rawah-tech.github.io/e-plantShopping/**

1. Confirm you have permission to push to `rawah-tech/e-plantShopping`.
2. Install dependencies with `npm ci`.
3. Run `npm run deploy`. The `predeploy` script builds `dist/`, then `gh-pages -d dist` publishes that directory to the `gh-pages` branch.
4. In **GitHub → Repository Settings → Pages**, set **Build and deployment → Deploy from a branch**, choose **`gh-pages`** and **`/(root)`**, then save.
5. Visit the URL above once GitHub reports that publishing has completed.

The GitHub Actions CI workflow checks that `npm ci` and `npm run build` succeed and that generated script/CSS URLs use the required Pages prefix. It does **not** publish from pull requests, and it does not modify Pages repository settings. You must run `npm run deploy` to publish a new build.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite development server |
| `npm run build` | Production bundle in `dist/` |
| `npm run preview` | Preview the existing production build |
| `npm run lint` | Lint JS and JSX |
| `npm run deploy` | Build and publish `dist/` through `gh-pages` |

## Notes

- No server-side orders, payment processing or user accounts are included.
- When changing the repository name or owner, update **all three**: `package.json` homepage, `vite.config.js` base, and the GitHub Pages setting.
