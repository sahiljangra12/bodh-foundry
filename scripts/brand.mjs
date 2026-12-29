// Draws every brand asset from one definition of the mark. Run: node scripts/brand.mjs
import fs from 'node:fs'; import sharp from 'sharp';
const D = 'public/branding/'; fs.mkdirSync(D, { recursive: true });
// An open book whose two pages lift a flame: four facets of light on a shared spine.
const mark = (a, b, c, d) => `<path fill="${a}" d="M31 57 6 45.5V22l25 11.5z"/><path fill="${b}" d="M33 57l25-11.5V22L33 33.5z"/><path fill="${c}" d="M31 5.5 20 20.8l11 9.4z"/><path fill="${d}" d="M33 5.5 44 20.8l-11 9.4z"/>`;
const word = (c, x = 80, s = 30) => `<text x="${x}" y="42" font-family="Hanken Grotesk, Helvetica Neue, Arial, sans-serif" font-size="${s}" font-weight="600" letter-spacing="-.6" fill="${c}">BodhFoundry</text>`;
const G = ['#E1BA72', '#B98B3C', '#FFD99A', '#F9AB45'], L = ['#A67716', '#7A560A', '#D9A441', '#B97A12'];
const w = (f, vb, body, extra = '') => fs.writeFileSync(D + f, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="BodhFoundry"${extra}>${body}</svg>\n`);
w('symbol.svg', '0 0 64 64', mark(...G)); w('symbol-light.svg', '0 0 64 64', mark(...L));
w('symbol-mono.svg', '0 0 64 64', mark('currentColor', 'currentColor', 'currentColor', 'currentColor'));
w('wordmark-dark.svg', '0 0 262 64', mark(...G) + word('#F5F4F0')); w('wordmark-light.svg', '0 0 262 64', mark(...L) + word('#17191D'));
w('logo-dark.svg', '0 0 360 130', `<rect width="360" height="130" fill="#090A0D"/><g transform="translate(30 25)">${mark(...G)}${word('#F5F4F0')}<text x="81" y="66" font-family="Hanken Grotesk, Arial, sans-serif" font-size="11.5" fill="#AEB1BB">Where human intelligence is forged.</text></g>`);
w('logo-light.svg', '0 0 360 130', `<rect width="360" height="130" fill="#FAF9F6"/><g transform="translate(30 25)">${mark(...L)}${word('#17191D')}<text x="81" y="66" font-family="Hanken Grotesk, Arial, sans-serif" font-size="11.5" fill="#565D69">Where human intelligence is forged.</text></g>`);
const icon = r => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="${r}" fill="#111318"/><g transform="translate(16 15)">${mark(...G)}</g></svg>`;
fs.writeFileSync('public/favicon.svg', icon(20) + '\n');
for (const [f, s, r] of [['app-icon-512.png', 512, 0], ['app-icon-192.png', 192, 0], ['social-profile.png', 800, 0]]) await sharp(Buffer.from(icon(r)), { density: 600 }).resize(s).png().toFile(D + f);
await sharp(Buffer.from(icon(0)), { density: 300 }).resize(180).png().toFile('public/apple-touch-icon.png');
console.log(fs.readdirSync(D).join(' '));
