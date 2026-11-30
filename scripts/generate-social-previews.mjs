// Run from the repository root: node scripts/generate-social-previews.mjs
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";

const asset = async (path, mime) =>
  `data:${mime};base64,${(await readFile(new URL(path, import.meta.url))).toString("base64")}`;
const [urbanist, lora, portrait] = await Promise.all([
  asset("../public/fonts/Urbanist/Urbanist-VariableFont_wght.ttf", "font/ttf"),
  asset("../public/fonts/Lora/Lora-VariableFont_wght.ttf", "font/ttf"),
  asset("../public/images/hero/renaud-hero-desktop.jpg", "image/jpeg"),
]);
const copy = {
  en: {
    title: "Senior Software Engineer",
    scope: "Web Applications &amp; Product",
    tagline: "Front-end, APIs &amp; backend · UX &amp; accessibility",
  },
  fr: {
    title: "Ingénieur logiciel senior",
    scope: "Applications web &amp; Produit",
    tagline: "Front-end, API &amp; backend · UX &amp; accessibilité",
  },
};

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const [locale, text] of Object.entries(copy)) {
    await page.setContent(`<!doctype html>
<html lang="${locale}"><head><meta charset="utf-8"><style>
  @font-face { font-family: Urbanist; src: url("${urbanist}"); font-weight: 100 900; }
  @font-face { font-family: Lora; src: url("${lora}"); font-weight: 100 900; }
  * { box-sizing: border-box; }
  body {
    margin: 0; width: 1200px; height: 630px;
    background: oklch(0.18 0.01 85); color: oklch(0.98 0.0105 85);
    font-family: Urbanist, sans-serif;
    background-image:
      radial-gradient(ellipse at center, oklch(0.18 0.01 85), transparent),
      linear-gradient(oklch(0.30 0.01 85 / 35%) 1px, transparent 1px),
      linear-gradient(90deg, oklch(0.30 0.01 85 / 35%) 1px, transparent 1px);
    background-size: 100% 100%, 48px 48px, 48px 48px;
  }
  main { height: 100%; padding: 72px 76px; display: grid; grid-template-columns: 1fr 280px; gap: 48px; align-items: center; }
  h1 { font-family: Lora, serif; font-size: 56px; line-height: 1.15; font-weight: 500; margin: 0 0 32px; }
  .title { font-size: 30px; line-height: 1.35; font-weight: 600; margin: 0; }
  .scope { font-size: 30px; line-height: 1.35; font-weight: 600; color: oklch(0.75 0.13 70); margin: 4px 0 28px; }
  .tagline { font-size: 25px; line-height: 1.5; color: oklch(0.84 0.01 85); margin: 0; max-width: 630px; }
  .address { font-size: 21px; color: oklch(0.84 0.01 85); margin: 46px 0 0; }
  img { width: 280px; height: 352px; object-fit: cover; border-radius: 20px; }
</style></head><body><main>
  <div class="copy">
    <h1>Renaud Lapoële</h1>
    <p class="title">${text.title}</p>
    <p class="scope">${text.scope}</p>
    <p class="tagline">${text.tagline}</p>
    <p class="address">renaudlapoele.me</p>
  </div>
  <img src="${portrait}" alt="Renaud Lapoële">
</main></body></html>`);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map(img => img.decode()));
      if (document.documentElement.scrollWidth > 1200 || document.documentElement.scrollHeight > 630) {
        throw new Error("Social preview overflows its 1200 × 630 canvas");
      }
      for (const element of document.querySelectorAll(".copy > *, img")) {
        const box = element.getBoundingClientRect();
        if (box.left < 0 || box.top < 0 || box.right > 1200 || box.bottom > 630) {
          throw new Error("Social preview content is clipped");
        }
      }
    });
    const path = new URL(`../public/images/og/og-image-renaud-lapoele-${locale}.jpg`, import.meta.url);
    await page.screenshot({ path: path.pathname, type: "jpeg", quality: 95 });
    console.log(`Generated ${locale} social preview (1200 × 630)`);
  }
} finally {
  await browser.close();
}
