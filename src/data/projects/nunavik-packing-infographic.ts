import type { Project } from '../types'
import { L, P, TOOLS_TITLE, img } from './_helpers'

/**
 * Not in the Figma file — this page was authored in code. Source and 1×/2× renders
 * live in design/nunavik-packing-infographic/; the site images under
 * public/images/nunavik-packing-infographic/ are Playwright crops of that source.
 */
export const nunavikPackingInfographic: Project = {
  id: 'P19',
  slug: 'nunavik-packing-infographic',
  figmaNode: '',
  title: L('누나빅 탐험 짐 꾸리기 — 인포그래픽', 'Packing for your Nunavik Expedition — Infographic'),
  subtitle: L('Travel Nunavut 인포그래픽을 퀘벡 북부 누나빅 버전으로 재구성 · 한 · 영 2개 판본', 'A Nunavik (Québec Arctic) edition of a Travel Nunavut infographic · Korean and English editions'),
  cardTitle: L('누나빅 짐 꾸리기 인포그래픽', 'Nunavik Packing Infographic'),
  cardMeta: L('2026 (한 · 영 2종, 1300×1950)', '2026 (KO/EN, 1300×1950)'),
  tags: [L('인포그래픽', 'Infographic'), L('에디토리얼', 'Editorial')],
  tagline: 'INFOGRAPHIC   ·   EDITORIAL DESIGN   ·   VECTOR ILLUSTRATION   ·   LOCALIZATION',
  category: 'poster',
  year: '2026',
  sortYear: 2026.11,
  icon: '✦',
  template: 'case',
  cover: img('nunavik-packing-infographic/cover', '누나빅 짐 꾸리기 인포그래픽 — 일러스트와 팁 버블', 'Nunavik packing infographic — illustrations and tip bubbles'),
  summary: L(
    'Travel Nunavut의 북극 크루즈 짐 꾸리기 인포그래픽을 레퍼런스로, 퀘벡 북부 이누이트 지역 누나빅에 맞게 내용·일러스트·브랜딩을 다시 설계한 디자인 스터디. 사진 대신 벡터 일러스트 13점을 새로 그리고 한국어판까지 현지화했습니다.',
    'A design study that rebuilds a Travel Nunavut Arctic-cruise packing infographic for Nunavik, the Inuit region of northern Québec — new content, thirteen original vector illustrations, and a localized Korean edition.',
  ),
  sections: [
    {
      type: 'gallery',
      title: L('결과물 — 영어판 · 한국어판', 'Deliverables — English and Korean editions'),
      ratio: '2 / 3',
      cols: 2,
      fit: 'contain',
      boxed: true,
      items: [
        { image: img('nunavik-packing-infographic/poster-en', '영어판 인포그래픽 전체', 'English edition, full poster'), caption: L('01 영어판', '01 English edition') },
        { image: img('nunavik-packing-infographic/poster-ko', '한국어판 인포그래픽 전체', 'Korean edition, full poster'), caption: L('02 한국어판', '02 Korean edition') },
      ],
    },
    {
      type: 'work',
      num: '01',
      title: L('문제 — 레퍼런스는 다른 지역, 다른 선사의 이야기', 'Problem — the reference belongs to another region and other operators'),
      sub: L('구조는 그대로 쓰되, 누나빅에서 실제로 통하는 정보로 전부 바꿔야 했다', 'Keep the structure, replace every fact with one that holds in Nunavik'),
      paragraphs: P(
        [
          '레퍼런스는 누나부트 관광청이 만든 북극 탐험 크루즈 패킹 가이드입니다. 두 선사(Adventure Canada · One Ocean)가 재킷·장화·쌍안경·카메라 렌즈를 제공한다는 전제로 쓰여 있어, 그대로 지명만 바꾸면 틀린 정보가 됩니다.',
          '누나빅은 크루즈보다 누나빅 파크의 육로 투어와 에어 이누이트 항공편으로 닿는 지역입니다. 여름 내륙의 블랙플라이·노시움, 엄격한 소형 항공기 수하물 제한, 마을 약국 사정처럼 레퍼런스에 없는 항목이 오히려 핵심이었습니다.',
        ],
        [
          'The reference is an Arctic-cruise packing guide by the Nunavut tourism board. It assumes two operators (Adventure Canada and One Ocean) supply jackets, rubber boots, binoculars and lens loans — swap the place names alone and the advice becomes wrong.',
          'Nunavik is reached by Nunavik Parks land tours and Air Inuit flights more than by ship. The items the reference never mentions — inland blackflies and no-see-ums in summer, strict small-aircraft baggage limits, limited village pharmacies — turned out to be the essentials.',
        ],
      ),
    },
    {
      type: 'work',
      num: '02',
      title: L('해법 — 구조는 계승, 콘텐츠와 일러스트는 전부 신작', 'Solution — inherit the structure, remake the content and the art'),
      sub: L('제품 사진 13점을 벡터 일러스트로 치환하고, 한글 조판까지 한 소스에서 파생', 'Thirteen product photos replaced with vector illustrations; the Korean edition derived from the same source'),
      paragraphs: P(
        [
          '제목 → 레이어 카드 → 원형 팁 버블 → 체크리스트 → 푸터로 이어지는 레퍼런스의 읽기 흐름은 그대로 두고, 팁 7개 중 3개를 누나빅 전용(비행기 수하물·쌍안경 직접 지참·벌레 대비)으로 교체했습니다. 체크리스트의 유럽식 어댑터·변압기는 보조배터리·헤드램프·버그재킷으로 바뀌었습니다.',
          '사진 라이선스 문제를 피하려 스웨터·부츠·플란넬 셔츠·비니·쌍안경 등 13점을 플랫 벡터로 새로 그렸고, 바느질 테두리는 파카 트림 느낌의 기하학 패턴으로, 모서리의 이누이트 아트는 기하학적 카리부로 재해석했습니다. 실제 기관 로고는 쓰지 않고 「EXPLORE NUNAVIK ᓄᓇᕕᒃ」 타이포 워드마크와 비공식 스터디 표기를 넣었습니다.',
          'HTML/CSS 한 소스로 조판해 한국어판은 텍스트만 바꿔 파생했습니다. 제목은 Noto Serif KR, 본문은 Noto Sans KR로 교체하고 라틴 문자는 Zilla Slab을 유지해 두 판본의 인상을 맞췄습니다.',
        ],
        [
          'The reading order — title, layer card, round tip bubbles, checklist, footer — is kept, while three of the seven tips were rewritten for Nunavik (airline baggage, bring-your-own binoculars, bug protection). European plug adapters and converters on the checklist gave way to power banks, a headlamp and a bug jacket.',
          'To avoid photo licensing, thirteen items — sweater, boots, flannel shirt, toque, binoculars and more — were drawn as flat vectors; the stitched border became a parka-trim geometric pattern and the corner Inuit artwork a geometric caribou. No organisation logo is used: a typographic "EXPLORE NUNAVIK ᓄᓇᕕᒃ" wordmark and an unofficial-study note stand in.',
          'Everything was set in one HTML/CSS source, so the Korean edition is a text-only derivation. Headings switch to Noto Serif KR and body text to Noto Sans KR, with Zilla Slab kept for Latin characters so both editions read as one family.',
        ],
      ),
    },
    {
      type: 'gallery',
      title: L('디테일', 'Details'),
      ratio: '1188 / 540',
      cols: 2,
      boxed: true,
      items: [
        { image: img('nunavik-packing-infographic/detail-hero', '제목과 레이어 카드 상단 밴드', 'Title and layer-card band'), caption: L('타이틀 · 레이어 카드', 'Title · layer card') },
        { image: img('nunavik-packing-infographic/detail-bubbles', '팁 버블과 벡터 일러스트', 'Tip bubbles and vector illustrations'), caption: L('팁 버블 · 벡터 일러스트', 'Tip bubbles · vector illustrations') },
        { image: img('nunavik-packing-infographic/detail-checklist', '체크리스트와 카리부 아트, 워드마크', 'Checklist, caribou art and wordmark'), caption: L('체크리스트 · 카리부 · 워드마크', 'Checklist · caribou · wordmark') },
        { image: img('nunavik-packing-infographic/detail-bubbles-ko', '한국어판 팁 버블', 'Korean edition tip bubbles'), caption: L('한국어판 조판', 'Korean typesetting') },
      ],
    },
    {
      type: 'stats',
      items: [
        { value: L('2종', '2'), label: L('언어 판본 (한 · 영)', 'Editions (KO · EN)') },
        { value: L('13점', '13'), label: L('신규 벡터 일러스트', 'Original vector illustrations') },
        { value: L('7개', '7'), label: L('팁 버블 · 카드', 'Tip bubbles and cards') },
        { value: L('2:3', '2:3'), label: L('포스터 규격 (1300×1950)', 'Poster ratio (1300×1950)') },
      ],
    },
    {
      type: 'kv',
      title: TOOLS_TITLE,
      rows: [
        { k: L('리서치', 'Research'), v: L('Nunavik Parks · Nunavik Tourism · Air Inuit · Adventure Canada 공개 자료', 'Public material from Nunavik Parks, Nunavik Tourism, Air Inuit and Adventure Canada') },
        { k: L('일러스트', 'Illustration'), v: L('인라인 SVG — 플랫 벡터 13점, 파카 트림 패턴, 기하학 카리부', 'Inline SVG — 13 flat vectors, parka-trim pattern, geometric caribou') },
        { k: L('레이아웃 · 조판', 'Layout · typesetting'), v: L('HTML / CSS · Zilla Slab + Source Sans 3 (EN) · Noto Serif KR + Noto Sans KR (KO)', 'HTML / CSS · Zilla Slab + Source Sans 3 (EN) · Noto Serif KR + Noto Sans KR (KO)') },
        { k: L('출력', 'Output'), v: L('Playwright 렌더 → PNG 1× · 2×', 'Playwright render → PNG at 1× and 2×') },
      ],
    },
  ],
  tools: ['HTML/CSS', 'Inline SVG', 'Playwright', 'Google Fonts'],
  related: ['kuujjuaq-beanie-poster', 'design-works'],
  needsConfirmation: [
    'Not in the Figma file: authored in code (design/nunavik-packing-infographic/). Add a frame to Figma if the file should stay the single source of truth.',
    'Korean transliterations of Nunavik place names (쿠주악, 푸비르니툭, 살루이트, 아크파톡) should be reviewed before publishing.',
  ],
}
