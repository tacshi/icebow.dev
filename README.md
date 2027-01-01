# icebow.dev

The website of [Icebow](https://github.com/tacshi/Icebow): an [Astro](https://astro.build) site of plain pages, served by Cloudflare Workers.

```sh
npm install
npm run dev       # work on the pages
npm run preview   # build, and serve them as Cloudflare does, with the download links
npm run check     # types
npm run deploy    # check, build and put it on icebow.dev
```

- **What's new** and **Privacy** come from `CHANGELOG.md` and `PRIVACY.md` in the app's repository. After either changes, run `npm run sync -- <path to a checkout>` and deploy.
- **Download links** (`/get/mac`, `/get/windows`, `/get/android`) go to the files of the latest release on GitHub, so a new release needs nothing here. See `worker/index.ts`.
- **The phone betas** are switched on in `src/lib/site.ts`: the TestFlight link, and the Android APK.
- **The share picture**, `public/og.png`, is 1200 × 630 and can be regenerated with `node scripts/og.mjs`.
