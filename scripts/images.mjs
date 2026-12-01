// One-off image pipeline for the demo: crops client photos and writes AVIF + WebP widths to public/img.
// Usage: node scripts/images.mjs <folder with source jpg>
import sharp from 'sharp';
import path from 'node:path';
const src = process.argv[2];
const out = path.resolve('public/img');
const jobs = [
  { file: 'PE8A2222-scaled.jpg', name: 'hero-wide', crop: { left: 0, top: 300, width: 2560, height: 1097 }, widths: [640, 1280, 1920, 2560] },
  { file: 'PE8A2222-scaled.jpg', name: 'hero-tall', crop: { left: 0, top: 360, width: 1080, height: 1347 }, widths: [480, 800, 1080] },
  { file: 'IMG_0312-scaled.jpg', name: 'town', crop: null, widths: [640, 1000, 1400] },
  { file: 'ProMisto_5023.jpg', name: 'progress-5023', crop: { left: 46, top: 0, width: 1407, height: 938 }, widths: [480, 800, 1200] },
  { file: 'ProMisto_4958.jpg', name: 'progress-4958', crop: { left: 46, top: 0, width: 1407, height: 938 }, widths: [480, 800, 1200] },
  { file: 'ProMisto_5750.jpg', name: 'progress-5750', crop: { left: 46, top: 0, width: 1407, height: 938 }, widths: [480, 800, 1200] },
  { file: 'Promisto-BUSINESS-OLIMP-AWARDS.jpg', name: 'award', crop: null, widths: [240, 480] },
];
for (const j of jobs) {
  for (const w of j.widths) {
    let img = sharp(path.join(src, j.file)).rotate();
    if (j.crop) img = img.extract(j.crop);
    img = img.resize({ width: w });
    const buf = await img.toBuffer({ resolveWithObject: true });
    await sharp(buf.data).webp({ quality: 74 }).toFile(path.join(out, `${j.name}-${w}.webp`));
    await sharp(buf.data).avif({ quality: 52 }).toFile(path.join(out, `${j.name}-${w}.avif`));
    console.log(j.name, w, buf.info.width + 'x' + buf.info.height);
  }
}
