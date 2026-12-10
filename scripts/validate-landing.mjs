import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const has = (value, message = value) => assert.ok(html.toLowerCase().includes(value.toLowerCase()), `Missing: ${message}`);
const lacks = (value, message = value) => assert.ok(!html.toLowerCase().includes(value.toLowerCase()), `Should not include: ${message}`);

// Launch status: labels are allowed, but never claim live activity or invented figures.
for (const value of ['data-k=', 'Live now']) {
  lacks(value, 'zero/live counters');
}
const statValues = [...html.matchAll(/<span class="num">([^<]*)<\/span>/g)].map((match) => match[1].trim());
assert.equal(statValues.length, 3, 'Expected the three pre-launch statistics placeholders');
assert.ok(statValues.every((value) => value === '—'), 'Pre-launch statistics must remain placeholders, not invented figures');
has('Pre-launch', 'explicit pre-launch state');
has('Public ad delivery', 'current ad-delivery availability');
has('publisher payouts are not open yet', 'current payout availability');

// Revenue: use percentage points and a clearly-labelled illustrative benchmark.
has('65% vs 50%: 15 percentage points more.');
has('Illustrative 50% split');
has('Ads+ intended 65%');
has('30% above the illustrative 50% share');
has('before the user/platform split');
has('not a view count, CPM quote or earnings promise');
lacks('15% more in your pocket');
lacks('Others share 50%');
lacks('Typical (50%)');

// Privacy: describe the actual source-reviewed behaviour, not an absolute denial.
has('Does Ads+ read my chats?');
has('does not send your AI prompts or AI responses to its API');
has('compares the latest user-message text locally in your browser');
has('that text is not sent to Ads+ or used for ad targeting');
has('not a completed live network audit');

// Permissions and site scope.
has('Extension storage');
has('ChatGPT, Claude and Gemini site access');
has('Ads+ API access');
has('does not request browsing history, tabs or broad all-sites access');
has('chatgpt.com');
has('claude.ai');
has('gemini.google.com');

// Funnel: the advertiser CTA is in the page body, not only the footer.
has('id="advertisers"');
has('Open Advertiser Studio');
assert.ok(
  html.indexOf('id="advertisers"') < html.indexOf('id="how"'),
  'Advertiser section should appear near the top of the page'
);
has('Install Ads+ free');
has('Open rewards dashboard');
has('The rewards dashboard is a web app');

// 5-second qualification rule and payout facts.
has('5 cumulative seconds');
has('foreground tab');
has('on screen');
has('₹20');
has('30-day hold');
has('payouts are not open yet');

// Real customer objections are answered with native accessible disclosures.
for (const question of [
  'Is Ads+ free to install?',
  'Does Ads+ read or upload my prompts and AI replies?',
  'Which permissions does the extension need?',
  'When does an ad count as a verified impression?',
  'When can I withdraw my rewards? Is there a minimum?',
  'Which browsers can I use?',
  'Will Ads+ slow down my browser?',
  'If I uninstall Ads+, is my account data deleted?',
  'What exactly does the 65% share mean?',
  'Can my business advertise with Ads+?'
]) has(question);
assert.ok((html.match(/<details>/g) || []).length >= 10, 'FAQ should use native disclosure elements');
assert.ok((html.match(/<summary>/g) || []).length >= 10, 'FAQ questions must be native summary controls');

// Feedback and final conversion endpoint.
has('Tap to rate Ads+');
has('aria-pressed="false"');
has('Email address for a reply (optional)');
const feedbackIndex = html.indexOf('<section class="wrap sec" id="feedback">');
const finalCtaIndex = html.indexOf('<section class="wrap sec final-cta">');
assert.ok(feedbackIndex >= 0 && finalCtaIndex > feedbackIndex, 'Final install CTA must follow feedback');
has('Try Ads+ — free to install.');

// Mobile/accessibility improvements.
has('<details class="mobile-menu">');
has('aria-label="Open navigation menu"');
has('@media(min-width:860px){.mobile-menu{display:none}');
has('touch-action:pan-y');
has('.cmp input[type=range]::-webkit-slider-thumb{width:26px;height:26px}');
has('.cmp input[type=range]::-moz-range-thumb{width:26px;height:26px}');
has('button:focus-visible');

// Branding and legal transparency: never fabricate the legal operator.
has('Ads+ — Powered by KRISHN');
has('brand attribution only');
has('not a claim of company incorporation or trademark registration');
lacks('KRISHN Pvt Ltd');
has('18+ only');
has('Applicable legal framework:</strong> India');
has("Grievance Officer's name and monitored contact");
has('have not yet been published');
has('contact@adsplusprof.me');
has('ChatGPT, Claude and Gemini are trademarks of their respective owners. Ads+ is not affiliated with or endorsed by them.');

// SEO and public page hygiene.
has('<meta name="description"');
has('<link rel="icon" type="image/png" href="https://adsplusprof.me/public/logo.png">');
has('<meta property="og:image" content="https://adsplusprof.me/public/logo.png">');
has('<meta name="twitter:image" content="https://adsplusprof.me/public/logo.png">');
has('<meta name="twitter:card" content="summary_large_image">');
lacks('adsbygoogle.js', 'unused AdSense loader');
for (const tracker of ['googletagmanager.com', 'google-analytics.com', 'clarity.ms', 'hotjar.com', 'mixpanel.com', 'posthog.com']) {
  lacks(tracker, 'unnecessary third-party analytics loader');
}

console.log('PASS: Ads+ landing-page trust, conversion, privacy and responsive-copy checks');
