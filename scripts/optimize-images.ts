import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

// Turns real project screenshots into web images for the project cards.
// Put one screenshot per project in ../images/screenshots/<project id>.png (or .jpg), using the
// ids from content/projects.ts, run `npm run optimize:images`, then set that project's
// `thumbnail` to '/images/projects/<id>.webp'.

const sourceDir = path.join(__dirname, '../../images/screenshots');
const targetDir = path.join(__dirname, '../public/images/projects');

async function main() {
  if (!fs.existsSync(sourceDir)) {
    console.log(`No screenshots folder at ${sourceDir}; nothing to do.`);
    return;
  }
  fs.mkdirSync(targetDir, { recursive: true });

  for (const file of fs.readdirSync(sourceDir)) {
    const ext = path.extname(file).toLowerCase();
    if (!['.png', '.jpg', '.jpeg', '.webp'].includes(ext)) continue;
    const id = path.basename(file, ext);
    const out = path.join(targetDir, `${id}.webp`);
    await sharp(path.join(sourceDir, file))
      .resize({ width: 1200, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(out);
    console.log(`${file} -> public/images/projects/${id}.webp`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
