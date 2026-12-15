// Fabrique public/og/default.png : carte neutre PROVISOIRE (nom et métier du site, rien d'autre).
// À remplacer par une image validée par Wesley. Usage : node scripts/make-og-default.mjs
import sharp from 'sharp';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0b0c0e"/>
  <rect x="60" y="60" width="1080" height="510" rx="28" fill="#15171b" stroke="#2a2d34" stroke-width="2"/>
  <rect x="110" y="250" width="72" height="6" rx="3" fill="#F5B544"/>
  <text x="110" y="340" font-family="Segoe UI, Arial, sans-serif" font-size="84" font-weight="700" fill="#f4f4f5">Wesley Domingo</text>
  <text x="110" y="410" font-family="Segoe UI, Arial, sans-serif" font-size="40" fill="#a1a1aa">Python and Django backend developer</text>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile('public/og/default.png');
