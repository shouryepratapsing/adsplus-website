import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const normalized = html.toLowerCase();
const has = (value, message = value) =>
  assert.ok(normalized.includes(value.toLowerCase()), `Missing: ${message}`);

// Core page identity and canonical URL.
has('<title>Ads+ | AI Ads &amp; Earn While AI Thinks</title>');
has('<meta name="description"');
has('<link rel="canonical" href="https://adsplusprof.me/">');

// Google favicon and Apple touch icon must point to the checked-in logo.
const logoPath = fileURLToPath(new URL('../public/logo.png', import.meta.url));
assert.ok(existsSync(logoPath), 'Missing public/logo.png');
assert.ok(readFileSync(logoPath).length > 0, 'public/logo.png must not be empty');
has('<link rel="icon" type="image/png" href="https://adsplusprof.me/public/logo.png">');
has('<link rel="apple-touch-icon" href="https://adsplusprof.me/public/logo.png">');

// WhatsApp / Open Graph preview.
for (const tag of [
  '<meta property="og:type" content="website">',
  '<meta property="og:site_name" content="Ads+">',
  '<meta property="og:url" content="https://adsplusprof.me/">',
  '<meta property="og:title" content="Earn While AI Thinks | Ads+ Browser Extension">',
  '<meta property="og:description"',
  '<meta property="og:image" content="https://adsplusprof.me/public/logo.png">',
  '<meta property="og:image:secure_url" content="https://adsplusprof.me/public/logo.png">',
  '<meta property="og:image:type" content="image/png">',
  '<meta property="og:image:width" content="930">',
  '<meta property="og:image:height" content="929">',
  '<meta property="og:image:alt" content="Ads+ logo">'
]) has(tag);

// Large social preview and structured organization logo.
for (const tag of [
  '<meta name="twitter:card" content="summary_large_image">',
  '<meta name="twitter:image" content="https://adsplusprof.me/public/logo.png">',
  '<meta name="twitter:image:alt" content="Ads+ logo">',
  '"logo": "https://adsplusprof.me/public/logo.png"'
]) has(tag);

assert.ok(!normalized.includes('adsbygoogle.js'), 'Unexpected AdSense loader');
console.log('PASS: Ads+ title, description, favicon, Open Graph, Twitter card and logo asset checks');
