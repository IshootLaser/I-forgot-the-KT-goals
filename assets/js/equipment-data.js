/**
 * Kill Team 2024 Authoritative Equipment Database
 * Structured as: { 'en_equipment_name': { en, cn, type, description_cn, ... } }
 * Universal Equipment sourced from official Kill Team: Universal Equipment Key Downloads PDF.
 * Chinese terminology sourced from official Games Workshop translated rulebooks.
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.KILL_TEAM_EQUIPMENT = factory();
  }
})(typeof window !== 'undefined' ? window : this, function () {
  'use strict';

  const EQUIPMENT_DATABASE = {
    "ammo_cache": {
      "en": "Ammo Cache",
      "cn": "弹药储备",
      "type": "universal",
      "description_cn": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
    },
    "razor_wire": {
      "en": "Razor Wire",
      "cn": "铁丝网",
      "type": "universal",
      "description_cn": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
    },
    "comms_device": {
      "en": "Comms Device",
      "cn": "通讯装置",
      "type": "universal",
      "description_cn": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
    },
    "mines": {
      "en": "Mines",
      "cn": "地雷",
      "type": "universal",
      "description_cn": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
    },
    "light_barricades": {
      "en": "Light Barricades",
      "cn": "轻型掩体",
      "type": "universal",
      "description_cn": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
    },
    "heavy_barricade": {
      "en": "Heavy Barricade",
      "cn": "重型掩体",
      "type": "universal",
      "description_cn": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
    },
    "portable_barricade": {
      "en": "Portable Barricade",
      "cn": "可移动掩体",
      "type": "universal",
      "description_cn": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
    },
    "ladders": {
      "en": "Ladders",
      "cn": "梯子",
      "type": "universal",
      "description_cn": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
    },
    "explosive_grenades": {
      "en": "Explosive Grenades",
      "cn": "爆破手雷",
      "type": "universal",
      "description_cn": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
    },
    "utility_grenades": {
      "en": "Utility Grenades",
      "cn": "功能手雷",
      "type": "universal",
      "description_cn": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
    },
    "breaching_charge": {
      "en": "Breaching Charge",
      "cn": "破障炸药",
      "type": "universal",
      "description_cn": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
    },

    // Angels of Death Faction Equipment
    "purity_seal": {
      "en": "Purity Seal",
      "cn": "纯洁印章",
      "type": "faction",
      "faction": "angels-of-death",
      "description_cn": "每个转折点限一次，在一名己方死亡天使特工进行射击、近战或反击时，如果您掷出了两次失败，那么您可以将其中一次舍弃，并将另一次失败作为普通成功进行保留。"
    },
    "chapter_relic": {
      "en": "Chapter Relic",
      "cn": "战团圣物",
      "type": "faction",
      "faction": "angels-of-death",
      "description_cn": "在您使用“复仇之怒”交战计谋时，如果被指定的己方特工拥有交战命令，那么那次计谋消耗 0CP。"
    },
    "tilting_shield": {
      "en": "Tilting Shield",
      "cn": "偏移肩盾",
      "type": "faction",
      "faction": "angels-of-death",
      "description_cn": "每个转折点限一次，在一名己方死亡天使特工进行近战或反击时，您可以在对手掷攻击骰后、进行重掷前使用本规则。若使用，您的对手不能在那次流程中将任何结果低于6的攻击骰作为关键成功进行保留（例如“致命”、“撕裂”和“严重”武器规则）。"
    },
    "auspex": {
      "en": "Auspex",
      "cn": "占卜仪",
      "type": "faction",
      "faction": "angels-of-death",
      "description_cn": "每个转折点限一次，在一名己方死亡天使特工执行射击行动并选择有效目标时，您可以使用本规则。若使用，那么直到那次激活（或反应）结束前，位于那名己方特工8\"内的敌方特工不能被遮挡。"
    }
  };

  /**
   * Helper to get available equipment for a faction.
   * Returns all universal equipment + faction-specific equipment for the team.
   */
  function getEquipmentForFaction(factionSlug) {
    const list = [];
    for (const [id, eq] of Object.entries(EQUIPMENT_DATABASE)) {
      if (eq.type === 'universal' || eq.faction === factionSlug) {
        list.push({
          id,
          name: eq.cn,
          name_en: eq.en,
          type: eq.type,
          description: eq.description_cn
        });
      }
    }
    return list;
  }

  return {
    DATABASE: EQUIPMENT_DATABASE,
    getEquipmentForFaction
  };
});
