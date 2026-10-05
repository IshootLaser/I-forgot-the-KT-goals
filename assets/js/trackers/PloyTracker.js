/**
 * PloyTracker: Manages Strategy Ploys and Firefight Ploys linked with CP resource tracking.
 * For Firefight Ploys: Supports per-turn usage tracking across 4 Turning Points,
 * with customizable per-turn and per-game limits (defaults to 999 if no limit).
 */
class PloyTracker extends (typeof BaseTracker !== "undefined" ? BaseTracker : require("./BaseTracker")) {
  static TYPE = {
    STRATEGY: "STRATEGY",
    FIREFIGHT: "FIREFIGHT"
  };

  constructor(id, name, nameCn = "", options = {}) {
    super(id, name, nameCn);
    this.type = options.type || PloyTracker.TYPE.STRATEGY;
    this.cpCost = options.cpCost !== undefined ? options.cpCost : 1;
    this.description = options.description || "";
    this.descriptionCn = options.descriptionCn || "";
    this.isActive = Boolean(options.isActive);
    this.timesUsed = options.timesUsed || 0;
    this.subOptions = options.subOptions || [];
    this.selectedSubOption = options.selectedSubOption || (this.subOptions.length > 0 ? this.subOptions[0] : null);

    // Limits & Turning Point Usage Tracking (4 turns max)
    const lim = options.limits || {};
    this.limits = {
      perTurn: lim.perTurn !== undefined ? lim.perTurn : 999,
      perGame: lim.perGame !== undefined ? lim.perGame : 999
    };
    this.turnUses = Array.isArray(options.turnUses) && options.turnUses.length === 4
      ? [...options.turnUses]
      : [0, 0, 0, 0];
  }

  getTurnUses(tp) {
    const idx = Math.max(0, Math.min(3, (tp || 1) - 1));
    return this.turnUses[idx] || 0;
  }

  getTotalUses() {
    return this.turnUses.reduce((sum, n) => sum + n, 0);
  }

  canUseInTurn(tp) {
    const currentInTurn = this.getTurnUses(tp);
    const total = this.getTotalUses();
    return currentInTurn < this.limits.perTurn && total < this.limits.perGame;
  }

  useInTurn(tp) {
    const idx = Math.max(0, Math.min(3, (tp || 1) - 1));
    if (this.canUseInTurn(tp)) {
      this.turnUses[idx]++;
      this.timesUsed = this.getTotalUses();
      this.emit("use", { ploy: this, tp, turnUses: this.turnUses });
      return true;
    }
    return false;
  }

  regretInTurn(tp) {
    const idx = Math.max(0, Math.min(3, (tp || 1) - 1));
    if (this.turnUses[idx] > 0) {
      this.turnUses[idx]--;
      this.timesUsed = this.getTotalUses();
      this.emit("regret", { ploy: this, tp, turnUses: this.turnUses });
      return true;
    }
    return false;
  }

  activate() {
    this.isActive = true;
    this.timesUsed++;
    this.emit("activate", { ploy: this, cpCost: this.cpCost });
    return true;
  }

  deactivate() {
    this.isActive = false;
    this.emit("deactivate", { ploy: this });
    return true;
  }

  onNewTurningPoint() {
    if (this.type === PloyTracker.TYPE.STRATEGY && this.isActive) {
      this.isActive = false;
      this.emit("expire", { ploy: this });
    }
  }

  reset() {
    this.isActive = false;
    this.timesUsed = 0;
    this.turnUses = [0, 0, 0, 0];
    this.emit("reset", { ploy: this });
  }

  toJSON() {
    return {
      ...super.toJSON(),
      type: this.type,
      cpCost: this.cpCost,
      description: this.description,
      descriptionCn: this.descriptionCn,
      isActive: this.isActive,
      timesUsed: this.timesUsed,
      subOptions: this.subOptions,
      selectedSubOption: this.selectedSubOption,
      limits: this.limits,
      turnUses: this.turnUses
    };
  }

  fromJSON(data) {
    super.fromJSON(data);
    if (data.type) this.type = data.type;
    if (data.cpCost !== undefined) this.cpCost = data.cpCost;
    if (data.description) this.description = data.description;
    if (data.descriptionCn) this.descriptionCn = data.descriptionCn;
    if (data.isActive !== undefined) this.isActive = data.isActive;
    if (data.timesUsed !== undefined) this.timesUsed = data.timesUsed;
    if (data.subOptions) this.subOptions = data.subOptions;
    if (data.selectedSubOption) this.selectedSubOption = data.selectedSubOption;
    if (data.limits) {
      this.limits = {
        perTurn: data.limits.perTurn !== undefined ? data.limits.perTurn : 999,
        perGame: data.limits.perGame !== undefined ? data.limits.perGame : 999
      };
    }
    if (Array.isArray(data.turnUses) && data.turnUses.length === 4) {
      this.turnUses = [...data.turnUses];
    }
    return this;
  }
}

if (typeof window !== "undefined") {
  window.PloyTracker = PloyTracker;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = PloyTracker;
}
