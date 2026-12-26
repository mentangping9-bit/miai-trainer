# MIAI Trainer — On-Device 4-Player Riichi Mahjong AI Trainer

**100% 브라우저 온디바이스(무서버 · 완전 무료) 4인 리치 마작 AI 대국 · 다중 엔진 복기 · 국면 노트 & 2D What-If 편집기**  
**100% On-Device (Zero-Server · Free) 4-Player Riichi Mahjong AI Match, Multi-Engine Review, Position Notebook & 2D What-If Editor**

[![Live App](https://img.shields.io/badge/Play_Now-GitHub_Pages-10B981?style=for-the-badge)](https://mentangping9-bit.github.io/miai-trainer/)
[![Languages](https://img.shields.io/badge/UI-한국어_%7C_日本語_%7C_English-6366F1?style=for-the-badge)](https://mentangping9-bit.github.io/miai-trainer/?lang=en)
[![Inference](https://img.shields.io/badge/AI-100%25_Local_WebGPU_%2F_WASM-0EA5E9?style=for-the-badge)](#architecture-offline-privacy)

> **바로 실행 / Play Now:**  
> 🇰🇷 한국어: [https://mentangping9-bit.github.io/miai-trainer/?lang=ko](https://mentangping9-bit.github.io/miai-trainer/?lang=ko)  
> 🇯🇵 日本語: [https://mentangping9-bit.github.io/miai-trainer/?lang=ja](https://mentangping9-bit.github.io/miai-trainer/?lang=ja)  
> 🇺🇸 English: [https://mentangping9-bit.github.io/miai-trainer/?lang=en](https://mentangping9-bit.github.io/miai-trainer/?lang=en)

**문서 이동 / Jump to Guide:** [🇰🇷 한국어 사용 설명서](#korean-guide) · [🇺🇸 English User Guide](#english-guide) · [📜 라이선스 및 출처 / Licenses & Credits](#licenses-credits)

---

### 스크린샷 미리보기 / Screenshots

| 다중 엔진 색상별 동시 그래프 · 3색 위험도 (PC) | 선택 모델별 결과표 · 공통 악수 리포트 |
| :---: | :---: |
| ![Multi-Engine Review](docs/screenshots/01_multi_engine.png) | ![Match Report & Consensus](docs/screenshots/02_match_report.png) |

| 2D 국면 편집기 (What-If Sandbox) | 모바일 스와이프 복기 · 동시 그래프 |
| :---: | :---: |
| ![2D Position Editor](docs/screenshots/04_position_editor.png) | <img src="docs/screenshots/05_mobile_swipe.png" alt="Mobile Review Scrubber" width="260" /> |

*(스크린샷은 일본어 UI 예시이며, 앱 상단 `한 / 日 / EN` 버튼으로 한국어·일본어·영어를 즉시 전환할 수 있습니다. / Screenshots show the Japanese UI; switch instantaneously between Korean, Japanese, and English via `한 / 日 / EN`.)*

---

<a id="korean-guide"></a>

# 🇰🇷 한국어 사용 설명서

## 1. 소개 & 핵심 특징

**MIAI Trainer**는 별도 서버나 설치 없이 PC·스마트폰 브라우저에서 바로 실행되는 **4인 리치 마작(아카아리) AI 연습 및 복기 도구**입니다.  
모든 AI 추론은 접속자 기기의 **WebGPU 또는 WASM(CPU)**에서 로컬로 실행되므로 대기열·이용료·서버 지연이 없으며, 모델 파일을 최초 1회 내려받은 뒤에는 브라우저 오프라인 캐시(OPFS + Service Worker)로 재방문 시 바로 구동됩니다.

- **총 6개 오픈소스 마작 AI 모델 지원**: `Miai A / B / C / H`, `Epsilon-Prism v760`, `PxR 7M v1.2`
- **경량 단일 엔진 구동 원칙**: 실전 대국 중에는 고른 AI 모델 1개 워커만 메모리에 올려 모바일에서도 가볍게 동작하며, 대국 종료 후 복기에서 여러 모델을 순차 실행해 비교할 수 있습니다.
- **다중 엔진 색상별 동시 그래프 & 공통 악수**: 2개 이상 모델로 해석한 수순에서는 각 엔진의 추천 확률을 손패 위·후로/리치 바에 고유 색상 막대로 동시에 표시하고, 모든 모델이 공통으로 배제한 **공통 악수**를 자동 추출합니다.
- **국면 북마크 · 학습 메모 · 2D 국면 편집기(Edit)**: 대국/복기 중 궁금한 국면을 1탭으로 저장하고, 손패·버림패·점수·도라·후로·리치를 수정해 AI 재분석 및 그 국면부터 이어 치기가 가능합니다.
- **중단 대국 자동 이어 치기**: 대국 중간에 나가거나 브라우저를 닫아도 로컬 IndexedDB에 자동 저장되어, 재접속 시 로비 또는 `기록` 탭에서 해당 국부터 이어 칠 수 있습니다.
- **3개 국어 UI (`한 / 日 / EN`)**: 한국어(작혼 한섭 용어), 일본어(天鳳·雀魂 용어), 영어(Riichi Mahjong 표준) 즉시 전환.

---

## 2. 지원 AI 모델 안내

| 모델 | 성향 / 특징 | EV 손실 단위 | 최초 다운로드 용량 (OPFS 캐시 후 0 MB) |
| --- | --- | --- | --- |
| **Miai A** | 탑 우선 공격형 (`[9, 3, 3, 1]`) | 고유 EV (`pt`) | `49.1 MB` (`A·B·C` 공유) |
| **Miai B** | 공수 균형 표준형 (`[6, 6, 6, 1]`) | 고유 EV (`pt`) | `A·B·C` 공유 (`0 MB` 추가) |
| **Miai C** | 라스 회피 수비형 (`[3, 3, 9, 1]`) | 고유 EV (`pt`) | `A·B·C` 공유 (`0 MB` 추가) |
| **Miai H** | 별도 가중치 라스 회피 특화 | 고유 EV (`pt`) | `49.1 MB` (`H` 선택 시 지연 로드) |
| **Epsilon-Prism v760** | 경량 FP32 ONNX 모델 | **Miai C/H 기준 환산 EV (`×45` 환산)** | `6.8 MB` (+ ONNX 런타임 WASM `27.4 MB` 최초 1회) |
| **PxR 7M v1.2** | 정책 전용 ONNX + Rust WASM | 미지원 (`—`, 일치율·악수율 중심) | `22.2 MB` (ONNX 런타임 공유) |

> **EV 손실(`pt`) 참고**: Miai 4인 공식 `pt`는 순위점(예: Miai C/H `[+30, +15, 0, -45]`) + 소지점 `(점수 - 25,000) / 10,000` 기준입니다. Epsilon-Prism은 원본 천봉 보상(`[+2/3, +1/3, 0, -1]`)에 `×45`를 곱해 Miai C/H 순위 보상과 정확히 일치시켰습니다.  
> **5단계 EV 손실 분류 (클릭 시 1번째 → 2번째 → 3번째 순환 이동)**:  
> `기타 불일치` (`-0.01~0.1`) · `부정확?!` (`-0.1~0.3`) · `실수?` (`-0.3~0.6`) · `대실수??` (`-0.6~1.0`) · `치명적 실수????` (`-1.0↑`)

---

## 3. 단계별 사용 방법

### ① 대국 시작 (`대국` 탭 · 로비)
1. **대국 형식 선택**: `동풍전` 또는 `반장전`, `서입 허용 (3만점 미만)` 여부를 고릅니다.
2. **AI 모델 설정**:
   - **Miai (`A/B/C/H`)** 선택 시 내 복기 모델과 하가·대면·상가 3명의 봇 모델을 좌석별로 자유롭게 조합하거나 프리셋(`전원 C`, `A·B·C 혼합`, `전원 H`)을 적용할 수 있습니다.
   - **Prism / PxR** 선택 시 해당 모델 1개로 3인 상대와 실시간 복기를 가볍게 구동합니다.
3. **조작 및 편의 설정**:
   - **타패 방식**: `2탭(추천)` / `1탭` / `위로 스와이프`
   - **3단계 실시간 AI 피드백**: `AI: OFF` (실전 집중) / `AI: 직후` (타패 직후 상단 논블로킹 바 표시) / `AI: 상시` (타패 전 손패 위 추천 막대 + 후로 추천 바 표시)
   - **작혼 어시스트**: 도라 하이라이트, 바닥/손패 동일패 강조, 텐파이 대기패 및 남은 매수 표시, 후리텐·역없음 경고, 현물 표시
   - **사운드 & 보이스**: 효과음 및 `VOICEVOX:四国めたん` 발성 지원 (`설정·라이선스`에서 사용자 커스텀 사운드 교체 가능)
4. **`대국 시작`**을 누릅니다. 첫 실행 시 선택한 모델 파일을 내려받아 SHA-256 검증 후 로컬에 캐시합니다.

### ② 실전 대국 중 기능
- **상대별 3색 방총 위험도 (`위험도` 토글)**:
  - 보드 각 상대 명찰과 우하단 범례에 색상이 고정 표시됩니다: **하가(청록 `#22D3EE`) · 대면(노랑 `#FBBF24`) · 상가(분홍 `#FB7185`)**.
  - 손패 아래 3줄 마이크로 바로 상대별 위험도를 한눈에 보고, PC 호버 또는 모바일 선택 시 정확한 `%` 수치를 확인할 수 있습니다.
- **대국 유틸리티**: `자동화료`, `울기 스킵(노나키)`, `자동 쯔모기리`, **`무르기 (Undo)`** (직전 내 판단 시점으로 즉시 복원).
- **1탭 국면 저장 (`★`) & 즉시 메모**:
  - 대국 중 애매한 장면에서 `★` 버튼(단축키 `S`)을 누르면 대국 흐름을 끊지 않고 국면이 즉시 저장됩니다.
  - 화면에 뜨는 토스트의 **`메모 적기`**를 누르거나 `★` 버튼을 길게 누르면(0.5초) **AI 대국이 자동 일시정지**되며, 메모와 태그(`#수비`, `#리치판단`, `#후로`, `#패효율`, `#점수상황`, `#의문`)를 저장하자마자 대국이 바로 재개됩니다.
- **대국 중 중간 복기**: 메뉴에서 `복기`를 열어 지금까지 친 수순을 다른 AI 모델로도 확인한 뒤 `대국 복귀`를 누르면 원래 대국 엔진과 세션이 자동 복구되어 이어서 칠 수 있습니다.
- **중단 후 이어 치기**: 대국 중 로비로 나가거나 브라우저를 닫아도 현재 국 시작 상태(국 정산 화면이었다면 다음 국)가 로컬에 자동 저장됩니다. 다시 접속하면 로비 상단에 **「전에 하던 대국이 있습니다. 이어서 치시겠습니까?」** 카드가 나타나며, `기록` 탭의 `진행중` 대국 카드에서도 **`이어 치기`**로 언제든 재개할 수 있습니다.

### ③ 대국 종료 · 다중 모델 결과표 · 공통 악수 (`대국 리포트`)
1. 대국이 끝나면 정산 창 하단의 **「복기할 모델 선택」** 카드에서 비교할 모델(`핵심 3종`, `전체 6종`, 또는 원하는 2~6개 조합)을 체크하고 **`선택한 N개 모델로 복기 · 결과표 & 공통 악수 보기`**를 누릅니다.
2. 리포트 화면에서 엔진 1개씩 순차 분석(언제든 `취소` 가능)이 진행되며 결과를 로컬에 캐시합니다.
3. **선택 모델별 결과표 & 5단계 실수 분포**: 모델별 **등급/레이팅 · 1순위 일치율 · 악수율(횟수) · 평균 EV · 누적 EV · 5단계 실수 분포(`기타 / ?! / ? / ?? / ????`)**를 비교하고, 각 단계 카운트(예: `대실수?? 3`)를 클릭할 때마다 해당 지점으로 순서대로(1번째 → 2번째 → 3번째 → 1번째) 자동 이동합니다.
4. **공통 악수**: 선택한 **모든 모델이 공통으로 추천하지 않은 수순**만 추려 보여줍니다. 항목을 탭하면 복기 뷰어의 정확히 그 수순으로 이동합니다.

### ④ 복기 뷰어 (`ReviewViewer`) & 다중 엔진 색상별 동시 그래프
- **색상별 동시 그래프**: 현재 수순에 2개 이상 엔진 해석이 있으면 손패 위와 후로/리치 비교 박스에 엔진별 색상 막대가 나란히 표시됩니다.
  - `A` 하늘 · `B` 보라 · `C` 초록 · `H` 금색 · `Prism` 분홍 · `PxR` 주황
  - 손패 바로 위 범례 칩(`■ B 9만 64%`, `■ Prism 5삭 58%`, `■ PxR 9만 76%`)을 눌러 기준 모델을 바꾸거나 우측 **`동시 그래프 / 단일 그래프`** 버튼으로 전환할 수 있습니다.
- **하단 타임라인 드르륵 스크러버**: PC 마우스 드래그 또는 모바일 터치 스와이프로 하단 EV 손실 타임라인을 좌우로 밀면 수순이 부드럽게 연속 이동합니다.
- **8버튼 네비게이션**: `이전 국 / 이전 수 / 이전 악수 / ◀ / ▶ / 다음 악수 / 다음 수 / 다음 국` + `◀ 공통 / 공통 ▶` 공통 악수 점프 + `상대 패` 공개/숨김 토글 + `이어 치기`.

### ⑤ 국면 노트 & 2D 국면 편집기 (`국면 노트` 탭 / `편집`)
- 저장한 국면을 검색어·태그·메모 유무·모델별로 필터링해 복습할 수 있습니다.
- **`국면 편집 (Edit)`**:
  - **손패 · 차례 탭**: `내 차례 (14장)` 또는 `울기 판단 (13장)` 전환, 손패 패 탭 → 34종 패 팔레트로 교체(136장 패 보존·적도라 중복 자동 검증).
  - **국면 · 도라 · 점수 탭**: 장/국, 오야, 본장, 리치봉, 도라 표시패(최대 5장), 4가 점수(`±1k / ±5k` 또는 직접 입력) 수정.
  - **버림패 · 후로 · 리치 탭**: 좌석별 리치 ON/OFF, 후로 추가/삭제, **버림패 제자리 교체·삭제** (2D 보드의 강 또는 탭 목록에서 버림패를 직접 클릭해 선택 → 아래 팔레트에서 바꿀 패 선택 시 순서·리치 선언패·쯔모기리 속성을 유지한 채 제자리 교체; 별도 `삭제` 버튼·`Delete` 키 및 `+ 버림패 추가` 지원).
- 편집 후 **`AI 재분석`**을 누르면 원본 1순위와 편집 후 1순위를 바로 비교할 수 있고, **`편집본 저장`**(What-If 변형 기록) 또는 **`이어 치기`**로 그 국면에서 바로 대국해 볼 수 있습니다.
- **`설정·라이선스` 탭**: 모든 대국 기록과 국면 노트·메모를 **JSON 백업 파일로 내보내기 / 병합 가져오기**할 수 있습니다.

---

## 4. 키보드 단축키 & 조작 요약

| 화면 | 입력 | 동작 |
| --- | --- | --- |
| 실전 대국 | `A` | 실시간 AI 복기 모드 전환 (`OFF` → `직후` → `상시`) |
| 실전 대국 | `Z` | 직전 수로 무르기 (`Undo`) |
| 실전 대국 | `S` | 현재 국면 1탭 저장 (`★`) |
| 실전 대국 | 테이블 우클릭 | 울기 창에서 빠른 `스킵` / 내 차례에서 빠른 `쯔모기리` |
| 실전 대국 | `★` 길게 누르기 (0.5초) | 국면 저장 + 자동 일시정지 후 메모 시트 열기 |
| 실전 대국 | 중앙 점수판 클릭 (`Enter` / `Space`) | 현재 점수 ↔ 나 기준 점수차 표시 전환 |
| 복기 뷰어 | `←` / `→` | 이전 수 / 다음 수 이동 |
| 복기 뷰어 | `Shift + ←` / `Shift + →` | 이전 악수 / 다음 악수 점프 |
| 복기 뷰어 | `H` | 상대 손패 공개 / 숨김 전환 |
| 복기 뷰어 | `S` | 현재 복기 수순 국면 노트에 저장 |
| 복기 뷰어 | `Esc` | 복기 닫기 / 대국 복귀 |
| 복기 뷰어 | 하단 타임라인 드래그 | 마우스·터치 연속 이동 ("드르륵" 스크러빙) |

---

## 5. 아키텍처 · 오프라인 캐시 · 개인정보

- **무서버(Zero-Server) 설계**: 모든 게임 규칙, AI 추론, 패보·메모 저장이 사용자 브라우저 내부(WebGPU/WASM + IndexedDB + OPFS)에서만 처리됩니다. 외부 서버로 패보나 개인정보를 전송하지 않습니다.
- **PWA 앱처럼 설치**: Chrome/Edge(PC·Android)의 "앱 설치" 또는 Safari(iOS)의 "홈 화면에 추가"를 사용하면 전체 화면 앱처럼 실행할 수 있습니다.
- **로컬에서 직접 띄우기 (정적 배포본)**: 이 저장소는 빌드 완료된 정적 PWA 배포본이므로, 클론 후 아무 정적 HTTP 서버로 바로 실행할 수 있습니다.
  ```bash
  git clone https://github.com/mentangping9-bit/miai-trainer.git
  cd miai-trainer
  npx serve .
  # 또는: python -m http.server 8080
  ```

---
---

<a id="english-guide"></a>

# 🇺🇸 English User Guide

## 1. Overview & Key Features

**MIAI Trainer** is a **100% on-device, zero-server, free 4-player Riichi Mahjong (Aka-ari) AI practice and review web app** built for both desktop and mobile browsers.  
All neural network inference runs locally inside your browser via **WebGPU or WASM (CPU)** — no backend queues, no accounts, and no server fees. Once a model weight file is downloaded on first use, it is verified by SHA-256 and cached locally in browser OPFS + Service Worker for instant offline reloads.

- **6 Open-Source Mahjong AI Models**: `Miai A / B / C / H`, `Epsilon-Prism v760`, and `PxR 7M v1.2`.
- **Lightweight Single-Worker Runtime**: Only **one active AI engine worker** is loaded in memory at a time during live play and sequential multi-model review, keeping mobile RAM usage low.
- **Multi-Engine Simultaneous Color Bar Graphs & Consensus Blunders**: When 2+ models evaluate a decision, side-by-side color-coded bars appear above every hand tile and inside call/riichi comparison boxes, alongside an automatic **Consensus Blunder** list of moves rejected by every selected engine.
- **1-Tap Position Bookmarks, Study Memos & 2D What-If Position Editor**: Save tricky spots mid-game with a single tap, take notes without losing your place, edit tiles/discards/scores/dora/melds/riichi in 2D, re-analyze with AI, and **Play On** from any edited scenario.
- **Automatic Interrupted Match & History Resume**: Unfinished matches are checkpointed locally in IndexedDB with **zero server load** — resume from the interrupted hand on Lobby reload or directly from the `History` tab.
- **3-Language UI (`KO / JA / EN`)**: Instant zero-reload switching between Korean, Japanese, and English via `한 / 日 / EN` or URL query (`?lang=ko|ja|en`).

---

## 2. Supported AI Models

| Model | Playstyle / Profile | EV Loss Metric | Initial Download (0 MB on repeat visits via OPFS) |
| --- | --- | --- | --- |
| **Miai A** | Top-seeking aggressive (`[9, 3, 3, 1]`) | Native EV (`pt`) | `49.1 MB` (shared by `A·B·C`) |
| **Miai B** | Balanced standard (`[6, 6, 6, 1]`) | Native EV (`pt`) | Shared with `A·B·C` (`0 MB` extra) |
| **Miai C** | Last-avoidance defensive (`[3, 3, 9, 1]`) | Native EV (`pt`) | Shared with `A·B·C` (`0 MB` extra) |
| **Miai H** | Dedicated last-avoidance weights | Native EV (`pt`) | `49.1 MB` (lazy-loaded only when selected) |
| **Epsilon-Prism v760** | Lightweight FP32 ONNX model | **Normalized EV** (scaled `×45` to Miai C/H pt) | `6.8 MB` (+ ONNX Runtime WASM `27.4 MB` once) |
| **PxR 7M v1.2** | Policy-only ONNX + Rust WASM | Unavailable (`—`; Agreement & Blunder Rate) | `22.2 MB` (shares ONNX Runtime) |

> **EV Loss (`pt`) Scale**: Official Miai `pt` combines placement bonus (e.g. Miai C/H `[+30, +15, 0, -45]`) plus raw score `(score - 25,000) / 10,000`. Epsilon-Prism's Tenhou utility `[+2/3, +1/3, 0, -1]` scales by exact `×45` to match Miai C/H placement rewards.  
> **5-Tier EV-Loss Breakdown (click any count to cycle 1st → 2nd → 3rd → 1st)**:  
> `Minor Diff` (`-0.01~0.1`) · `Inaccuracy?!` (`-0.1~0.3`) · `Mistake?` (`-0.3~0.6`) · `Blunder??` (`-0.6~1.0`) · `Critical????` (`-1.0↑`)

---

## 3. Step-by-Step Usage Guide

### 1) Starting a Match (`Play` Tab / Lobby)
1. **Match Rules**: Choose `East` (East-only) or `South` (Hanchan), and toggle `West extension (<30,000)`.
2. **AI Models**:
   - With **Miai (`A/B/C/H`)**, independently choose your live review model and each of the 3 opponent seats, or apply a preset (`All C`, `A·B·C mix`, `All H`).
   - With **Prism** or **PxR**, play a lightweight single-engine match where all 3 opponents and your live review run on that model.
3. **Controls & Assist**:
   - **Discard Input**: `2-Tap (Recommended)`, `1-Tap`, or `Swipe Up`.
   - **3-Stage Live AI Mode**: `AI: OFF` (distraction-free), `AI: After` (non-blocking post-discard feedback strip), or `AI: Always` (live recommendation bars above your hand & call buttons).
   - **Assist Features**: Dora shimmer, matching-tile highlight, tenpai wait & remaining count preview, Furiten / No-Yaku alerts, and Genbutsu highlight.
   - **Audio & Voices**: Built-in tile SFX and `VOICEVOX:四国めたん` call voices (customizable in `Settings`).
4. Click **`Start Match`**.

### 2) During Live Play
- **3-Color Opponent Deal-In Danger (`Danger` toggle)**:
  - Fixed color cues match each opponent's seat plate and the board legend: **Right / Shimocha (Cyan `#22D3EE`) · Across / Toimen (Amber `#FBBF24`) · Left / Kamicha (Rose `#FB7185`)**.
  - Constant-height 3-color micro-bars appear beneath your tiles without shifting layout; hover on desktop or tap on mobile to read exact per-opponent deal-in percentages.
- **Table Utilities**: `Auto-Win`, `No Calls`, `Auto-Tsumogiri`, and instant **`Undo`**.
- **1-Tap Position Bookmark (`★`) & Paused Memo**:
  - Click `★` (or press `S`) to save the current decision immediately without interrupting play.
  - Tap **`Write Memo`** on the toast — or **long-press `★` (0.5s)** — to auto-pause bots, write your reasoning + tags (`#Defense`, `#Riichi`, `#Calls`, `#Efficiency`, `#Scores`, `#Questions`), and resume immediately upon saving.
- **Mid-Game Review**: Open `Review` mid-match to check previous turns with any of the 6 models; clicking `Back to Match` automatically restores your live match engine and sessions so live AI advice continues seamlessly.
- **Interrupted Match & History Resume**: If you leave mid-match or close the browser, the current hand start (or next hand if left at hand settlement) is saved locally in IndexedDB. Reopening the app shows a **Resume Match** card in the Lobby, and older unfinished matches can also be resumed in 1 tap from the `History` tab.

### 3) Match End · Multi-Model Results Table · Consensus Blunders (`Match Report`)
1. On the match-end modal, toggle any subset of the 6 models (`Core 3`, `All 6`, or custom) and click **`Review Selected N Models · Results & Consensus`**.
2. Each selected model runs sequentially (1 engine in RAM at a time; cancellable anytime) and caches results locally.
3. **Per-Model Results Table & 5-Tier Mistake Counters**: Compare every selected model's **Grade/Rating, Top-1 Agreement %, Blunder Rate (count), Avg EV Loss, Total EV Loss, and 5-tier counts (`Minor / ?! / ? / ?? / ????`)**. Click any tier chip (e.g. `Blunder?? 3`) in the Match End modal, Report, or Review Viewer to jump directly through each occurrence in sequence (`1/3 → 2/3 → 3/3 → 1/3`).
4. **Consensus Blunders**: Lists every turn that **none** of the selected models recommended; click any entry to jump straight to that turn in the Review Viewer.

### 4) Review Viewer & Simultaneous Multi-Engine Graphs
- **Simultaneous Color-Coded Bars**: Whenever 2+ engines have evaluated a step, color-coded vertical bars appear side-by-side above each hand tile (and stacked inside call/riichi boxes):
  - `A` Sky · `B` Violet · `C` Emerald · `H` Gold · `Prism` Pink · `PxR` Orange.
  - Click any model chip in the legend strip above the hand to change the primary summary model, or toggle **`Compare Graph / Single Graph`** anytime.
- **Continuous Timeline Scrubber**: Click-and-drag (desktop mouse) or swipe (mobile touch) across the bottom EV-loss timeline bar to scrub smoothly move-by-move without browser drag ghosting.
- **Navigation Bar**: `Prev/Next Round`, `Prev/Next Turn`, `Prev/Next Blunder`, `◀ / ▶`, `◀ Consensus / Consensus ▶`, `Opponent Hands` visibility toggle, and `Play On`.

### 5) Position Notebook & 2D Position Editor (`What-If Sandbox`)
- Browse, search, and filter all bookmarked positions by text, tag, memo status, or model.
- **2D Position Editor (`Edit`)**:
  - **Hand · Turn Tab**: Switch between `Your Turn (14)` and `Call Judgment (13)`, tap any hand tile and replace it from the 34-tile palette with real-time 136-tile / red-five conservation checks.
  - **Round · Dora · Scores Tab**: Edit wind/round, dealer, honba, riichi sticks, up to 5 dora indicators, and all 4 player scores.
  - **Rivers · Calls · Riichi Tab**: Toggle Riichi ON/OFF, add/remove melds, and **replace or delete any discard directly from the 2D board river** (click any discard tile on the 2D board or in the river list to select it, then pick a replacement tile from the palette while keeping exact river order, Riichi declaration tile, and tsumogiri flags intact; explicit `Delete` button / `Delete` key and `+ Discard` append are cleanly separated).
- Click **`Reanalyze`** to compare Original #1 vs. Edited #1, **`Save Edit`** to store a What-If variant, or **`Play On`** to play out the edited position live.
- **Backup & Restore (`Settings`)**: Export all saved games, bookmarks, memos, and edits to JSON or import & merge from a backup file.

---

## 4. Keyboard & Pointer Shortcuts

| Screen | Input | Action |
| --- | --- | --- |
| Live Match | `A` | Cycle live AI mode (`OFF` → `After` → `Always`) |
| Live Match | `Z` | Undo last move |
| Live Match | `S` | 1-tap bookmark current position (`★`) |
| Live Match | Right-click on table | Quick `Pass` on claim prompt / quick `Tsumogiri` on your turn |
| Live Match | Long-press `★` (0.5s) | Save position + auto-pause & open Memo sheet |
| Live Match | Click center score box (`Enter` / `Space`) | Toggle absolute scores ↔ relative point differences |
| Review Viewer | `←` / `→` | Previous / Next step |
| Review Viewer | `Shift + ←` / `Shift + →` | Previous / Next blunder |
| Review Viewer | `H` | Toggle hidden opponent hands |
| Review Viewer | `S` | Bookmark current review step |
| Review Viewer | `Esc` | Close review / Return to match |
| Review Viewer | Drag bottom timeline | Continuous smooth scrubbing (mouse & touch) |

---

<a id="architecture-offline-privacy"></a>

## 5. Architecture, Offline & Privacy

- **Zero-Server Privacy**: Game rules, AI inference, history, and notes run 100% locally in your browser (WebGPU/WASM + IndexedDB + OPFS). No game logs or personal data are uploaded anywhere.
- **Install as an App (PWA)**: Use "Install App" in Chrome/Edge (Desktop/Android) or "Add to Home Screen" in Safari (iOS) for a native full-screen experience.
- **Self-Host / Run Locally (Prebuilt Static Release)**: This repository contains the prebuilt static GitHub Pages PWA bundle, so you can serve it locally with any static HTTP server without a build step:
  ```bash
  git clone https://github.com/mentangping9-bit/miai-trainer.git
  cd miai-trainer
  npx serve .
  # or: python -m http.server 8080
  ```

---

<a id="licenses-credits"></a>

## 📜 라이선스 및 출처 / Licenses & Credits

이 프로젝트는 **비상업적 · 완전 무료** 오픈소스 조합으로 제공됩니다.  
This project is provided strictly for **non-commercial, free** use, built upon the following open-source models, runtimes, and assets (full license texts are bundled under `licenses/`):

| 구성 요소 / Component | 원작자 / Attribution | 라이선스 / License |
| --- | --- | --- |
| **Miai AI Weights** (`4p`, `4p-H`) | Miai Mahjong by nanomena ([riichi.miai.moe](https://riichi.miai.moe/)) | Miai Model License 1.0 ([MODEL-LICENSE.txt](licenses/MODEL-LICENSE.txt)) |
| **Mikiri Inference Engine** | Mikiri by nanomena | MIT License ([Mikiri-MIT.txt](licenses/Mikiri-MIT.txt)) |
| **Epsilon-Prism v760 Weights** | KoutaChan ([github.com/KoutaChan/Epsilon](https://github.com/KoutaChan/Epsilon)) | MIT License ([PRISM-WEIGHTS-MIT.txt](licenses/PRISM-WEIGHTS-MIT.txt)) |
| **PxR Mahjong (`7M v1.2`)** | Shintaro Minami ([github.com/ShintaroMinami/pxr-mahjong](https://github.com/ShintaroMinami/pxr-mahjong)) | Code: MIT ([PXR-MIT.txt](licenses/PXR-MIT.txt)) · Weights: **CC BY-NC 4.0** ([PXR-WEIGHTS-CC-BY-NC-4.0.txt](licenses/PXR-WEIGHTS-CC-BY-NC-4.0.txt)) |
| **ONNX Runtime Web** | Microsoft ONNX Runtime | MIT License ([ORT-MIT.txt](licenses/ORT-MIT.txt)) |
| **RiichiEnv / Yamawake References** | Open-source Riichi references | Apache-2.0 ([RiichiEnv-Apache-2.0.txt](licenses/RiichiEnv-Apache-2.0.txt)) · MIT ([Yamawake-MIT.txt](licenses/Yamawake-MIT.txt)) |
| **Mahjong Tile SVGs** | FluffyStuff ([riichi-mahjong-tiles](https://github.com/FluffyStuff/riichi-mahjong-tiles)) | CC0 1.0 Public Domain ([TILES-CC0.txt](licenses/TILES-CC0.txt)) |
| **Call Voices & Sound Effects** | VOICEVOX:四国めたん ([voicevox.hiroshiba.jp/term](https://voicevox.hiroshiba.jp/term/)) & CC0 SFX | VOICEVOX Terms & CC0 ([AUDIO-LICENSES.txt](licenses/AUDIO-LICENSES.txt)) |
