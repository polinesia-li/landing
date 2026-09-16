/**
 * Подготовка изображений: конвертация в webp и нарезка вариантов под srcset.
 *
 * Рантайм картинки не обрабатывает — @nuxt/image убран вместе с ipx и sharp,
 * потому что их нативные зависимости ломали деплой на PaaS. Всё, что отдаётся
 * браузеру, готовится заранее этим скриптом.
 *
 *   node scripts/images.mjs            — пересобрать всё
 *   node scripts/images.mjs --dry-run  — показать, что будет сделано
 *
 * Исходники в jpg/png после конвертации удаляются: их версии лежат в git.
 */
import { readdir, stat, unlink } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const DRY = process.argv.includes("--dry-run");

/** Ниже этого качества на фотографиях появляются заметные артефакты. */
const QUALITY = 82;

/** Каталоги, где всё переводится в webp «как есть». */
const CONVERT = [
  // Десктопные карточки галереи приходят с камеры по 2000-2700px —
  // в четырёхколоночной сетке столько не нужно даже на retina.
  { dir: "public/images/galery", maxWidth: 1600 },
  { dir: "public/images/models", maxWidth: null },
  { dir: "public/images/footer_slider", maxWidth: null },
  { dir: "public/images/work", maxWidth: null },
];

/** Картинка первого экрана: нарезается под srcset. */
const RESPONSIVE = {
  source: "public/images/kv.webp",
  widths: [640, 768, 1024, 1280, 1536, 2048],
  name: (width) => `public/images/kv-${width}.webp`,
};

const kb = (bytes) => `${Math.round(bytes / 1024)} КБ`;

async function convertDirectory({ dir, maxWidth }) {
  const entries = await readdir(dir).catch(() => []);
  const sources = entries.filter((name) => /\.(jpe?g|png)$/i.test(name));

  for (const name of sources) {
    const from = join(dir, name);
    const to = join(dir, name.replace(/\.(jpe?g|png)$/i, ".webp"));
    const before = (await stat(from)).size;
    const meta = await sharp(from).metadata();

    if (DRY) {
      console.info(`  ${name} → ${to} (${kb(before)})`);
      continue;
    }

    let pipeline = sharp(from);
    if (maxWidth && meta.width > maxWidth) {
      pipeline = pipeline.resize({ width: maxWidth });
    }
    await pipeline.webp({ quality: QUALITY }).toFile(to);
    await unlink(from);

    const after = (await stat(to)).size;
    console.info(
      `  ${name.padEnd(24)} ${kb(before).padStart(8)} → ${kb(after).padStart(7)}`,
    );
  }
}

async function buildResponsive({ source, widths, name }) {
  for (const width of widths) {
    const to = name(width);

    if (DRY) {
      console.info(`  ${to}`);
      continue;
    }

    await sharp(source)
      .resize({ width })
      .webp({ quality: QUALITY })
      .toFile(to);
    console.info(`  ${to.padEnd(32)} ${kb((await stat(to)).size).padStart(7)}`);
  }
}

console.info(DRY ? "Предпросмотр:" : "Конвертация в webp:");
for (const group of CONVERT) await convertDirectory(group);

console.info("\nВарианты картинки первого экрана:");
await buildResponsive(RESPONSIVE);
