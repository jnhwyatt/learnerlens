# LearnerLens

**Find the people who teach English — and the rooms where learners gather.**

Audience-discovery engine for education-first outreach, built to support the
LearnGlobe mission: reach the right English learners without paywalls, spam, or
data-broker tactics.

Live at: `https://learnerlens.pages.dev` (Cloudflare Pages, deployed from this repo)

## What it does

- **The map** — verified headline numbers about the English-learning world
  (1.5B learners, market size, where they gather), each with a named source.
- **People who teach** — 16 public YouTube educators your future learners
  already watch, filterable by niche and accent, with honest audience figures.
- **Rooms with learners** — Reddit communities, Discord servers, exchange apps
  and tutor marketplaces, with dated snapshot sizes and an activity index.
- **Plan builder** — pick a segment + budget tier, get a ranked channel plan,
  weekly cadence, first-five actions and assumption-based KPI targets. Copy as
  markdown.
- **Outreach kit** — four value-first message templates plus rules of engagement.
- **Method & sources** — full transparency: what we index, what we refuse to
  index (any private personal data), and every source with its checked date.

## What it deliberately is not

Not a Pipl-style people search. No private individuals' data, no scraped
contact lists, no bought email lists. Every entry is a public professional
footprint or a public community. See the Method page in the app.

## Stack

Plain HTML/CSS/JS — no build step. Cloudflare Pages serves this directory.

## Update the data

Edit `data.js` — every record carries its source and as-of date. Snapshot
figures (Discord members, subreddit activity) drift; re-verify before spending
money against them.

## Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## License

MIT — see LICENSE.
