#!/usr/bin/env node
// Validate the generated Vesparia seed and the asset layout.
// Run: node demo/tools/validate-seed.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const failures = [];
const notes = [];
const fail = (message) => failures.push(message);
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const exists = (file) => fs.existsSync(path.join(ROOT, file));
const size = (file) => fs.statSync(path.join(ROOT, file)).size;

const context = { console, Date, Math };
vm.createContext(context);
vm.runInContext(read('demo/seed.js'), context, { filename: 'demo/seed.js' });
const seed = context.seedState();
if (seed.version !== 3) fail(`seed version: expected 3, got ${seed.version}`);
const users = [seed.me, ...seed.users];
const userIds = new Set(users.map((u) => u.id));
const postById = new Map(seed.posts.map((p) => [p.id, p]));
const comments = Object.entries(seed.replies).flatMap(([postId, list]) => list.map((r) => ({ ...r, postId })));
const messages = Object.entries(seed.messages).flatMap(([chatId, list]) => list.map((m) => ({ ...m, chatId })));
const photoPosts = seed.posts.filter((p) => p.images?.length);
const images = photoPosts.flatMap((p) => p.images);
const uniqueImages = new Set(images.map((im) => im.s));
const avatars = users.map((u) => u.avatar?.a).filter(Boolean);
const quietProfiles = seed.users.filter((u) => !u.avatar);

function count(label, actual, expected) {
  if (actual !== expected) fail(`${label}: expected ${expected}, got ${actual}`);
  else notes.push(`${label}: ${actual}`);
}

count('users', users.length, 40);
count('avatars', avatars.length, 33);
count('no-avatar profiles', users.filter((u) => !u.avatar).length, 7);
count('posts', seed.posts.length, 170);
count('photo posts', photoPosts.length, 90);
count('text posts', seed.posts.length - photoPosts.length, 80);
count('photos used', images.length, 120);
count('unique photos', uniqueImages.size, 120);
count('carousels', photoPosts.filter((p) => p.images.length > 1).length, 10);
count('five-photo posts', photoPosts.filter((p) => p.images.length === 5).length, 1);
count('comments', comments.length, 560);
count('chats', seed.chats.length, 14);
count('messages', messages.length, 460);
count('follow edges', Object.values(seed.follows).reduce((n, list) => n + list.length, 0), 360);

if (seed.me.avatar) fail('guest profile should have no avatar');
if (new Set(avatars).size !== avatars.length) fail('duplicate avatar ids');
if (photoPosts.some((p) => p.images.length > 5)) fail('a post has more than 5 photos');
const RATIO_DIMS = { '4:3': [1600, 1200], '3:4': [1200, 1600], '16:9': [1920, 1080], '1:1': [1440, 1440] };
for (const post of photoPosts) {
  const dims = RATIO_DIMS[post.ratio];
  if (!dims) {
    fail(`photo post ${post.id} has unknown ratio ${post.ratio}`);
    continue;
  }
  for (const im of post.images) {
    if (im.w !== dims[0] || im.h !== dims[1]) fail(`photo ${im.s} does not match ${post.ratio}`);
  }
}
for (const [label, rows] of [
  ['users', users],
  ['posts', seed.posts],
  ['comments', comments],
  ['chats', seed.chats],
  ['messages', messages]
]) {
  if (new Set(rows.map((row) => row.id)).size !== rows.length) fail(`duplicate ${label} ids`);
}
for (const post of seed.posts) {
  if (!post.text || !post.text.trim()) fail(`post ${post.id} has no text`);
  if (post.tags && post.tags.length > 3) fail(`post ${post.id} has more than 3 tags`);
}
for (const comment of comments) {
  if (!(comment.text && comment.text.trim()) && !comment.gif) fail(`comment ${comment.id} has no text or GIF`);
}
for (const message of messages) {
  if (!(message.text && message.text.trim()) && !message.gif) fail(`message ${message.id} has no text or GIF`);
}

// Every photo is used once, has a file, and matches the seed dimensions.
for (const im of images) {
  const file = `demo/media/photos/${im.s}.avif`;
  if (!exists(file)) fail(`missing photo ${file}`);
  const pair = `${im.w}x${im.h}`;
  if (!['1600x1200', '1200x1600', '1920x1080', '1440x1440'].includes(pair)) {
    fail(`unexpected photo dimensions ${im.s} ${pair}`);
  }
}
const photoFiles = fs.readdirSync(path.join(ROOT, 'demo/media/photos')).filter((f) => f.endsWith('.avif'));
count('photo files', photoFiles.length, 120);
for (const file of photoFiles) {
  if (!uniqueImages.has(file.slice(0, -5))) fail(`orphan photo file ${file}`);
}
const avatarFiles = fs.readdirSync(path.join(ROOT, 'demo/media/avatars')).filter((f) => f.endsWith('.avif'));
count('avatar files', avatarFiles.length, 33);
for (const id of avatars) {
  if (!avatarFiles.includes(`${id}.avif`)) fail(`missing avatar ${id}.avif`);
}
for (const file of avatarFiles) {
  if (!avatars.includes(file.slice(0, -5))) fail(`orphan avatar file ${file}`);
}

// Asset dimensions and total budget.
const lines = execFileSync('magick', ['identify', '-format', '%f|%w|%h|%[channels]|%[colorspace]\\n', ...photoFiles.map((f) => `demo/media/photos/${f}`)], { cwd: ROOT, encoding: 'utf8' })
  .trim().split('\n').filter(Boolean);
for (const line of lines) {
  const [file, w, h, channels, colorspace] = line.split('|');
  const im = images.find((row) => `${row.s}.avif` === file);
  if (!im) continue;
  if (Number(w) !== im.w || Number(h) !== im.h) fail(`dimension mismatch ${file}: ${w}x${h} vs ${im.w}x${im.h}`);
  if (!channels.startsWith('srgb') || channels.startsWith('srgba') || colorspace !== 'sRGB') fail(`photo is not opaque sRGB: ${file} ${channels} ${colorspace}`);
}
const avatarLines = execFileSync('magick', ['identify', '-format', '%f|%w|%h|%[channels]|%[colorspace]\\n', ...avatarFiles.map((f) => `demo/media/avatars/${f}`)], { cwd: ROOT, encoding: 'utf8' })
  .trim().split('\n').filter(Boolean);
for (const line of avatarLines) {
  const [file, w, h, channels, colorspace] = line.split('|');
  if (Number(w) !== 512 || Number(h) !== 512) fail(`avatar is not 512x512: ${file} ${w}x${h}`);
  if (!channels.startsWith('srgb') || channels.startsWith('srgba') || colorspace !== 'sRGB') fail(`avatar is not opaque sRGB: ${file} ${channels} ${colorspace}`);
}
// sRGB, opaque, and free of metadata and gain maps.
for (const file of [...photoFiles.map((f) => `demo/media/photos/${f}`), ...avatarFiles.map((f) => `demo/media/avatars/${f}`)]) {
  const info = execFileSync('avifdec', ['--info', file], { cwd: ROOT, encoding: 'utf8' });
  for (const needle of [
    'Alpha          : Absent',
    'Color Primaries: 1',
    'Transfer Char. : 13',
    'ICC Profile    : Absent',
    'XMP Metadata   : Absent',
    'Exif Metadata  : Absent',
    'Gain map       : Absent'
  ]) {
    if (!info.includes(needle)) fail(`${file} is missing ${needle.split(':')[0].trim()}`);
  }
}
const totalBytes = [...photoFiles.map((f) => size(`demo/media/photos/${f}`)), ...avatarFiles.map((f) => size(`demo/media/avatars/${f}`))]
  .reduce((sum, n) => sum + n, 0);
if (totalBytes > 30 * 1024 * 1024) fail(`seed assets exceed 30MB: ${(totalBytes / 1024 / 1024).toFixed(2)}MB`);
else notes.push(`seed assets: ${(totalBytes / 1024 / 1024).toFixed(2)}MB`);

// Asset directory structure.
for (const file of fs.readdirSync(path.join(ROOT, 'demo/media/photos'))) {
  if (!/^s\d+\.avif$/.test(file)) fail(`unexpected file in demo/media/photos: ${file}`);
}
for (const file of fs.readdirSync(path.join(ROOT, 'demo/media/avatars'))) {
  if (!/^\d{4}\.avif$/.test(file)) fail(`unexpected file in demo/media/avatars: ${file}`);
}
if (!exists('licenses/avatars-LICENSE.md')) fail('missing Personified license');
if (!exists('demo/credits/photos.md')) fail('missing photo credits');
const photoCredits = read('demo/credits/photos.md');
const avatarCredits = read('demo/credits/avatars.md');
count('photo credit rows', (photoCredits.match(/^\| `s\d+\.avif`/gm) || []).length, 120);
count('avatar credit rows', (avatarCredits.match(/^\| `\d{4}\.avif`/gm) || []).length, 33);
const manifest = JSON.parse(read('demo/tools/seed-manifest.json'));
count('manifest photos', manifest.photos.length, 120);
count('manifest avatars', manifest.avatars.length, 33);
const regions = {};
for (const avatar of manifest.avatars) regions[avatar.region] = (regions[avatar.region] || 0) + 1;
count('European avatars', regions.Europe || 0, 23);
count('other-region avatars', manifest.avatars.length - (regions.Europe || 0), 10);
const manifestPhotoIds = new Set(manifest.photos.map((row) => `s${row.id}`));
for (const id of uniqueImages) if (!manifestPhotoIds.has(id)) fail(`seed photo ${id} is not in the manifest`);
const manifestAvatarIds = new Set(manifest.avatars.map((row) => String(row.id)));
for (const id of avatars) if (!manifestAvatarIds.has(id)) fail(`seed avatar ${id} is not in the manifest`);

// References and graph.
for (const post of seed.posts) {
  if (!userIds.has(post.userId)) fail(`post ${post.id} has unknown author ${post.userId}`);
  if (post.images && post.ratio === undefined) fail(`photo post ${post.id} has no ratio`);
}
for (const comment of comments) {
  if (!userIds.has(comment.userId)) fail(`comment ${comment.id} has unknown user ${comment.userId}`);
  if (!postById.has(comment.postId)) fail(`comment ${comment.id} has unknown post ${comment.postId}`);
  if (comment.parentId && !(seed.replies[comment.postId] || []).some((r) => r.id === comment.parentId)) {
    fail(`comment ${comment.id} has unknown parent ${comment.parentId}`);
  }
}
for (const chat of seed.chats) {
  if (!userIds.has(chat.userId)) fail(`chat ${chat.id} has unknown user ${chat.userId}`);
}
for (const message of messages) {
  if (!['me', 'them'].includes(message.from)) fail(`message ${message.id} has bad sender`);
  if (!seed.chats.some((c) => c.id === message.chatId)) fail(`message ${message.id} has unknown chat`);
}
for (const [a, list] of Object.entries(seed.follows)) {
  if (!userIds.has(a)) fail(`follow source ${a} is unknown`);
  if (new Set(list).size !== list.length) fail(`duplicate follows for ${a}`);
  for (const b of list) {
    if (!userIds.has(b)) fail(`follow target ${b} is unknown`);
    if (a === b) fail(`self-follow ${a}`);
  }
}
function followersOf(id) {
  return Object.entries(seed.follows).filter(([, list]) => list.includes(id)).map(([a]) => a);
}
count('me follows', seed.follows.me?.length || 0, 22);
count('me followers', followersOf('me').length, 20);
for (const quiet of quietProfiles) {
  const f = followersOf(quiet.id).length;
  if (f < 2 || f > 5) fail(`quiet profile ${quiet.id} has ${f} followers`);
  if ((seed.follows[quiet.id] || []).length < 2) fail(`quiet profile ${quiet.id} follows too few people`);
}

// No romantic or hostile chat content.
const badChat = /(\bi love you\b|\blove you\b|\bwine\b|\bkiss\b|\bdating\b|stop messaging|blocking this number)/i;
for (const message of messages) {
  if (badChat.test(message.text)) fail(`romantic or hostile chat line: ${message.text}`);
}

// No internal seed fields left in client state.
for (const post of seed.posts) if ('m' in post) fail(`post ${post.id} leaked m`);
for (const chat of seed.chats) if ('lastReadM' in chat) fail(`chat ${chat.id} leaked lastReadM`);
for (const comment of comments) if ('m' in comment) fail('comment leaked m');
for (const list of Object.values(seed.messages)) for (const message of list) if ('m' in message || 'chatId' in message) fail('message leaked m/chatId');

// App pipeline constants.
const app = read('scripts/app.js');
for (const needle of [
  "const MAX_UPLOAD_BYTES = 30 * 1024 * 1024;",
  "const MAX_UPLOAD_PIXELS = 50 * 1000 * 1000;",
  "bakeCrop(im, ratioCss, targetW, targetH)",
  "bakeCrop(pendingAvatar, '1 / 1', 512, 512)"
]) {
  if (!app.includes(needle)) fail(`app.js missing ${needle}`);
}
for (const bad of ['-400.avif', '-800.avif', 'demo/media/photos/av-']) {
  if (app.includes(bad)) fail(`app.js still references ${bad}`);
}
if (!app.includes('demo/media/avatars/${esc(u.avatar.a)}.avif')) fail('av() is missing avatar.a support');
if (!app.includes('const FINAL_DIMS =')) fail('app.js is missing the final dimension table');
if (!app.includes('version: 3,')) fail('app.js is missing state version 3');
if (!app.includes('scripts/workers/avif.js')) fail('app.js is missing the AVIF worker');
if (!app.includes('tagSrgbAvif')) fail('app.js is missing the sRGB tag fix');
for (const file of ['scripts/workers/avif.js', 'scripts/vendor/avif/encoder.js', 'scripts/vendor/avif/encoder-data.js', 'licenses/avif-LICENSE.txt']) {
  if (!exists(file)) fail(`missing encoder file ${file}`);
}
for (const bad of ['wasm_avif.js', 'wasm_avif_b64.js', 'licenses/avif-LICENSE.txt\'']) {
  if (app.includes(bad)) fail(`app.js still references old encoder ${bad}`);
}

// Version and service worker coherence.
const appVersion = app.match(/const APP_VERSION = '([^']+)';/)?.[1];
if (!appVersion) fail('app.js has no APP_VERSION');
if (!read('index.html').includes(`<span data-version>V${appVersion}</span>`)) fail('index.html version does not match APP_VERSION');
if (!read('README.md').includes(`- Version: ${appVersion}`)) fail('README version does not match APP_VERSION');
if (!read('CHANGELOG.md').startsWith(`# Changelog\n\n## ${appVersion}`)) fail('CHANGELOG version does not match APP_VERSION');
const sw = read('sw.js');
if (!sw.includes(`const CACHE = 'vesparia-${appVersion}';`)) fail('service worker cache does not match APP_VERSION');
const core = [...sw.matchAll(/'([^']+)'/g)].map((m) => m[1]).filter((p) => p.startsWith('./'));
for (const file of core) {
  if (file !== './' && !exists(file.slice(2))) fail(`service worker core path missing: ${file}`);
}
for (const file of avatarFiles) {
  if (!core.includes(`./demo/media/avatars/${file}`)) fail(`avatar is not pre-cached: ${file}`);
}
if (core.some((file) => file.startsWith('./demo/media/photos/'))) fail('service worker pre-caches seed photos');

for (const note of notes) console.log(`ok  ${note}`);
if (failures.length) {
  for (const message of failures) console.error(`FAIL ${message}`);
  process.exit(1);
}
console.log('seed and assets valid');
