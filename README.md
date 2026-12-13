# Czarina's Birthday Scrapbook

A single-page birthday gift with a postcard cover, a collection of tour tickets and a sealed song reveal. Each memory has a shareable address such as `/#/memory/first-date`.

## Run locally

Use Node.js 22 and npm. Open a terminal in the directory containing this README.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Select **Open scrapbook**, then select a photograph. Use the arrows or swipe horizontally to turn tickets. Escape, Close, the backdrop, or the browser Back button returns to the spread when you entered from the album.

## Personalize

1. Place your photos in `public/photos/`. Use a browser-supported format such as JPEG, PNG, AVIF, or WebP. Filenames are case-sensitive on deployment.
2. Open `src/content/content.ts`. Replace the bracketed names and messages. Use `\n\n` for paragraph breaks. The headline follows `herName`, and `coverLabel` sets the cover dedication.
3. Edit the `memories` array. Keep each `id` unique and URL-friendly. Set `photo` to the filename alone, `caption` to descriptive image text, and `message` to the story. Optional `date`, `place`, and `ticketLabel` appear on the tour ticket. Removing or adding an entry updates the album automatically. A missing image shows a heart print.
4. Set `theme` to `ocean`, `blush`, `sage`, or `autumn`. All four use the ocean collage artwork. Edit `sectionTitle` and `musicCardTitle` to personalize the album heading and souvenir music card.
5. Set `finaleVideoUrl` to the YouTube link for the **Our song** envelope, or omit it to hide the envelope. To enable optional audio, place a file in `public/audio/` and set `music` to its filename. The Play music button appears after opening. Set `unlockDate` to an ISO timestamp with a timezone, such as `2027-03-14T00:00:00+08:00`, to show a countdown. The countdown and noindex tag are presentation features. Anyone with the deployed assets can access the content.

Clear either `masthead` or `edition` to hide that label. Set the page title, description, and sharing image in `meta`.

## Adjust placements

The default layout reserves a region for the message. Frames share staggered rows with bounded overlap and repeatable tilt. In development, visit `/#/?edit=1`, drag the prints, pick a memory and adjust its rotation. Select **Copy positions** at the bottom. Paste the matching object into that memory’s `position` field. The x/y percentages are relative to the frame’s cell placement, with 50 centered. The editor bounds adjustments to preserve readable captions on phones. The editor is excluded from the production bundle.

## Optimize and preview

Keep originals separately. The optimizer processes local raster photos in place, applies camera orientation, limits the long edge to 1600 pixels, and keeps filenames and formats. JPEG and WebP are good choices for mobile. SVG illustrations and animated files retain their originals.

```sh
npm run photos
npm run build
npm run preview
```

The build runs ESLint, strict TypeScript checks, and Vite. Vite writes the site to `dist/`. Open the preview URL and check the cover, tickets, and song reveal with your final photos.

## Deploy with Vercel CLI

Run these from the project directory. Sign in and follow the first deployment’s linking prompts.

```sh
npx vercel
npx vercel --prod
```

With the Vercel CLI already installed, the equivalent commands are `vercel` and `vercel --prod`.

## Deploy from GitHub

1. Push this project to a GitHub repository.
2. In Vercel, select **Add New → Project** and import the repository.
3. Set the root directory to the folder containing `package.json`. Choose the Vite preset, build command `npm run build`, and output directory `dist`.
4. Deploy and open the production URL on your phone. Push subsequent changes to your production branch to redeploy.

`vercel.json` supplies the build settings and SPA fallback. Hash routes work when opened directly from a message.
