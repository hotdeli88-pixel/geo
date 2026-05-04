# TeX Text Editor

HTML editor for moving and inserting text labels in TikZ/PGFplots/tkz-euclide figures while preserving a TeX source link.

## Run

Windows에서 더블클릭:

- 프로젝트 루트의 `run-tex-text-editor.bat`
- 또는 이 폴더의 `run.bat`

The BAT launcher starts the WSL server in a separate window, waits until
`http://127.0.0.1:4173/api/samples` responds, and then opens the HTML app in
the default browser automatically.

터미널에서 실행:

```bash
npm start
```

Open `http://127.0.0.1:4173`.

## Current MVP

- Opens `.tex` files inside this workspace.
- Extracts editable text from `\node`, `\tkzLabelPoint`, `\tkzLabelAngle`, `\tkzLabelSegment`, PGFplots `xlabel`/`ylabel`, and axis tick labels.
- Renders a textless background using invisible `\phantom{...}` labels so PDF geometry stays aligned.
- Shows existing labels as exact bitmap crops from the rendered PDF so the placement screen matches the final output one-to-one.
- Lets users drag labels, edit TeX text, set font size, and insert new text.
- Saves an `edited.tex` file and renders the final PNG/PDF from TeX.

## Notes

- Existing labels are moved with `xshift` and `yshift` so the original geometric reference stays intact.
- Inserted labels are placed relative to `current bounding box.south west`.
- When content or font size is edited before re-rendering, the editor temporarily falls back to an HTML text preview for that changed label.
- The server uses local TeX tools: `latexmk`, `pdftoppm`, `pdfinfo`, and `pdftotext`.
