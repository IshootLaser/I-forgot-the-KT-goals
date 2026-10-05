/**
 * OperativeTracker: Clean representation of an operative datacard.
 * Holds stats, weapon profiles, abilities, unique actions, keywords,
 * and character limited-use ability trackers (per-turn vs per-game).
 */
class OperativeTracker extends (typeof BaseTracker !== "undefined" ? BaseTracker : require("./BaseTracker")) {
  constructor(id, name, nameCn = "", options = {}) {
    super(id, name, nameCn);
    this.apl = options.apl || 2;
    this.move = options.move || "6\"";
    this.save = options.save || "4+";
    this.maxWounds = options.maxWounds || 8;
    this.currentWounds = options.currentWounds !== undefined ? options.currentWounds : this.maxWounds;
    this.weapons = options.weapons || [];
    this.abilities = options.abilities || [];
    this.uniqueActions = options.uniqueActions || [];
    this.keywords = options.keywords || [];

    // Character limited-use abilities: { [key]: { type: 'per_turn' | 'per_game', label: string, name: string, used: boolean } }
    this.limitedAbilities = {};
    if (options.limitedAbilities) {
      for (const [k, v] of Object.entries(options.limitedAbilities)) {
        this.limitedAbilities[k] = {
          type: v.type || "per_turn",
          label: v.label || "",
          name: v.name || "",
          used: Boolean(v.used)
        };
      }
    }
  }

  // Compatibility helpers
  get isInjured() {
    return false;
  }

  get isIncapped() {
    return false;
  }

  get isIncapacitated() {
    return false;
  }

  toggleLimitedAbility(key) {
    if (this.limitedAbilities[key]) {
      this.limitedAbilities[key].used = !this.limitedAbilities[key].used;
      this.emit("change", { op: this, key, state: this.limitedAbilities[key] });
      return this.limitedAbilities[key].used;
    }
    return false;
  }

  onNewTurningPoint(tp) {
    // Per-turn limited resources reactivate upon incrementing TP
    for (const key in this.limitedAbilities) {
      if (this.limitedAbilities[key].type === "per_turn") {
        this.limitedAbilities[key].used = false;
      }
      // Per-game limited resources stay spent!
    }
  }

  reset() {
    // Full reset clears all limited resources (both per-turn and per-game)
    for (const key in this.limitedAbilities) {
      this.limitedAbilities[key].used = false;
    }
  }

  ready() {}

  toJSON() {
    return {
      ...super.toJSON(),
      apl: this.apl,
      move: this.move,
      save: this.save,
      maxWounds: this.maxWounds,
      weapons: this.weapons,
      abilities: this.abilities,
      uniqueActions: this.uniqueActions,
      keywords: this.keywords,
      limitedAbilities: this.limitedAbilities
    };
  }

  fromJSON(data) {
    super.fromJSON(data);
    if (data.apl !== undefined) this.apl = data.apl;
    if (data.move) this.move = data.move;
    if (data.save) this.save = data.save;
    if (data.maxWounds !== undefined) this.maxWounds = data.maxWounds;
    if (data.weapons) this.weapons = data.weapons;
    if (data.abilities) this.abilities = data.abilities;
    if (data.uniqueActions) this.uniqueActions = data.uniqueActions;
    if (data.keywords) this.keywords = data.keywords;
    if (data.limitedAbilities) {
      this.limitedAbilities = {};
      for (const [k, v] of Object.entries(data.limitedAbilities)) {
        this.limitedAbilities[k] = {
          type: v.type || "per_turn",
          label: v.label || "",
          name: v.name || "",
          used: Boolean(v.used)
        };
      }
    }
    return this;
  }
}

if (typeof window !== "undefined") {
  window.OperativeTracker = OperativeTracker;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = OperativeTracker;
}
