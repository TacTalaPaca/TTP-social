# Vesparia

A text-first social demo by TacTalaPaca.

Vesparia is a fast single-page app with four tabs: Feed, Explore, Chat, and Profile. It runs entirely in the browser, stores demo data on the device, and works offline after the first load. GIF search calls KLIPY directly from the browser.

- Live demo: https://tactalapaca.github.io/ttp-vesparia/
- Repository: https://github.com/TacTalaPaca/ttp-vesparia
- Version: 1.18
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
- A larger local demo database: 40 accounts, 170 posts, 560 comments, 14 chats, and 460 messages.
- Saved drafts: finalize a post locally as AVIF, then post or delete it later without re-encoding.
- Curated Explore with trending tags, suggested people, a ranked discover feed, and recent photos.
- The feed renders 16 posts at a time and appends more as you scroll.
- Search by text, #tag, or @handle with ranked, paginated results.
- One AVIF per upload, encoded once from the original at Post or Save. Final post images cap at 1600x1200, 1200x1600, 1920x1080, or 1440x1440. Avatars cap at 512x512. Source limits are 30MB and 50MP. Uploads are opaque, metadata-free, and never upscaled. No WebP fallback. Editing previews are temporary and lower quality; the final AVIF is always encoded from the original.
- Up to five photos per post, with shared aspect ratio and per-photo pan and zoom.
- One-photo-per-swipe carousels.
- Pinch-to-zoom on post photos with elastic return.
- Profile photos open in a zoomable lightbox with a tap-anywhere close.
- Mobile gestures, keyboard navigation, and installable PWA support.
- Native-like on-screen keyboard handling for comment, chat, and compose bars on Android and iOS.
- Standalone installed app with a neutral launch surface; browser system UI follows the theme.
- Cross-platform icons, including normal, maskable, monochrome, and favicon variants, an Apple touch icon, and opaque iOS launch images. The Android splash uses the brand ink surface.
- 120 unique seed photos and 33 Personified avatars, each used once, with 10 carousels and one five-photo post. The guest profile has no photo.
- Tap-to-reply threads with expand, collapse, and show more, comment likes with counts, and press-and-hold delete for your own comments.
- Exact unread count pills in chat rows, including a 70-message conversation.
- Offline shell, avatars, and viewed photos. Seed photos cache on demand. GIF search needs a connection.

## Structure

- `assets/`: runtime font, icons, emoji art, and iOS launch images.
- `demo/`: demo-only seed data, seed media, credits, and development tools.
- `scripts/`: application scripts, the AVIF worker, and the bundled encoder.
- `licenses/`: third-party licenses.
- Root files: app shell, styles, manifest, service worker, changelog, README, and license.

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

Vesparia is a PWA. Install it from the browser menu, or use the Install app row in Settings. Installation requires HTTPS or localhost.

Chrome's installed shortcut carries a small Chrome badge. Removing it requires a packaged Trusted Web Activity.

## Data

Demo data is local to the browser.

- `vesparia.v1` stores app state.
- `vesparia.ui.v1` stores tabs, scroll, search, layers, and drafts.
- IndexedDB `vesparia-media` stores uploaded photos.
- GIFs store the KLIPY media URL, preview URL, dimensions, title, and slug. No GIF media is stored on the device.

Reset the demo from Settings to return to the seed data. Upgrading from an older state resets local state once to the new seed, keeps the theme and sign-in, and drops saved layers and drafts that referenced removed ids. App state and UI state use version 3.

## Publishing

The public repository is updated manually by the owner. See [AGENTS.md](AGENTS.md) for release checks and rules.

## License

PolyForm Noncommercial License 1.0.0. See `LICENSE`.

Required Notice: Copyright TacTalaPaca (https://github.com/TacTalaPaca)

## Credits

- Typeface: Atkinson Hyperlegible Next, SIL Open Font License 1.1. See `licenses/fonts-OFL.txt`.
- Emoji: Noto Emoji 3D 2.57.0, SIL Open Font License 1.1. See `licenses/emojis-OFL.txt`.
- Icons: Lucide, ISC License. See `licenses/icons-LICENSE.txt`.
- AVIF encoder: `@jsquash/avif`, Apache License 2.0. See `licenses/avif-LICENSE.txt`.
- GIFs: KLIPY API and KLIPY media. See https://klipy.com.
- Brand mark and app icon: TacTalaPaca.
- Seed photos: Unsplash contributors via Lorem Picsum. See `demo/credits/photos.md`.
- Avatars: Personified by All SVG Icons, AI-generated fictional people. See `licenses/avatars-LICENSE.md` and `demo/credits/avatars.md`.
