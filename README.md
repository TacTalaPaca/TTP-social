# Koinara

A text-first social demo by TacTalaPaca.

Koinara is a fast single-page app with four tabs: Feed, Explore, Chat, and Profile. It runs entirely in the browser, stores demo data on the device, and works offline after the first load. GIF search calls KLIPY directly from the browser.

- Live demo: https://tactalapaca.github.io/TTP-social/
- Repository: https://github.com/TacTalaPaca/TTP-social
- Version: 1.15
- License: PolyForm Noncommercial 1.0.0

## Features

- Plain HTML, CSS, and JavaScript. No build step.
- Works from `file://` and over HTTP.
- Light and dark themes.
- Bundled the Noto 3D Emoji set as on-demand inline AVIF images for Chromium, Firefox, and Apple, in messages and text fields.
- A direct post editor that is the real post, with a full-size media carousel and a single add slide.
- A full-screen Edit photo interface with crop, remove, and drag reorder.
- Local accounts, posts, threaded comments, chats, follows, saves, and likes.
- KLIPY GIF search in comments and chat, with trending, search, and safe content filtering. A GIF attaches above the composer and sends with or without text.
- A larger local demo database: 28 accounts, 121 posts, and 339 comments.
- Curated Explore with trending tags, suggested people, a ranked discover feed, and recent photos.
- Search by text, #tag, or @handle with ranked, paginated results.
- Locally compressed AVIF uploads with a full-screen Edit photo interface. Crops are baked into new AVIF files on publish and Save.
- Up to five photos per post, with shared aspect ratio and per-photo pan and zoom.
- One-photo-per-swipe carousels.
- Pinch-to-zoom on post photos with elastic return.
- Profile photos open in a zoomable lightbox with a tap-anywhere close.
- Mobile gestures, keyboard navigation, and installable PWA support.
- Native-like on-screen keyboard handling for comment, chat, and compose bars on Android and iOS.
- Standalone installed app with a neutral launch surface; browser system UI follows the theme.
- Cross-platform icons, including square, round, maskable, and monochrome variants and an Apple touch icon.
- Tap-to-reply threads with expand, collapse, and show more, comment likes with counts, and press-and-hold delete for your own comments.
- Exact unread count pills in chat rows, including a 137-message conversation.
- Offline shell and media cache. GIF search needs a connection.

## Run locally

Open `index.html` directly, or serve the folder:

```sh
python3 -m http.server 8137
```

Then open `http://localhost:8137/`.

Local development disables the service worker on `localhost`, `127.0.0.1`, `[::1]`, and `file://`. Add `?nosw` to any URL to disable it explicitly.

## GIFs

GIF search uses the KLIPY API directly from the browser. Set `KLIPY_KEY` in `scripts/app.js` to your KLIPY app key. Requests ask for high-safety content in gif, webp, and jpg formats, and media loads directly from KLIPY.

The key is a public client key. Anyone who opens the app can read it, and a static app cannot hide it. Restrict it to your domain in the KLIPY Partner Panel if that is available, and rotate it if it is abused. Do not commit a key that is not meant to be public.

KLIPY's terms expect requests and media loads to come from the user's browser. That is what this app does.

## Install

Koinara is a PWA. Install it from the browser menu, or use the Install app row in Settings. Installation requires HTTPS or localhost.

Chrome's installed shortcut carries a small Chrome badge. Removing it requires a packaged Trusted Web Activity.

## Data

Demo data is local to the browser.

- `koinara.v1` stores app state.
- `koinara.ui.v1` stores tabs, scroll, search, layers, and drafts.
- IndexedDB `koinara-media` stores uploaded photos.
- GIFs store the KLIPY media URL, preview URL, dimensions, title, and slug. No GIF media is stored on the device.

Reset the demo from Settings to return to the seed data.

## Publishing

The public repository is updated manually by the owner. Do not push or deploy changes unless the owner asks.

## License

PolyForm Noncommercial License 1.0.0. See `LICENSE`.

Required Notice: Copyright TacTalaPaca (https://github.com/TacTalaPaca)

## Credits

- Typeface: Atkinson Hyperlegible Next, SIL Open Font License 1.1. See `assets/fonts/OFL.txt`.
- Emoji: Noto Emoji 3D 2.57.0, SIL Open Font License 1.1. See `emojis/OFL.txt`.
- Icons: Lucide, ISC License. See `assets/icons/LICENSE`.
- AVIF encoder: `@saschazar/wasm-avif`, MIT License. See `assets/avif/LICENSE`.
- GIFs: KLIPY API and KLIPY media. See https://klipy.com.
- Brand mark and app icon: TacTalaPaca.
- Demo photos are bundled for demonstration. Seed photos p19 to p38 are from Unsplash contributors via Lorem Picsum. See `assets/img/CREDITS.md`.
