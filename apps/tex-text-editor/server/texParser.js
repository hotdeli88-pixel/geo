const LABEL_COMMAND_RE = /\\(?:node\b|tkzLabel(?:Point|Angle|Segment)\b)/g;
const AXIS_BEGIN_RE = /\\begin\{axis\}/g;

function findMatching(source, openIndex, openChar, closeChar) {
  let depth = 0;
  for (let i = openIndex; i < source.length; i += 1) {
    const ch = source[i];
    if (ch === "\\") {
      i += 1;
      continue;
    }
    if (ch === openChar) depth += 1;
    if (ch === closeChar) {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function findTopLevelBodyStart(source, fromIndex) {
  let bracketDepth = 0;
  let parenDepth = 0;
  for (let i = fromIndex; i < source.length; i += 1) {
    const ch = source[i];
    if (ch === "\\") {
      i += 1;
      continue;
    }
    if (ch === "[" && parenDepth === 0) bracketDepth += 1;
    else if (ch === "]" && parenDepth === 0) bracketDepth = Math.max(0, bracketDepth - 1);
    else if (ch === "(" && bracketDepth === 0) parenDepth += 1;
    else if (ch === ")" && bracketDepth === 0) parenDepth = Math.max(0, parenDepth - 1);
    else if (ch === "{" && bracketDepth === 0 && parenDepth === 0) return i;
    else if (ch === ";" && bracketDepth === 0 && parenDepth === 0) return -1;
  }
  return -1;
}

function findCommandEnd(source, closeBraceIndex) {
  const semi = source.indexOf(";", closeBraceIndex);
  const newline = source.indexOf("\n", closeBraceIndex);
  if (semi !== -1 && (newline === -1 || semi < newline + 3)) return semi + 1;
  return closeBraceIndex + 1;
}

function normalizeOptionKey(key) {
  return key.replace(/\s+/g, " ").trim().toLowerCase();
}

function findTopLevelEquals(source, start, end) {
  let braceDepth = 0;
  let bracketDepth = 0;
  let parenDepth = 0;
  for (let i = start; i < end; i += 1) {
    const ch = source[i];
    if (ch === "\\") {
      i += 1;
      continue;
    }
    if (ch === "{") braceDepth += 1;
    else if (ch === "}") braceDepth = Math.max(0, braceDepth - 1);
    else if (ch === "[") bracketDepth += 1;
    else if (ch === "]") bracketDepth = Math.max(0, bracketDepth - 1);
    else if (ch === "(") parenDepth += 1;
    else if (ch === ")") parenDepth = Math.max(0, parenDepth - 1);
    else if (ch === "=" && braceDepth === 0 && bracketDepth === 0 && parenDepth === 0) return i;
  }
  return -1;
}

function trimmedRange(source, start, end) {
  let itemStart = start;
  let itemEnd = end;
  while (itemStart < itemEnd && /\s/.test(source[itemStart])) itemStart += 1;
  while (itemEnd > itemStart && /\s/.test(source[itemEnd - 1])) itemEnd -= 1;
  return { start: itemStart, end: itemEnd };
}

function parseAxisOptions(source, innerStart, innerEnd) {
  const options = [];
  let itemStart = innerStart;
  let braceDepth = 0;
  let bracketDepth = 0;
  let parenDepth = 0;

  function pushOption(start, end) {
    const range = trimmedRange(source, start, end);
    if (range.start >= range.end) return;
    const equals = findTopLevelEquals(source, range.start, range.end);
    const keyEnd = equals === -1 ? range.end : equals;
    const key = source.slice(range.start, keyEnd).trim();
    let valueStart = equals === -1 ? range.end : equals + 1;
    while (valueStart < range.end && /\s/.test(source[valueStart])) valueStart += 1;
    const valueRange = trimmedRange(source, valueStart, range.end);
    let contentStart = valueRange.start;
    let contentEnd = valueRange.end;
    let braced = false;
    if (source[valueRange.start] === "{") {
      const close = findMatching(source, valueRange.start, "{", "}");
      if (close !== -1 && close <= valueRange.end) {
        braced = true;
        contentStart = valueRange.start + 1;
        contentEnd = close;
      }
    }
    options.push({
      start: range.start,
      end: range.end,
      key,
      keyNorm: normalizeOptionKey(key),
      valueStart: valueRange.start,
      valueEnd: valueRange.end,
      value: source.slice(valueRange.start, valueRange.end),
      contentStart,
      contentEnd,
      content: source.slice(contentStart, contentEnd),
      braced
    });
  }

  for (let i = innerStart; i < innerEnd; i += 1) {
    const ch = source[i];
    if (ch === "\\") {
      i += 1;
      continue;
    }
    if (ch === "{") braceDepth += 1;
    else if (ch === "}") braceDepth = Math.max(0, braceDepth - 1);
    else if (ch === "[") bracketDepth += 1;
    else if (ch === "]") bracketDepth = Math.max(0, bracketDepth - 1);
    else if (ch === "(") parenDepth += 1;
    else if (ch === ")") parenDepth = Math.max(0, parenDepth - 1);
    else if (ch === "," && braceDepth === 0 && bracketDepth === 0 && parenDepth === 0) {
      pushOption(itemStart, i);
      itemStart = i + 1;
    }
  }
  pushOption(itemStart, innerEnd);
  return options;
}

function parseTickList(value) {
  const raw = value.trim();
  if (!raw || raw === "\\empty" || raw === "{}") return [];
  const content = raw.startsWith("{") && raw.endsWith("}") ? raw.slice(1, -1) : raw;
  const parts = [];
  let item = "";
  let braceDepth = 0;
  for (const ch of content) {
    if (ch === "{") braceDepth += 1;
    if (ch === "}") braceDepth = Math.max(0, braceDepth - 1);
    if (ch === "," && braceDepth === 0) {
      if (item.trim()) parts.push(item.trim());
      item = "";
    } else {
      item += ch;
    }
  }
  if (item.trim()) parts.push(item.trim());

  const ellipsis = parts.indexOf("...");
  if (ellipsis === 2 && parts.length === 4) {
    const first = Number(parts[0]);
    const second = Number(parts[1]);
    const last = Number(parts[3]);
    const step = second - first;
    if (Number.isFinite(first) && Number.isFinite(second) && Number.isFinite(last) && step !== 0) {
      const expanded = [];
      for (let valueNumber = first; step > 0 ? valueNumber <= last : valueNumber >= last; valueNumber += step) {
        expanded.push(String(Math.round(valueNumber * 1000000) / 1000000));
      }
      return expanded;
    }
  }

  return parts;
}

function unwrapTickLabel(value) {
  const trimmed = value.trim();
  if (trimmed.startsWith("{") && trimmed.endsWith("}")) return trimmed.slice(1, -1).trim();
  return trimmed;
}

function mathTickContent(value) {
  const trimmed = String(value || "").trim();
  if (!trimmed) return "";
  if (trimmed.includes("$") || trimmed.startsWith("\\")) return trimmed;
  return /^-?\d+(?:\.\d+)?$/.test(trimmed) ? `$${trimmed}$` : trimmed;
}

function findOption(options, key) {
  const keyNorm = normalizeOptionKey(key);
  return options.find((option) => option.keyNorm === keyNorm) || null;
}

function findContainingTikzEnd(source, fromIndex) {
  const before = source.slice(0, fromIndex);
  const beginIndex = before.lastIndexOf("\\begin{tikzpicture}");
  if (beginIndex === -1) return -1;
  const endIndex = source.indexOf("\\end{tikzpicture}", fromIndex);
  return endIndex;
}

function findOptions(source, commandNameEnd, bodyStart) {
  const between = source.slice(commandNameEnd, bodyStart);
  const offset = between.search(/\[/);
  if (offset === -1) return null;
  const start = commandNameEnd + offset;
  const end = findMatching(source, start, "[", "]");
  if (end === -1 || end > bodyStart) return null;
  return {
    start,
    end: end + 1,
    innerStart: start + 1,
    innerEnd: end,
    value: source.slice(start + 1, end)
  };
}

function findCoordinate(source, commandNameEnd, bodyStart) {
  const head = source.slice(commandNameEnd, bodyStart);
  const axisMatch = head.match(/at\s*\(\s*(axis cs:[^)]+)\)/);
  if (axisMatch) return { type: "axis cs", value: axisMatch[1].replace(/^axis cs:/, "").trim() };
  const tikzMatch = head.match(/at\s*\(\s*([^)]+)\)/);
  if (tikzMatch) return { type: "tikz", value: tikzMatch[1].trim() };
  const tkzTarget = head.match(/\(([^)]*)\)\s*$/);
  if (tkzTarget) return { type: "tkz-target", value: tkzTarget[1].trim() };
  return { type: "unknown", value: "" };
}

function parseOptionNumber(options, key) {
  const match = options.match(new RegExp(`${key}\\s*=\\s*(-?\\d+(?:\\.\\d+)?)\\s*pt?`));
  return match ? Number(match[1]) : 0;
}

function parseFontSize(options) {
  const match = options.match(/\\fontsize\{(-?\d+(?:\.\d+)?)\}/);
  return match ? Number(match[1]) : null;
}

function texToDisplay(tex) {
  return tex
    .replace(/\$+/g, "")
    .replace(/\\mathrm\{([^{}]+)\}/g, "$1")
    .replace(/\\text\{([^{}]+)\}/g, "$1")
    .replace(/\\sqrt\{([^{}]+)\}/g, "√$1")
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, "$1/$2")
    .replace(/\\circ/g, "°")
    .replace(/\\,/g, " ")
    .replace(/\\/g, "")
    .replace(/[{}]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeText(text) {
  return text
    .replace(/−/g, "-")
    .replace(/×/g, "x")
    .replace(/\s+/g, "")
    .replace(/[{}$\\]/g, "")
    .replace(/\^/g, "")
    .replace(/mathrm|text|left|right|cdot/g, "")
    .toLowerCase();
}

function extractCommandNodes(source) {
  const nodes = [];
  LABEL_COMMAND_RE.lastIndex = 0;
  let match;
  while ((match = LABEL_COMMAND_RE.exec(source)) !== null) {
    const start = match.index;
    const commandName = match[0].slice(1);
    const commandNameEnd = start + match[0].length;
    const bodyStart = findTopLevelBodyStart(source, commandNameEnd);
    if (bodyStart === -1) continue;
    const bodyEnd = findMatching(source, bodyStart, "{", "}");
    if (bodyEnd === -1) continue;
    const end = findCommandEnd(source, bodyEnd);
    const options = findOptions(source, commandNameEnd, bodyStart);
    const content = source.slice(bodyStart + 1, bodyEnd);
    const coord = findCoordinate(source, commandNameEnd, bodyStart);
    const optionValue = options ? options.value : "";
    nodes.push({
      kind: commandName === "node" ? "node" : "tkz-label",
      commandName,
      sortIndex: start,
      start,
      end,
      commandNameEnd,
      bodyStart,
      bodyEnd,
      options,
      optionsText: optionValue,
      content,
      displayText: texToDisplay(content),
      normalizedText: normalizeText(texToDisplay(content)),
      coordType: coord.type,
      coord: coord.value,
      xshiftPt: parseOptionNumber(optionValue, "xshift"),
      yshiftPt: parseOptionNumber(optionValue, "yshift"),
      fontSizePt: parseFontSize(optionValue)
    });
  }
  return nodes;
}

function extractAxisOptionNodes(source) {
  const nodes = [];
  AXIS_BEGIN_RE.lastIndex = 0;
  let match;
  let axisIndex = 0;
  while ((match = AXIS_BEGIN_RE.exec(source)) !== null) {
    const axisStart = match.index;
    const commandEnd = axisStart + match[0].length;
    let optionsStart = commandEnd;
    while (optionsStart < source.length && /\s/.test(source[optionsStart])) optionsStart += 1;
    if (source[optionsStart] !== "[") continue;
    const optionsEnd = findMatching(source, optionsStart, "[", "]");
    if (optionsEnd === -1) continue;
    axisIndex += 1;
    const options = parseAxisOptions(source, optionsStart + 1, optionsEnd);
    const axisEnd = source.indexOf("\\end{axis}", optionsEnd);
    const tikzEnd = findContainingTikzEnd(source, axisStart);
    const common = {
      axisId: `axis${axisIndex}`,
      axisStart,
      axisEnd,
      axisOptionsStart: optionsStart,
      axisOptionsInnerStart: optionsStart + 1,
      axisOptionsInnerEnd: optionsEnd,
      axisOptionsEnd: optionsEnd,
      tikzEnd
    };

    for (const [labelKey, styleKey] of [["xlabel", "xlabel style"], ["ylabel", "ylabel style"]]) {
      const label = findOption(options, labelKey);
      if (!label || !texToDisplay(label.content)) continue;
      const style = findOption(options, styleKey);
      const styleText = style ? style.content : "";
      nodes.push({
        ...common,
        kind: "axis-label",
        commandName: labelKey,
        sortIndex: label.start,
        start: label.start,
        end: label.end,
        bodyStart: label.contentStart - 1,
        bodyEnd: label.contentEnd,
        contentStart: label.contentStart,
        contentEnd: label.contentEnd,
        content: label.content,
        displayText: texToDisplay(label.content),
        normalizedText: normalizeText(texToDisplay(label.content)),
        coordType: "axis-label",
        coord: labelKey,
        styleKey,
        styleOption: style,
        optionsText: styleText,
        xshiftPt: parseOptionNumber(styleText, "xshift"),
        yshiftPt: parseOptionNumber(styleText, "yshift"),
        fontSizePt: parseFontSize(styleText)
      });
    }

    for (const [tickKey, tickLabelKey, axisName] of [["xtick", "xticklabels", "x"], ["ytick", "yticklabels", "y"]]) {
      const tickOption = findOption(options, tickKey);
      if (!tickOption) continue;
      const ticks = parseTickList(tickOption.value);
      if (!ticks.length) continue;
      const explicitLabels = findOption(options, tickLabelKey);
      const labels = explicitLabels ? parseTickList(explicitLabels.value).map(unwrapTickLabel) : [];
      const tickStyle = findOption(options, `${axisName}ticklabel style`) || findOption(options, "tick label style");
      const styleText = tickStyle ? tickStyle.content : "";
      ticks.forEach((tick, index) => {
        const content = mathTickContent(labels[index] || tick);
        if (!texToDisplay(content)) return;
        nodes.push({
          ...common,
          kind: "axis-tick-label",
          commandName: tickKey,
          sortIndex: tickOption.start + index / 1000,
          start: tickOption.start,
          end: tickOption.end,
          content,
          displayText: texToDisplay(content),
          normalizedText: normalizeText(texToDisplay(content)),
          coordType: "axis-tick",
          coord: `${axisName}=${tick}`,
          tickAxis: axisName,
          tickKey,
          tickLabelKey,
          tickIndex: index,
          tickValue: tick,
          tickCount: ticks.length,
          tickLabelOption: explicitLabels,
          optionsText: styleText,
          xshiftPt: 0,
          yshiftPt: 0,
          fontSizePt: parseFontSize(styleText)
        });
      });
    }
  }
  return nodes;
}

function extractTextNodes(source) {
  return [...extractCommandNodes(source), ...extractAxisOptionNodes(source)]
    .sort((a, b) => a.sortIndex - b.sortIndex)
    .map((node, index) => ({ ...node, id: `t${index + 1}` }));
}

function phantomize(content) {
  return `\\phantom{${content}}`;
}

function formatTickLabelList(labels) {
  return labels.map((label) => `{${label}}`).join(",");
}

function collectTickOptionEdit(axisNodeGroup, source, makeLabel, edits, pendingInserts) {
  const first = axisNodeGroup[0];
  const labels = [...axisNodeGroup]
    .sort((a, b) => a.tickIndex - b.tickIndex)
    .map((node) => makeLabel(node));
  const text = formatTickLabelList(labels);
  if (first.tickLabelOption) {
    edits.push({
      start: first.tickLabelOption.contentStart,
      end: first.tickLabelOption.contentEnd,
      text
    });
    return;
  }
  const key = `${first.axisOptionsInnerEnd}`;
  if (!pendingInserts.has(key)) {
    pendingInserts.set(key, {
      start: first.axisOptionsInnerEnd,
      end: first.axisOptionsInnerEnd,
      prefix: axisOptionInsertionPrefix(source, first.axisOptionsInnerStart, first.axisOptionsInnerEnd),
      items: []
    });
  }
  pendingInserts.get(key).items.push(`${first.tickLabelKey}={${text}}`);
}

function axisOptionInsertionPrefix(source, innerStart, innerEnd) {
  const existing = source.slice(innerStart, innerEnd).trim();
  if (!existing) return "\n  ";
  let index = innerEnd - 1;
  while (index >= innerStart && /\s/.test(source[index])) index -= 1;
  if (source[index] === ",") {
    return source.slice(index + 1, innerEnd).includes("\n") ? "  " : "\n  ";
  }
  return ",\n  ";
}

function applyEdits(source, edits) {
  return [...edits]
    .sort((a, b) => b.start - a.start)
    .reduce((output, edit) => `${output.slice(0, edit.start)}${edit.text}${output.slice(edit.end)}`, source);
}

function blankTextContent(source, nodes) {
  const edits = [];
  for (const node of nodes) {
    if (node.kind === "node" || node.kind === "tkz-label") {
      edits.push({ start: node.bodyStart + 1, end: node.bodyEnd, text: phantomize(node.content) });
    } else if (node.kind === "axis-label") {
      edits.push({ start: node.contentStart, end: node.contentEnd, text: phantomize(node.content) });
    }
  }

  const tickGroups = new Map();
  const pendingAxisOptionInserts = new Map();
  for (const node of nodes.filter((item) => item.kind === "axis-tick-label")) {
    const key = `${node.axisId}:${node.tickAxis}`;
    if (!tickGroups.has(key)) tickGroups.set(key, []);
    tickGroups.get(key).push(node);
  }
  for (const group of tickGroups.values()) {
    collectTickOptionEdit(group, source, (node) => phantomize(node.content), edits, pendingAxisOptionInserts);
  }
  for (const insert of pendingAxisOptionInserts.values()) {
    edits.push({
      start: insert.start,
      end: insert.end,
      text: `${insert.prefix}${insert.items.join(",\n  ")}`
    });
  }

  return applyEdits(source, edits);
}

module.exports = {
  extractTextNodes,
  blankTextContent,
  texToDisplay,
  normalizeText,
  parseTickList
};
