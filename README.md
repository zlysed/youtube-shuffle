# YouTube Shuffle — Fresh Video Discovery

**Discover more. Always fresh.**

![YouTube Shuffle Banner](github-banner.png)

YouTube Shuffle is a lightweight, open-source browser extension that helps you explore YouTube recommendations in a new way.

Choose your favorite genres, shuffle loaded videos, and keep track of recommendations you've already seen.

## Features

- **Genre Filters** — Gaming, Tech & Coding, Music, Comedy, Science, Documentaries, Vlogs, and Mystery.
- **Shuffle Feed** — Randomly rearrange matching recommendations currently loaded on YouTube Home.
- **Hide Seen Videos** — Optionally hide videos you've marked as seen.
- **Local Preferences** — Genre selections and seen-video IDs are stored locally in your browser.
- **Lightweight** — No external service, account, or API key required.
- **YouTube-Style Interface** — A compact Shuffle button and panel integrated into the homepage.

## Supported Browsers

| Browser | Support |
|---|---|
| Google Chrome | Yes |
| Brave | Yes |
| Microsoft Edge | Yes |
| Firefox | Yes |
| Safari | No |

## Installation

### Chrome, Brave & Edge

1. Download the latest version from the [Releases](../../releases) page.
2. Extract the downloaded ZIP file.
3. Open your browser's extension page:
   - Chrome: `chrome://extensions`
   - Brave: `brave://extensions`
   - Edge: `edge://extensions`
4. Enable **Developer Mode**.
5. Click **Load unpacked**.
6. Select the extracted `youtube-shuffle` folder containing `manifest.json`.
7. Open or refresh [YouTube Home](https://www.youtube.com/).

A Shuffle button should appear near the top-left YouTube menu.

### Firefox

1. Download and extract the latest ZIP from [Releases](../../releases).
2. Open `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on…**
4. Select the `manifest.json` file inside the extracted folder.
5. Open or refresh YouTube Home.

Temporary Firefox extensions are removed when Firefox restarts. A signed release is required for permanent installation.

## How to Use

1. Open YouTube Home.
2. Click the **Shuffle** button near the top-left menu.
3. Select the genres you want to explore.
4. Optionally enable **Hide marked videos**.
5. Click **Apply** to hide videos outside your selected genres.
6. Click **Shuffle Feed** to randomize matching recommendations.
7. Scroll down to load more recommendations and shuffle again.
8. Click **Mark Loaded as Seen** to save video IDs locally.

## Important Limitations

- Shuffle rearranges videos YouTube has already loaded. It does not generate new recommendations or directly query YouTube's recommendation system.
- Scroll down to load more videos before shuffling if you want a larger selection.
- Genre detection uses keywords in video titles and channel text. It may miss or misclassify videos.
- YouTube's website structure changes frequently and may require future compatibility fixes.
- This project does not use the YouTube Data API or require an API key.

## Privacy

Your settings and marked video IDs are stored in browser-local extension storage.

YouTube itself continues to operate under its own privacy policy and may collect data as usual.

## Troubleshooting

**Shuffle button missing?**
Make sure the extension is enabled, then refresh YouTube Home.

**No videos match your selected genres?**
Select more genres or clear your genre selection, then click Apply.

**Shuffle shows too few videos?**
Scroll down on YouTube first to load more recommendations.

**Extension error?**
Open your browser's extension page and inspect the extension's error/details area.

**Updated the extension?**
Reload the extension in your browser's extension page and refresh YouTube.

## Development

Built with JavaScript, CSS, and Manifest V3.

## Contributing

Issues, suggestions, and pull requests are welcome.

When reporting a bug, please include:
- Browser name and version
- Steps to reproduce the issue
- Any errors from the extension console

## Disclaimer

YouTube Shuffle is an independent, unofficial project and is not affiliated with YouTube or Google.

YouTube is a trademark of Google LLC.

---

**Discover more. Always fresh.**
