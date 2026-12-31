# AGENTS.md

This file is the source of truth for work on Vesparia. Read it before changing code.

## Product

Vesparia is a fast, text-first social demo by TacTalaPaca. The product name is Vesparia in text. Paths, files and commands stay lowercase. It is a single-page app with four tabs: Feed, Explore, Chat, and Profile. It has no account system. The shell, posts, comments, chats, and photos live on the device and work offline. GIF search is the only remote feature, and it calls KLIPY directly from the browser.

## Non-negotiable platform rules

- Use plain HTML, CSS, and JavaScript. No framework, bundler, transpiler, or build step.
- Do not load runtime code, fonts, icons, or styles from a CDN.
- The app must work from `file://` as well as over HTTP.
- Load scripts as classic scripts with `defer`. Do not convert the app to ES modules. Keep only the theme and platform class bootstraps inline in the head, so the first paint has the right theme and safe-area class.
- Keep the app usable offline. The service worker caches the shell and images. GIF search needs a connection; the rest of the app still works.
- Keep the demo local. Any credentials work. Data lives on the device.
- Do not add a general app backend, database, analytics, or tracking. The only remote service is the KLIPY GIF API, called directly from the browser.

## Performance

- Target the display refresh rate. Every interaction must feel native and immediate.
- Animate only `transform` and `opacity` on the compositor.
- Never read layout in a pointer or scroll handler after writing styles. Cache measurements at gesture start.
- Batch gesture writes with `requestAnimationFrame`.
- Do not animate width, height, top, left, margin, box-shadow, filter, or background-color during a gesture.
- Avoid permanent `will-change`. Add it only while an element is actually animating, then remove it.
- Do not add loading spinners, skeletons, or artificial delays.
- Keep scroll positions stable across refresh and re-render. Use `overflow-anchor: none` and preserve scroll when replacing lists.
- Use the shared `--ease` curve for page, layer, compose, and tab pill motion so transitions flow consistently. Carousel paging uses `--ease-pager`, a softer ease-out, so a photo glides instead of snapping. It still shares the same motion language.
- Move the mobile tab pill with a transform transition only. Measure its position and width on a tab change or resize, never in a scroll or pointer loop.
- The comment thread height is the only animated layout change. Contain it with `contain: layout paint`, keep one scroll animation per scroller, and never read layout inside an animation loop.
- Auto-scroll commits the destination `scrollTop` and moves the content track inside a clipped wrapper, so a downward transform cannot grow the scroll range and near-bottom checks stay correct. Fold the final frame in when the track lands. Never step `scrollTop` in a requestAnimationFrame loop, because that runs off the compositor. Cancel the track animation when the user scrolls or the keyboard pins.
- Every dimming veil fades with the same `--t-veil` timing and `--ease` in both directions. Do not give a veil its own open or close timing, and keep a layer alive until its veil has faded.
- Keep the DOM small. Do not re-render a whole view during a transition.
- Respect `prefers-reduced-motion`.
- Avoid effects that force a full repaint, such as backdrop filters or large blurred shadows.
- Test at 320, 360, 390, 430, 900, 1024, and 1440 pixels wide.

## Visual language

- Monochrome, calm, and minimal. Use the existing light and dark tokens.
- Typeface: Atkinson Hyperlegible Next, bundled locally. Emoji: Noto Emoji 3D 2.57.0 AVIF images in `emojis`, injected inline by the text parser. There is no emoji font.
- Icons: the bundled Lucide subset, stroke width 2.25. Do not add a second icon set.
- The brand mark is the freeform Vesparia logo from `assets/icons/logo.png`. Use the same artwork in every icon export; do not draw a different mark. Use the opaque brand ink background for system icons and the transparent logo inside the app, with no rounded-corner crop. The sidebar pairs the mark with the text wordmark.
- The mobile unread dot sits at the optical center of the chat bubble, not the center of the icon box. It uses `currentColor`, so it fades with the chat icon when the tab is not selected.
- The app icon exports are PNG files in `assets/icons`: normal, maskable, monochrome, favicon, and Apple touch icons. Keep the full-bleed brand ink background for normal, Apple touch, and maskable icons. Keep the logo inside the central 80% safe circle for maskable icons. Do not use transparency for the normal or Apple icons. Use the transparent freeform logo, with no rounded-corner crop, for the favicon and in-app mark.
- The sidebar brand spans the full sidebar content width. Keep the logo beside a two-line wordmark and byline, with the byline as wide as the wordmark.
- Profile pictures are circles. Use a 50% radius on every avatar, avatar button, and the profile photo lightbox stage. Post photos, grids, buttons, and panels keep the shared `--r`. A carousel is one container that owns any corner radius: its slides and photo frames stay square, so two photos never show a rounded seam while they drag.
- Keep margins equal and spacing consistent. Use the `--gutter` token.
- Use one shared corner radius from `--r` on straight elements. Pills are reserved for the tab bar and mobile tabs.
- Do not add page-title bars. Headers belong to layers only.
- Keep the branding small: `vesparia` and `by TacTalaPaca`.
- Do not restore the removed tagline.
- The login screen has no cover image. It uses the transparent Vesparia logo without a tile, ring, or rounded-corner crop.
- The settings gear belongs in the profile header next to Edit.
- The desktop layout uses a left sidebar and one middle column. There is no right rail.
- On wide screens, the empty strips beside the frame carry a faded dot matrix that fades toward the frame. Do not fill them with content.
- The search field floats without a container or divider. Use the same gutter margin on all four sides, on desktop and mobile. Keep the search icon above the field layer at 12px from the field edge, with the text starting after it. Never reserve icon padding without a visible icon.
- The comment composer floats the same way, without a header band or divider, so the post shows around the field.
- The mobile layout uses a floating tab bar and a distinct touch experience.
- The mobile feed has no top bar. New post lives as a full-cell button in the center of the tab bar, with the same pill shape as the tabs.
- The tab bar is 94% opaque, 54px tall, and has no backdrop filter. One inset selection pill slides between the tabs. Recompute its position and width only on a tab change or resize.
- The sidebar wordmark is static, not a link. Keep the wordmark and byline left-aligned with the logo and the same width.
- Desktop sidebar tabs use a subtle border and 9px vertical gaps.
- Mobile tabs show icons only. Do not add text labels. The selection pill moves with a 280ms transform-only transition and has equal 3px margins on every side. Do not animate tab widths or backgrounds, stagger the icons, or animate an icon separately.
- Profile tab changes animate only the list below the tabs, with a 300ms fade and a 16px lift. Never move or fade the profile header or the tabs.
- Keep browser and password-manager autofill buttons out of search, comment, and profile fields. Chrome's keyboard autofill accessory is browser UI above the page and cannot be removed by markup or CSS. Keep the page fields marked for opt-out and accept that platform behavior.
- Send controls are 42px filled `--fg` buttons with a 20px arrow and a hairline inner edge. Remove native button appearance so mobile browsers cannot paint a white native control.
- Hover effects only on devices that can hover. Use the 120ms shared easing for hover transitions. Touch devices get active feedback on navigation controls. Post action icons (like, reply, save, share) never change color or opacity on press, and icon-only actions never get hover styling on touch.
- Scope hover rules with `@media (any-hover: hover)` instead of undoing them with a touch reset.
- The Chromium scrollbar is a thin overlay that takes no layout space. Firefox keeps its native thin scrollbar.
- Keep one manifest in standalone mode. Set `background_color` and `theme_color` to the brand ink `#12120f` so the Android splash and title bar are cohesive. Update the runtime `theme-color` metas with content and media on every theme change; the status bar follows where the platform supports it.
- Never add a single static `theme-color` fallback. It can override the dynamic meta and defeat the theme sync.
- Keep two `theme-color` metas scoped by `prefers-color-scheme`. For a manual theme, force one with `media="all"` and disable the other with `media="not all"`. The browser chooses the runtime color. Match it to the bottom edge surface, and keep the `color-scheme` meta and root color scheme in sync.
- A single manifest cannot follow the in-app theme. The Android system navigation bar may stay at the install-time brand ink; that is platform-controlled. Keep the app background and status bar dynamic, and never add a fake inset to imitate a system bar.
- Android Chrome PWAs cannot make the system navigation bar transparent. Do not add a fixed inset for it. Use the platform safe area when it reports one, and keep the composer flush above the keyboard. A forced inset reads as a fake bar.
- The Chrome WebAPK badge on an installed icon is platform-controlled. Do not promise to remove it from the manifest; only a packaged TWA can do that.
- iOS launch images live in `assets/launch` for the common iPhone viewport sizes. Keep them opaque and brand ink. The manifest icons cover Android normal, maskable and monochrome use, and `apple-touch-icon` covers iOS.
- First and last rows in every list get a divider. Dividers stay quiet and consistent.

## Navigation and layers

- Layers open inside the middle column on desktop.
- Chat, post, profile, people, settings, collections, compose, crop, edit, and the GIF picker are layers.
- Switching tabs closes layers and dismisses the keyboard before the page transition starts. Closing a layer while a field is focused does the same.
- Back and Forward must work on every page and in every flow.
- Use navigation snapshots. Each history entry stores tab, layer stack, scroll positions, search text, profile tab, and drafts.
- Push a history entry for a tab change or a layer open. Replace the current entry for scroll, search, and draft updates.
- Rebuild history entries on refresh when layers were restored.
- Closing a layer with the interface uses `history.back()`.
- Tapping the active tab closes its layers and consumes that flow so Back does not reopen it.
- Do not use `history.go(-depth)` to simulate navigation.
- Do not trap the user in a layer.
- Browser Back and system Back are the source of truth on mobile. Do not add a custom edge-swipe that can double-fire with the native gesture.

## Feed, Explore, and people

- Feed shows only posts from the current user and followed users.
- Explore is curated, not a full directory. Show trending tags, a few suggested people, a ranked discover feed, and recent photos. Use search for the rest.
- Search supports #tag, @handle, and plain words. Rank results, show counts, and reveal more results incrementally.
- Never reuse one seed photo across multiple posts.
- Followers and Following counts open searchable people lists. Do not add a note above the search. The search floats and sticks under the layer header with the gutter on every side.
- The current user follows only a subset of the seeded people.
- Explore photos are deduplicated. Never show the same photo twice in the photo grid.
- Multi-photo posts use carousels, not collages.
- At least one seed post has five photos.
- A post can have at most five photos.

## Posts

- A post is text, or text plus photos.
- Clicking the post body or photo must not open the comments layer.
- The comments button is the only post action that opens the post detail.
- Double-tap a post to like it. Double-tap never unlikes. If the post is already liked, replay the heart animation without changing state.
- Keyboard `Enter` or `O` opens the focused post.
- Action order is Like, Reply, Save, Share.
- Post options is a full-width bottom sheet for own posts: Edit post and Delete post. Fade the veil while the sheet slides up and down with the shared ease, allow a drag down to dismiss, and confirm deletion inside the same sheet. Keep the actions and confirm views the same height and align their buttons so switching never shifts the sheet. On delete, fade the confirmation content only, then let the sheet slide away. Do not open a separate confirmation layer.
- Action icons are large and clearly defined. Do not put pill or rounded backgrounds behind them.
- Do not scale the like or save icon.
- Do not add a background-color transition to the like or save buttons. Do not add a pressed color or opacity change to Like, Reply, Save, or Share on touch.
- Like uses a clipped radial wave across the post, a hairline ring above the side panel, and a centered heart on the photo.
- Save uses the same expanding hairline ring as Like, centered on the bookmark.
- Media hearts use black or white based on the image luminance. Do not add a stroke or border.
- Keep the photo frame aspect ratio shared by every photo in a post.
- On mobile, post media and photo grids are full-bleed. Text and actions keep the normal gutter.
- Fade the bottom of the comment body and the chat list with a 28px mask so content never ends on a hard cut above the composer.
- Carousel indicators sit below the media, never over the photo. One capsule travels across the dot row on a transform-only transition with the pager ease and duration. Dots never stretch or crossfade. While dragging, the capsule follows the finger at fractional progress with the transition off, then eases into the settled slot. Never measure dots per frame.
- Do not add carousel arrow buttons. Swipe, mouse drag, dots, and keyboard arrows are the controls. A press records the point but never stops a running page. Only a clear horizontal drag takes over, from the position already painted, so taps cannot jitter or freeze a half swipe.
- Mouse drag must capture the pointer and release it on pointerup, pointercancel, or lost capture.
- Pinch zoom uses a temporary overlay. Hide the source photo, anchor the zoom at the pinch point, keep the image above the app, and spring back when the gesture ends. On mobile, slide the tab bar down and the floating search field up while the photo is zoomed, keep both above the overlay, and bring them back when the gesture ends.
- Page pinch zoom is disabled on mobile so the photo owns the gesture.

## Photos and the composer

- Compress uploads to one AVIF locally, at Post or Save, from the original. Final post images cap at 1600x1200, 1200x1600, 1920x1080, or 1440x1440. Avatars cap at 512x512. The source cap is 30MB and 50MP. Never upscale; a smaller source or a tighter crop produces a smaller final image. Keep the original compressed until the final encode, then delete it. Do not use a WebP fallback. Strip metadata, convert to sRGB, and do not reject a valid photo for its output byte size.
- Seed photos are one AVIF each, pre-cropped to the post ratio at the same maxima: 1600x1200, 1200x1600, 1920x1080, or 1440x1440. They are sRGB, metadata-free, and used once. Seed avatars are 512px AVIF. Never add responsive photo variants.
- Editing uses a temporary downscaled JPEG preview only. Never store, upload or re-encode that preview. Show the preview disclaimer in both crop editors. The final AVIF always comes from the original.
- Encode final AVIFs in `scripts/workers/avif.js`. Terminate the worker after each result so its WASM heap is released. Keep a main-thread fallback only for environments where workers are blocked, such as some `file://` cases.
- Use `@jsquash/avif` at quality 60, speed 6, 4:2:0, 8-bit, SharpYUV, chroma delta Q and SSIM tuning. Rewrite the `colr/nclx` box to sRGB primaries and transfer. Lazy-load the encoder.
- The composer Save draft action finalizes AVIFs, deletes the originals and stores an immutable draft. Active drafts restore on refresh. Never re-encode a saved draft when posting it.
- Posting a new post inserts the card at the top of the feed. Do not replace every feed image with `renderFeed`, because that causes a large decode and zoom stall.
- The feed renders 16 posts at a time and appends the next page near the bottom. Do not render all feed posts at boot. Only the first slide of a carousel loads eagerly; every other slide stays lazy.
- The New post layer is the real post, not a form. Use the same header, 16px text metrics, full-size media carousel at the selected ratio, tag row, and action row as the feed. The text field starts at one line and grows a line at a time. Do not add a separate preview or a second copy.
- The composer media is a horizontal carousel. Photos have no overlay buttons. The footer Edit button, next to Discard, opens the Edit photo interface for the current photo. The add control is one extra slide after the photos. The whole slide is the button: a flat surface, a faint dot field that fades behind the mark, a large faded image mark, and the short label Add photos. Tint the whole surface and strengthen the mark on hover and press. Do not add a card, gradient, plus badge, or longer helper copy. It disappears at five photos.
- The composer footer always shows the character count, a filled secondary Discard button, and the square Edit button next to it. Do not show a photo counter. Discard opens the same bottom sheet pattern as the comment options, with a Discard draft action, a confirm view, and Cancel. Do not open a separate confirm layer.
- Tags are limited to three.
- The aspect ratio control belongs to the post flow, not Settings.
- New posts start at Auto. Settings must not contain a Photos ratio section.
- Auto snaps to the nearest of 4:3, 3:4, 16:9, and 1:1 to the median photo aspect. A single photo uses its own aspect before the snap.
- The footer Edit button opens the full-screen Edit photo interface for the current photo. The photo keeps pinch zoom, so never wrap the whole image in a button.
- The Edit photo interface starts from the photo's source frame with a transform-only morph. Hide the source, clone the loaded image into the stage, move the stage from the post frame to its final box over the shared ease, and fade the veil and chrome. On close, refresh the composer at the current photo, hide the new source, move the stage back under the composer footer, and restore the source after the layer leaves. Keep the composer footer above the stage during the close.
- The Edit photo interface has a trash action to remove the current photo. The filmstrip is draggable to reorder. The dragged thumb slides only, with no scale. Settle it into its slot with the shared ease before re-rendering, and keep the composer order in sync.
- The Edit photo interface supports drag to pan, pinch to zoom, double-tap to toggle zoom, wheel zoom, arrow-key pan, `+` and `-` zoom, `0` to reset, and a ratio chip row. Keep the filmstrip, ratio chips, a zoom row with square 50px minus and plus buttons, a 50px bar with a full-height bordered cube handle, equal 8px outer margins, and a full-width 50px Done button. The cube forms the end of the bar, must stay inside the bar bounds, and the fill always ends at the cube center. Do not add a reset button or a remove button to the editor itself, beyond the header trash.
- The Edit photo interface previews with normalized pan and zoom. On publish or Save, bake the crop into a new local AVIF and discard the uncropped source. The published photo and saved profile photo must be permanently cropped, with no reversible crop metadata left behind.
- Do not return to `object-position` based cropping.
- Show the Edit photo filmstrip for multi-photo posts.
- Keep drafts across Back and Forward. Discard only when the user asks.
- Keep the composer footer above the on-screen keyboard.
- Do not autofocus the composer on touch devices. The keyboard must not open during the entry transition.
- Do not duplicate the add-photo control in the composer footer. The add slide is the single entry point.

## Comments

- Comments live in `state.replies`, keyed by post id. A comment is text, a GIF, or both.
- Comments can be liked. Base like counts live on the reply; the current user's likes live in `state.likedReplies`.
- A reply to another comment stores `parentId`. Replies are hidden by default and shown in batches of 10, with an expand or collapse control and a show more control. Indent replies once under the root, with a `Replying to @handle` line. Do not draw rails, tree lines, or connector lines.
- Open, close, show more, delete, and sending a comment all animate. Grow or shrink the affected thread height over 320ms and fade the replies that appear or leave. Opening reveals the last reply with a 48px gap above the composer after the 280ms delay. Hiding centers the main comment immediately while the replies collapse. Keep 56px of bottom padding in the comment body so the last line clears the bottom fade. Never re-render comments with an instant jump.
- Only the author can delete a comment. Deleting it reparents its direct children and never removes other people's replies.
- Press and hold your own comment to open the comment options sheet. The sheet has a Delete action and a confirm step with a stable height. Do not put an inline delete confirmation in the comment row.
- Tapping a comment body starts a reply. There is no separate reply button. Keep a keyboard path on the body.
- The composer shows a full-width reply banner above the input, with the target avatar, handle, and dismiss button. Animate the banner row and banner with a short fade and lift. Cancel and submit both clear it. Cancelling also restores the previous thread scroll. The post-level Reply action clears it too.
- After sending, reveal the new comment above the bar once the keyboard close settles. Hold the composer and keyboard padding until that reveal lands. Do not use `scrollIntoView` for the new comment.
- When the reply banner is cleared with the keyboard closed and the thread is at the bottom, animate the 48px composer height loss on the thread track. Hold the composer height until the track lands, then release it, so the padding shrink cannot clamp the scroll.
- The comment like button shows a heart with the count underneath, and uses the save-style hairline ring.
- Comment actions are 44px targets on the right, centered vertically. Do not nest buttons inside buttons.
- The My comments collection uses the same like action, and long-press opens the same comment options sheet. It has no reply button; open the post to reply.
- Do not autofocus the composer during a layer entry transition when the post was just opened from the collection.

## Chat

- Chat rows open a thread layer.
- Unread conversations show a count pill at the end of the preview row. Show the exact count without a display cap.
- The chat composer is a normal grid at the bottom of the thread, never a fixed overlay. It sticks to the keyboard through the layout viewport, not through a transform.
- Enter sends. Escape blurs the field first, then closes the layer on the next press.
- Sending keeps the composer focused. Tapping Send must not blur the textarea or dismiss the keyboard; prevent the button from taking focus and restore focus after the submit.
- A sent bubble lifts out of the composer. A received bubble fades and lifts in. The typing row waits for the sent lift to finish, and the send handler scrolls once after the message and typing row are both in the list.
- Do not autoplay heavy animations in the message list. New messages fade and lift in. The composer is a textarea that grows up to five lines, with Enter to send and Shift+Enter for a new line. The composer height is never reserved by padding.
- The dot texture sits on the whole thread layer, so it shows behind the messages and behind the composer. Fade the bottom 28px of the message list with a mask so the last line does not end on a hard cut. Keep a 36px end spacer in the message track so the last message can scroll clear of the fade.
- Message times sit inside each bubble after the text, at 58% opacity with tabular numerals. Do not add a swipe-to-reveal timestamp gesture, a separate time column, or a tap that toggles times.
- Emoji-only messages have no bubble, background, border, or padding. Show the inline 3D emoji images alone and step their size down by grapheme count: one, two, three, four, then five or more. Put the time in a small chip directly under the glyphs on the message side, with no gap. Use the sent fill for an outgoing chip and the surface with a hairline for an incoming chip. Mixed text and emoji stay in the normal bubble.
- Emoji rendering uses `Intl.Segmenter` and the emoji base pattern to replace graphemes with `img.noto-3d` pointing at `assets/emojis/emoji_u<lowercase hex, no FE0F>.avif`. Use 1.2em width and height and vertical-align -.22em. Keep the original character in `alt`. On image error, revert to the raw character. Skip code, pre, contenteditable, script, style, fallback spans, avatar fallbacks, and the field mirror. Watch the DOM with one MutationObserver so new messages are covered.
- Writable fields cannot hold inline images, so each one gets a mirror layer behind it. The field keeps focus, caret, selection, and the keyboard with transparent text. The mirror paints the same value with the 3D images, copies the field font, padding, wrapping, and scroll, and sizes each image to the field's own emoji advance so the caret and line breaks match. Keep the mirror out of the observer and repaint on input, composition, resize, scroll, and programmatic value changes.
- The latest arrow is 40px. It never takes focus from the composer, so it cannot dismiss the keyboard. Hiding it is instant and it stays hidden while its own track animation runs.
- Photo zoom in a layer must not move the tab bar or search bar. Only the main feed owns that chrome.

## GIFs

- GIF search uses the KLIPY API directly from the browser. The app key is `KLIPY_KEY` in `scripts/app.js`. It is a public client key, so never describe it as secret.
- The key travels in the request path. Restrict or rotate it in the KLIPY Partner Panel if that is available. Do not add a proxy, server, or build-time key injection without the owner's approval.
- The picker opens from the comment reply bar and the chat composer. Selecting a GIF attaches it above the composer with a remove control; Send posts it with or without text. This is the same flow in both places.
- The GIF button is a 42px square with the text `GIF`, not an icon. The picker has no title bar and no close icon: search sits at the top, and a full-width Cancel button sits at the bottom. Use the shared gutter on every side.
- The grid is full-bleed square tiles with `object-fit: cover`, 3 per row on mobile and 4 at 600px and wider. Do not wrap each GIF in a padded card. Fade both edges of the scroll area with a mask, like the message list.
- A GIF comment or message can be GIF-only. Show it without a bubble, with the time in a chip under the image. Text plus a GIF shows the GIF under the text bubble.
- Load GIF media directly from the KLIPY URLs in the response. Never mirror, cache, re-host, or rewrite those URLs. Store only the URL, preview URL, dimensions, title, and slug in state.
- The picker search placeholder must be `Search KLIPY`. Keep the small `Powered by KLIPY` credit.
- Send `content_filter=high` and request gif, webp, and jpg formats. Preserve KLIPY result order and do not blend KLIPY results with another source.
- Trending loads on open, search is debounced, and Load more paginates. If the key is missing, show `GIFs are not set up.` If the network is unavailable, show `GIFs need a connection.` Never use a spinner or skeleton.
- KLIPY returns `Access-Control-Allow-Origin: *`, so the direct call works from Pages, localhost, and `file://`.

## Profile and Settings

- Profile tabs are Posts, Media, and Saved.
- Saved has a lock icon.
- Followers and Following open searchable people layers.
- Profile photos open a full-screen lightbox. Tap anywhere to close it. Pinch, wheel, and drag zoom must reuse the feed photo gesture: zoom on a free stage, never inside a fixed clipping square, and spring back to rest on release with the same curve. Do not add double-tap zoom or a second gesture model.
- The profile photo lightbox morphs from the tapped profile picture into the centred circle, and back to it on close, with a transform-only shared-element transition. Hide the source picture while the lightbox is open, restore it after the close morph finishes, keep it as the close target, and never animate width, height, top, or left.
- Changing a profile photo opens the square crop editor with the same stage, cube slider, and Use photo action. Do not add aspect ratio controls or a separate re-crop button. Keep the upload and crop pending until Save; Back discards them. Save the baked square AVIF and discard the uncropped upload.
- Handles allow only lowercase English letters, `_`, `-`, and `.`, up to 24 characters. Sanitise while typing and show a leading `@` inside the field.
- Settings contains Appearance, private collections (Saved, Liked, Comments), keyboard shortcuts, install, reset, and sign out.
- Private collections keep their lock icons. Drafts lives beside them in Settings, with a read-only Post or Delete view.
- Settings does not contain photo ratio controls.
- Keep the settings gear next to Edit in the profile header.

## Touch, selection, and keyboard

- Everything is non-selectable by default.
- Opt in only for inputs, textareas, editable fields, chat messages, replies, bios, and desktop post text.
- Disable image dragging and the long-press callout.
- Use `touch-action: manipulation` so double-tap zoom does not fight app gestures.
- Mobile form controls are at least 16px so browsers do not auto-zoom.
- Lock the outer document. The viewport meta uses `interactive-widget=resizes-content`. Android Chrome and Android Firefox resize the layout viewport with the keyboard, natively. Do not size `#app` from script there.
- WebKit ignores `interactive-widget`. Size `#app` to `visualViewport.height` and translate it by `visualViewport.offsetTop` only while the keyboard is open. Nothing else moves.
- Do not use the VirtualKeyboard API or a prediction loop. Detect the keyboard open state from the layout shrink or the visual viewport loss only, to toggle `kb-open` and pin the chat.
- Do not reserve a fake bottom inset on Android Chrome. The page sits directly above the keyboard, with no strip between the composer and the keys. On Gecko set the bottom safe area to zero, because the layout viewport already excludes the opaque navigation bar. No JavaScript reads or writes the navigation inset.
- A zero keyboard height closes the composer even when the field stays focused. Never invent or predict the inset. Reset the page scroll on focus and on field touchstart, not on every visual viewport scroll.
- On an Android back gesture with the keyboard open, close the keyboard first and keep the layer. The predictive back preview itself is platform-controlled.
- Use one 520ms ease-in-out sine auto-scroll for every reveal. Do not use native smooth scrolling or a different curve anywhere. Coalesce repeated reveals so one layout pass cannot start two competing scroll animations. Clamp the reveal to the available space. Return to the previous position on close.
- Keep the chat at the bottom when it was near the bottom before the keyboard opened. Pin when the thread opens or is sent to the bottom. Only a real user scroll changes the pin; timers and programmatic scrolls never do. Keep it through keyboard open and close, and clear it when the layer closes. If the thread was scrolled up, do not move it.
- When the keyboard is open, the reply bar, chat composer, and compose footer sit directly above it. The chat composer and the comment reply bar are in-flow rows in their layers. The compose footer is a fixed overlay whose measured height is reserved with `--composer-height`, set synchronously when its layer mounts.
- Remove the safe-area bottom padding while the keyboard is open.
- Scroll the focused field into view inside its own scroll container.
- Tab swipe switches on release when the horizontal distance passes a viewport relative threshold, or when a quick flick lands. Cancel on vertical movement or when a second finger lands. Do not follow the finger.
- Page changes use a short transform-only transition. The incoming view is opaque.
- Image carousels move exactly one photo per swipe. Use a transform pager, not native scroll snapping.
- The carousel must not steal vertical page scrolling.

## Data and persistence

- Main state key: `vesparia.v1`. Liked comment ids live in `state.likedReplies`.
- UI state key: `vesparia.ui.v1`.
- Media database: IndexedDB `vesparia-media`, store `media`.
- Persist the active tab, per-tab scroll, search text, profile tab, layer stack, drafts, and theme.
- Keep uploaded avatar data URLs for fallback rendering.
- The guest profile has no avatar. Show the neutral initials fallback, never a stock portrait.
- Active drafts keep compressed originals only while editing. Saved drafts contain final AVIFs only and are immutable: Post or Delete. Do not re-encode a saved draft.
- Editing previews may use a temporary downscaled JPEG. Never store or upload a preview; the final AVIF always comes from the original.
- A GIF in a reply or message stores the exact KLIPY media URL, a preview URL, its dimensions, title, and slug. Do not store KLIPY media blobs.
- Seed content lives in `demo/seed.js` as normalized rows with stable IDs and foreign keys. It is generated by `demo/tools/build-seed.mjs`, which uses `demo/tools/seed-manifest.json`. Do not put demo content in rendering code and do not edit the generated seed by hand.
- Run `node demo/tools/validate-seed.mjs` after any seed or asset change. It enforces the counts, unique photos and avatars, dimensions, sRGB and opaque AVIF output, stripped ICC, XMP, Exif and gain-map data, file sizes, credits, version strings, service worker paths, follow graph, and chat content. The asset builder and validator need ImageMagick, `avifenc`, and `avifdec`.
- Seed photos live in `demo/media/photos/s*.avif`, one file per photo, with credits in `demo/credits/photos.md`. Seed avatars live in `demo/media/avatars/`, with the Personified license and credits under `licenses/` and `demo/credits/`.
- If a blob is missing, fall back to initials.
- Never write state back after the user clears site data while the app is open.
- Keep `state.version` at 3. The 1.16 migration resets the old demo seed once, keeps the theme and sign-in, and drops saved layers and drafts that referenced removed ids. Bump it only with another real migration.

## Code quality

- Keep the codebase small, direct, and consistent.
- Prefer small functions with clear names over clever abstractions.
- Match the existing naming, spacing, and comment style.
- Remove dead code, unused CSS, and unused assets.
- Do not add dependencies for problems the platform already solves.
- Do not add a build step to solve a source-format problem.
- Keep comments for intent and constraints, not for narrating obvious code.
- Do not leave debug globals, console logs, or test hooks in production code.
- Validate with `node --check` for scripts and `node --input-type=module --check < scripts/app.js` for the app bundle.
- Test with the service worker disabled in local development (`?nosw`).
- Bump the service worker cache name with every version. Use `vesparia-<version>`.

## Language and symbols

- Write plain, direct English.
- Do not use em dashes or en dashes. Use commas, periods, or separate sentences.
- Do not use AI filler such as "delve", "seamless", "elevate", "unlock", "game changer", "in today's fast-paced world", or "it is not just X, it is Y".
- Do not use emoji in code, interface text, commit messages, or documentation.
- Do not use decorative unicode arrows or symbols. Use the bundled Lucide icons.
- Do not add marketing copy to the interface.
- Keep labels short and literal.

## Repository and publishing

- The project uses the PolyForm Noncommercial License 1.0.0 in `LICENSE`.
- Do not change the license without the owner's approval.
- Keep `README.md` and `CHANGELOG.md` current. The required notice lives in `README.md`.
- Publishing is manual. Do not push, deploy, or publish unless the owner explicitly asks.
- After the initial repository setup, the owner controls all publishing.
- Keep the public repository free of private data, tokens, local test artifacts, and editor files.
- The public repository is `TTP-social`. The product name remains Vesparia for now.
- Third-party assets must keep their license files beside them: `licenses/fonts-OFL.txt`, `licenses/icons-LICENSE.txt`, `licenses/avif-LICENSE.txt`, `licenses/emojis-OFL.txt`, and `licenses/avatars-LICENSE.md`.

## Versioning and commits

- The project uses a `1.x` version model.
- The first number is a major release.
- The second number increases by one for every iteration commit.
- `APP_VERSION` in `scripts/app.js` is the single source for the current version.
- `CHANGELOG.md` gets an entry for every version.
- Update `APP_VERSION` and the visible version strings with every bump. Do not add a separate version file.
- Commit messages start with `Vesparia <version>:` and then a short summary.
- Keep each commit focused. Do not mix unrelated work.
- Run the checks before committing.

## Current file map

- `index.html`: app shell, login, tabs, layers root, scroll indicator.
- `app.css`: tokens, layout, components, motion, responsive rules.
- `scripts/app.js`: state, rendering, gestures, history, compose, crop, GIF picker, keyboard.
- `scripts/workers/avif.js`: AVIF encoding worker. It exits after each image to release the WASM heap.
- `demo/seed.js`: demo users, follows, posts, chats, replies.
- `scripts/icons.js`: bundled Lucide subset.
- `sw.js`: offline cache. Stays at the root because a service worker outside the root loses scope on static hosting.
- `manifest.json`: install metadata.
- `assets/`: bundled runtime font, icons, emoji art, and iOS launch images. Demo seed media lives in `demo/`.
- `assets/emojis/`: the Noto Emoji 3D AVIF set, one file per emoji sequence. The OFL license is in `licenses/emojis-OFL.txt`.
- `demo/media/photos/`: 120 unique seed photos, one AVIF each at the ratio maxima.
- `demo/media/avatars/`: 33 Personified avatars, one 512px AVIF each.
- `scripts/vendor/avif/`: the bundled `@jsquash/avif` encoder. Its license is in `licenses/avif-LICENSE.txt`.
- `demo/tools/`: the seed generator, asset builder, manifest, and validator. These are development tools, not runtime dependencies.
- `licenses/`: third-party licenses.
- `demo/credits/`: seed photo and avatar attribution.
- `assets/icons/`: the Vesparia logo, PNG app icon exports, favicon PNGs, and Apple touch icon. The license is in `licenses/icons-LICENSE.txt`.
- `assets/launch/`: opaque iOS startup images for the common iPhone sizes.
- `CHANGELOG.md`: version history.
- `RELEASE.md`: release checklist.
