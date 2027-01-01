# MIAI Trainer — On-Device 4-Player Riichi Mahjong AI Trainer (`v1.0.9`)

**100% 온디바이스(완전 오프라인 · 무료) 4인 리치 마작 AI 대국 · 도전 모드 예상 등급 & 랭킹 · 5축 약점 EV 리포트 · 복습 퀴즈 · 다중 엔진 복기 & 2D What-If 편집기 (Web + Android APK)**  
**100% オンデバイス（完全オフライン対応・無料）4人麻雀AI対局・チャレンジ推定段位＆ランキング・5軸弱点EVレポート・復習クイズ・多エンジン検討＆2D What-If 編集ツール（Web + Android APK）**  
**100% On-Device (Offline-First · Free) 4-Player Riichi Mahjong AI Match, Challenge Expected Tier & Global Ranking, 5-Axis Weakness EV Report, Offline Review Quiz, Multi-Engine Review & 2D What-If Editor (Web + Android APK)**

[![Live App](https://img.shields.io/badge/Play_Now-GitHub_Pages-10B981?style=for-the-badge)](https://mentangping9-bit.github.io/miai-trainer/)
[![Android APK v1.0.9](https://img.shields.io/badge/Android_APK-v1.0.9_Offline-3DDC84?style=for-the-badge&logo=android&logoColor=white)](https://github.com/mentangping9-bit/miai-trainer/releases/tag/v1.0.9)
[![Languages](https://img.shields.io/badge/UI-한국어_%7C_日本語_%7C_English-6366F1?style=for-the-badge)](https://mentangping9-bit.github.io/miai-trainer/?lang=ja)
[![Inference](https://img.shields.io/badge/AI-100%25_Local_WebGPU_%2F_WASM-0EA5E9?style=for-the-badge)](#architecture-offline-privacy)

> **바로 실행 / 今すぐプレイ / Play Now:**  
> 🇰🇷 한국어 웹: [https://mentangping9-bit.github.io/miai-trainer/?lang=ko](https://mentangping9-bit.github.io/miai-trainer/?lang=ko)  
> 🇯🇵 日本語 Web: [https://mentangping9-bit.github.io/miai-trainer/?lang=ja](https://mentangping9-bit.github.io/miai-trainer/?lang=ja)  
> 🇺🇸 English Web: [https://mentangping9-bit.github.io/miai-trainer/?lang=en](https://mentangping9-bit.github.io/miai-trainer/?lang=en)  
> 🤖 Android APK (`v1.0.9` · Miai A/B/C 내장 완전 오프라인): [miai-trainer-v1.0.9-android.apk](https://github.com/mentangping9-bit/miai-trainer/releases/download/v1.0.9/miai-trainer-v1.0.9-android.apk)

**문서 이동 / ガイド / Jump to Guide:** [🇰🇷 한국어 사용 설명서](#korean-guide) · [🇯🇵 日本語ガイド](#japanese-guide) · [🇺🇸 English User Guide](#english-guide) · [📜 라이선스 및 출처 / ライセンス / Licenses](#licenses-credits)

---

### 화면 예시 / 画面例 / Screenshots

| 도전 모드 공식 티어 측정 (모바일) | 예상 등급(작혼·천봉) & 글로벌 랭킹 | 5축 약점 리포트 · 타패당·대국당 평균 EV 손실 |
| :---: | :---: | :---: |
| <img src="docs/screenshots/v104/ko/01_challenge_lobby.png" alt="Challenge Mode Lobby" width="210" /> | ![Expected Tier & Global Ranking](docs/screenshots/v104/ko/02_tier_and_ranking.png) | ![5-Axis Weakness EV Report](docs/screenshots/v104/ko/03_weakness_5axis_ev.png) |

| 내 악수 · 저장 국면 복습 퀴즈 (모바일) | 복습 퀴즈 즉시 채점 & AI 해설 (가로) | 개편 모바일 가로 복기 UI (우측 추천도 바) |
| :---: | :---: | :---: |
| <img src="docs/screenshots/v104/ko/04_quiz_solving.png" alt="Offline Review Quiz Solving" width="210" /> | ![Review Quiz Answer Landscape](docs/screenshots/v104/ko/05_quiz_answer_landscape.png) | ![Overhauled Landscape Review UI](docs/screenshots/v104/ko/06_review_landscape_v104.png) |

<details>
<summary>🇯🇵 日本語UIスクリーンショット（全6枚）＆ PC多エンジン検討・2D What-If 編集を見る / View Japanese UI & Desktop Multi-Engine Screenshots</summary>

| チャレンジモード（モバイル） | 推定段位（雀魂・天鳳）＆ランキング | 5軸弱点レポート・1打・1対局あたりの平均EV損失 |
| :---: | :---: | :---: |
| <img src="docs/screenshots/v104/ja/01_challenge_lobby.png" alt="Challenge Mode Lobby JA" width="210" /> | ![Expected Tier & Ranking JA](docs/screenshots/v104/ja/02_tier_and_ranking.png) | ![5-Axis Weakness Report JA](docs/screenshots/v104/ja/03_weakness_5axis_ev.png) |

| 悪手・保存局面の復習クイズ（モバイル） | 復習クイズ即時採点＆AI解説（横画面） | 刷新モバイル横検討UI（右側推奨バー） |
| :---: | :---: | :---: |
| <img src="docs/screenshots/v104/ja/04_quiz_solving.png" alt="Review Quiz Solving JA" width="210" /> | ![Review Quiz Answer JA](docs/screenshots/v104/ja/05_quiz_answer_landscape.png) | ![Landscape Review UI JA](docs/screenshots/v104/ja/06_review_landscape_v104.png) |

| 多エンジン色別同時グラフ・3色危険度 (PC) | モデル別結果表・共通悪手レポート (PC) | 2D What-If 局面編集 (PC) |
| :---: | :---: | :---: |
| ![Multi-Engine Review](docs/screenshots/01_multi_engine.png) | ![Match Report & Consensus](docs/screenshots/02_match_report.png) | ![2D What-If Position Editor](docs/screenshots/04_position_editor.png) |

</details>

*(앱 상단 `한 / 日 / EN` 버튼으로 한국어·일본어·영어를 즉시 전환할 수 있습니다. / 上部の `한 / 日 / EN` から韓国語・日本語・英語を即座に切り替えられます。 / Switch instantaneously between Korean, Japanese, and English via `한 / 日 / EN`.)*

---

<a id="korean-guide"></a>

# 🇰🇷 한국어 사용 설명서

## 1. 소개 & 핵심 특징

**MIAI Trainer**는 별도 서버나 이용료 없이 PC·모바일 브라우저 및 **Android 앱(`v1.0.9` APK)**에서 실행되는 **4인 리치 마작(아카아리) AI 훈련 · 복기 · 약점 분석 앱**입니다.  
모든 대국, AI 추론(WebGPU/WASM), 예상 등급 계산, 약점 리포트, 복습 퀴즈가 사용자 기기 내부에서 **100% 오프라인으로 동작**하며, Android APK에는 기본 `Miai A/B/C` 모델이 내장되어 설치 직후 비행기 모드에서도 바로 플레이할 수 있습니다.

- **🆕 도전 모드 & 공식 예상 등급(작혼·천봉) + 오프라인 우선 글로벌 랭킹**: 실시간 AI 표시를 끈 공정한 반장전 결과로 작혼·천봉 예상 등급을 자동 추정합니다. 1~9반장은 `불확실` 안내와 함께 즉시 등급을 보여주며, **10반장 이상**부터 글로벌 Top 50 랭킹에 등록할 수 있습니다. (인터넷은 랭킹 등록·조회 버튼을 누를 때만 잠깐 사용)
- **v1.0.9 변경점** — 도전 모드에서 Miai C(기본), Prism 4.0 밸런스·어택·디펜스, Prism v760 중 하나를 선택합니다. 완료한 반장전은 모델별 평가를 사용해 예상 등급과 글로벌 랭킹에 합산합니다.
- **오각형 5축 방사형 실력 레이더 그래프**는 후로 판단, 공수 판단, 리치 판단, 패효율, 조패·타점을 0~100점으로 보여 줍니다. 잘할수록 꼭짓점이 바깥으로 뻗으며 각 축에 작혼·천봉 예상 등급을 표시합니다.
- **이 장면부터 이어 치기**는 복기·편집기·국면 노트에서 새 대국을 시작합니다. **대국 복귀**는 기존 대국으로 돌아갑니다. 불러오는 동안 뒤로 가거나 취소를 누르면 원래 화면에 남습니다.
- **단판 분석**은 대국 종료 정산 창과 대국 리포트에 이번 판 추정 수준과 운 수치를 표시합니다. 깡 부로에서 적도라(적5)가 두 장으로 보이던 오류도 수정했습니다.
- **🆕 내 악수(`-0.6pt↑`) & 저장 국면 오프라인 복습 퀴즈**: 대국 중 범한 큰 악수나 `★`로 저장해 둔 국면을 실제 마작 보드에서 직접 타패·후로·리치로 다시 풀어보며 즉시 채점(`정답 / 허용 / 오답`), AI 추천 바·EV 손실 비교, 숙달도 관리를 할 수 있습니다.
- **🆕 약점 리포트 도전/일반 분리 · 일괄 넣기(Undo) · 복기 AI 토글 · 후로 직후 타패 하이라이트 (`v1.0.9`)**: 약점 리포트를 **`도전 모드` / `일반 모드`**로 완전 분리해 독립 레이더·EV·악수 목록을 제공하며, 미포함 완료 대국 일괄 넣기와 무손실 **되돌리기(Undo)**를 지원합니다. 복기 중 **`AI: ON/OFF`**(단축키 `A`)로 스포일러 없는 블라인드 복기, **치·퐁·깡 후로패 클릭 시 직후 타패 하이라이트**, 기록 탭 **`전체 / 완료 / 미완료` 필터 및 미완료 대국 일괄 삭제**를 추가했습니다.
- **🆕 Android 전용 앱 (`v1.0.9` APK) & 모바일 가로 UI 개편**: 기본 가로 모드(세로 전환 가능), `Miai A/B/C` 오프라인 내장, 앱 내 새 버전 자동 업데이트 확인, 모바일 가로 복기 우측 수평 타패 추천도 바, `이전 차이 / 다음 차이`, `< >` 내 턴 이동, `What-If` 직관 UI를 제공합니다.
- **총 9개 오픈소스 마작 AI 모델 & 다중 엔진 동시 그래프**: `Miai A / B / C / H`, `Epsilon-Prism 4.0 (Balance / Attack / Defence)` · `Epsilon-Prism v760`, `PxR 7M v1.2` 지원. 실전 대국에는 1개 워커만 가볍게 띄우고, 대국 후 복기에서는 여러 모델을 비교해 색상별 동시 그래프와 **공통 악수**를 자동 추출합니다.
- **5단계 EV 실수 분류 & 클릭 순환 이동**: `기타 불일치` / `부정확?!` / `실수?` / `대실수??` / `치명적 실수????` 카운트를 클릭할 때마다 `1/3 → 2/3 → 3/3` 순으로 자동 점프합니다.
- **국면 북마크 · 학습 메모 · 2D What-If 국면 편집기 · 중단 대국 이어 치기**: 2D 보드 강(버림패) 직접 클릭 교체/삭제 후 AI 재분석 및 이어 치기, 중단 대국 자동 이어 치기, 3개 국어(`한 / 日 / EN`) 즉시 전환을 지원합니다.

---

## 2. 지원 AI 모델 안내

| 모델 | 성향 / 특징 | EV 손실 단위 | 최초 다운로드 용량 (웹 OPFS 캐시 / Android A·B·C 내장) |
| --- | --- | --- | --- |
| **Miai A** | 탑 우선 공격형 (`순위점 +45 / 0 / -15 / -30`) | 고유 EV (`pt`) | `49.1 MB` (`A·B·C` 공유 · Android APK 기본 내장) |
| **Miai B** | 공수 균형 표준형 (`순위점 +45 / +15 / -15 / -45`) | 고유 EV (`pt`) | `A·B·C` 공유 (`0 MB` 추가) |
| **Miai C** | 라스 회피 수비형 (`순위점 +30 / +15 / 0 / -45`) · **도전 모드 기본 모델** | 고유 EV (`pt`) | `A·B·C` 공유 (`0 MB` 추가) |
| **Miai H** | 별도 가중치 라스 회피 특화 (`순위점 +30 / +15 / 0 / -45`) | 고유 EV (`pt`) | `49.1 MB` (`H` 선택 시 지연 로드) |
| **Epsilon-Prism 4.0 밸런스** | FP16 경량 ONNX · MIT · 순위점 `+45/+15/-15/-45` | EV (×54 → pt) | `19.2 MB` |
| **Epsilon-Prism 4.0 어택** | FP16 경량 ONNX · MIT · 순위점 `+45/+5/-15/-35` | EV (×48 → pt) | `19.2 MB` |
| **Epsilon-Prism 4.0 디펜스** | FP16 경량 ONNX · MIT · 순위점 `+30/+15/0/-45` | EV (×45 → pt) | `19.2 MB` |
| **Epsilon-Prism v760** | 경량 FP32 ONNX 모델 | **Miai C/H 기준 환산 EV (`×45` 환산)** | `6.8 MB` (+ ONNX 런타임 WASM `27.4 MB` 최초 1회) |
| **PxR 7M v1.2** | 정책 전용 ONNX + Rust WASM | 미지원 (`—`, 일치율·악수율 중심) | `22.2 MB` (ONNX 런타임 공유) |

> **EV 손실(`pt`) 참고**: Miai 4인 공식 `pt`는 순위점(예: Miai C/H `[+30, +15, 0, -45]`) + 소지점 `(점수 - 25,000) / 10,000` 기준입니다. Epsilon-Prism v760은 원본 천봉 보상(`[+2/3, +1/3, 0, -1]`)에 `×45`를 곱해 Miai C/H 순위 보상과 정확히 일치시켰습니다.  
> **5단계 EV 손실 분류 (클릭 시 1번째 → 2번째 → 3번째 순환 이동)**:  
> `기타 불일치` (`-0.01~0.1`) · `부정확?!` (`-0.1~0.3`) · `실수?` (`-0.3~0.6`) · `대실수??` (`-0.6~1.0`) · `치명적 실수????` (`-1.0↑`)

---

## 3. 단계별 사용 방법

### ① 대국 시작 & 도전 모드 (`대국` 탭 · 로비)
1. **일반 대국 vs 도전 모드 선택**:
   - **일반 대국**: `동풍전` / `반장전`, `서입 허용`, 9개 AI 모델 자유 조합, 3단계 실시간 AI(`OFF / 직후 / 상시`), 무르기, 위험도 등을 자유롭게 설정해 연습합니다.
   - **도전 모드 · 공식 티어 측정**: 선택한 AI와 반장전으로 고정되며 **실시간 AI(`OFF`) · 위험도 · 현물 · 무르기 · 대국 중 중간 복기**가 잠깁니다(단, **작혼 기본 어시스트**와 **국 종료 정산 직후 바로 복기**는 허용). 완료한 도전 반장 성적이 공식 예상 등급과 랭킹에 집계됩니다.
2. **화면 방향 & 조작 편의 설정**:
   - **화면 방향**: Android 앱은 **가로 모드 기본**(로비에서 세로 전환 가능), 모바일 웹은 세로 기본(가로 전환 가능).
   - **타패 방식 & AI 속도**: `2탭(추천)` / `1탭` / `위로 스와이프` 및 AI 타패 속도(`빠름 / 보통 / 느림 0.8초`).
   - **작혼 어시스트 & 오디오**: 도라 하이라이트, 동일패 강조, 텐파이 대기패 및 남은 매수, 후리텐·역없음 경고, 효과음 & `VOICEVOX:四国めたん` 발성 지원.
3. **`대국 시작`** 또는 **`도전 모드 시작`**을 누릅니다.

### ② 실전 대국 중 기능
- **상대별 3색 방총 위험도 (`위험도` 토글)**: 보드 각 상대 명찰과 우하단 범례에 고정 색상이 표시됩니다(**하가 청록 `#22D3EE` · 대면 노랑 `#FBBF24` · 상가 분홍 `#FB7185`**). 손패 아래 3줄 마이크로 바로 위험도를 확인하고 호버/탭으로 정확한 `%`를 볼 수 있습니다.
- **대국 유틸리티**: `자동화료`, `울기 스킵(노나키)`, `자동 쯔모기리`, **`무르기 (Undo)`**(일반 대국). 손패는 항상 자동 정렬됩니다.
- **1탭 국면 저장 (`★`) & 즉시 메모**: `★` 버튼(단축키 `S`)으로 대국 흐름을 끊지 않고 국면을 저장하거나, 토스트의 **`메모 적기`** / `★` 길게 누르기(0.5초)로 AI를 자동 일시정지한 채 메모·태그를 남길 수 있습니다.
- **중단 후 이어 치기**: 대국 중간에 나가거나 앱/브라우저를 닫아도 로컬 IndexedDB에 자동 저장되어, 로비 상단 이어 치기 카드나 `기록` 탭에서 해당 국부터 재개할 수 있습니다.

### ③ 대국 종료 · 5단계 실수 카운팅 · 다중 모델 결과표 (`대국 리포트`)
1. 대국이 끝나면 **5단계 EV 실수 개수(`기타 불일치 / 부정확?! / 실수? / 대실수?? / 치명적 실수????`)**가 바로 집계되며, 원하는 단계를 클릭해 첫 번째 지점으로 즉시 이동합니다.
2. 대국 종료 시 **「이 대국을 약점 리포트에 반영」** 토글로 약점 통계와 복습 퀴즈 풀에 바로 포함할 수 있습니다.
3. 하단 **「복기할 모델 선택」**에서 비교할 모델(`핵심 3종`, `전체 9종` 등)을 고르면 순차 분석 후 **모델별 결과표**와 모든 모델이 공통으로 배제한 **공통 악수**를 추출합니다.

### ④ 복기 뷰어 & 모바일 가로 복기 UI
- **색상별 동시 그래프**: 2개 이상 엔진으로 분석한 수순에서는 엔진별 고유 색상 막대(`A` 하늘 · `B` 보라 · `C` 초록 · `H` 금색 · `Prism` 분홍 · `PxR` 주황)를 손패 위와 후로/리치 바에 나란히 표시합니다.
- **개편된 모바일 가로 복기 UI (`v1.0.9`)**: 우측 전용 패널에 AI 추천 후보가 깔끔한 수평 막대로 표시되며, 하단 컨트롤이 **`이전 국 / 이전 차이 / < (내 이전 턴) / > (내 다음 턴) / 다음 차이 / 다음 국`**으로 정리되었습니다.
- **타임라인 드르륵 스크러버 & 5단계 실수 순환**: 하단 EV 타임라인을 마우스 드래그 또는 터치 스와이프로 연속 이동하고, 5단계 실수 칩 클릭으로 `1/N → 2/N` 순환 이동합니다. 상단 **`What-If`** 버튼으로 현재 국면을 즉시 편집·재분석할 수 있습니다.

### ⑤ 약점 리포트 · 예상 등급 & 오프라인 우선 글로벌 랭킹 (`약점` 탭)
- **도전 모드 공식 예상 등급**: `Miai C` 공식 휴먼 벤치마크(타패당 평균 EV 손실 + `<1%` 악수율)를 바탕으로 **작혼 · 천봉** 예상 등급을 동시에 계산합니다.
  - `1~9반장`: 즉시 예상 등급이 표시되며 표본 부족에 따른 **`불확실`** 배지가 함께 안내됩니다.
  - `10반장 이상`: 신뢰 구간이 안정화되며 **글로벌 도전 랭킹 Top 50** 등록이 해금됩니다.
- **완전 오프라인 우선 랭킹**: 대국과 등급 계산은 100% 오프라인으로 로컬에서 처리되며, **`랭킹 등록`** 또는 **`새로고침`** 버튼을 누르는 순간에만 잠깐 인터넷을 사용합니다(닉네임과 집계 수치, 익명 기기 토큰 해시만 전송).
- **일반 연습 참고 예상 등급**: 도전 모드를 치지 않았더라도 약점 리포트에 반영된 일반 대국 기록으로 **`일반 연습 참고 예상 등급 (참고용 · 랭킹 미반영)`**을 확인할 수 있습니다.
- **약점 리포트**에 포함한 대국의 타패당 평균 EV 손실과 한 대국당 평균 EV 손실을 전체 및 5개 축별로 확인합니다. 축을 누르면 악수 목록에서 해당 국면으로 이동할 수 있습니다.
- **개인 전적**은 약점·기록 탭에서 리포트 포함 여부와 관계없이 완료한 대국만 집계합니다. 도전·일반 대국과 반장전·동풍전을 골라 평균 순위, 1~4위 분포, 화료율, 방총률, 리치율, 후로율을 확인하세요.
- **운 수치**는 실제 획득 pt − 실력 기대 pt로 추정하며 EV 평가가 있는 대국만 평균에 포함합니다. 도전 모드 카드와 글로벌 랭킹 Top 50에도 평균 순위, 화료율, 방총률과 운 수치가 표시됩니다.

### ⑥ 내 악수 & 저장 국면 복습 퀴즈 (`퀴즈` 탭)
- **2가지 문제 풀**:
  - **내 악수 퀴즈**: 기록된 대국 중 큰 EV 손실(기본 **`-0.6pt↑`**, `전체 / -0.3 / -0.6 / -1.0pt` 선택 가능)이 발생한 장면을 자동 수집합니다.
  - **저장 국면 퀴즈**: 대국·복기 중 `★`로 저장해 둔 북마크 국면만 골라 퀴즈로 풉니다.
- **실전 보드 풀이 & 즉시 채점**: AI 힌트를 숨긴 실제 마작 보드에서 직접 패를 버리거나 리치·치·퐁·깡·론·스킵을 선택하면 즉시 **`정답 / 허용 / 오답`** 판정과 함께 AI 추천 순위·EV 손실·원래 실수했던 타패를 비교해 줍니다.
- **숙달도 & 정렬**: `미숙달 우선 / 손실 큰 순 / 랜덤` 순서를 지원하며, 세로·가로 화면 모두에서 100% 오프라인으로 동작합니다.

### ⑦ 국면 노트 & 2D What-If 국면 편집기 (`국면 노트` 탭 / `What-If`)
- 저장한 국면을 검색어·태그·메모 유무·모델별로 필터링해 복습하고, 바로 퀴즈로 풀 수 있습니다.
- **`What-If` 2D 국면 편집기**:
  - **2D 보드 강(버림패) 직접 클릭 편집**: 왼쪽 2D 보드 위 4가 강(버림패)에서 원하는 패를 직접 클릭하면 노란 테두리로 강조되며 오른쪽 교체/삭제 패널이 즉시 열립니다. 순서·리치 선언패(옆눕힘)·쯔모기리 속성을 유지한 채 제자리 교체하거나 `삭제` / `Delete` / `Backspace`로 깔끔히 제거합니다.
  - 손패·차례(14장/13장), 장/국·오야·본장·도라·4가 점수, 좌석별 리치·후로를 자유롭게 바꾼 뒤 **`AI 재분석`**, **`편집본 저장`**, **`이 장면부터 이어 치기`**를 실행할 수 있습니다.
- **`설정·라이선스` 탭**: 모든 대국 기록·국면 노트·약점/퀴즈 데이터를 **JSON 백업 파일로 내보내기 / 병합 가져오기**할 수 있습니다.

---

## 4. 키보드 단축키 & 조작 요약

| 화면 | 입력 | 동작 |
| --- | --- | --- |
| 실전 대국 | `A` | 실시간 AI 복기 모드 전환 (`OFF` → `직후` → `상시`, 일반 대국) |
| 실전 대국 | `Z` | 직전 수로 무르기 (`Undo`, 일반 대국) |
| 실전 대국 | `S` | 현재 국면 1탭 저장 (`★`) |
| 실전 대국 | 테이블 우클릭 | 울기 창에서 빠른 `스킵` / 내 차례에서 빠른 `쯔모기리` |
| 실전 대국 | `★` 길게 누르기 (0.5초) | 국면 저장 + 자동 일시정지 후 메모 시트 열기 |
| 실전 대국 | 중앙 점수판 클릭 (`Enter` / `Space`) | 현재 점수 ↔ 나 기준 점수차 표시 전환 |
| 복기 뷰어 | `←` / `→` | 내 이전 턴 / 다음 턴 이동 (`< / >`) |
| 복기 뷰어 | `Shift + ←` / `Shift + →` | `이전 차이` / `다음 차이` 점프 |
| 복기 뷰어 | `H` | 상대 손패 공개 / 숨김 전환 |
| 복기 뷰어 | `S` | 현재 복기 수순 국면 노트에 저장 |
| 복기 뷰어 | `Esc` | 복기 닫기 / 대국 복귀 |
| 복기 뷰어 | 하단 타임라인 드래그 | 마우스·터치 연속 이동 ("드르륵" 스크러빙) |
| 복기 뷰어 | 5단계 실수 칩 클릭 | 해당 실수 지점 순서대로 순환 이동 (`1/N → 2/N → ... → 1/N`) |
| What-If 편집기 | 2D 보드 강(버림패) 클릭 | 해당 버림패 선택 및 제자리 교체/삭제 패널 자동 열기 |
| What-If 편집기 | `Delete` / `Backspace` / `Esc` | 선택한 버림패 삭제 / 버림패 선택 해제 |

---

## 5. 아키텍처 · 오프라인 캐시 · Android APK · 개인정보

- **100% 오프라인 우선(Offline-First) 설계**: 모든 게임 규칙, AI 추론(WebGPU/WASM), 패보·메모·약점 분석·예상 등급 계산·복습 퀴즈가 사용자 기기 내부(IndexedDB + OPFS)에서만 실행됩니다.
- **최소 온라인 통신 원칙**: 대국 중에는 외부 네트워크 요청이 **0건**입니다. 예외적으로 사용자가 직접 **`랭킹 등록 / 새로고침`**을 누를 때만 Supabase 랭킹 서버와 잠깐 통신하며(닉네임, 집계 지표, 익명 기기 토큰 해시만 전송 · 패보/개인정보 미전송), Android 앱에서 새 버전 확인 시 GitHub Releases 메타데이터만 조회합니다.
- **Android APK 설치 (`v1.0.9`)**: [GitHub Releases (`v1.0.9`)](https://github.com/mentangping9-bit/miai-trainer/releases/tag/v1.0.9)에서 `miai-trainer-v1.0.9-android.apk`를 내려받아 설치하면 `Miai A/B/C` 모델이 기본 내장되어 오프라인으로 바로 플레이할 수 있으며, 이후 새 버전 출시 시 앱 내 업데이트 알림과 패치 노트를 확인할 수 있습니다.
- **PWA 앱 설치 & 로컬 실행**: Chrome/Edge "앱 설치" 또는 Safari "홈 화면에 추가"를 지원하며, 이 저장소는 빌드된 정적 배포본이므로 클론 후 아무 정적 HTTP 서버로 바로 실행할 수 있습니다.
  ```bash
  git clone https://github.com/mentangping9-bit/miai-trainer.git
  cd miai-trainer
  npx serve .
  # 또는: python -m http.server 8080
  ```

---
---

<a id="japanese-guide"></a>

# 🇯🇵 日本語ユーザーガイド

## 1. 概要・主な特徴

**MIAI Trainer** は、サーバーや利用料不要でPC・スマホのブラウザおよび **Androidアプリ（`v1.0.9` APK）** から動かせる **4人リーチ麻雀（赤あり）AI練習・検討・弱点分析アプリ** です。  
対局・AI推論（WebGPU/WASM）・推定段位計算・弱点レポート・復習クイズのすべてが端末内で **100% オフライン動作** し、Android APKには基本モデル `Miai A/B/C` が同梱されているためインストール直後から機内モードでも遊べます。

- **🆕 チャレンジモード＆公式推定段位（雀魂・天鳳）＋オフライン優先ランキング**: リアルタイムAI表示をロックした公正な半荘戦から、雀魂・天鳳の推定段位を算出します。1〜9半荘は「不確実」表記付きで即時表示され、**10半荘以上**でグローバルTop 50ランキング登録が解放されます（通信はランキング登録・更新ボタンを押した瞬間のみ）。
- **v1.0.9 の変更点** — チャレンジでは Miai C（初期設定）、Prism 4.0 のバランス / アタック / ディフェンス、Prism v760 から選べます。完走した半荘は各モデルの評価を使い、推定段位とグローバルランキングにまとめて集計します。
- **五角形の実力レーダーチャート**で鳴き判断、押し引き、立直判断、牌効率、手作り・打点を0〜100点で表示します。得意な項目ほど外側に広がり、各項目で雀魂・天鳳の推定段位を確認できます。
- **この局面から打つ**で新しい対局を開始し、**対局に戻る**で元の対局に復帰します。読み込み中に戻る操作をするとキャンセルされ、元の画面に残ります。
- **対局終了時の精算画面と対局レポート**に、その対局の推定段位と運指数を表示します。槓の際に赤ドラ（赤5）が2枚表示される不具合も修正しました。
- **🆕 自分の悪手（`-0.6pt↑`）＆保存局面のオフライン復習クイズ**: 対局でやらかした大悪手や `★` 保存した局面を、実戦と同じ麻雀卓上で実際に打牌・鳴き・立直して解き直せます。即時採点（`正解 / 許容 / 不正解`）・AI推奨バー＆EV損失比較・習熟度管理に対応。
- **🆕 弱点レポート分離・一括追加(Undo)・検討AIトグル・副露直後の打牌強調（`v1.0.9`）**: 弱点レポートを **`チャレンジ` / `通常`** モード別に完全分離し、完了対局の一括追加＆安全な **元に戻す（Undo）** に対応。検討時の **`AI: ON/OFF`**（ショートカット `A`）によるブラインド検討、**チー・ポン・カン副露クリックで直後の打牌をハイライト**、履歴タブの **`すべて / 完了 / 未完了` フィルタ＆未完了対局の一括削除** を追加しました。
- **🆕 Androidアプリ（`v1.0.9` APK）＆モバイル横画面検討UI刷新**: Androidアプリは横画面デフォルト（縦画面切替可）・`Miai A/B/C` 同梱オフライン動作・アプリ内アップデート通知に対応。モバイル横画面の検討UIも右側水平推奨バー・`前の違い / 次の違い`・`< >` 自番移動・`What-If` へ刷新しました。
- **9種類のオープンソース麻雀AI＆多エンジン同時グラフ**: `Miai A / B / C / H`、`Epsilon-Prism 4.0 (Balance / Attack / Defence)` · `Epsilon-Prism v760`、`PxR 7M v1.2` に対応。対局中は1ワーカーのみ軽量動作し、終局後は複数モデル比較の同時カラー棒グラフと **共通悪手** を自動抽出します。
- **5段階EV損失分類＆クリック順送り移動**: `その他不一致` / `疑問手?!` / `悪手?` / `大悪手??` / `致命的悪手????` の件数クリックで `1/3 → 2/3 → 3/3` へ順番にジャンプ。
- **局面保存・一時停止メモ・2D What-If 編集・途中再開**: 2D卓の河（捨て牌）の直接クリック差し替え/削除＆AI再検討、途中終了からの自動再開、3言語UI（`한 / 日 / EN`）即時切替に対応。

---

## 2. 対応AIモデル一覧

| モデル | 打ち筋・特徴 | EV損失の単位 | 初回ダウンロード容量（Web OPFS / Android A・B・C 同梱） |
| --- | --- | --- | --- |
| **Miai A** | トップ重視の攻撃型（`順位点 +45 / 0 / -15 / -30`） | 固有EV（`pt`） | `49.1 MB`（`A・B・C` 共通・Android APK 同梱済） |
| **Miai B** | 攻守バランス標準型（`順位点 +45 / +15 / -15 / -45`） | 固有EV（`pt`） | `A・B・C` 共通（追加 `0 MB`） |
| **Miai C** | ラス回避の守備型（`順位点 +30 / +15 / 0 / -45`）・**チャレンジの初期設定** | 固有EV（`pt`） | `A・B・C` 共通（追加 `0 MB`） |
| **Miai H** | 別学習重みのラス回避特化（`順位点 +30 / +15 / 0 / -45`） | 固有EV（`pt`） | `49.1 MB`（`H` 選択時のみ遅延取得） |
| **Epsilon-Prism 4.0 バランス** | FP16 軽量 ONNX / MIT / 順位点 `+45/+15/-15/-45` | EV (×54 → pt) | `19.2 MB` |
| **Epsilon-Prism 4.0 アタック** | FP16 軽量 ONNX / MIT / 順位点 `+45/+5/-15/-35` | EV (×48 → pt) | `19.2 MB` |
| **Epsilon-Prism 4.0 ディフェンス** | FP16 軽量 ONNX / MIT / 順位点 `+30/+15/0/-45` | EV (×45 → pt) | `19.2 MB` |
| **Epsilon-Prism v760** | 軽量FP32 ONNXモデル | **Miai C/H基準 換算EV（`×45` 換算）** | `6.8 MB`（+ ONNXランタイム WASM `27.4 MB` 初回のみ） |
| **PxR 7M v1.2** | 方策専用 ONNX + Rust WASM | 非対応（`—`、一致率・悪手率評価） | `22.2 MB`（ONNXランタイム共有） |

> **EV損失（`pt`）について**: Miai 4麻公式の `pt` は順位ウマ（例：Miai C/H `[+30, +15, 0, -45]`）＋素点 `(点数 - 25,000) / 10,000` 基準です。Epsilon-Prism v760の元報酬（天鳳7段比率 `[+2/3, +1/3, 0, -1]`）に `×45` を掛けることで Miai C/H の順位報酬と厳密に一致させています。  
> **5段階EV損失分類（クリックで 1件目 → 2件目 → 3件目 へ順番移動）**:  
> `その他不一致`（`-0.01~0.1`） · `疑問手?!`（`-0.1~0.3`） · `悪手?`（`-0.3~0.6`） · `大悪手??`（`-0.6~1.0`） · `致命的悪手????`（`-1.0↑`）

---

## 3. ステップ別使い方ガイド

### ① 対局開始＆チャレンジモード（`対局` タブ・ロビー）
1. **通常対局 vs チャレンジモード**:
   - **通常対局**: `東風戦` / `半荘戦`、`西入あり`、9モデルの自由構成、3段階リアルタイムAI（`OFF / 打牌直後 / 常時`）、一手戻す、危険度などを自由に設定して練習できます。
   - **チャレンジモード・公式段位推定**: 選択したAIとの半荘戦固定となり、**リアルタイムAI（`OFF`）・危険度・現物表示・一手戻す・局中検討** がロックされます（**基本アシスト機能** および **局終了直後の即時検討** は利用可）。完走した半荘結果が公式推定段位とランキングに反映されます。
2. **画面向き・操作設定**:
   - **画面向き**: Androidアプリは **横画面デフォルト**（ロビーで縦画面へ切替可）、モバイルWebは縦画面デフォルト（横切替可）。
   - **打牌操作＆AI速度**: `2タップ（推奨）` / `1タップ` / `上スワイプ`、AI打牌速度（`速い / 普通 / 遅い 0.8秒`）。
   - **アシスト＆ボイス**: ドラ光沢、同牌ハイライト、待ち牌＆残り枚数、フリテン・役なし警告、効果音＆`VOICEVOX:四国めたん` 発声に対応。
3. **`対局開始`** または **`チャレンジ開始`** を押します。

### ② 対局中の機能
- **相手別3色放銃リスク（`危険度` トグル）**: 各相手のネームプレートと右下凡例に固定色（**下家シアン `#22D3EE`・対面イエロー `#FBBF24`・上家ピンク `#FB7185`**）を表示し、手牌下の3色マイクロバーとホバー/タップ詳細 `%` で直感的に確認できます。
- **対局ユーティリティ**: `自動和了`、`鳴きなし`、`自動ツモ切り`、**`一手戻す（Undo）`**（通常対局）。手牌は常に自動理牌されます。
- **1タップ局面保存（`★`）＆一時停止メモ**: `★`（ショートカット `S`）で対局を止めずに保存でき、`メモを書く` または `★` 長押し（0.5秒）でCPUを一時停止してメモ・タグを残せます。
- **途中終了からの自動再開**: 対局途中で閉じてもローカルIndexedDBに自動保存され、次回起動時のロビーカードや `履歴` タブからその局から再開できます。

### ③ 対局終了・5段階ミス集計・モデル別結果表（`対局レポート`）
1. 終局すると **5段階EV損失件数（`その他不一致 / 疑問手?! / 悪手? / 大悪手?? / 致命的悪手????`）** が即座に表示され、クリックで該当箇所へジャンプします。
2. 終局モーダルで **「この対局を弱点レポートに追加」** をONにすると、5軸弱点分析と復習クイズの出題対象に自動登録されます。
3. 下部の **「検討するモデルを選択」** から複数モデルを選ぶと順次解析し、**モデル別結果表** と全モデル非推奨の **共通悪手** を抽出します。

### ④ 検討ビューア＆モバイル横画面検討UI
- **色別同時グラフ**: 2モデル以上で解析した手順では、手牌の上と鳴き・立直比較枠にモデル別カラー棒グラフ（`A` 空色・`B` 紫・`C` 緑・`H` 金・`Prism` ピンク・`PxR` オレンジ）を並列表示します。
- **刷新モバイル横画面検討UI（`v1.0.9`）**: 右側専用パネルにAI推奨候補をすっきりした水平バーで表示。ナビゲーションも **`前局 / 前の違い / <（自分の前番） / >（自分の次番） / 次の違い / 次局`** に整理し、上部 **`What-If`** から即座に局面編集へ移れます。
- **下部タイムラインスクラブ＆5段階ミス順送り**: 5段階カラーのタイムラインをドラッグ/スワイプで連続移動し、ミスチップクリックで `1/N → 2/N` と順番に巡回できます。

### ⑤ 弱点レポート・推定段位＆オフライン優先ランキング（`弱点` タブ）
- **チャレンジモード公式推定段位**: `Miai C` の公式人間ベンチマーク（1打あたり平均EV損失＋`<1%` 悪手率）から **雀魂・天鳳** の推定段位を同時算出します。
  - `1〜9半荘`: 推定段位を即時表示し、サンプル数不足の **`不確実`** バッジを併記します。
  - `10半荘以上`: 推定値が安定し、**グローバルチャレンジランキング Top 50** への登録が解放されます。
- **完全オフライン優先ランキング**: 対局も段位計算も100%オフラインで完結し、**`ランキング登録`** または **`更新`** を押した瞬間だけ短時間通信します（ニックネーム・集計スコア・匿名トークンハッシュのみ送信）。
- **通常練習の参考推定段位**: チャレンジ未プレイでも、弱点レポートに取り込んだ通常対局から **`通常練習の参考推定段位（参考用・ランキング対象外）`** を確認できます。
- **弱点レポート**では対象対局の1打あたり平均EV損失と1対局あたり平均EV損失を全体と5軸別に表示します。各項目をタップすると悪手一覧から該当局面に移動できます。
- **個人成績**は弱点・履歴タブで、レポートへの登録にかかわらず終了した対局のみを集計します。チャレンジ・通常対局と半荘・東風戦で絞り込み、平均順位、1〜4位の分布、和了率、放銃率、立直率、副露率を確認できます。
- **運指数**は実際の獲得pt − 実力から予測した期待ptです。EV評価のある対局だけを平均に含めます。チャレンジ成績とグローバルランキングTop 50にも平均順位、和了率、放銃率、運指数を表示します。

### ⑥ 自分の悪手＆保存局面の復習クイズ（`クイズ` タブ）
- **2つの出題デッキ**:
  - **悪手クイズ**: 対局履歴から大きなEV損失（初期値 **`-0.6pt↑`**、`すべて / -0.3 / -0.6 / -1.0pt` 切替可）を自動抽出。
  - **保存局面クイズ**: 対局・検討中に `★` 保存したブックマーク局面から出題。
- **実戦卓で解き直し＆即時採点**: AIヒントを隠した卓上で実際に打牌・立直・鳴き・ロン・スルーを選ぶと、即座に **`正解 / 許容 / 不正解`** を判定し、AI推奨率・EV損失・元の自分の打牌を比較表示します。
- **習熟度管理**: `未習熟優先 / 損失が大きい順 / ランダム` に対応し、縦横どちらの画面でも完全オフラインで復習できます。

### ⑦ 局面ノート＆2D What-If 局面編集（`局面ノート` タブ / `What-If`）
- 保存局面をキーワード・タグ・メモ有無・モデル別で絞り込んで復習・クイズ化できます。
- **`What-If` 2D局面編集**:
  - **2D卓の河（捨て牌）直接クリック編集**: 左側2D卓上の4家の河をクリックすると黄色枠でハイライトされ、順番・立直宣言牌（横向き）・ツモ切り属性を保ったままその場で差し替え、または `削除` / `Delete` / `Backspace` で1枚削除できます。
  - 手牌・手番（14枚/13枚）、局・ドラ・4家点数、立直・副露を自由に変更して **`AI再検討`**・**`編集版を保存`**・**`この局面から打つ`** が可能です。
- **`設定・ライセンス` タブ**: 全対局履歴・局面ノート・弱点/クイズデータを **JSONバックアップとして書き出し／マージ読み込み** できます。

---

## 4. キーボード・操作ショートカット一覧

| 画面 | 操作 | 動作 |
| --- | --- | --- |
| 対局中 | `A` | リアルタイムAI表示モード切替（`OFF` → `打牌直後` → `常時`、通常対局） |
| 対局中 | `Z` | 一手戻す（`Undo`、通常対局） |
| 対局中 | `S` | 現在の局面を1タップ保存（`★`） |
| 対局中 | 卓上で右クリック | 鳴き確認時に即 `スルー` / 自分の手番で即 `ツモ切り` |
| 対局中 | `★` 長押し（0.5秒） | 局面保存＋自動一時停止してメモ画面を開く |
| 対局中 | 中央点数枠クリック（`Enter` / `Space`） | 点数表示 ↔ 自分基準の点差表示を切替 |
| 検討ビューア | `←` / `→` | 自分の前の手番 / 次の手番へ移動（`< / >`） |
| 検討ビューア | `Shift + ←` / `Shift + →` | `前の違い` / `次の違い` へジャンプ |
| 検討ビューア | `H` | 相手の手牌を公開 / 非公開切替 |
| 検討ビューア | `S` | 現在の検討手順を局面ノートに保存 |
| 検討ビューア | `Esc` | 検討を閉じる / 対局に戻る |
| 検討ビューア | 下部タイムラインをドラッグ | マウス・タッチで滑らかに連続移動 |
| 検討ビューア | 5段階ミスチップをクリック | 該当箇所を順番に巡回（`1/N → 2/N → ... → 1/N`） |
| What-If 編集 | 2D卓の河（捨て牌）をクリック | 該当牌を選択して差し替え・削除パネルを即表示 |
| What-If 編集 | `Delete` / `Backspace` / `Esc` | 選択中の捨て牌を削除 / 選択解除 |

---

## 5. アーキテクチャ・オフライン・Android APK・プライバシー

- **100% オフライン優先（Offline-First）**: 麻雀ルール・AI推論（WebGPU/WASM）・対局履歴・メモ・弱点分析・推定段位・復習クイズはすべて端末内（IndexedDB + OPFS）で完結します。
- **最小通信ポリシー**: 対局中の外部通信は **0件** です。ユーザーが明示的に **`ランキング登録 / 更新`** を押した瞬間のみ Supabase ランキングへ短時間接続し（ニックネーム・集計値・匿名端末ハッシュのみ送信、牌譜や個人情報は一切送信しません）、Androidアプリの更新確認では GitHub Releases のバージョン情報のみ参照します。
- **Android APK（`v1.0.9`）**: [GitHub Releases (`v1.0.9`)](https://github.com/mentangping9-bit/miai-trainer/releases/tag/v1.0.9) の `miai-trainer-v1.0.9-android.apk`には `Miai A/B/C` モデルが同梱されており、インストール直後からオフライン動作＆アプリ内更新チェックに対応しています。
- **PWAインストール＆ローカル起動**: Chrome/Edge「アプリをインストール」・Safari「ホーム画面に追加」に対応。本リポジトリはビルド済み静的リリースのためクローン後そのまま起動できます。
  ```bash
  git clone https://github.com/mentangping9-bit/miai-trainer.git
  cd miai-trainer
  npx serve .
  # または: python -m http.server 8080
  ```

---
---

<a id="english-guide"></a>

# 🇺🇸 English User Guide

## 1. Overview & Key Features

**MIAI Trainer** is a **100% on-device, offline-first, free 4-player Riichi Mahjong (Aka-ari) AI trainer, weakness analyzer, and review app** available both in the browser and as a **standalone Android APK (`v1.0.9`)**.  
Matches, AI inference (WebGPU/WASM), expected-tier estimation, weakness analytics, and review quizzes all run **100% locally offline**. The Android APK bundles `Miai A/B/C` directly inside the app so you can play immediately even in airplane mode.

- **🆕 Challenge Mode · Expected Tier (Mahjong Soul / Tenhou) & Offline-First Global Ranking**: Play fair Hanchan matches with live AI locked `OFF` to estimate your cross-platform tier. Games 1–9 show an immediate provisional (`Uncertain`) tier; completing **10+ Hanchan** unlocks **Global Top 50 Ranking** submission (internet is used *only* at the moment you click Submit/Refresh).
- **Changes in v1.0.9** — Choose Miai C (default), Prism 4.0 Balance, Attack, Defence, or Prism v760 in Challenge Mode. Completed Hanchan count together toward your expected tier and global ranking using each match's chosen evaluator.
- **Five axes on a radar chart** score calls, push/fold, Riichi, tile efficiency, and hand building from 0 to 100. Stronger skills extend farther from the center. Each axis shows estimated Mahjong Soul and Tenhou ranks.
- **Play from here** starts a new match from the selected position. **Back to match** returns to the original game. Go back during loading to cancel and stay on the current screen.
- **Single-game estimates** appear in the final settlement and match report alongside a luck score. This release also fixes a display error that showed two red fives in a kan.
- **🆕 Blunder (`-0.6pt↑`) & Saved-Position Offline Review Quiz**: Replay your own major blunders or bookmarked (`★`) spots on an interactive mahjong table without AI hints — discard, riichi, call, or pass for instant grading (`Perfect / Acceptable / Wrong`), AI recommendation bars, EV comparison, and mastery tracking.
- **🆕 Mode-Split Weakness Report · Bulk Include (Undo) · Blind Review Toggle · Meld Post-Call Highlight (`v1.0.9`)**: Split the Weakness Report into dedicated **`Challenge` / `Normal`** tabs with bulk completed-match inclusion and lossless **Undo**. Added **`AI: ON/OFF`** (`A` hotkey) for spoiler-free blind review, **click-any-meld post-call discard highlighting**, and History **`All / Done / Incomplete` tabs with bulk incomplete-match cleanup**.
- **🆕 Android App (`v1.0.9` APK) & Overhauled Mobile Landscape Review UI**: Landscape-first Android experience (portrait switchable), bundled offline `Miai A/B/C`, in-app update notifications, clean right-hand horizontal AI recommendation bars in landscape review, `Prev Diff / Next Diff`, `< >` turn jumping, and `What-If` editor shortcut.
- **9 Open-Source Mahjong AI Models & Multi-Engine Graphs**: Supports `Miai A / B / C / H`, `Epsilon-Prism 4.0 (Balance / Attack / Defence)` · `Epsilon-Prism v760`, and `PxR 7M v1.2` with lightweight single-worker runtime, simultaneous color-coded comparison bars, and automatic **Consensus Blunders**.
- **5-Tier EV-Loss Breakdown & Click-to-Cycle**: `Minor Diff` / `Inaccuracy?!` / `Mistake?` / `Blunder??` / `Critical????` counters cycle directly (`1/3 → 2/3 → 3/3`) on click.
- **Bookmarks, Paused Memos, 2D What-If Position Editor & Interrupted Match Resume**: Direct click-to-replace/delete river editing, instant AI reanalysis, automatic local resume, and zero-reload `KO / JA / EN` switching.

---

## 2. Supported AI Models

| Model | Playstyle / Profile | EV Loss Metric | Initial Download (Web OPFS / Android A·B·C Bundled) |
| --- | --- | --- | --- |
| **Miai A** | Top-seeking aggressive (`Uma +45 / 0 / -15 / -30`) | Native EV (`pt`) | `49.1 MB` (shared by `A·B·C` · bundled in Android APK) |
| **Miai B** | Balanced standard (`Uma +45 / +15 / -15 / -45`) | Native EV (`pt`) | Shared with `A·B·C` (`0 MB` extra) |
| **Miai C** | Last-avoidance defensive (`Uma +30 / +15 / 0 / -45`) · **Challenge default** | Native EV (`pt`) | Shared with `A·B·C` (`0 MB` extra) |
| **Miai H** | Dedicated last-avoidance weights (`Uma +30 / +15 / 0 / -45`) | Native EV (`pt`) | `49.1 MB` (lazy-loaded only when selected) |
| **Epsilon-Prism 4.0 Balance** | Lightweight FP16 ONNX · MIT · Placement `+45/+15/-15/-45` | EV (×54 → pt) | `19.2 MB` |
| **Epsilon-Prism 4.0 Attack** | Lightweight FP16 ONNX · MIT · Placement `+45/+5/-15/-35` | EV (×48 → pt) | `19.2 MB` |
| **Epsilon-Prism 4.0 Defence** | Lightweight FP16 ONNX · MIT · Placement `+30/+15/0/-45` | EV (×45 → pt) | `19.2 MB` |
| **Epsilon-Prism v760** | Lightweight FP32 ONNX model | **Normalized EV** (scaled `×45` to Miai C/H pt) | `6.8 MB` (+ ONNX Runtime WASM `27.4 MB` once) |
| **PxR 7M v1.2** | Policy-only ONNX + Rust WASM | Unavailable (`—`; Agreement & Blunder Rate) | `22.2 MB` (shares ONNX Runtime) |

> **EV Loss (`pt`) Scale**: Official Miai `pt` combines placement bonus (e.g. Miai C/H `[+30, +15, 0, -45]`) plus raw score `(score - 25,000) / 10,000`. Epsilon-Prism v760's Tenhou utility `[+2/3, +1/3, 0, -1]` scales by exact `×45` to match Miai C/H placement rewards.  
> **5-Tier EV-Loss Breakdown (click any count to cycle 1st → 2nd → 3rd → 1st)**:  
> `Minor Diff` (`-0.01~0.1`) · `Inaccuracy?!` (`-0.1~0.3`) · `Mistake?` (`-0.3~0.6`) · `Blunder??` (`-0.6~1.0`) · `Critical????` (`-1.0↑`)

---

## 3. Step-by-Step Usage Guide

### 1) Starting a Match & Challenge Mode (`Play` Tab / Lobby)
1. **Practice Match vs. Challenge Mode**:
   - **Practice Match**: Freely configure `East` / `South`, `West extension`, any of the 9 AI models, 3-stage live AI (`OFF / After / Always`), danger meter, and Undo.
   - **Challenge Mode · Official Tier**: Fixed to Hanchan with the selected AI with **Live AI (`OFF`), Danger, Genbutsu, Undo, and mid-hand Review locked** (basic **Assist** and **immediate post-hand review** remain allowed). Completed Hanchan matches count toward your official expected tier and global ranking.
2. **Orientation, Controls & Speed**:
   - **Orientation**: Android APK defaults to **Landscape** (portrait switchable in Lobby); mobile web defaults to Portrait (landscape switchable).
   - **Discard Input & AI Speed**: `2-Tap (Recommended)`, `1-Tap`, or `Swipe Up`, plus AI discard speed (`Fast / Normal / Slow 0.8s`).
   - **Assist & Audio**: Dora shimmer, matching-tile highlight, tenpai waits & remaining count, Furiten/No-Yaku alerts, SFX, and `VOICEVOX:四国めたん` call voices.
3. Click **`Start Match`** or **`Start Challenge`**.

### 2) During Live Play
- **3-Color Opponent Deal-In Danger (`Danger` toggle)**: Fixed colors match each opponent seat plate and board legend (**Shimocha Cyan `#22D3EE` · Toimen Amber `#FBBF24` · Kamicha Rose `#FB7185`**), with constant-height micro-bars under your tiles and hover/tap `%` details.
- **Table Utilities**: `Auto-Win`, `No Calls`, `Auto-Tsumogiri`, and **`Undo`** (Practice). Your hand always stays automatically sorted.
- **1-Tap Position Bookmark (`★`) & Paused Memo**: Press `★` (`S`) to bookmark mid-hand without interrupting play, or tap **`Write Memo`** / long-press `★` (0.5s) to auto-pause bots and record tags + notes.
- **Interrupted Match Resume**: Unfinished matches checkpoint automatically in local IndexedDB — resume anytime from the Lobby card or `History` tab.

### 3) Match End · 5-Tier Counters · Multi-Model Results (`Match Report`)
1. On match end, all **5 EV-loss tiers** are counted immediately — click any tier to jump straight to its first turn in Review.
2. Toggle **Include match in Weakness Report** to automatically feed the match into your 5-axis weakness breakdown and blunder quiz pool.
3. Select 2–9 models to run sequential multi-model review, generating the **Per-Model Results Table** and **Consensus Blunders**.

### 4) Review Viewer & Overhauled Mobile Landscape Review UI
- **Simultaneous Color-Coded Bars**: Side-by-side color bars per engine (`A` Sky · `B` Violet · `C` Emerald · `H` Gold · `Prism` Pink · `PxR` Orange) above hand tiles and call/riichi boxes.
- **Mobile Landscape Review (`v1.0.9`)**: Clean right-hand horizontal AI recommendation panel, streamlined navigation (`Prev Round / Prev Diff / < / > / Next Diff / Next Round`), and top-bar **`What-If`** button.
- **Timeline Scrubber & 5-Tier Cycling**: Drag/swipe the bottom EV timeline for smooth continuous scrubbing, or click any 5-tier chip to cycle (`1/N → 2/N`).

### 5) Weakness Report · Expected Tier & Offline-First Ranking (`Weakness` Tab)
- **Official Challenge Expected Tier**: Maps `Miai C` human benchmark metrics (Avg EV Loss / Decision + `<1%` Blunder Rate) to **Mahjong Soul · Tenhou** tiers.
  - `1–9 Hanchan`: Immediate estimated tier marked with an **`Uncertain`** badge.
  - `10+ Hanchan`: Unlocks **Global Top 50 Ranking** submission.
- **Offline-First Global Ranking**: Everything runs offline locally; internet is contacted *only* when you explicitly press **`Submit`** or **`Refresh`** (sending only nickname, aggregated metrics, and an anonymous device token hash).
- **Practice Reference Tier**: Even without Challenge matches, regular matches included in the Weakness Report display a **Practice Reference Expected Tier (`Reference · Unranked`)**.
- **Weakness Report** shows average EV loss per decision and average EV loss per game for selected games, both overall and by skill. Select a skill to review individual mistakes.
- **Personal stats** in Weakness and History cover all completed games, including games left out of the report. Filter by Challenge or regular play and by Hanchan or East games to see average placement, first through fourth counts, and win, deal-in, riichi and call rates.
- **Luck** estimates actual points earned minus expected points based on skill. Only games with EV evaluations count toward the average. The Challenge card and global Top 50 also show average placement, win and deal-in rates, and luck.

### 6) Blunder & Saved-Position Review Quiz (`Quiz` Tab)
- **Two Offline Decks**:
  - **My Blunders**: Automatically pulls your costly turns (default **`-0.6pt↑`**, configurable `All / -0.3 / -0.6 / -1.0pt`).
  - **Saved Positions**: Drills the exact tricky spots you bookmarked with `★`.
- **Interactive Solving & Grading**: Play the turn on the real board without AI hints (discard, Riichi, Chi/Pon/Kan/Ron/Pass) for instant **`Perfect / Acceptable / Wrong`** feedback, AI bars, EV loss comparison, and original-move comparison.
- **Mastery & Ordering**: Supports `Unmastered First / Worst First / Random` in both portrait and landscape, 100% offline.

### 7) Position Notebook & 2D What-If Editor (`Notebook` Tab / `What-If`)
- Search and filter saved spots by text, tags, memo status, or model — or launch them straight into Review Quiz.
- **`What-If` 2D Position Editor**: Click any discard tile directly inside any player's 2D river to replace in place (preserving river order, Riichi sideways flag, and tsumogiri) or delete via `Delete` / `Backspace`, edit hands/scores/dora/melds/riichi, then **`Reanalyze`**, **`Save Edit`**, or **`Play from here`**.
- **Backup & Restore (`Settings`)**: Export/import all saved matches, bookmarks, memos, and analytics as a local JSON backup.

---

## 4. Keyboard & Pointer Shortcuts

| Screen | Input | Action |
| --- | --- | --- |
| Live Match | `A` | Cycle live AI mode (`OFF` → `After` → `Always`, Practice) |
| Live Match | `Z` | Undo last move (Practice) |
| Live Match | `S` | 1-tap bookmark current position (`★`) |
| Live Match | Right-click on table | Quick `Pass` on claim prompt / quick `Tsumogiri` on your turn |
| Live Match | Long-press `★` (0.5s) | Save position + auto-pause & open Memo sheet |
| Live Match | Click center score box (`Enter` / `Space`) | Toggle absolute scores ↔ relative point differences |
| Review Viewer | `←` / `→` | Previous / Next player turn (`< / >`) |
| Review Viewer | `Shift + ←` / `Shift + →` | `Prev Diff` / `Next Diff` jump |
| Review Viewer | `H` | Toggle hidden opponent hands |
| Review Viewer | `S` | Bookmark current review step |
| Review Viewer | `Esc` | Close review / Return to match |
| Review Viewer | Drag bottom timeline | Continuous smooth scrubbing (mouse & touch) |
| Review Viewer | Click 5-tier mistake chip | Cycle sequentially through matching turns (`1/N → 2/N → ... → 1/N`) |
| What-If Editor | Click any discard on 2D board river | Select tile in place and open replace/delete controls |
| What-If Editor | `Delete` / `Backspace` / `Esc` | Delete selected discard / clear discard selection |

---

<a id="architecture-offline-privacy"></a>

## 5. Architecture, Offline-First, Android APK & Privacy

- **100% Offline-First Design**: Game rules, AI inference (WebGPU/WASM), history, memos, weakness analytics, tier estimation, and review quizzes execute strictly on-device (IndexedDB + OPFS).
- **Minimal Opt-In Network Policy**: **Zero external network requests** occur during gameplay or offline training. Only explicit **`Submit / Refresh Ranking`** taps briefly contact Supabase (sending solely your nickname, aggregate Challenge stats, and an anonymous device token hash — never game logs or personal info), and the Android in-app updater only fetches GitHub Releases metadata.
- **Android APK (`v1.0.9`)**: Download `miai-trainer-v1.0.9-android.apk` from [GitHub Releases (`v1.0.9`)](https://github.com/mentangping9-bit/miai-trainer/releases/tag/v1.0.9) — bundles `Miai A/B/C` offline out of the box and notifies you inside the app whenever a newer release ships.
- **PWA Install & Self-Host**: Installable via Chrome/Edge ("Install App") or Safari ("Add to Home Screen"), or serve this prebuilt static release locally:
  ```bash
  git clone https://github.com/mentangping9-bit/miai-trainer.git
  cd miai-trainer
  npx serve .
  # or: python -m http.server 8080
  ```

---

<a id="licenses-credits"></a>

## 📜 라이선스 및 출처 / ライセンス・クレジット / Licenses & Credits

이 프로젝트는 **비상업적 · 완전 무료** 오픈소스 조합으로 제공됩니다.  
本プロジェクトは **非商用・完全無料** のオープンソースモデル・エンジン・素材を組み合わせて提供しています。  
This project is provided strictly for **non-commercial, free** use, built upon the following open-source models, runtimes, and assets (full license texts are bundled under `licenses/`):

| 구성 요소 / Component | 원작자 / Attribution | 라이선스 / License |
| --- | --- | --- |
| **Miai AI Weights** (`4p`, `4p-H`) | Miai Mahjong by nanomena ([riichi.miai.moe](https://riichi.miai.moe/)) | Miai Model License 1.0 ([MODEL-LICENSE.txt](licenses/MODEL-LICENSE.txt)) |
| **Mikiri Inference Engine** | Mikiri by nanomena | MIT License ([Mikiri-MIT.txt](licenses/Mikiri-MIT.txt)) |
| **Epsilon-Prism v760 Weights** | KoutaChan ([github.com/KoutaChan/Epsilon](https://github.com/KoutaChan/Epsilon)) | MIT License ([PRISM-WEIGHTS-MIT.txt](licenses/PRISM-WEIGHTS-MIT.txt)) |
| **Epsilon-Prism 4.0 Weights** | KoutaChan ([github.com/KoutaChan/Epsilon](https://github.com/KoutaChan/Epsilon)) | MIT License ([PRISM-V4-WEIGHTS-MIT.txt](public/licenses/PRISM-V4-WEIGHTS-MIT.txt)) |
| **PxR Mahjong (`7M v1.2`)** | Shintaro Minami ([github.com/ShintaroMinami/pxr-mahjong](https://github.com/ShintaroMinami/pxr-mahjong)) | Code: MIT ([PXR-MIT.txt](licenses/PXR-MIT.txt)) · Weights: **CC BY-NC 4.0** ([PXR-WEIGHTS-CC-BY-NC-4.0.txt](licenses/PXR-WEIGHTS-CC-BY-NC-4.0.txt)) |
| **ONNX Runtime Web** | Microsoft ONNX Runtime | MIT License ([ORT-MIT.txt](licenses/ORT-MIT.txt)) |
| **RiichiEnv / Yamawake References** | Open-source Riichi references | Apache-2.0 ([RiichiEnv-Apache-2.0.txt](licenses/RiichiEnv-Apache-2.0.txt)) · MIT ([Yamawake-MIT.txt](licenses/Yamawake-MIT.txt)) |
| **Mahjong Tile SVGs** | FluffyStuff ([riichi-mahjong-tiles](https://github.com/FluffyStuff/riichi-mahjong-tiles)) | CC0 1.0 Public Domain ([TILES-CC0.txt](licenses/TILES-CC0.txt)) |
| **Call Voices & Sound Effects** | VOICEVOX:四国めたん ([voicevox.hiroshiba.jp/term](https://voicevox.hiroshiba.jp/term/)) & CC0 SFX | VOICEVOX Terms & CC0 ([AUDIO-LICENSES.txt](licenses/AUDIO-LICENSES.txt)) |
