/* LearnerLens — app logic */
(function () {
  "use strict";

  var view = document.getElementById("view");
  var routes = ["overview", "creators", "communities", "plan", "outreach", "method"];

  /* ---------- tiny helpers ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  var toastTimer = null;
  function toast(msg) {
    var t = $("#toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast";
      t.className = "toast";
      t.setAttribute("role", "status");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }

  function copyText(text, okMsg) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); toast(okMsg); }
      catch (e) { toast("Copy failed — select the text manually"); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { toast(okMsg); }, fallback);
    } else { fallback(); }
  }

  /* ---------- shared UI bits ---------- */
  function segmentChips(activeId, attr) {
    return SEGMENTS.map(function (s) {
      var pressed = s.id === activeId ? ' aria-pressed="true"' : ' aria-pressed="false"';
      return '<button class="chip" data-' + attr + '="' + s.id + '"' + pressed + ">" + esc(s.label) + "</button>";
    }).join("");
  }

  function tagList(items, hot) {
    return '<div class="tags">' + items.map(function (t) {
      var cls = hot && hot.indexOf(t) !== -1 ? "tag hot" : "tag";
      return '<span class="' + cls + '">' + esc(t) + "</span>";
    }).join("") + "</div>";
  }

  /* ============================ VIEWS ============================ */

  /* ---------- overview ---------- */
  function renderOverview() {
    var stats = STATS.map(function (s) {
      return '<div class="stat"><div class="n">' + esc(s.n) + '</div><div class="l">' + esc(s.label) + '</div><div class="s">' + esc(s.src) + "</div></div>";
    }).join("");

    var chips = SEGMENTS.map(function (s) {
      return '<button class="chip" data-goto-plan="' + s.id + '" aria-pressed="false">' + esc(s.label) + "</button>";
    }).join("");

    view.innerHTML =
      '<section class="hero">' +
        '<div class="hero-kicker">Audience discovery · education-first · public footprint only</div>' +
        "<h1>Find the people who teach English —<br>and the <span class='hl'>rooms where learners gather</span>.</h1>" +
        '<p class="lede">LearnerLens maps the public English-learning ecosystem: the creators, communities and marketplaces where hundreds of millions of learners already spend their time. Pick a segment, get a plan, reach them without spamming anyone.</p>' +
      "</section>" +
      '<div class="stats">' + stats + "</div>" +
      '<div class="sec-head"><h2>Who do you want to reach?</h2></div>' +
      '<div class="filters" role="group" aria-label="Choose a learner segment">' + chips + "</div>" +
      '<div class="steps">' +
        '<div class="step"><div class="num">01</div><h3>Pick a segment</h3><p>IELTS takers, business learners, beginners — each segment lives in different rooms and responds to a different offer.</p></div>' +
        '<div class="step"><div class="num">02</div><h3>Get the map</h3><p>Creators who already teach them, communities where they ask for help, and the angle that earns attention.</p></div>' +
        '<div class="step"><div class="num">03</div><h3>Reach out ethically</h3><p>Value-first message templates, community rules of engagement, and KPIs to measure what works.</p></div>' +
      "</div>";
  }

  /* ---------- creators ---------- */
  var creatorState = { q: "", niche: "all", accent: "all" };

  function renderCreators() {
    var niches = [];
    CREATORS.forEach(function (c) { c.niche.forEach(function (n) { if (niches.indexOf(n) === -1) niches.push(n); }); });
    niches.sort();
    var accents = [];
    CREATORS.forEach(function (c) { if (accents.indexOf(c.accent) === -1) accents.push(c.accent); });

    view.innerHTML =
      '<div class="sec-head"><h2>People who teach</h2><span class="count" id="creatorCount"></span></div>' +
      '<p class="muted">Public YouTube educators who openly market their teaching. Audience sizes are approximate, published figures — contact via the business email on each channel’s own About page, never scraped personal data.</p>' +
      '<div class="filters">' +
        '<input class="search" id="creatorSearch" type="search" placeholder="Search name, niche, note…" value="' + esc(creatorState.q) + '" aria-label="Search creators">' +
        '<select class="select" id="nicheSel" aria-label="Filter by niche"><option value="all">All niches</option>' + niches.map(function (n) { return '<option value="' + esc(n) + '"' + (creatorState.niche === n ? " selected" : "") + ">" + esc(n) + "</option>"; }).join("") + "</select>" +
        '<select class="select" id="accentSel" aria-label="Filter by accent"><option value="all">All accents</option>' + accents.map(function (a) { return '<option value="' + esc(a) + '"' + (creatorState.accent === a ? " selected" : "") + ">" + esc(a) + "</option>"; }).join("") + "</select>" +
      "</div>" +
      '<div class="grid cols-3" id="creatorGrid"></div>';

    $("#creatorSearch").addEventListener("input", function (e) { creatorState.q = e.target.value; drawCreators(); });
    $("#nicheSel").addEventListener("change", function (e) { creatorState.niche = e.target.value; drawCreators(); });
    $("#accentSel").addEventListener("change", function (e) { creatorState.accent = e.target.value; drawCreators(); });
    drawCreators();
  }

  function audSortVal(c) {
    var m = String(c.audience).replace(/[^0-9.]/g, "");
    var v = parseFloat(m);
    return isNaN(v) ? -1 : v;
  }

  function drawCreators() {
    var q = creatorState.q.trim().toLowerCase();
    var list = CREATORS.filter(function (c) {
      if (creatorState.niche !== "all" && c.niche.indexOf(creatorState.niche) === -1) return false;
      if (creatorState.accent !== "all" && c.accent !== creatorState.accent) return false;
      if (q) {
        var hay = (c.name + " " + c.handle + " " + c.niche.join(" ") + " " + c.note + " " + c.accent).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    }).sort(function (a, b) { return audSortVal(b) - audSortVal(a); });

    $("#creatorCount").textContent = list.length + " of " + CREATORS.length;
    $("#creatorGrid").innerHTML = list.map(function (c) {
      return '<article class="card">' +
        "<h3><a href='" + esc(c.url) + "' target='_blank' rel='noopener noreferrer'>" + esc(c.name) + "</a></h3>" +
        '<div class="handle">' + esc(c.handle) + "</div>" +
        tagList(c.niche, ["ielts", "pronunciation", "exam-prep"]) +
        '<div class="aud">Audience: ' + esc(c.audience) + ' <span class="wrap-note">· ' + esc(c.audSrc) + "</span></div>" +
        '<p class="note">' + esc(c.note) + "</p>" +
        '<div class="aud">' + esc(c.accent) + " English</div>" +
      "</article>";
    }).join("") || '<p class="muted">No creators match those filters. Try clearing the search.</p>';
  }

  /* ---------- communities ---------- */
  var commState = { segment: "all" };

  function renderCommunities() {
    view.innerHTML =
      '<div class="sec-head"><h2>Rooms where learners gather</h2><span class="count" id="commCount"></span></div>' +
      '<p class="muted">Every community below is public. Sizes are snapshot figures with dates — member counts drift, so judge rooms by activity and online presence, not raw size.</p>' +
      '<div class="filters" role="group" aria-label="Filter by segment">' +
        '<button class="chip" data-commseg="all" aria-pressed="true">All segments</button>' + segmentChips(commState.segment, "commseg") +
      "</div>" +
      '<div id="commGroups"></div>';

    drawCommunities();
  }

  function drawCommunities() {
    var groups = {};
    var list = COMMUNITIES.filter(function (c) {
      return commState.segment === "all" || c.segments.indexOf(commState.segment) !== -1;
    });
    list.forEach(function (c) { (groups[c.platform] = groups[c.platform] || []).push(c); });

    var order = ["Reddit", "Discord", "Exchange app", "Tutor marketplace", "Forums"];
    var html = "";
    order.forEach(function (p) {
      if (!groups[p]) return;
      html += '<div class="platform-title">' + esc(p) + "</div>" +
        '<div class="grid cols-2">' + groups[p].map(function (c) {
          var online = c.online ? '<span class="dot-online">' + esc(c.online) + "</span>" : "";
          return '<article class="card">' +
            "<h3><a href='" + esc(c.url) + "' target='_blank' rel='noopener noreferrer'>" + esc(c.name) + "</a></h3>" +
            '<div class="aud">' + esc(c.size) + ' <span class="wrap-note">· ' + esc(c.sizeLabel) + "</span></div>" +
            online +
            '<div class="meter"><div class="bar"><i style="width:' + Math.min(100, c.activityScore) + '%"></i></div><span class="val">activity ' + c.activityScore + "/100</span></div>" +
            '<div class="wrap-note">' + esc(c.activity) + "</div>" +
            tagList(c.segments.map(function (id) { return segLabel(id); })) +
            '<p class="note">' + esc(c.note) + "</p>" +
          "</article>";
        }).join("") + "</div>";
    });

    $("#commCount").textContent = list.length + " communities";
    $("#commGroups").innerHTML = html || '<p class="muted">No communities for this segment yet.</p>';
  }

  function segLabel(id) {
    var s = SEGMENTS.filter(function (x) { return x.id === id; })[0];
    return s ? s.label : id;
  }

  /* ---------- plan builder ---------- */
  var planState = { segment: "ielts", budget: "sweat" };

  function renderPlan() {
    view.innerHTML =
      '<div class="sec-head"><h2>Plan builder</h2></div>' +
      '<p class="muted">Choose who you want to reach and what you can spend. The plan ranks channels, sets a weekly cadence and gives honest, assumption-based KPI targets. Copy it out as markdown when you’re happy.</p>' +
      '<form class="plan-form" id="planForm">' +
        '<div class="f-row"><label class="f-label" for="segSel">1 · Target segment</label>' +
        '<select class="select" id="segSel">' + SEGMENTS.map(function (s) { return '<option value="' + s.id + '"' + (s.id === planState.segment ? " selected" : "") + ">" + esc(s.label) + "</option>"; }).join("") + "</select></div>" +
        '<div class="f-row"><span class="f-label" id="budgetLabel">2 · Budget</span><div class="budget-cards" role="radiogroup" aria-labelledby="budgetLabel">' +
          BUDGETS.map(function (b) {
            return '<label class="budget-card"><input type="radio" name="budget" value="' + b.id + '"' + (b.id === planState.budget ? " checked" : "") + ">" +
              '<span class="b-title">' + esc(b.label) + '</span><p class="b-desc">' + esc(b.desc) + "</p></label>";
          }).join("") +
        "</div></div>" +
      "</form>" +
      '<div class="plan-out" id="planOut"></div>';

    $("#segSel").addEventListener("change", function (e) { planState.segment = e.target.value; drawPlan(); });
    $$('input[name="budget"]').forEach(function (r) {
      r.addEventListener("change", function () { planState.budget = r.value; drawPlan(); });
    });
    drawPlan();
  }

  var CHANNEL_LABELS = {
    reddit: "Reddit value posting",
    discord: "Discord community partnership",
    creator: "Creator collaboration",
    exchange: "Exchange-app helping (HelloTalk Moments, Tandem)",
    ads: "Paid amplification (Reddit/Meta/Google)"
  };

  function drawPlan() {
    var seg = SEGMENTS.filter(function (s) { return s.id === planState.segment; })[0];
    var budget = planState.budget;

    var channelNotes = {
      reddit: "Answer questions in " + seg.rooms.filter(function (r) { return r.indexOf("r/") === 0; }).join(", ") + " for 2 weeks before mentioning LearnGlobe once. " + (budget === "sweat" ? "£0 — time only." : "Boost the best-performing helpful post with " + (budget === "lean" ? "~£50/mo" : "~£150/mo") + " in Reddit ads."),
      discord: "Partner with the servers where this segment already sits. Offer hosted " + (seg.id === "ielts" ? "mock-speaking sessions" : seg.id === "fluency" || seg.id === "beginner" ? "speaking rooms" : "practice classes") + " — run by you, under their rules.",
      creator: "Pitch the creators this segment watches (see People who teach). Offer a co-branded free resource + free access for their audience. " + (budget === "growth" ? "£150–300/collab with mid-size channels." : budget === "lean" ? "One £100 micro-sponsorship + affiliate-free goodwill pitch." : "No spend — comment-usefully + one well-crafted pitch email each."),
      exchange: "On HelloTalk/Tandem, answer public Moments correction requests daily. Signature link only where the platform allows.",
      ads: budget === "growth" ? "£250/mo targeted ads (Google Search on 'free English speaking practice', Meta interest stacks)." : "Not included at this budget."
    };

    var cadence = {
      sweat: ["Mon–Fri · 30 min answering questions in 2 segment subreddits/servers", "Tue · host one free practice room (Discord or LearnGlobe)", "Thu · pitch 1 creator (personalised, value-first)", "Sun · review metrics, plan next week"],
      lean: ["Everything in Sweat equity, plus:", "Mon · £12.5/wk Reddit promoted post on your best value answer", "Wed · one mid-size creator micro-sponsorship in flight at a time", "Fri · 20-min review of signup source tracking"],
      growth: ["Everything in Lean, plus:", "£62.5/wk split: Google Search + Meta lookalike on existing signups", "2 creator collabs running simultaneously", "Dedicated landing page per segment with its own message (see Outreach kit)"]
    };

    var channels = seg.channels.slice();
    if (budget === "lean") { if (channels.indexOf("ads") === -1) channels.push("ads"); }
    if (budget === "growth") { if (channels.indexOf("ads") === -1) channels.push("ads"); if (channels.indexOf("exchange") === -1 && (seg.id === "beginner" || seg.id === "fluency")) channels.push("exchange"); }

    var kpiNote = budget === "sweat" ? "90-day sweat-equity targets" : budget === "lean" ? "90-day lean-budget targets" : "90-day growth-budget targets";

    var html = "";
    html += '<div class="plan-sec"><h3><span class="pnum">A</span>Segment profile — ' + esc(seg.label) + "</h3>" +
      "<p><strong>Their pain:</strong> " + esc(seg.pain) + "</p>" +
      "<p><strong>Where they gather:</strong> " + esc(seg.rooms.join(" · ")) + "</p>" +
      "<p><strong>Your angle:</strong> " + esc(seg.angle) + "</p></div>";

    html += '<div class="plan-sec"><h3><span class="pnum">B</span>Channel plan — ' + (budget === "sweat" ? "Sweat equity" : budget === "lean" ? "Lean budget" : "Growth budget") + "</h3><ol>" +
      channels.map(function (ch) {
        return "<li><strong>" + esc(CHANNEL_LABELS[ch]) + "</strong><br><span class='why'>" + esc(channelNotes[ch]) + "</span></li>";
      }).join("") + "</ol></div>";

    html += '<div class="plan-sec"><h3><span class="pnum">C</span>Weekly cadence</h3><ul>' +
      cadence[budget].map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul></div>";

    html += '<div class="plan-sec"><h3><span class="pnum">D</span>KPI targets <span class="wrap-note">· ' + kpiNote + " (assumption-based)</span></h3>" +
      '<div class="kpi-grid">' +
      '<div class="kpi"><div class="k-n">' + esc(seg.kpis.visits) + '</div><div class="k-l">monthly site visits</div></div>' +
      '<div class="kpi"><div class="k-n">' + esc(seg.kpis.signups) + '</div><div class="k-l">monthly signups</div></div>' +
      '<div class="kpi"><div class="k-n">' + esc(seg.kpis.conv) + '</div><div class="k-l">visit → signup</div></div>' +
      "</div>" +
      '<p class="wrap-note" style="margin-top:10px">Assumptions: consistent weekly execution, offer genuinely free with no paywall on first value, tracking links per channel (UTM). Ranges are planning aids, not promises.</p></div>';

    html += '<div class="plan-sec"><h3><span class="pnum">E</span>First 5 actions this week</h3><ol>' +
      [
        "Join the top 2 rooms for this segment (see Rooms view) and read their rules and culture — lurk first.",
        "Answer 5 questions helpfully in each room, with zero links.",
        "Draft your one-line offer using the segment angle above; put it on a clean landing page.",
        "Send 1 creator pitch from the Outreach kit (personalise every placeholder).",
        "Set up UTM links + a simple signup-source question so next month’s plan is data-driven."
      ].map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ol>" +
      '<div class="assume">Honesty note: these are planning targets built from the published community sizes in this tool plus standard early-funnel conversion assumptions. Treat month 1 as calibration — the real numbers come from your own tracking.</div></div>';

    html += '<div class="btn-row"><button class="btn" id="copyPlan" type="button">Copy plan as markdown</button>' +
      '<button class="btn ghost" id="copyAngles" type="button">Copy angle + rooms only</button></div>';

    $("#planOut").innerHTML = html;

    $("#copyPlan").addEventListener("click", function () { copyText(planMarkdown(seg, channels, channelNotes, cadence, budget), "Plan copied as markdown"); });
    $("#copyAngles").addEventListener("click", function () {
      copyText("Segment: " + seg.label + "\nPain: " + seg.pain + "\nRooms: " + seg.rooms.join(" · ") + "\nAngle: " + seg.angle, "Angle + rooms copied");
    });
  }

  function planMarkdown(seg, channels, channelNotes, cadence, budget) {
    var lines = [];
    lines.push("# Reach plan — " + seg.label + " (" + (budget === "sweat" ? "sweat equity" : budget === "lean" ? "lean budget" : "growth budget") + ")");
    lines.push("");
    lines.push("**Pain:** " + seg.pain);
    lines.push("**Rooms:** " + seg.rooms.join(" · "));
    lines.push("**Angle:** " + seg.angle);
    lines.push("");
    lines.push("## Channels");
    channels.forEach(function (ch, i) { lines.push((i + 1) + ". **" + CHANNEL_LABELS[ch] + "** — " + channelNotes[ch]); });
    lines.push("");
    lines.push("## Weekly cadence");
    cadence[budget].forEach(function (c) { lines.push("- " + c); });
    lines.push("");
    lines.push("## 90-day KPI targets (assumption-based)");
    lines.push("- Monthly visits: " + seg.kpis.visits);
    lines.push("- Monthly signups: " + seg.kpis.signups);
    lines.push("- Visit→signup: " + seg.kpis.conv);
    lines.push("");
    lines.push("Sources and method: LearnerLens (learnerlens) — public-footprint intelligence, no private data.");
    return lines.join("\n");
  }

  /* ---------- outreach ---------- */
  function renderOutreach() {
    var tpls = TEMPLATES.map(function (t, i) {
      return '<details class="tpl"' + (i === 0 ? " open" : "") + ">" +
        '<summary><span class="t-title">' + esc(t.title) + '</span><span class="t-hint">tap to expand</span></summary>' +
        '<div class="tpl-body"><pre id="tpl-' + t.id + '">' + esc(t.body) + "</pre>" +
        '<button class="btn ghost" data-copy-tpl="' + t.id + '" type="button">Copy message</button></div></details>';
    }).join("");

    view.innerHTML =
      '<div class="sec-head"><h2>Outreach kit</h2></div>' +
      '<p class="muted">Four templates, one philosophy: lead with something free and useful, never mass-message, never harvest contact data. Replace every <span class="mono">{placeholder}</span> before sending — personalise or don’t send.</p>' +
      '<div class="grid" style="gap:10px">' + tpls + "</div>" +
      '<div class="sec-head"><h2>Rules of engagement</h2></div>' +
      '<ul class="rules">' +
      rule("Read each community’s self-promotion rules before posting anything with a link. Many ban links outright — earn the right over weeks, not minutes.") +
      rule("One follow-up maximum, then stop. Silence is a no.") +
      rule("Disclose your affiliation with LearnGlobe up front in every message. Hidden affiliation reads as a scam — the opposite of what we’re building.") +
      rule("Never DM learners cold. The only learner-facing touchpoint is answering public requests for help (see the HelloTalk template).") +
      rule("No scraped emails, no bought lists. If UK/EU outreach ever uses email, it’s to people who opted in — PECR/GDPR rules apply, and fines are per-email.") +
      rule("Track what works with UTM links and a one-line ‘how did you hear about us?’ on signup — data beats guesses.") +
      "</ul>";

    $$("[data-copy-tpl]").forEach(function (b) {
      b.addEventListener("click", function () {
        var t = TEMPLATES.filter(function (x) { return x.id === b.getAttribute("data-copy-tpl"); })[0];
        copyText(t.body, "Message copied — personalise it first");
      });
    });
  }

  function rule(text) {
    return '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg><span>' + esc(text) + "</span></li>";
  }

  /* ---------- method ---------- */
  function renderMethod() {
    var srcs = SOURCES.map(function (s) {
      return "<li><a href='" + esc(s.url) + "' target='_blank' rel='noopener noreferrer'>" + esc(s.label) + "</a>" +
        ' <span class="s-checked">' + esc(s.checked) + "</span>" +
        '<div class="s-note">' + esc(s.note) + "</div></li>";
    }).join("");

    view.innerHTML =
      '<div class="sec-head"><h2>Method &amp; sources</h2></div>' +
      '<p>LearnerLens is an audience-discovery tool for education-first outreach. It exists because “find people and contact them” tools usually mean scraping private data — which we refuse to do. Here is exactly what we index, what we never touch, and where every number comes from.</p>' +
      '<div class="ethics">' +
        '<div class="ethic always"><h3>What we index</h3><ul>' +
          "<li>Public professional footprints — creators and teachers who openly market their teaching, with links to their own public pages.</li>" +
          "<li>Public communities — Reddit, Discord directories, exchange apps, forums — with snapshot sizes and dates.</li>" +
          "<li>Published market and learner statistics, each with a named source and a checked date.</li>" +
        "</ul></div>" +
        '<div class="ethic never"><h3>What we never index</h3><ul>' +
          "<li>Private individuals’ personal data — home addresses, personal emails, phone numbers, relatives, “people search” style cross-referencing. That is what Pipl-style data brokers do, and it is exactly what this tool is built to avoid.</li>" +
          "<li>Scraped contact lists, bought email lists, or any data without a lawful, consent-based basis. Under UK GDPR/PECR, marketing to scraped personal data is illegal, full stop.</li>" +
          "<li>Learner identities inside communities. We map rooms, not the people in them.</li>" +
        "</ul></div>" +
      "</div>" +
      '<div class="sec-head"><h2>Sources</h2><span class="count">' + SOURCES.length + " checked</span></div>" +
      '<ul class="src-list">' + srcs + "</ul>" +
      '<p class="wrap-note" style="margin-top:16px">All figures are the most recent published values we could verify on 11 Dec 2026. Snapshot figures (Discord members, subreddit activity) drift over time — re-check the source before spending money against them.</p>';
  }

  /* ============================ ROUTER ============================ */
  function currentRoute() {
    var h = (location.hash || "").replace(/^#\/?/, "");
    return routes.indexOf(h) !== -1 ? h : "overview";
  }

  function render() {
    var r = currentRoute();
    if (r === "overview") renderOverview();
    else if (r === "creators") renderCreators();
    else if (r === "communities") renderCommunities();
    else if (r === "plan") renderPlan();
    else if (r === "outreach") renderOutreach();
    else if (r === "method") renderMethod();

    $$("[data-route]").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-route") === r);
    });
    view.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  /* ---------- delegated clicks ---------- */
  document.addEventListener("click", function (e) {
    var plan = e.target.closest("[data-goto-plan]");
    if (plan) {
      planState.segment = plan.getAttribute("data-goto-plan");
      location.hash = "#plan";
      renderPlan();
      return;
    }
    var seg = e.target.closest("[data-commseg]");
    if (seg) {
      commState.segment = seg.getAttribute("data-commseg");
      $$("[data-commseg]").forEach(function (b) { b.setAttribute("aria-pressed", b === seg ? "true" : "false"); });
      drawCommunities();
    }
  });

  window.addEventListener("hashchange", render);

  /* ---------- boot ---------- */
  document.getElementById("updatedTag").textContent = "Data updated " + UPDATED;
  document.getElementById("updatedTagTop").textContent = UPDATED;
  render();
})();
