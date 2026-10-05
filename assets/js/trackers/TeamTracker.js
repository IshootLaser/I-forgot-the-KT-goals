/**
 * TeamTracker: Container class representing an entire Kill Team in a match.
 * Tracks CP, specialized faction resources, ploys, options, equipment, and operatives.
 */
class TeamTracker extends (typeof BaseTracker !== "undefined" ? BaseTracker : require("./BaseTracker")) {
  constructor(teamSlug, teamName, teamNameCn = "", data = {}) {
    super(teamSlug, teamName, teamNameCn);
    this.slug = teamSlug;
    this.archetypes = data.archetypes || [];
    this.topics = data.topics || [];

    // Core Resources
    const ResTracker = typeof ResourceTracker !== "undefined" ? ResourceTracker : require("./ResourceTracker");
    const PlTracker = typeof PloyTracker !== "undefined" ? PloyTracker : require("./PloyTracker");
    const OpTracker = typeof OperativeTracker !== "undefined" ? OperativeTracker : require("./OperativeTracker");

    this.cp = new ResTracker(`${teamSlug}-cp`, "Command Points", "指挥点 (CP)", {
      min: 0,
      max: 10,
      defaultVal: 3,
      description: "Tactical resource used to activate Strategy Ploys and Firefight Ploys.",
      descriptionCn: "用于激活战略计谋与交战计谋的指挥资源。"
    });

    this.vp = new ResTracker(`${teamSlug}-vp`, "Victory Points", "胜利点 (VP)", {
      min: 0,
      max: 24,
      defaultVal: 0,
      description: "Match victory points scored through primary and secondary objectives.",
      descriptionCn: "通过完成主要任务与次要目标获得的比赛胜利点数。"
    });

    // Specialized Faction Resources (Numeric Pools)
    this.factionResources = new Map();
    if (data.faction_resources) {
      data.faction_resources.forEach((res) => {
        const resObj = new ResTracker(`${teamSlug}-${res.name.toLowerCase().replace(/\s+/g, "-")}`, res.name, res.name_cn, {
          min: res.min || 0,
          max: res.max || 10,
          defaultVal: res.start || 0,
          description: res.description || "",
          descriptionCn: res.description_cn || ""
        });
        this.factionResources.set(resObj.id, resObj);
      });
    }

    // Option Pickers (Type A: e.g. 2 Chapter Tactics for AoD, 1 Allegory for VDT)
    this.optionDefinitions = data.option_definitions || [];
    this.selectedOptions = {}; // e.g. { slot_0: 'dueller', slot_1: 'resolute' }

    // Equipment (Type E: up to 4 items)
    if (data.equipment_options && data.equipment_options.length > 0) {
      this.equipmentOptions = data.equipment_options;
    } else if (typeof window !== 'undefined' && window.KILL_TEAM_EQUIPMENT && typeof window.KILL_TEAM_EQUIPMENT.getEquipmentForFaction === 'function') {
      this.equipmentOptions = window.KILL_TEAM_EQUIPMENT.getEquipmentForFaction(this.slug);
    } else {
      this.equipmentOptions = [];
    }
    this.selectedEquipment = []; // array of up to 4 equipment IDs

    // Ploys
    this.strategyPloys = [];
    this.firefightPloys = [];
    if (data.ploys) {
      if (data.ploys.strategy) {
        this.strategyPloys = data.ploys.strategy.map((p) => new PlTracker(p.id, p.title, p.title_cn || p.title, {
          type: PlTracker.TYPE.STRATEGY,
          cpCost: p.cp_cost || 1,
          description: p.description || "",
          descriptionCn: p.description_cn || "",
          subOptions: p.sub_options || []
        }));
      }
      if (data.ploys.firefight) {
        this.firefightPloys = data.ploys.firefight.map((p) => new PlTracker(p.id, p.title, p.title_cn || p.title, {
          type: PlTracker.TYPE.FIREFIGHT,
          cpCost: p.cp_cost || 1,
          description: p.description || "",
          descriptionCn: p.description_cn || "",
          limits: p.limits || { perTurn: 999, perGame: 999 }
        }));
      }
    }

    // Operatives
    this.operatives = [];
    if (data.operatives) {
      this.operatives = data.operatives.map((op) => new OpTracker(op.id, op.name, op.name_cn || op.nameCn || op.name, {
        apl: op.apl,
        move: op.move,
        save: op.save,
        maxWounds: op.maxWounds || op.wounds || 8,
        currentWounds: op.currentWounds || op.maxWounds || op.wounds || 8,
        weapons: op.weapons || [],
        abilities: op.abilities || [],
        uniqueActions: op.unique_actions || op.uniqueActions || [],
        keywords: op.keywords || [],
        limitedAbilities: op.limited_abilities || op.limitedAbilities || {}
      }));
    }
  }

  onNewTurningPoint(tp) {
    // 1. Core Rule: Advancing TP does NOT auto-increment CP.
    // 2. Expire active Strategy ploys (without refund)
    this.strategyPloys.forEach((p) => {
      if (p.isActive) {
        p.deactivate();
      }
    });

    // 3. Reactivate all per-turn operative abilities
    this.operatives.forEach((op) => op.onNewTurningPoint(tp));

    this.emit("newTurningPoint", { turningPoint: tp });
  }

  resetTeam() {
    this.cp.reset();
    if (this.vp) this.vp.reset();
    this.factionResources.forEach((res) => res.reset());
    this.strategyPloys.forEach((p) => p.reset());
    this.firefightPloys.forEach((p) => p.reset());
    this.operatives.forEach((op) => op.reset());
    this.selectedOptions = {};
    this.selectedEquipment = [];
    this.emit("reset", { team: this });
  }

  toJSON() {
    return {
      ...super.toJSON(),
      slug: this.slug,
      cp: this.cp.toJSON(),
      vp: this.vp.toJSON(),
      factionResources: Array.from(this.factionResources.values()).map((r) => r.toJSON()),
      strategyPloys: this.strategyPloys.map((p) => p.toJSON()),
      firefightPloys: this.firefightPloys.map((p) => p.toJSON()),
      operatives: this.operatives.map((op) => op.toJSON()),
      selectedOptions: this.selectedOptions,
      selectedEquipment: this.selectedEquipment
    };
  }

  fromJSON(json) {
    super.fromJSON(json);
    if (json.cp) this.cp.fromJSON(json.cp);
    if (json.vp) this.vp.fromJSON(json.vp);
    if (json.factionResources) {
      json.factionResources.forEach((rData) => {
        const res = this.factionResources.get(rData.id);
        if (res) res.fromJSON(rData);
      });
    }
    if (json.strategyPloys) {
      json.strategyPloys.forEach((pData, idx) => {
        if (this.strategyPloys[idx]) this.strategyPloys[idx].fromJSON(pData);
      });
    }
    if (json.firefightPloys) {
      json.firefightPloys.forEach((pData, idx) => {
        if (this.firefightPloys[idx]) this.firefightPloys[idx].fromJSON(pData);
      });
    }
    if (json.operatives) {
      json.operatives.forEach((opData, idx) => {
        if (this.operatives[idx]) this.operatives[idx].fromJSON(opData);
      });
    }
    if (json.selectedOptions) this.selectedOptions = json.selectedOptions;
    if (json.selectedEquipment) this.selectedEquipment = json.selectedEquipment;
    return this;
  }
}

if (typeof window !== "undefined") {
  window.TeamTracker = TeamTracker;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = TeamTracker;
}
