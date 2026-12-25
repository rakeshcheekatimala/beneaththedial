# Beneath the Dial

An interactive guide to how watches work and how to choose a first watch. The site currently runs under the name **Watchcraft**.

- **Collection** — Explore six watches, turn a dive bezel, time a kilometre and uncover the two moons behind a moon-phase display.
- **Movement lab** — Wind a mainspring, freeze the escapement mid-tick and compare mechanical beats with quartz and Spring Drive.
- **Workshop** — Assemble a vintage Rolex Oyster Perpetual Date ref. 1500 in seven stages, regulate its simulated rate and download a personalized bench record.
- **Field guide** — Build a starter collection, estimate wrist fit, explore care and anatomy, and discover twelve makers across six countries.

## Local use

Use Node.js 24. From the project root, install dependencies and start the development site.

```sh
npm ci
npm run dev
```

For offline use, run `npm run standalone` and open `Watchcraft.html` in a browser. Git excludes this generated file.

## Verification

Run `npm run check` for Astro and TypeScript. Install the Playwright browsers once with `npx playwright install chromium firefox webkit`. Run `npm test` to build and exercise the static output in Chromium, WebKit and Firefox. Tests intercept requests locally without starting a server.

## Publishing

Vercel can build the Astro project with `npm run build` and serve `dist`. The site has no runtime server, secrets, external font requests or analytics. The standalone file is a separate review artifact. Workshop progress uses local storage when available. Shareable workshop URLs require a hosted copy.

## Editorial notes

- The 1570 family schematic teaches energy flow. Positions, gear ratios, reserve drain and timing trace are illustrative. The watch face is a drawing. The animated sequence groups components by function and is unsuitable as a service procedure.
- The six country pairings and USD starter bands reflect editorial choices. No live price feeds are used. Wrist fit starts with a rough 30% flat-width estimate and accepts a measurement. The timeline highlights selected milestones between 1996 and 2026.
- The Sources panel links to manufacturer specifications, movement explanations and Red Dead Restoration’s teardown. Product photos are locally cropped and converted to WebP from Rolex, Seiko, Hamilton, Longines and Grand Seiko product assets. Permission for public redistribution of these photos has not been verified. Clear rights or replace them before publication.
- The 10× label describes a teaching close-up. Contact phases are stretched and the illustrations are schematic. The ±2 s/d goal is an exercise. Changing the simulated rate affects the trace and beat clock. Beat error and amplitude are separate example inputs.
- The rain uses generated noise and filtered pulses, enabled by the listener. The fonts are supplied by Fontsource. Their license files are included in the installed font packages.
