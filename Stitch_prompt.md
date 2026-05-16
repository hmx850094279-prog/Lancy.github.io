# Personal Portfolio Website — "Lancy" (AI Product Manager)

## Project Brief
Design a personal portfolio website for **Lancy** (Chinese name: 蓝溪), an AI Product Manager working at a major Chinese tech company. The site is bilingual — primarily Chinese with English accents in labels, eyebrows, and section meta. It has 4 pages connected by click navigation with fade transitions (no scrolling, no parallax). Target a sophisticated, "elevated editorial" aesthetic — think a refined magazine spread translated into a personal portfolio: cream paper background, chunky serif headlines with italic accent words, generous whitespace, restrained color usage.

## Aesthetic Direction
Editorial-luxe. Paper-magazine feel. Warm and tactile, not screen-flat. The mood is calm confidence — a creative professional who works in tech but treats their personal site like a thoughtful printed object. Reference vibe: portfolios with cream backgrounds, large serif "Hi, I'm [Name]" displays where the name is in italic accent color, soft photo cards with floating status badges, pill buttons.

## Color Palette
- Background (primary): `#F5EEDC` — warm cream / paper yellow
- Background (soft card): `#EDE3C7`
- Background (elevated card): `#FBF6E9`
- Text primary: `#1A130B` (warm near-black)
- Text soft: `#3D3024`
- Text muted: `#8B7858`
- Accent primary: `#C97A2F` (warm orange)
- Accent deep: `#9A4F1A` (hover states)
- Accent soft: `#E0A66A` (borders, highlights)
- Apply a subtle paper-noise texture overlay across the entire background, plus two faint warm-orange radial gradient washes at top-left (15%/20%) and bottom-right (88%/85%).

## Typography
- **Display / headlines**: Fraunces (serif, supports optical sizing). Use roman for main lines, italic for accent words and the name "LANCY".
- **Body / UI**: Instrument Sans (clean modern sans-serif).
- Hero title: 96–108px desktop, weight 600, letter-spacing -0.035em, line-height 0.98.
- Page titles: 60–76px, weight 500.
- Body: 16–17px, line-height 1.65, color soft warm dark.
- Eyebrow labels (above section titles): 13px, weight 500, uppercase, letter-spacing 0.28em, orange.

## Layout
- Max content width 1280px, centered.
- Page padding: 140px top (under fixed header), 80px on sides.
- Card radius: 14–28px. Button radius: 100px (pill).
- Cards: 1px border in semi-transparent warm dark, optional warm shadow `30px 40px 80px -30px rgba(60,38,18,0.18)`.

---

## Global Header (fixed, persistent across all pages)
Fixed top bar with frosted backdrop-blur. Padding 26px 60px.
- **Left**: Logo — a single uppercase italic serif letter `L` in dark warm-black, immediately followed by a `.` in orange. Font: Fraunces italic, ~42px.
- **Right**: Horizontal nav, 4 items, 40px gap. Items in Chinese: `首页` (Home), `关于我` (About), `联系我` (Contact), `作品` (Works). Active item has full dark color with a 2px orange underline 4px below.

---

## Screen 1 — Home (首页)
Two-column layout, vertically centered in viewport. Grid ratio 1.15 : 1, gap 80px.

**Left column:**
1. Eyebrow (tracked uppercase orange): `AI ENTHUSIAST · PRODUCT MANAGER · BUILDER`
2. Two-line hero title:
   - Line 1: `HI, HERE IS` — Fraunces serif, roman, dark warm-black, ~108px
   - Line 2: `LANCY.` — Fraunces italic, orange (#C97A2F), same size. Treat this as a typewriter animation result, with a 4px-wide vertical orange cursor blinking next to it.
3. Tagline (soft warm dark, 17px, max-width 520px): `AI 产品经理 · 在大厂；AI 长期用户 · 在日常。`
4. Single pill button — dark filled, cream text: `联系我 ↗`

**Right column — Portrait card:**
- 4:5 aspect ratio, 28px rounded corners, 28px–40px warm shadow.
- Background: dark navy gradient (`#2A3A4D` → `#1A2638` → `#0E1620`) — placeholder for a real portrait photo.
- A faint giant italic "L" watermark in cream at 12% opacity, centered.
- **Floating status badge** anchored to bottom (inset 20px from left/right/bottom): white-cream card, 14px radius, 14px 18px padding. Contains:
  - Small pulsing green dot (with a faint expanding ring)
  - Bold dark text: `正在 · 上海`
  - Smaller muted text: `Open to AI talks & opportunities`

---

## Screen 2 — About (关于我)

**Header block** (max-width 780px, left-aligned):
- Eyebrow: `A FEW WORDS`
- H2: `关于 蓝溪，` then line break `一个做 AI 产品 的人。` — render `AI 产品` in italic orange.

**Below header — two-column grid (1fr : 1.4fr, gap 80px):**

**Left — Meta card** (soft cream card, 1px border, 24px radius, 32px padding). A list of key-value rows separated by dashed dividers. Keys are 12px uppercase tracked muted; values are 14px primary dark. Rows:
- `NAME` — 蓝溪 / Lancy
- `ROLE` — AI Product Manager
- `BASED` — Shanghai, CN
- `WORKING` — Since 2020
- `STATUS` — 可接洽合作

**Right — Bio body** — three paragraphs of 17px body text in soft warm dark. The first paragraph starts with a dramatic drop-cap: the first character `蓝` rendered in 64px italic orange Fraunces, floated left, with negative top margin.

Paragraph 1: `蓝是远的颜色，溪是慢的路径——这是名字里藏的两种气质，也是我做产品的方式。目前在某互联网大厂做 AI 产品经理，每天的工作，是把大模型的能力翻译成普通人能用、愿意用、用得开心的东西。`

Paragraph 2: `我相信好的 AI 产品不是炫技，而是翻译——把复杂的模型能力变成可感知的体验。可以是一次自然到不像在跟机器说话的对话，可以是一个恰到好处的建议，也可以是工具消失之后留下的那句「就这么简单」。`

Paragraph 3: `工作之外，我读论文、写公众号、收集各种 AI 应用做横向评测。最近着迷的事：人与模型协作的边界，以及一杯好咖啡需要怎样的水。`

Below paragraphs — a wrapped row of pill skill tags (8px gap). Each tag: 8px 16px padding, soft cream background, 1px warm border, 100px radius, 13px text. Hover: fills orange with cream text. Tags in order:
`LLM 应用` · `AI Agent` · `产品策略` · `用户洞察` · `0→1 产品` · `数据驱动` · `提示词工程` · `跨团队协作`

---

## Screen 3 — Contact (联系我)

**Centered header block:**
- Eyebrow (centered): `GET IN TOUCH`
- H2 (centered, large): `来 聊聊 吧。` — render `聊聊` in italic orange.
- Sub-paragraph (centered, max-width 560px): `无论是 AI 产品合作、行业交流、还是单纯想认识——任何一个渠道都能找到我，通常 24 小时内回复。`

**Below — two-column grid (320px : 1fr, gap 60px, vertically centered):**

**Left — Avatar card**: 1:1 square, 28px radius, warm shadow. Background: warm orange gradient (`#C97A2F` → `#9A4F1A`). A massive italic serif `L` in cream centered (slightly above midline), with soft inner radial highlights at top and bottom for depth — placeholder for a real avatar photo.

**Right — Contact list** (vertical stack, 16px gap). Three contact cards, each:
- 22px 28px padding, soft cream background, 1px warm border, 20px radius
- Left: 48px square icon container (soft cream background, 14px radius) with a 22px monochrome line-art icon
- Middle: two-line text — tracked uppercase label (12px muted) above, larger Fraunces serif handle (17px primary dark) below
- Right: 20px `↗` arrow in muted color
- On hover: card translates 6px right, border turns orange, icon container fills orange with cream icon

Three items:
1. WeChat icon (two overlapping chat bubbles with dots) — Label: `WECHAT · 微信` — Handle: `lancy_ai`
2. GitHub icon (Octocat-style mark) — Label: `GITHUB` — Handle: `@lancy-blue`
3. Xiaohongshu icon (rounded square frame with stylized "小" mark) — Label: `小红书 · XIAOHONGSHU` — Handle: `@蓝溪Lancy`

---

## Screen 4 — Works (作品)

**Header block** (max-width 780px, left-aligned):
- Eyebrow: `SELECTED WORK · 2022—2026`
- H2: `手上的 一些 AI 产品。` — render `一些` in italic orange.

**6-card responsive grid** (min 290px columns, 28px gap). Every card is a 4:5 aspect ratio frame with 24px radius and 28px padding, content arranged as `space-between`:
- Top row: two small tracked uppercase labels — category (left), year (right), 12px, 0.15em tracking
- Bottom: large serif title in two lines (~30px, weight 500, letter-spacing -0.02em), second line in italic. Below title, a small `VIEW →` link in uppercase tracked text.

Each card has a distinct gradient background. On hover, card lifts 6px and gains the warm shadow.

1. Background gradient warm tan (`#E8D9B5` → `#D9C18B`), dark text — `CONVERSATIONAL AI` · `2026` — Title: `对话式` / `智能助手` (italic)
2. Background deep orange (`#C97A2F` → `#9A4F1A`), cream text — `AI AGENT` · `2025` — Title: `企业级` / `Agent 工作台` (italic)
3. Background dark navy (`#2A3A4D` → `#1A2638`), cream text — `SEARCH` · `2025` — Title: `多模态` / `智能搜索` (italic)
4. Background light cream (`#FBF6E9` → `#EDE3C7`), dark text — `AIGC` · `2024` — Title: `AI` / `创作工具` (italic)
5. Background deep brown (`#6B4A2B` → `#3D2818`), cream text — `GROWTH` · `2024` — Title: `个性化` / `推荐重构` (italic)
6. Background sandy tan (`#D9CDA6` → `#B8A574`), dark text — `TYPE` · `2023` — Title: `AI 产品` / `方法论` (italic)

---

## Interactions & Motion
- Page transitions: fade out current page (450ms) then fade in next page (550ms). Pure opacity, no horizontal slide. Background stays static.
- On initial home load: staggered fade-up animation, each element delayed ~100ms from the previous (eyebrow → title line 1 → name → tagline → button → portrait card).
- Hero name `LANCY.` is typewriter-animated: each character appears at 130ms intervals, with a blinking orange vertical cursor (0.85s blink rate). Re-triggers every time user navigates back to Home.
- Button hover: lift 2px upward, primary button shifts to deep accent orange, ghost button fills soft accent.
- Card hovers: lift 6px, gain warm shadow.
- No scroll-triggered animations. No parallax.

## Responsive Behavior
On widths under 880px: collapse all two-column layouts into single columns, reduce header padding to 20px 24px, reduce page padding to 110px 24px 60px, scale drop-cap down to 48px, constrain portrait/avatar cards to 320px max-width centered.
