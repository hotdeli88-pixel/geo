# 수학 도형·그래프 일러스트 스타일 딥 리서치 계획 (ULTRATHINK)

> **버전**: v1.0 · **작성일**: 2026-04-16 · **목표 대상**: 중학교·고등학교·수능
> **최종 사용처**: `.claude/skills/geometry-figure/skill.md` 스타일 가이드 섹션 보강
> **사용자 최우선 요구**: (1) 텍스트 배치 관례, (2) 폰트 체계, (3) **점선으로 길이 표시하는 세부 관례**

---

## 0. 메타 원칙 (Why this plan exists)

### 0.1 문제 정의
현 `geometry-figure/skill.md` (1018줄)는 tkz-euclide **API 레퍼런스**와 **3종 치수선 패턴** (내부 라벨, 점선 호, 오프셋 보조선)을 이미 수록. 그러나 다음 축에서 **전문가 수준 일러스트레이터 관점**의 정량적·관행적 지식이 부재:

- 출판사별(수능/EBS/교과서/문제집) 디자인 언어 캘리브레이션 없음
- 한국어·수식 혼용 타이포그래피 규칙 없음
- 점선 치수 표기의 미세 파라미터 (extension length, 화살표 유무, 라벨 오프셋 pt값) 없음
- 그래프·좌표평면·3D 입체 관례 없음 (`예외사항`으로 제외됨 → 수능 출제 빈도 감안 시 보강 필요)
- 실제 발간물 **시각 코퍼스**(scan+수치 측정) 없음

### 0.2 연구 접근 방식
**"보고 측정하고 재현"** 의 3단 루프:
1. **Corpus** — 실제 수능·EBS·교과서 PDF에서 도형 스크린샷 수집
2. **Measure** — 선 굵기, 폰트 크기, 라벨 오프셋, 점선 패턴을 픽셀/포인트 단위 측정
3. **Codify** — tkz-euclide/TikZ 재현 코드 스니펫으로 규격화

### 0.3 산출물 사용 시나리오
- `geometry-figure` 스킬이 문제 유형(중학 기하 / 고등 해석기하 / 수능 킬러)에 따라 **스타일 프리셋**을 자동 선택할 수 있도록 지식 베이스 제공
- 사용자가 "수능 스타일로" / "EBS 스타일로" / "쎈 스타일로" 요청 시 매칭

---

## 1. 리서치 축 (AXIS) — 7개

> 우선순위 **P0 = 사용자 최우선**, P1 = 핵심, P2 = 보조

### AXIS A · 출판물 스타일 카탈로그 [P1]
**목표**: 한국 수학 발간물을 디자인 언어로 분류하고 각 언어의 정량적 지문을 만든다.

**대상 코퍼스 (대표 5군)**
| 군 | 예시 | 특징 가설 |
|----|------|----------|
| A1 공식시험 | 한국교육과정평가원 수능 기출, 6/9월 모평 | 최소주의, 흑백, 선굵기 균일, 고해상도 벡터 |
| A2 공교재 | EBS 수능특강/완성, 중·고 교과서 (천재·미래엔·동아·비상) | 2-톤 강조, 교육적 보조선 풍부 |
| A3 문제집 | 쎈, 마플, 블랙라벨, RPM, 일품, 개념원리 | 출판사별 색조합 차별화 |
| A4 학원교재 | 대치동 주요 학원 자체제작 | 정보 밀도 극대 |
| A5 외국 비교군 | AMC/AIME, IB, A-level, MIT OCW | 국내 vs 해외 관행 차이 |

**측정 항목 (각 군별)**
- 주요 도형 선 굵기 (pt, 0.4–1.5)
- 보조선(dashed) 선 굵기와 패턴 (on/off pt)
- 점 크기 (filled circle radius)
- 라벨 폰트 크기 (pt)와 패밀리 (serif/sans)
- 도형 외곽 여백 비율 (padding/figure width)
- 색상 팔레트 (Pantone/HEX 또는 gray tone)
- 마킹 스트로크 길이 (동변 표시 `|` 길이)

**우선 출처 (무료 공개·열람 가능)**
- `assessment.re.kr` — 평가원 기출 PDF
- `ebsi.co.kr` — EBS 수능특강 샘플
- 에듀넷 교과서 샘플 페이지
- `arxiv.org` 수학 교육 논문

### AXIS B · 텍스트 배치 관례 [P0]
**목표**: 라벨을 어디에 놓을지의 **전문가 규칙**을 조건문으로 공식화.

**세부 과제**
- B1 **정점(vertex) 라벨 방위 규칙**
  - 외각 이등분선 방향 원칙 (삼각형 A 꼭짓점 → BC 반대 방향)
  - 다각형 일반화: 외각 평균 벡터
  - 겹침 발생 시 우선순위 (이웃 정점 > 변 라벨 > 각 라벨)
  - tkz-euclide 매핑: `above/below/left/right` 8방위 vs `anchor=...` 정밀 지정
- B2 **각 라벨 (숫자+°) 위치**
  - 각 이등분선 위 `pos=0.6–0.8` 관례 (한국 교과서 측정값 확보 필요)
  - 좁은 각(≤30°) 예외 처리: 외부 배치 + leader line
  - 중심(vertex)에서의 거리 함수 (각 크기 반비례?)
- B3 **변 길이 라벨 위치**
  - 변 중점에서 **외측 수직** 오프셋 표준 거리 (pt)
  - 내부 라벨이 필요한 경우 (대각선, 중선) fill=white 처리
  - 기울어진 변: 라벨을 변 방향과 평행으로 회전 vs 수평 유지 (국내 관례 확인 필요)
- B4 **좌표평면 함수식 라벨**
  - 곡선의 평평한 부분 vs 가파른 부분에서의 위치
  - 교점 라벨 (A, B 등)과 함수식 라벨의 거리
  - 한국 교과서 관례: `y=f(x)` 표기 위치
- B5 **한글·수식 혼용**
  - "점 A", "선분 AB", "∠B" 표기의 한글 위치
  - 한국 교과서의 생략 관례 (한글 없이 기호만)
  - 라벨 내부 공백/kerning

**산출 포맷**: 조건문 트리 + tkz-euclide `anchor` / `pos` 매핑표

### AXIS C · 타이포그래피 체계 [P0]
**목표**: 도형 내부 텍스트의 폰트·크기·스타일 계층을 수치로 고정.

**세부 과제**
- C1 **폰트 패밀리 매칭**
  - 본문: Computer Modern (LaTeX 기본) vs Times/Adobe Garamond (출판사) vs Noto Serif (오픈소스)
  - 한글: 바탕체 / 맑은고딕 / Noto Sans KR / Pretendard — 수능은 어느 것?
  - 수학 기호: Latin Modern Math vs STIX vs Asana Math
  - XeLaTeX/LuaLaTeX 프리앰블 템플릿 3종 (시험지/교과서/현대)
- C2 **크기 계층 (pt 수치)**
  - 최상위 본문: 10–11pt 가정
  - 점 라벨(A, B): ?
  - 변 길이: ?
  - 각도 숫자: ?
  - 좌표 눈금: ?
  - 도표 제목: ?
  - → LaTeX 매크로(`\small/\footnotesize/\scriptsize`)와 대응표
- C3 **이탤릭 vs 로만 규칙**
  - 변수: italic (수학 이탤릭) — 자동
  - 점 이름: ISO 80000-2 권고로는 upright이나 국내 관행 혼재 (`$A$` vs `$\mathrm{A}$`)
  - 함수 이름: sin, log 등 upright (자동)
  - 좌표 (x,y): italic
- C4 **특수 기호 일관성**
  - 각도 기호: `^\circ` 표준 (skill.md에도 이미 규정)
  - 평행 기호: `\parallel` vs `/\!/`
  - 수직 기호: `\perp`
  - 닮음: `\sim`, 합동: `\equiv`

**산출 포맷**: 두 프리셋 프리앰블 코드 + 크기 계층 표

### AXIS D · 점선 길이표시 세밀화 [P0·★최우선]
**목표**: 사용자가 특별히 강조한 "점선으로 길이 표시"의 **모든 변형과 세부 파라미터**를 망라.

**세부 과제**
- D1 **Extension line (확장 보조선) 관례**
  - 끝점에서의 **공백**(gap): 0, 0.5pt, 1pt — 한국 교과서는?
  - 연장 길이: 치수선 넘어 얼마나? (0, +1pt, +2pt overshoot)
  - 굵기: 0.3pt–0.5pt
  - 패턴: `dashed` vs `dotted` vs `dash pattern=on 1pt off 1pt`
- D2 **Dimension line (치수선 본체)**
  - 직선 vs 호(arc) — 한국 관례 비교
  - 화살표: 있음(`<->`) vs 없음 vs 짧은 serif(`|-|`)
  - 화살표 모양: `latex`, `stealth`, `to` 선택 기준
  - 굵기: 본체 0.4pt가 교과서 표준인지 확인
- D3 **Leader line (좁은 구간 외부 끌어내기)**
  - 짧은 변(<1cm) 라벨을 외부로 뺄 때 패턴
  - L자형 / 사선 / 곡선 leader
- D4 **라벨 삽입 방식**
  - `fill=white, inner sep=2pt` (skill.md 방법 2)가 한국 표준인지
  - break-line 방식 (치수선을 끊어 라벨 삽입)
  - 라벨-치수선 오프셋 (above=2pt 등)
- D5 **동치 마킹**
  - `|`, `||`, `|||` 길이와 간격
  - `/`, `//` 대안 (일부 출판사)
  - 각도 동치: 호 위 `|` 마킹
- D6 **특수 상황**
  - 원호 길이 표시
  - 부채꼴 반지름·호의 길이 중복 표시
  - 닮음 삼각형 대응 변 색깔+마킹 조합
  - 음수 길이(방향) 또는 절댓값 표시
- D7 **치수선 방향 규칙**
  - 수평 변: 아래로 vs 위로 (관례)
  - 수직 변: 오른쪽 vs 왼쪽
  - 경사 변: 주-보조 구분
  - 중첩 피하기 (평행 치수선 스택)

**산출 포맷**:
- 모든 변형의 렌더링 카탈로그 (fig-D01 ~ fig-D30+)
- tkz-euclide / 순수 TikZ 코드 쌍
- 선택 결정 트리 (if 수평, else if 경사, ...)

### AXIS E · 선·색·채움 [P2]
- E1 선 굵기 계층 (주도형 / 보조선 / 축 / 그리드)
- E2 색상 전략
  - 흑백 (시험지 표준)
  - 2-tone (흑 + accent: 강조 영역)
  - 4-color (교과서 최신판)
  - 각 전략의 RGB/HEX 팔레트
- E3 채움 패턴
  - `opacity=0.1–0.3` 균일 음영
  - 빗금 (TikZ `patterns` 라이브러리): `north east lines`, `dots`, `crosshatch`
  - 중첩 영역의 의미 전달 (AND / OR / XOR)

### AXIS F · 그래프·좌표평면 [P1]
**주의**: tkz-euclide 범위 밖 → **pgfplots** 또는 `\draw plot` 사용. 현 skill.md는 "예외사항"으로 제외했으나 수능 해석기하·미적분 빈출.

- F1 축 그리기 관례
  - 화살표 스타일 (stealth / latex / to)
  - 0 표기 여부, O(원점) 라벨
  - 축 레이블 (x, y) 위치: 축 끝 vs 축 옆
- F2 눈금(ticks)
  - 간격, 숫자 표기 밀도
  - 주눈금 vs 부눈금
- F3 격자(grid): `very thin, gray!30, densely dotted`
- F4 함수 곡선
  - `smooth`, `samples=200`
  - 정의역 밖 점선 연장
- F5 특수점 강조 (교점, 극값, 변곡점) — 채움 원 + 라벨
- F6 영역 음영 (적분)
- F7 점근선 dashed
- F8 함수식 라벨 배치

### AXIS G · 3D 입체도형 [P1]
**주의**: tkz-euclide 2D 전용 → **tikz-3dplot** 또는 `pgfplots` `view`.

- G1 투영 방식: isometric / cabinet / oblique 선택 기준
- G2 숨은 모서리 dashed 표기
- G3 면 채움 음영
- G4 뒷면 엣지 굵기 감소 (0.3pt 등)
- G5 수능 출제 빈도 높은 입체 프리셋 (정사면체, 정육면체, 정팔면체, 원뿔, 원기둥, 구, 반구)

---

## 2. 병렬 실행 트랙

### 의존 관계 다이어그램
```
Phase 0 (이 문서) ─┬→ Phase 1 병렬 리서치 ─→ Phase 2 통합 ─→ Phase 3 스킬 업데이트 PR
                   │
                   ├─ Track 1 Claude (AXIS B, D)  ← P0 집중
                   ├─ Track 2 Codex (AXIS A, C)   ← 코퍼스 수집·측정
                   ├─ Track 3 Explore agent (기존 매뉴얼 깊이 파기)
                   └─ Track 4 General-purpose (AXIS E, F, G)
```

### Track 1 — Claude 메인 (현 세션)
**담당**: AXIS B (텍스트 배치), AXIS D (점선/치수선) — **P0**
- tkz-euclide.pdf (프로젝트 root) 섹션별 정독
- skill.md 기존 패턴 확장·반례 찾기
- AXIS D의 30+ 변형 카탈로그 직접 작성
- WebSearch: "한국 수학 교과서 도형 표기 관례", "dimension line convention"
- **왜 Claude 메인이 P0를 맡나**: 사용자 최우선 영역이라 샌드박스 시행착오 비용↓

### Track 2 — Codex CLI (병렬·서브)
**담당**: AXIS A (코퍼스 수집), AXIS C (타이포그래피 측정)
- `codex` 스킬 호출로 별도 CLI 세션 스폰
- PDF 다운로드·이미지 추출·pt/px 측정 자동화 (Python + `pdfplumber`/`PyMuPDF`)
- 코퍼스 5군 × 각 10개 도형 = 50개 샘플 목표
- 측정 결과를 CSV로 export → Claude 메인이 통합
- **왜 Codex**: 대량 파일 조작·측정 스크립트는 별도 세션이 효율적

### Track 3 — Explore 서브에이전트
**담당**: 기존 자원 심층 분석
- `tkz-euclide.pdf` (1.1MB)와 `tkz-euclide_unlocked.pdf` 전체 TOC 추출
- 현 `geometry-figure/skill.md` 1018줄의 **미커버 영역** 목록화
- `test_figures/*.tex` 4개 파일의 스타일 패턴 추출
- thoroughness: **very thorough**

### Track 4 — General-purpose 서브에이전트
**담당**: AXIS E/F/G — tkz-euclide 범위 밖 확장
- pgfplots 매뉴얼 주요 섹션 추출
- tikz-3dplot 사용 예 수집
- 수능 3D 문제 빈출 프리셋 정리

### 트랙 동기화
- 공통 파일: `research/SHARED-NOTES.md` — 발견 즉시 공유
- 측정값 공통 포맷: `research/measurements.csv` (출처, 선굵기pt, 라벨pt, …)
- 이미지 코퍼스: `research/corpus/<군>/<id>.png` + `id.json` 메타

---

## 3. 산출물 디렉토리

```
research/
├── PLAN.md                          ← 이 파일
├── SHARED-NOTES.md                  ← 실시간 공유 노트
├── measurements.csv                 ← 정량 측정 통합
├── corpus/
│   ├── A1_suneung/                  ← 수능 기출 스크린샷
│   ├── A2_ebs_textbook/
│   ├── A3_workbook/
│   ├── A4_hagwon/
│   └── A5_foreign/
├── 01_publisher-catalog/            ← AXIS A
│   ├── A1-suneung.md
│   ├── A2-ebs-textbook.md
│   ├── A3-workbook.md
│   ├── A4-hagwon.md
│   ├── A5-foreign.md
│   └── SUMMARY-comparison-table.md
├── 02_text-placement/               ← AXIS B (P0)
│   ├── B1-vertex-labels.md
│   ├── B2-angle-labels.md
│   ├── B3-length-labels.md
│   ├── B4-coordinate-labels.md
│   └── B5-korean-mix.md
├── 03_typography/                   ← AXIS C (P0)
│   ├── C1-font-families.md
│   ├── C2-size-hierarchy.md
│   ├── C3-italic-roman.md
│   ├── C4-symbols.md
│   └── preambles/
│       ├── preset-exam.tex
│       ├── preset-textbook.tex
│       └── preset-modern.tex
├── 04_dashed-dimension/             ← AXIS D (★P0 최우선)
│   ├── D1-extension-lines.md
│   ├── D2-dimension-lines.md
│   ├── D3-leader-lines.md
│   ├── D4-label-insertion.md
│   ├── D5-equality-marks.md
│   ├── D6-special-cases.md
│   ├── D7-direction-rules.md
│   ├── catalog/                     ← fig-D01.tex ... fig-D30+.tex
│   └── DECISION-TREE.md
├── 05_line-color-fill/              ← AXIS E
├── 06_graphs-coords/                ← AXIS F (pgfplots)
├── 07_solid-3d/                     ← AXIS G (tikz-3dplot)
├── DESIGN-SYSTEM.md                 ← 최종 통합 디자인 시스템 문서
├── TKZ-PATTERNS.md                  ← 재사용 가능 코드 스니펫 총집합
└── SKILL-UPDATE-PROPOSAL.md         ← geometry-figure/skill.md 수정 PR 초안
```

---

## 4. 단계별 타임라인

| Phase | 기간(추정) | 내용 | 산출물 |
|-------|----------|------|-------|
| 0 현재 | 완료 | PLAN.md 작성, 디렉토리 골격, 태스크 등록 | 이 문서 |
| 1 코퍼스 | 2h | Track 2가 50개 샘플 수집 + 측정 | corpus/, measurements.csv |
| 2 리서치 | 3h | Track 1–4 병렬 실행, AXIS별 MD 작성 | 01-07/*.md |
| 3 패턴화 | 1.5h | AXIS D 카탈로그 30+ tex 작성·빌드 테스트 | 04_dashed-dimension/catalog/*.tex+pdf |
| 4 통합 | 1h | DESIGN-SYSTEM.md, TKZ-PATTERNS.md 작성 | 통합 문서 |
| 5 스킬반영 | 1h | SKILL-UPDATE-PROPOSAL.md + 실제 skill.md diff | PR 초안 |

총 추정 **~8.5시간** (Claude 메인 기준, 병렬로 체감 ~4.5시간)

---

## 5. 성공 기준 (Acceptance Criteria)

**정량**
- [ ] AXIS D 카탈로그 ≥ 30 변형 (tex + 컴파일된 pdf)
- [ ] measurements.csv 엔트리 ≥ 50 샘플
- [ ] 출판사 5군 × 각 ≥ 8 도형 분석
- [ ] `preambles/*.tex` 3종 컴파일 성공

**정성**
- [ ] DESIGN-SYSTEM.md에 "수능 vs EBS vs 교과서 vs 문제집" 정량 비교표
- [ ] 라벨 배치 8방위 결정 트리가 실제 tkz-euclide `above/below left` 매핑과 일치
- [ ] 점선 치수 결정 트리가 사용자 제시 4개 예시(`1.md`–`3.md`)에 대해 올바른 스타일 추천
- [ ] SKILL-UPDATE-PROPOSAL.md가 기존 skill.md와 diff 형식으로 제시되고 중복·충돌 없음

**검증 방법**
- 샘플 문제 5개(`1.md`, `2.md`, `3.md` + 추가 2개)로 업데이트 전/후 스킬 실행 결과를 PDF로 비교
- 교육 전문가(=사용자) 리뷰 1라운드

---

## 6. 위험·미지수 (Risks & Unknowns)

| 항목 | 위험 | 완화책 |
|------|------|--------|
| 저작권 | 출판사 교재 PDF 재배포 불가 | 사내 리서치(공정이용), 스크린샷 해시만 저장, 공개 문서에는 측정값만 인용 |
| 평가원 스타일 일관성 | 기출별 미세 차이 가능 | ≥3회차 크로스체크 후 평균값 사용 |
| tkz-euclide 표현 한계 | 3D·그래프 커버 불가 | AXIS F/G는 pgfplots/tikz-3dplot 별도 섹션, skill.md는 anchor+링크만 제공 |
| 한글 폰트 라이선스 | 배포 프리앰블의 기본 폰트 선택 | 상용 폰트 대신 Noto/Pretendard/Hanyang 공개 폰트 권장 |
| 측정 정확도 | PDF→PNG→픽셀 측정은 DPI 의존 | 원본 PDF 벡터 파싱(`pdfplumber`) 우선, 래스터는 검증용 |
| Codex 병렬 세션 실패 | CLI 환경 이슈 | 실패 시 Track 2를 general-purpose 서브에이전트로 승격 |

---

## 7. 바로 다음 액션 (Ready to execute)

**이 플랜 승인 후 즉시 실행:**

1. **Track 2 (Codex)** 스폰: AXIS A 코퍼스 수집 시작
2. **Track 3 (Explore)** 스폰: tkz-euclide.pdf TOC + skill.md 미커버 영역 보고
3. **Track 4 (general-purpose)** 스폰: pgfplots/tikz-3dplot 핵심 섹션 추출
4. **Track 1 (이 세션)**: AXIS D catalog 30+ 변형 tex 작성 개시

병렬 실행 → Phase 2 시작점에서 통합.

---

## 8. 부록 — 사용자 예제 문제와 대응 AXIS

사용자가 이미 제공한 `1.md`, `2.md`, `3.md`의 도형은 모두 **AXIS B + D**의 즉시 적용 대상:

- `1.md`: 이등변삼각형 ∠BAC=40°, CD=BC=CE → **각 마킹(B2) + 동변 마킹(D5) + 라벨 배치(B1)**
- `2.md`: 평행사변형 중점 문제 → **대각선 dashed 보조선(D1) + BP=4 치수선(D2) + 내부 라벨(B3)**
- `3.md`: 20° 이등변 3중 이등변 구조 → **다층 각 라벨(B2) + 동변 3계층 마킹(D5)**

→ 각 예제는 AXIS D 카탈로그의 "real-world 검증" 샘플로 재사용.

---

**End of PLAN.md** · 다음 단계: 승인 후 Phase 1 트랙 병렬 스폰.
