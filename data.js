/* LearnerLens — dataset
   Every figure carries a source and an as-of date. "Approx" figures are labelled "~".
   Nothing in this file is private personal data: creators listed here publicly market
   their teaching; communities are public directories; stats are published research. */

const UPDATED = "11 Dec 2026";

const STATS = [
  { n: "1.5B",    label: "people learning English worldwide right now", src: "British Council · via ThoughtCo, May 2025" },
  { n: "2.3B",    label: "people speak English (first or additional language)", src: "British Council, Future of English · 2026" },
  { n: "$15.98B", label: "digital English-learning market in 2026", src: "Mordor Intelligence, Sep 2026" },
  { n: "$31.6B",  label: "same market by 2031 (14.6% CAGR)", src: "Mordor Intelligence, Sep 2026" },
  { n: "42%",     label: "of the entire language-learning market is English", src: "Business Research Insights · via Typogrammar, Jun 2026" },
  { n: "1.07M",   label: "members in a single Discord server (“English”)", src: "StudyDuo snapshot, 8 Dec 2026" },
  { n: "70M+",    label: "registered users on HelloTalk (exchange app)", src: "hellotalk.com · checked Oct 2026" },
  { n: "400M",    label: "English learners in China alone", src: "British Council · English in Numbers" }
];

/* Segments: who you want to reach ------------------------------------------- */
const SEGMENTS = [
  {
    id: "ielts",
    label: "IELTS & exam takers",
    pain: "Band-score pressure, hard test dates, speaking anxiety, expensive prep.",
    rooms: ["r/IELTS", "IELTS (Community) Discord", "IELTS Advantage & E2 audiences"],
    angle: "Free band-7 speaking drills, mock feedback sessions, examiner-style checklists.",
    channels: ["reddit", "discord", "creator"],
    kpis: { visits: "300–600", signups: "20–40", conv: "6–8%" }
  },
  {
    id: "business",
    label: "Business English",
    pain: "Meetings, email tone, interviews — career stakes, company budgets.",
    rooms: ["LinkedIn + business-English creators", "The English Hub (Discord)", "Busuu/italki audiences"],
    angle: "Free email-rewrite clinic, meeting-phrase cheat sheets, mock interview practice.",
    channels: ["creator", "discord", "ads"],
    kpis: { visits: "200–400", signups: "15–30", conv: "7–10%" }
  },
  {
    id: "beginner",
    label: "Beginners (A1–A2)",
    pain: "Overwhelm, no structure, fear of speaking from day one.",
    rooms: ["r/EnglishLearning", "“English” Discord", "HelloTalk Moments feed"],
    angle: "A gentle first-30-days plan, tiny daily wins, zero-judgement speaking rooms.",
    channels: ["reddit", "discord", "exchange"],
    kpis: { visits: "400–800", signups: "25–50", conv: "5–7%" }
  },
  {
    id: "teens",
    label: "Kids & teens",
    pain: "School pressure, parent purchase decisions, short attention spans.",
    rooms: ["Parent communities", "TikTok/YouTube family creators", "School & homeschool groups"],
    angle: "Parent-facing proof: safe platform, curriculum alignment, visible progress reports.",
    channels: ["creator", "ads"],
    kpis: { visits: "150–300", signups: "10–20", conv: "8–12%" }
  },
  {
    id: "pronunciation",
    label: "Pronunciation & accent",
    pain: "Self-consciousness; wants sound-by-sound guidance and feedback.",
    rooms: ["Rachel’s English / Accent’s Way audiences", "English Speaking Practice (Discord)", "r/english"],
    angle: "Free minimal-pairs drills + record-and-compare tool, feedback threads.",
    channels: ["creator", "discord", "reddit"],
    kpis: { visits: "200–500", signups: "15–35", conv: "7–9%" }
  },
  {
    id: "fluency",
    label: "Conversation & fluency",
    pain: "“I studied for years but can’t speak.” Wants real conversation, low stakes.",
    rooms: ["“English” Discord voice rooms", "HelloTalk/Tandem", "RealLife English audience"],
    angle: "Daily 15-minute speaking rooms, topic cards, friendly facilitator model.",
    channels: ["discord", "exchange", "creator"],
    kpis: { visits: "300–700", signups: "20–45", conv: "6–9%" }
  }
];

/* Creators: people who publicly teach English ------------------------------- */
const CREATORS = [
  { name: "English with Lucy", url: "https://www.youtube.com/@EnglishwithLucy", handle: "@EnglishwithLucy", niche: ["vocabulary", "grammar", "pronunciation"], accent: "British", audience: "~13M", audSrc: "Feedspot list, 2026", note: "Warm, high-production British English. Huge beginner-to-intermediate reach.", segments: ["beginner", "pronunciation"] },
  { name: "EnglishClass101", url: "https://www.youtube.com/@EnglishClass101", handle: "@EnglishClass101", niche: ["structured-course", "beginner"], accent: "Neutral/various", audience: "~9–10M", audSrc: "Exaltus guide 2026 · Feedspot 2026", note: "Structured level-based series; strong first-course funnel.", segments: ["beginner"] },
  { name: "BBC Learning English", url: "https://www.youtube.com/@bbclearningenglish", handle: "@bbclearningenglish", niche: ["all-levels", "news", "business"], accent: "British", audience: "~8M", audSrc: "Exaltus guide, Jun 2026", note: "Trusted institution; 6 Minute English + English at Work series.", segments: ["business", "beginner"] },
  { name: "Speak English with Vanessa", url: "https://www.youtube.com/@SpeakEnglishWithVanessa", handle: "@SpeakEnglishWithVanessa", niche: ["conversation", "fluency"], accent: "American", audience: "~5–7M", audSrc: "Exaltus 2026 · Feedspot 2026 (sources differ)", note: "Natural-conversation lessons with a loyal comments community.", segments: ["fluency", "beginner"] },
  { name: "JamesESL · engVid", url: "https://www.youtube.com/@engVid", handle: "@engVid", niche: ["grammar", "exam-prep"], accent: "Canadian", audience: "~6M", audSrc: "Exaltus guide, Jun 2026", note: "Whiteboard grammar lessons; engVid is a multi-teacher network — one deal can reach many.", segments: ["beginner", "ielts"] },
  { name: "mmmEnglish (Emma)", url: "https://www.youtube.com/@mmmEnglish_Emma", handle: "@mmmEnglish_Emma", niche: ["natural-speech", "grammar"], accent: "Australian", audience: "~5.2M", audSrc: "Feedspot list, 2026", note: "Teaches the English people actually say; strong female-learner audience.", segments: ["fluency", "beginner"] },
  { name: "Rachel’s English", url: "https://www.youtube.com/@rachelsenglish", handle: "@rachelsenglish", niche: ["pronunciation", "accent"], accent: "American", audience: "~4M", audSrc: "Exaltus guide, Jun 2026", note: "The most-referenced American pronunciation channel; sound-by-sound method.", segments: ["pronunciation"] },
  { name: "Learn English with TV Series", url: "https://www.youtube.com/@LearnEnglishWithTVSeries", handle: "@LearnEnglishWithTVSeries", niche: ["listening", "culture"], accent: "American", audience: "~3M", audSrc: "Exaltus guide, Jun 2026", note: "Clips from Friends, Breaking Bad etc. — pop-culture learning; very shareable.", segments: ["fluency", "beginner"] },
  { name: "Go Natural English", url: "https://www.youtube.com/@GoNaturalEnglish", handle: "@GoNaturalEnglish", niche: ["fluency", "listening"], accent: "American", audience: "~2.3M", audSrc: "Feedspot list, 2026", note: "Fluency-first positioning; clear personal brand for partnerships.", segments: ["fluency"] },
  { name: "English with Jennifer", url: "https://www.youtube.com/@JenniferESL", handle: "@JenniferESL", niche: ["all-skills", "beginner"], accent: "American", audience: "~1.5M", audSrc: "Feedspot list, 2026", note: "Long-running, calm teaching style; playlist-organised.", segments: ["beginner"] },
  { name: "Learn English with Bob the Canadian", url: "https://www.youtube.com/@Bobthecanadian", handle: "@Bobthecanadian", niche: ["vocabulary", "culture"], accent: "Canadian", audience: "not verified", audSrc: "listed in 2026 roundups", note: "Beloved by self-learners; community-driven comment culture.", segments: ["beginner", "fluency"] },
  { name: "E2 IELTS", url: "https://www.youtube.com/@E2IELTS", handle: "@E2IELTS", niche: ["ielts", "exam-prep"], accent: "Mixed", audience: "not verified", audSrc: "recommended in 2026 roundups", note: "Band 7+ strategies and mock interviews — pure exam-intent audience.", segments: ["ielts"] },
  { name: "IELTS Advantage", url: "https://www.youtube.com/@IELTSAdvantage", handle: "@IELTSAdvantage", niche: ["ielts", "writing"], accent: "British", audience: "not verified", audSrc: "recommended in 2026 roundups", note: "Deep prep for all four bands; strong writing-task content.", segments: ["ielts"] },
  { name: "Lingua Marina", url: "https://www.youtube.com/@linguamarina", handle: "@linguamarina", niche: ["learner-story", "fluency"], accent: "American (learner-turned-teacher)", audience: "not verified", audSrc: "listed in 2026 roundups", note: "Built fame as a learner — her audience trusts “I was you” stories.", segments: ["fluency", "beginner"] },
  { name: "RealLife English", url: "https://www.youtube.com/@RealLifeEnglish1", handle: "@RealLifeEnglish1", niche: ["fluency", "podcast"], accent: "American", audience: "not verified", audSrc: "listed in 2026 roundups", note: "YouTube + podcast ecosystem; community (“Fluency Circle”) model.", segments: ["fluency"] },
  { name: "Accent’s Way English (Hadar)", url: "https://www.youtube.com/@hadar.shemesh", handle: "@hadar.shemesh", niche: ["pronunciation", "confidence"], accent: "American (learner-turned-teacher)", audience: "not verified", audSrc: "listed in 2026 roundups", note: "Accent training with a confidence message; engaged niche audience.", segments: ["pronunciation", "fluency"] }
];

/* Communities: rooms where learners gather ---------------------------------- */
const COMMUNITIES = [
  { name: "r/EnglishLearning", platform: "Reddit", url: "https://www.reddit.com/r/EnglishLearning/", size: "not read", sizeLabel: "member count not in our sources", activity: "~1,520 posts by ~9,694 users in a recent 31-day window", activityScore: 60, online: null, note: "Beginner-friendly Q&A culture. Read the self-promotion rules before posting anything with a link.", segments: ["beginner", "fluency"] },
  { name: "r/IELTS", platform: "Reddit", url: "https://www.reddit.com/r/IELTS/", size: "not read", sizeLabel: "member count not in our sources", activity: "high-intent exam community (daily threads)", activityScore: 55, online: null, note: "People here have a test date — the highest-intent learner room on Reddit. Lend help first; links later.", segments: ["ielts"] },
  { name: "r/english", platform: "Reddit", url: "https://www.reddit.com/r/english/", size: "not read", sizeLabel: "member count not in our sources", activity: "~618 posts by ~6,193 users in a recent 31-day window", activityScore: 40, online: null, note: "General English discussion; smaller, calmer threads.", segments: ["beginner", "pronunciation"] },
  { name: "“English” server", platform: "Discord", url: "https://discord.com/servers/english-354359402095562752", size: "~1,070,943 members", sizeLabel: "invite snapshot", activity: "24/7 voice channels, live classes, IELTS/TOEFL prep", activityScore: 95, online: "~57,229 online at snapshot", note: "The largest English-learning server we could verify. Voice rooms never close.", segments: ["beginner", "fluency", "ielts"] },
  { name: "The English Hub", platform: "Discord", url: "https://discord.com/servers/the-english-hub-801845426504009769", size: "~444,247 members", sizeLabel: "invite snapshot", activity: "daily classes, debates, exam prep", activityScore: 85, online: "~26,537 online at snapshot", note: "Certified-instructor classes every day; partnership would need admin buy-in.", segments: ["fluency", "ielts", "business"] },
  { name: "English Speaking Practice", platform: "Discord", url: "https://discord.com/servers/english-speaking-practice-1005732219690033152", size: "~123,753 members", sizeLabel: "invite snapshot", activity: "games, films, streams — low-pressure speaking", activityScore: 70, online: "~5,899 online at snapshot", note: "Designed for shy speakers; ideal fit for a zero-judgement speaking-room offer.", segments: ["fluency", "beginner"] },
  { name: "IELTS (Community)", platform: "Discord", url: "https://discord.com/servers/ielts-community-789531905444495400", size: "~10,813 members", sizeLabel: "invite snapshot", activity: "voice chats, sessions from band scorers", activityScore: 35, online: "~125 online at snapshot", note: "Small but pure IELTS intent; fewer online than big servers — check events list first.", segments: ["ielts"] },
  { name: "IELTS speaking partners", platform: "Discord", url: "https://discord.com/servers/ielts-1282158944039628831", size: "~4,386 members", sizeLabel: "invite snapshot", activity: "speaking rooms, “no stress, friendly vibe”", activityScore: 25, online: "~161 online at snapshot", note: "Newer, smaller, friendly — easier to be noticed by members.", segments: ["ielts"] },
  { name: "HelloTalk", platform: "Exchange app", url: "https://www.hellotalk.com/", size: "70M+ registered users", sizeLabel: "hellotalk.com, Oct 2026", activity: "Moments feed + voice rooms + corrections", activityScore: 90, online: null, note: "Learners post publicly asking for corrections — answering them is the ethical ‘in’.", segments: ["beginner", "fluency"] },
  { name: "Tandem", platform: "Exchange app", url: "https://www.tandem.net/", size: "30M+ users", sizeLabel: "Tandem/about, checked 2026", activity: "1:1 matching + tutor marketplace", activityScore: 75, online: null, note: "Stricter moderation, serious learners; tutors inside the app signal paid-intent.", segments: ["fluency", "business"] },
  { name: "Busuu community", platform: "Exchange app", url: "https://www.busuu.com/", size: "~13M users", sizeLabel: "HelloTalk comparison, Oct 2026", activity: "structured courses + community corrections", activityScore: 60, online: null, note: "Certificate-focused learners; community features inside a paid product.", segments: ["business", "beginner"] },
  { name: "italki", platform: "Tutor marketplace", url: "https://www.italki.com/", size: "not read", sizeLabel: "—", activity: "1:1 paid lessons, huge teacher directory", activityScore: 70, online: null, note: "Where committed learners pay. Teachers are partners, not a scrape target — recruit tutors here.", segments: ["business", "ielts", "fluency"] },
  { name: "Preply", platform: "Tutor marketplace", url: "https://preply.com/", size: "43% of its learners study English", sizeLabel: "Preply Global Language Report", activity: "tutor marketplace + blog audience", activityScore: 70, online: null, note: "English is #1 on the platform by far (Spanish is #2 at 13%).", segments: ["business", "beginner"] },
  { name: "WordReference / UsingEnglish / EnglishForums", platform: "Forums", url: "https://forum.wordreference.com/", size: "long-running, unquantified", sizeLabel: "—", activity: "reference Q&A archives with steady traffic", activityScore: 30, online: null, note: "Decade-deep SEO archives; contribute expert answers, never drop links cold.", segments: ["beginner", "pronunciation"] }
];

/* Outreach templates --------------------------------------------------------- */
const TEMPLATES = [
  {
    id: "modmail",
    title: "Reddit mod-mail — value-first offer",
    body: `Subject: Free speaking-practice sessions for r/{subreddit} members — no links, no signup wall

Hi mods — I run LearnGlobe, an education-first English-learning platform.
I’d like to offer your members something free and useful, on your terms:
• weekly 30-minute moderated speaking-practice rooms (we host, your rules)
• free band-7 speaking checklists / grammar explainers your members can keep

No links required, no email harvesting, nothing behind a paywall.
If it’s useful, members can find us themselves; if not, no harm done.
Happy to run it past you first and follow your self-promotion rules to the letter.

Would a pilot session next week be welcome?`
  },
  {
    id: "creator",
    title: "Creator collab pitch (YouTube)",
    body: `Hi {name} — long-time admirer of your {topic} lessons.

I’m building LearnGlobe, a free-first English-learning platform.
Your audience is exactly who we built it for, so I’d love to give them
something real rather than buy an ad slot:

• a co-branded free resource for your viewers (e.g. “{topic} practice kit”)
• lifetime free access to our tutor-matching / practice rooms for your community
• you keep full editorial control; we never touch your audience data

If it’s a fit, 15 minutes on a call is all it takes to scope it.
And if not — thank you for the years of teaching either way.`
  },
  {
    id: "discord",
    title: "Discord community partnership",
    body: `Hi {server} team — we host free, moderated English-speaking rooms and
exam-prep drills, and we’d love to run them for your members.

What we bring, free:
• hosted weekly speaking rooms (our facilitators, your channels)
• IELTS/TOEFL mini-mock sessions with feedback
• mod support during events

We don’t DM your members, we don’t scrape member lists, and we follow
your server rules. If a trial event goes well, we can make it a series.

Who’s the right person to plan a pilot with?`
  },
  {
    id: "exchange",
    title: "HelloTalk Moments — the ethical ‘in’ (comment, not DM)",
    body: `(Use as a public comment on learners’ Moments posts asking for corrections — never a cold DM.)

Nice post! Two small notes: “{correction_1}” and “{correction_2}”.
Both super common — I see them in learner writing every day.

If it helps, I made a free one-page guide on {topic}:
{link}. No signup needed, it’s just a PDF.
Keep posting — your English is already better than you think.`
  }
];

/* Method & sources ------------------------------------------------------------ */
const SOURCES = [
  { label: "ThoughtCo — ESL market statistics (British Council figures)", url: "https://www.thoughtco.com/how-many-people-learn-english-globally-1210367", note: "1.5B learners; 750M EFL + 375M ESL speakers", checked: "checked 11 Dec 2026" },
  { label: "British Council — Future of English", url: "https://www.britishcouncil.org/future-of-english", note: "2.3B English speakers; 67 nations official", checked: "checked 11 Dec 2026" },
  { label: "British Council — English in numbers", url: "https://www.britishcouncil.cn/en/EnglishGreat/numbers", note: "400M learners in China; 1M English teachers in China", checked: "checked 11 Dec 2026" },
  { label: "Mordor Intelligence — Digital English Language Learning Market", url: "https://www.mordorintelligence.com/industry-reports/digital-english-language-learning-market", note: "$13.94B (2025) → $15.98B (2026) → $31.62B (2031); APAC 39.1% share", checked: "Sep 2026 report" },
  { label: "Research and Markets — Language Learning Platforms Outlook", url: "https://uk.finance.yahoo.com/news/language-learning-platforms-global-market-135700922.html", note: "$10.45B (2025) → $11.84B (2026) platform market", checked: "Sep 2026 report" },
  { label: "Typogrammar — English Language Statistics 2026", url: "https://typogrammar.com/ielts/english-language-statistics-2026/", note: "42% of language-learning market is English; India 250M learners; Preply 43% English learners", checked: "Jun 2026" },
  { label: "Exaltus — Best YouTube channels for learning English (2026)", url: "https://exaltus.in/best-youtube-channels-for-learning-english-2026-complete-guide/", note: "Creator table: Lucy 12M+, BBC 8M+, Vanessa 5M+, engVid 6M+, Rachel’s 4M+, TV Series 3M+", checked: "Jun 2026" },
  { label: "Feedspot — 100 Language Learning YouTube Channels 2026", url: "https://videos.feedspot.com/language_learning_youtube_channels/", note: "Lucy 13.6M; Emma 5.2M; Go Natural 2.3M; Jennifer 1.5M", checked: "2026 list" },
  { label: "TubeVocab — Best YouTube channels to learn English (2026)", url: "https://www.tubevocab.com/blog/en/best-youtube-channels-to-learn-english", note: "Niche map incl. IELTS Advantage, E2 IELTS, Business English Pod", checked: "Apr 2026" },
  { label: "StudyDuo — IELTS Discord servers compared", url: "https://studyduo.app/blog/ielts-discord-server", note: "Discord member/online counts, snapshot 8 Dec 2026", checked: "8 Dec 2026 snapshot" },
  { label: "Syften — r/englishlearning stats", url: "https://syften.com/reddit/r/englishlearning", note: "1,520 posts / 9,694 users, 16 Oct–16 Nov 2026", checked: "Nov 2026" },
  { label: "Syften — r/english stats", url: "https://syften.com/reddit/r/english", note: "618 posts / 6,193 users, 16 Oct–16 Nov 2026", checked: "Nov 2026" },
  { label: "TalkDrill — HelloTalk vs Tandem (2026)", url: "https://www.talkdrill.com/blog/compare/hellotalk-vs-tandem/", note: "HelloTalk 70M+ registered; Tandem 30M+", checked: "checked Oct 2026" },
  { label: "HelloTalk — Language exchange guide 2026", url: "https://www.hellotalk.com/en/blog/language-exchange", note: "Busuu ~13M; Speaky ~3M community sizes", checked: "Oct 2026" }
];

const BUDGETS = [
  { id: "sweat", label: "Sweat equity (£0)", desc: "Time only. Community rooms, Reddit value posts, creator comments." },
  { id: "lean", label: "Lean (£150/mo)", desc: "Adds small creator sponsorships or Reddit ads on top of sweat equity." },
  { id: "growth", label: "Growth (£600/mo)", desc: "Adds paid collabs with mid-size creators + targeted ads (Meta/Google)." }
];
