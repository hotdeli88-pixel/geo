## Skills

커스텀 검증 및 유지보수 스킬은 `.claude/skills/`에 정의되어 있습니다.

| Skill | Purpose |
|-------|---------|
| `verify-implementation` | 프로젝트의 모든 verify 스킬을 순차 실행하여 통합 검증 보고서를 생성합니다 |
| `manage-skills` | 세션 변경사항을 분석하고, 검증 스킬을 생성/업데이트하며, CLAUDE.md를 관리합니다 |
| `geometry-figure` | 기하 문제를 분석하여 tkz-euclide 기반의 정확한 기하 도형 LaTeX 코드를 생성합니다 |
| `gf2` | geometry-figure v2 — 프리셋 스타일(수능/교과서/문제집/학원/현대), 8방위 라벨 배치, 치수선 결정 트리, 시각 검증 루프 포함. 기하 도형 생성 시 이 스킬을 우선 사용합니다 |
| `gratik` | PGFplots 기반 좌표평면·함수 그래프 전용 스킬. 수능·중고등 교과서 스타일의 축, 눈금, 격자, 함수, 점, 보조선, 영역 음영을 정확하게 생성합니다 |
