import { readdir, writeFile, rename, unlink } from 'node:fs/promises';
import { URL, fileURLToPath } from 'node:url';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import process from 'node:process';
import { log, error } from 'node:console';
import sharp from 'sharp';
const dir = fileURLToPath(new URL('../public/photos/', import.meta.url));
for (const entry of await readdir(dir, { withFileTypes: true })) {
  if (
    !entry.isFile() ||
    !/\.(jpe?g|webp|png|avif|tiff?|gif)$/i.test(entry.name)
  )
    continue;
  const file = path.join(dir, entry.name),
    temp = file + '.' + randomUUID() + '.tmp';
  try {
    const meta = await sharp(file, { animated: true }).metadata();
    if ((meta.pages ?? 1) > 1) {
      log('Preserving animated image:', entry.name);
      continue;
    }
    const ext = path.extname(file).toLowerCase(),
      img = sharp(file).rotate().resize({
        width: 1600,
        height: 1600,
        fit: 'inside',
        withoutEnlargement: true,
      });
    if (ext === '.jpg' || ext === '.jpeg')
      img.jpeg({ quality: 83, mozjpeg: true });
    else if (ext === '.webp') img.webp({ quality: 82 });
    else if (ext === '.png') img.png({ palette: true, quality: 87 });
    else img.toFormat(meta.format);
    const bytes = await img.toBuffer();
    await writeFile(temp, bytes, { flag: 'wx' });
    await rename(temp, file);
    log('Optimized', entry.name);
  } catch (e) {
    await unlink(temp).catch(() => {});
    error(entry.name, e.message);
    process.exitCode = 1;
  }
}
