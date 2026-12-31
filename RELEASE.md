# Release

Vesparia uses the 1.x line. The first number changes only when the owner
decides. The second number increases by one for every release.

## Sources of truth

- `APP_VERSION` in `scripts/app.js` is the version.
- `CHANGELOG.md` gets an entry for every version.
- The visible version strings in the app use `APP_VERSION`.
- The service worker cache uses `vesparia-<version>`.
- Do not add a separate version file.

## Before a release

- Confirm `APP_VERSION`, the first `CHANGELOG.md` heading and the service
  worker cache name all use the same version.
- Run `node --check` on `scripts/app.js`, `demo/seed.js`, `scripts/icons.js` and `sw.js`.
- Run `node --check demo/tools/build-seed.mjs` and `node demo/tools/validate-seed.mjs`.
- Confirm the seed counts: 40 accounts, 33 avatars, 7 no-avatar profiles including the guest, 170 posts, 120 photos, 560 comments, 14 chats, 460 messages, 360 follow edges.
- Confirm the upload pipeline: 30MB and 50MP source limits, one AVIF, final maxima 1600x1200, 1200x1600, 1920x1080, 1440x1440, 512px avatars, permanent crop, no WebP fallback, no upscaling.
- Scan for em dashes and leftover `console.log` calls.
- Confirm `KLIPY_KEY` in `scripts/app.js` is set and is a key you are willing to expose in the client. Restrict it in the KLIPY Partner Panel if that is available.
- Test at 1600, 1024, 900, 430, 390, 360 and 320 pixels wide.
- Test install, offline load, Back and Forward, comments, chat, the GIF picker, composer, the Edit photo interface, a 1200px upload, a 2000px upload, and a profile photo.
- Test the version 3 migration with a saved state, theme, sign-in, layer, and draft. Confirm the seed resets once, the theme and sign-in survive, and stale layers and drafts are dropped.
- Test the new encoder worker, draft save/post/delete, the guest profile without a photo, the 54px mobile tab bar, and the preview disclaimer.
- Confirm the manifest icons, `apple-touch-icon`, and `assets/launch` images are valid and opaque. Confirm the splash and status bar use brand ink and the dynamic theme metas follow the theme where the platform supports it.
- Test profile and post crop panning at multiple zoom levels. The final image must match the crop preview.
- Upload a large photo, post it, then zoom feed photos. Confirm there is no lag before or after a refresh.
- Confirm the feed starts with 16 posts and appends more near the bottom without re-rendering the loaded posts.

## Commit and tag

Commit subject: `Vesparia <version>: <summary>`.

Example: `Vesparia 1.12: new brand mark, app icons, and desktop polish`.

Do not commit, tag, push or publish until the owner confirms.

Tag format: `v<version>`.

## GitHub release

- Repository: `TTP-social`.
- Upload the source archive created by GitHub. There are no packages.
- Use the version as the release title: `Vesparia 1.12`.
- Release notes come from `CHANGELOG.md`.
- Version history lives in git. Do not create per-version folders in this
  repository.

## Publishing

- Publishing is manual and owner controlled.
- Do not deploy to GitHub Pages or any host without explicit approval.
- Keep private data, tokens and test artifacts out of the repository. The KLIPY key in `scripts/app.js` is a public client key, not a secret.
