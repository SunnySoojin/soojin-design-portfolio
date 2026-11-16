# Packing for your Nunavik Expedition — 인포그래픽 (Nunavik 버전)

Travel Nunavut의 「Packing for your Arctic Expedition Cruise」 인포그래픽을 레퍼런스로,
퀘벡 북부 이누이트 지역 **Nunavik(ᓄᓇᕕᒃ)** 여행자를 위한 버전으로 재구성한 디자인 스터디입니다.
Nunavik Tourism·Nunavik Parks와 무관한 비공식 작업이며, 로고·사진은 사용하지 않고
모든 일러스트를 벡터로 새로 그렸습니다.

## 파일

| 파일 | 설명 |
|---|---|
| `index.html` | 영어판 소스 (HTML/CSS + 인라인 SVG, 1300 × 1950 px) |
| `index.ko.html` | 한국어판 소스 (Noto Sans KR · Noto Serif KR) |
| `nunavik-packing-infographic.png` / `@2x.png` | 영어판 렌더 (1300 × 1950 / 2600 × 3900) |
| `nunavik-packing-infographic-ko.png` / `-ko@2x.png` | 한국어판 렌더 (1300 × 1950 / 2600 × 3900) |

다시 렌더링하려면 Playwright로 `#poster` 요소를 스크린샷하면 됩니다. 폰트는 Google Fonts
(Zilla Slab, Source Sans 3, Noto Sans KR, Noto Serif KR)를 불러오므로 네트워크가 필요합니다.

## 원본 대비 바뀐 내용

| 영역 | Nunavut 원본 | Nunavik 버전 |
|---|---|---|
| 제목 | Arctic Expedition **Cruise** | Nunavik **Expedition** — 크루즈뿐 아니라 Nunavik Parks 육로 투어까지 포괄 |
| 전문가 출처 | Adventure Canada · One Ocean | Nunavik Parks 아웃피터 · 북극 탐험선 크루 |
| 레이어 | 방풍·방수 외투, 합성 내의 | 여름 기온 5–15 °C와 웅가바만·허드슨 해협 바람 언급, 메리노 울 추가, 육로 투어는 셸 재킷 직접 준비 |
| 부츠 | 두 선사가 고무장화 제공 | 툰드라는 바위·습지 — 발목 지지 방수 등산화, 하천 도하용 고무장화. 파크 아웃피터는 미제공인 경우 많음 |
| 쌍안경 | One Ocean이 Nikon·Bushnell 제공 | 아크파톡 섬(캐나다 큰부리바다오리의 약 1/5), 벨루가·카리부 — 8×42 쌍안경 직접 지참 |
| 카메라 | Adventure Canada 렌즈 대여 프로그램 | **Light on the plane** — Air Inuit(쿠주악·푸비르니툭 경유) 수하물 제한, 소프트 더플, 라이너 장갑, 예비 배터리 |
| 신규 | — | **Beat the bugs** — 6–8월 블랙플라이·모기·노시움, 노시움 메쉬 버그재킷 + DEET |
| 체크리스트 | 유럽식 2핀 어댑터·변압기·알람시계 | 캐나다 표준 120 V(어댑터 불필요), 보조배터리, 예비 배터리, 헤드램프, 개인 처방약(마을 약국 제한), 버그재킷, 드라이백·30 L 데이팩 |
| 푸터 | AdventureCanada.com · OneOceanExpeditions.com · Travel Nunavut 로고 | NunavikParks.ca(4개 주립공원) · Nunavik-Tourism.com · 「EXPLORE NUNAVIK ᓄᓇᕕᒃ」 타이포 워드마크 |
| 아트 | Jamesie Itulu(Pond Inlet) 작품 | 기하학적 카리부 벡터 일러스트(신규) |

## 비주얼 시스템

- **팔레트**: 종이 `#F2F5F7` · 네이비 `#1F3A5F` · 아이스 블루 `#3E9BBF` · 이끼 `#7F8E36` · 베리 레드 `#C0392B` · 클라우드베리 오렌지 `#E58A2E`
- **서체**: 영어판 — 제목 Zilla Slab(슬랩 세리프) · 본문 Source Sans 3 / 한국어판 — 제목 Noto Serif KR · 본문 Noto Sans KR (라틴 문자는 Zilla Slab 유지)
- **테두리**: 원본의 바느질 스티치 패턴을 파카 트림 느낌의 기하학 패턴으로 치환
- **버블**: 원형 배경 + 점선 링으로 원본의 스티치 원형을 재해석

## 콘텐츠 참고 출처

- Nunavik Parks FAQ (짐 꾸리기, 30 L 데이팩, Leave No Trace) — nunavikparks.ca/en/faq
- Nunavik Tourism Association — nunavik-tourism.com
- Air Inuit, Travelling in the North (기후·수하물) — airinuit.com
- Adventure Canada, Heart of the Arctic 일정(웅가바만·아크파톡 섬·살루이트) — adventurecanada.com
- Up Here, Outdoor adventure guide: Nunavik — uphere.ca
