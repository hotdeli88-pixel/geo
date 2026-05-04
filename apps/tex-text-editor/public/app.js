const state = {
  docId: null,
  nodes: [],
  selectedId: null,
  page: null,
  fullImage: "",
  addMode: false,
  drag: null
};

const DEFAULT_FONT_SIZE_PT = 10;

const els = {
  sampleSelect: document.getElementById("sampleSelect"),
  pathInput: document.getElementById("pathInput"),
  loadBtn: document.getElementById("loadBtn"),
  addBtn: document.getElementById("addBtn"),
  saveBtn: document.getElementById("saveBtn"),
  resetBtn: document.getElementById("resetBtn"),
  status: document.getElementById("status"),
  stage: document.getElementById("stage"),
  emptyState: document.getElementById("emptyState"),
  backgroundImage: document.getElementById("backgroundImage"),
  overlay: document.getElementById("overlay"),
  contentInput: document.getElementById("contentInput"),
  fontInput: document.getElementById("fontInput"),
  xshiftInput: document.getElementById("xshiftInput"),
  yshiftInput: document.getElementById("yshiftInput"),
  nodeMeta: document.getElementById("nodeMeta"),
  finalImage: document.getElementById("finalImage"),
  outputMeta: document.getElementById("outputMeta"),
  sourceOutput: document.getElementById("sourceOutput")
};

function setStatus(message) {
  els.status.textContent = message;
}

function setBusy(isBusy) {
  els.loadBtn.disabled = isBusy;
  els.saveBtn.disabled = isBusy;
  els.addBtn.disabled = isBusy;
}

async function api(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: {
      "content-type": "application/json",
      ...(options.headers || {})
    }
  });
  const data = await response.json();
  if (!response.ok || data.error) throw new Error(data.error || `Request failed: ${response.status}`);
  return data;
}

function ptPerPx() {
  if (!state.page) return 1;
  return state.page.widthPt / state.page.widthPx;
}

function pxPerPt() {
  if (!state.page) return 1;
  return state.page.widthPx / state.page.widthPt;
}

function round2(value) {
  return Math.round(Number(value || 0) * 100) / 100;
}

function estimateFontSizePt(node) {
  if (!node.heightPx || !state.page) return DEFAULT_FONT_SIZE_PT;
  return Math.max(4, round2((node.heightPx / pxPerPt()) * 0.9));
}

function effectiveFontSizePt(node) {
  return Number(node.fontSizePt || node.estimatedFontSizePt || estimateFontSizePt(node) || DEFAULT_FONT_SIZE_PT);
}

function displayText(node) {
  return node.content
    .replace(/\$+/g, "")
    .replace(/\\mathrm\{([^{}]+)\}/g, "$1")
    .replace(/\\text\{([^{}]+)\}/g, "$1")
    .replace(/\\sqrt\{([^{}]+)\}/g, "√$1")
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, "$1/$2")
    .replace(/\\circ/g, "°")
    .replace(/\\/g, "")
    .replace(/[{}]/g, "")
    .trim() || "Text";
}

function canUseBitmapText(node) {
  return Boolean(
    state.fullImage
    && !node.isNew
    && node.originalScreen
    && node.originalWidthPx
    && node.originalHeightPx
    && node.content === node.originalContent
    && Number(node.fontSizePt || 0) === Number(node.originalFontSizePt || 0)
  );
}

function textBoxSize(node) {
  const width = Math.max(6, Number(node.rawWidthPx || node.originalWidthPx || node.widthPx || 0));
  const height = Math.max(6, Number(node.rawHeightPx || node.originalHeightPx || node.heightPx || 0));
  return { width, height };
}

function renderBitmapText(div, node) {
  const width = Number(node.originalWidthPx || node.rawWidthPx || node.widthPx || 20);
  const height = Number(node.originalHeightPx || node.rawHeightPx || node.heightPx || 14);
  const origin = node.originalScreen || node.screen;
  const cropX = origin.x - width / 2;
  const cropY = origin.y - height / 2;
  const bitmap = document.createElement("span");
  bitmap.className = "textBitmap";
  bitmap.style.width = `${width}px`;
  bitmap.style.height = `${height}px`;
  bitmap.style.backgroundImage = `url("${state.fullImage}")`;
  bitmap.style.backgroundSize = `${state.page.widthPx}px ${state.page.heightPx}px`;
  bitmap.style.backgroundPosition = `${-cropX}px ${-cropY}px`;
  div.appendChild(bitmap);
}

function renderFallbackText(div, node) {
  const fallback = document.createElement("span");
  fallback.className = "textFallback";
  fallback.textContent = displayText(node);
  fallback.style.fontSize = `${effectiveFontSizePt(node) * pxPerPt()}px`;
  div.appendChild(fallback);
}

function renderOverlay() {
  els.overlay.innerHTML = "";
  els.emptyState.classList.toggle("hidden", Boolean(state.docId));
  for (const node of state.nodes.filter((item) => !item.deleted)) {
    const div = document.createElement("div");
    const useBitmap = canUseBitmapText(node);
    const { width, height } = textBoxSize(node);
    div.className = [
      "textNode",
      useBitmap ? "textNode--bitmap" : "textNode--fallback",
      node.id === state.selectedId ? "selected" : "",
      node.matchScore === 0 && !node.isNew ? "unmatched" : ""
    ].filter(Boolean).join(" ");
    div.dataset.id = node.id;
    div.style.left = `${node.screen.x}px`;
    div.style.top = `${node.screen.y}px`;
    div.style.width = `${Math.max(18, width + 8)}px`;
    div.style.height = `${Math.max(18, height + 8)}px`;
    if (useBitmap) renderBitmapText(div, node);
    else renderFallbackText(div, node);
    div.addEventListener("pointerdown", startDrag);
    div.addEventListener("click", (event) => {
      event.stopPropagation();
      selectNode(node.id);
    });
    els.overlay.appendChild(div);
  }
}

function selectedNode() {
  return state.nodes.find((node) => node.id === state.selectedId) || null;
}

function selectNode(id, options = {}) {
  state.selectedId = id;
  const node = selectedNode();
  if (!node) {
    els.contentInput.value = "";
    els.fontInput.value = "";
    els.xshiftInput.value = "";
    els.yshiftInput.value = "";
    els.nodeMeta.textContent = "No text selected.";
    if (!options.skipRender) renderOverlay();
    return;
  }
  els.contentInput.value = node.content;
  els.fontInput.value = round2(effectiveFontSizePt(node));
  els.xshiftInput.value = round2(node.xshiftPt || 0);
  els.yshiftInput.value = round2(node.yshiftPt || 0);
  els.nodeMeta.textContent = [
    `종류: ${node.commandName || "inserted"}`,
    `기준: ${node.coordType || "screen"} ${node.coord || ""}`,
    `매칭: ${node.matchScore ?? "new"}`,
    `배치: ${canUseBitmapText(node) ? "실제 렌더 crop" : "HTML 편집 표시"}`
  ].join("\n");
  if (!options.skipRender) renderOverlay();
}

function syncInspectorToNode(event) {
  const node = selectedNode();
  if (!node) return;
  node.content = els.contentInput.value;
  if (!event || event.target === els.fontInput) {
    node.fontSizePt = Number(els.fontInput.value || DEFAULT_FONT_SIZE_PT);
  }
  node.xshiftPt = Number(els.xshiftInput.value || 0);
  node.yshiftPt = Number(els.yshiftInput.value || 0);
  if (node.originalScreen) {
    node.screen.x = node.originalScreen.x + (node.xshiftPt - (node.originalXshiftPt || 0)) / ptPerPx();
    node.screen.y = node.originalScreen.y - (node.yshiftPt - (node.originalYshiftPt || 0)) / ptPerPx();
  }
  renderOverlay();
}

function resetSelectedNode() {
  const node = selectedNode();
  if (!node || !node.originalScreen) return;
  node.screen = { ...node.originalScreen };
  node.xshiftPt = node.originalXshiftPt || 0;
  node.yshiftPt = node.originalYshiftPt || 0;
  node.content = node.originalContent || node.content;
  node.fontSizePt = node.originalFontSizePt;
  selectNode(node.id);
  setStatus("선택한 라벨 위치를 원래 위치로 되돌렸습니다.");
}

function startDrag(event) {
  event.preventDefault();
  event.stopPropagation();
  const element = event.currentTarget;
  const node = state.nodes.find((item) => item.id === element.dataset.id);
  if (!node) return;
  selectNode(node.id, { skipRender: true });
  for (const textNode of els.overlay.querySelectorAll(".textNode.selected")) {
    textNode.classList.remove("selected");
  }
  element.classList.add("selected");
  element.setPointerCapture(event.pointerId);
  element.classList.add("dragging");
  state.drag = {
    id: node.id,
    element,
    pointerId: event.pointerId,
    startClientX: event.clientX,
    startClientY: event.clientY,
    startScreenX: node.screen.x,
    startScreenY: node.screen.y,
    startXshift: node.xshiftPt || 0,
    startYshift: node.yshiftPt || 0
  };
}

function onPointerMove(event) {
  if (!state.drag) return;
  const node = state.nodes.find((item) => item.id === state.drag.id);
  if (!node) return;
  const dx = event.clientX - state.drag.startClientX;
  const dy = event.clientY - state.drag.startClientY;
  node.screen.x = state.drag.startScreenX + dx;
  node.screen.y = state.drag.startScreenY + dy;
  node.xshiftPt = state.drag.startXshift + dx * ptPerPx();
  node.yshiftPt = state.drag.startYshift - dy * ptPerPx();
  if (node.id === state.selectedId) {
    els.xshiftInput.value = round2(node.xshiftPt);
    els.yshiftInput.value = round2(node.yshiftPt);
  }
  if (state.drag.element) {
    state.drag.element.style.left = `${node.screen.x}px`;
    state.drag.element.style.top = `${node.screen.y}px`;
  }
}

function onPointerUp() {
  if (!state.drag) return;
  if (state.drag.element) {
    if (state.drag.element.hasPointerCapture?.(state.drag.pointerId)) {
      state.drag.element.releasePointerCapture(state.drag.pointerId);
    }
    state.drag.element.classList.remove("dragging");
  }
  state.drag = null;
  renderOverlay();
}

function addTextAt(event) {
  if (!state.addMode || !state.page) return;
  const rect = els.stage.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const id = `new-${Date.now()}`;
  state.nodes.push({
    id,
    isNew: true,
    content: "$x$",
    displayText: "x",
    screen: { x, y },
    originalScreen: { x, y },
    originalXshiftPt: 0,
    originalYshiftPt: 0,
    originalContent: "$x$",
    originalFontSizePt: DEFAULT_FONT_SIZE_PT,
    fontSizePt: 10,
    xshiftPt: 0,
    yshiftPt: 0,
    matchScore: 100
  });
  state.addMode = false;
  els.addBtn.classList.remove("active");
  selectNode(id);
  setStatus("새 텍스트를 삽입했습니다. 오른쪽에서 내용을 바꾸거나 드래그해 위치를 조정하세요.");
}

async function loadSamples() {
  const data = await api("/api/samples");
  els.sampleSelect.innerHTML = "";
  for (const sample of data.samples) {
    const option = document.createElement("option");
    option.value = sample.relative;
    option.textContent = sample.relative;
    els.sampleSelect.appendChild(option);
  }
  if (data.samples[0]) els.pathInput.value = data.samples[0].relative;
}

async function loadDocument() {
  const filePath = els.pathInput.value.trim();
  if (!filePath) return;
  setBusy(true);
  setStatus("TeX 컴파일 중입니다. 텍스트 라벨을 추출하고 배경 이미지를 만드는 중...");
  let data;
  try {
    data = await api("/api/load", {
      method: "POST",
      body: JSON.stringify({ path: filePath })
    });
  } catch (error) {
    setStatus(`열기 실패: ${error.message}`);
    setBusy(false);
    return;
  }
  state.docId = data.id;
  state.page = data.page;
  state.nodes = data.nodes.map((node) => ({
    ...node,
    originalScreen: { ...node.screen },
    originalXshiftPt: node.xshiftPt || 0,
    originalYshiftPt: node.yshiftPt || 0,
    originalContent: node.content,
    originalFontSizePt: node.fontSizePt || null,
    originalWidthPx: node.rawWidthPx || node.widthPx || 0,
    originalHeightPx: node.rawHeightPx || node.heightPx || 0,
    estimatedFontSizePt: estimateFontSizePt(node)
  }));
  state.fullImage = data.fullImage;
  state.selectedId = null;
  els.backgroundImage.src = data.backgroundImage;
  els.finalImage.src = data.fullImage;
  els.sourceOutput.value = data.source;
  els.outputMeta.textContent = `Loaded ${data.sourcePath}`;
  els.backgroundImage.onload = () => {
    els.stage.style.width = `${data.page.widthPx}px`;
    els.stage.style.height = `${data.page.heightPx}px`;
    renderOverlay();
  };
  selectNode(state.nodes[0]?.id || null);
  setStatus(`${state.nodes.length}개의 편집 가능한 TeX 텍스트를 불러왔습니다. 라벨을 클릭해서 선택하거나 드래그하세요.`);
  setBusy(false);
}

async function saveDocument() {
  if (!state.docId) return;
  setBusy(true);
  setStatus("변경 내용을 TeX에 반영하고 최종 이미지를 렌더링하는 중...");
  let data;
  try {
    data = await api("/api/save", {
      method: "POST",
      body: JSON.stringify({ id: state.docId, nodes: state.nodes })
    });
  } catch (error) {
    setStatus(`저장 실패: ${error.message}`);
    setBusy(false);
    return;
  }
  state.fullImage = data.finalImage;
  els.finalImage.src = data.finalImage;
  els.sourceOutput.value = data.editedSource;
  els.outputMeta.textContent = `Edited TeX: ${data.editedPath}\nPDF: ${data.pdfPath}`;
  setStatus("저장 완료. 변경된 TeX와 최종 렌더 이미지가 생성되었습니다.");
  setBusy(false);
}

els.sampleSelect.addEventListener("change", () => {
  els.pathInput.value = els.sampleSelect.value;
});
els.loadBtn.addEventListener("click", loadDocument);
els.saveBtn.addEventListener("click", saveDocument);
els.addBtn.addEventListener("click", () => {
  state.addMode = !state.addMode;
  els.addBtn.classList.toggle("active", state.addMode);
  setStatus(state.addMode ? "그림 위에서 새 텍스트를 넣을 지점을 클릭하세요." : "텍스트 삽입 모드를 취소했습니다.");
});
els.resetBtn.addEventListener("click", resetSelectedNode);
els.stage.addEventListener("click", addTextAt);
els.contentInput.addEventListener("input", syncInspectorToNode);
els.fontInput.addEventListener("input", syncInspectorToNode);
els.xshiftInput.addEventListener("input", syncInspectorToNode);
els.yshiftInput.addEventListener("input", syncInspectorToNode);
window.addEventListener("pointermove", onPointerMove);
window.addEventListener("pointerup", onPointerUp);

loadSamples().catch((error) => setStatus(error.message));
