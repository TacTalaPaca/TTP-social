# Release

Koinara uses the 1.x line. The first number changes only when the owner
decides. The second number increases by one for every release.

## Sources of truth

- `APP_VERSION` in `scripts/app.js` is the version.
- `CHANGELOG.md` gets an entry for every version.
- The visible version strings in the app use `APP_VERSION`.
- The service worker cache uses `koinara-<version>`.
- Do not add a separate version file.

## Before a release

- Confirm `APP_VERSION`, the first `CHANGELOG.md` heading and the service
  worker cache name all use the same version.
- Run `node --check` on `scripts/app.js`, `scripts/seed.js`, `scripts/icons.js` and `sw.js`.
- Scan for em dashes and leftover `console.log` calls.
- Confirm `KLIPY_KEY` in `scripts/app.js` is set and is a key you are willing to expose in the client. Restrict it in the KLIPY Partner Panel if that is available.
- Test at 1600, 1024, 900, 430, 390, 360 and 320 pixels wide.
- Test install, offline load, Back and Forward, comments, chat, the GIF picker, composer and
  the Edit photo interface.

## Commit and tag

Commit subject: `Koinara <version>: <summary>`.

Example: `Koinara 1.12: new brand mark, round icons, and desktop polish`.

Do not commit, tag, push or publish until the owner confirms.

Tag format: `v<version>`.

## GitHub release

- Repository: `TTP-social`.
- Upload the source archive created by GitHub. There are no packages.
- Use the version as the release title: `Koinara 1.12`.
- Release notes come from `CHANGELOG.md`.
- Version history lives in git. Do not create per-version folders in this
  repository.

## Publishing

- Publishing is manual and owner controlled.
- Do not deploy to GitHub Pages or any host without explicit approval.
- Keep private data, tokens and test artifacts out of the repository. The KLIPY key in `scripts/app.js` is a public client key, not a secret.
