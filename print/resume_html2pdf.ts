import { readdir, stat } from "node:fs/promises";
import { basename, dirname, extname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";

const inputPath = resolve(process.argv[2] ?? process.cwd());
const productionDate = new Date();
const productionDateSuffix = productionDate
  .toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Europe/Paris"
  })
  .replaceAll(" ", "-");

function getOutputPdfPath(sourceHtmlPath: string) {
  const sourceHtmlBaseName = basename(sourceHtmlPath, extname(sourceHtmlPath));

  return join(
    dirname(sourceHtmlPath),
    `${sourceHtmlBaseName}_${productionDateSuffix}.pdf`
  );
}

async function getSourceHtmlPaths(path: string) {
  const pathStats = await stat(path);

  if (pathStats.isFile()) {
    if (extname(path).toLowerCase() !== ".html") {
      throw new Error(`Expected an HTML file, received: ${path}`);
    }

    return [path];
  }

  if (!pathStats.isDirectory()) {
    throw new Error(`Expected an HTML file or directory, received: ${path}`);
  }

  const directoryEntries = await readdir(path, { withFileTypes: true });

  return directoryEntries
    .filter((entry) => entry.isFile() &&
      extname(entry.name).toLowerCase() === ".html" &&
      !entry.name.toLowerCase().includes(".backup-"))
    .map((entry) => join(path, entry.name))
    .sort();
}

const sourceHtmlPaths = await getSourceHtmlPaths(inputPath);

if (sourceHtmlPaths.length === 0) {
  throw new Error(`No HTML files found in: ${inputPath}`);
}

const browser = await chromium.launch();

const requiredFonts = [
  "400 10pt Poppins",
  "500 10pt Poppins",
  "600 10pt Poppins",
  "700 10pt Poppins"
];

async function waitForRequiredFonts(page: import("playwright").Page) {
  const unavailableFonts = await page.evaluate(async (fonts) => {
    await document.fonts.ready;
    const loadedFaces = await Promise.all(
      fonts.map((font) => document.fonts.load(font, "Renaud Lapoële"))
    );

    // check() alone can succeed for an undeclared font via system fallback.
    return fonts.filter((font, index) =>
      loadedFaces[index]?.length === 0 ||
      !document.fonts.check(font, "Renaud Lapoële")
    );
  }, requiredFonts);

  if (unavailableFonts.length > 0) {
    throw new Error(
      `Unable to load required PDF fonts: ${unavailableFonts.join(", ")}`
    );
  }
}

async function waitForImages(page: import("playwright").Page) {
  const failedImages = await page.evaluate(async () => {
    const images = Array.from(document.images);
    const decoded = await Promise.allSettled(images.map((image) => image.decode()));

    return images
      .filter((image, index) => decoded[index]?.status === "rejected" ||
        image.naturalWidth === 0 || image.naturalHeight === 0)
      .map((image) => image.getAttribute("src") ?? "(missing src)");
  });

  if (failedImages.length > 0) {
    throw new Error(`Unable to load PDF images: ${failedImages.join(", ")}`);
  }
}

async function preparePdf(page: import("playwright").Page) {
  // Keep the HTML's single-column order; expose contact URLs to text parsers.
  await page.evaluate(() => {
    const contactLinks = document.querySelectorAll<HTMLAnchorElement>(
      ".contact-section a"
    );

    for (const link of contactLinks) {
      const href = link.href;

      if (href.startsWith("mailto:")) {
        link.textContent = href.slice("mailto:".length);
      } else if (href.includes("linkedin.com")) {
        const url = new URL(href);
        const displayUrl = `${url.hostname.replace(/^www\./, "")}${decodeURI(url.pathname)}`;
        link.textContent = `LinkedIn: ${displayUrl}`;
      } else if (href.includes("github.com")) {
        const url = new URL(href);
        const displayUrl = `${url.hostname.replace(/^www\./, "")}${decodeURI(url.pathname)}`;
        link.textContent = `GitHub: ${displayUrl}`;
      }
    }
  });

  await page.addStyleTag({ content: `
    /* Decorative icon-font glyphs must not become extracted contact text. */
    .icon[aria-hidden="true"] { display: none !important; }
    html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  ` });
}

try {
  for (const sourceHtmlPath of sourceHtmlPaths) {
    const page = await browser.newPage();

    try {
      await page.emulateMedia({ media: "print" });
      await page.goto(pathToFileURL(sourceHtmlPath).href, { waitUntil: "load" });
      await preparePdf(page);
      await waitForRequiredFonts(page);
      await waitForImages(page);

      const outputPath = getOutputPdfPath(sourceHtmlPath);

      await page.pdf({
        path: outputPath,
        format: "A4",
        preferCSSPageSize: true,
        printBackground: false,
        displayHeaderFooter: false,
        tagged: true,
        outline: true
      });

      console.log(`Generated PDF: ${outputPath}`);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
