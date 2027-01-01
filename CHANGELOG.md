# Changelog

## 1.18

- Removed the unused upstream MIT code reference from `licenses/avatars-LICENSE.md`.
- Bumped the service worker cache to `vesparia-1.18`.

## 1.17

- Consolidated project rules into `AGENTS.md` and removed `RELEASE.md`.
- Updated the repository links to `ttp-vesparia`.
- Bumped the service worker cache to `vesparia-1.17`.

## 1.16

- Switched the final image maxima to 1600x1200 for 4:3, 1200x1600 for 3:4, 1920x1080 for 16:9, and 1440x1440 for 1:1. Smaller sources and tighter crops now stay smaller instead of upscaling.
- Re-encoded all 120 seed photos and all 33 seed avatars with the same final settings. The seed assets total 15.94MB. Removed the guest profile photo, leaving a neutral initials fallback.
- Reworked uploads to encode once from the original at Post or Save. The original stays compressed in IndexedDB while editing and is deleted after the final AVIF. Removed the AVIF preview encode.
- Added temporary lower-quality display previews for editing, with a visible disclaimer that the final AVIF is encoded from the original.
- Added saved drafts. Save draft finalizes the AVIFs, deletes the originals, and stores a post that can only be posted or deleted. Active drafts restore on refresh.
- Added a Drafts row in Settings with a read-only draft view.
- Replaced the old AVIF encoder with `@jsquash/avif`, a modern libavif/AOM build. Enabled SharpYUV, chroma delta Q, and SSIM tuning at speed 6 and quality 60. It is lazy-loaded and materially faster at similar size.
- Kept one final AVIF per image, one final encode, no WebP fallback, and no responsive variants.
- Made the mobile tab bar taller at 54px.
- Set the manifest launch surface and title bar to brand ink `#12120f`, added `display_override`, and kept the dynamic light and dark `theme-color` metas in sync. Added opaque iOS launch images for the common iPhone sizes. Android system navigation bar color remains install-time and platform-controlled.
- Moved final AVIF encoding into a worker that is terminated after every image, so the WASM heap is released immediately. This removes the post-upload zoom lag without requiring a refresh.
- Kept the feed DOM stable after posting by inserting the new post instead of re-rendering every feed image.
- The feed now renders 16 posts at a time and appends the next page near the bottom, so the initial page does not build the whole feed.
- Fixed crop panning so the final AVIF matches the preview at every zoom level, including profile photos.
- Added the preview disclaimer to both crop editors.
- Bumped state and UI storage to version 3.
- Moved runtime assets to `assets/`, demo-only seed data and tools to `demo/`, all runtime JavaScript to `scripts/`, and third-party licenses to `licenses/`. Removed redundant nested folders.
- Renamed the app from Koinara to Vesparia across the interface, metadata, storage keys, service worker cache and documentation.
- Replaced the brand mark and app icons with the new freeform Vesparia logo.
- Refined the desktop sidebar brand lockup and navigation spacing.
- Bumped the service worker cache to `vesparia-1.16`.
- Replaced the demo seed with 40 accounts, 34 Personified avatars, 6 no-avatar private profiles, 170 posts, 560 comments, 14 chats, 460 messages, and 360 follow edges.
- Added 120 unique Picsum photos, pre-cropped to the post ratio, one 1600px AVIF each. Ten carousels, one with five photos. No photo or avatar is reused.
- Rebuilt the follow graph around photography, design, books, music, outdoors, food, and local Bucharest clusters. Me follows 22 and has 20 followers; quiet profiles have 2 to 5 followers.
- Rewrote the chats with distinct voices and longer threads. Removed the romantic Lena chat and the hostile Mara chat.
- Added a single-encode upload path: one AVIF per upload, up to 1600px on the long edge, 512px avatars, 30MB and 50MP source caps, permanent crop baked from the original, no WebP fallback, sRGB and metadata stripped, no upscaling, and no output byte rejection.
- Seed photos and avatars were rebuilt for the new ratios. The service worker pre-caches the shell and avatars and caches seed photos on demand.
- Added `demo/tools/build-seed.mjs`, `demo/tools/build-seed-assets.py`, `demo/tools/seed-manifest.json`, and `demo/tools/validate-seed.mjs`.
- A 1.15 local state resets once to the new seed. The theme and sign-in are kept. Saved layers and drafts are dropped because they referenced removed ids. State and UI versions are now 3.

## 1.15

- Added KLIPY GIF search to comments and chat. The GIF picker opens as a bottom sheet from the reply bar and the chat composer, with trending on open, debounced search, Load more, and a safe-content filter.
- The picker has no title bar or close icon. Search sits at the top, a full-width Cancel button sits at the bottom, and both edges of the grid fade as it scrolls. The GIF button is the text `GIF`, and the grid uses full-bleed square tiles.
- Selecting a GIF attaches it above the composer with a remove control. Send posts it with text or on its own. The flow is the same in comments and chat.
- GIF-only comments and messages have no bubble. The time sits in a small chip under the image. Text plus a GIF shows the GIF under the text bubble.
- Added GIF rendering to comment threads, the My comments collection, chat threads, and the chat list preview.
- Calls KLIPY directly from the browser with the app key in `scripts/app.js`. The key is a public client key, so restrict or rotate it in the KLIPY Partner Panel. GIF media loads directly from KLIPY.
- The picker uses the required `Search KLIPY` placeholder and a small `Powered by KLIPY` credit, preserves result order, and asks for high-safety content.
- Bumped the service worker cache to `vesparia-1.15`.

## 1.14

- Removed the mobile tab labels, moved the bar above the system bar, and matched the New post plus to the other icons.
- Rebuilt the mobile nav as a 94% opaque floating bar with a sliding selection pill. The pill moves on a transform-only 280ms curve, keeps equal 3px margins on every side, and recomputes its geometry only on a tab change or resize. New post now fills the same tab cell and pill shape.
- Removed the search bar container so the field floats with the gutter on every side, and made the follower and following search sticky.
- Rebuilt the carousel indicators as one capsule that travels across a row of quiet dots. The indicator is a single compositor transform, follows the drag at fractional progress, and settles with the pager ease, so no dot ever stretches or redraws.
- Switched Android to `interactive-widget=resizes-content` and removed the JavaScript shell sizing there. WebKit alone sizes the shell while the keyboard is open. No fake inset sits between the composer and the keyboard, and Gecko uses zero.
- Moved the chat composer and the comment reply bar into their layer flow. The comment and chat content fade at the bottom, with extra bottom space so the last line clears the fade.
- Reworked the chat: layer dot texture, day dividers, `--r` bubbles with grouped corners, times inside each bubble like Telegram, a growing textarea, sent-bubble lift and typing animations, and a centered latest arrow. Threads open pinned to the newest message and stay pinned through keyboard open and close with one ResizeObserver.
- Animated comment threads on open, close, show more, delete, and send. Opening reveals the last reply 48px above the bar after 280ms, hiding centers the main comment, and every auto-scroll shares one 520ms ease-in-out sine curve on a compositor track. The track moves inside a clipped wrapper, so a downward transform cannot grow the scroll range while it runs.
- Kept one scroll animation per scroller, removed per-frame layout reads, and held the chat animations at 120 Hz with no dropped frames.
- Fixed the latest arrow reappearing during its own scroll and enlarged it to 40px. It no longer takes focus from the composer, so jumping to the newest message keeps the keyboard open.
- Defined the comment and chat send controls, removed native button appearance, and added a hairline edge so they cannot blend into the surface.
- Kept the chat composer focused after sending, including when Send is tapped, and animated the sent bubble up from the composer while the typing row waits its turn.
- Added Telegram-style emoji-only messages. The bubble disappears, the glyphs step down in size by grapheme count, and the time moves to a small chip below the message.
- Replaced the unreliable 3D emoji fonts with on-demand AVIF images generated from Noto Emoji 3D 2.57.0. Inline text replacement uses Intl.Segmenter and a MutationObserver, keeps the original character in alt, falls back to the raw character on a missing file, and skips code. The emoji line is 1.2 and the time chip has no gap. Removed the CBDT and SVG font builds.
- Added the 3D emoji to every writable field through a mirror layer behind it. The field keeps its caret, selection, focus, and keyboard while the mirror paints the same value with images, copies the field metrics, and follows scroll and programmatic value changes. Covered the chat, replies, posts, search, names, and bios.
- Made the chat tab unread dot use the tab color, so it fades with the icon when the tab is not selected.
- Removed the forced 24px bottom inset on Android Chrome. The fake bar no longer appears above the keyboard or lifts the composer off the keys.
- Rebuilt New post as the real post instead of a form with a separate preview. It uses the post header, 16px text metrics, full-size media carousel at the selected ratio, tag row, and action row, all editable in place.
- Added one extra add-photo slide to the composer media. The whole frame is a role button with a flat surface, a faint dot field, a large faded image mark, and the label Add photos. The whole surface and the mark strengthen on hover and press. It disappears at five photos. Photos keep pinch zoom. The square Edit button sits next to Discard in the composer footer.
- Fixed the add-photo placeholder on desktop. Pointer capture now starts with the drag instead of the press, so the browser no longer retargets the click to the carousel track.
- Carousel photo frames are square. The carousel container owns the corners, so dragging between photos never shows rounded seams. Photo zoom and the Edit photo morph read that container radius.
- The New post text field starts at one line, grows a line at a time, and has no corner radius.
- Mobile tab swipes now use a viewport relative distance and accept a quick flick judged over a short velocity window, with a cancel when a second finger lands. The gesture still switches on release and never follows the finger.
- Fixed composer photo zoom after adding images. The media keeps one zoom wiring across renders, so a pinch no longer stacks handlers, opens several overlays, darkens the veil, or lags.
- Fixed the search icon painting behind the field. The Explore and people search fields no longer reserve a large empty left gap with no icon. The icon now sits above the field layer.
- A layer close no longer paints the keyboard focus ring on the button that opened it. The ring returns on the next Tab.
- The Edit photo filmstrip drag slides the thumb without scaling it.
- Carousel paging now uses a softer pager ease over 380ms for a full page, and settles by distance so a short snap finishes sooner. The indicator capsule shares the same curve and duration.
- A press no longer stops a running carousel page. Only a clear horizontal drag takes over, from the painted position, so taps and vertical scrolls cannot jitter the swipe or leave it half way. Rapid swipes queue cleanly and always land on a full page.
- The add-photo slide swipes and lands like any other photo, with square frame edges inside the carousel container.
- Fixed the composer so the page, carousel, and pinch zoom share gestures. The photo is not wrapped in a button, and the add frame is a role button, so the carousel can swipe back from the placeholder and the page can scroll over it.
- Renamed the crop interface to Edit photo. It opens from the photo frame with a transform-only morph: the source hides, a clone of the loaded image moves into the stage, and the veil and chrome fade. Closing refreshes the post photo, hides the new source, returns the stage under the composer footer, and restores the source after the layer leaves.
- Added remove and drag reorder to the Edit photo interface. The filmstrip thumbnails drag into place and settle with the shared ease. The composer footer keeps a square Edit button next to Discard.
- The Edit photo zoom row uses square 50px minus and plus buttons, a 50px bar, equal 8px outer margins, and a 50px Done button.
- The composer Discard now opens the same bottom sheet as the comment options, with Discard draft, a confirm view, and Cancel, instead of a full confirm page.
- Photo zoom inside a layer no longer hides the app tab bar or search bar. The layer header and the composer footer stay above the zoomed photo, so the title and the Discard, Edit, and Post controls remain usable.
- The Edit photo close morph keeps the composer footer above the returning photo on desktop as well, with the footer cloned at its measured box while the layer leaves.
- Restored the always-visible character count and a filled secondary Discard button in the composer footer.
- Fixed the Android back gesture with the keyboard open, so the first gesture closes the keyboard and keeps the layer.
- Auto now snaps to one of the four standard ratios, nearest to the median photo aspect, instead of using a free natural ratio.
- Bumped the service worker cache to `vesparia-1.14`.

## 1.13

- Moved the app scripts into `scripts/`.
- Kept `sw.js` at the root so the service worker keeps the full app scope on static hosting.
- Added the release checklist to project documentation.
- Bumped the service worker cache to `vesparia-1.13`.

## 1.12

- Added a filled counter triangle to the brand mark, inset from the right edge, and widened the diagonal gaps so every space reads evenly at every size.
- Added a round badge version of the mark for the favicon and places that do not apply a corner radius.
- Rebuilt the normal, maskable, monochrome, Apple touch, and round icon exports from the updated mark.
- Matched the desktop login frame width to the main layout, so the page no longer resizes after signing in.
- Added a faded dot matrix to the empty side strips on wide desktop screens.
- Bumped the service worker cache to `vesparia-1.12`.

## 1.11

- Animated the 48px composer height change when cancelling a reply banner at the bottom of a thread, so the comments no longer snap down.
- Bumped the service worker cache to `vesparia-1.11`.

## 1.10

- Kept the reply bar height stable while the keyboard is open, so cancelling or sending cannot shrink the scroll padding and clamp the thread.
- Restored the previous thread scroll when a reply target is cancelled.
- Revealed a new reply after the keyboard close settles, using the closed bar height, so sending no longer jumps.
- Revealed a new reply target when the keyboard is already open.
- Used native smooth scrolling for the open reveal and a trailing compositor track for the close.
- Bumped the service worker cache to `vesparia-1.10`.

## 1.9

- Added comment likes with the save-style hairline ring and the count under the heart.
- Added tap-to-reply threads with one indent and a "Replying to @handle" line. Removed the separate reply button.
- Hid reply threads by default, with expand and collapse controls and a 10-at-a-time show more flow.
- Added a press-and-hold comment options sheet with a delete action and a confirm step, replacing the inline delete and its layout shift.
- Deleting a comment reparents its child replies instead of deleting the thread.
- Updated the My comments collection with the same like action and long-press delete.
- Expanded the seed to 339 comments, with several 20+ reply threads and varied comment like counts.
- Added native-like composer keyboard handling: a locked shell, fixed transform-driven bars, Chromium VirtualKeyboard support, and an iOS visualViewport fallback with the post-blur viewport fix.
- Made the composer close reliably when the keyboard hides with the field focused, moved it on a compositor transform with tuned keyboard curves, and made the Android back gesture close the keyboard before leaving the layer.
- Scrolled the comment being answered above the bar with native smooth scrolling on open and a compositor track on close, with a slight trailing delay, and returned it without reserving extra bottom space. Cancelling the reply restores the previous scroll.
- Replaced the plain reply label with a full-width reply banner with the target avatar, aligned dismiss button, and a short row and fade transition.
- Bumped the service worker cache to `vesparia-1.9`.

## 1.8

- Expanded the local seed database to 27 accounts plus the demo user, 121 posts, 138 comments, 22 chats, 232 messages, 23 liked posts, and 14 bookmarked posts.
- Added 20 new scene photos and 21 new posts, including a five-photo coast walk, with every seed photo used exactly once.
- Added a 137-message unread chat, a love chat, a threat chat, and six more conversations, with varied quick replies.
- Moved tags directly onto posts and kept accounts, replies, chats, messages, follows, and likes/bookmarks as ID-linked rows.
- Reworked Explore into a curated page with trending tags, five suggested people, a ranked discover feed, and six recent photos.
- Improved search with #tag, @handle, and plain word modes, ranked results, counts, a clear button, and incremental more results.
- Limited post media so each of the 38 photos appears in exactly one post.
- Compressed uploads locally to AVIF with a bundled WASM encoder and a WebP fallback, with a tinted processing veil that names AVIF and shows progress.
- Made the reply action and chat send icon-only, centered the send icon, and capped each post at five photos.
- Added exact unread count pills to chat rows, with no display cap.
- Rebuilt the crop editor: a dark stage, a bottom filmstrip, bottom ratio chips, a thick zoom slider, and a full-width Done button. Removed the reset and remove controls.
- Improved mouse wheel zoom and drag panning in the crop editor.
- Rebuilt the crop zoom slider as a native range control with a soft track, a full-height bordered cube handle that forms the bar ends, and a fill that always ends at the cube center.
- Batched slider and pinch zoom to the frame rate and added a short eased glide for wheel zoom.
- Promoted crop images to the compositor with 3D transforms for smoother pinch and wheel zoom.
- Rebuilt the post options sheet as a full-width panel with a fading veil, a smooth sheet slide, drag-down dismissal, consistent concentric corners, stable layout between views, and inline delete confirmation that fades before the sheet closes.
- Constrained handles to lowercase letters, `_`, `-`, and `.`, up to 24 characters, with live sanitising and a leading `@` in the field.
- Removed the section titles and helper copy from the composer, made the preview section full bleed, and enabled carousel browsing in the preview.
- Added a profile photo lightbox that reuses the feed photo pinch, pan, and release spring on a free stage, with wheel zoom on desktop and a tap-anywhere close. The lightbox morphs from the tapped profile picture into place and back on close, and hides the source picture so no duplicate shows.
- Gave every veil the same 340ms fade in both directions, fixed the photo zoom backdrop so it fades out instead of snapping, and made the profile photo morph symmetric on the shared layer timing.
- Made profile pictures circles across the app, including the profile header and the photo lightbox.
- Hard cropped published post photos and saved profile photos into new local AVIF files, and discarded the uncropped sources.
- Removed the profile Edit photo action, and restyled Change photo and Remove photo as matching full-width buttons.
- Added a square profile photo crop editor with the shared zoom slider and a Use photo action, and kept avatar uploads pending until Save.
- Added equal, compact margins to search, compose, chat, and reply bars.
- Fixed the selected segmented-tab hover contrast in dark mode.
- Updated the service worker cache to `vesparia-1.8`.

## 1.7

- Reworked the mobile profile header: icon-only Edit and Settings buttons split above the stats, a bordered bio box with the join date, and tighter vertical spacing.
- Made profile tab changes animate only the list, with a 300ms fade and a 16px lift.
- Added press feedback to profile stats, profile tabs, and small controls, and kept hover styles on hover-capable devices only.
- Unified resting borders on the quiet line token and moved hover, focus, and press borders to the stronger token.
- Gave avatars, post photos, grids, and the brand mark the same 9px corner radius as buttons and panels.
- Stopped image long-press menus, image drag, and browser context menus outside text fields.
- Removed the static manifest `theme_color` and kept only a neutral launch `background_color`, so the manifest cannot override the dynamic theme-color metas.
- Replaced the stroked mark with the new filled K across the login, favicon, and app icons.
- Added a pre-paint dark background and an iOS translucent status bar in dark mode.
- Scoped the theme-color metas by system preference and manual theme, matched to the bottom surface.
- Rebuilt the app icons with separate any, maskable, monochrome, Apple touch, shortcut, and favicon assets.
- Scoped hover effects to hover-capable devices. Post action icons have no pressed color change on touch and a desktop-only hover.
- Kept `viewport-fit=cover` and safe-area spacing for Chrome's edge-to-edge rollout in installed PWAs.
- Removed duplicate and unused CSS, icon, and metadata entries.
- Added the new icon assets to the service worker cache.
- Updated the service worker cache to `vesparia-1.7`.

## 1.6

- Removed the mobile feed top bar. New post is now a quiet centered button in the tab bar.
- Made post photos and photo grids full-bleed on mobile.
- Kept text and actions on the normal mobile gutter.
- Moved carousel dots below the photos.
- Removed the carousel arrow buttons. Swipe, mouse drag, dots, and keyboard arrows remain.
- Fixed carousel mouse drag so it releases reliably outside the track.
- Smoothed carousel paging and unified the transition easing across pages, layers, compose, and carousels.
- Added temporary pinch-to-zoom on post photos. The photo lifts above the app, hides the source, anchors at the pinch point, and springs back on release.
- Disabled page pinch zoom on mobile so the gesture belongs to the photo.
- Replaced the compose slide with a stable fade and lift, removed the duplicate footer photo picker, and stopped mobile autofocus from opening the keyboard during the transition.
- Gave mobile tab selection a short synchronized color and background fade, cleared sticky hover states on touch devices, and polished desktop sidebar spacing and the New post hover.
- Unified PC hover timing at 120ms and added subtle borders to desktop sidebar tabs.
- Rebuilt the sidebar brand as a centered two-line lockup with an equal-width wordmark and tracked byline. The wordmark is static, not a link.
- Optically centered the mobile unread dot inside the chat bubble.
- Made profile tab changes animate only the list, so the header and tabs stay put.
- Suppressed browser and password-manager autofill buttons in search, comment, and profile fields.
- Replaced the text K with a bolder broken-K mark and refreshed the app icons.
- Reduced the icon set to one SVG app icon and removed all PNG variants.
- Reduced icon stroke weight to 2.25 to match the type.
- Stabilized scroll restoration on refresh and re-render.
- Renamed the project rules file to `AGENTS.md`.
- Updated the service worker cache to `vesparia-1.6`.

## 1.5

- Restored standalone install mode.
- Removed fullscreen display from the manifest.
- Kept a single manifest without manifest system bar colors.
- Kept the theme-color meta and color-scheme meta in sync with the active theme.
- Updated the service worker cache to `vesparia-1.5`.

## 1.4

- Renamed the manifest to `manifest.json` and kept a single manifest file.
- Removed manifest theme and background colors so the installed app does not paint a system bar background.
- Switched the installed app display to fullscreen so Android hides the system navigation and status bars.
- Kept the theme-color meta and color-scheme meta in sync with the active theme for browser mode.
- Updated the service worker cache to `vesparia-1.4`.

## 1.3

- Set a transparent manifest theme color for the Android system navigation bar.
- Kept the browser theme color in sync with the selected light or dark theme.
- Updated the page color scheme at runtime so system bar icons follow the app theme.
- Refined page transitions to slide and fade with vertical motion on desktop and more horizontal movement on mobile.
- Kept all views laid out so tab switches do not wait on layout.
- Contained tab transitions inside the main column.
- Updated the service worker cache to `vesparia-1.3`.

## 1.2

- Added the PolyForm Noncommercial 1.0.0 license, README, and repository metadata.
- Improved desktop page transitions with a slower fade and lift.
- Tuned mobile page transitions for a clearer, less rushed release.
- Added a subtle content swap for profile tab changes.
- Expanded the web app manifest with shortcuts, display overrides, launch handling, and language metadata.
- Added install-state handling so the Install app row disappears when running installed.
- Moved the visible version to a single app constant.
- Added repository readiness files and third-party license notices.
- Renamed the public repository to TTP-social.
- Removed the duplicate AGENTS.md symlink. ADENTS.md is the single rules file.
- Updated the service worker cache to `vesparia-v15`.

## 1.1

- Reworked mobile viewport sizing so browser chrome and the on-screen keyboard no longer change the app scale.
- Kept form controls at 16px on touch devices to stop automatic input zoom.
- Removed text selection from the interface by default, with explicit opt-ins for fields and readable content.
- Changed post taps so only the comments button opens a post. Double-tap likes the post.
- Rebuilt the image pipeline with a full-screen crop editor, pan, pinch zoom, ratio chips, filmstrip, reset, and live preview.
- Removed the Photos section from Settings. New posts always start at Auto.
- Replaced the image carousel with a transform-based pager that moves exactly one photo per swipe.
- Reworked tab swipes to use the original release threshold with a light page transition.
- Added full navigation snapshots so Back and Forward restore tabs, layers, scroll, search, drafts, and crops.
- Added keyboard-aware layout for reply bars, chat composers, and the compose footer.
- Added CHANGELOG and ADENTS.md.
