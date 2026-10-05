/**
 * FrequencyTracker: Tracks usage limits scoped to GAME, TURNING_POINT, or ACTIVATION.
 */
class FrequencyTracker extends (typeof BaseTracker !== "undefined" ? BaseTracker : require("./BaseTracker")) {
  static SCOPE = {
    GAME: "GAME",
    TURNING_POINT: "TURNING_POINT",
    ACTIVATION: "ACTIVATION"
  };

  constructor(id, name, nameCn = "", options = {}) {
    super(id, name, nameCn);
    this.scope = options.scope || FrequencyTracker.SCOPE.TURNING_POINT;
    this.maxUses = options.maxUses !== undefined ? options.maxUses : 1;
    this.used = options.used !== undefined ? options.used : 0;
  }

  get remaining() {
    return Math.max(0, this.maxUses - this.used);
  }

  get canUse() {
    return this.remaining > 0;
  }

  use(count = 1) {
    if (!this.canUse) {
      return false;
    }
    const actual = Math.min(this.remaining, count);
    this.used += actual;
    this.emit("use", { used: this.used, remaining: this.remaining, scope: this.scope });
    return true;
  }

  refresh(scope) {
    if (!scope || this.scope === scope) {
      const prev = this.used;
      this.used = 0;
      if (prev > 0) {
        this.emit("refresh", { scope: this.scope, remaining: this.remaining });
      }
    }
  }

  reset() {
    this.used = 0;
    this.emit("reset", { remaining: this.remaining });
  }

  toJSON() {
    return {
      ...super.toJSON(),
      scope: this.scope,
      maxUses: this.maxUses,
      used: this.used
    };
  }

  fromJSON(data) {
    super.fromJSON(data);
    if (data.scope) this.scope = data.scope;
    if (data.maxUses !== undefined) this.maxUses = data.maxUses;
    if (data.used !== undefined) this.used = data.used;
    return this;
  }
}

if (typeof window !== "undefined") {
  window.FrequencyTracker = FrequencyTracker;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = FrequencyTracker;
}
