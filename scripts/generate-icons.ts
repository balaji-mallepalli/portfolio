import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

// Generates the favicon, Apple touch icon and social share image into app/, where Next.js picks
// them up automatically (icon.svg, apple-icon.png, opengraph-image.jpg). Run it again after
// changing the hero photo or the car still.

const OG = { width: 1200, height: 630 };
const CAR_W = 440;

/** One line of text in a bundled font file, as a transparent PNG. */
function text(content: string, font: string, fontfile: string, color: string) {
  return sharp({
    text: {
      text: `<span foreground="${color}">${content}</span>`,
      font,
      fontfile,
      rgba: true,
      dpi: 72,
    },
  })
    .png()
    .toBuffer();
}

async function shareImage() {
  // libvips/Pango can't read the site's web font files (WOFF2, a variable width, or these WOFFs)
  // and falls back to a system font without warning. So it uses TTF copies in scripts/fonts/,
  // made with fontTools from the @fontsource packages and renamed so Pango can find them:
  // Archivo at wdth 125, wght 800, italic (via the instancer) and Titillium Web SemiBold and
  // Regular. Both fonts are under the SIL Open Font License.
  const name = await text('Balaji Mallepalli', 'Archivo Expanded ExtraBold Italic 80', 'scripts/fonts/archivo-expanded-extrabold-italic.ttf', '#ecedef');
  const role = await text('AI/ML engineer and full-stack developer', 'Titillium Web SemiBold 38', 'scripts/fonts/titillium-web-semibold.ttf', '#a3a6ad');
  const school = await text('B.Tech CSE (AI &amp; ML), SRM University AP', 'Titillium Web 27', 'scripts/fonts/titillium-web-regular.ttf', '#80848c');
  const car = await sharp('public/images/car-still.webp').resize({ width: CAR_W }).png().toBuffer();

  // Darkens the left side for the text, as the hero overlay does
  const fade = `<svg xmlns="http://www.w3.org/2000/svg" width="${OG.width}" height="${OG.height}">
    <defs><linearGradient id="f" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#0b0c0e" stop-opacity="0.94"/>
      <stop offset="0.45" stop-color="#0b0c0e" stop-opacity="0.72"/>
      <stop offset="0.75" stop-color="#0b0c0e" stop-opacity="0.15"/>
    </linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#f)"/>
    <rect x="80" y="170" width="72" height="6" fill="#e10600"/>
  </svg>`;

  await sharp('public/track-bg.jpg')
    .resize(OG.width, OG.height, { fit: 'cover' })
    .composite([
      { input: Buffer.from(fade), left: 0, top: 0 },
      // The car parked on the asphalt to the right, as in the hero
      { input: car, left: OG.width - CAR_W - 40, top: 330 },
      { input: name, left: 78, top: 206 },
      { input: role, left: 82, top: 306 },
      { input: school, left: 82, top: 358 },
    ])
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile('app/opengraph-image.jpg');
}

const ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="12" fill="#080808"/>
  <rect x="0" y="54" width="64" height="10" fill="#00ff66"/>
  <text x="29" y="44" text-anchor="middle" font-family="Consolas, 'JetBrains Mono', monospace" font-weight="700" font-size="40" fill="#ffffff">B</text>
  <rect x="45" y="36" width="8" height="8" fill="#e10600"/>
</svg>
`;

async function main() {
  await writeFile('app/icon.svg', ICON_SVG);
  await sharp(Buffer.from(ICON_SVG)).resize(180, 180).png().toFile('app/apple-icon.png');
  await shareImage();

  console.log('Wrote app/icon.svg, app/apple-icon.png, app/opengraph-image.jpg');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
