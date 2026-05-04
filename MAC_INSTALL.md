# Mac Install Guide

이 문서는 `https://github.com/hotdeli88-pixel/geo` 저장소를 맥에 설치하고,
Codex 스킬과 TeX 텍스트 편집 HTML 앱을 사용할 수 있게 만드는 절차입니다.

## 한 번에 실행

맥 터미널에 아래 전체 블록을 그대로 붙여넣어 실행합니다.

```bash
set -e

REPO_URL="https://github.com/hotdeli88-pixel/geo.git"
REPO_DIR="$HOME/geo"

if ! command -v brew >/dev/null 2>&1; then
  echo "Homebrew 설치 중..."
  /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
fi

if [ -x /opt/homebrew/bin/brew ]; then
  eval "$(/opt/homebrew/bin/brew shellenv)"
elif [ -x /usr/local/bin/brew ]; then
  eval "$(/usr/local/bin/brew shellenv)"
fi

brew list node >/dev/null 2>&1 || brew install node
brew list poppler >/dev/null 2>&1 || brew install poppler

if ! command -v latexmk >/dev/null 2>&1; then
  brew install --cask mactex-no-gui
fi

export PATH="/Library/TeX/texbin:$PATH"
grep -q '/Library/TeX/texbin' "$HOME/.zprofile" 2>/dev/null || echo 'export PATH="/Library/TeX/texbin:$PATH"' >> "$HOME/.zprofile"

if [ -d "$REPO_DIR/.git" ]; then
  cd "$REPO_DIR"
  git pull --ff-only
else
  git clone "$REPO_URL" "$REPO_DIR"
  cd "$REPO_DIR"
fi

mkdir -p "$HOME/.codex/skills"

for src in "$REPO_DIR/.claude/skills"/*; do
  [ -d "$src" ] || continue
  name="$(basename "$src")"
  dst="$HOME/.codex/skills/$name"
  rm -rf "$dst"
  mkdir -p "$dst"

  for item in "$src"/*; do
    [ -e "$item" ] || continue
    ln -s "$item" "$dst/$(basename "$item")"
  done

  if [ ! -e "$dst/SKILL.md" ] && [ -f "$src/skill.md" ]; then
    ln -s "$src/skill.md" "$dst/SKILL.md"
  fi
done

cat > "$REPO_DIR/run-tex-text-editor.command" <<'EOF'
#!/usr/bin/env bash
set -e
export PATH="/Library/TeX/texbin:$PATH"
cd "$(dirname "$0")/apps/tex-text-editor"
( until curl -fsS http://127.0.0.1:4173/api/samples >/dev/null 2>&1; do sleep 0.5; done; open http://127.0.0.1:4173 ) &
npm start
EOF

chmod +x "$REPO_DIR/run-tex-text-editor.command"

echo ""
echo "설치 완료."
echo "프로젝트 위치: $REPO_DIR"
echo "Codex 스킬 위치: $HOME/.codex/skills"
echo "Codex를 재시작하면 /gratik 스킬을 사용할 수 있습니다."
echo "HTML 앱 실행: $REPO_DIR/run-tex-text-editor.command 더블클릭"
```

## 설치 후 확인

```bash
node -v
latexmk -v
pdftoppm -v
pdfinfo -v
pdftotext -v
ls ~/.codex/skills
```

## 사용 방법

- Codex를 재시작하면 `/gratik` 스킬을 사용할 수 있습니다.
- HTML TeX 텍스트 편집 앱은 `~/geo/run-tex-text-editor.command`를 더블클릭해 실행합니다.
- 브라우저가 자동으로 `http://127.0.0.1:4173`을 엽니다.

## 수동 실행

더블클릭 대신 터미널에서 직접 실행하려면:

```bash
cd ~/geo/apps/tex-text-editor
npm start
```

브라우저에서 아래 주소를 엽니다.

```text
http://127.0.0.1:4173
```
