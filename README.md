# Saynam Sharma, Data Engineer

My portfolio, drawn as a metro map: each data pipeline I built is a line, and each system it runs through is a station.

**Live site:** [saynam-portfolio-19qy.vercel.app](https://saynam-portfolio-19qy.vercel.app/)

- **The map** covers three pipelines (Oracle Fusion to Snowflake, a Databricks lakehouse, and an SSIS migration), my career, and my side project. Pick a station to read what I built there.
- **The departure board** shows results from each line. Press Rerun to replay a load and watch it land with no duplicates.
- **DexFlow**, my SQL lineage tool, has [its own repository](https://github.com/Saynam221b/dex-floww).

## Built with

React 18, Vite and plain CSS. There is no backend, and no animation or chart library. The page is rendered to HTML at build time, then React takes over in the browser.

## Run it locally

```sh
npm install
npm run dev
```

`npm run build` writes the finished site to `dist`, and `npm run preview` serves it.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/data/profile.js` | Every word and number on the site |
| `src/components/` | The map, the departure board and their animation |
| `public/resume.pdf` | The resume that the site links to |
| `scripts/prerender.js` | The build step that renders the page to HTML |
| `DESIGN.md` | The design system: colours, type and map rules |
