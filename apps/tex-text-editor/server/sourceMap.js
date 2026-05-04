const { normalizeText } = require("./texParser");

function unionBox(items) {
  return {
    xMin: Math.min(...items.map((item) => item.xMin)),
    yMin: Math.min(...items.map((item) => item.yMin)),
    xMax: Math.max(...items.map((item) => item.xMax)),
    yMax: Math.max(...items.map((item) => item.yMax)),
    text: items.map((item) => item.text).join(" ")
  };
}

function scoreCandidate(nodeNorm, candidateNorm) {
  if (!nodeNorm || !candidateNorm) return 0;
  if (nodeNorm === candidateNorm) return 100;
  if (candidateNorm.includes(nodeNorm)) return 80 - Math.abs(candidateNorm.length - nodeNorm.length);
  if (nodeNorm.includes(candidateNorm)) return 60 - Math.abs(candidateNorm.length - nodeNorm.length);
  return 0;
}

function center(box) {
  return {
    x: (box.xMin + box.xMax) / 2,
    y: (box.yMin + box.yMax) / 2
  };
}

function tickCandidateRank(node, box) {
  const mid = center(box);
  return node.tickAxis === "x" ? mid.y : -mid.x;
}

function findTickCandidate(node, words, used) {
  const target = node.normalizedText;
  let best = null;
  for (let i = 0; i < words.length; i += 1) {
    if (used.has(i)) continue;
    const candidate = normalizeText(words[i].text);
    const score = scoreCandidate(target, candidate);
    if (score <= 0) continue;
    const rank = tickCandidateRank(node, words[i]);
    if (!best || score > best.score || (score === best.score && rank > best.rank)) {
      best = { score, rank, indexes: [i], box: words[i] };
    }
  }
  return best;
}

function mapNodesToBoxes(nodes, words, page) {
  const used = new Set();
  return nodes.map((node) => {
    let best = null;
    const target = node.normalizedText;
    if (node.kind === "axis-tick-label") {
      best = findTickCandidate(node, words, used);
    } else {
      for (let i = 0; i < words.length; i += 1) {
        if (used.has(i)) continue;
        for (let len = 1; len <= 4 && i + len <= words.length; len += 1) {
          const indexes = Array.from({ length: len }, (_, offset) => i + offset);
          if (indexes.some((index) => used.has(index))) continue;
          const group = indexes.map((index) => words[index]);
          const candidate = normalizeText(group.map((word) => word.text).join(""));
          const score = scoreCandidate(target, candidate);
          if (score > 0 && (!best || score > best.score)) {
            best = { score, indexes, box: unionBox(group) };
          }
        }
      }
    }

    if (best && best.score >= 40) {
      best.indexes.forEach((index) => used.add(index));
      const scale = page.widthPx / page.widthPt;
      const rawWidthPx = (best.box.xMax - best.box.xMin) * scale;
      const rawHeightPx = (best.box.yMax - best.box.yMin) * scale;
      return {
        ...node,
        boxPt: best.box,
        screen: {
          x: ((best.box.xMin + best.box.xMax) / 2) * scale,
          y: ((best.box.yMin + best.box.yMax) / 2) * scale
        },
        rawWidthPx,
        rawHeightPx,
        widthPx: Math.max(20, rawWidthPx),
        heightPx: Math.max(14, rawHeightPx),
        matchedText: best.box.text,
        matchScore: best.score
      };
    }

    return {
      ...node,
      screen: {
        x: page.widthPx / 2,
        y: page.heightPx / 2
      },
      widthPx: 60,
      heightPx: 20,
      matchedText: "",
      matchScore: 0
    };
  });
}

module.exports = {
  mapNodesToBoxes
};
