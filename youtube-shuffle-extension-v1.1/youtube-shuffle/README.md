# YouTube Shuffle — Fresh Discovery

A lightweight browser extension that adds a YouTube-style Shuffle button beside the top-left menu and a compact genre panel to YouTube's homepage recommendations.

## Features
- Select genre chips (Gaming, Tech & Coding, Music, Comedy, Science, Documentary, Vlogs, Mystery)
- Shuffle matching video cards currently loaded on the homepage
- Hide cards that don't match selected genres
- Optionally hide recommendations you've marked as seen
- Save seen video IDs and genre preferences locally
- No external API key, account, or server required

## Supported browsers
- Google Chrome
- Brave
- Microsoft Edge
- Firefox (loads as a temporary extension or can be packaged for distribution)

Safari is not supported.

## Install in Chrome / Brave / Edge
1. Download or clone this repository.
2. Open `chrome://extensions` (Brave: `brave://extensions`, Edge: `edge://extensions`).
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select the folder containing `manifest.json`.
6. Open YouTube's homepage and use the Shuffle panel on the right.

## Install in Firefox (temporary)
1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on…**
3. Select this project's `manifest.json`.
4. Open YouTube Home.

Temporary Firefox extensions are removed when Firefox restarts. For permanent distribution, package/sign the extension through Mozilla Add-ons.

## How it works / limitations
- The extension classifies cards using simple keyword matching against their visible title and channel text. Genre guesses are imperfect; videos without matching words may not be categorized.
- Shuffle rearranges recommendations YouTube has already rendered in the page. It does not create new recommendations or bypass YouTube's recommendation system. Scroll down to let YouTube load more cards, then shuffle again.
- The extension uses cached card parsing and a filtered MutationObserver to reduce repeated DOM scans. YouTube's page structure changes often, so selectors may need maintenance.
- "Mark shown as seen" stores IDs of currently visible matching cards in extension-local storage. "Hide seen videos" hides those IDs on subsequent loads.
- This is an independent, unofficial browser extension and is not affiliated with YouTube or Google.

## Project structure
- `manifest.json` — extension metadata and permissions
- `content.js` — homepage detection, genre matching, shuffle/filter logic, local seen history
- `content.css` — injected panel and card visibility styles
- `popup.html`, `popup.css`, `popup.js` — toolbar popup
