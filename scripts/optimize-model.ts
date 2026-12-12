import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, weld, textureCompress, meshopt } from '@gltf-transform/functions';
import { MeshoptEncoder } from 'meshoptimizer';
import sharp from 'sharp';

// Source: the original 2k model kept outside the app folder.
// Output: a web-sized copy (1024px WebP textures + meshopt-compressed geometry).
// The loader in components/canvas/Car.tsx registers MeshoptDecoder to read it.
const INPUT = '../formula 1/uploads_files_6149127_mclaren_mp45_2k.glb';
const OUTPUT = './public/models/mclaren_mp45_web.glb';

async function main() {
  await MeshoptEncoder.ready;

  const io = new NodeIO()
    .registerExtensions(ALL_EXTENSIONS)
    .registerDependencies({ 'meshopt.encoder': MeshoptEncoder });

  console.log(`Reading ${INPUT}`);
  const doc = await io.read(INPUT);

  await doc.transform(
    dedup(),
    prune(),
    weld(),
    textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [1024, 1024], quality: 80 }),
    meshopt({ encoder: MeshoptEncoder, level: 'medium' }),
  );

  await io.write(OUTPUT, doc);
  console.log(`Wrote ${OUTPUT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
