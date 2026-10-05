/**
 * MatchTracker: Orchestrates dual-team match gameplay tracking (Your Team vs Opponent Team).
 */
class MatchTracker extends (typeof BaseTracker !== "undefined" ? BaseTracker : require("./BaseTracker")) {
  constructor(options = {}) {
    super("match-tracker", "Match Tracker", "对战追踪器");
    this.storageKey = options.storageKey || "kt-match-tracker-state";
    this.turningPoint = 1;
    this.maxTurningPoints = 4;
    this.playerTeam = null;
    this.opponentTeam = null;
    this.history = [];
    this.activeView = options.activeView || "split"; // 'player' | 'opponent' | 'split'
  }

  setPlayerTeam(teamTracker) {
    this.playerTeam = teamTracker;
    this.emit("playerTeamChange", { team: teamTracker });
    this.save();
    return this.playerTeam;
  }

  setOpponentTeam(teamTracker) {
    this.opponentTeam = teamTracker;
    this.emit("opponentTeamChange", { team: teamTracker });
    this.save();
    return this.opponentTeam;
  }

  advanceTurningPoint() {
    if (this.turningPoint < this.maxTurningPoints) {
      this.turningPoint++;
      if (this.playerTeam) this.playerTeam.onNewTurningPoint(this.turningPoint);
      if (this.opponentTeam) this.opponentTeam.onNewTurningPoint(this.turningPoint);
      this.log(`转折点进入第 ${this.turningPoint} 轮 (TP ${this.turningPoint})`);
      this.emit("turningPointChange", { turningPoint: this.turningPoint });
      this.save();
    }
    return this.turningPoint;
  }

  log(entry) {
    const timestamp = new Date().toLocaleTimeString("zh-CN", { hour12: false });
    this.history.unshift({ timestamp, text: entry });
    if (this.history.length > 50) this.history.pop();
    this.emit("log", { entry, history: this.history });
  }

  resetMatch() {
    this.turningPoint = 1;
    this.history = [];
    if (this.playerTeam) this.playerTeam.resetTeam();
    if (this.opponentTeam) this.opponentTeam.resetTeam();
    this.log("对战已重置为初始状态 (TP 1, CP 3)");
    this.emit("reset", { match: this });
    this.save();
  }

  save() {
    if (typeof localStorage === "undefined") return;
    try {
      const data = {
        turningPoint: this.turningPoint,
        activeView: this.activeView,
        playerTeamSlug: this.playerTeam ? this.playerTeam.slug : null,
        playerTeamData: this.playerTeam ? this.playerTeam.toJSON() : null,
        opponentTeamSlug: this.opponentTeam ? this.opponentTeam.slug : null,
        opponentTeamData: this.opponentTeam ? this.opponentTeam.toJSON() : null,
        history: this.history
      };
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    } catch (err) {
      console.error("[MatchTracker] Failed to save state:", err);
    }
  }

  load(catalog = {}) {
    if (typeof localStorage === "undefined") return;
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data.turningPoint) this.turningPoint = data.turningPoint;
      if (data.activeView) this.activeView = data.activeView;
      if (data.history) this.history = data.history;

      const TTracker = typeof TeamTracker !== "undefined" ? TeamTracker : require("./TeamTracker");

      if (data.playerTeamSlug && catalog[data.playerTeamSlug]) {
        const pTeam = new TTracker(data.playerTeamSlug, catalog[data.playerTeamSlug].title_en, catalog[data.playerTeamSlug].title_cn, catalog[data.playerTeamSlug]);
        if (data.playerTeamData) pTeam.fromJSON(data.playerTeamData);
        this.playerTeam = pTeam;
      }

      if (data.opponentTeamSlug && catalog[data.opponentTeamSlug]) {
        const opTeam = new TTracker(data.opponentTeamSlug, catalog[data.opponentTeamSlug].title_en, catalog[data.opponentTeamSlug].title_cn, catalog[data.opponentTeamSlug]);
        if (data.opponentTeamData) opTeam.fromJSON(data.opponentTeamData);
        this.opponentTeam = opTeam;
      }

      this.emit("load", { match: this });
    } catch (err) {
      console.error("[MatchTracker] Failed to load state:", err);
    }
  }
}

if (typeof window !== "undefined") {
  window.MatchTracker = MatchTracker;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = MatchTracker;
}
