#!/usr/bin/env python3
"""
Generates standalone tracking pages for all 48 Kill Teams into teams/{slug}.html
and the Faction Directory hub into teams/index.html.
"""

import os
import json
import html

TEAMS_JSON = "data/teams.json"
OUTPUT_DIR = "teams"

def ensure_dir(d):
    os.makedirs(d, exist_ok=True)

def generate():
    ensure_dir(OUTPUT_DIR)
    with open(TEAMS_JSON, "r", encoding="utf-8") as f:
        teams = json.load(f)

    print(f"[*] Generating standalone tracking pages for {len(teams)} teams...")

    # 1. Generate individual team pages
    for slug, team in teams.items():
        name_cn = team.get("name_cn") or team.get("title_cn") or team.get("name")
        name_en = team.get("name") or team.get("title_en") or slug
        archetypes = team.get("archetypes") or []
        arc_badges = "".join([f'<span class="arc-badge">{html.escape(a)}</span>' for a in archetypes])

        page_content = f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{html.escape(name_cn)} ({html.escape(name_en)}) · Kill Team 阵营追踪</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;800;900&family=Noto+Serif+SC:wght@400;600;700;900&family=Share+Tech+Mono&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/css/site.css?v=0.2.0">
  <link rel="stylesheet" href="../assets/css/tracker.css?v=0.2.0">
  <link rel="stylesheet" href="../assets/css/team-tracker.css?v=0.2.0">
</head>
<body class="min-h-screen">
  <main class="tracker-shell">
    <header class="tracker-header">
      <div class="tracker-brand">
        <div class="tracker-mark" aria-hidden="true">KT</div>
        <div>
          <h1 class="tracker-title">{html.escape(name_cn)}</h1>
          <p class="tracker-kicker">{html.escape(name_en)} · FACTION TRACKER</p>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <a class="tracker-home" href="index.html">全部阵营</a>
        <a class="tracker-home" href="../tracker.html">双阵营对战</a>
        <a class="tracker-home" href="../index.html">HOME</a>
      </div>
    </header>

    <section class="tracker-intro">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2>阵营专属追踪器</h2>
          <p>专属管理 {html.escape(name_cn)} 的转折点推进、CP与阵营专属资源、装备配置、战略/交战计谋与特工数据卡。</p>
        </div>
        <div class="team-archetypes">
          {arc_badges}
        </div>
      </div>
    </section>

    <!-- Master Controls -->
    <div class="match-header-bar">
      <div class="flex items-center gap-3">
        <span id="tp-display" class="tp-badge">转折点 TP 1 / 4</span>
        <button id="btn-advance-tp" type="button" class="btn-tp-next">下一转折点 TP 2</button>
        <button id="btn-reset-team" type="button" class="btn-match-reset">重置小队</button>
      </div>
      <div>
        <a href="../tracker.html" class="btn-tp-next" style="background: linear-gradient(135deg, #0284c7, #0369a1); border-color: #38bdf8;">
          导入至双阵营对战 ⚔️
        </a>
      </div>
    </div>

    <!-- Team Board Container -->
    <div id="single-team-container" class="match-viewport-single"></div>
  </main>

  <button class="back-to-top" type="button" data-back-to-top aria-label="返回顶部" title="返回顶部"></button>

  <script src="../assets/js/teams-data.js?v=0.2.0"></script>
  <script src="../assets/js/trackers/BaseTracker.js?v=0.2.0"></script>
  <script src="../assets/js/trackers/ResourceTracker.js?v=0.2.0"></script>
  <script src="../assets/js/trackers/FrequencyTracker.js?v=0.2.0"></script>
  <script src="../assets/js/trackers/PloyTracker.js?v=0.2.0"></script>
  <script src="../assets/js/trackers/OperativeTracker.js?v=0.2.0"></script>
  <script src="../assets/js/trackers/TeamTracker.js?v=0.2.0"></script>
  <script src="../assets/js/trackers/MatchTracker.js?v=0.2.0"></script>
  <script src="../assets/js/equipment-data.js?v=0.2.0"></script>
  <script src="../assets/js/team-tracker-ui.js?v=0.2.0"></script>
  <script>
    document.addEventListener("DOMContentLoaded", function () {{
      const teamSlug = "{slug}";
      const catalog = window.KILL_TEAM_FACTIONS || {{}};
      const tData = catalog[teamSlug];
      if (!tData) {{
        console.error("Team data not found:", teamSlug);
        return;
      }}

      // Initialize match tracker instance for single team
      const match = new MatchTracker({{ storageKey: "kt-single-team-" + teamSlug }});
      const team = new TeamTracker(teamSlug, tData.title_en || tData.name, tData.title_cn || tData.name_cn, tData);
      match.setPlayerTeam(team);

      // Load saved state if any
      const saved = localStorage.getItem("kt-single-team-" + teamSlug);
      if (saved) {{
        try {{
          const data = JSON.parse(saved);
          if (data.turningPoint) match.turningPoint = data.turningPoint;
          if (data.playerTeamData) team.fromJSON(data.playerTeamData);
        }} catch(e) {{
          console.warn("Failed to parse saved state", e);
        }}
      }}

      const container = document.getElementById("single-team-container");
      const tpDisplay = document.getElementById("tp-display");
      const btnAdvanceTp = document.getElementById("btn-advance-tp");
      const btnReset = document.getElementById("btn-reset-team");

      function updateTpControls() {{
        if (tpDisplay) {{
          tpDisplay.textContent = "转折点 TP " + match.turningPoint + " / " + match.maxTurningPoints;
        }}
        if (btnAdvanceTp) {{
          if (match.turningPoint >= match.maxTurningPoints) {{
            btnAdvanceTp.disabled = true;
            btnAdvanceTp.textContent = "已达最终转折点 (Final TP 4)";
          }} else {{
            btnAdvanceTp.disabled = false;
            btnAdvanceTp.textContent = "下一转折点 TP " + (match.turningPoint + 1);
          }}
        }}
      }}

      function render() {{
        updateTpControls();
        if (container) {{
          container.innerHTML = TeamTrackerUI.renderTeamBoard(team, "player", {{ isFactionPage: true, showVp: false, turningPoint: match.turningPoint }});
        }}
      }}

      if (btnAdvanceTp) {{
        btnAdvanceTp.addEventListener("click", function() {{
          if (confirm("推进到转折点 TP " + (match.turningPoint + 1) + "？将自动重置每轮技能与战略计谋状态（CP不自动增加）。")) {{
            match.advanceTurningPoint();
            render();
          }}
        }});
      }}

      if (btnReset) {{
        btnReset.addEventListener("click", function() {{
          if (confirm("确定重置本小队状态？")) {{
            match.resetMatch();
            render();
          }}
        }});
      }}

      if (container) {{
        TeamTrackerUI.bindBoardEvents(container, match, render);
      }}

      if (TeamTrackerUI.initBackToTop) {{
        TeamTrackerUI.initBackToTop();
      }}

      render();
    }});
  </script>
</body>
</html>
"""
        filepath = os.path.join(OUTPUT_DIR, f"{slug}.html")
        with open(filepath, "w", encoding="utf-8") as pf:
            pf.write(page_content)

    print(f"[*] Generated {len(teams)} team pages in {OUTPUT_DIR}/")

    # 2. Generate teams/index.html (Faction Directory)
    cards_html = []
    for slug, team in teams.items():
        name_cn = team.get("name_cn") or team.get("title_cn") or team.get("name")
        name_en = team.get("name") or team.get("title_en") or slug
        archetypes = team.get("archetypes") or []
        arc_tags = " ".join(archetypes)
        arc_pills = "".join([f'<span class="arc-badge">{html.escape(a)}</span>' for a in archetypes])
        ops_count = len(team.get("operatives", []))
        strat_count = len(team.get("ploys", {}).get("strategy", []))
        fire_count = len(team.get("ploys", {}).get("firefight", []))

        cards_html.append(f"""
        <article class="faction-card" data-slug="{slug}" data-name-cn="{html.escape(name_cn)}" data-name-en="{html.escape(name_en)}" data-arcs="{html.escape(arc_tags)}">
          <div class="faction-card-header">
            <h3 class="faction-title">{html.escape(name_cn)}</h3>
            <span class="faction-subtitle">{html.escape(name_en)}</span>
          </div>
          <div class="faction-arcs">
            {arc_pills}
          </div>
          <div class="faction-meta">
            <span>👥 特工: {ops_count} 名</span>
            <span>📜 计谋: {strat_count + fire_count} 个</span>
          </div>
          <div class="faction-card-actions">
            <a href="{slug}.html" class="btn-faction-track">打开专属追踪器 →</a>
            <a href="../tracker.html" class="btn-faction-match">对战模式</a>
          </div>
        </article>
        """)

    directory_content = f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>杀戮小队阵营目录 · Kill Team Factions Catalog</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;800;900&family=Noto+Serif+SC:wght@400;600;700;900&family=Share+Tech+Mono&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/css/site.css?v=0.2.0">
  <link rel="stylesheet" href="../assets/css/tracker.css?v=0.2.0">
  <link rel="stylesheet" href="../assets/css/team-tracker.css?v=0.2.0">
  <style>
    .directory-shell {{
      max-width: 1200px;
      margin: 0 auto;
      padding: 1.5rem 1rem 4rem;
    }}
    .directory-controls {{
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 2rem;
      background: var(--hud-bg);
      border: 1px solid var(--kt-border);
      padding: 1rem 1.25rem;
      border-radius: 4px;
    }}
    .search-input {{
      background: #0f172a;
      color: #f8fafc;
      border: 1px solid var(--card-border);
      padding: 0.65rem 1rem;
      font: 500 14px 'Noto Serif SC', serif;
      border-radius: 4px;
      min-width: 260px;
      outline: none;
      flex: 1;
    }}
    .search-input:focus {{
      border-color: var(--accent-orange);
    }}
    .arc-filters {{
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }}
    .arc-filter-btn {{
      background: #1e293b;
      color: #94a3b8;
      border: 1px solid #334155;
      padding: 0.4rem 0.8rem;
      font: 700 11px 'Share Tech Mono', monospace;
      border-radius: 3px;
      cursor: pointer;
      transition: all 0.2s;
    }}
    .arc-filter-btn.active {{
      background: var(--accent-orange);
      color: #fff;
      border-color: #ff8a65;
    }}
    .factions-grid {{
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.25rem;
    }}
    .faction-card {{
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-top: 3px solid var(--accent-orange);
      border-radius: 4px;
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 0.85rem;
      transition: transform 0.2s, box-shadow 0.2s;
    }}
    .faction-card:hover {{
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.5);
      border-color: var(--accent-orange);
    }}
    .faction-title {{
      font: 700 17px 'Noto Serif SC', serif;
      color: #f8fafc;
      margin: 0;
    }}
    .faction-subtitle {{
      font: 500 12px 'Share Tech Mono', monospace;
      color: #94a3b8;
      display: block;
    }}
    .faction-arcs {{
      display: flex;
      gap: 0.35rem;
      flex-wrap: wrap;
    }}
    .faction-meta {{
      display: flex;
      justify-content: space-between;
      font: 500 11px 'Share Tech Mono', monospace;
      color: #cbd5e1;
      background: #0f172a;
      padding: 0.4rem 0.6rem;
      border-radius: 3px;
    }}
    .faction-card-actions {{
      display: flex;
      gap: 0.5rem;
    }}
    .btn-faction-track {{
      flex: 2;
      background: linear-gradient(135deg, #ea580c, #c2410c);
      color: #fff;
      padding: 0.55rem;
      text-align: center;
      font: 700 12px 'Share Tech Mono', monospace;
      border-radius: 3px;
      text-decoration: none;
      transition: all 0.15s;
    }}
    .btn-faction-track:hover {{
      background: linear-gradient(135deg, #f97316, #ea580c);
    }}
    .btn-faction-match {{
      flex: 1;
      background: #1e293b;
      color: #94a3b8;
      border: 1px solid #334155;
      padding: 0.55rem;
      text-align: center;
      font: 700 11px 'Share Tech Mono', monospace;
      border-radius: 3px;
      text-decoration: none;
      transition: all 0.15s;
    }}
    .btn-faction-match:hover {{
      color: #fff;
      border-color: #64748b;
    }}
  </style>
</head>
<body class="min-h-screen">
  <main class="directory-shell">
    <header class="tracker-header">
      <div class="tracker-brand">
        <div class="tracker-mark" aria-hidden="true">KT</div>
        <div>
          <h1 class="tracker-title">Kill Team 阵营小队库</h1>
          <p class="tracker-kicker">48 FACTIONS · TRACKERS & DATACARDS</p>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <a class="tracker-home" href="../tracker.html">双阵营对战</a>
        <a class="tracker-home" href="../index.html">HOME</a>
      </div>
    </header>

    <div class="directory-controls">
      <input type="text" id="faction-search" class="search-input" placeholder="🔍 搜索阵营名称、关键词 (中文 / 英文)...">
      <div class="arc-filters">
        <button type="button" class="arc-filter-btn active" data-arc="all">全部 ({len(teams)})</button>
        <button type="button" class="arc-filter-btn" data-arc="SEEK & DESTROY">SEEK & DESTROY</button>
        <button type="button" class="arc-filter-btn" data-arc="SECURITY">SECURITY</button>
        <button type="button" class="arc-filter-btn" data-arc="INFILTRATION">INFILTRATION</button>
        <button type="button" class="arc-filter-btn" data-arc="RECON">RECON</button>
      </div>
    </div>

    <div class="factions-grid" id="factions-grid">
      {"".join(cards_html)}
    </div>
  </main>

  <button class="back-to-top" type="button" data-back-to-top aria-label="返回顶部" title="返回顶部"></button>

  <script>
    document.addEventListener("DOMContentLoaded", function () {{
      const searchInput = document.getElementById("faction-search");
      const arcButtons = document.querySelectorAll(".arc-filter-btn");
      const cards = document.querySelectorAll(".faction-card");

      let currentArc = "all";
      let currentQuery = "";

      function filterCards() {{
        cards.forEach(card => {{
          const nameCn = card.getAttribute("data-name-cn").toLowerCase();
          const nameEn = card.getAttribute("data-name-en").toLowerCase();
          const arcs = card.getAttribute("data-arcs");

          const matchesQuery = !currentQuery || nameCn.includes(currentQuery) || nameEn.includes(currentQuery);
          const matchesArc = currentArc === "all" || arcs.includes(currentArc);

          card.style.display = (matchesQuery && matchesArc) ? "flex" : "none";
        }});
      }}

      if (searchInput) {{
        searchInput.addEventListener("input", function (e) {{
          currentQuery = e.target.value.trim().toLowerCase();
          filterCards();
        }});
      }}

      arcButtons.forEach(btn => {{
        btn.addEventListener("click", function () {{
          arcButtons.forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          currentArc = btn.getAttribute("data-arc");
          filterCards();
        }});
      }});
    }});
  </script>
</body>
</html>
"""
    with open(os.path.join(OUTPUT_DIR, "index.html"), "w", encoding="utf-8") as f:
        f.write(directory_content)

    print("[*] Saved teams/index.html Factions Catalog.")

if __name__ == "__main__":
    generate()
