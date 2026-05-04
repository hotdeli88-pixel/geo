const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function run(command, args, cwd) {
  return execFileSync(command, args, {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"]
  });
}

function pngSize(file) {
  const buffer = fs.readFileSync(file);
  if (buffer.toString("ascii", 1, 4) !== "PNG") throw new Error(`Not a PNG: ${file}`);
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20)
  };
}

function pdfPageSize(pdfPath) {
  const info = run("pdfinfo", [pdfPath], path.dirname(pdfPath));
  const match = info.match(/Page size:\s+([\d.]+)\s+x\s+([\d.]+)\s+pts/);
  if (!match) throw new Error("Could not read PDF page size.");
  return {
    widthPt: Number(match[1]),
    heightPt: Number(match[2])
  };
}

function renderTex({ tex, id, variant, workRoot, renderRoot, renderUrlBase, dpi = 180 }) {
  const workDir = path.join(workRoot, `${id}-${variant}`);
  ensureDir(workDir);
  ensureDir(renderRoot);
  const texPath = path.join(workDir, "document.tex");
  fs.writeFileSync(texPath, tex, "utf8");
  try {
    run("latexmk", ["-pdf", "-interaction=nonstopmode", "-halt-on-error", "document.tex"], workDir);
  } catch (error) {
    const stderr = error.stderr ? String(error.stderr) : "";
    const stdout = error.stdout ? String(error.stdout) : "";
    throw new Error(`LaTeX compile failed for ${variant}.\n${stdout}\n${stderr}`.trim());
  }

  const pdfPath = path.join(workDir, "document.pdf");
  const page = pdfPageSize(pdfPath);
  const renderBase = path.join(renderRoot, `${id}-${variant}`);
  run("pdftoppm", ["-png", "-r", String(dpi), pdfPath, renderBase], workDir);
  const pngPath = `${renderBase}-1.png`;
  const size = pngSize(pngPath);
  return {
    texPath,
    pdfPath,
    pngPath,
    imageUrl: `${renderUrlBase}/${path.basename(pngPath)}?v=${Date.now()}`,
    page: {
      ...page,
      widthPx: size.width,
      heightPx: size.height,
      dpi
    }
  };
}

function extractWordBoxes(pdfPath) {
  const html = run("pdftotext", ["-bbox", pdfPath, "-"], path.dirname(pdfPath));
  const words = [];
  const re = /<word\s+xMin="([^"]+)"\s+yMin="([^"]+)"\s+xMax="([^"]+)"\s+yMax="([^"]+)">([\s\S]*?)<\/word>/g;
  let match;
  while ((match = re.exec(html)) !== null) {
    const text = match[5]
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&amp;/g, "&")
      .trim();
    if (!text) continue;
    words.push({
      xMin: Number(match[1]),
      yMin: Number(match[2]),
      xMax: Number(match[3]),
      yMax: Number(match[4]),
      text
    });
  }
  return words;
}

module.exports = {
  renderTex,
  extractWordBoxes,
  ensureDir
};
