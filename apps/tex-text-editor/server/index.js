const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const { extractTextNodes, blankTextContent } = require("./texParser");
const { patchSource } = require("./texPatcher");
const { renderTex, extractWordBoxes, ensureDir } = require("./texCompile");
const { mapNodesToBoxes } = require("./sourceMap");

const APP_ROOT = path.resolve(__dirname, "..");
const REPO_ROOT = path.resolve(APP_ROOT, "../..");
const PUBLIC_ROOT = path.join(APP_ROOT, "public");
const OUTPUT_ROOT = path.join(APP_ROOT, "output");
const WORK_ROOT = path.join(OUTPUT_ROOT, "work");
const RENDER_ROOT = path.join(OUTPUT_ROOT, "renders");
const PORT = Number(process.env.PORT || 4173);

ensureDir(WORK_ROOT);
ensureDir(RENDER_ROOT);

const documents = new Map();

function sendJson(res, status, data) {
  const body = JSON.stringify(data, null, 2);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "content-length": Buffer.byteLength(body)
  });
  res.end(body);
}

function sendText(res, status, text, type = "text/plain; charset=utf-8") {
  res.writeHead(status, { "content-type": type });
  res.end(text);
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 10 * 1024 * 1024) {
        req.destroy();
        reject(new Error("Request body too large."));
      }
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });
    req.on("error", reject);
  });
}

function normalizeUserPath(input) {
  if (!input) return null;
  let value = String(input).trim().replace(/^"|"$/g, "");
  const driveMatch = value.match(/^([A-Za-z]):\\(.*)$/);
  if (driveMatch) {
    value = `/mnt/${driveMatch[1].toLowerCase()}/${driveMatch[2].replace(/\\/g, "/")}`;
  }
  const resolved = path.resolve(REPO_ROOT, value);
  if (!resolved.startsWith(REPO_ROOT)) {
    throw new Error("Only files inside the project workspace can be opened.");
  }
  return resolved;
}

function discoverSamples() {
  const candidates = [
    "test_figures/gratik-quadratic-k.tex",
    "test_figures/gratik-leader-arrow-tests/leader-arrow-tests.tex",
    "test_figures/fig1.tex",
    "test_figures/prob27.tex",
    "apps/tex-text-editor/samples/input.tex"
  ];
  return candidates
    .map((relative) => ({ relative, absolute: path.join(REPO_ROOT, relative) }))
    .filter((item) => fs.existsSync(item.absolute));
}

function renderDocument(source, docId) {
  const nodes = extractTextNodes(source);
  const full = renderTex({
    tex: source,
    id: docId,
    variant: "full",
    workRoot: WORK_ROOT,
    renderRoot: RENDER_ROOT,
    renderUrlBase: "/renders"
  });
  const textless = blankTextContent(source, nodes);
  const background = renderTex({
    tex: textless,
    id: docId,
    variant: "background",
    workRoot: WORK_ROOT,
    renderRoot: RENDER_ROOT,
    renderUrlBase: "/renders"
  });
  const words = extractWordBoxes(full.pdfPath);
  const mappedNodes = mapNodesToBoxes(nodes, words, background.page);
  return { nodes: mappedNodes, full, background, textless };
}

async function handleApi(req, res, url) {
  try {
    if (req.method === "GET" && url.pathname === "/api/samples") {
      sendJson(res, 200, { samples: discoverSamples() });
      return;
    }

    if (req.method === "POST" && url.pathname === "/api/load") {
      const body = await readJson(req);
      const sourcePath = normalizeUserPath(body.path);
      if (!sourcePath || !fs.existsSync(sourcePath)) throw new Error("TeX file not found.");
      const source = fs.readFileSync(sourcePath, "utf8");
      const docId = crypto.randomBytes(6).toString("hex");
      const rendered = renderDocument(source, docId);
      documents.set(docId, {
        id: docId,
        sourcePath,
        source,
        nodes: rendered.nodes,
        page: rendered.background.page,
        lastEditedSource: source
      });
      sendJson(res, 200, {
        id: docId,
        sourcePath,
        source,
        nodes: rendered.nodes,
        backgroundImage: rendered.background.imageUrl,
        fullImage: rendered.full.imageUrl,
        page: rendered.background.page
      });
      return;
    }

    if (req.method === "POST" && url.pathname === "/api/save") {
      const body = await readJson(req);
      const doc = documents.get(body.id);
      if (!doc) throw new Error("Document session not found. Reload the TeX file.");
      const editedSource = patchSource(doc.source, doc.nodes, body.nodes || [], doc.page);
      const editedDir = path.join(WORK_ROOT, `${doc.id}-edited`);
      ensureDir(editedDir);
      const editedPath = path.join(editedDir, "edited.tex");
      fs.writeFileSync(editedPath, editedSource, "utf8");
      const rendered = renderTex({
        tex: editedSource,
        id: doc.id,
        variant: "edited",
        workRoot: WORK_ROOT,
        renderRoot: RENDER_ROOT,
        renderUrlBase: "/renders"
      });
      doc.lastEditedSource = editedSource;
      sendJson(res, 200, {
        editedSource,
        editedPath,
        finalImage: rendered.imageUrl,
        pdfPath: rendered.pdfPath,
        page: rendered.page
      });
      return;
    }

    sendJson(res, 404, { error: "Unknown API route." });
  } catch (error) {
    sendJson(res, 500, { error: error.message || String(error) });
  }
}

function contentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return {
    ".html": "text/html; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".json": "application/json; charset=utf-8"
  }[ext] || "application/octet-stream";
}

function serveFile(res, root, requestPath) {
  const safePath = path.normalize(decodeURIComponent(requestPath)).replace(/^(\.\.[/\\])+/, "");
  const filePath = path.join(root, safePath);
  if (!filePath.startsWith(root)) {
    sendText(res, 403, "Forbidden");
    return;
  }
  const statPath = fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()
    ? path.join(filePath, "index.html")
    : filePath;
  if (!fs.existsSync(statPath)) {
    sendText(res, 404, "Not found");
    return;
  }
  res.writeHead(200, { "content-type": contentType(statPath) });
  fs.createReadStream(statPath).pipe(res);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (url.pathname.startsWith("/api/")) {
    handleApi(req, res, url);
    return;
  }
  if (url.pathname.startsWith("/renders/")) {
    serveFile(res, RENDER_ROOT, url.pathname.replace(/^\/renders\//, ""));
    return;
  }
  serveFile(res, PUBLIC_ROOT, url.pathname === "/" ? "index.html" : url.pathname.slice(1));
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.log(`TeX text editor is already running at http://127.0.0.1:${PORT}`);
    process.exit(0);
  }
  throw error;
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`TeX text editor running at http://127.0.0.1:${PORT}`);
});
