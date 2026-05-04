# C1 · 폰트 패밀리 매칭

> **목적**: 도형 내부 텍스트·수식·한글 혼용의 폰트 선택 규칙 확립
> **3대 축**: 라틴 본문 · 한글 본문 · 수학 기호

## 1. 라틴 본문 (A-Z, a-z, 숫자)

| 폰트 | 특징 | 권장 용처 | 패키지 |
|------|------|----------|--------|
| **Computer Modern (CM)** | Donald Knuth 원작. LaTeX 기본값. Didone 계열 고대비. | 학술 논문, AMC/AIME 원본, MIT OCW | `\usepackage{lmodern}` (기본) |
| **Latin Modern (LM)** | CM의 OpenType 확장, 현대적 실렉션·폴리쉬. 사실상 CM 후계. | 현대적 LaTeX 문서, 출판 | `\usepackage{lmodern}` |
| **New Computer Modern** | 2020년대 재디자인, 벡터 품질 개선, 10/12pt 옵티컬 사이즈. | 최신 논문 스타일 | `\usepackage{newcomputermodern}` |
| **Times / Times Roman** | 1930년대 신문용. 좁고 공간효율. 수학 출판 1950~ 보편화. | 출판사 교재(국내 일부) | `\usepackage{newtxtext,newtxmath}` |
| **Palatino** | Hermann Zapf 1948. 넓은 자간, 우아한 느낌. | 문예적 수학 서적 | `\usepackage{newpxtext,newpxmath}` |
| **STIX 2** | 과학·기술 출판 전용, 유니코드 수학 풍부. | OpenType 수학 | `\usepackage{stix2}` |

### 국내 관행
- 수능·평가원: 라틴 본문은 Times 계열로 추정. 수식 전용 기호는 별도 인하우스 벡터.
- EBS·교과서: 라틴은 **Times New Roman** 또는 **SM Times** (상용 사보 조판).
- tkz-euclide 기본값: Latin Modern (CM 계열) — 국제 학술 관행과 일치.

## 2. 한글 본문

| 폰트 | 분류 | 라이선스 | 권장 |
|------|------|---------|------|
| **바탕체 / SM신신명조** | serif | 상용 (SM글꼴) | 전통 교과서 조판, 상용 배포 어려움 |
| **맑은고딕** | sans-serif | Windows 기본 | 수능 유사체 재현 시 폴백 |
| **Noto Serif KR** | serif | OFL (Google) | **교과서 프리셋 권장**, 오픈소스 |
| **Noto Sans KR** | sans-serif | OFL | 디지털 UI 친화 |
| **Pretendard** | sans-serif (neo-grotesque) | OFL | EBS·모던 프리셋 권장, 유니코드 풍부 |
| **Source Han Serif KR** | serif | OFL (Adobe) | Noto Serif KR와 동일 소스 |
| **KoPubWorld 바탕·돋움** | serif/sans | 공공 무료 | 한국언론진흥재단 공개 |

### 선택 결정 트리
```
 한글 필요?
   ├── 아니오 → Latin Modern만
   └── 예
        ├── 논문풍 (수능/학술) → Noto Serif KR 10pt
        ├── 교과서풍 (2-tone) → Noto Serif KR 10pt + 강조 Pretendard Bold
        └── 현대·디지털 → Pretendard 10pt + 영문 Inter
```

### LaTeX 엔진 주의
- **pdfLaTeX**: 한글 직접 불가 → `kotex` + `hangul-kotex` (UHC). 폰트 전환 제한적.
- **XeLaTeX**: `\setmainhangulfont{...}` 직접 지정. OpenType 자유도 최대.
- **LuaLaTeX**: XeLaTeX와 유사 + luatexja. tkz-euclide v5 공식 권장.

## 3. 수학 기호·수식

| 수학 폰트 | 쌍을 이루는 본문 | 비고 |
|----------|-----------------|------|
| `lmodern` | Latin Modern | tkz-euclide 기본, 학술 표준 |
| `newtxmath` | Times (newtxtext) | Times 본문과 시각 일관성 |
| `newpxmath` | Palatino | 곡선 우아, 기하학 친화 |
| `stix2` | STIX 2 | 유니코드 전체 커버 |
| `mathptmx` (구판) | Times | newtxmath로 대체됨 |
| `Asana Math` | 독립 | OpenType Math, XeLaTeX 전용 |

### 국내 관행 (수식)
- 수능·EBS·시중문제집 거의 전부 **Times + 전용 수식 폰트** 조합. Computer Modern은 드묾 (학술 느낌).
- 그러나 LaTeX 자동생성 도형(tkz-euclide)은 CM/LM이 기본 — **본문 Times와 수식 CM 불일치**가 국내 기출 재현의 미세한 차이.
- 해결책: `newtxmath` 프리앰블로 맞추거나, 그냥 LM 유지(학술 스타일).

## 4. 권장 조합 (3 프리셋)

| 프리셋 | 본문 | 한글 | 수학 | 엔진 |
|--------|------|-----|------|------|
| **preset-exam** (수능풍) | newtxtext (Times) | Noto Serif KR | newtxmath | XeLaTeX |
| **preset-textbook** (EBS·교과서) | Latin Modern | Noto Serif KR | lmodern | XeLaTeX/LuaLaTeX |
| **preset-modern** (현대) | Inter / Source Sans | Pretendard | stix2 | XeLaTeX |

## 출처
- [Computer Modern — Wikipedia](https://en.wikipedia.org/wiki/Computer_Modern)
- [Latin Modern Family — GUST](https://www.gust.org.pl/projects/e-foundry/latin-modern)
- [New Computer Modern — CTAN](https://ctan.org/tex-archive/fonts/newcomputermodern?lang=en)
- [LaTeX Font Packages — Octree](https://www.useoctree.com/blog/latex-font-packages-lmodern-times-palatino)
- [Pretendard GitHub](https://github.com/orioncactus/pretendard)
- [Noto Sans KR — Google Fonts](https://fonts.google.com/noto/specimen/Noto+Sans+KR)
- [Korean in Overleaf](https://www.overleaf.com/learn/latex/Korean)
