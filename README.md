# werewolf-65.github.io

Personal site on a single page: work, photographs, travel stories, poems, a journal note for the day with a Song of the Day, and what I'm reading and watching.
Built with [Astro](https://astro.build), deployed to GitHub Pages by `.github/workflows/deploy.yml`.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run check    # type-check content + pages
```

Needs Node 22.23+ (`.nvmrc` pins 24). On this Mac, Homebrew's `node@24` is keg-only — add it to your PATH:
`echo 'export PATH="/opt/homebrew/opt/node@24/bin:$PATH"' >> ~/.zshrc`

## Adding content

Everything lives in `src/content/`; the schemas in `src/content.config.ts` will tell you (at build time) if a field is missing.

| Section | Add… | Photos go in |
|---|---|---|
| Journal entry | a file in `journal/` named by date, e.g. `2026-12-12.md` (`date`, then the note). Only the latest is shown, in a card near the top. | — |
| Song of the Day | an entry in `sotd/songs.json` (id = date). Future dates queue up; the daily build rolls them over. | — |
| Poems | `poems/<slug>.md`. Stanzas = paragraphs; line breaks are kept. Newest opens by default. | — |
| Travel | `travel/<slug>.md`. Shown as a card; the full story opens in place. `> **Field note**` makes an aside. | `src/assets/travel/<slug>/` |
| Photography | `photography/<album>.yaml` with a `photos:` list (EXIF typed by hand). | `src/assets/photos/<album>/` |
| Reading & watching | an item in `media/shelf.yaml`: `title`, `kind` (book / film / series), optional `by` and `note` | — |
| Work | `work/experience.yaml`, `projects/<slug>.md`, skills in `src/data/site.ts` | `src/assets/projects/` |
| Résumé PDF | drop it at `public/resume.pdf` — the download button appears automatically | — |

Name, role, links and the homepage sentence are in `src/data/site.ts`. Colours and fonts are the `:root` block at the top of `src/styles/global.css`.

Blog previews are pulled from the Medium RSS feed at build time; if Medium can't be reached the cards are hidden and the build still succeeds.

## Deploying

Push to `main`. One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
The workflow also runs daily at 05:00 UTC (for Song of the Day) and can be triggered by hand from the Actions tab.

## Layout

Everything is on `src/pages/index.astro`, which stacks the sections in `src/components/sections/`.
Reorder or remove a section there; menu links live in `nav` in `src/data/site.ts`.
