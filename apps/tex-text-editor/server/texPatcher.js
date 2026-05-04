function splitOptions(options) {
  const parts = [];
  let current = "";
  let braceDepth = 0;
  let bracketDepth = 0;
  for (const ch of options) {
    if (ch === "{") braceDepth += 1;
    if (ch === "}") braceDepth = Math.max(0, braceDepth - 1);
    if (ch === "[") bracketDepth += 1;
    if (ch === "]") bracketDepth = Math.max(0, bracketDepth - 1);
    if (ch === "," && braceDepth === 0 && bracketDepth === 0) {
      if (current.trim()) parts.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

function fmtPt(value) {
  const rounded = Math.round(Number(value || 0) * 100) / 100;
  return `${Object.is(rounded, -0) ? 0 : rounded}pt`;
}

function fontOption(size) {
  if (!size) return null;
  const baseline = Math.round(Number(size) * 1.2 * 100) / 100;
  return `font=\\fontsize{${Number(size)}}{${baseline}}\\selectfont`;
}

function buildOptions(original, patch) {
  const keep = splitOptions(original || "").filter((part) => {
    const compact = part.replace(/\s+/g, "");
    return !/^xshift=/.test(compact) && !/^yshift=/.test(compact) && !/^font=/.test(compact);
  });
  if (patch.xshiftPt) keep.push(`xshift=${fmtPt(patch.xshiftPt)}`);
  if (patch.yshiftPt) keep.push(`yshift=${fmtPt(patch.yshiftPt)}`);
  const font = fontOption(patch.fontSizePt);
  if (font) keep.push(font);
  return keep.join(", ");
}

function applyEdits(source, edits) {
  return [...edits]
    .sort((a, b) => b.start - a.start)
    .reduce((output, edit) => `${output.slice(0, edit.start)}${edit.text}${output.slice(edit.end)}`, source);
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

function patchExistingCommand(source, node, patch) {
  let command = source.slice(node.start, node.end);
  const localBodyStart = node.bodyStart - node.start;
  const localBodyEnd = node.bodyEnd - node.start;
  command = `${command.slice(0, localBodyStart + 1)}${patch.content}${command.slice(localBodyEnd)}`;

  const newOptions = buildOptions(node.optionsText, patch);
  if (node.options) {
    const localInnerStart = node.options.innerStart - node.start;
    const localInnerEnd = node.options.innerEnd - node.start;
    command = `${command.slice(0, localInnerStart)}${newOptions}${command.slice(localInnerEnd)}`;
  } else if (newOptions) {
    const localCommandNameEnd = node.commandNameEnd - node.start;
    command = `${command.slice(0, localCommandNameEnd)}[${newOptions}]${command.slice(localCommandNameEnd)}`;
  }
  return command;
}

function escapeInsertedContent(content) {
  return String(content || "Text").trim() || "Text";
}

function buildInsertedNode(insert, page) {
  const ptPerPx = page.widthPt / page.widthPx;
  const xPt = insert.screen.x * ptPerPx;
  const yPt = page.heightPt - insert.screen.y * ptPerPx;
  const options = buildOptions("inner sep=1pt", {
    fontSizePt: insert.fontSizePt || 10
  });
  return [
    "",
    "  % tex-text-editor inserted label",
    `  \\node[${options}] at ([xshift=${fmtPt(xPt)}, yshift=${fmtPt(yPt)}]current bounding box.south west) {${escapeInsertedContent(insert.content)}};`
  ].join("\n");
}

function patchAxisLabelEdits(source, original, patch) {
  const edits = [{
    start: original.contentStart,
    end: original.contentEnd,
    text: patch.content
  }];
  const styleText = buildOptions(original.optionsText, patch);
  if (original.styleOption) {
    edits.push({
      start: original.styleOption.contentStart,
      end: original.styleOption.contentEnd,
      text: styleText
    });
  } else if (styleText) {
    const prefix = axisOptionInsertionPrefix(source, original.axisOptionsInnerStart, original.axisOptionsInnerEnd);
    edits.push({
      start: original.axisOptionsInnerEnd,
      end: original.axisOptionsInnerEnd,
      text: `${prefix}${original.styleKey}={${styleText}}`
    });
  }
  return edits;
}

function changedNumber(a, b) {
  return Math.abs(Number(a || 0) - Number(b || 0)) > 0.01;
}

function nodeChanged(original, patch) {
  return original.content !== patch.content
    || changedNumber(original.xshiftPt, patch.xshiftPt)
    || changedNumber(original.yshiftPt, patch.yshiftPt)
    || changedNumber(original.fontSizePt, patch.fontSizePt)
    || Boolean(patch.deleted);
}

function phantomize(content) {
  return `\\phantom{${content}}`;
}

function collectTickOptionEdit(group, source, incomingById, edits, pendingInserts) {
  const first = group[0];
  const labels = [...group]
    .sort((a, b) => a.tickIndex - b.tickIndex)
    .map((node) => {
      const patch = incomingById.get(node.id);
      return patch && nodeChanged(node, patch) ? phantomize(node.content) : node.content;
    })
    .map((label) => `{${label}}`)
    .join(",");
  if (first.tickLabelOption) {
    edits.push({
      start: first.tickLabelOption.contentStart,
      end: first.tickLabelOption.contentEnd,
      text: labels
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
  pendingInserts.get(key).items.push(`${first.tickLabelKey}={${labels}}`);
}

function patchSource(source, originalNodes, incomingNodes, page) {
  const byId = new Map(incomingNodes.filter((node) => !node.isNew).map((node) => [node.id, node]));
  const edits = [];
  const tickGroups = new Map();
  const tickOverlays = [];
  const pendingAxisOptionInserts = new Map();

  for (const node of originalNodes) {
    const patch = byId.get(node.id);
    if (!patch || patch.deleted) continue;
    if (node.kind === "node" || node.kind === "tkz-label") {
      const command = patchExistingCommand(source, node, {
        content: patch.content,
        xshiftPt: patch.xshiftPt,
        yshiftPt: patch.yshiftPt,
        fontSizePt: patch.fontSizePt
      });
      edits.push({ start: node.start, end: node.end, text: command });
    } else if (node.kind === "axis-label") {
      edits.push(...patchAxisLabelEdits(source, node, {
        content: patch.content,
        xshiftPt: patch.xshiftPt,
        yshiftPt: patch.yshiftPt,
        fontSizePt: patch.fontSizePt
      }));
    } else if (node.kind === "axis-tick-label") {
      const key = `${node.axisId}:${node.tickAxis}`;
      if (!tickGroups.has(key)) tickGroups.set(key, []);
      tickGroups.get(key).push(node);
      if (nodeChanged(node, patch)) tickOverlays.push(patch);
    }
  }

  for (const group of tickGroups.values()) {
    if (group.some((node) => {
      const patch = byId.get(node.id);
      return patch && nodeChanged(node, patch);
    })) {
      collectTickOptionEdit(group, source, byId, edits, pendingAxisOptionInserts);
    }
  }
  for (const insert of pendingAxisOptionInserts.values()) {
    edits.push({
      start: insert.start,
      end: insert.end,
      text: `${insert.prefix}${insert.items.join(",\n  ")}`
    });
  }

  const inserts = incomingNodes.filter((node) => node.isNew && !node.deleted);
  const overlayInserts = [...tickOverlays.filter((node) => !node.deleted), ...inserts];
  if (overlayInserts.length) {
    const insertion = overlayInserts.map((node) => buildInsertedNode(node, page)).join("\n");
    const marker = "\\end{tikzpicture}";
    const index = source.lastIndexOf(marker);
    edits.push(index === -1
      ? { start: source.length, end: source.length, text: `\n${insertion}\n` }
      : { start: index, end: index, text: `${insertion}\n` });
  }
  return applyEdits(source, edits);
}

module.exports = {
  patchSource,
  buildOptions
};
