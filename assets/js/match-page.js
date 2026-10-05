/**
 * Match Page Controller for tracker.html
 * Integrates dual-team match gameplay with Turning Point advancement,
 * CP/VP resource syncing, ploys activation, and operative wound tracking.
 */

document.addEventListener("DOMContentLoaded", function () {
  const catalog = window.KILL_TEAM_FACTIONS || {};
  const slugs = Object.keys(catalog);
  if (slugs.length === 0) {
    console.warn("[MatchPage] No factions found in window.KILL_TEAM_FACTIONS.");
    return;
  }

  // 1. Tab Switching (Match Tracker vs Secret Ops vs All)
  const tabs = document.querySelectorAll("[data-tracker-tab]");
  const matchSection = document.getElementById("team-match-section");
  const missionSection = document.getElementById("secret-mission-section");

  function switchTab(targetTab) {
    tabs.forEach((tab) => {
      const isMatch = tab.getAttribute("data-tracker-tab") === targetTab;
      tab.classList.toggle("is-active", isMatch);
    });
    if (matchSection && missionSection) {
      if (targetTab === "match") {
        matchSection.hidden = false;
        missionSection.hidden = true;
      } else if (targetTab === "missions") {
        matchSection.hidden = true;
        missionSection.hidden = false;
      } else {
        // 'all' or default
        matchSection.hidden = false;
        missionSection.hidden = false;
      }
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const tabName = tab.getAttribute("data-tracker-tab");
      if (tabName) switchTab(tabName);
    });
  });

  // 2. Initialize MatchTracker
  const match = new MatchTracker({ storageKey: "kt-match-tracker-state" });
  match.load(catalog);

  // If no teams loaded from localStorage, initialize defaults
  if (!match.playerTeam) {
    const defaultPlayerSlug = catalog["angels-of-death"] ? "angels-of-death" : slugs[0];
    const pData = catalog[defaultPlayerSlug];
    match.setPlayerTeam(new TeamTracker(defaultPlayerSlug, pData.title_en || pData.name, pData.title_cn || pData.name_cn, pData));
  }
  if (!match.opponentTeam) {
    const defaultOpponentSlug = catalog["kommandos"] ? "kommandos" : catalog["kasrkin"] ? "kasrkin" : slugs[1] || slugs[0];
    const opData = catalog[defaultOpponentSlug];
    match.setOpponentTeam(new TeamTracker(defaultOpponentSlug, opData.title_en || opData.name, opData.title_cn || opData.name_cn, opData));
  }

  // 3. Populate Team Select Dropdowns
  const playerSelect = document.getElementById("select-player-team");
  const opponentSelect = document.getElementById("select-opponent-team");

  function populateDropdown(selectEl, selectedSlug) {
    if (!selectEl) return;
    selectEl.innerHTML = "";
    slugs.forEach((slug) => {
      const team = catalog[slug];
      const opt = document.createElement("option");
      opt.value = slug;
      opt.textContent = `${team.name_cn || team.title_cn || team.name} (${team.name || team.title_en})`;
      if (slug === selectedSlug) opt.selected = true;
      selectEl.appendChild(opt);
    });
  }

  populateDropdown(playerSelect, match.playerTeam ? match.playerTeam.slug : "");
  populateDropdown(opponentSelect, match.opponentTeam ? match.opponentTeam.slug : "");

  if (playerSelect) {
    playerSelect.addEventListener("change", (e) => {
      const slug = e.target.value;
      const tData = catalog[slug];
      if (tData) {
        match.setPlayerTeam(new TeamTracker(slug, tData.title_en || tData.name, tData.title_cn || tData.name_cn, tData));
        match.log(`已更换我方小队为: ${tData.name_cn || tData.name}`);
        renderUI();
      }
    });
  }

  if (opponentSelect) {
    opponentSelect.addEventListener("change", (e) => {
      const slug = e.target.value;
      const tData = catalog[slug];
      if (tData) {
        match.setOpponentTeam(new TeamTracker(slug, tData.title_en || tData.name, tData.title_cn || tData.name_cn, tData));
        match.log(`已更换敌方小队为: ${tData.name_cn || tData.name}`);
        renderUI();
      }
    });
  }

  // 4. Turning Point & Match Actions
  const tpDisplay = document.getElementById("tp-display");
  const btnAdvanceTp = document.getElementById("btn-advance-tp");
  const btnResetMatch = document.getElementById("btn-reset-match");

  function updateTpControls() {
    if (tpDisplay) {
      tpDisplay.textContent = `转折点 TP ${match.turningPoint} / ${match.maxTurningPoints}`;
    }
    if (btnAdvanceTp) {
      if (match.turningPoint >= match.maxTurningPoints) {
        btnAdvanceTp.disabled = true;
        btnAdvanceTp.textContent = "已达最终转折点 (Final TP 4)";
      } else {
        btnAdvanceTp.disabled = false;
        btnAdvanceTp.textContent = `下一转折点 TP ${match.turningPoint + 1}`;
      }
    }
  }

  if (btnAdvanceTp) {
    btnAdvanceTp.addEventListener("click", () => {
      if (confirm(`推进到转折点 TP ${match.turningPoint + 1}？将自动重置战略计谋状态与每轮技能。`)) {
        match.advanceTurningPoint();
        renderUI();
      }
    });
  }

  if (btnResetMatch) {
    btnResetMatch.addEventListener("click", () => {
      if (confirm("确定重置整场对战？所有 CP/VP、耐伤、计谋状态将恢复初始。")) {
        match.resetMatch();
        renderUI();
      }
    });
  }

  // 5. View Switcher Tabs (Player / Opponent / Split)
  const viewTabs = document.querySelectorAll("[data-match-view]");
  const boardsContainer = document.getElementById("match-boards-container");

  function setMatchView(mode) {
    match.activeView = mode;
    match.save();
    viewTabs.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-match-view") === mode);
    });
    if (boardsContainer) {
      boardsContainer.className = mode === "split" ? "match-viewport-split" : "match-viewport-single";
    }
    renderBoards();
  }

  viewTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-match-view");
      if (mode) setMatchView(mode);
    });
  });

  // 6. Rendering Boards
  function renderBoards() {
    if (!boardsContainer) return;
    const mode = match.activeView;

    let html = "";
    const opts = { turningPoint: match.turningPoint };
    if (mode === "player") {
      html = TeamTrackerUI.renderTeamBoard(match.playerTeam, "player", opts);
    } else if (mode === "opponent") {
      html = TeamTrackerUI.renderTeamBoard(match.opponentTeam, "opponent", opts);
    } else {
      // Split view
      html = `
        <div class="split-column">${TeamTrackerUI.renderTeamBoard(match.playerTeam, "player", opts)}</div>
        <div class="split-column">${TeamTrackerUI.renderTeamBoard(match.opponentTeam, "opponent", opts)}</div>
      `;
    }
    boardsContainer.innerHTML = html;
  }

  function renderUI() {
    updateTpControls();
    renderBoards();
  }

  // Event Delegation for Boards
  if (boardsContainer) {
    TeamTrackerUI.bindBoardEvents(boardsContainer, match, () => {
      renderUI();
    });
  }

  // Initial render
  setMatchView(match.activeView || "split");
  renderUI();
});
