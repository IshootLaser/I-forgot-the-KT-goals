/**
 * Auto-generated Kill Team 2024 Factions Database
 * Source: data/transcriptions/*.md
 */

const KILL_TEAM_FACTIONS = {
  "angels-of-death": {
    "slug": "angels-of-death",
    "title_en": "Angels of Death",
    "title_cn": "死亡天使",
    "archetypes": [
      "SECURITY",
      "SEEK & DESTROY"
    ],
    "faction_rules": [],
    "faction_resources": [
      {
        "name": "Active Chapter Tactics",
        "name_cn": "生效战团战术数",
        "description": "Number of active Chapter Tactics currently active (Default 2: 1 Primary + 1 Secondary).",
        "description_cn": "杀戮小队当前生效的战团战术数量（默认2项：1主要战术 + 1次要战术）。",
        "min": 0,
        "max": 8,
        "start": 2
      }
    ],
    "option_definitions": [
      {
        "id": "aggressive",
        "name": "1. 猛攻 (Aggressive)",
        "description": "该特工的近战武器拥有“撕裂”武器规则。"
      },
      {
        "id": "dueller",
        "name": "2. 决斗家 (Dueller)",
        "description": "每当该特工进行近战或反击时，您的每一次普通成功可以格挡一次未结算的关键成功（除非敌方特工的武器拥有“残暴”武器规则）。"
      },
      {
        "id": "resolute",
        "name": "3. 坚决 (Resolute)",
        "description": "您可以忽略任意对该特工 APL 属性的修正，并且该特工不受敌方特工 “震荡” 武器规则的影响。"
      },
      {
        "id": "stealth",
        "name": "4. 隐匿 (Stealth)",
        "description": "每当一名特工对该特工进行射击时，如果您可以保留任何掩护豁免，那么您可以保留额外一次掩护豁免，或者将一次掩护豁免作为关键成功进行保留。本规则的效果不能与制高点地形提供的增益效果叠加。"
      },
      {
        "id": "mobile",
        "name": "5. 机动 (Mobile)",
        "description": "该特工在执行后撤行动时可以少消耗 1AP。该特工可以在敌方特工的控制范围内执行冲锋行动，并且可以在这么做时离开那名特工的控制范围。"
      },
      {
        "id": "robust",
        "name": "6. 强健 (Robust)",
        "description": "每当一名敌方特工对该特工进行射击时，结果为5+的防御骰为关键成功。"
      },
      {
        "id": "marksman",
        "name": "7. 神射手 (Marksman)",
        "description": "每当该特工在没有执行冲锋、后撤或转移行动的激活中进行射击时，其爆矢武器拥有“精准 1”和“严重”武器规则。"
      },
      {
        "id": "siege_specialist",
        "name": "8. 攻城战专家 (Siege Specialist)",
        "description": "该特工的远程武器拥有“集中”武器规则。每当该特工进行近战或反击时，敌方特工不能进行协助。"
      }
    ],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      },
      {
        "id": "purity_seal",
        "name": "纯洁印章",
        "name_en": "Purity Seal",
        "type": "faction",
        "description": "每个转折点限一次，在一名己方死亡天使特工进行射击、近战或反击时，如果您掷出了两次失败，那么您可以将其中一次舍弃，并将另一次失败作为普通成功进行保留。"
      },
      {
        "id": "chapter_relic",
        "name": "战团圣物",
        "name_en": "Chapter Relic",
        "type": "faction",
        "description": "在您使用“复仇之怒”交战计谋时，如果被指定的己方特工拥有交战命令，那么那次计谋消耗 0CP。"
      },
      {
        "id": "tilting_shield",
        "name": "偏移肩盾",
        "name_en": "Tilting Shield",
        "type": "faction",
        "description": "每个转折点限一次，在一名己方死亡天使特工进行近战或反击时，您可以在对手掷攻击骰后、进行重掷前使用本规则。若使用，您的对手不能在那次流程中将任何结果低于6的攻击骰作为关键成功进行保留（例如“致命”、“撕裂”和“严重”武器规则）。"
      },
      {
        "id": "auspex",
        "name": "占卜仪",
        "name_en": "Auspex",
        "type": "faction",
        "description": "每个转折点限一次，在一名己方死亡天使特工执行射击行动并选择有效目标时，您可以使用本规则。若使用，那么直到那次激活（或反应）结束前，位于那名己方特工8\"内的敌方特工不能被遮挡。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "aod_combat_doctrine",
          "title": "战斗条令",
          "title_cn": "战斗条令",
          "cp_cost": 1,
          "description": "从下方选择一个战斗条令。每当一名己方死亡天使特工执行选择条令描述的行动时，其武器拥有“平衡”武器规则：\n• 毁灭条令：对一名位于其 6\" 外的敌方特工进行射击。\n• 战术条令：对一名位于其 6\" 内的敌方特工进行射击。\n• 突击条令：近战或反击。",
          "description_cn": "从下方选择一个战斗条令。每当一名己方死亡天使特工执行选择条令描述的行动时，其武器拥有“平衡”武器规则：\n• 毁灭条令：对一名位于其 6\" 外的敌方特工进行射击。\n• 战术条令：对一名位于其 6\" 内的敌方特工进行射击。\n• 突击条令：近战或反击。",
          "sub_options": [
            "毁灭条令 (>6\")",
            "战术条令 (<=6\")",
            "突击条令 (近战)"
          ]
        },
        {
          "id": "aod_and_they_shall_know_no_fear",
          "title": "他们无所畏惧",
          "title_cn": "他们无所畏惧",
          "cp_cost": 1,
          "description": "您可以忽略任何己方死亡天使特工因受创而导致的属性变化（包括武器数据）。",
          "description_cn": "您可以忽略任何己方死亡天使特工因受创而导致的属性变化（包括武器数据）。"
        },
        {
          "id": "aod_adaptive_tactics",
          "title": "灵活战术",
          "title_cn": "灵活战术",
          "cp_cost": 1,
          "description": "更改您的次要战团战术。请注意，这个计谋的效果将持续至转折点结束，因此在转折点结束时会重新使用原本的次要战团战术。",
          "description_cn": "更改您的次要战团战术。请注意，这个计谋的效果将持续至转折点结束，因此在转折点结束时会重新使用原本的次要战团战术。"
        },
        {
          "id": "aod_indomitus",
          "title": "不屈不挠",
          "title_cn": "不屈不挠",
          "cp_cost": 1,
          "description": "每当一名特工对一名己方死亡天使特工进行射击时，如果您掷出了两次或更多失败，那么您可以将其中一次舍弃，并将另一次失败作为一次普通成功进行保留。",
          "description_cn": "每当一名特工对一名己方死亡天使特工进行射击时，如果您掷出了两次或更多失败，那么您可以将其中一次舍弃，并将另一次失败作为一次普通成功进行保留。"
        }
      ],
      "firefight": [
        {
          "id": "aod_adjust_doctrine",
          "title": "调整条令",
          "title_cn": "调整条令",
          "cp_cost": 1,
          "description": "当一名己方死亡天使特工在激活期间执行一次行动之前或之后使用本交战计谋。如果您在当前转折点期间使用了“战斗条令”战略计谋，那么您可以更改之前选择的战斗条令。",
          "description_cn": "当一名己方死亡天使特工在激活期间执行一次行动之前或之后使用本交战计谋。如果您在当前转折点期间使用了“战斗条令”战略计谋，那么您可以更改之前选择的战斗条令。",
          "limits": {
            "perTurn": 999,
            "perGame": 999
          }
        },
        {
          "id": "aod_transhuman_physiology",
          "title": "超人体格",
          "title_cn": "超人体格",
          "cp_cost": 1,
          "description": "在一名特工对一名己方死亡天使特工进行射击时，您可以在掷防御骰步骤中使用本交战计谋。您可以将一次普通成功作为关键成功进行保留。",
          "description_cn": "在一名特工对一名己方死亡天使特工进行射击时，您可以在掷防御骰步骤中使用本交战计谋。您可以将一次普通成功作为关键成功进行保留。",
          "limits": {
            "perTurn": 999,
            "perGame": 999
          }
        },
        {
          "id": "aod_shock_assault",
          "title": "震慑突袭",
          "title_cn": "震慑突袭",
          "cp_cost": 1,
          "description": "当一名死亡天使特工在执行了冲锋行动的转折点中执行近战行动时，在结算攻击骰步骤开始时使用本交战计谋。直到那次行动结束前：\n• 其近战武器拥有“震荡”武器规则。\n• 您在那次流程中首次进行出击时，造成额外 1 点伤害（最多 7 点）。",
          "description_cn": "当一名死亡天使特工在执行了冲锋行动的转折点中执行近战行动时，在结算攻击骰步骤开始时使用本交战计谋。直到那次行动结束前：\n• 其近战武器拥有“震荡”武器规则。\n• 您在那次流程中首次进行出击时，造成额外 1 点伤害（最多 7 点）。",
          "limits": {
            "perTurn": 999,
            "perGame": 999
          }
        },
        {
          "id": "aod_righteous_vengeance",
          "title": "复仇之怒",
          "title_cn": "复仇之怒",
          "cp_cost": 1,
          "description": "在一名己方死亡天使特工进行反应时使用本交战计谋。那名特工可以在那次反应期间无消耗额外执行一次 1 AP 的行动，但是这两次行动必须不同。",
          "description_cn": "在一名己方死亡天使特工进行反应时使用本交战计谋。那名特工可以在那次反应期间无消耗额外执行一次 1 AP 的行动，但是这两次行动必须不同。",
          "limits": {
            "perTurn": 999,
            "perGame": 999
          }
        }
      ]
    },
    "operatives": [
      {
        "id": "angels-of-death-星际战士连长",
        "name": "星际战士连长",
        "nameCn": "星际战士连长",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 15,
        "weapons": [
          {
            "name": "等离子手枪（标准）",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "范围 8\"、穿刺 1"
          },
          {
            "name": "等离子手枪（过载）",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "范围 8\"、过热、致命 5+、穿刺 1"
          },
          {
            "name": "动力拳套",
            "atk": 5,
            "hit": "3+",
            "dmg": "5/7",
            "rules": "残暴"
          }
        ],
        "abilities": [
          {
            "name": "英勇领袖",
            "description": "每个转折点限一次，您可以使用以下一个效果：\n- 在使用一个交战计谋时（指挥重掷除外），如果该特工是计谋指定的死亡天使特工，那么那次计谋消耗 0CP。\n- 如果该特工位于杀戮区并且不位于敌方特工的控制范围内，那么在您激活一个死亡天使特工时，您可以使用“战斗条令”战略计谋（照常花费 CP）。请注意，如果您已经在转折点中使用了这个计谋，那么您不能选择本选项。\n- 如果该特工位于杀戮区并且不位于敌方特工的控制范围内，那么您可以消耗 0CP 使用“调整条令”交战计谋。"
          },
          {
            "name": "钢铁光环",
            "description": "每场战斗限一次，在一枚攻击骰对该特工造成普通伤害时，您可以忽略那次造成的伤害。"
          }
        ],
        "limited_abilities": {
          "ability_0": {
            "type": "per_turn",
            "name": "英勇领袖",
            "label": "英勇领袖",
            "used": false
          },
          "ability_1": {
            "type": "per_game",
            "name": "钢铁光环",
            "label": "钢铁光环",
            "used": false
          }
        },
        "keywords": []
      },
      {
        "id": "angels-of-death-突击仲裁者军士",
        "name": "突击仲裁者军士",
        "nameCn": "突击仲裁者军士",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 15,
        "weapons": [
          {
            "name": "喷火手枪",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "范围 6\"、集中、洪流 1\""
          },
          {
            "name": "重型爆矢手枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "范围 8\"、关键穿刺 1"
          },
          {
            "name": "等离子手枪（标准）",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "范围 8\"、穿刺 1"
          },
          {
            "name": "等离子手枪（过载）",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "范围 8\"、过热、致命 5+、穿刺 1"
          },
          {
            "name": "链锯剑",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "动力拳套",
            "atk": 5,
            "hit": "4+",
            "dmg": "5/7",
            "rules": "残暴"
          },
          {
            "name": "动力武器",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "致命 5+"
          },
          {
            "name": "雷霆锤",
            "atk": 5,
            "hit": "4+",
            "dmg": "5/6",
            "rules": "震荡、眩晕"
          }
        ],
        "abilities": [
          {
            "name": "条令战争",
            "description": "您在每场战斗中可以使用以下效果各一次：\n- 每当您使用战斗条令战略计谋并选择毁灭条令时，如果该特工位于杀戮区内，那么这次计谋的消耗为 0CP。\n- 每当您使用战斗条令战略计谋并选择战术条令时，如果该特工位于杀戮区内，那么这次计谋的消耗为 0CP。"
          },
          {
            "name": "战团老兵",
            "description": "在选择特工步骤结束时，如果该特工被选择部署，那么为其选择额外一个在战斗中生效的战团战术。与主要和次要战团战术不同的是，您不需要在战役或比赛的每一场战斗中选择相同的规则。\n\n---"
          }
        ],
        "limited_abilities": {
          "ability_0": {
            "type": "per_game",
            "name": "条令战争",
            "label": "条令战争",
            "used": false
          }
        },
        "keywords": []
      },
      {
        "id": "angels-of-death-仲裁者军士",
        "name": "仲裁者军士",
        "nameCn": "仲裁者军士",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 15,
        "weapons": [
          {
            "name": "自动爆矢步枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "洪流 1\""
          },
          {
            "name": "爆矢步枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "关键穿刺 1"
          },
          {
            "name": "追猎者爆矢步枪（重型）",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "重型（仅限冲刺）、致命 5+、关键穿刺 1"
          },
          {
            "name": "追猎者爆矢步枪（机动）",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "链锯剑",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "双拳",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "动力拳套",
            "atk": 4,
            "hit": "4+",
            "dmg": "5/7",
            "rules": "残暴"
          },
          {
            "name": "动力武器",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "致命 5+"
          },
          {
            "name": "雷霆锤",
            "atk": 4,
            "hit": "4+",
            "dmg": "5/6",
            "rules": "震荡、眩晕"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "angels-of-death-突击仲裁者掷弹兵",
        "name": "突击仲裁者掷弹兵",
        "nameCn": "突击仲裁者掷弹兵",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "重型爆矢手枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "范围 8\"、关键穿刺 1"
          },
          {
            "name": "链锯剑",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "angels-of-death-突击仲裁者战士",
        "name": "突击仲裁者战士",
        "nameCn": "突击仲裁者战士",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "重型爆矢手枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "范围 8\"、关键穿刺 1"
          },
          {
            "name": "链锯剑",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "angels-of-death-重装仲裁者炮手",
        "name": "重装仲裁者炮手",
        "nameCn": "重装仲裁者炮手",
        "apl": 3,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 18,
        "weapons": [
          {
            "name": "爆矢手枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "范围 8\""
          },
          {
            "name": "重型爆矢枪（集中）",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "关键穿刺 1"
          },
          {
            "name": "重型爆矢枪（扫射）",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "关键穿刺 1、洪流 1\""
          },
          {
            "name": "双拳",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "angels-of-death-仲裁者炮手",
        "name": "仲裁者炮手",
        "nameCn": "仲裁者炮手",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "自动爆矢步枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "洪流 1\""
          },
          {
            "name": "附加榴弹发射器（破片）",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/4",
            "rules": "爆炸 2\""
          },
          {
            "name": "附加榴弹发射器（穿甲）",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "穿刺 1"
          },
          {
            "name": "爆矢步枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "关键穿刺 1"
          },
          {
            "name": "追猎者爆矢步枪（重型）",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "重型 (仅限冲刺)、致命 5+、关键穿刺 1"
          },
          {
            "name": "追猎者爆矢步枪（机动）",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "双拳",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "angels-of-death-仲裁者战士",
        "name": "仲裁者战士",
        "nameCn": "仲裁者战士",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "自动爆矢步枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "洪流 1\""
          },
          {
            "name": "爆矢步枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "关键穿刺 1"
          },
          {
            "name": "追猎者爆矢步枪（重型）",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "重型 (仅限冲刺)、致命 5+、关键穿刺 1"
          },
          {
            "name": "追猎者爆矢步枪（机动）",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "双拳",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "angels-of-death-歼灭者狙击手（正面）",
        "name": "歼灭者狙击手（正面）",
        "nameCn": "歼灭者狙击手（正面）",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 12,
        "weapons": [
          {
            "name": "爆矢手枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "范围 8\""
          },
          {
            "name": "爆矢狙击步枪 (处刑者)",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/4",
            "rules": "重型 (仅限冲刺)、集中、追踪轻型、安静"
          },
          {
            "name": "爆矢狙击步枪 (超级破片)",
            "atk": 4,
            "hit": "2+",
            "dmg": "2/4",
            "rules": "爆炸 1\"、重型 (仅限冲刺)、安静"
          },
          {
            "name": "爆矢狙击步枪 (致死)",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "毁灭 3、重型 (仅限冲刺)、穿刺 1、安静"
          },
          {
            "name": "双拳",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "angels-of-death-歼灭者狙击手（背面）",
        "name": "歼灭者狙击手（背面）",
        "nameCn": "歼灭者狙击手（背面）",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 12,
        "weapons": [],
        "abilities": [
          {
            "name": "迷彩斗篷",
            "description": "每当一名特工对该特工进行射击时，忽略“集中”武器规则。该特工拥有隐匿战团战术。如果您选择了这个战团战术，那么您可以一同使用规则的两个选项（也就是说，保留两个掩护豁免，一次为普通成功，另一次为关键成功）。"
          }
        ],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "battleclade": {
    "slug": "battleclade",
    "title_en": "Battleclade",
    "title_cn": "战斗支队",
    "archetypes": [
      "INFILTRATION",
      "RECON"
    ],
    "faction_rules": [
      {
        "title": "Noospheric Network",
        "title_cn": "Noospheric Network",
        "description": "Once during each Servitor's activation, spend 1 AP to Transfer Power; then perform a free Network Counteract with another friendly Servitor before opponent activates.",
        "description_cn": "Once during each Servitor's activation, spend 1 AP to Transfer Power; then perform a free Network Counteract with another friendly Servitor before opponent activates."
      }
    ],
    "faction_resources": [
      {
        "name": "Transfer Power / Network Counteract",
        "name_cn": "传输能源 / 网络反击",
        "description": "Spend 1 AP during a friendly servitor activation to Transfer Power and grant Network Counteract.",
        "description_cn": "在友方机奴特工激活期间消耗1AP执行传输能源，令另一名机奴获得网络反击机会。",
        "min": 0,
        "max": 4,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "battleclade-noospheric-possession",
          "title": "Noospheric Possession",
          "title_cn": "Noospheric Possession",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Noospheric Possession during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Noospheric Possession】战术增益。"
        },
        {
          "id": "battleclade-duty-of-reclamation",
          "title": "Duty of Reclamation",
          "title_cn": "Duty of Reclamation",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Duty of Reclamation during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Duty of Reclamation】战术增益。"
        },
        {
          "id": "battleclade-incantation-of-the-iron-soul",
          "title": "Incantation of the Iron Soul",
          "title_cn": "Incantation of the Iron Soul",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Incantation of the Iron Soul during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Incantation of the Iron Soul】战术增益。"
        },
        {
          "id": "battleclade-prioritised-acquisition",
          "title": "Prioritised Acquisition",
          "title_cn": "Prioritised Acquisition",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Prioritised Acquisition during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Prioritised Acquisition】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "battleclade-system-exorcism",
          "title": "System Exorcism",
          "title_cn": "System Exorcism",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for System Exorcism.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【System Exorcism】。"
        },
        {
          "id": "battleclade-remote-access",
          "title": "Remote Access",
          "title_cn": "Remote Access",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Remote Access.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Remote Access】。"
        },
        {
          "id": "battleclade-auto-ferric-supplication",
          "title": "Auto-Ferric Supplication",
          "title_cn": "Auto-Ferric Supplication",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Auto-Ferric Supplication.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Auto-Ferric Supplication】。"
        },
        {
          "id": "battleclade-servile-surrogacy",
          "title": "Servile Surrogacy",
          "title_cn": "Servile Surrogacy",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Servile Surrogacy.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Servile Surrogacy】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "battleclade-battleclade-technoarcheologist",
        "name": "BATTLECLADE TECHNOARCHEOLOGIST",
        "nameCn": "BATTLECLADE TECHNOARCHEOLOGIST",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "Eradication pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/2",
            "rules": "Range 8\", 1\" Devastating 3, Lethal 5+"
          },
          {
            "name": "Servo-arc claw",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Severe, Shock"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "battleclade-battleclade-auto-proxy-servito",
        "name": "BATTLECLADE AUTO-PROXY SERVITOR",
        "nameCn": "BATTLECLADE AUTO-PROXY SERVITOR",
        "apl": 2,
        "move": "5\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Taser goad",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "Lethal 5+, Shock"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "battleclade-battleclade-breacher-servitor",
        "name": "BATTLECLADE BREACHER SERVITOR",
        "nameCn": "BATTLECLADE BREACHER SERVITOR",
        "apl": 2,
        "move": "5\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Lascutter (close range)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Range 2\", Lethal 5+, Piercing 2"
          },
          {
            "name": "Lascutter (short range)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Range 6\", Lethal 5+"
          },
          {
            "name": "Hydraulic pincer & lascutter",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/6",
            "rules": "Lethal 5+"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "battleclade-battleclade-combat-servitor",
        "name": "BATTLECLADE COMBAT SERVITOR",
        "nameCn": "BATTLECLADE COMBAT SERVITOR",
        "apl": 2,
        "move": "5\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Incendine igniter",
            "atk": 4,
            "hit": "2+",
            "dmg": "4/4",
            "rules": "Range 6\", Saturate, Torrent 1\""
          },
          {
            "name": "Meltagun",
            "atk": 4,
            "hit": "4+",
            "dmg": "6/3",
            "rules": "Range 6\", Devastating 4, Piercing 2"
          },
          {
            "name": "Phosphor blaster",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "Blast 1\", Severe"
          },
          {
            "name": "Servo-claw",
            "atk": 3,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "battleclade-battleclade-gun-servitor",
        "name": "BATTLECLADE GUN SERVITOR",
        "nameCn": "BATTLECLADE GUN SERVITOR",
        "apl": 2,
        "move": "5\"",
        "save": "4+",
        "maxWounds": 11,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "battleclade-battleclade-servitor-underseer",
        "name": "BATTLECLADE SERVITOR UNDERSEER",
        "nameCn": "BATTLECLADE SERVITOR UNDERSEER",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 9,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "battleclade-battleclade-technomedic-servit",
        "name": "BATTLECLADE TECHNOMEDIC SERVITOR",
        "nameCn": "BATTLECLADE TECHNOMEDIC SERVITOR",
        "apl": 2,
        "move": "5\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "blades-of-khaine": {
    "slug": "blades-of-khaine",
    "title_en": "Blades of Khaine",
    "title_cn": "凯恩之刃",
    "archetypes": [
      "INFILTRATION",
      "RECON",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Blades Of Khaine Special Rules",
        "title_cn": "凯恩之刃 专属规则",
        "description": "Standard Kill Team 2024 faction rules for 凯恩之刃.",
        "description_cn": "凯恩之刃 官方核心阵营机制规则。"
      }
    ],
    "faction_resources": [
      {
        "name": "Aspect Techniques Readiness",
        "name_cn": "面相战法就绪数",
        "description": "Readiness of Dire Avenger, Howling Banshee, and Striking Scorpion aspect techniques.",
        "description_cn": "复仇之灵、狂啸女妖与突袭蝎三种面相战法的施展就绪状态。",
        "min": 0,
        "max": 3,
        "start": 3
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "blades-of-khaine-forewarned",
          "title": "Forewarned",
          "title_cn": "Forewarned",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Forewarned during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Forewarned】战术增益。"
        },
        {
          "id": "blades-of-khaine-ruthless-poise",
          "title": "Ruthless Poise",
          "title_cn": "Ruthless Poise",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Ruthless Poise during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Ruthless Poise】战术增益。"
        },
        {
          "id": "blades-of-khaine-khaine-s-vengeance",
          "title": "Khaine's Vengeance",
          "title_cn": "Khaine's Vengeance",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Khaine's Vengeance during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Khaine's Vengeance】战术增益。"
        },
        {
          "id": "blades-of-khaine-dance-of-death",
          "title": "Dance of Death",
          "title_cn": "Dance of Death",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Dance of Death during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Dance of Death】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "blades-of-khaine-bladewind",
          "title": "Bladewind",
          "title_cn": "Bladewind",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Bladewind.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Bladewind】。"
        },
        {
          "id": "blades-of-khaine-starfall",
          "title": "Starfall",
          "title_cn": "Starfall",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Starfall.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Starfall】。"
        },
        {
          "id": "blades-of-khaine-fading-light",
          "title": "Fading Light",
          "title_cn": "Fading Light",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Fading Light.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Fading Light】。"
        },
        {
          "id": "blades-of-khaine-contempt",
          "title": "Contempt",
          "title_cn": "Contempt",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Contempt.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Contempt】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "blades-of-khaine-复仇之灵主教",
        "name": "复仇之灵主教",
        "nameCn": "复仇之灵主教 (Dire Avenger Exarch)",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 9,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "blades-of-khaine-狂啸女妖主教",
        "name": "狂啸女妖主教",
        "nameCn": "狂啸女妖主教 (Howling Banshee Exarch)",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 9,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "blades-of-khaine-突袭蝎主教",
        "name": "突袭蝎主教",
        "nameCn": "突袭蝎主教 (Striking Scorpion Exarch)",
        "apl": 2,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 9,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "blades-of-khaine-复仇之灵战士",
        "name": "复仇之灵战士",
        "nameCn": "复仇之灵战士 (Dire Avenger Warrior)",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "blades-of-khaine-狂啸女妖战士",
        "name": "狂啸女妖战士",
        "nameCn": "狂啸女妖战士 (Howling Banshee Warrior)",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "blades-of-khaine-突袭蝎战士",
        "name": "突袭蝎战士",
        "nameCn": "突袭蝎战士 (Striking Scorpion Warrior)",
        "apl": 2,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "blooded": {
    "slug": "blooded",
    "title_en": "Blooded",
    "title_cn": "血契叛军",
    "archetypes": [
      "SEEK & DESTROY",
      "INFILTRATION"
    ],
    "faction_rules": [
      {
        "title": "Blooded Tokens",
        "title_cn": "Blooded Tokens",
        "description": "Earned in Ready step, first enemy kill per TP, first friendly operative kill within 6\" of enemy per TP.",
        "description_cn": "Earned in Ready step, first enemy kill per TP, first friendly operative kill within 6\" of enemy per TP."
      },
      {
        "title": "Strategic Gambit",
        "title_cn": "Strategic Gambit",
        "description": "Assign unassigned Blooded tokens to friendly operatives (max 1/op). Gives `Accurate 1`.",
        "description_cn": "Assign unassigned Blooded tokens to friendly operatives (max 1/op). Gives `Accurate 1`."
      },
      {
        "title": "Gaze of the Gods",
        "title_cn": "Gaze of the Gods",
        "description": "If 4+ operatives have Blooded tokens, designate 1 operative: converts normal Accurate success into critical success!",
        "description_cn": "If 4+ operatives have Blooded tokens, designate 1 operative: converts normal Accurate success into critical success!"
      }
    ],
    "faction_resources": [
      {
        "name": "Blooded Token Pool",
        "name_cn": "血契标记池",
        "description": "Tokens generated when incapacitated or inflicting damage to gain rerolls and critical strikes.",
        "description_cn": "特工阵亡或造成伤害时积累的血契标记，用于赋予重掷与致命攻击。",
        "min": 0,
        "max": 10,
        "start": 0
      },
      {
        "name": "Gaze of the Gods",
        "name_cn": "神明凝视阶数",
        "description": "Track the favour of the Dark Gods as Blooded tokens are spent (Tier 0 to 4).",
        "description_cn": "消耗血契标记时获得黑暗神明的凝视眷顾（0至4阶）。",
        "min": 0,
        "max": 4,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "blooded-glory-kill",
          "title": "Glory Kill",
          "title_cn": "Glory Kill",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Glory Kill during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Glory Kill】战术增益。"
        },
        {
          "id": "blooded-reckless-aspirant",
          "title": "Reckless Aspirant",
          "title_cn": "Reckless Aspirant",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Reckless Aspirant during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Reckless Aspirant】战术增益。"
        },
        {
          "id": "blooded-malevolent-grit",
          "title": "Malevolent Grit",
          "title_cn": "Malevolent Grit",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Malevolent Grit during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Malevolent Grit】战术增益。"
        },
        {
          "id": "blooded-bitter-demise",
          "title": "Bitter Demise",
          "title_cn": "Bitter Demise",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Bitter Demise during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Bitter Demise】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "blooded-callous-disregard",
          "title": "Callous Disregard",
          "title_cn": "Callous Disregard",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Callous Disregard.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Callous Disregard】。"
        },
        {
          "id": "blooded-moment-of-repute",
          "title": "Moment of Repute",
          "title_cn": "Moment of Repute",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Moment of Repute.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Moment of Repute】。"
        },
        {
          "id": "blooded-reward-earned",
          "title": "Reward Earned",
          "title_cn": "Reward Earned",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Reward Earned.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Reward Earned】。"
        },
        {
          "id": "blooded-dark-favour",
          "title": "Dark Favour",
          "title_cn": "Dark Favour",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Dark Favour.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Dark Favour】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "blooded-traitor-brimstone-grenadier",
        "name": "TRAITOR BRIMSTONE GRENADIER",
        "nameCn": "TRAITOR BRIMSTONE GRENADIER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Diabolyk bomb",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/3",
            "rules": "-"
          },
          {
            "name": "Lasgun",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Bayonet",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "blooded-traitor-butcher",
        "name": "TRAITOR BUTCHER",
        "nameCn": "TRAITOR BUTCHER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "blooded-traitor-corpseman",
        "name": "TRAITOR CORPSEMAN",
        "nameCn": "TRAITOR CORPSEMAN",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Lasgun",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Bayonet",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Stimm needle",
            "atk": 3,
            "hit": "5+",
            "dmg": "1/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "blooded-traitor-commsman",
        "name": "TRAITOR COMMSMAN",
        "nameCn": "TRAITOR COMMSMAN",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Lasgun",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Bayonet",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "blooded-traitor-enforcer",
        "name": "TRAITOR ENFORCER",
        "nameCn": "TRAITOR ENFORCER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Power fist",
            "atk": 4,
            "hit": "4+",
            "dmg": "5/7",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "blooded-traitor-flenser",
        "name": "TRAITOR FLENSER",
        "nameCn": "TRAITOR FLENSER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Skinning blades",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "blooded-traitor-gunner",
        "name": "TRAITOR GUNNER",
        "nameCn": "TRAITOR GUNNER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Flamer",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "-"
          },
          {
            "name": "Grenade launcher (frag)",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/4",
            "rules": "-"
          },
          {
            "name": "Grenade launcher (krak)",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Meltagun",
            "atk": 4,
            "hit": "4+",
            "dmg": "6/3",
            "rules": "-"
          },
          {
            "name": "Plasma gun (standard)",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/6",
            "rules": "-"
          },
          {
            "name": "Plasma gun (supercharge)",
            "atk": 4,
            "hit": "4+",
            "dmg": "5/6",
            "rules": "-"
          },
          {
            "name": "Bayonet",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "blooded-traitor-ogryn",
        "name": "TRAITOR OGRYN",
        "nameCn": "TRAITOR OGRYN",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 6,
        "weapons": [
          {
            "name": "Power maul & mutant claw",
            "atk": 4,
            "hit": "3+",
            "dmg": "5/6",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "blooded-traitor-sharpshooter",
        "name": "TRAITOR SHARPSHOOTER",
        "nameCn": "TRAITOR SHARPSHOOTER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Long-las (mobile)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Long-las (stationary)",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "-"
          },
          {
            "name": "Bayonet",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "blooded-traitor-thug",
        "name": "TRAITOR THUG",
        "nameCn": "TRAITOR THUG",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Heavy club",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "blooded-traitor-trench-sweeper",
        "name": "TRAITOR TRENCH SWEEPER",
        "nameCn": "TRAITOR TRENCH SWEEPER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "Shotgun",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/3",
            "rules": "-"
          },
          {
            "name": "Bayonet & shield",
            "atk": 3,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "blooded-traitor-trooper",
        "name": "TRAITOR TROOPER",
        "nameCn": "TRAITOR TROOPER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Lasgun",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Bayonet",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "brood-brothers": {
    "slug": "brood-brothers",
    "title_en": "Brood Brothers",
    "title_cn": "异形血亲",
    "archetypes": [
      "SECURITY",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Crossfire",
        "title_cn": "Crossfire",
        "description": "Resolving attack against an enemy without incapacitating it places a Crossfire token on that enemy. Friendly operatives can consume Crossfire tokens to re-roll attack dice.",
        "description_cn": "Resolving attack against an enemy without incapacitating it places a Crossfire token on that enemy. Friendly operatives can consume Crossfire tokens to re-roll attack dice."
      }
    ],
    "faction_resources": [
      {
        "name": "Crossfire Tokens",
        "name_cn": "交叉火力指示物",
        "description": "Tokens placed on enemy operatives (Value 1 or 2) to grant Ceaseless and Piercing to allies.",
        "description_cn": "放置在敌方特工身上的交叉火力指示物（值1或2），赋予友军无休与穿刺效果。",
        "min": 0,
        "max": 10,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "brood-brothers-pervasive",
          "title": "Pervasive",
          "title_cn": "Pervasive",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Pervasive during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Pervasive】战术增益。"
        },
        {
          "id": "brood-brothers-uprising",
          "title": "Uprising",
          "title_cn": "Uprising",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Uprising during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Uprising】战术增益。"
        },
        {
          "id": "brood-brothers-embedded",
          "title": "Embedded",
          "title_cn": "Embedded",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Embedded during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Embedded】战术增益。"
        },
        {
          "id": "brood-brothers-cult-devotion",
          "title": "Cult Devotion",
          "title_cn": "Cult Devotion",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Cult Devotion during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Cult Devotion】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "brood-brothers-ruthless-coordination",
          "title": "Ruthless Coordination",
          "title_cn": "Ruthless Coordination",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Ruthless Coordination.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Ruthless Coordination】。"
        },
        {
          "id": "brood-brothers-unquestioning-loyalty",
          "title": "Unquestioning Loyalty",
          "title_cn": "Unquestioning Loyalty",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Unquestioning Loyalty.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Unquestioning Loyalty】。"
        },
        {
          "id": "brood-brothers-idolisation",
          "title": "Idolisation",
          "title_cn": "Idolisation",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Idolisation.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Idolisation】。"
        },
        {
          "id": "brood-brothers-insidious",
          "title": "Insidious",
          "title_cn": "Insidious",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Insidious.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Insidious】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "brood-brothers-brood-brother-commander",
        "name": "Brood Brother Commander",
        "nameCn": "Brood Brother Commander",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Drum-fed autogun",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "Ceaseless"
          },
          {
            "name": "Laspistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "Range 8\""
          },
          {
            "name": "Bayonet",
            "atk": 3,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Chainsword and claw",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Balanced, Rending"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "brood-brothers-brood-brother-agitator",
        "name": "Brood Brother Agitator",
        "nameCn": "Brood Brother Agitator",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Shock maul",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/4",
            "rules": "Shock"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "brood-brothers-brood-brother-gunner",
        "name": "Brood Brother Gunner",
        "nameCn": "Brood Brother Gunner",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Flamer",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Range 8\", Saturate, Torrent 2\""
          },
          {
            "name": "Grenade launcher (frag)",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/4",
            "rules": "Blast 2\""
          },
          {
            "name": "Grenade launcher (krak)",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "Piercing 1"
          },
          {
            "name": "Meltagun",
            "atk": 4,
            "hit": "4+",
            "dmg": "6/3",
            "rules": "Range 6\", Devastating 4, Piercing 2"
          },
          {
            "name": "Plasma gun (standard)",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/6",
            "rules": "Piercing 1"
          },
          {
            "name": "Plasma gun (supercharge)",
            "atk": 4,
            "hit": "4+",
            "dmg": "5/6",
            "rules": "Hot, Lethal 5+, Piercing 1"
          },
          {
            "name": "Bayonet",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "brood-brothers-brood-brother-iconward",
        "name": "Brood Brother Iconward",
        "nameCn": "Brood Brother Iconward",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Large knife",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/5",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "brood-brothers-brood-brother-knife-fighter",
        "name": "Brood Brother Knife Fighter",
        "nameCn": "Brood Brother Knife Fighter",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Poisoned fighting knives",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "brood-brothers-brood-brother-medic",
        "name": "Brood Brother Medic",
        "nameCn": "Brood Brother Medic (Front)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Lasgun",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Bayonet",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Gene-needler",
            "atk": 1,
            "hit": "4+",
            "dmg": "5/7",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "brood-brothers-brood-brother-sapper",
        "name": "Brood Brother Sapper",
        "nameCn": "Brood Brother Sapper (Front)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Demolition charge",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "-"
          },
          {
            "name": "Bayonet",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "brood-brothers-brood-brother-vox-operator",
        "name": "Brood Brother Vox-Operator",
        "nameCn": "Brood Brother Vox-Operator",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "brood-brothers-magus",
        "name": "Magus",
        "nameCn": "Magus",
        "apl": 3,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 9,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "brood-brothers-brood-brother-sniper",
        "name": "Brood Brother Sniper",
        "nameCn": "Brood Brother Sniper",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Sniper rifle (concealed)",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Devastating 3, Heavy, Silent, Concealed Position"
          },
          {
            "name": "Sniper rifle (mobile)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Sniper rifle (stationary)",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Devastating 3, Heavy"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "brood-brothers-brood-brother-trooper",
        "name": "Brood Brother Trooper",
        "nameCn": "Brood Brother Trooper",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Lasgun",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Bayonet",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "brood-brothers-brood-brother-veteran",
        "name": "Brood Brother Veteran",
        "nameCn": "Brood Brother Veteran",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Combat shotgun (close range)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/4",
            "rules": "Range 6\""
          },
          {
            "name": "Combat shotgun (long range)",
            "atk": 4,
            "hit": "5+",
            "dmg": "2/2",
            "rules": "-"
          },
          {
            "name": "Bayonet & claw",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "Balanced"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "brood-brothers-patriarch",
        "name": "PATRIARCH",
        "nameCn": "PATRIARCH",
        "apl": 4,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 21,
        "weapons": [
          {
            "name": "Claws (melee)",
            "atk": 5,
            "hit": "3+",
            "dmg": "5/6",
            "rules": "Relentless, Rending"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "brood-brothers-psychic-familiar",
        "name": "PSYCHIC FAMILIAR",
        "nameCn": "PSYCHIC FAMILIAR",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 3,
        "weapons": [
          {
            "name": "Claws (melee)",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "Rending"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "brood-brothers-primus",
        "name": "PRIMUS",
        "nameCn": "PRIMUS",
        "apl": 3,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "Scoped needle pistol (short range) (ranged)",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/4",
            "rules": "Range 8\", Lethal 5+, Silent"
          },
          {
            "name": "Scoped needle pistol (long range) (ranged)",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/4",
            "rules": "Silent"
          },
          {
            "name": "Bonesword and toxin injector claw (melee)",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Lethal 5+, Rending"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "canoptek-circle": {
    "slug": "canoptek-circle",
    "title_en": "Canoptek Circle",
    "title_cn": "冥府机械之环",
    "archetypes": [
      "SECURITY",
      "INFILTRATION"
    ],
    "faction_rules": [
      {
        "title": "Obelisk Node Matrix",
        "title_cn": "Obelisk Node Matrix",
        "description": "Kill team deploys 3 Obelisk Nodes across the killzone. Triangular / corridor line connecting the nodes creates the `Node Matrix`. Friendly Canoptek operatives inside or touching the matrix gain `Accurate 1`, +1 APL, and re-roll saves. Geomancer can re-orient and shift nodes dynamically.",
        "description_cn": "Kill team deploys 3 Obelisk Nodes across the killzone. Triangular / corridor line connecting the nodes creates the `Node Matrix`. Friendly Canoptek operatives inside or touching the matrix gain `Accurate 1`, +1 APL, and re-roll saves. Geomancer can re-orient and shift nodes dynamically."
      },
      {
        "title": "Living Metal",
        "title_cn": "Living Metal",
        "description": "Passive regeneration at start of activation.",
        "description_cn": "Passive regeneration at start of activation."
      }
    ],
    "faction_resources": [
      {
        "name": "Obelisk Node Matrix",
        "name_cn": "方尖碑节点矩阵",
        "description": "Nodes deployed across killzone enabling remote actions and power conduits.",
        "description_cn": "部署在杀戮区各处的方尖碑节点，用于远程执行任务行动与能量传导。",
        "min": 0,
        "max": 6,
        "start": 3
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "canoptek-circle-hypershielding",
          "title": "Hypershielding",
          "title_cn": "Hypershielding",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Hypershielding during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Hypershielding】战术增益。"
        },
        {
          "id": "canoptek-circle-transdynamic-amplification",
          "title": "Transdynamic Amplification",
          "title_cn": "Transdynamic Amplification",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Transdynamic Amplification during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Transdynamic Amplification】战术增益。"
        },
        {
          "id": "canoptek-circle-cryptogravitic-repulsion",
          "title": "Cryptogravitic Repulsion",
          "title_cn": "Cryptogravitic Repulsion",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Cryptogravitic Repulsion during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Cryptogravitic Repulsion】战术增益。"
        },
        {
          "id": "canoptek-circle-souldrain",
          "title": "Souldrain",
          "title_cn": "Souldrain",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Souldrain during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Souldrain】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "canoptek-circle-shield-flare",
          "title": "Shield Flare",
          "title_cn": "Shield Flare",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Shield Flare.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Shield Flare】。"
        },
        {
          "id": "canoptek-circle-animate-obelisk-nodes",
          "title": "Animate Obelisk Nodes",
          "title_cn": "Animate Obelisk Nodes",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Animate Obelisk Nodes.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Animate Obelisk Nodes】。"
        },
        {
          "id": "canoptek-circle-nodal-response",
          "title": "Nodal Response",
          "title_cn": "Nodal Response",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Nodal Response.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Nodal Response】。"
        },
        {
          "id": "canoptek-circle-sacrificial-thrall",
          "title": "Sacrificial Thrall",
          "title_cn": "Sacrificial Thrall",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Sacrificial Thrall.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Sacrificial Thrall】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "canoptek-circle-geomancer",
        "name": "GEOMANCER",
        "nameCn": "GEOMANCER",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "canoptek-circle-canoptek-macrocyte-accelerator",
        "name": "CANOPTEK MACROCYTE ACCELERATOR",
        "nameCn": "CANOPTEK MACROCYTE ACCELERATOR",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "canoptek-circle-canoptek-macrocyte-reanimator",
        "name": "CANOPTEK MACROCYTE REANIMATOR",
        "nameCn": "CANOPTEK MACROCYTE REANIMATOR",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "canoptek-circle-canoptek-macrocyte-warrior",
        "name": "CANOPTEK MACROCYTE WARRIOR",
        "nameCn": "CANOPTEK MACROCYTE WARRIOR",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "canoptek-circle-canoptek-tomb-crawler",
        "name": "CANOPTEK TOMB CRAWLER",
        "nameCn": "CANOPTEK TOMB CRAWLER",
        "apl": 2,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 18,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "celestian-insidiants": {
    "slug": "celestian-insidiants",
    "title_en": "Celestian Insidiants",
    "title_cn": "潜伏圣灵修女",
    "archetypes": [
      "SECURITY",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Inspiration",
        "title_cn": "Inspiration",
        "description": "An operative becomes `INSPIRING` whenever it incapacitates an enemy with Wounds >= 6, or performs a Charge action. INSPIRING operatives have the Severe weapon rule.",
        "description_cn": "An operative becomes `INSPIRING` whenever it incapacitates an enemy with Wounds >= 6, or performs a Charge action. INSPIRING operatives have the Severe weapon rule."
      },
      {
        "title": "Martyrdom",
        "title_cn": "Martyrdom",
        "description": "Whenever an INSPIRING friendly operative is incapacitated, select another friendly operative within 6\" to gain one permanent `Benediction`:",
        "description_cn": "Whenever an INSPIRING friendly operative is incapacitated, select another friendly operative within 6\" to gain one permanent `Benediction`:"
      },
      {
        "title": "Ardour",
        "title_cn": "Ardour",
        "description": "+1 APL until the end of the battle (cannot be Superior).",
        "description_cn": "+1 APL until the end of the battle (cannot be Superior)."
      },
      {
        "title": "Wrath",
        "title_cn": "Wrath",
        "description": "Weapons gain Ceaseless until end of battle.",
        "description_cn": "Weapons gain Ceaseless until end of battle."
      },
      {
        "title": "Restoration",
        "title_cn": "Restoration",
        "description": "Regains up to D3+2 lost wounds.",
        "description_cn": "Regains up to D3+2 lost wounds."
      },
      {
        "title": "Exigence",
        "title_cn": "Exigence",
        "description": "Immediately perform a free Charge (max 3\") or Dash towards the incapacitated inspiring operative.",
        "description_cn": "Immediately perform a free Charge (max 3\") or Dash towards the incapacitated inspiring operative."
      },
      {
        "title": "Weapons of the Witch Hunters",
        "title_cn": "Weapons of the Witch Hunters",
        "description": "Psychic immunities and anti-psyker combat capabilities (enemy within 3\" cannot cast psychic actions or ranged weapons).",
        "description_cn": "Psychic immunities and anti-psyker combat capabilities (enemy within 3\" cannot cast psychic actions or ranged weapons)."
      }
    ],
    "faction_resources": [
      {
        "name": "Benedictions Active",
        "name_cn": "生效祝圣祷言数",
        "description": "Sacred chants providing damage mitigation and invulnerable warding.",
        "description_cn": "为全队提供伤害减免与神圣庇护的祝圣祷言数量。",
        "min": 0,
        "max": 4,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "celestian-insidiants-suspect-eliminate",
          "title": "Suspect & Eliminate",
          "title_cn": "Suspect & Eliminate",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Suspect & Eliminate during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Suspect & Eliminate】战术增益。"
        },
        {
          "id": "celestian-insidiants-wrathful-determination",
          "title": "Wrathful Determination",
          "title_cn": "Wrathful Determination",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Wrathful Determination during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Wrathful Determination】战术增益。"
        },
        {
          "id": "celestian-insidiants-suffering-sacrifice",
          "title": "Suffering & Sacrifice",
          "title_cn": "Suffering & Sacrifice",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Suffering & Sacrifice during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Suffering & Sacrifice】战术增益。"
        },
        {
          "id": "celestian-insidiants-holy-resilience",
          "title": "Holy Resilience",
          "title_cn": "Holy Resilience",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Holy Resilience during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Holy Resilience】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "celestian-insidiants-glory-to-the-martyrs",
          "title": "Glory to the Martyrs",
          "title_cn": "Glory to the Martyrs",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Glory to the Martyrs.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Glory to the Martyrs】。"
        },
        {
          "id": "celestian-insidiants-faith-fury",
          "title": "Faith & Fury",
          "title_cn": "Faith & Fury",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Faith & Fury.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Faith & Fury】。"
        },
        {
          "id": "celestian-insidiants-unshakeable-pursuit",
          "title": "Unshakeable Pursuit",
          "title_cn": "Unshakeable Pursuit",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Unshakeable Pursuit.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Unshakeable Pursuit】。"
        },
        {
          "id": "celestian-insidiants-fervent-hate",
          "title": "Fervent Hate",
          "title_cn": "Fervent Hate",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Fervent Hate.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Fervent Hate】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "celestian-insidiants-insidiant-superior",
        "name": "Insidiant Superior",
        "nameCn": "Insidiant Superior",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 10,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "celestian-insidiants-insidiant-abjuror",
        "name": "Insidiant Abjuror",
        "nameCn": "Insidiant Abjuror",
        "apl": 2,
        "move": "6\"",
        "save": "2+",
        "maxWounds": 11,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "celestian-insidiants-insidiant-censor",
        "name": "Insidiant Censor",
        "nameCn": "Insidiant Censor",
        "apl": 2,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "Virge of admonition",
            "atk": 4,
            "hit": "4+",
            "dmg": "5/5",
            "rules": "Brutal, Shock, Anti-PSYKER"
          }
        ],
        "abilities": [
          {
            "name": "Virge of Admonition Icon Bearer",
            "description": "Whenever determining control of a marker, treat this operative's APL stat as 1 higher. Note this isn't a change to its APL stat, so any changes are cumulative with this.\n- **Null Field**: This operative starts the battle with a null range of 1\". Whenever an enemy operative is within null range of this operative, subtract 2\" from the Move stat of that enemy operative and worsen the Hit stat of its weapons by 1 (this isn't cumulative with being injured)."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "celestian-insidiants-insidiant-cremator",
        "name": "Insidiant Cremator",
        "nameCn": "Insidiant Cremator",
        "apl": 2,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "Hand flamer (standard)",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Range 6\", Saturate, Torrent 1\""
          },
          {
            "name": "Hand flamer (deluge)",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Range 4\", Saturate, Seek Light, Torrent 0\""
          },
          {
            "name": "Null mace",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/4",
            "rules": "Shock, Anti-PSYKER"
          }
        ],
        "abilities": [
          {
            "name": "Inspirational Pyre",
            "description": "Once per turning point, when this operative inflicts damage on an enemy operative with either profile of its hand flamer but doesn't incapacitate it, you can use this rule. If you do, you can select one friendly CELESTIAN INSIDIANT operative within 6\" of this operative to become INSPIRING.\n\n\\* Note that Torrent 0\" means you cannot select secondary targets, but this weapon still has the Torrent weapon rule for all other rules purposes, e.g. the Condensed Stronghold rule (see Killzone: Volkus, Kill Team Core Book)."
          }
        ],
        "limited_abilities": {
          "inspirational_pyre": {
            "type": "per_turn",
            "name": "Inspirational Pyre",
            "label": "Inspirational Pyre",
            "used": false
          }
        },
        "keywords": []
      },
      {
        "id": "celestian-insidiants-insidiant-denuncia",
        "name": "Insidiant Denuncia",
        "nameCn": "Insidiant Denuncia",
        "apl": 2,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "Voice of condemnation",
            "atk": 5,
            "hit": "3+",
            "dmg": "1/1",
            "rules": "Range 6\", Seek, Stun"
          },
          {
            "name": "Staff of declamation",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/3",
            "rules": "Shock"
          }
        ],
        "abilities": [
          {
            "name": "Accusing Exorcist",
            "description": "Whenever this operative is INSPIRING, the Suspect & Eliminate strategy ploy costs you 0CP if the enemy operative or marker you select is visible to or within 6\" of this operative.\n\n> **RULES CONTINUE ON OTHER SIDE ▶**"
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "celestian-insidiants-insidiant-mortisanctus",
        "name": "INSIDIANT MORTISANCTUS",
        "nameCn": "INSIDIANT MORTISANCTUS",
        "apl": 2,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 9,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "celestian-insidiants-insidiant-reliquarius",
        "name": "INSIDIANT RELIQUARIUS",
        "nameCn": "INSIDIANT RELIQUARIUS",
        "apl": 2,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 9,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "celestian-insidiants-insidiant-warrior",
        "name": "INSIDIANT WARRIOR",
        "nameCn": "INSIDIANT WARRIOR",
        "apl": 2,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 9,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "chaos-cult": {
    "slug": "chaos-cult",
    "title_en": "Chaos Cult",
    "title_cn": "混沌信徒",
    "archetypes": [
      "SEEK & DESTROY",
      "INFILTRATION"
    ],
    "faction_rules": [
      {
        "title": "Mutation",
        "title_cn": "Mutation",
        "description": "Strategic Gambit each TP allows mutating Devotees into Mutants (TP1: 2, TP2: 2, TP3: 3, TP4: 4). When a Devotee incapacitates an enemy in melee, it can mutate into a Mutant.",
        "description_cn": "Strategic Gambit each TP allows mutating Devotees into Mutants (TP1: 2, TP2: 2, TP3: 3, TP4: 4). When a Devotee incapacitates an enemy in melee, it can mutate into a Mutant."
      },
      {
        "title": "A M",
        "title_cn": "A M",
        "description": "utant can mutate into a Torment (max 2 per TP). Retains lost wounds of preceding operative; gains updated stats and bases.",
        "description_cn": "utant can mutate into a Torment (max 2 per TP). Retains lost wounds of preceding operative; gains updated stats and bases."
      },
      {
        "title": "Accursed Gifts",
        "title_cn": "Accursed Gifts",
        "description": "First Mutant selects Primary Accursed Gift; first Torment selects Secondary Accursed Gift: 1: `Deformed Wings` (treat climb as 2\", ignore drop). 2: `Fleet` (+1\" Move). 3: `Chitinous` (+1 Save stat). 4: `Horned` (Charge inflicts 1 dmg / D3 for Torment). 5: `Sinewed` (Ignore injured melee penalty, melee has Brutal). 6: `Barbed` (No enemy melee assist, first strike deals 1 dmg / D3 for Torment to adjacent enemies).",
        "description_cn": "First Mutant selects Primary Accursed Gift; first Torment selects Secondary Accursed Gift: 1: `Deformed Wings` (treat climb as 2\", ignore drop). 2: `Fleet` (+1\" Move). 3: `Chitinous` (+1 Save stat). 4: `Horned` (Charge inflicts 1 dmg / D3 for Torment). 5: `Sinewed` (Ignore injured melee penalty, melee has Brutal). 6: `Barbed` (No enemy melee assist, first strike deals 1 dmg / D3 for Torment to adjacent enemies)."
      }
    ],
    "faction_resources": [
      {
        "name": "Cult Mutation Tier",
        "name_cn": "邪教变异阶数",
        "description": "Mutation progress of cultists mutating into Mutants and Torments (Tier 0 to 4).",
        "description_cn": "邪教徒在战斗中蜕变为变异体与折磨魔物的变异进度阶数（0至4阶）。",
        "min": 0,
        "max": 4,
        "start": 0
      },
      {
        "name": "Accursed Gifts",
        "name_cn": "诅咒赐福标记",
        "description": "Dark blessings empowering mutated attacks and resilience.",
        "description_cn": "强化变异体肉搏攻击与生存能力的恶魔赐福标记。",
        "min": 0,
        "max": 10,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "chaos-cult-exaltation-in-pain",
          "title": "Exaltation in Pain",
          "title_cn": "Exaltation in Pain",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Exaltation in Pain during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Exaltation in Pain】战术增益。"
        },
        {
          "id": "chaos-cult-fervent-onslaught",
          "title": "Fervent Onslaught",
          "title_cn": "Fervent Onslaught",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Fervent Onslaught during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Fervent Onslaught】战术增益。"
        },
        {
          "id": "chaos-cult-creatures-of-nightmare",
          "title": "Creatures of Nightmare",
          "title_cn": "Creatures of Nightmare",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Creatures of Nightmare during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Creatures of Nightmare】战术增益。"
        },
        {
          "id": "chaos-cult-sickening-aura",
          "title": "Sickening Aura",
          "title_cn": "Sickening Aura",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Sickening Aura during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Sickening Aura】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "chaos-cult-faithful-follower",
          "title": "Faithful Follower",
          "title_cn": "Faithful Follower",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Faithful Follower.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Faithful Follower】。"
        },
        {
          "id": "chaos-cult-abhorrent-mutation",
          "title": "Abhorrent Mutation",
          "title_cn": "Abhorrent Mutation",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Abhorrent Mutation.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Abhorrent Mutation】。"
        },
        {
          "id": "chaos-cult-frenzied-demise",
          "title": "Frenzied Demise",
          "title_cn": "Frenzied Demise",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Frenzied Demise.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Frenzied Demise】。"
        },
        {
          "id": "chaos-cult-unleash-the-daemon",
          "title": "Unleash the Daemon",
          "title_cn": "Unleash the Daemon",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Unleash the Daemon.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Unleash the Daemon】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "chaos-cult-blessed-blade",
        "name": "BLESSED BLADE",
        "nameCn": "BLESSED BLADE",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Commune blade: Atk 4 | Hit 4+ | Dmg 4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "6 | WR: Lethal 5+",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "chaos-cult-iconarch",
        "name": "ICONARCH",
        "nameCn": "ICONARCH",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Burning censer: Atk 4 | Hit 2+ | Dmg 4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Range 5\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Saturate",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Torrent 2\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "chaos-cult-mindwitch",
        "name": "MINDWITCH",
        "nameCn": "MINDWITCH",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Infernal gaze: Atk 5 | Hit 3+ | Dmg 0",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "0 | WR: PSYCHIC",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Range 6\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Devastating 2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Lethal 3+",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "chaos-cult-chaos-devotee",
        "name": "CHAOS DEVOTEE",
        "nameCn": "CHAOS DEVOTEE",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "- Pistol: Atk 4 | Hit 4+ | Dmg 2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "chaos-cult-chaos-mutant",
        "name": "CHAOS MUTANT",
        "nameCn": "CHAOS MUTANT",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "- Blasphemous appendages: Atk 4 | Hit 4+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Ceaseless",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Rending",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "chaos-cult-chaos-torment",
        "name": "CHAOS TORMENT",
        "nameCn": "CHAOS TORMENT",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 13,
        "weapons": [
          {
            "name": "- Hideous mutations: Atk 5 | Hit 4+ | Dmg 4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5 | WR: Ceaseless",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Rending",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "chaos-cult-creatures-of-nightmare",
        "name": "CREATURES OF NIGHTMARE",
        "nameCn": "CREATURES OF NIGHTMARE (1 CP)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Diabolical stave (ranged): Atk 4 | Hit 4+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "6 | WR: Range 2\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Stun",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "keywords": []
      },
      {
        "id": "chaos-cult-cult-demagogue",
        "name": "CULT DEMAGOGUE",
        "nameCn": "CULT DEMAGOGUE",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Commune blade: Atk 4 | Hit 4+ | Dmg 4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "6 | WR: Lethal 5+",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "keywords": []
      }
    ]
  },
  "corsair-voidscarred": {
    "slug": "corsair-voidscarred",
    "title_en": "Corsair Voidscarred",
    "title_cn": "流浪海盗虚空伤痕",
    "archetypes": [
      "RECON",
      "INFILTRATION",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Aeldari Raiders",
        "title_cn": "Aeldari Raiders",
        "description": "Each friendly operative can perform a free `Dash` action during its activation!",
        "description_cn": "Each friendly operative can perform a free `Dash` action during its activation!"
      },
      {
        "title": "Rifles",
        "title_cn": "Rifles",
        "description": "Shuriken rifle and Ranger long rifle have Accurate 1 if the operative did not move during the activation.",
        "description_cn": "Shuriken rifle and Ranger long rifle have Accurate 1 if the operative did not move during the activation."
      }
    ],
    "faction_resources": [
      {
        "name": "Aeldari Raiders (Free Dash)",
        "name_cn": "艾达掠夺者 (免费疾跑)",
        "description": "Each friendly Corsair operative can perform a free Dash action during its activation.",
        "description_cn": "友方海盗特工在其激活期间可执行一次免费疾跑行动的特权追踪。",
        "min": 0,
        "max": 1,
        "start": 1
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "corsair-voidscarred-plunderers",
          "title": "Plunderers",
          "title_cn": "Plunderers",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Plunderers during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Plunderers】战术增益。"
        },
        {
          "id": "corsair-voidscarred-piratical-profiteers",
          "title": "Piratical Profiteers",
          "title_cn": "Piratical Profiteers",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Piratical Profiteers during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Piratical Profiteers】战术增益。"
        },
        {
          "id": "corsair-voidscarred-mobile-engagement",
          "title": "Mobile Engagement",
          "title_cn": "Mobile Engagement",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Mobile Engagement during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Mobile Engagement】战术增益。"
        },
        {
          "id": "corsair-voidscarred-outcasts",
          "title": "Outcasts",
          "title_cn": "Outcasts",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Outcasts during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Outcasts】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "corsair-voidscarred-opportunistic-fighters",
          "title": "Opportunistic Fighters",
          "title_cn": "Opportunistic Fighters",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Opportunistic Fighters.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Opportunistic Fighters】。"
        },
        {
          "id": "corsair-voidscarred-light-fingers",
          "title": "Light Fingers",
          "title_cn": "Light Fingers",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Light Fingers.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Light Fingers】。"
        },
        {
          "id": "corsair-voidscarred-capricious-flight",
          "title": "Capricious Flight",
          "title_cn": "Capricious Flight",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Capricious Flight.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Capricious Flight】。"
        },
        {
          "id": "corsair-voidscarred-contemptuous-adventurer",
          "title": "Contemptuous Adventurer",
          "title_cn": "Contemptuous Adventurer",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Contemptuous Adventurer.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Contemptuous Adventurer】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "corsair-voidscarred-voidscarred-kurnathi",
        "name": "Voidscarred Kurnathi",
        "nameCn": "Voidscarred Kurnathi",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "corsair-voidscarred-voidscarred-kurnite-hunter",
        "name": "Voidscarred Kurnite Hunter",
        "nameCn": "Voidscarred Kurnite Hunter",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "corsair-voidscarred-voidscarred-shade-runner",
        "name": "Voidscarred Shade Runner",
        "nameCn": "Voidscarred Shade Runner (Front of Card)",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "corsair-voidscarred-voidscarred-soul-weaver",
        "name": "Voidscarred Soul Weaver",
        "nameCn": "Voidscarred Soul Weaver",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Shuriken pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\", Rending"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "corsair-voidscarred-voidscarred-starstorm-duellist",
        "name": "Voidscarred Starstorm Duellist",
        "nameCn": "Voidscarred Starstorm Duellist",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Fusion pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "5/3",
            "rules": "Range 3\", Devastating 3, Piercing 2"
          },
          {
            "name": "Shuriken pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\", Rending"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "corsair-voidscarred-voidscarred-warrior",
        "name": "Voidscarred Warrior",
        "nameCn": "Voidscarred Warrior",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Shuriken pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\", Rending"
          },
          {
            "name": "Shuriken rifle",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Rending"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "corsair-voidscarred-voidscarred-way-seeker",
        "name": "Voidscarred Way Seeker",
        "nameCn": "Voidscarred Way Seeker",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Freezing grasp",
            "atk": 4,
            "hit": "3+",
            "dmg": "1/2",
            "rules": "PSYCHIC, Severe, Silent, Stun"
          },
          {
            "name": "Lightning strike",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/3",
            "rules": "PSYCHIC, 2\" Devastating 2"
          },
          {
            "name": "Shuriken pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\", Rending"
          },
          {
            "name": "Witch staff",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "PSYCHIC, Shock"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "corsair-voidscarred-voidscarred-felarch",
        "name": "VOIDSCARRED FELARCH",
        "nameCn": "VOIDSCARRED FELARCH",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "Neuro disruptor",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Range 8\", Piercing 1, Stun"
          },
          {
            "name": "Shuriken pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\", Rending"
          },
          {
            "name": "Shuriken rifle",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Rending"
          }
        ],
        "abilities": [
          {
            "name": "Veteran Raider",
            "description": "This operative can perform a 1AP action for free during their activation as a result of the Aeldari Raiders rule (instead of the Dash action).\n- **One Step Ahead**: Once per battle, after an enemy operative performs an action, if this operative is ready, you can use this rule. If you do, roll one D6: if the result is higher than that enemy operative's APL stat, you can interrupt and immediately perform either a free Shoot or a free Fight action with this operative, but you cannot select any other enemy operative as a valid target or to fight against during that action (note that secondary targets from the Blast weapon rule can still be targeted). After you perform that action, subtract 1 from this operative's APL stat until the end of its next activation."
          }
        ],
        "limited_abilities": {
          "veteran_raider": {
            "type": "per_game",
            "name": "Veteran Raider",
            "label": "Veteran Raider",
            "used": false
          }
        },
        "keywords": []
      },
      {
        "id": "corsair-voidscarred-voidscarred-fate-dealer",
        "name": "VOIDSCARRED FATE DEALER",
        "nameCn": "VOIDSCARRED FATE DEALER",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Ranger long rifle (mobile)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Ranger long rifle (stationary)",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Devastating 3, Heavy, Silent"
          },
          {
            "name": "Shuriken pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\", Rending"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [
          {
            "name": "Camo Cloak",
            "description": "Whenever an operative is shooting this operative:\n  - Ignore the Saturate weapon rule.\n  - If you can retain any cover saves, you can retain one additional cover save, or you can retain one cover save as a critical success instead. This isn't cumulative with improved cover saves from Vantage terrain."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "corsair-voidscarred-voidscarred-gunner",
        "name": "VOIDSCARRED GUNNER",
        "nameCn": "VOIDSCARRED GUNNER",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Blaster",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Piercing 2"
          },
          {
            "name": "Shredder",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Rending, Torrent 2\""
          },
          {
            "name": "Shuriken pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\", Rending"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "corsair-voidscarred-voidscarred-heavy-gunner",
        "name": "VOIDSCARRED HEAVY GUNNER",
        "nameCn": "VOIDSCARRED HEAVY GUNNER",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Shuriken cannon (focused)",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Heavy (Dash only), Rending"
          },
          {
            "name": "Shuriken cannon (sweeping)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Heavy (Dash only), Rending, Torrent 1\""
          },
          {
            "name": "Shuriken pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\", Rending"
          },
          {
            "name": "Wraithcannon",
            "atk": 4,
            "hit": "3+",
            "dmg": "6/3",
            "rules": "Devastating 4, Heavy (Dash only), Piercing 2"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "death-korps": {
    "slug": "death-korps",
    "title_en": "Death Korps",
    "title_cn": "死亡军团",
    "archetypes": [
      "SECURITY",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Guardsmen Orders",
        "title_cn": "Guardsmen Orders",
        "description": "Strategic Gambit where Watchmaster or Confidant issues an Order across the killzone:",
        "description_cn": "Strategic Gambit where Watchmaster or Confidant issues an Order across the killzone:"
      },
      {
        "title": "Take Aim!",
        "title_cn": "Take Aim!",
        "description": "(Re-roll ranged attack dice of 1)",
        "description_cn": "(Re-roll ranged attack dice of 1)"
      },
      {
        "title": "Fix Bayonets!",
        "title_cn": "Fix Bayonets!",
        "description": "(Re-roll melee attack dice of 1)",
        "description_cn": "(Re-roll melee attack dice of 1)"
      },
      {
        "title": "Dig In!",
        "title_cn": "Dig In!",
        "description": "(Re-roll defence dice of 1 when in cover)",
        "description_cn": "(Re-roll defence dice of 1 when in cover)"
      },
      {
        "title": "Move! Move! Move!",
        "title_cn": "Move! Move! Move!",
        "description": "(+1\" Move stat)",
        "description_cn": "(+1\" Move stat)"
      },
      {
        "title": "In Life, Shame; In Death, Atonement",
        "title_cn": "In Life, Shame; In Death, Atonement",
        "description": "Incapacitated operatives can retaliate or shoot before being removed.",
        "description_cn": "Incapacitated operatives can retaliate or shoot before being removed."
      }
    ],
    "faction_resources": [
      {
        "name": "Active Guardsmen Order",
        "name_cn": "生效克里格军令",
        "description": "Current order issued by Watchmaster (Take Aim, Fix Bayonets, Forward for the Emperor, Clear the Line).",
        "description_cn": "守望长当前下达的克里格步兵军令（瞄准射击、装上刺刀、奋勇向前、清除防线）。",
        "min": 0,
        "max": 4,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "death-korps-siege-warfare",
          "title": "Siege Warfare",
          "title_cn": "Siege Warfare",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Siege Warfare during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Siege Warfare】战术增益。"
        },
        {
          "id": "death-korps-take-cover",
          "title": "Take Cover",
          "title_cn": "Take Cover",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Take Cover during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Take Cover】战术增益。"
        },
        {
          "id": "death-korps-clear-the-line",
          "title": "Clear the Line",
          "title_cn": "Clear the Line",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Clear the Line during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Clear the Line】战术增益。"
        },
        {
          "id": "death-korps-regroup",
          "title": "Regroup",
          "title_cn": "Regroup",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Regroup during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Regroup】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "death-korps-inspirational-leadership",
          "title": "Inspirational Leadership",
          "title_cn": "Inspirational Leadership",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Inspirational Leadership.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Inspirational Leadership】。"
        },
        {
          "id": "death-korps-combined-arms",
          "title": "Combined Arms",
          "title_cn": "Combined Arms",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Combined Arms.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Combined Arms】。"
        },
        {
          "id": "death-korps-in-life-shame",
          "title": "In Life, Shame",
          "title_cn": "In Life, Shame",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for In Life, Shame.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【In Life, Shame】。"
        },
        {
          "id": "death-korps-in-death-atonement",
          "title": "In Death, Atonement",
          "title_cn": "In Death, Atonement",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for In Death, Atonement.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【In Death, Atonement】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "death-korps-death-korps-confidant",
        "name": "DEATH KORPS CONFIDANT",
        "nameCn": "DEATH KORPS CONFIDANT",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Boltgun",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Lasgun",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Relic laspistol",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/4",
            "rules": "Range 8\", Lethal 5+"
          },
          {
            "name": "Bayonet",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Chainsword",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "death-korps-death-korps-gunner",
        "name": "DEATH KORPS GUNNER",
        "nameCn": "DEATH KORPS GUNNER",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "▪▪▪ Flamer",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Range 8\", Saturate, Torrent 2\""
          },
          {
            "name": "▪▪▪ Grenade launcher (frag)",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/4",
            "rules": "Blast 2\""
          },
          {
            "name": "▪▪▪ Grenade launcher (krak)",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "Piercing 1"
          },
          {
            "name": "▪▪▪ Meltagun",
            "atk": 4,
            "hit": "4+",
            "dmg": "6/3",
            "rules": "Range 6\", Devastating 4, Piercing 2"
          },
          {
            "name": "▪▪▪ Plasma gun (standard)",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/6",
            "rules": "Piercing 1"
          },
          {
            "name": "▪▪▪ Plasma gun (supercharge)",
            "atk": 4,
            "hit": "4+",
            "dmg": "5/6",
            "rules": "Hot, Lethal 5+, Piercing 1"
          },
          {
            "name": "⚔ Bayonet",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "death-korps-death-korps-medic",
        "name": "DEATH KORPS MEDIC",
        "nameCn": "DEATH KORPS MEDIC",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "▪▪▪ Lasgun",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "⚔ Bayonet",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "death-korps-death-korps-sapper",
        "name": "DEATH KORPS SAPPER",
        "nameCn": "DEATH KORPS SAPPER",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Lasgun",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Remote detonator",
            "atk": 4,
            "hit": "2+",
            "dmg": "5/6",
            "rules": "Heavy (Dash only), Limited 1, Piercing 1, Silent, Detonate"
          },
          {
            "name": "Bayonet",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "death-korps-death-korps-sniper",
        "name": "DEATH KORPS SNIPER",
        "nameCn": "DEATH KORPS SNIPER",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Long-las (concealed)",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Devastating 3, Heavy, Silent, Concealed Position"
          },
          {
            "name": "Long-las (mobile)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Long-las (stationary)",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Devastating 3, Heavy"
          },
          {
            "name": "Bayonet",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "death-korps-death-korps-spotter",
        "name": "DEATH KORPS SPOTTER",
        "nameCn": "DEATH KORPS SPOTTER",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Lasgun",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Mortar barrage",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/5",
            "rules": "Blast 2\", Heavy (Dash only), Silent"
          },
          {
            "name": "Bayonet",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "death-korps-death-korps-trooper",
        "name": "DEATH KORPS TROOPER",
        "nameCn": "DEATH KORPS TROOPER",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Lasgun",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Bayonet",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "death-korps-death-korps-veteran",
        "name": "DEATH KORPS VETERAN",
        "nameCn": "DEATH KORPS VETERAN",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Lasgun",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Bionic arm",
            "atk": 3,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [
          {
            "name": "Veteran Guardsman",
            "description": "Whenever this operative is activated, it can receive one GUARDSMAN ORDER.\n- **Bionics**: Normal Dmg of 3 or more inflicts 1 less damage on this operative."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "death-korps-death-korps-vox-operator",
        "name": "DEATH KORPS VOX-OPERATOR",
        "nameCn": "DEATH KORPS VOX-OPERATOR",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Lasgun",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Bayonet",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [
          {
            "name": "Relay Orders",
            "description": "Once per turning point, when this operative receives a GUARDSMAN ORDER, if it's not within control range of enemy operatives, it can relay that order. Whenever an order is relayed, all friendly DEATH KORPS☠ operatives in the killzone receive that order, then subtract 1 from this operative's APL stat until the end of its next activation."
          }
        ],
        "limited_abilities": {
          "relay_orders": {
            "type": "per_turn",
            "name": "Relay Orders",
            "label": "Relay Orders",
            "used": false
          }
        },
        "keywords": []
      },
      {
        "id": "death-korps-death-korps-zealot",
        "name": "DEATH KORPS ZEALOT",
        "nameCn": "DEATH KORPS ZEALOT",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Lasgun",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Bayonet",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [
          {
            "name": "The Emperor Protects",
            "description": "Whenever an operative is shooting this operative, you can re-roll any of your defence dice.\n- **Uplifting Primer**: SUPPORT. Whenever a friendly DEATH KORPS☠ operative is within 3\" of this operative, that friendly operative's weapons have the Severe weapon rule."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "death-korps-death-korps-watchmaster",
        "name": "Death Korps Watchmaster",
        "nameCn": "Death Korps Watchmaster (Front)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Boltgun",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Plasma pistol (standard)",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/5",
            "rules": "Range 8\", Piercing 1"
          },
          {
            "name": "Plasma pistol (supercharge)",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "Range 8\", Hot, Lethal 5+, Piercing 1"
          },
          {
            "name": "Relic laspistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/4",
            "rules": "Range 8\", Lethal 5+"
          },
          {
            "name": "Bayonet",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Chainsword",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "death-korps-death-korps-bruiser",
        "name": "Death Korps Bruiser",
        "nameCn": "Death Korps Bruiser",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Lasgun",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Trench club",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/3",
            "rules": "Shock"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "deathwatch": {
    "slug": "deathwatch",
    "title_en": "Deathwatch",
    "title_cn": "死亡守望",
    "archetypes": [
      "SECURITY",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Veteran Astartes",
        "title_cn": "Veteran Astartes",
        "description": "Can perform two Shoot or two Fight actions. Can counteract in any order, and counteracting operative gains an additional free 1AP action (two distinct actions, cannot be Shoot + Fight).",
        "description_cn": "Can perform two Shoot or two Fight actions. Can counteract in any order, and counteracting operative gains an additional free 1AP action (two distinct actions, cannot be Shoot + Fight)."
      },
      {
        "title": "Special Issue Ammunition",
        "title_cn": "Special Issue Ammunition",
        "description": "Once per turning point on Shoot action, choose one ammunition effect: `Blast 1\"`, `Devastating 1`, `Lethal 5+`, `Piercing Crits 1`, `Saturate`, or `Severe`.",
        "description_cn": "Once per turning point on Shoot action, choose one ammunition effect: `Blast 1\"`, `Devastating 1`, `Lethal 5+`, `Piercing Crits 1`, `Saturate`, or `Severe`."
      }
    ],
    "faction_resources": [
      {
        "name": "Special Issue Ammunition",
        "name_cn": "特制弹药储备",
        "description": "Special ammo types (Dragonfire, Hellfire, Kraken, Vengeance) loaded into bolt weapons.",
        "description_cn": "配发给爆矢武器的特种弹药类型（龙火、地狱火、海妖、复仇）。",
        "min": 0,
        "max": 4,
        "start": 0
      },
      {
        "name": "Mission Tactics",
        "name_cn": "守望战术适应",
        "description": "Tactical combat adaptability against specific xenos and heretic doctrines.",
        "description_cn": "针对特定异形与异端作战阵型的特攻战术适应调整。",
        "min": 0,
        "max": 3,
        "start": 1
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "deathwatch-mission-tactics",
          "title": "Mission Tactics",
          "title_cn": "Mission Tactics",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Mission Tactics during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Mission Tactics】战术增益。"
        },
        {
          "id": "deathwatch-the-long-vigil",
          "title": "The Long Vigil",
          "title_cn": "The Long Vigil",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from The Long Vigil during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【The Long Vigil】战术增益。"
        },
        {
          "id": "deathwatch-the-shield-that-slays",
          "title": "The Shield That Slays",
          "title_cn": "The Shield That Slays",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from The Shield That Slays during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【The Shield That Slays】战术增益。"
        },
        {
          "id": "deathwatch-and-they-shall-know-no-fear",
          "title": "And They Shall Know No Fear",
          "title_cn": "And They Shall Know No Fear",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from And They Shall Know No Fear during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【And They Shall Know No Fear】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "deathwatch-suffer-not-the-alien",
          "title": "Suffer Not the Alien",
          "title_cn": "Suffer Not the Alien",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Suffer Not the Alien.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Suffer Not the Alien】。"
        },
        {
          "id": "deathwatch-auspicator-tracking",
          "title": "Auspicator Tracking",
          "title_cn": "Auspicator Tracking",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Auspicator Tracking.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Auspicator Tracking】。"
        },
        {
          "id": "deathwatch-advanced-auspex-scan",
          "title": "Advanced Auspex Scan",
          "title_cn": "Advanced Auspex Scan",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Advanced Auspex Scan.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Advanced Auspex Scan】。"
        },
        {
          "id": "deathwatch-transhuman-physiology",
          "title": "Transhuman Physiology",
          "title_cn": "Transhuman Physiology",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Transhuman Physiology.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Transhuman Physiology】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "deathwatch-deathwatch-watch-sergeant",
        "name": "DEATHWATCH WATCH SERGEANT",
        "nameCn": "DEATHWATCH WATCH SERGEANT",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 15,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "deathwatch-deathwatch-aegis-veteran",
        "name": "DEATHWATCH AEGIS VETERAN",
        "nameCn": "DEATHWATCH AEGIS VETERAN",
        "apl": 3,
        "move": "6\"",
        "save": "2+",
        "maxWounds": 15,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "deathwatch-deathwatch-blademaster-veteran",
        "name": "DEATHWATCH BLADEMASTER VETERAN",
        "nameCn": "DEATHWATCH BLADEMASTER VETERAN",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 15,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "deathwatch-deathwatch-bombard-veteran",
        "name": "DEATHWATCH BOMBARD VETERAN",
        "nameCn": "DEATHWATCH BOMBARD VETERAN",
        "apl": 3,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 18,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "deathwatch-deathwatch-breacher-veteran",
        "name": "Deathwatch Breacher Veteran",
        "nameCn": "Deathwatch Breacher Veteran",
        "apl": 3,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 18,
        "weapons": [
          {
            "name": "Auxiliary grenade launcher (frag)",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/4",
            "rules": "Blast 2\""
          },
          {
            "name": "Auxiliary grenade launcher (krak)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Piercing 1"
          },
          {
            "name": "Hellstorm bolt rifle",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Torrent 1\""
          },
          {
            "name": "Melta bomb",
            "atk": 4,
            "hit": "3+",
            "dmg": "5/3",
            "rules": "Range 3\", Devastating 3, Heavy (Reposition only), Limited 1, Piercing 2"
          },
          {
            "name": "Fists",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "deathwatch-deathwatch-demolisher-veteran",
        "name": "Deathwatch Demolisher Veteran",
        "nameCn": "Deathwatch Demolisher Veteran",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 15,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Heavy thunder hammer",
            "atk": 5,
            "hit": "4+",
            "dmg": "6/7",
            "rules": "Shock, Stun"
          }
        ],
        "abilities": [
          {
            "name": "Brutal Assault",
            "description": "Whenever this operative is fighting, its heavy thunder hammer has the Brutal weapon rule. Whenever this operative performs the Charge action, its heavy thunder hammer has the Ceaseless weapon rule until the end of the activation/counteraction.\n- **Aggressive Force**: Whenever this operative is fighting or retaliating, Normal and Critical Dmg of 3 or more inflicts 1 less damage on it. This isn't cumulative with the Shield that Slays strategy ploy."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "deathwatch-deathwatch-disruptor-veteran",
        "name": "Deathwatch Disruptor Veteran",
        "nameCn": "Deathwatch Disruptor Veteran",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 13,
        "weapons": [
          {
            "name": "Marksman bolt carbine",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Lethal 5+"
          },
          {
            "name": "Fists",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [
          {
            "name": "Advanced Omni-Scrambler",
            "description": "STRATEGIC GAMBIT. Select one enemy operative visible to or within 6\" of this operative, then roll one D6. In the Firefight phase of this turning point, that enemy operative cannot be activated or perform actions until one of the following is true:\n  - Your opponent has activated a number of enemy operatives equal to the result of the D6.\n  - It's the last enemy operative to be activated.\n- **Auspex Triangulation**: The Advanced Auspex Scan firefight ploy costs you 0CP when both of the following are true:\n  - This operative isn't within control range of enemy operatives.\n  - The target of that Shoot action (primary target, if relevant) is visible to this operative.\n\n  Note that it doesn't have to be this operative performing the Shoot action, and that any subsequent Shoot actions during that activation/counteraction must meet these same requirements (or that ploy has no effect on those subsequent Shoot actions)."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "deathwatch-deathwatch-gunner-veteran",
        "name": "Deathwatch Gunner Veteran",
        "nameCn": "Deathwatch Gunner Veteran",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 15,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Heavy plasma incinerator (standard)",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "Piercing 1"
          },
          {
            "name": "Heavy plasma incinerator (supercharge)",
            "atk": 5,
            "hit": "3+",
            "dmg": "5/6",
            "rules": "Hot, Lethal 5+, Piercing 1"
          },
          {
            "name": "Fists",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "deathwatch-deathwatch-headtaker-veteran",
        "name": "DEATHWATCH HEADTAKER VETERAN",
        "nameCn": "DEATHWATCH HEADTAKER VETERAN",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 13,
        "weapons": [
          {
            "name": "Special issue bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\", Piercing 1"
          },
          {
            "name": "Combat knives",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [
          {
            "name": "Grav-chute and Grapnel Launcher",
            "description": "Whenever this operative is climbing, treat the vertical distance as 2\" (regardless of how far the operative actually moves vertically). Whenever this operative is dropping, ignore the vertical distance.\n- **Clandestine Headtaker**: This operative can perform the Charge action while it has a Conceal order. Whenever this operative is fighting against an operative it wasn't visible to at the start of the activation/counteraction, the first time you strike during that sequence, you can immediately resolve another of your successes as a strike (before your opponent)."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "deathwatch-deathwatch-horde-slayer-vetera",
        "name": "DEATHWATCH HORDE-SLAYER VETERAN",
        "nameCn": "DEATHWATCH HORDE-SLAYER VETERAN",
        "apl": 3,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 18,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Infernus heavy bolter (flame)",
            "atk": 5,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Range 8\", Saturate, Torrent 2\""
          },
          {
            "name": "Infernus heavy bolter (focused bolt)",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Piercing Crits 1"
          },
          {
            "name": "Infernus heavy bolter (sweeping bolt)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Piercing Crits 1, Torrent 1\""
          },
          {
            "name": "Fists",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "deathwatch-deathwatch-marksman-veteran",
        "name": "DEATHWATCH MARKSMAN VETERAN",
        "nameCn": "DEATHWATCH MARKSMAN VETERAN",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 15,
        "weapons": [
          {
            "name": "Stalker bolt rifle (mobile)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Stalker bolt rifle (heavy)",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/5",
            "rules": "Heavy (Dash only), Lethal 5+, Piercing Crits 1"
          },
          {
            "name": "Fists",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [
          {
            "name": "Vigilant Marksman",
            "description": "This operative can perform the Guard action during its activation regardless of the killzone (see close quarters rules, Kill Team: Tomb World).  \nWhen using the close quarters rules, once per turning point, after this operative performs a free Shoot action on guard, it can immediately perform a free Guard action. However, if it does, it cannot counteract during that turning point (nor Guard twice if it's counteracted)."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "elucidian-starstriders": {
    "slug": "elucidian-starstriders",
    "title_en": "Elucidian Starstriders",
    "title_cn": "星行者行商浪人",
    "archetypes": [
      "SECURITY",
      "RECON"
    ],
    "faction_rules": [
      {
        "title": ", WARRANT OF TRADE",
        "title_cn": ", WARRANT OF TRADE",
        "description": "Relevant part of first sentence of first paragraph changed to read:\n‘Up to **four** times per battle, […]’",
        "description_cn": "Relevant part of first sentence of first paragraph changed to read:\n‘Up to **four** times per battle, […]’"
      }
    ],
    "faction_resources": [
      {
        "name": "Warrant of Trade / Support Assets",
        "name_cn": "行商特许证支援火炮",
        "description": "Ship-to-surface orbital strikes, archeotech beams, and rejuvenation assets available from the Truehawk.",
        "description_cn": "从“真鹰号”调用的轨道轰炸、古贤光束与战地医疗支援火炮储备。",
        "min": 0,
        "max": 4,
        "start": 4
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "elucidian-starstriders-lethal-proximity",
          "title": "Lethal Proximity",
          "title_cn": "Lethal Proximity",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Lethal Proximity during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Lethal Proximity】战术增益。"
        },
        {
          "id": "elucidian-starstriders-stake-claim",
          "title": "Stake Claim",
          "title_cn": "Stake Claim",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Stake Claim during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Stake Claim】战术增益。"
        },
        {
          "id": "elucidian-starstriders-undaunted-explorers",
          "title": "Undaunted Explorers",
          "title_cn": "Undaunted Explorers",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Undaunted Explorers during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Undaunted Explorers】战术增益。"
        },
        {
          "id": "elucidian-starstriders-quick-march",
          "title": "Quick March",
          "title_cn": "Quick March",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Quick March during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Quick March】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "elucidian-starstriders-combined-arms",
          "title": "Combined Arms",
          "title_cn": "Combined Arms",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Combined Arms.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Combined Arms】。"
        },
        {
          "id": "elucidian-starstriders-survivalist",
          "title": "Survivalist",
          "title_cn": "Survivalist",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Survivalist.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Survivalist】。"
        },
        {
          "id": "elucidian-starstriders-great-endurance",
          "title": "Great Endurance",
          "title_cn": "Great Endurance",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Great Endurance.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Great Endurance】。"
        },
        {
          "id": "elucidian-starstriders-well-drilled",
          "title": "Well-Drilled",
          "title_cn": "Well-Drilled",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Well-Drilled.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Well-Drilled】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "elucidian-starstriders-elucia-vhane",
        "name": "Elucia Vhane",
        "nameCn": "Elucia Vhane",
        "apl": 3,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Heirloom relic pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Range 8\", Piercing Crits 1, Seek Light"
          },
          {
            "name": "Monomolecular cane-rapier",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/6",
            "rules": "Lethal 5+"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "elucidian-starstriders-canid",
        "name": "Canid",
        "nameCn": "Canid",
        "apl": 2,
        "move": "8\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Vicious bite",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Rending"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "elucidian-starstriders-death-cult-executioner",
        "name": "Death Cult Executioner",
        "nameCn": "Death Cult Executioner",
        "apl": 3,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Dartmask",
            "atk": 4,
            "hit": "3+",
            "dmg": "1/1",
            "rules": "Range 6\", Lethal 5+, Silent, Stun"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "elucidian-starstriders-lectro-maester",
        "name": "Lectro-Maester",
        "nameCn": "Lectro-Maester",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Voltaic pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/4",
            "rules": "Range 8\", 1\" Devastating 1, Rending"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "elucidian-starstriders-rejuvenat-adept",
        "name": "Rejuvenat Adept",
        "nameCn": "Rejuvenat Adept",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Laspistol",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "Range 8\""
          },
          {
            "name": "Scalpel claw",
            "atk": 3,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "Rending"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "elucidian-starstriders-voidmaster",
        "name": "Voidmaster",
        "nameCn": "Voidmaster",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Artificer shotgun (close range)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/4",
            "rules": "Range 6\""
          },
          {
            "name": "Artificer shotgun (long range)",
            "atk": 4,
            "hit": "5+",
            "dmg": "2/2",
            "rules": "-"
          },
          {
            "name": "Relic laspistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/4",
            "rules": "Range 8\", Lethal 5+"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "elucidian-starstriders-voidsman",
        "name": "VOIDSMAN",
        "nameCn": "VOIDSMAN",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Lasgun",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Rotor cannon (focused)",
            "atk": 5,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "Heavy (Dash only), Rending"
          },
          {
            "name": "Rotor cannon (sweeping)",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "Heavy (Dash only), Rending, Torrent 1\""
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [
          {
            "name": "Crewmen",
            "description": "Once per turning point, whenever you would counteract, if you haven't used a PRIVATEER SUPPORT ASSET during this turning point, you can use this rule. If you do, you can counteract with one friendly ELUCIDIAN STARSTRIDER VOIDSMAN operative that has a Conceal order, but during that counteraction you cannot perform any actions other than Shoot, and you must use a PRIVATEER SUPPORT ASSET to do so."
          }
        ],
        "limited_abilities": {
          "crewmen": {
            "type": "per_turn",
            "name": "Crewmen",
            "label": "Crewmen",
            "used": false
          }
        },
        "keywords": []
      }
    ]
  },
  "exaction-squad": {
    "slug": "exaction-squad",
    "title_en": "Exaction Squad",
    "title_cn": "法务部镇压小队",
    "archetypes": [
      "SECURITY",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Marked for Justice",
        "title_cn": "Marked for Justice",
        "description": "Strategic Gambit: designate an enemy operative as the Mark; all friendly attacks gain Punishing against it. Switch to another enemy when marked enemy is incapacitated.",
        "description_cn": "Strategic Gambit: designate an enemy operative as the Mark; all friendly attacks gain Punishing against it. Switch to another enemy when marked enemy is incapacitated."
      },
      {
        "title": "Ruthless Efficiency",
        "title_cn": "Ruthless Efficiency",
        "description": "friendly operatives in combat don't prevent shooting at engaged enemies.",
        "description_cn": "friendly operatives in combat don't prevent shooting at engaged enemies."
      },
      {
        "title": "Repress",
        "title_cn": "Repress",
        "description": "weapon rule allowing 1 block to stop 2 hits, and retaliating resolves defender first.",
        "description_cn": "weapon rule allowing 1 block to stop 2 hits, and retaliating resolves defender first."
      }
    ],
    "faction_resources": [
      {
        "name": "Marked for Justice",
        "name_cn": "正义追缉目标",
        "description": "Enemy operatives designated as high-priority suspects for severe punishment and control range penalties.",
        "description_cn": "被法务部指定为通缉罪犯的敌方重点目标，对其进攻拥有额外压制加成。",
        "min": 0,
        "max": 4,
        "start": 1
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "exaction-squad-guilt-reveals-itself",
          "title": "Guilt Reveals Itself",
          "title_cn": "Guilt Reveals Itself",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Guilt Reveals Itself during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Guilt Reveals Itself】战术增益。"
        },
        {
          "id": "exaction-squad-inviolate-jurisdiction",
          "title": "Inviolate Jurisdiction",
          "title_cn": "Inviolate Jurisdiction",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Inviolate Jurisdiction during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Inviolate Jurisdiction】战术增益。"
        },
        {
          "id": "exaction-squad-dispense-justice",
          "title": "Dispense Justice",
          "title_cn": "Dispense Justice",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Dispense Justice during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Dispense Justice】战术增益。"
        },
        {
          "id": "exaction-squad-terminal-decree",
          "title": "Terminal Decree",
          "title_cn": "Terminal Decree",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Terminal Decree during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Terminal Decree】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "exaction-squad-long-arm-of-the-emperor-s-law",
          "title": "Long Arm of the Emperor's Law",
          "title_cn": "Long Arm of the Emperor's Law",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Long Arm of the Emperor's Law.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Long Arm of the Emperor's Law】。"
        },
        {
          "id": "exaction-squad-exact-punishment",
          "title": "Exact Punishment",
          "title_cn": "Exact Punishment",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Exact Punishment.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Exact Punishment】。"
        },
        {
          "id": "exaction-squad-brutal-backup",
          "title": "Brutal Backup",
          "title_cn": "Brutal Backup",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Brutal Backup.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Brutal Backup】。"
        },
        {
          "id": "exaction-squad-execution-order",
          "title": "Execution Order",
          "title_cn": "Execution Order",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Execution Order.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Execution Order】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "exaction-squad-arbites-proctor-exactant",
        "name": "ARBITES PROCTOR-EXACTANT",
        "nameCn": "ARBITES PROCTOR-EXACTANT",
        "apl": 2,
        "move": "6\"",
        "save": "4+ (3+ with Assault Shield)",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "- Combat shotgun (close range): Atk 4 | Hit 2+ | Dmg 4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Range 6\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "exaction-squad-arbites-chirurgant",
        "name": "ARBITES CHIRURGANT",
        "nameCn": "ARBITES CHIRURGANT",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Combat shotgun (close range): Atk 4 | Hit 3+ | Dmg 4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Range 6\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "exaction-squad-arbites-leashmaster",
        "name": "ARBITES LEASHMASTER",
        "nameCn": "ARBITES LEASHMASTER",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Combat shotgun (close range): Atk 4 | Hit 3+ | Dmg 4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Range 6\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "exaction-squad-r-vr-cyber-mastiff",
        "name": "R-VR CYBER-MASTIFF",
        "nameCn": "R-VR CYBER-MASTIFF",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Mechanical bite: Atk 4 | Hit 4+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5 | WR: Lethal 5+",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "exaction-squad-arbites-castigator",
        "name": "ARBITES CASTIGATOR",
        "nameCn": "ARBITES CASTIGATOR",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Combat shotgun (close range): Atk 4 | Hit 3+ | Dmg 4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Range 6\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "exaction-squad-arbites-gunner",
        "name": "ARBITES GUNNER",
        "nameCn": "ARBITES GUNNER",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Grenade launcher: Atk 5 | Hit 4+ | Dmg 4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5 | WR: Piercing 1",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "exaction-squad-arbites-malocator",
        "name": "ARBITES MALOCATOR",
        "nameCn": "ARBITES MALOCATOR",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Combat shotgun (close range): Atk 4 | Hit 3+ | Dmg 4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Range 6\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "exaction-squad-arbites-marksman",
        "name": "ARBITES MARKSMAN",
        "nameCn": "ARBITES MARKSMAN",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Executioner shotgun (concealed): Atk 4 | Hit 2+ | Dmg 4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "0 | WR: Devastating 4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Heavy",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Silent",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Concealed Position",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "exaction-squad-arbites-revelatum",
        "name": "ARBITES REVELATUM",
        "nameCn": "ARBITES REVELATUM",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Scoped shotpistol (short range): Atk 4 | Hit 3+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Lethal 5+",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "exaction-squad-arbites-subductor",
        "name": "ARBITES SUBDUCTOR",
        "nameCn": "ARBITES SUBDUCTOR",
        "apl": 2,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Shotpistol: Atk 4 | Hit 4+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "exaction-squad-arbites-vigilant",
        "name": "ARBITES VIGILANT",
        "nameCn": "ARBITES VIGILANT",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Combat shotgun (close range): Atk 4 | Hit 3+ | Dmg 4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Range 6\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "exaction-squad-arbites-vox-signifier",
        "name": "ARBITES VOX-SIGNIFIER",
        "nameCn": "ARBITES VOX-SIGNIFIER",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Combat shotgun (close range): Atk 4 | Hit 3+ | Dmg 4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Range 6\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "exodite-dragon-masters": {
    "slug": "exodite-dragon-masters",
    "title_en": "Exodite Dragon Masters",
    "title_cn": "蛮荒艾达驯龙大师",
    "archetypes": [
      "RECON",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Drakesteed Agility",
        "title_cn": "Drakesteed Agility",
        "description": "Mounted operatives cannot Charge, Dash, Fall Back, or Reposition. They perform `Sprint` (0 AP, straight line up to 9\" forwards / 3\" back, pivot 45°) and `Turn` (1 AP, pivot up to 45°).",
        "description_cn": "Mounted operatives cannot Charge, Dash, Fall Back, or Reposition. They perform `Sprint` (0 AP, straight line up to 9\" forwards / 3\" back, pivot 45°) and `Turn` (1 AP, pivot up to 45°)."
      },
      {
        "title": "Draconic Cavalry Tactics",
        "title_cn": "Draconic Cavalry Tactics",
        "description": "Mounted operatives activate TWICE per turning point! Drakolithes set up normally; mounted operatives start in reserve at the killzone edge.",
        "description_cn": "Mounted operatives activate TWICE per turning point! Drakolithes set up normally; mounted operatives start in reserve at the killzone edge."
      },
      {
        "title": "Mercurial Speed",
        "title_cn": "Mercurial Speed",
        "description": "Speed tiers (`SPEED 3-`, `SPEED 4+`, `SPEED 7+`) providing automatic normal or critical defence retention!",
        "description_cn": "Speed tiers (`SPEED 3-`, `SPEED 4+`, `SPEED 7+`) providing automatic normal or critical defence retention!"
      }
    ],
    "faction_resources": [
      {
        "name": "Speed Tier",
        "name_cn": "迅捷骑行档位",
        "description": "Draconic mounts momentum level (Tier 0 to 3) enhancing charging impacts and evasive saves.",
        "description_cn": "恐龙坐骑冲锋蓄积的动能档位（0至3档），提升冲击贯穿与闪避防御。",
        "min": 0,
        "max": 3,
        "start": 0
      },
      {
        "name": "Sprint Gauge",
        "name_cn": "疾驰量表 (寸)",
        "description": "Accumulated galloping movement distance allowing rapid repositioning.",
        "description_cn": "本转折点累计的骑乘狂奔距离，用于触发特殊龙息与践踏动作。",
        "min": 0,
        "max": 12,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "exodite-dragon-masters-wind-swift-precision",
          "title": "Wind-Swift Precision",
          "title_cn": "Wind-Swift Precision",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Wind-Swift Precision during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Wind-Swift Precision】战术增益。"
        },
        {
          "id": "exodite-dragon-masters-draconic-fury",
          "title": "Draconic Fury",
          "title_cn": "Draconic Fury",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Draconic Fury during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Draconic Fury】战术增益。"
        },
        {
          "id": "exodite-dragon-masters-sinuous-flux",
          "title": "Sinuous Flux",
          "title_cn": "Sinuous Flux",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Sinuous Flux during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Sinuous Flux】战术增益。"
        },
        {
          "id": "exodite-dragon-masters-ride-them-down",
          "title": "Ride Them Down",
          "title_cn": "Ride Them Down",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Ride Them Down during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Ride Them Down】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "exodite-dragon-masters-survivalist-spirit",
          "title": "Survivalist Spirit",
          "title_cn": "Survivalist Spirit",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Survivalist Spirit.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Survivalist Spirit】。"
        },
        {
          "id": "exodite-dragon-masters-leap",
          "title": "Leap",
          "title_cn": "Leap",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Leap.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Leap】。"
        },
        {
          "id": "exodite-dragon-masters-feral-hunger",
          "title": "Feral Hunger",
          "title_cn": "Feral Hunger",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Feral Hunger.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Feral Hunger】。"
        },
        {
          "id": "exodite-dragon-masters-riding-mastery",
          "title": "Riding Mastery",
          "title_cn": "Riding Mastery",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Riding Mastery.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Riding Mastery】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "exodite-dragon-masters-drakolithe",
        "name": "DRAKOLITHE",
        "nameCn": "DRAKOLITHE",
        "apl": 2,
        "move": "8\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "exodite-dragon-masters-dragon-master-clanblade",
        "name": "Dragon Master Clanblade",
        "nameCn": "Dragon Master Clanblade",
        "apl": 4,
        "move": "12\"",
        "save": "3+",
        "maxWounds": 24,
        "weapons": [
          {
            "name": "Solar carbine",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/3",
            "rules": "Devastating 1"
          },
          {
            "name": "Drakesteed fangs & talons",
            "atk": 6,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "Brutal"
          },
          {
            "name": "Moonblades",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "Lethal 5+"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "exodite-dragon-masters-dragon-master-leystalker",
        "name": "Dragon Master Leystalker",
        "nameCn": "Dragon Master Leystalker",
        "apl": 4,
        "move": "12\"",
        "save": "3+",
        "maxWounds": 24,
        "weapons": [
          {
            "name": "Long rifle (mobile)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/3",
            "rules": "Devastating 1"
          },
          {
            "name": "Long rifle (stationary)",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Devastating 3, Aimed"
          },
          {
            "name": "Drakesteed fangs & talons",
            "atk": 6,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "Brutal"
          },
          {
            "name": "Hunting blade",
            "atk": 3,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "Lethal 5+"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "exodite-dragon-masters-dragon-master-stonesinger",
        "name": "Dragon Master Stonesinger",
        "nameCn": "Dragon Master Stonesinger",
        "apl": 4,
        "move": "12\"",
        "save": "3+",
        "maxWounds": 24,
        "weapons": [
          {
            "name": "Solar carbine",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/3",
            "rules": "Devastating 1"
          },
          {
            "name": "Venomcrest spit",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\", Severe, Torrent 2\""
          },
          {
            "name": "Drakesteed fangs & talons",
            "atk": 6,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "Brutal"
          },
          {
            "name": "Stone stave",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "PSYCHIC, Lethal 5+, Shock, Stun"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "farstalker-kinband": {
    "slug": "farstalker-kinband",
    "title_en": "Farstalker Kinband",
    "title_cn": "远行者猎族",
    "archetypes": [
      "RECON",
      "INFILTRATION"
    ],
    "faction_rules": [
      {
        "title": "Farstalkers",
        "title_cn": "Farstalkers",
        "description": "At the start of the first turning point, before operatives are activated, up to D3+1 friendly operatives can change their order.",
        "description_cn": "At the start of the first turning point, before operatives are activated, up to D3+1 friendly operatives can change their order."
      },
      {
        "title": "Rogues",
        "title_cn": "Rogues",
        "description": "Stealth and hunting instinct modifiers in light and dense terrain.",
        "description_cn": "Stealth and hunting instinct modifiers in light and dense terrain."
      },
      {
        "title": "Pech'ra / Bird",
        "title_cn": "Pech'ra / Bird",
        "description": "Vision and Spotter assistance from the Tracker's pet.",
        "description_cn": "Vision and Spotter assistance from the Tracker's pet."
      }
    ],
    "faction_resources": [
      {
        "name": "Prey Target",
        "name_cn": "猎杀宣告目标",
        "description": "Designated enemy prey operative hunted by the kinband for rerolls and lethal criticals.",
        "description_cn": "猎族领袖在战略阶段宣告的头号猎杀目标，全队对其进攻获得重掷与致命加成。",
        "min": 0,
        "max": 1,
        "start": 1
      },
      {
        "name": "Pech'ra Scout",
        "name_cn": "佩奇拉猎鹰侦察",
        "description": "Kroot hunting bird denying enemy cover and revealing hidden targets.",
        "description_cn": "克鲁特猎鹰在空中盘旋侦察，剥夺敌方掩护并标记阴影中的潜伏者。",
        "min": 0,
        "max": 1,
        "start": 1
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "farstalker-kinband-cut-throats",
          "title": "Cut-Throats",
          "title_cn": "Cut-Throats",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Cut-Throats during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Cut-Throats】战术增益。"
        },
        {
          "id": "farstalker-kinband-rogue",
          "title": "Rogue",
          "title_cn": "Rogue",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Rogue during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Rogue】战术增益。"
        },
        {
          "id": "farstalker-kinband-prey",
          "title": "Prey",
          "title_cn": "Prey",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Prey during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Prey】战术增益。"
        },
        {
          "id": "farstalker-kinband-bound",
          "title": "Bound",
          "title_cn": "Bound",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Bound during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Bound】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "farstalker-kinband-savage-ambush",
          "title": "Savage Ambush",
          "title_cn": "Savage Ambush",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Savage Ambush.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Savage Ambush】。"
        },
        {
          "id": "farstalker-kinband-slip-away",
          "title": "Slip Away",
          "title_cn": "Slip Away",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Slip Away.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Slip Away】。"
        },
        {
          "id": "farstalker-kinband-poach",
          "title": "Poach",
          "title_cn": "Poach",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Poach.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Poach】。"
        },
        {
          "id": "farstalker-kinband-vengeance-for-the-kinband",
          "title": "Vengeance for the Kinband",
          "title_cn": "Vengeance for the Kinband",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Vengeance for the Kinband.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Vengeance for the Kinband】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "farstalker-kinband-猎手掮客",
        "name": "猎手掮客",
        "nameCn": "猎手掮客 (Kroot Kill-broker)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 9,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "farstalker-kinband-弓猎手",
        "name": "弓猎手",
        "nameCn": "弓猎手 (Bow-hunter)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "farstalker-kinband-冷血猎手",
        "name": "冷血猎手",
        "nameCn": "冷血猎手 (Cold-blood)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 9,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "farstalker-kinband-切皮剥刃手",
        "name": "切皮剥刃手",
        "nameCn": "切皮剥刃手 (Cut-skin)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "farstalker-kinband-重型枪手",
        "name": "重型枪手",
        "nameCn": "重型枪手 (Heavy Gunner)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "farstalker-kinband-克鲁特猎犬",
        "name": "克鲁特猎犬",
        "nameCn": "克鲁特猎犬 (Kroot Hound)",
        "apl": 2,
        "move": "8\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "farstalker-kinband-长距射手",
        "name": "长距射手",
        "nameCn": "长距射手 (Long-sight)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "farstalker-kinband-手枪决斗者",
        "name": "手枪决斗者",
        "nameCn": "手枪决斗者 (Pistolier)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "farstalker-kinband-潜行伏击手",
        "name": "潜行伏击手",
        "nameCn": "潜行伏击手 (Stalker)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "farstalker-kinband-追踪向导",
        "name": "追踪向导",
        "nameCn": "追踪向导 (Tracker)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "farstalker-kinband-克鲁特战士",
        "name": "克鲁特战士",
        "nameCn": "克鲁特战士 (Kroot Warrior)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "fellgor-ravagers": {
    "slug": "fellgor-ravagers",
    "title_en": "Fellgor Ravagers",
    "title_cn": "凶暴野兽人掠夺者",
    "archetypes": [
      "SEEK & DESTROY",
      "INFILTRATION"
    ],
    "faction_rules": [
      {
        "title": ": FRENZY",
        "title_cn": ": FRENZY",
        "description": "Fellgor Ravagers channel their pain into an animalistic frenzy, dismissing wounds and bursting with aggression.\nWhenever a friendly FELLGOR RAVAGER operative that doesn't have one of your Frenzy tokens would be incapacitated during the battle, it's not incapacitated and it gains one of your Frenzy tokens. All remaining attack dice are discarded (including yours if this operative is fighting or retaliating). If it has a Conceal order, change it to Engage.\nWhenever a friendly FELLGOR RAVAGER operative has one of your Frenzy tokens:\n- It's only incapacitated as detailed below.\n- It cannot have a Conceal order.\n- It's injured.\n- It cannot perform the Pick Up Marker, unique (excluding Sweeping Blow, see VANDAL) or mission actions (excluding Operate Hatch).\n- For the purpose of determining control of markers and areas of the killzone, treat its APL stat as 1. This takes precedence over any stat changes.\nA friendly FELLGOR RAVAGER operative that has one of your Frenzy tokens is incapacitated when one of the following is met:\n- Its activation or counteraction ends.\n- An enemy operative is fighting against or retaliating against it and your opponent strikes with a critical success.\n- An enemy operative is fighting against or retaliating against it and your opponent strikes it for a second time with a normal success. Note this can be strikes from two different Fight actions.\n- An enemy operative is shooting it and Critical Dmg is inflicted on it.\n- An enemy operative is shooting it and Normal Dmg from two or more attack dice is inflicted on it.\n- The battle ends (resolve this before any victory conditions that resolve at the end of the battle).\nYour opponent treats a FELLGOR RAVAGER operative as being incapacitated (instead of when it would be incapacitated normally) when it gains one of your Frenzy tokens for the purposes of scoring VPs (e.g. kill op) and faction rules that require it to be incapacitated (e.g. HAND OF THE ARCHON Power From Pain, CHAOS CULT Mutation, etc.).\n---",
        "description_cn": "Fellgor Ravagers channel their pain into an animalistic frenzy, dismissing wounds and bursting with aggression.\nWhenever a friendly FELLGOR RAVAGER operative that doesn't have one of your Frenzy tokens would be incapacitated during the battle, it's not incapacitated and it gains one of your Frenzy tokens. All remaining attack dice are discarded (including yours if this operative is fighting or retaliating). If it has a Conceal order, change it to Engage.\nWhenever a friendly FELLGOR RAVAGER operative has one of your Frenzy tokens:\n- It's only incapacitated as detailed below.\n- It cannot have a Conceal order.\n- It's injured.\n- It cannot perform the Pick Up Marker, unique (excluding Sweeping Blow, see VANDAL) or mission actions (excluding Operate Hatch).\n- For the purpose of determining control of markers and areas of the killzone, treat its APL stat as 1. This takes precedence over any stat changes.\nA friendly FELLGOR RAVAGER operative that has one of your Frenzy tokens is incapacitated when one of the following is met:\n- Its activation or counteraction ends.\n- An enemy operative is fighting against or retaliating against it and your opponent strikes with a critical success.\n- An enemy operative is fighting against or retaliating against it and your opponent strikes it for a second time with a normal success. Note this can be strikes from two different Fight actions.\n- An enemy operative is shooting it and Critical Dmg is inflicted on it.\n- An enemy operative is shooting it and Normal Dmg from two or more attack dice is inflicted on it.\n- The battle ends (resolve this before any victory conditions that resolve at the end of the battle).\nYour opponent treats a FELLGOR RAVAGER operative as being incapacitated (instead of when it would be incapacitated normally) when it gains one of your Frenzy tokens for the purposes of scoring VPs (e.g. kill op) and faction rules that require it to be incapacitated (e.g. HAND OF THE ARCHON Power From Pain, CHAOS CULT Mutation, etc.).\n---"
      }
    ],
    "faction_resources": [
      {
        "name": "Frenzy Tokens",
        "name_cn": "狂暴不屈指示物",
        "description": "Operatives reduced to 0 wounds enter Frenzy status, fighting on with relentless fury until next activation.",
        "description_cn": "耐伤归0时进入狂暴状态继续作战的野兽人指示物数量。",
        "min": 0,
        "max": 10,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "fellgor-ravagers-violent-temperament",
          "title": "Violent Temperament",
          "title_cn": "Violent Temperament",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Violent Temperament during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Violent Temperament】战术增益。"
        },
        {
          "id": "fellgor-ravagers-ambush",
          "title": "Ambush",
          "title_cn": "Ambush",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Ambush during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Ambush】战术增益。"
        },
        {
          "id": "fellgor-ravagers-pelting-firepower",
          "title": "Pelting Firepower",
          "title_cn": "Pelting Firepower",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Pelting Firepower during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Pelting Firepower】战术增益。"
        },
        {
          "id": "fellgor-ravagers-reckless-determination",
          "title": "Reckless Determination",
          "title_cn": "Reckless Determination",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Reckless Determination during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Reckless Determination】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "fellgor-ravagers-ruthless-rampage",
          "title": "Ruthless Rampage",
          "title_cn": "Ruthless Rampage",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Ruthless Rampage.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Ruthless Rampage】。"
        },
        {
          "id": "fellgor-ravagers-wild-rage",
          "title": "Wild Rage",
          "title_cn": "Wild Rage",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Wild Rage.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Wild Rage】。"
        },
        {
          "id": "fellgor-ravagers-animalistic-fury",
          "title": "Animalistic Fury",
          "title_cn": "Animalistic Fury",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Animalistic Fury.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Animalistic Fury】。"
        },
        {
          "id": "fellgor-ravagers-bloodsense",
          "title": "Bloodsense",
          "title_cn": "Bloodsense",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Bloodsense.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Bloodsense】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "fellgor-ravagers-fellgor-ironhorn",
        "name": "FELLGOR IRONHORN",
        "nameCn": "FELLGOR IRONHORN",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 11,
        "weapons": [
          {
            "name": "- Corrupted pistol: Atk 4 | Hit 4+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Rending",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "fellgor-ravagers-fellgor-deathknell",
        "name": "FELLGOR DEATHKNELL",
        "nameCn": "FELLGOR DEATHKNELL",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "- Autopistol: Atk 4 | Hit 4+ | Dmg 2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "fellgor-ravagers-fellgor-fluxbray",
        "name": "FELLGOR FLUXBRAY",
        "nameCn": "FELLGOR FLUXBRAY",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "- Triple cleavers: Atk 4 | Hit 3+ | Dmg 4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5 | WR: Ceaseless",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "fellgor-ravagers-fellgor-gnarlscar",
        "name": "FELLGOR GNARLSCAR",
        "nameCn": "FELLGOR GNARLSCAR",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "- Autopistol: Atk 4 | Hit 4+ | Dmg 2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "fellgor-ravagers-fellgor-gorehorn",
        "name": "FELLGOR GOREHORN",
        "nameCn": "FELLGOR GOREHORN",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "- Autopistol: Atk 4 | Hit 4+ | Dmg 2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "fellgor-ravagers-fellgor-herd-goad",
        "name": "FELLGOR HERD-GOAD",
        "nameCn": "FELLGOR HERD-GOAD",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "- Autopistol: Atk 4 | Hit 4+ | Dmg 2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "fellgor-ravagers-fellgor-mangler",
        "name": "FELLGOR MANGLER",
        "nameCn": "FELLGOR MANGLER",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "- Vicious claws: Atk 4 | Hit 4+ | Dmg 4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "6 | WR: Ceaseless",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Tactual Hunter",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "fellgor-ravagers-fellgor-shaman",
        "name": "FELLGOR SHAMAN",
        "nameCn": "FELLGOR SHAMAN",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "- Autopistol: Atk 4 | Hit 4+ | Dmg 2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "fellgor-ravagers-fellgor-toxhorn",
        "name": "FELLGOR TOXHORN",
        "nameCn": "FELLGOR TOXHORN",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "- Autopistol: Atk 4 | Hit 4+ | Dmg 2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "fellgor-ravagers-fellgor-vandal",
        "name": "FELLGOR VANDAL",
        "nameCn": "FELLGOR VANDAL",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "- Mancrusher: Atk 4 | Hit 4+ | Dmg 5",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5 | WR: Brutal",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Vicious Blows",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "fellgor-ravagers-fellgor-warrior",
        "name": "FELLGOR WARRIOR",
        "nameCn": "FELLGOR WARRIOR",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "- Autopistol: Atk 4 | Hit 4+ | Dmg 2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "gellerpox-infected": {
    "slug": "gellerpox-infected",
    "title_en": "Gellerpox Infected",
    "title_cn": "盖勒痘疫感染者",
    "archetypes": [
      "SECURITY",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Techno-Curse",
        "title_cn": "Techno-Curse",
        "description": "Select 1 Techno-Curse at the start of battle:",
        "description_cn": "Select 1 Techno-Curse at the start of battle:"
      },
      {
        "title": "Barrelwarp",
        "title_cn": "Barrelwarp",
        "description": "-1 Atk stat to enemy ranged weapons within aura range (2\", or 3\" from Glitchling).",
        "description_cn": "-1 Atk stat to enemy ranged weapons within aura range (2\", or 3\" from Glitchling)."
      },
      {
        "title": "Screaming Rustspikes",
        "title_cn": "Screaming Rustspikes",
        "description": "1 damage to enemy who discards fail attack dice against friendly Gellerpox in melee.",
        "description_cn": "1 damage to enemy who discards fail attack dice against friendly Gellerpox in melee."
      },
      {
        "title": "Viral Vox-static",
        "title_cn": "Viral Vox-static",
        "description": "Enemy within aura (3\", or 4\" from Glitchling) cannot have APL increased.",
        "description_cn": "Enemy within aura (3\", or 4\" from Glitchling) cannot have APL increased."
      },
      {
        "title": "Nightmare Hulks",
        "title_cn": "Nightmare Hulks",
        "description": "3 APL monsters that cannot use Light terrain for cover; Pick Up Marker / mission actions cost +1 AP.",
        "description_cn": "3 APL monsters that cannot use Light terrain for cover; Pick Up Marker / mission actions cost +1 AP."
      },
      {
        "title": "Revoltingly Resilient",
        "title_cn": "Revoltingly Resilient",
        "description": "On damage of 3+, roll D6: on 4+, reduce damage by 1.",
        "description_cn": "On damage of 3+, roll D6: on 4+, reduce damage by 1."
      },
      {
        "title": "Mutoid Vermin",
        "title_cn": "Mutoid Vermin",
        "description": "Little pests that cannot contest objectives and cannot perform actions other than Charge, Dash, Fall Back, Fight, Reposition, Shoot.",
        "description_cn": "Little pests that cannot contest objectives and cannot perform actions other than Charge, Dash, Fall Back, Fight, Reposition, Shoot."
      }
    ],
    "faction_resources": [
      {
        "name": "Techno-Curse Tokens",
        "name_cn": "机械诅咒疫病",
        "description": "Virulent machine plagues afflicting nearby enemy weapons and movement.",
        "description_cn": "感染并腐化临近敌方特工枪械构件与机械机能的纳垢机械疫病。",
        "min": 0,
        "max": 10,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "gellerpox-infected-plagueridden-determination",
          "title": "Plagueridden Determination",
          "title_cn": "Plagueridden Determination",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Plagueridden Determination during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Plagueridden Determination】战术增益。"
        },
        {
          "id": "gellerpox-infected-blessings-of-infection",
          "title": "Blessings of Infection",
          "title_cn": "Blessings of Infection",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Blessings of Infection during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Blessings of Infection】战术增益。"
        },
        {
          "id": "gellerpox-infected-drawn-to-the-hum",
          "title": "Drawn to the Hum",
          "title_cn": "Drawn to the Hum",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Drawn to the Hum during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Drawn to the Hum】战术增益。"
        },
        {
          "id": "gellerpox-infected-rust-emanations",
          "title": "Rust Emanations",
          "title_cn": "Rust Emanations",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Rust Emanations during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Rust Emanations】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "gellerpox-infected-revolting-technology",
          "title": "Revolting Technology",
          "title_cn": "Revolting Technology",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Revolting Technology.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Revolting Technology】。"
        },
        {
          "id": "gellerpox-infected-barge",
          "title": "Barge",
          "title_cn": "Barge",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Barge.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Barge】。"
        },
        {
          "id": "gellerpox-infected-putrescent-demise",
          "title": "Putrescent Demise",
          "title_cn": "Putrescent Demise",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Putrescent Demise.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Putrescent Demise】。"
        },
        {
          "id": "gellerpox-infected-frightening-onslaught",
          "title": "Frightening Onslaught",
          "title_cn": "Frightening Onslaught",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Frightening Onslaught.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Frightening Onslaught】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "gellerpox-infected-vulgrar-thrice-cursed",
        "name": "VULGRAR THRICE-CURSED",
        "nameCn": "VULGRAR THRICE-CURSED",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 1,
        "weapons": [
          {
            "name": "Pyregut (standard)",
            "atk": 5,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "-"
          },
          {
            "name": "Pyregut (deluge)",
            "atk": 5,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "gellerpox-infected-bloatspawn",
        "name": "BLOATSPAWN",
        "nameCn": "BLOATSPAWN",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 0,
        "weapons": [
          {
            "name": "Mutant tentacles",
            "atk": 5,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Mutant claw & tentacles (slashing)",
            "atk": 6,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Mutant claw & tentacles (swiping)",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "gellerpox-infected-fleshscreamer",
        "name": "FLESHSCREAMER",
        "nameCn": "FLESHSCREAMER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 0,
        "weapons": [
          {
            "name": "Mutant fist and cleaver (lopping blow)",
            "atk": 1,
            "hit": "3+",
            "dmg": "8/9",
            "rules": "-"
          },
          {
            "name": "Mutant fist and cleaver (slashing)",
            "atk": 5,
            "hit": "4+",
            "dmg": "5/6",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "gellerpox-infected-lumberghast",
        "name": "LUMBERGHAST",
        "nameCn": "LUMBERGHAST",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 0,
        "weapons": [
          {
            "name": "Mutant claw",
            "atk": 4,
            "hit": "4+",
            "dmg": "6/7",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "gellerpox-infected-mutant",
        "name": "MUTANT",
        "nameCn": "MUTANT",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Frag grenade",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/4",
            "rules": "-"
          },
          {
            "name": "Heavy axe",
            "atk": 3,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "gellerpox-infected-glitchling",
        "name": "GLITCHLING",
        "nameCn": "GLITCHLING",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 3,
        "weapons": [
          {
            "name": "Diseased effluence",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/2",
            "rules": "-"
          },
          {
            "name": "Diseased nippers",
            "atk": 3,
            "hit": "4+",
            "dmg": "1/2",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "gellerpox-infected-cursemite",
        "name": "CURSEMITE",
        "nameCn": "CURSEMITE",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 2,
        "weapons": [
          {
            "name": "Bloodsucking proboscis",
            "atk": 2,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "gellerpox-infected-eyestinger-swarm",
        "name": "EYESTINGER SWARM",
        "nameCn": "EYESTINGER SWARM",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 2,
        "weapons": [
          {
            "name": "Swarm",
            "atk": 5,
            "hit": "6+",
            "dmg": "0/0",
            "rules": "-"
          },
          {
            "name": "Sting",
            "atk": 5,
            "hit": "5+",
            "dmg": "1/2",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "gellerpox-infected-sludge-grub",
        "name": "SLUDGE-GRUB",
        "nameCn": "SLUDGE-GRUB",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 2,
        "weapons": [
          {
            "name": "Acid spit",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/2",
            "rules": "-"
          },
          {
            "name": "Fanged maw",
            "atk": 2,
            "hit": "4+",
            "dmg": "1/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "goremongers": {
    "slug": "goremongers",
    "title_en": "Goremongers",
    "title_cn": "嗜血屠戮者",
    "archetypes": [
      "SEEK & DESTROY",
      "INFILTRATION"
    ],
    "faction_rules": [
      {
        "title": "Runes of Khorne",
        "title_cn": "Runes of Khorne",
        "description": "Friendly operatives cannot lose more than 8 wounds per single Shoot action.",
        "description_cn": "Friendly operatives cannot lose more than 8 wounds per single Shoot action."
      },
      {
        "title": "Gore Tanks",
        "title_cn": "Gore Tanks",
        "description": "Each operative has a Gore Tank with 3 levels: `Full`, `Half`, `Empty`. Starts battle at `Half`. Increases level when incapacitating an operative within control range or visible within 2\". Decreases level to trigger one of 6 `Sanguavitae` powers: 1. *Rejuvenate*: Regain D3+1 wounds. 2. *Mania*: +1 APL. 3. *Fury*: Two Fight actions, second is free. 4. *Rake*: Inflict D3 damage on enemy within control range after Charge. 5. *Surge*: +1\" Move stat. 6. *Rage*: +1 Atk stat to melee weapons.",
        "description_cn": "Each operative has a Gore Tank with 3 levels: `Full`, `Half`, `Empty`. Starts battle at `Half`. Increases level when incapacitating an operative within control range or visible within 2\". Decreases level to trigger one of 6 `Sanguavitae` powers: 1. *Rejuvenate*: Regain D3+1 wounds. 2. *Mania*: +1 APL. 3. *Fury*: Two Fight actions, second is free. 4. *Rake*: Inflict D3 damage on enemy within control range after Charge. 5. *Surge*: +1\" Move stat. 6. *Rage*: +1 Atk stat to melee weapons."
      }
    ],
    "faction_resources": [
      {
        "name": "Gore / Apotheosis Tokens",
        "name_cn": "鲜血升华点数",
        "description": "Tokens harvested from slain foes and spilled blood to fuel frenzied mutations.",
        "description_cn": "从受害者体内收割的鲜血精华，用于在战斗中强化肢体变异与狂热冲锋。",
        "min": 0,
        "max": 10,
        "start": 0
      },
      {
        "name": "Cadaver Markers",
        "name_cn": "残骸尸堆标记",
        "description": "Flesh markers placed where foes fell, serving as totems for gory regeneration.",
        "description_cn": "杀戮区敌兵倒地处留下的残骸标记，供屠戮者进行饮血恢复与狂暴献祭。",
        "min": 0,
        "max": 4,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "goremongers-enhanced-violence",
          "title": "Enhanced Violence",
          "title_cn": "Enhanced Violence",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Enhanced Violence during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Enhanced Violence】战术增益。"
        },
        {
          "id": "goremongers-augmented-endurance",
          "title": "Augmented Endurance",
          "title_cn": "Augmented Endurance",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Augmented Endurance during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Augmented Endurance】战术增益。"
        },
        {
          "id": "goremongers-gory-tenacity",
          "title": "Gory Tenacity",
          "title_cn": "Gory Tenacity",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Gory Tenacity during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Gory Tenacity】战术增益。"
        },
        {
          "id": "goremongers-hunt-for-blood",
          "title": "Hunt for Blood",
          "title_cn": "Hunt for Blood",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Hunt for Blood during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Hunt for Blood】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "goremongers-unbridled-aggression",
          "title": "Unbridled Aggression",
          "title_cn": "Unbridled Aggression",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Unbridled Aggression.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Unbridled Aggression】。"
        },
        {
          "id": "goremongers-gorethirst",
          "title": "Gorethirst",
          "title_cn": "Gorethirst",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Gorethirst.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Gorethirst】。"
        },
        {
          "id": "goremongers-destructive-demise",
          "title": "Destructive Demise",
          "title_cn": "Destructive Demise",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Destructive Demise.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Destructive Demise】。"
        },
        {
          "id": "goremongers-lacerate-flesh",
          "title": "Lacerate Flesh",
          "title_cn": "Lacerate Flesh",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Lacerate Flesh.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Lacerate Flesh】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "goremongers-goremonger-blood-herald",
        "name": "GOREMONGER BLOOD HERALD",
        "nameCn": "GOREMONGER BLOOD HERALD",
        "apl": 2,
        "move": "7\"",
        "save": "5+",
        "maxWounds": 11,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "goremongers-goremonger-aspirant",
        "name": "GOREMONGER ASPIRANT",
        "nameCn": "GOREMONGER ASPIRANT",
        "apl": 2,
        "move": "7\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "goremongers-goremonger-bloodtaker",
        "name": "GOREMONGER BLOODTAKER",
        "nameCn": "GOREMONGER BLOODTAKER",
        "apl": 2,
        "move": "7\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "goremongers-goremonger-impaler",
        "name": "GOREMONGER IMPALER",
        "nameCn": "GOREMONGER IMPALER",
        "apl": 2,
        "move": "7\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "goremongers-goremonger-inciter",
        "name": "Goremonger Inciter",
        "nameCn": "Goremonger Inciter (Front)",
        "apl": 2,
        "move": "7\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "goremongers-goremonger-skullclaimer",
        "name": "Goremonger Skullclaimer",
        "nameCn": "Goremonger Skullclaimer",
        "apl": 2,
        "move": "7\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "goremongers-goremonger-stalker",
        "name": "Goremonger Stalker",
        "nameCn": "Goremonger Stalker",
        "apl": 2,
        "move": "7\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "hand-of-the-archon": {
    "slug": "hand-of-the-archon",
    "title_en": "Hand of the Archon",
    "title_cn": "执政官之手",
    "archetypes": [
      "INFILTRATION",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Power from Pain",
        "title_cn": "Power from Pain",
        "description": "Operatives gain a `Pain token` when an enemy operative is injured during its action (+1 token) or incapacitated (+1 token, or +2 tokens if enemy Wounds stat was 12+). Operatives can spend Pain tokens for `Invigorations`: Dark Animus*: +1 APL until start of next activation. Accelerated Rejuvenation*: Regain D3+1 wounds. Vitalised Surge*: Free Dash action immediately upon kill. Stimulated Senses*: Re-roll dice results of one result.",
        "description_cn": "Operatives gain a `Pain token` when an enemy operative is injured during its action (+1 token) or incapacitated (+1 token, or +2 tokens if enemy Wounds stat was 12+). Operatives can spend Pain tokens for `Invigorations`: Dark Animus*: +1 APL until start of next activation. Accelerated Rejuvenation*: Regain D3+1 wounds. Vitalised Surge*: Free Dash action immediately upon kill. Stimulated Senses*: Re-roll dice results of one result."
      },
      {
        "title": "Rifles",
        "title_cn": "Rifles",
        "description": "Splinter rifle has `Accurate 1` if operative has not Charged, Fallen Back, or Repositioned that activation.",
        "description_cn": "Splinter rifle has `Accurate 1` if operative has not Charged, Fallen Back, or Repositioned that activation."
      }
    ],
    "faction_resources": [
      {
        "name": "Pain Tokens Pool",
        "name_cn": "痛苦指示物池",
        "description": "Tokens gained from incapacitating foes, spent for free dashes, rerolls, and feel-no-pain.",
        "description_cn": "虐杀敌方特工积攒的痛苦精华指示物，用于免费疾跑、重掷与规避伤害。",
        "min": 0,
        "max": 10,
        "start": 0
      },
      {
        "name": "Invigoration Uses",
        "name_cn": "折磨狂喜生效数",
        "description": "Active combat stimms and agony delights surging through Archon operatives.",
        "description_cn": "当前转折点被痛苦滋养、处于亢奋狂喜状态的黑暗灵族特工数。",
        "min": 0,
        "max": 6,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "hand-of-the-archon-blade-artists",
          "title": "Blade Artists",
          "title_cn": "Blade Artists",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Blade Artists during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Blade Artists】战术增益。"
        },
        {
          "id": "hand-of-the-archon-merciless-sadists",
          "title": "Merciless Sadists",
          "title_cn": "Merciless Sadists",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Merciless Sadists during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Merciless Sadists】战术增益。"
        },
        {
          "id": "hand-of-the-archon-from-darkness-death",
          "title": "From Darkness, Death",
          "title_cn": "From Darkness, Death",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from From Darkness, Death during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【From Darkness, Death】战术增益。"
        },
        {
          "id": "hand-of-the-archon-denizens-of-night",
          "title": "Denizens of Night",
          "title_cn": "Denizens of Night",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Denizens of Night during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Denizens of Night】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "hand-of-the-archon-cruel-deception",
          "title": "Cruel Deception",
          "title_cn": "Cruel Deception",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Cruel Deception.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Cruel Deception】。"
        },
        {
          "id": "hand-of-the-archon-devious-scheme",
          "title": "Devious Scheme",
          "title_cn": "Devious Scheme",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Devious Scheme.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Devious Scheme】。"
        },
        {
          "id": "hand-of-the-archon-heinous-arrogance",
          "title": "Heinous Arrogance",
          "title_cn": "Heinous Arrogance",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Heinous Arrogance.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Heinous Arrogance】。"
        },
        {
          "id": "hand-of-the-archon-prey-on-the-wounded",
          "title": "Prey on the Wounded",
          "title_cn": "Prey on the Wounded",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Prey on the Wounded.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Prey on the Wounded】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "hand-of-the-archon-执政官近侍",
        "name": "执政官近侍",
        "nameCn": "执政官近侍 (Kabalite Archsybarite)",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 9,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hand-of-the-archon-阴谋团特工",
        "name": "阴谋团特工",
        "nameCn": "阴谋团特工 (Kabalite Agent)",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hand-of-the-archon-猩红决斗者",
        "name": "猩红决斗者",
        "nameCn": "猩红决斗者 (Kabalite Crimson Duellist)",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hand-of-the-archon-耶琳德拉门徒",
        "name": "耶琳德拉门徒",
        "nameCn": "耶琳德拉门徒 (Disciple of Yaelindra)",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hand-of-the-archon-药剂师",
        "name": "药剂师",
        "nameCn": "药剂师 (Kabalite Elixicant)",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hand-of-the-archon-剥皮屠夫",
        "name": "剥皮屠夫",
        "nameCn": "剥皮屠夫 (Kabalite Flayer)",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hand-of-the-archon-阴谋团枪手",
        "name": "阴谋团枪手",
        "nameCn": "阴谋团枪手 (Kabalite Gunner)",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hand-of-the-archon-阴谋团重枪手",
        "name": "阴谋团重枪手",
        "nameCn": "阴谋团重枪手 (Heavy Gunner)",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hand-of-the-archon-裂天刺客",
        "name": "裂天刺客",
        "nameCn": "裂天刺客 (Skysplinter Assassin)",
        "apl": 2,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "hearthkyn-salvagers": {
    "slug": "hearthkyn-salvagers",
    "title_en": "Hearthkyn Salvagers",
    "title_cn": "炉裔回收队",
    "archetypes": [
      "SECURITY",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": ": GRUDGE",
        "title_cn": ": GRUDGE",
        "description": "If a particular foe shames or insults the Kin gravely enough, they will become the subject of a Grudge. To destroy this most hated enemy, the Kin will go to any lengths, even if it is to their own detriment.\nWhenever an enemy operative incapacitates a friendly HEARTHKYN SALVAGER operative, that enemy operative gains one of your Grudge tokens for the battle.\nWhenever a friendly HEARTHKYN SALVAGER operative is shooting against, fighting against or retaliating against an enemy operative, for each of your Grudge tokens that enemy operative has, you can retain one of your normal successes as a critical success instead (including any normal successes already retained as a result of the Accurate weapon rule). Note that Grudge tokens aren't removed when you do this.\n---",
        "description_cn": "If a particular foe shames or insults the Kin gravely enough, they will become the subject of a Grudge. To destroy this most hated enemy, the Kin will go to any lengths, even if it is to their own detriment.\nWhenever an enemy operative incapacitates a friendly HEARTHKYN SALVAGER operative, that enemy operative gains one of your Grudge tokens for the battle.\nWhenever a friendly HEARTHKYN SALVAGER operative is shooting against, fighting against or retaliating against an enemy operative, for each of your Grudge tokens that enemy operative has, you can retain one of your normal successes as a critical success instead (including any normal successes already retained as a result of the Accurate weapon rule). Note that Grudge tokens aren't removed when you do this.\n---"
      }
    ],
    "faction_resources": [
      {
        "name": "Grudge Tokens",
        "name_cn": "怨恨指示物",
        "description": "Eye of the Ancestors grudge tokens placed on enemy operatives to turn hits into critical hits.",
        "description_cn": "先祖之眼记录的仇敌怨恨指示物，射击该目标时将普通命中转化为关键暴击。",
        "min": 0,
        "max": 10,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "hearthkyn-salvagers-need-keeps",
          "title": "Need Keeps",
          "title_cn": "Need Keeps",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Need Keeps during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Need Keeps】战术增益。"
        },
        {
          "id": "hearthkyn-salvagers-toil-earns",
          "title": "Toil Earns",
          "title_cn": "Toil Earns",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Toil Earns during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Toil Earns】战术增益。"
        },
        {
          "id": "hearthkyn-salvagers-wrought-defence",
          "title": "Wrought Defence",
          "title_cn": "Wrought Defence",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Wrought Defence during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Wrought Defence】战术增益。"
        },
        {
          "id": "hearthkyn-salvagers-proximate-firepower",
          "title": "Proximate Firepower",
          "title_cn": "Proximate Firepower",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Proximate Firepower during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Proximate Firepower】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "hearthkyn-salvagers-the-ancestors-are-watching",
          "title": "The Ancestors Are Watching",
          "title_cn": "The Ancestors Are Watching",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for The Ancestors Are Watching.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【The Ancestors Are Watching】。"
        },
        {
          "id": "hearthkyn-salvagers-worth-it",
          "title": "Worth It",
          "title_cn": "Worth It",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Worth It.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Worth It】。"
        },
        {
          "id": "hearthkyn-salvagers-sturdy",
          "title": "Sturdy",
          "title_cn": "Sturdy",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Sturdy.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Sturdy】。"
        },
        {
          "id": "hearthkyn-salvagers-engage-to-acquire",
          "title": "Engage to Acquire",
          "title_cn": "Engage to Acquire",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Engage to Acquire.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Engage to Acquire】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "hearthkyn-salvagers-hearthkyn-theyn",
        "name": "HEARTHKYN THEYN",
        "nameCn": "HEARTHKYN THEYN",
        "apl": 2,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "- Autoch-pattern bolt pistol: Atk 4 | Hit 3+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Accurate 1",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hearthkyn-salvagers-hearthkyn-dôzr",
        "name": "HEARTHKYN DÔZR",
        "nameCn": "HEARTHKYN DÔZR",
        "apl": 2,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Autoch-pattern bolt pistol: Atk 4 | Hit 4+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Accurate 1",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hearthkyn-salvagers-hearthkyn-field-medic",
        "name": "HEARTHKYN FIELD MEDIC",
        "nameCn": "HEARTHKYN FIELD MEDIC",
        "apl": 2,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Bolt revolver: Atk 4 | Hit 4+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hearthkyn-salvagers-hearthkyn-grenadier",
        "name": "HEARTHKYN GRENADIER",
        "nameCn": "HEARTHKYN GRENADIER",
        "apl": 2,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Autoch-pattern bolt pistol: Atk 4 | Hit 4+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Accurate 1",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hearthkyn-salvagers-hearthkyn-gunner",
        "name": "HEARTHKYN GUNNER",
        "nameCn": "HEARTHKYN GUNNER",
        "apl": 2,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- EtaCarn plasma beamer: Atk 4 | Hit 4+ | Dmg 5",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "6 | WR: Piercing 1",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Beam",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hearthkyn-salvagers-hearthkyn-jump-pack-warrior",
        "name": "HEARTHKYN JUMP PACK WARRIOR",
        "nameCn": "HEARTHKYN JUMP PACK WARRIOR",
        "apl": 2,
        "move": "8\"",
        "save": "3+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Autoch-pattern bolt pistol: Atk 4 | Hit 4+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Accurate 1",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hearthkyn-salvagers-hearthkyn-kinlynk",
        "name": "HEARTHKYN KINLYNK",
        "nameCn": "HEARTHKYN KINLYNK",
        "apl": 2,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Autoch-pattern bolter: Atk 4 | Hit 4+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Accurate 1",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hearthkyn-salvagers-hearthkyn-kognitâar",
        "name": "HEARTHKYN KOGNITÂAR",
        "nameCn": "HEARTHKYN KOGNITÂAR",
        "apl": 2,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Autoch-pattern bolter: Atk 4 | Hit 4+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Accurate 1",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hearthkyn-salvagers-hearthkyn-lokâtr",
        "name": "HEARTHKYN LOKÂTR",
        "nameCn": "HEARTHKYN LOKÂTR",
        "apl": 2,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Autoch-pattern bolter: Atk 4 | Hit 4+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Accurate 1",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hearthkyn-salvagers-hearthkyn-lugger",
        "name": "HEARTHKYN LUGGER",
        "nameCn": "HEARTHKYN LUGGER",
        "apl": 2,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Autoch-pattern bolter: Atk 4 | Hit 4+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Accurate 1",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hearthkyn-salvagers-hearthkyn-warrior",
        "name": "HEARTHKYN WARRIOR",
        "nameCn": "HEARTHKYN WARRIOR",
        "apl": 2,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Autoch-pattern bolter: Atk 4 | Hit 4+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Accurate 1",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "hernkyn-yaegris": {
    "slug": "hernkyn-yaegris",
    "title_en": "Hernkyn Yaegirs",
    "title_cn": "赫恩金游侠",
    "archetypes": [
      "RECON",
      "INFILTRATION"
    ],
    "faction_rules": [
      {
        "title": "Resourceful",
        "title_cn": "Resourceful",
        "description": "At Ready step of TP 2–4, gain Resourceful points based on operatives not in enemy control zone (5+ operatives = 2 pts, 1–4 operatives = 1 pt). Can spend 1 pt during activation to add +1 APL or heal D3+1 wounds.",
        "description_cn": "At Ready step of TP 2–4, gain Resourceful points based on operatives not in enemy control zone (5+ operatives = 2 pts, 1–4 operatives = 1 pt). Can spend 1 pt during activation to add +1 APL or heal D3+1 wounds."
      },
      {
        "title": "Dauntless Explorers",
        "title_cn": "Dauntless Explorers",
        "description": "TP1 Strategic Gambit allows friendly operatives wholly within drop zone to perform a free Reposition up to 4\".",
        "description_cn": "TP1 Strategic Gambit allows friendly operatives wholly within drop zone to perform a free Reposition up to 4\"."
      }
    ],
    "faction_resources": [
      {
        "name": "Resourceful / Conviction Tokens",
        "name_cn": "游侠机变/坚定指示物",
        "description": "Tactical grit tokens spent for defensive survival and offensive counterpunches.",
        "description_cn": "前沿侦察游侠凭借坚毅意志积蓄的机变指示物，用于豁免死劫与强化近身反击。",
        "min": 0,
        "max": 10,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "hernkyn-yaegris-hidden-engagement",
          "title": "Hidden Engagement",
          "title_cn": "Hidden Engagement",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Hidden Engagement during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Hidden Engagement】战术增益。"
        },
        {
          "id": "hernkyn-yaegris-masterful-bladework",
          "title": "Masterful Bladework",
          "title_cn": "Masterful Bladework",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Masterful Bladework during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Masterful Bladework】战术增益。"
        },
        {
          "id": "hernkyn-yaegris-tough-survivalists",
          "title": "Tough Survivalists",
          "title_cn": "Tough Survivalists",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Tough Survivalists during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Tough Survivalists】战术增益。"
        },
        {
          "id": "hernkyn-yaegris-in-position",
          "title": "In Position",
          "title_cn": "In Position",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from In Position during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【In Position】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "hernkyn-yaegris-sturdy",
          "title": "Sturdy",
          "title_cn": "Sturdy",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Sturdy.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Sturdy】。"
        },
        {
          "id": "hernkyn-yaegris-bonds-that-bind",
          "title": "Bonds That Bind",
          "title_cn": "Bonds That Bind",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Bonds That Bind.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Bonds That Bind】。"
        },
        {
          "id": "hernkyn-yaegris-no-kin-left-behind",
          "title": "No Kin Left Behind",
          "title_cn": "No Kin Left Behind",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for No Kin Left Behind.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【No Kin Left Behind】。"
        },
        {
          "id": "hernkyn-yaegris-stalwart-defence",
          "title": "Stalwart Defence",
          "title_cn": "Stalwart Defence",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Stalwart Defence.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Stalwart Defence】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "hernkyn-yaegris-yaegir-theyn",
        "name": "Yaegir Theyn",
        "nameCn": "Yaegir Theyn",
        "apl": 2,
        "move": "5\"",
        "save": "4+",
        "maxWounds": 9,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hernkyn-yaegris-yaegir-bladekyn",
        "name": "Yaegir Bladekyn",
        "nameCn": "Yaegir Bladekyn",
        "apl": 2,
        "move": "5\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hernkyn-yaegris-yaegir-bombast",
        "name": "Yaegir Bombast",
        "nameCn": "Yaegir Bombast",
        "apl": 2,
        "move": "5\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hernkyn-yaegris-yaegir-gunner",
        "name": "Yaegir Gunner",
        "nameCn": "Yaegir Gunner",
        "apl": 2,
        "move": "5\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hernkyn-yaegris-yaegir-ironbraek",
        "name": "YAEGIR IRONBRAEK",
        "nameCn": "YAEGIR IRONBRAEK",
        "apl": 2,
        "move": "5\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Bolt revolver",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/5",
            "rules": "Range 8\""
          },
          {
            "name": "Entrencher",
            "atk": 3,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hernkyn-yaegris-yaegir-riflekyn",
        "name": "YAEGIR RIFLEKYN",
        "nameCn": "YAEGIR RIFLEKYN",
        "apl": 2,
        "move": "5\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Magna-coil rifle (concealed)",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Devastating 3, Heavy, Piercing 1, Silent, Concealed Position"
          },
          {
            "name": "Magna-coil rifle (mobile)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Heavy (Reposition only), Piercing 1"
          },
          {
            "name": "Magna-coil rifle (stationary)",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Devastating 3, Heavy, Piercing 1"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hernkyn-yaegris-yaegir-tracker",
        "name": "YAEGIR TRACKER",
        "nameCn": "YAEGIR TRACKER",
        "apl": 2,
        "move": "5\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "SiNR handbow",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/5",
            "rules": "Silent"
          },
          {
            "name": "Throwing hatchet",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "Range 6\", Limited 1, Rending, Silent"
          },
          {
            "name": "Hatchet",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hernkyn-yaegris-yaegir-warrior",
        "name": "YAEGIR WARRIOR",
        "nameCn": "YAEGIR WARRIOR",
        "apl": 2,
        "move": "5\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Bolt revolver",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/5",
            "rules": "Range 8\""
          },
          {
            "name": "Bolt shotgun (short range)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/4",
            "rules": "Range 6\""
          },
          {
            "name": "Bolt shotgun (long range)",
            "atk": 4,
            "hit": "5+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Plasma knife",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/5",
            "rules": "Lethal 5+"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "hierotek-circle": {
    "slug": "hierotek-circle",
    "title_en": "Hierotek Circle",
    "title_cn": "神圣技师之环",
    "archetypes": [
      "SECURITY",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Living Metal",
        "title_cn": "Living Metal",
        "description": "In Ready step of Strategy phase, each friendly operative regains D3+1 lost wounds.",
        "description_cn": "In Ready step of Strategy phase, each friendly operative regains D3+1 lost wounds."
      },
      {
        "title": "Reanimation Protocols",
        "title_cn": "Reanimation Protocols",
        "description": "Reanimation tokens placed upon incapacitation; Cryptek and Reanimator can roll reanimation.",
        "description_cn": "Reanimation tokens placed upon incapacitation; Cryptek and Reanimator can roll reanimation."
      },
      {
        "title": "Magnify",
        "title_cn": "Magnify",
        "description": "Apprentek/Cryptek targeting conduit.",
        "description_cn": "Apprentek/Cryptek targeting conduit."
      }
    ],
    "faction_resources": [
      {
        "name": "Reanimation Tokens",
        "name_cn": "复生协议标记",
        "description": "Reanimation tokens deployed when Necrons are downed, allowing them to rebuild and return to the fight.",
        "description_cn": "太空死灵特工倒下时留存的复生标记，由技师在准备步骤引导金属重组复活。",
        "min": 0,
        "max": 8,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "hierotek-circle-relentless-onslaught",
          "title": "Relentless Onslaught",
          "title_cn": "Relentless Onslaught",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Relentless Onslaught during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Relentless Onslaught】战术增益。"
        },
        {
          "id": "hierotek-circle-undying-androids",
          "title": "Undying Androids",
          "title_cn": "Undying Androids",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Undying Androids during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Undying Androids】战术增益。"
        },
        {
          "id": "hierotek-circle-methodical-elimination",
          "title": "Methodical Elimination",
          "title_cn": "Methodical Elimination",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Methodical Elimination during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Methodical Elimination】战术增益。"
        },
        {
          "id": "hierotek-circle-command-underlings",
          "title": "Command Underlings",
          "title_cn": "Command Underlings",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Command Underlings during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Command Underlings】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "hierotek-circle-cortical-control",
          "title": "Cortical Control",
          "title_cn": "Cortical Control",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Cortical Control.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Cortical Control】。"
        },
        {
          "id": "hierotek-circle-reanimated-function",
          "title": "Reanimated Function",
          "title_cn": "Reanimated Function",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Reanimated Function.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Reanimated Function】。"
        },
        {
          "id": "hierotek-circle-living-lightning",
          "title": "Living Lightning",
          "title_cn": "Living Lightning",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Living Lightning.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Living Lightning】。"
        },
        {
          "id": "hierotek-circle-dimensional-ambush",
          "title": "Dimensional Ambush",
          "title_cn": "Dimensional Ambush",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Dimensional Ambush.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Dimensional Ambush】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "hierotek-circle-时空技师",
        "name": "时空技师",
        "nameCn": "时空技师 (Chronomancer)",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hierotek-circle-灵能技师",
        "name": "灵能技师",
        "nameCn": "灵能技师 (Psychomancer)",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hierotek-circle-科技技师",
        "name": "科技技师",
        "nameCn": "科技技师 (Technomancer)",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hierotek-circle-质能加速机",
        "name": "质能加速机",
        "nameCn": "质能加速机 (Plasmacyte Accelerator)",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hierotek-circle-质能复生机",
        "name": "质能复生机",
        "nameCn": "质能复生机 (Plasmacyte Reanimator)",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hierotek-circle-学徒技师",
        "name": "学徒技师",
        "nameCn": "学徒技师 (Apprentek)",
        "apl": 2,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 10,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hierotek-circle-死印狙击手",
        "name": "死印狙击手",
        "nameCn": "死印狙击手 (Deathmark)",
        "apl": 2,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 10,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hierotek-circle-绝灭霸主卫士",
        "name": "绝灭霸主卫士",
        "nameCn": "绝灭霸主卫士 (Despotek)",
        "apl": 2,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 11,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hierotek-circle-不朽守卫",
        "name": "不朽守卫",
        "nameCn": "不朽守卫 (Guardian)",
        "apl": 2,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 10,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "hunter-clade": {
    "slug": "hunter-clade",
    "title_en": "Hunter Clade",
    "title_cn": "猎手支队",
    "archetypes": [
      "RECON",
      "SEEK & DESTROY",
      "SECURITY"
    ],
    "faction_rules": [
      {
        "title": "Doctrina Imperatives",
        "title_cn": "Doctrina Imperatives",
        "description": "Select 1 Primary Mode for battle. Each TP as Strategic Gambit, choose an active Imperative (both Optimisation and Deprecation apply; once per battle, ignore Deprecation for Primary Mode):",
        "description_cn": "Select 1 Primary Mode for battle. Each TP as Strategic Gambit, choose an active Imperative (both Optimisation and Deprecation apply; once per battle, ignore Deprecation for Primary Mode):"
      },
      {
        "title": "Protector Imperative",
        "title_cn": "Protector Imperative",
        "description": "Ceaseless ranged / worsen melee Hit stat.",
        "description_cn": "Ceaseless ranged / worsen melee Hit stat."
      },
      {
        "title": "Conqueror Imperative",
        "title_cn": "Conqueror Imperative",
        "description": "Ceaseless melee / worsen ranged Hit stat.",
        "description_cn": "Ceaseless melee / worsen ranged Hit stat."
      },
      {
        "title": "Bulwark Imperative",
        "title_cn": "Bulwark Imperative",
        "description": "-1 normal damage of 3+ / -1\" Move.",
        "description_cn": "-1 normal damage of 3+ / -1\" Move."
      },
      {
        "title": "Aggressor Imperative",
        "title_cn": "Aggressor Imperative",
        "description": "+1\" Move / worsen Save stat.",
        "description_cn": "+1\" Move / worsen Save stat."
      },
      {
        "title": "Neutral Imperative",
        "title_cn": "Neutral Imperative",
        "description": "No effect.",
        "description_cn": "No effect."
      }
    ],
    "faction_resources": [
      {
        "name": "Active Doctrina Imperative",
        "name_cn": "生效教条指令",
        "description": "Select Protector (ranged buff, melee penalty) or Conqueror (melee buff, ranged penalty) each Turning Point.",
        "description_cn": "每转折点选择的机械修会作战指令（护卫教条强化远程，征服教条强化近战）。",
        "min": 0,
        "max": 4,
        "start": 1
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "hunter-clade-debilitating-irradiation",
          "title": "Debilitating Irradiation",
          "title_cn": "Debilitating Irradiation",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Debilitating Irradiation during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Debilitating Irradiation】战术增益。"
        },
        {
          "id": "hunter-clade-neurostatic-interference",
          "title": "Neurostatic Interference",
          "title_cn": "Neurostatic Interference",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Neurostatic Interference during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Neurostatic Interference】战术增益。"
        },
        {
          "id": "hunter-clade-scouting-protocol",
          "title": "Scouting Protocol",
          "title_cn": "Scouting Protocol",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Scouting Protocol during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Scouting Protocol】战术增益。"
        },
        {
          "id": "hunter-clade-accelerant-agents",
          "title": "Accelerant Agents",
          "title_cn": "Accelerant Agents",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Accelerant Agents during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Accelerant Agents】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "hunter-clade-control-edict",
          "title": "Control Edict",
          "title_cn": "Control Edict",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Control Edict.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Control Edict】。"
        },
        {
          "id": "hunter-clade-scrapcode-overload",
          "title": "Scrapcode Overload",
          "title_cn": "Scrapcode Overload",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Scrapcode Overload.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Scrapcode Overload】。"
        },
        {
          "id": "hunter-clade-command-override",
          "title": "Command Override",
          "title_cn": "Command Override",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Command Override.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Command Override】。"
        },
        {
          "id": "hunter-clade-omnissiah-s-imperative",
          "title": "Omnissiah's Imperative",
          "title_cn": "Omnissiah's Imperative",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Omnissiah's Imperative.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Omnissiah's Imperative】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "hunter-clade-sicarian-infiltrator-princeps",
        "name": "SICARIAN INFILTRATOR PRINCEPS",
        "nameCn": "SICARIAN INFILTRATOR PRINCEPS",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 1,
        "weapons": [
          {
            "name": "Flechette blaster",
            "atk": 5,
            "hit": "3+",
            "dmg": "2/2",
            "rules": "-"
          },
          {
            "name": "Stubcarbine",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Taser goad",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hunter-clade-skitarii-ranger-alpha",
        "name": "SKITARII RANGER ALPHA",
        "nameCn": "SKITARII RANGER ALPHA",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Arc pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Galvanic rifle",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Master-crafted radium pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/4",
            "rules": "-"
          },
          {
            "name": "Phosphor blast pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Arc maul",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Taser goad",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hunter-clade-skitarii-vanguard-alpha",
        "name": "SKITARII VANGUARD ALPHA",
        "nameCn": "SKITARII VANGUARD ALPHA",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Arc pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Master-crafted radium pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/4",
            "rules": "-"
          },
          {
            "name": "Phosphor blast pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Radium carbine",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/4",
            "rules": "-"
          },
          {
            "name": "Arc maul",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Taser goad",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hunter-clade-sicarian-infiltrator-warrior",
        "name": "SICARIAN INFILTRATOR WARRIOR",
        "nameCn": "SICARIAN INFILTRATOR WARRIOR",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 0,
        "weapons": [
          {
            "name": "Flechette blaster",
            "atk": 5,
            "hit": "3+",
            "dmg": "2/2",
            "rules": "-"
          },
          {
            "name": "Stubcarbine",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Taser goad",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hunter-clade-sicarian-ruststalker-warrior",
        "name": "SICARIAN RUSTSTALKER WARRIOR",
        "nameCn": "SICARIAN RUSTSTALKER WARRIOR",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 0,
        "weapons": [
          {
            "name": "Chordclaw & transonic razor",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Transonic blades",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hunter-clade-skitarii-ranger-diktat",
        "name": "SKITARII RANGER DIKTAT",
        "nameCn": "SKITARII RANGER DIKTAT",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Galvanic rifle",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hunter-clade-skitarii-ranger-gunner",
        "name": "SKITARII RANGER GUNNER",
        "nameCn": "SKITARII RANGER GUNNER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Arc rifle",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Plasma caliver (standard)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "-"
          },
          {
            "name": "Plasma caliver (supercharge)",
            "atk": 4,
            "hit": "3+",
            "dmg": "5/6",
            "rules": "-"
          },
          {
            "name": "Transuranic arquebus (mobile)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/3",
            "rules": "-"
          },
          {
            "name": "Transuranic arquebus (stationary)",
            "atk": 4,
            "hit": "2+",
            "dmg": "4/3",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hunter-clade-skitarii-ranger-surveyor",
        "name": "SKITARII RANGER SURVEYOR",
        "nameCn": "SKITARII RANGER SURVEYOR",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Galvanic rifle",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hunter-clade-skitarii-ranger-warrior",
        "name": "SKITARII RANGER WARRIOR",
        "nameCn": "SKITARII RANGER WARRIOR",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Galvanic rifle",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hunter-clade-skitarii-vanguard-diktat",
        "name": "SKITARII VANGUARD DIKTAT",
        "nameCn": "SKITARII VANGUARD DIKTAT",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Radium carbine",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/4",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hunter-clade-skitarii-vanguard-gunner",
        "name": "SKITARII VANGUARD GUNNER",
        "nameCn": "SKITARII VANGUARD GUNNER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Arc rifle",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Plasma caliver (standard)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "-"
          },
          {
            "name": "Plasma caliver (supercharge)",
            "atk": 4,
            "hit": "3+",
            "dmg": "5/6",
            "rules": "-"
          },
          {
            "name": "Transuranic arquebus (mobile)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/3",
            "rules": "-"
          },
          {
            "name": "Transuranic arquebus (stationary)",
            "atk": 4,
            "hit": "2+",
            "dmg": "4/3",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hunter-clade-skitarii-vanguard-surveyor",
        "name": "SKITARII VANGUARD SURVEYOR",
        "nameCn": "SKITARII VANGUARD SURVEYOR",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Radium carbine",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/4",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hunter-clade-skitarii-vanguard-warrior",
        "name": "SKITARII VANGUARD WARRIOR",
        "nameCn": "SKITARII VANGUARD WARRIOR",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Radium carbine",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/4",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "hunter-clade-rad-bombardment",
        "name": "Rad Bombardment",
        "nameCn": "Rad Bombardment (2 EP)",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 1,
        "weapons": [],
        "abilities": [],
        "keywords": []
      },
      {
        "id": "hunter-clade-sicarian-ruststalker-princeps",
        "name": "SICARIAN RUSTSTALKER PRINCEPS",
        "nameCn": "SICARIAN RUSTSTALKER PRINCEPS",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 1,
        "weapons": [],
        "abilities": [],
        "keywords": []
      }
    ]
  },
  "imperial-navy-breachers": {
    "slug": "imperial-navy-breachers",
    "title_en": "Imperial Navy Breachers",
    "title_cn": "帝国海军突击队",
    "archetypes": [
      "SECURITY",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Void Armour",
        "title_cn": "Void Armour",
        "description": "Re-roll defence against Blast/Torrent (up to 2 for Grenadier), immune to Devastating distance splash.",
        "description_cn": "Re-roll defence against Blast/Torrent (up to 2 for Grenadier), immune to Devastating distance splash."
      },
      {
        "title": "Breach and Clear",
        "title_cn": "Breach and Clear",
        "description": "Once per TP, chain activate two ready friendly operatives within 3\".",
        "description_cn": "Once per TP, chain activate two ready friendly operatives within 3\"."
      }
    ],
    "faction_resources": [
      {
        "name": "Breach and Clear",
        "name_cn": "突入肃清战备",
        "description": "Aggressive breach tokens facilitating room-clearing point-blank firefights.",
        "description_cn": "跳帮突击队破门近距交火特技，无视掩护并赋予近战压制优势。",
        "min": 0,
        "max": 4,
        "start": 1
      },
      {
        "name": "Breacher Orders",
        "name_cn": "海军战术口令",
        "description": "Orders issued by Sergeant (Lock It Down, Open Fire, Close In).",
        "description_cn": "士官长下达的近舱战术口令（全面封锁、齐射开火、贴身紧逼）。",
        "min": 0,
        "max": 4,
        "start": 1
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "imperial-navy-breachers-attack-order",
          "title": "Attack Order",
          "title_cn": "Attack Order",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Attack Order during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Attack Order】战术增益。"
        },
        {
          "id": "imperial-navy-breachers-defence-order",
          "title": "Defence Order",
          "title_cn": "Defence Order",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Defence Order during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Defence Order】战术增益。"
        },
        {
          "id": "imperial-navy-breachers-close-assault",
          "title": "Close Assault",
          "title_cn": "Close Assault",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Close Assault during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Close Assault】战术增益。"
        },
        {
          "id": "imperial-navy-breachers-brace-for-counterattack",
          "title": "Brace for Counterattack",
          "title_cn": "Brace for Counterattack",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Brace for Counterattack during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Brace for Counterattack】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "imperial-navy-breachers-overwhelm-target",
          "title": "Overwhelm Target",
          "title_cn": "Overwhelm Target",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Overwhelm Target.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Overwhelm Target】。"
        },
        {
          "id": "imperial-navy-breachers-blitz",
          "title": "Blitz",
          "title_cn": "Blitz",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Blitz.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Blitz】。"
        },
        {
          "id": "imperial-navy-breachers-lock-it-down",
          "title": "Lock It Down",
          "title_cn": "Lock It Down",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Lock It Down.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Lock It Down】。"
        },
        {
          "id": "imperial-navy-breachers-deck-hand",
          "title": "Deck Hand",
          "title_cn": "Deck Hand",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Deck Hand.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Deck Hand】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "imperial-navy-breachers-navis-armsman",
        "name": "NAVIS ARMSMAN",
        "nameCn": "NAVIS ARMSMAN",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Navis shotgun (close range)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/3",
            "rules": "-"
          },
          {
            "name": "Navis shotgun (long range)",
            "atk": 4,
            "hit": "5+",
            "dmg": "1/2",
            "rules": "-"
          },
          {
            "name": "Navis hatchet",
            "atk": 3,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "imperial-navy-breachers-navis-axejack",
        "name": "NAVIS AXEJACK",
        "nameCn": "NAVIS AXEJACK",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Autopistol",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "imperial-navy-breachers-navis-c.a.t.-unit",
        "name": "NAVIS C.A.T. UNIT",
        "nameCn": "NAVIS C.A.T. UNIT",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 5,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "imperial-navy-breachers-navis-endurant",
        "name": "NAVIS ENDURANT",
        "nameCn": "NAVIS ENDURANT",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 1,
        "weapons": [
          {
            "name": "Navis heavy shotgun (close range)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/3",
            "rules": "-"
          },
          {
            "name": "Navis heavy shotgun (long range)",
            "atk": 4,
            "hit": "5+",
            "dmg": "1/2",
            "rules": "-"
          },
          {
            "name": "Shield bash",
            "atk": 3,
            "hit": "4+",
            "dmg": "1/2",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "imperial-navy-breachers-navis-gheistskull",
        "name": "NAVIS GHEISTSKULL",
        "nameCn": "NAVIS GHEISTSKULL",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 5,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "imperial-navy-breachers-navis-grenadier",
        "name": "NAVIS GRENADIER",
        "nameCn": "NAVIS GRENADIER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Demolition charge",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "-"
          },
          {
            "name": "Navis shotgun (close range)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/3",
            "rules": "-"
          },
          {
            "name": "Navis shotgun (long range)",
            "atk": 4,
            "hit": "5+",
            "dmg": "1/2",
            "rules": "-"
          },
          {
            "name": "Navis hatchet",
            "atk": 3,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "imperial-navy-breachers-navis-gunner",
        "name": "NAVIS GUNNER",
        "nameCn": "NAVIS GUNNER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "Meltagun",
            "atk": 4,
            "hit": "4+",
            "dmg": "6/3",
            "rules": "-"
          },
          {
            "name": "Navis las-volley (focused)",
            "atk": 5,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Navis las-volley (sweeping)",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Plasma gun (standard)",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/6",
            "rules": "-"
          },
          {
            "name": "Plasma gun (supercharge)",
            "atk": 4,
            "hit": "4+",
            "dmg": "5/6",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "imperial-navy-breachers-navis-hatchcutter",
        "name": "NAVIS HATCHCUTTER",
        "nameCn": "NAVIS HATCHCUTTER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Autopistol",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Chainfist",
            "atk": 4,
            "hit": "4+",
            "dmg": "5/6",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "imperial-navy-breachers-navis-surveyor",
        "name": "NAVIS SURVEYOR",
        "nameCn": "NAVIS SURVEYOR",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Navis shotgun (close range)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/3",
            "rules": "-"
          },
          {
            "name": "Navis shotgun (long range)",
            "atk": 4,
            "hit": "5+",
            "dmg": "1/2",
            "rules": "-"
          },
          {
            "name": "Navis hatchet",
            "atk": 3,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "imperial-navy-breachers-navis-void-jammer",
        "name": "NAVIS VOID-JAMMER",
        "nameCn": "NAVIS VOID-JAMMER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Gheistskull detonator",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Navis shotgun (close range)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/3",
            "rules": "-"
          },
          {
            "name": "Navis shotgun (long range)",
            "atk": 4,
            "hit": "5+",
            "dmg": "1/2",
            "rules": "-"
          },
          {
            "name": "Navis hatchet",
            "atk": 3,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "imperial-navy-breachers-overwhelm-target",
        "name": "Overwhelm Target",
        "nameCn": "Overwhelm Target (1 CP)",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 9,
        "weapons": [],
        "abilities": [],
        "keywords": []
      },
      {
        "id": "imperial-navy-breachers-navis-sergeant-at-arms",
        "name": "NAVIS SERGEANT-AT-ARMS",
        "nameCn": "NAVIS SERGEANT-AT-ARMS",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "keywords": []
      }
    ]
  },
  "inquisitorial-agents": {
    "slug": "inquisitorial-agents",
    "title_en": "Inquisitorial Agents",
    "title_cn": "审判庭特工",
    "archetypes": [
      "SECURITY",
      "INFILTRATION",
      "RECON"
    ],
    "faction_rules": [
      {
        "title": "Inquisitorial Requisition",
        "title_cn": "Inquisitorial Requisition",
        "description": "Cross-faction team building with keyword unification and selective rules inheritance.",
        "description_cn": "Cross-faction team building with keyword unification and selective rules inheritance."
      }
    ],
    "faction_resources": [
      {
        "name": "Denounce Usage",
        "name_cn": "谴责叛逆使用数",
        "description": "Inquisitor authority to denounce heretic operatives, shutting down their ploys and abilities.",
        "description_cn": "审判官行使神圣职权宣告异端死罪，封锁目标特工的计谋与被动能力。",
        "min": 0,
        "max": 3,
        "start": 0
      },
      {
        "name": "Quarry Target",
        "name_cn": "重点审讯猎物",
        "description": "Designated priority suspect tracked for special inquisitorial neutralization.",
        "description_cn": "被选为审讯追缉焦点的敌方特工，全队对其展开专项围捕。",
        "min": 0,
        "max": 1,
        "start": 1
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "inquisitorial-agents-denounce",
          "title": "Denounce",
          "title_cn": "Denounce",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Denounce during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Denounce】战术增益。"
        },
        {
          "id": "inquisitorial-agents-intense-scrutiny",
          "title": "Intense Scrutiny",
          "title_cn": "Intense Scrutiny",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Intense Scrutiny during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Intense Scrutiny】战术增益。"
        },
        {
          "id": "inquisitorial-agents-quarry",
          "title": "Quarry",
          "title_cn": "Quarry",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Quarry during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Quarry】战术增益。"
        },
        {
          "id": "inquisitorial-agents-irrefutable-jurisdiction",
          "title": "Irrefutable Jurisdiction",
          "title_cn": "Irrefutable Jurisdiction",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Irrefutable Jurisdiction during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Irrefutable Jurisdiction】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "inquisitorial-agents-absolute-authority",
          "title": "Absolute Authority",
          "title_cn": "Absolute Authority",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Absolute Authority.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Absolute Authority】。"
        },
        {
          "id": "inquisitorial-agents-relentless-in-pursuit",
          "title": "Relentless in Pursuit",
          "title_cn": "Relentless in Pursuit",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Relentless in Pursuit.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Relentless in Pursuit】。"
        },
        {
          "id": "inquisitorial-agents-the-emperor-s-will",
          "title": "The Emperor's Will",
          "title_cn": "The Emperor's Will",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for The Emperor's Will.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【The Emperor's Will】。"
        },
        {
          "id": "inquisitorial-agents-intimidating-presence",
          "title": "Intimidating Presence",
          "title_cn": "Intimidating Presence",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Intimidating Presence.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Intimidating Presence】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "inquisitorial-agents-interrogator-agent",
        "name": "INTERROGATOR AGENT",
        "nameCn": "INTERROGATOR AGENT",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Extended stock relic autopistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/4",
            "rules": "Range 12\", Lethal 5+"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "inquisitorial-agents-tome-skull",
        "name": "TOME-SKULL",
        "nameCn": "TOME-SKULL",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 5,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "inquisitorial-agents-autosavant-agent",
        "name": "AUTOSAVANT AGENT",
        "nameCn": "AUTOSAVANT AGENT",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Mechanical appendages",
            "atk": 3,
            "hit": "5+",
            "dmg": "1/2",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "inquisitorial-agents-requisitioned-gun-servitor",
        "name": "REQUISITIONED GUN SERVITOR",
        "nameCn": "REQUISITIONED GUN SERVITOR",
        "apl": 1,
        "move": "5\"",
        "save": "4+",
        "maxWounds": 11,
        "weapons": [
          {
            "name": "Heavy bolter (focused)",
            "atk": 5,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "Heavy (Dash only), Piercing Crits 1"
          },
          {
            "name": "Heavy bolter (sweeping)",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "Heavy (Dash only), Piercing Crits 1, Torrent 1\""
          },
          {
            "name": "Multi-melta",
            "atk": 4,
            "hit": "4+",
            "dmg": "6/3",
            "rules": "Devastating 4, Heavy (Dash only), Piercing 2"
          },
          {
            "name": "Plasma cannon (standard)",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/6",
            "rules": "Blast 2\", Heavy (Dash only), Piercing 1"
          },
          {
            "name": "Plasma cannon (supercharge)",
            "atk": 4,
            "hit": "4+",
            "dmg": "5/6",
            "rules": "Blast 2\", Heavy (Dash only), Hot, Lethal 5+, Piercing 1"
          },
          {
            "name": "Servo claw",
            "atk": 3,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "inquisitorial-agents-sister-of-silence-prosecutor",
        "name": "SISTER OF SILENCE PROSECUTOR",
        "nameCn": "SISTER OF SILENCE PROSECUTOR",
        "apl": 2,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Boltgun",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "inquisitorial-agents-sister-of-silence-vigilator",
        "name": "SISTER OF SILENCE VIGILATOR",
        "nameCn": "SISTER OF SILENCE VIGILATOR",
        "apl": 2,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Executioner greatblade",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "Lethal 5+"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "inquisitorial-agents-sister-of-silence-witchseeker",
        "name": "SISTER OF SILENCE WITCHSEEKER",
        "nameCn": "SISTER OF SILENCE WITCHSEEKER",
        "apl": 2,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Flamer",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Range 8\", Saturate, Torrent 2\""
          },
          {
            "name": "Gun butt",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "inquisitorial-agents-tempestus-scion-gunner",
        "name": "TEMPESTUS SCION GUNNER",
        "nameCn": "TEMPESTUS SCION GUNNER",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "inquisitorial-agents-tempestus-scion-medic",
        "name": "TEMPESTUS SCION MEDIC",
        "nameCn": "TEMPESTUS SCION MEDIC",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "inquisitorial-agents-tempestus-scion-trooper",
        "name": "TEMPESTUS SCION TROOPER",
        "nameCn": "TEMPESTUS SCION TROOPER",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "inquisitorial-agents-death-world-veteran-agent",
        "name": "DEATH WORLD VETERAN AGENT",
        "nameCn": "DEATH WORLD VETERAN AGENT",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Autopistol",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "Range 8\""
          },
          {
            "name": "Knife",
            "atk": 1,
            "hit": "2+",
            "dmg": "5/7",
            "rules": "Lethal 5+"
          },
          {
            "name": "Polearm",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [
          {
            "name": "Hunter",
            "description": "This operative can perform the Charge action while it has a Conceal order.\n- **Weathered**: Once per turning point, when this operative is fighting or retaliating, in the Resolve Attack Dice step, you can ignore the damage inflicted on it from one normal success."
          }
        ],
        "limited_abilities": {
          "hunter": {
            "type": "per_turn",
            "name": "Hunter",
            "label": "Hunter",
            "used": false
          }
        },
        "keywords": []
      },
      {
        "id": "inquisitorial-agents-enlightener-agent",
        "name": "ENLIGHTENER AGENT",
        "nameCn": "ENLIGHTENER AGENT",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Autopistol",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "Range 8\""
          },
          {
            "name": "Paired blades",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "Balanced, Rending"
          }
        ],
        "abilities": [
          {
            "name": "No Escape",
            "description": "Whenever an enemy operative would perform the Fall Back action while within control range of this operative, you can use this rule. If you do, roll one D6, subtracting 1 from the result if that enemy operative has a higher Wounds stat than this operative, and adding 1 if that enemy operative is wounded: on a 4+, that enemy operative cannot perform that action during that activation/counteraction (the AP spent on it isn't refunded).\n- **Extract Information**: Whenever an enemy operative is incapacitated within this operative's control range, you gain 1CP."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "inquisitorial-agents-hexorcist-agent",
        "name": "HEXORCIST AGENT",
        "nameCn": "HEXORCIST AGENT",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Shotgun",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/3",
            "rules": "Range 6\""
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [
          {
            "name": "Hexorcise",
            "description": "Whenever an enemy operative is visible to and within 6\" of this operative, your opponent cannot re-roll their attack or defence dice for that operative."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "inquisitorial-agents-mystic-agent",
        "name": "MYSTIC AGENT",
        "nameCn": "MYSTIC AGENT",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Autopistol",
            "atk": 4,
            "hit": "2+",
            "dmg": "2/3",
            "rules": "Range 8\", Seek"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "5+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [
          {
            "name": "Icon Bearer",
            "description": "Whenever determining control of a marker, treat this operative's APL stat as 1 higher. Note this isn't a change to its APL stat, so any changes are cumulative with this.\n- **Lightly Armed**: This operative cannot use any weapons that aren't on its datacard."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "inquisitorial-agents-tempestus-scion-vox-operator",
        "name": "Tempestus Scion Vox-Operator",
        "nameCn": "Tempestus Scion Vox-Operator",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "inquisitorial-agents-penal-legionnaire-agent",
        "name": "PENAL LEGIONNAIRE AGENT",
        "nameCn": "PENAL LEGIONNAIRE AGENT",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Hand flamer",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Range 6\", Saturate, Torrent 1\""
          },
          {
            "name": "Chainsword",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "inquisitorial-agents-pistolier-agent",
        "name": "PISTOLIER AGENT",
        "nameCn": "PISTOLIER AGENT",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Scoped plasma pistol (standard)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "Range 12\", Hot, Lethal 5+, Piercing 1"
          },
          {
            "name": "Scoped plasma pistol (supercharge)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Range 12\", Hot, Lethal 5+, Piercing 1"
          },
          {
            "name": "Suppressed autopistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "Range 8\", Silent"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "inquisitorial-agents-questkeeper-agent",
        "name": "QUESTKEEPER AGENT",
        "nameCn": "QUESTKEEPER AGENT",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Autopistol",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "Range 8\""
          },
          {
            "name": "Eviscerator",
            "atk": 4,
            "hit": "4+",
            "dmg": "5/6",
            "rules": "Brutal"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "kasrkin": {
    "slug": "kasrkin",
    "title_en": "Kasrkin",
    "title_cn": "卡舍津",
    "archetypes": [
      "SECURITY",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Kasrkin Special Rules",
        "title_cn": "卡舍津 专属规则",
        "description": "Standard Kill Team 2024 faction rules for 卡舍津.",
        "description_cn": "卡舍津 官方核心阵营机制规则。"
      }
    ],
    "faction_resources": [
      {
        "name": "Active Skill at Arms",
        "name_cn": "生效武艺特长数",
        "description": "Active Skill at Arms chosen during Strategy phase (Light 'Em Up, Strike Fast, Ice In Your Veins, For Cadia!).",
        "description_cn": "战略阶段选取的卡舍津精锐武艺特长（集火压制、迅捷突击、沉着如冰、为了卡迪亚！）。",
        "min": 0,
        "max": 4,
        "start": 1
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "elimination-pattern",
          "title": "Elimination Pattern",
          "title_cn": "歼灭阵型",
          "cp_cost": 1,
          "description": "Hot-shot weapons gain Piercing Crits 1 against targets without cover or scanned."
        },
        {
          "id": "engage-from-cover",
          "title": "Engage From Cover",
          "title_cn": "掩护接敌",
          "cp_cost": 1,
          "description": "Re-roll 1 defence dice when in cover."
        },
        {
          "id": "clearance-sweep",
          "title": "Clearance Sweep",
          "title_cn": "清扫推进",
          "cp_cost": 1,
          "description": "Weapons gain Ceaseless when shooting targets within 5\" of Clearance Sweep marker."
        },
        {
          "id": "relocate",
          "title": "Relocate",
          "title_cn": "快速转移",
          "cp_cost": 1,
          "description": "Free Dash for Kasrkin >3\" from enemy and all friendly within 3\"."
        }
      ],
      "firefight": [
        {
          "id": "seize-the-initiative",
          "title": "Seize The Initiative",
          "title_cn": "抢占先机",
          "cp_cost": 1,
          "description": "1 Kasrkin performs free 1 AP action at start of Firefight phase (cannot move)."
        },
        {
          "id": "cover-retreat",
          "title": "Cover Retreat",
          "title_cn": "掩护撤退",
          "cp_cost": 1,
          "description": "Friendly within 6\" performs free Shoot when ally falls back."
        },
        {
          "id": "neutralise-target",
          "title": "Neutralise Target",
          "title_cn": "消灭重点目标",
          "cp_cost": 1,
          "description": "Re-roll any attack dice against scanned or coverless targets."
        },
        {
          "id": "give-no-ground",
          "title": "Give No Ground",
          "title_cn": "绝不退缩",
          "cp_cost": 1,
          "description": "Control marker when contested APL is tied and Kasrkin total APL is 2."
        }
      ]
    },
    "operatives": [
      {
        "id": "kasrkin-卡舍津军士",
        "name": "卡舍津军士",
        "nameCn": "卡舍津军士 (Kasrkin Sergeant)",
        "apl": 3,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 9,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "kasrkin-卡舍津战斗医工",
        "name": "卡舍津战斗医工",
        "nameCn": "卡舍津战斗医工 (Kasrkin Combat Medic)",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "热射线步枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "枪托",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "kasrkin-卡舍津枪手",
        "name": "卡舍津枪手",
        "nameCn": "卡舍津枪手 (Kasrkin Gunner)",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "火焰喷射器",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "-"
          },
          {
            "name": "榴弹发射器（破片）",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/4",
            "rules": "-"
          },
          {
            "name": "榴弹发射器（破甲）",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "热射线乱射枪（定点）",
            "atk": 5,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "热射线乱射枪（扫射）",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "热熔枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "6/3",
            "rules": "-"
          },
          {
            "name": "等离子枪（标准/过载）",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "kasrkin-卡舍津侦察兵",
        "name": "卡舍津侦察兵",
        "nameCn": "卡舍津侦察兵 (Kasrkin Recon-Trooper)",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "热射线步枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "枪托",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "kasrkin-卡舍津精锐狙击手",
        "name": "卡舍津精锐狙击手",
        "nameCn": "卡舍津精锐狙击手 (Kasrkin Sharpshooter)",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "潜伏掩蔽状态",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "kasrkin-卡舍津通讯兵",
        "name": "卡舍津通讯兵",
        "nameCn": "卡舍津通讯兵 (Kasrkin Vox-Trooper)",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "热射线步枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "枪托",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "kasrkin-急速射击",
        "name": "急速射击",
        "nameCn": "急速射击 (Rapid Fire)",
        "apl": 3,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 9,
        "weapons": [],
        "abilities": [],
        "keywords": []
      },
      {
        "id": "kasrkin-卡舍津战",
        "name": "卡舍津战",
        "nameCn": "卡舍津战",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "热射线激光手枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "枪托",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "keywords": []
      },
      {
        "id": "kasrkin-卡舍津爆破兵",
        "name": "卡舍津爆破兵",
        "nameCn": "卡舍津爆破兵 (Kasrkin Demo-Trooper)",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "火焰喷射器",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "-"
          },
          {
            "name": "榴弹发射器（破片）",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/4",
            "rules": "-"
          },
          {
            "name": "榴弹发射器（破甲）",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "热射线乱射枪（定点）",
            "atk": 5,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "热射线乱射枪（扫射）",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "热熔枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "6/3",
            "rules": "-"
          },
          {
            "name": "等离子枪（标准/过载）",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "-"
          }
        ],
        "abilities": [],
        "keywords": []
      }
    ]
  },
  "kommandos": {
    "slug": "kommandos",
    "title_en": "Kommandos",
    "title_cn": "兽人特种兵",
    "archetypes": [
      "INFILTRATION",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Kommandos Special Rules",
        "title_cn": "特种兵 专属规则",
        "description": "Standard Kill Team 2024 faction rules for 特种兵.",
        "description_cn": "特种兵 官方核心阵营机制规则。"
      }
    ],
    "faction_resources": [
      {
        "name": "Sneaky Tactics",
        "name_cn": "鬼崇诡计指示物",
        "description": "Allows operatives to charge while Concealed and remain hidden under heavy fire.",
        "description_cn": "允许兽人特种兵在隐蔽命令下发动冲锋，并在猛烈炮火中保持潜伏。",
        "min": 0,
        "max": 4,
        "start": 1
      },
      {
        "name": "Bomb Squig Status",
        "name_cn": "炸弹跳跳存活状态",
        "description": "Readiness and detonation availability of the deadly mobile bomb squig.",
        "description_cn": "自爆炸弹跳跳的装药与待命状态（1为存活待命，0为已引爆殉职）。",
        "min": 0,
        "max": 1,
        "start": 1
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "waaagh",
          "title": "Waaagh!",
          "title_cn": "大哇啊啊啊！",
          "cp_cost": 1,
          "description": "Friendly melee weapons gain Balanced."
        },
        {
          "id": "skulk-about",
          "title": "Skulk About",
          "title_cn": "暗中潜伏",
          "cp_cost": 1,
          "description": "Retain one defence dice as normal success without rolling when concealed."
        },
        {
          "id": "sssshhhh",
          "title": "Sssshhhh!",
          "title_cn": "嘘——！",
          "cp_cost": 1,
          "description": "Each concealed Kommando >6\" from enemies performs a free Dash (not in TP 1)."
        },
        {
          "id": "dakka-dakka-dakka",
          "title": "Dakka! Dakka! Dakka!",
          "title_cn": "哒咔！哒咔！哒咔！",
          "cp_cost": 1,
          "description": "Friendly ranged weapons gain Punishing."
        }
      ],
      "firefight": [
        {
          "id": "just-a-scratch",
          "title": "Just A Scratch",
          "title_cn": "挠痒痒罢了",
          "cp_cost": 1,
          "description": "Ignore normal damage inflicted by attack dice (excluding Squig/Grot)."
        },
        {
          "id": "krump-em",
          "title": "Krump 'Em!",
          "title_cn": "揍他们！",
          "cp_cost": 1,
          "description": "At end of Firefight phase, 1 friendly performs free Fight action."
        },
        {
          "id": "kunnin-but-brutal",
          "title": "Kunnin' But Brutal",
          "title_cn": "狡黠又残暴",
          "cp_cost": 1,
          "description": "First strike after Charge while concealed converts normal hit to critical."
        },
        {
          "id": "shake-it-off",
          "title": "Shake It Off",
          "title_cn": "抖擞精神",
          "cp_cost": 1,
          "description": "Ignore APL changes until start of next turning point."
        }
      ]
    },
    "operatives": [
      {
        "id": "kommandos-特种兵老大",
        "name": "特种兵老大",
        "nameCn": "特种兵老大 (Kommando Boss Nob)",
        "apl": 3,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "爆矢手枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "大砍刀 (5A",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3+ 命中",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "6 伤害) 或 动力爪 (4A",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3+ 命中",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "7 伤害",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "残暴",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "震荡)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "kommandos-屁精特种兵",
        "name": "屁精特种兵",
        "nameCn": "屁精特种兵 (Kommando Grot)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 5,
        "weapons": [
          {
            "name": "屁精砍刀 (3A",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5+ 命中",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "1",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 伤害)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "kommandos-破门小子",
        "name": "破门小子",
        "nameCn": "破门小子 (Kommando Breacha Boy)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "爆矢手枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "破门冲撞器 (4A",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4+ 命中",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5 伤害",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "残暴",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "严酷",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "震荡)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "kommandos-烧烤小子",
        "name": "烧烤小子",
        "nameCn": "烧烤小子 (Kommando Burna Boy)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "烧烤器（标准: 4A",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "2+",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "范围 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "饱和",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "洪流 2\"; 漫灌: 4A",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "2+",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "范围 4\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "饱和",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "寻光",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "洪流 0\"）",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "拳头",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "kommandos-通讯小子",
        "name": "通讯小子",
        "nameCn": "通讯小子 (Kommando Comms Boy)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "电击手枪 (6A",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4+",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "1",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "0",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "范围 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "毁灭 2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "严酷",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "眩晕)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "拳头",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "kommandos-火箭小子",
        "name": "火箭小子",
        "nameCn": "火箭小子 (Kommando Rokkit Boy)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "简易火箭筒（精准瞄准: 6A",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4+",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "爆炸 1\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "无休",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "重型(仅疾跑); 机动发射: 6A",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4+",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "爆炸 1\"）",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "kommandos-砍杀小子",
        "name": "砍杀小子",
        "nameCn": "砍杀小子 (Kommando Slasha Boy)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "飞刀 (4A",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3+",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "范围 6\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "静音)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "双砍刀 (4A",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3+",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "无休",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "致命 5+)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "kommandos-狙击小子",
        "name": "狙击小子",
        "nameCn": "狙击小子 (Kommando Snipa Boy)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "潜伏状态",
            "atk": 5,
            "hit": "3+",
            "dmg": "3/3",
            "rules": "毁灭 2, 重型, 静音, 潜伏阵位 (每场游戏首射)"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "kommandos-特种兵小子",
        "name": "特种兵小子",
        "nameCn": "特种兵小子 (Kommando Boy)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "爆矢手枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "砍刀",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "kommandos-割喉特技",
        "name": "割喉特技",
        "nameCn": "割喉特技 (Throat Slittas)",
        "apl": 3,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "爆矢手枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "大砍刀 (5A",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3+ 命中",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "6 伤害) 或 动力爪 (4A",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3+ 命中",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "7 伤害",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "残暴",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "震荡)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "keywords": []
      },
      {
        "id": "kommandos-炸弹跳跳",
        "name": "炸弹跳跳",
        "nameCn": "炸弹跳跳 (Kommando Bomb Squig)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 5,
        "weapons": [
          {
            "name": "屁精砍刀 (3A",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5+ 命中",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "1",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 伤害)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "keywords": []
      },
      {
        "id": "kommandos-哒咔小子",
        "name": "哒咔小子",
        "nameCn": "哒咔小子 (Kommando Dakka Boy)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "飞刀 (4A",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3+",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "范围 6\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "静音)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "双砍刀 (4A",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3+",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "无休",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "致命 5+)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "keywords": []
      },
      {
        "id": "kommandos-砍",
        "name": "砍",
        "nameCn": "砍",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "爆矢手枪",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "砍刀",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "keywords": []
      }
    ]
  },
  "legionaries": {
    "slug": "legionaries",
    "title_en": "Legionaries",
    "title_cn": "混沌星际战士军团",
    "archetypes": [
      "SECURITY",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Marks of Chaos",
        "title_cn": "Marks of Chaos",
        "description": "Each operative must be dedicated to a Chaos God or Chaos Undivided:",
        "description_cn": "Each operative must be dedicated to a Chaos God or Chaos Undivided:"
      },
      {
        "title": "Khorne",
        "title_cn": "Khorne",
        "description": "Wrathful Onslaught (Severe melee).",
        "description_cn": "Wrathful Onslaught (Severe melee)."
      },
      {
        "title": "Nurgle",
        "title_cn": "Nurgle",
        "description": "Disgusting Vigour (5+ damage shrug on 3+ dmg).",
        "description_cn": "Disgusting Vigour (5+ damage shrug on 3+ dmg)."
      },
      {
        "title": "Slaanesh",
        "title_cn": "Slaanesh",
        "description": "Unnatural Agility (+1\" Move).",
        "description_cn": "Unnatural Agility (+1\" Move)."
      },
      {
        "title": "Tzeentch",
        "title_cn": "Tzeentch",
        "description": "Empyreal Guidance (Severe ranged).",
        "description_cn": "Empyreal Guidance (Severe ranged)."
      },
      {
        "title": "Undivided",
        "title_cn": "Undivided",
        "description": "Vicious Reavers (Ceaseless within 6\").",
        "description_cn": "Vicious Reavers (Ceaseless within 6\")."
      },
      {
        "title": "Astartes",
        "title_cn": "Astartes",
        "description": "double Shoot (one must be bolt) or double Fight; counteracts in any order.",
        "description_cn": "double Shoot (one must be bolt) or double Fight; counteracts in any order."
      }
    ],
    "faction_resources": [
      {
        "name": "Mark of Chaos Favor",
        "name_cn": "混沌印记恩赐",
        "description": "Marks of Khorne, Nurgle, Tzeentch, Slaanesh, and Undivided active on operatives.",
        "description_cn": "恐虐、纳垢、奸奇、色孽与无分混沌印记赋予特工的邪神神恩。",
        "min": 0,
        "max": 5,
        "start": 1
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "legionaries-blood-for-the-blood-god",
          "title": "Blood for the Blood God",
          "title_cn": "Blood for the Blood God",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Blood for the Blood God during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Blood for the Blood God】战术增益。"
        },
        {
          "id": "legionaries-implacable",
          "title": "Implacable",
          "title_cn": "Implacable",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Implacable during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Implacable】战术增益。"
        },
        {
          "id": "legionaries-quicksilver-speed",
          "title": "Quicksilver Speed",
          "title_cn": "Quicksilver Speed",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Quicksilver Speed during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Quicksilver Speed】战术增益。"
        },
        {
          "id": "legionaries-fickle-fates",
          "title": "Fickle Fates",
          "title_cn": "Fickle Fates",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Fickle Fates during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Fickle Fates】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "legionaries-unending-bloodshed",
          "title": "Unending Bloodshed",
          "title_cn": "Unending Bloodshed",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Unending Bloodshed.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Unending Bloodshed】。"
        },
        {
          "id": "legionaries-mutability-and-change",
          "title": "Mutability and Change",
          "title_cn": "Mutability and Change",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Mutability and Change.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Mutability and Change】。"
        },
        {
          "id": "legionaries-malignant-aura",
          "title": "Malignant Aura",
          "title_cn": "Malignant Aura",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Malignant Aura.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Malignant Aura】。"
        },
        {
          "id": "legionaries-sickening-captivation",
          "title": "Sickening Captivation",
          "title_cn": "Sickening Captivation",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Sickening Captivation.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Sickening Captivation】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "legionaries-legionary-aspiring-champion",
        "name": "Legionary Aspiring Champion",
        "nameCn": "Legionary Aspiring Champion",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 15,
        "weapons": [
          {
            "name": "Ranged",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "Range 8\", Piercing 1"
          },
          {
            "name": "Ranged",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Range 8\", Hot, Lethal 5+, Piercing 1"
          },
          {
            "name": "Ranged",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "Range 8\", Rending"
          },
          {
            "name": "Melee",
            "atk": 5,
            "hit": "4+",
            "dmg": "5/7",
            "rules": "Brutal"
          },
          {
            "name": "Melee",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "Shock"
          },
          {
            "name": "Melee",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "Lethal 5+"
          },
          {
            "name": "Melee",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Rending"
          }
        ],
        "abilities": [
          {
            "name": "In the Eyes of the Gods",
            "description": "Once during each of this operative's activations, if it incapacitates an enemy operative, add 1 to its APL stat until the end of that activation."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "legionaries-legionary-chosen",
        "name": "Legionary Chosen",
        "nameCn": "Legionary Chosen",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 15,
        "weapons": [
          {
            "name": "Ranged",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "Range 8\", Piercing 1"
          },
          {
            "name": "Ranged",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Range 8\", Hot, Lethal 5+, Piercing 1"
          },
          {
            "name": "Ranged",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "Range 8\", Rending"
          },
          {
            "name": "Melee",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/7",
            "rules": "Lethal 5+"
          }
        ],
        "abilities": [
          {
            "name": "Daemonic Aura",
            "description": "Whenever an enemy operative performs the Fall Back action while within control range of this operative, you can use this rule. If you do, roll one D6: on a 3+, that enemy operative cannot perform that action during that activation/counteraction (the AP spent on it is refunded)."
          },
          {
            "name": "Soul Gorge",
            "description": "After this operative fights or retaliates, if it isn't incapacitated, but it incapacitated an enemy operative during that sequence, it regains up to D3+1 lost wounds."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "legionaries-legionary-anointed",
        "name": "Legionary Anointed",
        "nameCn": "Legionary Anointed",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "Ranged",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Melee",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Rending"
          }
        ],
        "abilities": [
          {
            "name": "Unleash Daemon",
            "description": "Once per battle, when this operative is activated, you can use this rule. If you do, until the end of the battle:\n- This operative cannot perform the Pick Up Marker or mission actions (excluding Operate Hatch). If it's carrying a marker, it must immediately perform the Place Marker action for 0AP (this takes precedence over all other rules).\n- Normal and Critical Dmg of 4 or more inflicts 1 less damage on this operative. If this operative has the NURGLE keyword, you cannot reduce the damage of an attack dice by more than 1. In other words, you cannot use both rules to reduce Normal Dmg of 4 or more by 2.\n- Its daemonic claw has the Ceaseless and Lethal 5+ weapon rules."
          }
        ],
        "limited_abilities": {
          "unleash_daemon": {
            "type": "per_game",
            "name": "Unleash Daemon",
            "label": "Unleash Daemon",
            "used": false
          }
        },
        "keywords": []
      },
      {
        "id": "legionaries-legionary-balefire-acolyte",
        "name": "Legionary Balefire Acolyte",
        "nameCn": "Legionary Balefire Acolyte",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "Ranged",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Ranged",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "PSYCHIC, Blast 2\", 1\" Devastating 1, Saturate"
          },
          {
            "name": "Ranged",
            "atk": 5,
            "hit": "3+",
            "dmg": "3/3",
            "rules": "PSYCHIC, Saturate, Siphon Life"
          },
          {
            "name": "Melee",
            "atk": 5,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "PSYCHIC, Rending, Siphon Life"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "legionaries-legionary-butcher",
        "name": "Legionary Butcher",
        "nameCn": "Legionary Butcher",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Double-handed chainaxe",
            "atk": 5,
            "hit": "4+",
            "dmg": "5/7",
            "rules": "Brutal"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "legionaries-legionary-gunner",
        "name": "Legionary Gunner",
        "nameCn": "Legionary Gunner",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Flamer",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Range 8\", Saturate, Torrent 2\""
          },
          {
            "name": "Meltagun",
            "atk": 4,
            "hit": "3+",
            "dmg": "6/3",
            "rules": "Range 6\", Devastating 4, Piercing 2"
          },
          {
            "name": "Plasma gun (standard)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "Piercing 1"
          },
          {
            "name": "Plasma gun (supercharge)",
            "atk": 4,
            "hit": "3+",
            "dmg": "5/6",
            "rules": "Hot, Lethal 5+, Piercing 1"
          },
          {
            "name": "Fists",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "legionaries-legionary-heavy-gunner",
        "name": "Legionary Heavy Gunner",
        "nameCn": "Legionary Heavy Gunner",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Heavy bolter (focused)",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Heavy (Reposition only), Piercing Crits 1"
          },
          {
            "name": "Heavy bolter (sweeping)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Heavy (Reposition only), Piercing Crits 1, Torrent 1\""
          },
          {
            "name": "Missile launcher (frag)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "Blast 2\", Heavy (Reposition only)"
          },
          {
            "name": "Missile launcher (krak)",
            "atk": 4,
            "hit": "3+",
            "dmg": "5/7",
            "rules": "Heavy (Reposition only), Piercing 1"
          },
          {
            "name": "Reaper chaincannon (focused)",
            "atk": 5,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Ceaseless, Heavy (Reposition only), Punishing"
          },
          {
            "name": "Reaper chaincannon (sweeping)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Ceaseless, Heavy (Reposition only), Punishing, Torrent 2\""
          },
          {
            "name": "Fists",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "legionaries-legionary-icon-bearer",
        "name": "Legionary Icon Bearer",
        "nameCn": "Legionary Icon Bearer",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Boltgun",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Chainsword",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Fists",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "legionaries-legionary-shrivetalon",
        "name": "Legionary Shrivetalon",
        "nameCn": "Legionary Shrivetalon",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Flensing blades",
            "atk": 5,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "Lethal 5+"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "legionaries-legionary-warrior",
        "name": "Legionary Warrior",
        "nameCn": "Legionary Warrior",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Boltgun",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Chainsword",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Fists",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "mandrakes": {
    "slug": "mandrakes",
    "title_en": "Mandrakes",
    "title_cn": "曼德雷克阴影鬼灵",
    "archetypes": [
      "INFILTRATION",
      "RECON",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Umbral Entities",
        "title_cn": "Umbral Entities",
        "description": "5+ invulnerable save; immune to modifiers to defence stats/dice.",
        "description_cn": "5+ invulnerable save; immune to modifiers to defence stats/dice."
      },
      {
        "title": "Within Shadow",
        "title_cn": "Within Shadow",
        "description": "When Conceal within shadow terrain (or Heavy/Vantage shadow), cannot be targeted unless within 2\".",
        "description_cn": "When Conceal within shadow terrain (or Heavy/Vantage shadow), cannot be targeted unless within 2\"."
      },
      {
        "title": "Shadow Passage",
        "title_cn": "Shadow Passage",
        "description": "1 AP action to teleport from shadow terrain to another shadow terrain feature wholly within 2\" of shadow.",
        "description_cn": "1 AP action to teleport from shadow terrain to another shadow terrain feature wholly within 2\" of shadow."
      },
      {
        "title": "Soulstrike",
        "title_cn": "Soulstrike",
        "description": "Critical hits in melee inflict Soulstrike, causing mortal wounds or reducing enemy attack dice.",
        "description_cn": "Critical hits in melee inflict Soulstrike, causing mortal wounds or reducing enemy attack dice."
      }
    ],
    "faction_resources": [
      {
        "name": "Shadow Passage",
        "name_cn": "暗影穿梭使用数",
        "description": "Teleporting through darkness markers across the killzone seamlessly.",
        "description_cn": "借由杀戮区黑暗标记在暗影维度间隐秘穿梭传送的次数。",
        "min": 0,
        "max": 6,
        "start": 0
      },
      {
        "name": "Soul Harvest Points",
        "name_cn": "灵魂收割点数",
        "description": "Spiritual energy harvested from slain victims used to unleash balefire spells.",
        "description_cn": "从阵亡敌军身上收割的凄惨哀嚎灵魂，用于施展冥火恶咒与暗影强化。",
        "min": 0,
        "max": 10,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "mandrakes-creeping-horror",
          "title": "Creeping Horror",
          "title_cn": "Creeping Horror",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Creeping Horror during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Creeping Horror】战术增益。"
        },
        {
          "id": "mandrakes-gloaming-shroud",
          "title": "Gloaming Shroud",
          "title_cn": "Gloaming Shroud",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Gloaming Shroud during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Gloaming Shroud】战术增益。"
        },
        {
          "id": "mandrakes-blade-in-the-dark",
          "title": "Blade in the Dark",
          "title_cn": "Blade in the Dark",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Blade in the Dark during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Blade in the Dark】战术增益。"
        },
        {
          "id": "mandrakes-inescapable-nightmare",
          "title": "Inescapable Nightmare",
          "title_cn": "Inescapable Nightmare",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Inescapable Nightmare during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Inescapable Nightmare】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "mandrakes-slither-out-of-sight",
          "title": "Slither Out of Sight",
          "title_cn": "Slither Out of Sight",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Slither Out of Sight.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Slither Out of Sight】。"
        },
        {
          "id": "mandrakes-soul-feast",
          "title": "Soul Feast",
          "title_cn": "Soul Feast",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Soul Feast.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Soul Feast】。"
        },
        {
          "id": "mandrakes-nowhere-to-hide",
          "title": "Nowhere to Hide",
          "title_cn": "Nowhere to Hide",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Nowhere to Hide.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Nowhere to Hide】。"
        },
        {
          "id": "mandrakes-shadow-s-bite",
          "title": "Shadow's Bite",
          "title_cn": "Shadow's Bite",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Shadow's Bite.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Shadow's Bite】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "mandrakes-mandrake-nightfiend",
        "name": "MANDRAKE NIGHTFIEND",
        "nameCn": "MANDRAKE NIGHTFIEND",
        "apl": 2,
        "move": "7\"",
        "save": "5+",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "- Baleblast: Atk 4 | Hit 3+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Soulstrike",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "mandrakes-mandrake-abyssal",
        "name": "MANDRAKE ABYSSAL",
        "nameCn": "MANDRAKE ABYSSAL",
        "apl": 2,
        "move": "7\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Balesurge (blast): Atk 5 | Hit 3+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Blast 2\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Soulstrike",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "mandrakes-mandrake-chooser-of-the-flesh",
        "name": "MANDRAKE CHOOSER OF THE FLESH",
        "nameCn": "MANDRAKE CHOOSER OF THE FLESH",
        "apl": 2,
        "move": "7\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Baleblast: Atk 4 | Hit 3+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Soulstrike",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "mandrakes-mandrake-dirgemaw",
        "name": "MANDRAKE DIRGEMAW",
        "nameCn": "MANDRAKE DIRGEMAW",
        "apl": 2,
        "move": "7\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Baleblast: Atk 4 | Hit 3+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Soulstrike",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "mandrakes-mandrake-shadeweaver",
        "name": "MANDRAKE SHADEWEAVER",
        "nameCn": "MANDRAKE SHADEWEAVER",
        "apl": 2,
        "move": "7\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Baleblast: Atk 4 | Hit 3+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Soulstrike",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "mandrakes-mandrake-warrior",
        "name": "MANDRAKE WARRIOR",
        "nameCn": "MANDRAKE WARRIOR",
        "apl": 2,
        "move": "7\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "- Baleblast: Atk 4 | Hit 3+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Soulstrike",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "murderwing": {
    "slug": "murderwing",
    "title_en": "Murderwing",
    "title_cn": "凶残飞翼",
    "archetypes": [
      "SEEK & DESTROY",
      "INFILTRATION"
    ],
    "faction_rules": [
      {
        "title": ", JUMP PACK",
        "title_cn": ", JUMP PACK",
        "description": "Relevant part of last sentence of first paragraph changed\nto read:\n*'If it would **BOOST** during the **Charge** action, its move allowance cannot be higher than 6\".'*\n---",
        "description_cn": "Relevant part of last sentence of first paragraph changed\nto read:\n*'If it would **BOOST** during the **Charge** action, its move allowance cannot be higher than 6\".'*\n---"
      }
    ],
    "faction_resources": [
      {
        "name": "Damnation Points",
        "name_cn": "诅咒诅誓点数",
        "description": "Points earned through aerial executions and predatory dives, spent on profane dark pacts.",
        "description_cn": "空降俯冲猎杀与血腥斩首积累的诅咒点数，用于兑换恶魔恩赏与跳跃强化。",
        "min": 0,
        "max": 10,
        "start": 0
      },
      {
        "name": "Challenge Token",
        "name_cn": "宿敌决斗决绝令",
        "description": "Chaos Lord issue of challenge to enemy champions for supreme dominance.",
        "description_cn": "混沌领主向敌方首领下达的一对一死斗决绝令。",
        "min": 0,
        "max": 3,
        "start": 1
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "murderwing-predators-above",
          "title": "Predators Above",
          "title_cn": "Predators Above",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Predators Above during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Predators Above】战术增益。"
        },
        {
          "id": "murderwing-cull-the-weak",
          "title": "Cull the Weak",
          "title_cn": "Cull the Weak",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Cull the Weak during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Cull the Weak】战术增益。"
        },
        {
          "id": "murderwing-nightmare-on-high",
          "title": "Nightmare on High",
          "title_cn": "Nightmare on High",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Nightmare on High during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Nightmare on High】战术增益。"
        },
        {
          "id": "murderwing-instil-fear",
          "title": "Instil Fear",
          "title_cn": "Instil Fear",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Instil Fear during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Instil Fear】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "murderwing-malicious-narcissism",
          "title": "Malicious Narcissism",
          "title_cn": "Malicious Narcissism",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Malicious Narcissism.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Malicious Narcissism】。"
        },
        {
          "id": "murderwing-murderous-descent",
          "title": "Murderous Descent",
          "title_cn": "Murderous Descent",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Murderous Descent.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Murderous Descent】。"
        },
        {
          "id": "murderwing-long-forgotten-honour",
          "title": "Long Forgotten Honour",
          "title_cn": "Long Forgotten Honour",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Long Forgotten Honour.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Long Forgotten Honour】。"
        },
        {
          "id": "murderwing-wings-of-darkness",
          "title": "Wings of Darkness",
          "title_cn": "Wings of Darkness",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Wings of Darkness.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Wings of Darkness】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "murderwing-murderwing-curseclaw",
        "name": "MURDERWING CURSECLAW",
        "nameCn": "MURDERWING CURSECLAW",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Mutated claws",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Rending"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "murderwing-murderwing-depredator",
        "name": "MURDERWING DEPREDATOR",
        "nameCn": "MURDERWING DEPREDATOR",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Great chainaxe",
            "atk": 5,
            "hit": "4+",
            "dmg": "5/7",
            "rules": "Brutal"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "murderwing-murderwing-huntmaster",
        "name": "Murderwing Huntmaster",
        "nameCn": "Murderwing Huntmaster",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "murderwing-murderwing-raptor",
        "name": "Murderwing Raptor",
        "nameCn": "Murderwing Raptor",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Plasma pistol (standard)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "Range 8\", Piercing 1"
          },
          {
            "name": "Plasma pistol (supercharge)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Range 8\", Hot, Lethal 5+, Piercing 1"
          },
          {
            "name": "Chainsword",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "murderwing-murderwing-shrieker",
        "name": "Murderwing Shrieker",
        "nameCn": "Murderwing Shrieker (first card)",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Chainsword",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "murderwing-murderwing-skysear",
        "name": "MURDERWING SKYSEAR",
        "nameCn": "MURDERWING SKYSEAR",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "murderwing-murderwing-warp-talon",
        "name": "MURDERWING WARP TALON",
        "nameCn": "MURDERWING WARP TALON",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "murderwing-murderwing-chaos-lord",
        "name": "MURDERWING CHAOS LORD",
        "nameCn": "MURDERWING CHAOS LORD",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 15,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Plasma pistol (standard)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "Range 8\", Piercing 1"
          },
          {
            "name": "Plasma pistol (supercharge)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Range 8\", Hot, Lethal 5+, Piercing 1"
          },
          {
            "name": "Lightning claw",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Lethal 5+, Rending"
          },
          {
            "name": "Power fist",
            "atk": 4,
            "hit": "3+",
            "dmg": "5/7",
            "rules": "Brutal, Shock"
          },
          {
            "name": "Relic lightning claws",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "Ceaseless, Lethal 5+, Rending"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "murderwing-murderwing-champion",
        "name": "MURDERWING CHAMPION",
        "nameCn": "MURDERWING CHAMPION",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Plasma pistol (standard)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "Range 8\", Piercing 1"
          },
          {
            "name": "Plasma pistol (supercharge)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Range 8\", Hot, Lethal 5+, Piercing 1"
          },
          {
            "name": "Power fist",
            "atk": 4,
            "hit": "3+",
            "dmg": "5/7",
            "rules": "Brutal, Shock"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "nemesis-claw": {
    "slug": "nemesis-claw",
    "title_en": "Nemesis Claw",
    "title_cn": "午夜领主复仇之爪",
    "archetypes": [
      "INFILTRATION",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Astartes",
        "title_cn": "Astartes",
        "description": "double Shoot (one must be bolt) or double Fight; counteracts regardless of order.",
        "description_cn": "double Shoot (one must be bolt) or double Fight; counteracts regardless of order."
      },
      {
        "title": "In Midnight Clad",
        "title_cn": "In Midnight Clad",
        "description": "Obscured if > 8\" from visible enemy and within 1\" of Heavy terrain or underneath Vantage.",
        "description_cn": "Obscured if > 8\" from visible enemy and within 1\" of Heavy terrain or underneath Vantage."
      }
    ],
    "faction_resources": [
      {
        "name": "Prescience Points",
        "name_cn": "预见神谕点数",
        "description": "Visionary foresight points used to alter dice, cancel crits, or react out-of-turn.",
        "description_cn": "先见之眼预视未来的神谕点数，用于改写骰运、抵消暴击与插队先制行动。",
        "min": 0,
        "max": 6,
        "start": 2
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "nemesis-claw-we-have-come-for-you",
          "title": "We Have Come For You",
          "title_cn": "We Have Come For You",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from We Have Come For You during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【We Have Come For You】战术增益。"
        },
        {
          "id": "nemesis-claw-the-black-hunt",
          "title": "The Black Hunt",
          "title_cn": "The Black Hunt",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from The Black Hunt during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【The Black Hunt】战术增益。"
        },
        {
          "id": "nemesis-claw-preysight",
          "title": "Preysight",
          "title_cn": "Preysight",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Preysight during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Preysight】战术增益。"
        },
        {
          "id": "nemesis-claw-return-to-darkness",
          "title": "Return to Darkness",
          "title_cn": "Return to Darkness",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Return to Darkness during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Return to Darkness】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "nemesis-claw-vox-scream",
          "title": "Vox Scream",
          "title_cn": "Vox Scream",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Vox Scream.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Vox Scream】。"
        },
        {
          "id": "nemesis-claw-death-to-the-false-emperor",
          "title": "Death to the False Emperor",
          "title_cn": "Death to the False Emperor",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Death to the False Emperor.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Death to the False Emperor】。"
        },
        {
          "id": "nemesis-claw-proclivity-for-murder",
          "title": "Proclivity for Murder",
          "title_cn": "Proclivity for Murder",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Proclivity for Murder.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Proclivity for Murder】。"
        },
        {
          "id": "nemesis-claw-dirty-fighter",
          "title": "Dirty Fighter",
          "title_cn": "Dirty Fighter",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Dirty Fighter.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Dirty Fighter】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "nemesis-claw-night-lord-fearmonger",
        "name": "NIGHT LORD FEARMONGER",
        "nameCn": "NIGHT LORD FEARMONGER",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "- Scoped bolt pistol (short range): Atk 4 | Hit 3+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Lethal 5+",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "nemesis-claw-night-lord-gunner",
        "name": "NIGHT LORD GUNNER",
        "nameCn": "NIGHT LORD GUNNER",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "- Bolt pistol: Atk 4 | Hit 3+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "nemesis-claw-night-lord-heavy-gunner",
        "name": "NIGHT LORD HEAVY GUNNER",
        "nameCn": "NIGHT LORD HEAVY GUNNER",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "- Bolt pistol: Atk 4 | Hit 3+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "nemesis-claw-night-lord-screecher",
        "name": "NIGHT LORD SCREECHER",
        "nameCn": "NIGHT LORD SCREECHER",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "- Lightning claws: Atk 5 | Hit 3+ | Dmg 4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5 | WR: Ceaseless",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Lethal 5+",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "nemesis-claw-night-lord-skinthief",
        "name": "NIGHT LORD SKINTHIEF",
        "nameCn": "NIGHT LORD SKINTHIEF",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "- Bolt pistol: Atk 4 | Hit 3+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "nemesis-claw-night-lord-ventrilokar",
        "name": "NIGHT LORD VENTRILOKAR",
        "nameCn": "NIGHT LORD VENTRILOKAR",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "- Bolt pistol: Atk 4 | Hit 3+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "nemesis-claw-night-lord-warrior",
        "name": "NIGHT LORD WARRIOR",
        "nameCn": "NIGHT LORD WARRIOR",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "- Bolt pistol: Atk 4 | Hit 3+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "nemesis-claw-vox-scream",
        "name": "VOX SCREAM",
        "nameCn": "VOX SCREAM (1 CP)",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 15,
        "weapons": [
          {
            "name": "- Bolt pistol: Atk 4 | Hit 3+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "keywords": []
      },
      {
        "id": "nemesis-claw-night-lord-visionary",
        "name": "NIGHT LORD VISIONARY",
        "nameCn": "NIGHT LORD VISIONARY",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "- Scoped bolt pistol (short range): Atk 4 | Hit 3+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Lethal 5+",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "keywords": []
      }
    ]
  },
  "novitiates": {
    "slug": "novitiates",
    "title_en": "Novitiates",
    "title_cn": "修女见习生",
    "archetypes": [
      "SECURITY",
      "RECON"
    ],
    "faction_rules": [
      {
        "title": ": ACTS OF FAITH",
        "title_cn": ": ACTS OF FAITH",
        "description": "Such is the zeal of the Adepta Sororitas that in their presence the Emperor's divine will is made manifest.\nIn the Ready step of each Strategy phase, you gain a number of Faith points equal to half the number of friendly NOVITIATE operatives that haven't been incapacitated (rounding up).\nWhenever a friendly NOVITIATE operative is shooting, fighting or retaliating, or an operative is shooting it, in the Roll Attack Dice (or Roll Defence Dice step if an operative is shooting it), you can spend your Faith points to use one ACT OF FAITH. You cannot use more than one ACT OF FAITH per sequence, and their costs and effects are as follows:\n- **GUIDANCE** (1 Faith Point): You can re-roll one of your dice.\n- **BLESSING** (2 Faith Points): You can retain one of your normal successes as a critical success instead.\n- **INTERVENTION** (3 Faith Points): You can retain one of your fails as a normal success instead of discarding it.\n---",
        "description_cn": "Such is the zeal of the Adepta Sororitas that in their presence the Emperor's divine will is made manifest.\nIn the Ready step of each Strategy phase, you gain a number of Faith points equal to half the number of friendly NOVITIATE operatives that haven't been incapacitated (rounding up).\nWhenever a friendly NOVITIATE operative is shooting, fighting or retaliating, or an operative is shooting it, in the Roll Attack Dice (or Roll Defence Dice step if an operative is shooting it), you can spend your Faith points to use one ACT OF FAITH. You cannot use more than one ACT OF FAITH per sequence, and their costs and effects are as follows:\n- **GUIDANCE** (1 Faith Point): You can re-roll one of your dice.\n- **BLESSING** (2 Faith Points): You can retain one of your normal successes as a critical success instead.\n- **INTERVENTION** (3 Faith Points): You can retain one of your fails as a normal success instead of discarding it.\n---"
      }
    ],
    "faction_resources": [
      {
        "name": "Faith Points Pool",
        "name_cn": "信仰点数储备池",
        "description": "Acts of Faith points spent to turn failed dice into successes, heal operatives, or perform miracles.",
        "description_cn": "践行神圣信条积累的信仰奇迹点数，用于将失败骰转化为关键成功与免死神迹。",
        "min": 0,
        "max": 10,
        "start": 3
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "novitiates-ardent-vengeance",
          "title": "Ardent Vengeance",
          "title_cn": "Ardent Vengeance",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Ardent Vengeance during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Ardent Vengeance】战术增益。"
        },
        {
          "id": "novitiates-defenders-of-the-faith",
          "title": "Defenders of the Faith",
          "title_cn": "Defenders of the Faith",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Defenders of the Faith during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Defenders of the Faith】战术增益。"
        },
        {
          "id": "novitiates-blessed-rejuvenation",
          "title": "Blessed Rejuvenation",
          "title_cn": "Blessed Rejuvenation",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Blessed Rejuvenation during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Blessed Rejuvenation】战术增益。"
        },
        {
          "id": "novitiates-righteous-advance",
          "title": "Righteous Advance",
          "title_cn": "Righteous Advance",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Righteous Advance during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Righteous Advance】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "novitiates-glorious-martyrdom",
          "title": "Glorious Martyrdom",
          "title_cn": "Glorious Martyrdom",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Glorious Martyrdom.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Glorious Martyrdom】。"
        },
        {
          "id": "novitiates-blazing-inferno",
          "title": "Blazing Inferno",
          "title_cn": "Blazing Inferno",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Blazing Inferno.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Blazing Inferno】。"
        },
        {
          "id": "novitiates-blinding-aura",
          "title": "Blinding Aura",
          "title_cn": "Blinding Aura",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Blinding Aura.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Blinding Aura】。"
        },
        {
          "id": "novitiates-guided-by-faith",
          "title": "Guided by Faith",
          "title_cn": "Guided by Faith",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Guided by Faith.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Guided by Faith】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "novitiates-novitiate-condemnor",
        "name": "NOVITIATE CONDEMNOR",
        "nameCn": "NOVITIATE CONDEMNOR",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "- Condemnor stakethrower: Atk 4 | Hit 3+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3 | WR: Anti-PSYKER",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Devastating 2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Piercing Crits 1",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Silent",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "novitiates-novitiate-dialogus",
        "name": "NOVITIATE DIALOGUS",
        "nameCn": "NOVITIATE DIALOGUS",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "- Autopistol: Atk 4 | Hit 4+ | Dmg 2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "novitiates-novitiate-duellist",
        "name": "NOVITIATE DUELLIST",
        "nameCn": "NOVITIATE DUELLIST",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "- Autopistol: Atk 4 | Hit 4+ | Dmg 2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "novitiates-novitiate-exactor",
        "name": "NOVITIATE EXACTOR",
        "nameCn": "NOVITIATE EXACTOR",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "- Neural whips (ranged): Atk 5 | Hit 3+ | Dmg 2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3 | WR: Range 3\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Lethal 5+",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Stun",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "novitiates-novitiate-hospitaller",
        "name": "NOVITIATE HOSPITALLER",
        "nameCn": "NOVITIATE HOSPITALLER",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "- Autopistol: Atk 4 | Hit 4+ | Dmg 2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "novitiates-novitiate-militant",
        "name": "NOVITIATE MILITANT",
        "nameCn": "NOVITIATE MILITANT",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "- Autogun: Atk 4 | Hit 4+ | Dmg 2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3 | WR: -",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "novitiates-novitiate-penitent",
        "name": "NOVITIATE PENITENT",
        "nameCn": "NOVITIATE PENITENT",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "- Autopistol: Atk 4 | Hit 4+ | Dmg 2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "novitiates-novitiate-preceptor",
        "name": "NOVITIATE PRECEPTOR",
        "nameCn": "NOVITIATE PRECEPTOR",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "- Mace of the Righteous: Atk 4 | Hit 4+ | Dmg 5",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5 | WR: Brutal",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Severe",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "novitiates-novitiate-pronatus",
        "name": "NOVITIATE PRONATUS",
        "nameCn": "NOVITIATE PRONATUS",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "- Autopistol: Atk 4 | Hit 4+ | Dmg 2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "novitiates-novitiate-purgatus",
        "name": "NOVITIATE PURGATUS",
        "nameCn": "NOVITIATE PURGATUS",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "- Ministorum flamer: Atk 4 | Hit 2+ | Dmg 4",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "4 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Saturate",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Torrent 2\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "novitiates-novitiate-reliquarius",
        "name": "NOVITIATE RELIQUARIUS",
        "nameCn": "NOVITIATE RELIQUARIUS",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "- Autopistol: Atk 4 | Hit 4+ | Dmg 2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "novitiates-blazing-inferno",
        "name": "BLAZING INFERNO",
        "nameCn": "BLAZING INFERNO (1 CP)",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "- Plasma pistol (standard): Atk 4 | Hit 3+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "5 | WR: Range 8\"",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Piercing 1",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "keywords": []
      },
      {
        "id": "novitiates-novitiate-superior",
        "name": "NOVITIATE SUPERIOR",
        "nameCn": "NOVITIATE SUPERIOR",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "- Condemnor stakethrower: Atk 4 | Hit 3+ | Dmg 3",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "3 | WR: Anti-PSYKER",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Devastating 2",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Piercing Crits 1",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Silent",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "keywords": []
      }
    ]
  },
  "pathfinders": {
    "slug": "pathfinders",
    "title_en": "Pathfinders",
    "title_cn": "钛族寻路者",
    "archetypes": [
      "RECON",
      "INFILTRATION"
    ],
    "faction_rules": [
      {
        "title": "Markerlights",
        "title_cn": "Markerlights",
        "description": "1AP action placing Markerlight tokens (up to 4) on an enemy. Missing Markerlight benefit escalation table: 1 Token: Saturate and Balanced 2 Tokens: +1 Hit stat (max 3+) 3 Tokens: Target cannot be Obscured 4 Tokens: Seek Light 5 Tokens: Seek",
        "description_cn": "1AP action placing Markerlight tokens (up to 4) on an enemy. Missing Markerlight benefit escalation table: 1 Token: Saturate and Balanced 2 Tokens: +1 Hit stat (max 3+) 3 Tokens: Target cannot be Obscured 4 Tokens: Seek Light 5 Tokens: Seek"
      }
    ],
    "faction_resources": [
      {
        "name": "Markerlight Tokens",
        "name_cn": "引导标记光指示物",
        "description": "Laser targets painting enemy operatives to improve ballistic accuracy and deny cover.",
        "description_cn": "激光引导标记光束照射敌方特工，全面提升全队射击命中并剥夺遮蔽掩护。",
        "min": 0,
        "max": 10,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "pathfinders-recon-sweep",
          "title": "Recon Sweep",
          "title_cn": "Recon Sweep",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Recon Sweep during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Recon Sweep】战术增益。"
        },
        {
          "id": "pathfinders-suppressing-fire",
          "title": "Suppressing Fire",
          "title_cn": "Suppressing Fire",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Suppressing Fire during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Suppressing Fire】战术增益。"
        },
        {
          "id": "pathfinders-bonded",
          "title": "Bonded",
          "title_cn": "Bonded",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Bonded during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Bonded】战术增益。"
        },
        {
          "id": "pathfinders-take-cover",
          "title": "Take Cover",
          "title_cn": "Take Cover",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Take Cover during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Take Cover】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "pathfinders-a-worthy-cause",
          "title": "A Worthy Cause",
          "title_cn": "A Worthy Cause",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for A Worthy Cause.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【A Worthy Cause】。"
        },
        {
          "id": "pathfinders-supporting-fire",
          "title": "Supporting Fire",
          "title_cn": "Supporting Fire",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Supporting Fire.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Supporting Fire】。"
        },
        {
          "id": "pathfinders-saviour-protocols",
          "title": "Saviour Protocols",
          "title_cn": "Saviour Protocols",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Saviour Protocols.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Saviour Protocols】。"
        },
        {
          "id": "pathfinders-point-blank-fusillade",
          "title": "Point-Blank Fusillade",
          "title_cn": "Point-Blank Fusillade",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Point-Blank Fusillade.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Point-Blank Fusillade】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "pathfinders-shas'ui-pathfinder",
        "name": "SHAS'UI PATHFINDER",
        "nameCn": "SHAS'UI PATHFINDER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Pulse carbine",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "pathfinders-assault-grenadier-pathfinder",
        "name": "ASSAULT GRENADIER PATHFINDER",
        "nameCn": "ASSAULT GRENADIER PATHFINDER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Fusion grenade",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/3",
            "rules": "-"
          },
          {
            "name": "Pulse carbine",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "5+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "pathfinders-blooded-pathfinder",
        "name": "BLOODED PATHFINDER",
        "nameCn": "BLOODED PATHFINDER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Suppressed pulse carbine",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Bionic arm",
            "atk": 3,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "pathfinders-comms-specialist-pathfinder",
        "name": "COMMS SPECIALIST PATHFINDER",
        "nameCn": "COMMS SPECIALIST PATHFINDER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Pulse carbine",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "5+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "pathfinders-drone-controller-pathfinder",
        "name": "DRONE CONTROLLER PATHFINDER",
        "nameCn": "DRONE CONTROLLER PATHFINDER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Pulse carbine",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "5+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "pathfinders-marksman-pathfinder",
        "name": "MARKSMAN PATHFINDER",
        "nameCn": "MARKSMAN PATHFINDER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Marksman rail rifle (standard)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/4",
            "rules": "-"
          },
          {
            "name": "Marksman rail rifle (dart round)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "5+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "pathfinders-medical-technician-pathfinder",
        "name": "MEDICAL TECHNICIAN PATHFINDER",
        "nameCn": "MEDICAL TECHNICIAN PATHFINDER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Pulse carbine",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "5+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "pathfinders-shas'la-pathfinder",
        "name": "SHAS'LA PATHFINDER",
        "nameCn": "SHAS'LA PATHFINDER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Pulse carbine",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "5+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "pathfinders-transpectral-interference-path",
        "name": "TRANSPECTRAL INTERFERENCE PATHFINDER",
        "nameCn": "TRANSPECTRAL INTERFERENCE PATHFINDER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Pulse carbine",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "5+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "pathfinders-mb3-recon-drone",
        "name": "MB3 RECON DRONE",
        "nameCn": "MB3 RECON DRONE",
        "apl": 3,
        "move": "",
        "save": "",
        "maxWounds": 2,
        "weapons": [
          {
            "name": "Burst cannon (focused)",
            "atk": 5,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Burst cannon (sweeping)",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Ram",
            "atk": 3,
            "hit": "5+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "pathfinders-mv1-gun-drone",
        "name": "MV1 GUN DRONE",
        "nameCn": "MV1 GUN DRONE",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Twin pulse carbine",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Ram",
            "atk": 3,
            "hit": "5+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "pathfinders-mv4-shield-drone",
        "name": "MV4 SHIELD DRONE",
        "nameCn": "MV4 SHIELD DRONE",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Ram",
            "atk": 3,
            "hit": "5+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "pathfinders-mv7-marker-drone",
        "name": "MV7 MARKER DRONE",
        "nameCn": "MV7 MARKER DRONE",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Ram",
            "atk": 3,
            "hit": "5+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "pathfinders-mv31-pulse-accelerator-drone",
        "name": "MV31 PULSE ACCELERATOR DRONE",
        "nameCn": "MV31 PULSE ACCELERATOR DRONE",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Ram",
            "atk": 3,
            "hit": "5+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "pathfinders-mv33-grav-inhibitor-drone",
        "name": "MV33 GRAV-INHIBITOR DRONE",
        "nameCn": "MV33 GRAV-INHIBITOR DRONE",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Ram",
            "atk": 3,
            "hit": "5+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "phobos-strike-team": {
    "slug": "phobos-strike-team",
    "title_en": "Phobos Strike Team",
    "title_cn": "潜行先锋星际战士",
    "archetypes": [
      "RECON",
      "INFILTRATION",
      "SECURITY"
    ],
    "faction_rules": [
      {
        "title": "Omni-Scrambler",
        "title_cn": "Omni-Scrambler",
        "description": "Strategic Gambit: delays an enemy operative's activation until after equivalent activations.",
        "description_cn": "Strategic Gambit: delays an enemy operative's activation until after equivalent activations."
      },
      {
        "title": "Terror",
        "title_cn": "Terror",
        "description": "enemies within 3\" of Reivers spend +1 AP for mission/pick up actions and contest with -1 APL.",
        "description_cn": "enemies within 3\" of Reivers spend +1 AP for mission/pick up actions and contest with -1 APL."
      },
      {
        "title": "Multi-Spectrum Array",
        "title_cn": "Multi-Spectrum Array",
        "description": "Incursors ignore Obscured when shooting.",
        "description_cn": "Incursors ignore Obscured when shooting."
      },
      {
        "title": "Astartes",
        "title_cn": "Astartes",
        "description": "double Shoot (at least one bolt) or double Fight; counteracts in any order.",
        "description_cn": "double Shoot (at least one bolt) or double Fight; counteracts in any order."
      }
    ],
    "faction_resources": [
      {
        "name": "Omni-scrambler Target",
        "name_cn": "全向扰频压制目标",
        "description": "Enemy operative affected by scrambler tech, delaying its activation and denying tactical orders.",
        "description_cn": "被潜锋全向扰频器信号锁定的敌兵特工，强行延迟其激活次序并封杀战术命令。",
        "min": 0,
        "max": 1,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "phobos-strike-team-guerrilla-warfare",
          "title": "Guerrilla Warfare",
          "title_cn": "Guerrilla Warfare",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Guerrilla Warfare during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Guerrilla Warfare】战术增益。"
        },
        {
          "id": "phobos-strike-team-and-they-shall-know-no-fear",
          "title": "And They Shall Know No Fear",
          "title_cn": "And They Shall Know No Fear",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from And They Shall Know No Fear during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【And They Shall Know No Fear】战术增益。"
        },
        {
          "id": "phobos-strike-team-deadly-shots",
          "title": "Deadly Shots",
          "title_cn": "Deadly Shots",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Deadly Shots during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Deadly Shots】战术增益。"
        },
        {
          "id": "phobos-strike-team-lethal-assaults",
          "title": "Lethal Assaults",
          "title_cn": "Lethal Assaults",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Lethal Assaults during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Lethal Assaults】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "phobos-strike-team-patient-ambush",
          "title": "Patient Ambush",
          "title_cn": "Patient Ambush",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Patient Ambush.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Patient Ambush】。"
        },
        {
          "id": "phobos-strike-team-critical-shot",
          "title": "Critical Shot",
          "title_cn": "Critical Shot",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Critical Shot.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Critical Shot】。"
        },
        {
          "id": "phobos-strike-team-transhuman-physiology",
          "title": "Transhuman Physiology",
          "title_cn": "Transhuman Physiology",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Transhuman Physiology.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Transhuman Physiology】。"
        },
        {
          "id": "phobos-strike-team-stealth-assault",
          "title": "Stealth Assault",
          "title_cn": "Stealth Assault",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Stealth Assault.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Stealth Assault】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "phobos-strike-team-渗透军士",
        "name": "渗透军士",
        "nameCn": "渗透军士 (Infiltrator Sergeant)",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 13,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "phobos-strike-team-侵入军士",
        "name": "侵入军士",
        "nameCn": "侵入军士 (Incursor Sergeant)",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 13,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "phobos-strike-team-劫掠军士",
        "name": "劫掠军士",
        "nameCn": "劫掠军士 (Reiver Sergeant)",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 13,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "phobos-strike-team-渗透通讯兵",
        "name": "渗透通讯兵",
        "nameCn": "渗透通讯兵 (Infiltrator Commsman)",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 12,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "phobos-strike-team-渗透螺旋医者",
        "name": "渗透螺旋医者",
        "nameCn": "渗透螺旋医者 (Infiltrator Helix Adept)",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 12,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "phobos-strike-team-渗透破坏兵",
        "name": "渗透破坏兵",
        "nameCn": "渗透破坏兵 (Infiltrator Saboteur)",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 12,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "phobos-strike-team-渗透老兵",
        "name": "渗透老兵",
        "nameCn": "渗透老兵 (Infiltrator Veteran)",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 12,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "phobos-strike-team-渗透破阵通讯兵",
        "name": "渗透破阵通讯兵",
        "nameCn": "渗透破阵通讯兵 (Infiltrator Voxbreaker)",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 12,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "phobos-strike-team-渗透战士",
        "name": "渗透战士",
        "nameCn": "渗透战士 (Infiltrator Warrior)",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 12,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "phobos-strike-team-侵入神射手",
        "name": "侵入神射手",
        "nameCn": "侵入神射手 (Incursor Marksman)",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 12,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "phobos-strike-team-侵入布雷兵",
        "name": "侵入布雷兵",
        "nameCn": "侵入布雷兵 (Incursor Minelayer)",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 12,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "phobos-strike-team-侵入战士",
        "name": "侵入战士",
        "nameCn": "侵入战士 (Incursor Warrior)",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 12,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "phobos-strike-team-劫掠战士",
        "name": "劫掠战士",
        "nameCn": "劫掠战士 (Reiver Warrior)",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 12,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "plague-marines": {
    "slug": "plague-marines",
    "title_en": "Plague Marines",
    "title_cn": "瘟疫星际战士",
    "archetypes": [
      "SECURITY",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Astartes",
        "title_cn": "Astartes",
        "description": "Can perform two Shoot actions or two Fight actions during activation. Can counteract regardless of order.",
        "description_cn": "Can perform two Shoot actions or two Fight actions during activation. Can counteract regardless of order."
      },
      {
        "title": "Disgustingly Resilient",
        "title_cn": "Disgustingly Resilient",
        "description": "Whenever attack dice inflict 3+ damage, roll D6: on 4+, subtract 1 from inflicted damage.",
        "description_cn": "Whenever attack dice inflict 3+ damage, roll D6: on 4+, subtract 1 from inflicted damage."
      },
      {
        "title": "Poison",
        "title_cn": "Poison",
        "description": "Weapons inflict Poison tokens on target when damage is dealt. Enemy with Poison token suffers 1 damage whenever activated.",
        "description_cn": "Weapons inflict Poison tokens on target when damage is dealt. Enemy with Poison token suffers 1 damage whenever activated."
      }
    ],
    "faction_resources": [
      {
        "name": "Poison Tokens",
        "name_cn": "剧毒疽疫指示物",
        "description": "Contagions spreading to enemies, reducing their Movement and draining their wounds.",
        "description_cn": "蔓延至敌兵躯体的恶臭脓疽毒素，扣减其移动力并在每回合持续造成耐伤折损。",
        "min": 0,
        "max": 10,
        "start": 0
      },
      {
        "name": "Contagion Aura",
        "name_cn": "腐败疫病光环",
        "description": "Nurgle foul stench weakening nearby enemies in close proximity.",
        "description_cn": "纳垢慈父的腐烂恶臭光环，削弱周边所有敌方特工的防御豁免。",
        "min": 0,
        "max": 4,
        "start": 1
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "plague-marines-contagion",
          "title": "Contagion",
          "title_cn": "Contagion",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Contagion during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Contagion】战术增益。"
        },
        {
          "id": "plague-marines-lumbering-death",
          "title": "Lumbering Death",
          "title_cn": "Lumbering Death",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Lumbering Death during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Lumbering Death】战术增益。"
        },
        {
          "id": "plague-marines-cloud-of-flies",
          "title": "Cloud of Flies",
          "title_cn": "Cloud of Flies",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Cloud of Flies during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Cloud of Flies】战术增益。"
        },
        {
          "id": "plague-marines-nurglings",
          "title": "Nurglings",
          "title_cn": "Nurglings",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Nurglings during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Nurglings】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "plague-marines-virulent-poison",
          "title": "Virulent Poison",
          "title_cn": "Virulent Poison",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Virulent Poison.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Virulent Poison】。"
        },
        {
          "id": "plague-marines-poisonous-demise",
          "title": "Poisonous Demise",
          "title_cn": "Poisonous Demise",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Poisonous Demise.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Poisonous Demise】。"
        },
        {
          "id": "plague-marines-sickening-resilience",
          "title": "Sickening Resilience",
          "title_cn": "Sickening Resilience",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Sickening Resilience.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Sickening Resilience】。"
        },
        {
          "id": "plague-marines-curse-of-rot",
          "title": "Curse of Rot",
          "title_cn": "Curse of Rot",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Curse of Rot.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Curse of Rot】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "plague-marines-plague-marine-champion",
        "name": "PLAGUE MARINE CHAMPION",
        "nameCn": "PLAGUE MARINE CHAMPION",
        "apl": 3,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 15,
        "weapons": [
          {
            "name": "■■■ Plasma pistol (standard)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "Range 8\", Piercing 1"
          },
          {
            "name": "■■■ Plasma pistol (supercharge)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Range 8\", Hot, Lethal 5+, Piercing 1"
          },
          {
            "name": "⚔ Plague sword",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Severe, Poison, Toxic"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "plague-marines-plague-marine-bombardier",
        "name": "PLAGUE MARINE BOMBARDIER",
        "nameCn": "PLAGUE MARINE BOMBARDIER",
        "apl": 3,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "■■■ Boltgun",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "⚔ Fists",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "plague-marines-plague-marine-fighter",
        "name": "PLAGUE MARINE FIGHTER",
        "nameCn": "PLAGUE MARINE FIGHTER",
        "apl": 3,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "■■■ Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "⚔ Flail of Corruption",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Brutal, Severe, Shock, Poison"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "plague-marines-plague-marine-heavy-gunner",
        "name": "PLAGUE MARINE HEAVY GUNNER",
        "nameCn": "PLAGUE MARINE HEAVY GUNNER",
        "apl": 3,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "■■■ Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "■■■ Plague spewer",
            "atk": 5,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Range 7\", Saturate, Severe, Torrent 2\", Poison"
          },
          {
            "name": "⚔ Fists",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "plague-marines-plague-marine-icon-bearer",
        "name": "Plague Marine Icon Bearer",
        "nameCn": "Plague Marine Icon Bearer",
        "apl": 3,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Plague knife",
            "atk": 5,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Severe, Poison"
          }
        ],
        "abilities": [
          {
            "name": "Icon Bearer",
            "description": "Whenever determining control of a marker, treat this operative's APL stat as 1 higher. Note this isn't a change to its APL stat, so any changes are cumulative with this.\n- **Icon of Contagion**: Whenever this operative is within your opponent's territory, the Contagion strategy ploy costs you 0CP."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "plague-marines-malignant-plaguecaster",
        "name": "Malignant Plaguecaster",
        "nameCn": "Malignant Plaguecaster (front)",
        "apl": 3,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "Entropy",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/7",
            "rules": "PSYCHIC, Range 7\", Saturate, Severe, Poison"
          },
          {
            "name": "Plague wind",
            "atk": 6,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "PSYCHIC, Saturate, Severe, Torrent 1\", Poison"
          },
          {
            "name": "Corrupted staff",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "PSYCHIC, Severe, Shock, Stun, Poison"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "plague-marines-plague-marine-warrior",
        "name": "Plague Marine Warrior",
        "nameCn": "Plague Marine Warrior",
        "apl": 3,
        "move": "5\"",
        "save": "3+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "Boltgun",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Toxic"
          },
          {
            "name": "Plague knife",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Severe, Poison"
          }
        ],
        "abilities": [
          {
            "name": "Repulsive Fortitude",
            "description": "Whenever an operative is shooting this operative, defence dice results of 5+ are critical successes.\n- *Toxic: Whenever this operative is using this weapon against an enemy operative that had one of your Poison tokens at the start of that action, add 1 to both Dmg stats of this weapon."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "ratlings": {
    "slug": "ratlings",
    "title_en": "Ratlings",
    "title_cn": "矮人狙击手",
    "archetypes": [
      "RECON",
      "INFILTRATION"
    ],
    "faction_rules": [
      {
        "title": "Scarper",
        "title_cn": "Scarper",
        "description": "At the end of every enemy operative's activation, 1 friendly Ratling operative within 6\" can perform a free `Dash` action.",
        "description_cn": "At the end of every enemy operative's activation, 1 friendly Ratling operative within 6\" can perform a free `Dash` action."
      },
      {
        "title": "Diminutive",
        "title_cn": "Diminutive",
        "description": "Operatives treated as concealed when behind Light cover regardless of line of sight from vantage points.",
        "description_cn": "Operatives treated as concealed when behind Light cover regardless of line of sight from vantage points."
      }
    ],
    "faction_resources": [
      {
        "name": "Scarper Reaction",
        "name_cn": "溜之大吉反应次数",
        "description": "Nimble ratlings immediately dashing away after shooting before enemy can retaliate.",
        "description_cn": "身形矮小敏捷的半身人射击后立即执行的免费撤退疾跑反应次数。",
        "min": 0,
        "max": 4,
        "start": 1
      },
      {
        "name": "Target Designation",
        "name_cn": "瞄准标识指示物",
        "description": "Spotter marks placed on enemy operatives to ensure devastating headshots.",
        "description_cn": "观察手为全队神射手标记的致命狙击定位标识，赋予极高爆头伤害。",
        "min": 0,
        "max": 4,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "ratlings-sniper-positions",
          "title": "Sniper Positions",
          "title_cn": "Sniper Positions",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Sniper Positions during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Sniper Positions】战术增益。"
        },
        {
          "id": "ratlings-crack-shots",
          "title": "Crack Shots",
          "title_cn": "Crack Shots",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Crack Shots during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Crack Shots】战术增益。"
        },
        {
          "id": "ratlings-shifty",
          "title": "Shifty",
          "title_cn": "Shifty",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Shifty during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Shifty】战术增益。"
        },
        {
          "id": "ratlings-frontline-assault",
          "title": "Frontline Assault",
          "title_cn": "Frontline Assault",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Frontline Assault during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Frontline Assault】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "ratlings-survival-instincts",
          "title": "Survival Instincts",
          "title_cn": "Survival Instincts",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Survival Instincts.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Survival Instincts】。"
        },
        {
          "id": "ratlings-sharpshot",
          "title": "Sharpshot",
          "title_cn": "Sharpshot",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Sharpshot.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Sharpshot】。"
        },
        {
          "id": "ratlings-larcenous",
          "title": "Larcenous",
          "title_cn": "Larcenous",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Larcenous.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Larcenous】。"
        },
        {
          "id": "ratlings-shoot-and-hide",
          "title": "Shoot and Hide",
          "title_cn": "Shoot and Hide",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Shoot and Hide.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Shoot and Hide】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "ratlings-ratling-fixer",
        "name": "RATLING FIXER",
        "nameCn": "RATLING FIXER",
        "apl": 2,
        "move": "5\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Battle rifle",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Sniper rifle (mobile)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Sniper rifle (stationary)",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Devastating 3, Heavy"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "5+",
            "dmg": "1/2",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "ratlings-ratling-battlemutt",
        "name": "RATLING BATTLEMUTT",
        "nameCn": "RATLING BATTLEMUTT",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 4,
        "weapons": [
          {
            "name": "Bite",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "ratlings-bullgryn",
        "name": "BULLGRYN",
        "nameCn": "BULLGRYN",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 16,
        "weapons": [
          {
            "name": "Grenadier gauntlet",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/5",
            "rules": "Blast 2\""
          },
          {
            "name": "Power maul",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "Shock"
          },
          {
            "name": "Brute shield",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Slabshield",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "ratlings-ogryn",
        "name": "OGRYN",
        "nameCn": "OGRYN",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 16,
        "weapons": [
          {
            "name": "Ripper gun",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Range 8\", Punishing"
          },
          {
            "name": "Bayonet",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "ratlings-ratling-big-shot",
        "name": "RATLING BIG SHOT",
        "nameCn": "RATLING BIG SHOT",
        "apl": 2,
        "move": "5\"",
        "save": "5+",
        "maxWounds": 6,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "ratlings-ratling-bomber",
        "name": "RATLING BOMBER",
        "nameCn": "RATLING BOMBER",
        "apl": 2,
        "move": "5\"",
        "save": "4+",
        "maxWounds": 6,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "ratlings-ratling-hardbit",
        "name": "RATLING HARDBIT",
        "nameCn": "RATLING HARDBIT",
        "apl": 2,
        "move": "5\"",
        "save": "5+",
        "maxWounds": 6,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "ratlings-ratling-raider",
        "name": "RATLING RAIDER",
        "nameCn": "RATLING RAIDER",
        "apl": 2,
        "move": "5\"",
        "save": "5+",
        "maxWounds": 6,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "ratlings-ratling-sneak",
        "name": "RATLING SNEAK",
        "nameCn": "RATLING SNEAK",
        "apl": 2,
        "move": "5\"",
        "save": "5+",
        "maxWounds": 6,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "ratlings-ratling-sniper",
        "name": "RATLING SNIPER",
        "nameCn": "RATLING SNIPER",
        "apl": 2,
        "move": "5\"",
        "save": "5+",
        "maxWounds": 6,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "ratlings-ratling-spotter",
        "name": "Ratling Spotter",
        "nameCn": "Ratling Spotter",
        "apl": 2,
        "move": "5\"",
        "save": "5+",
        "maxWounds": 6,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "ratlings-ratling-stashmaster",
        "name": "Ratling Stashmaster",
        "nameCn": "Ratling Stashmaster",
        "apl": 2,
        "move": "5\"",
        "save": "5+",
        "maxWounds": 6,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "ratlings-ratling-vox-thief",
        "name": "Ratling Vox-Thief",
        "nameCn": "Ratling Vox-Thief",
        "apl": 2,
        "move": "5\"",
        "save": "5+",
        "maxWounds": 6,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "raveners": {
    "slug": "raveners",
    "title_en": "Raveners",
    "title_cn": "雷文纳地穴狂龙",
    "archetypes": [
      "SEEK & DESTROY",
      "INFILTRATION"
    ],
    "faction_rules": [
      {
        "title": "Burrow",
        "title_cn": "Burrow",
        "description": "During setup, first 2 must be on killzone; other 3 can start `Underground`. Underground operatives can only perform 1 AP `Burrow` action to emerge on TUNNEL, or dive underground from TUNNEL.",
        "description_cn": "During setup, first 2 must be on killzone; other 3 can start `Underground`. Underground operatives can only perform 1 AP `Burrow` action to emerge on TUNNEL, or dive underground from TUNNEL."
      },
      {
        "title": "Tunnel",
        "title_cn": "Tunnel",
        "description": "Deploy Tunnel marker '0' on drop zone edge. At TP 1–4 Strategic Gambits, place markers 1, 2, 3, 4 sequentially within 5\" of previous. The path between markers is the `TUNNEL`.",
        "description_cn": "Deploy Tunnel marker '0' on drop zone edge. At TP 1–4 Strategic Gambits, place markers 1, 2, 3, 4 sequentially within 5\" of previous. The path between markers is the `TUNNEL`."
      },
      {
        "title": "Predatory Instincts",
        "title_cn": "Predatory Instincts",
        "description": "Can perform 2 `Fight` actions per activation. Can Counteract regardless of order; can change order or perform free `Burrow` on counteract.",
        "description_cn": "Can perform 2 `Fight` actions per activation. Can Counteract regardless of order; can change order or perform free `Burrow` on counteract."
      }
    ],
    "faction_resources": [
      {
        "name": "Tunnel Network Markers",
        "name_cn": "地穴地道网络标记",
        "description": "Burrowed tunnel entrances across the killzone allowing deep ambush and rapid emergence.",
        "description_cn": "贯穿杀戮区地下深处的虫巢地道入口标记，供雷文纳进行地底突袭与钻地遁行。",
        "min": 0,
        "max": 4,
        "start": 2
      },
      {
        "name": "Subterranean Ambush Tokens",
        "name_cn": "地下伏击指示物",
        "description": "Operatives lying in wait beneath the soil to erupt into bloody melee.",
        "description_cn": "潜伏在地壳下方随时破土撕裂敌军的伏击预备状态指示物。",
        "min": 0,
        "max": 4,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "raveners-death-from-below",
          "title": "Death From Below",
          "title_cn": "Death From Below",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Death From Below during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Death From Below】战术增益。"
        },
        {
          "id": "raveners-whipcord-emergence",
          "title": "Whipcord Emergence",
          "title_cn": "Whipcord Emergence",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Whipcord Emergence during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Whipcord Emergence】战术增益。"
        },
        {
          "id": "raveners-writhe-out-of-sight",
          "title": "Writhe Out of Sight",
          "title_cn": "Writhe Out of Sight",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Writhe Out of Sight during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Writhe Out of Sight】战术增益。"
        },
        {
          "id": "raveners-tunnel-lurkers",
          "title": "Tunnel Lurkers",
          "title_cn": "Tunnel Lurkers",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Tunnel Lurkers during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Tunnel Lurkers】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "raveners-slithering-evasion",
          "title": "Slithering Evasion",
          "title_cn": "Slithering Evasion",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Slithering Evasion.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Slithering Evasion】。"
        },
        {
          "id": "raveners-subterranean-horror",
          "title": "Subterranean Horror",
          "title_cn": "Subterranean Horror",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Subterranean Horror.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Subterranean Horror】。"
        },
        {
          "id": "raveners-burrowing-strike",
          "title": "Burrowing Strike",
          "title_cn": "Burrowing Strike",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Burrowing Strike.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Burrowing Strike】。"
        },
        {
          "id": "raveners-death-frenzy",
          "title": "Death Frenzy",
          "title_cn": "Death Frenzy",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Death Frenzy.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Death Frenzy】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "raveners-ravener-prime",
        "name": "RAVENER PRIME",
        "nameCn": "RAVENER PRIME",
        "apl": 3,
        "move": "7\"",
        "save": "5+",
        "maxWounds": 19,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "raveners-ravener-felltalon",
        "name": "RAVENER FELLTALON",
        "nameCn": "RAVENER FELLTALON",
        "apl": 3,
        "move": "7\"",
        "save": "5+",
        "maxWounds": 18,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "raveners-ravener-tremorscythe",
        "name": "RAVENER TREMORSCYTHE",
        "nameCn": "RAVENER TREMORSCYTHE",
        "apl": 3,
        "move": "7\"",
        "save": "5+",
        "maxWounds": 18,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "raveners-ravener-venomspitter",
        "name": "Ravener Venomspitter",
        "nameCn": "Ravener Venomspitter",
        "apl": 3,
        "move": "7\"",
        "save": "5+",
        "maxWounds": 18,
        "weapons": [
          {
            "name": "Pincer tail",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 3\", Silent"
          },
          {
            "name": "Venom bolt (blast)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "Range 8\", Blast 2\", Poison"
          },
          {
            "name": "Venom bolt (focused)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Range 8\", Piercing 1, Poison"
          },
          {
            "name": "Scything talons",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "raveners-ravener-warrior",
        "name": "Ravener Warrior",
        "nameCn": "Ravener Warrior",
        "apl": 3,
        "move": "7\"",
        "save": "5+",
        "maxWounds": 18,
        "weapons": [
          {
            "name": "Pincer tail",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 3\", Silent"
          },
          {
            "name": "Scything talons",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [
          {
            "name": "Instinctive Behaviour",
            "description": "Whenever this operative is shooting against, fighting against or retaliating against a wounded enemy operative, or an enemy operative that performed the Fall Back action during this turning point, this operative's weapons have the Lethal 5+ weapon rule."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "raveners-ravener-wrecker",
        "name": "Ravener Wrecker",
        "nameCn": "Ravener Wrecker",
        "apl": 3,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 18,
        "weapons": [
          {
            "name": "Bone mace",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 3\", Piercing 1, Silent"
          },
          {
            "name": "Scything talons & crushing claws",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Crush"
          }
        ],
        "abilities": [
          {
            "name": "Reinforced Carapace",
            "description": "Normal and Critical Dmg of 4 or more inflicts 1 less damage on this operative.\n\n\\*Crush: Whenever you strike, you and your opponent roll-off, adding 1 to your result if the operative this weapon is being used against has a Wounds stat of 9 or less. If you win, inflict additional damage on that operative equal to the difference between the dice results (to a maximum of 3 additional damage)."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "sanctifiers": {
    "slug": "sanctifiers",
    "title_en": "Sanctifiers",
    "title_cn": "神圣净化者",
    "archetypes": [
      "SECURITY",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Blaze",
        "title_cn": "Blaze",
        "description": "critical hits inflict Blaze tokens; burns D3 dmg on activation unless tested (3+) or -1 APL spent.",
        "description_cn": "critical hits inflict Blaze tokens; burns D3 dmg on activation unless tested (3+) or -1 APL spent."
      },
      {
        "title": "Ministorum Sermon",
        "title_cn": "Ministorum Sermon",
        "description": "(Strategic Gambit): designates an `Orator` (Confessor or friendly operative); friendly operatives within 3\" (or 6\" for Confessor) gain damage reduction and bonuses.",
        "description_cn": "(Strategic Gambit): designates an `Orator` (Confessor or friendly operative); friendly operatives within 3\" (or 6\" for Confessor) gain damage reduction and bonuses."
      }
    ],
    "faction_resources": [
      {
        "name": "Active Orator",
        "name_cn": "当值演说布道者",
        "description": "Selected operative leading zealous sermons to inspire fiery fanatical deeds.",
        "description_cn": "领衔神圣布道、激励狂信徒发动净火冲锋的当值演说主教或圣童。",
        "min": 0,
        "max": 1,
        "start": 1
      },
      {
        "name": "Blaze Tokens",
        "name_cn": "净世圣火指示物",
        "description": "Flaming promethium tokens igniting heretics and burning battlefields.",
        "description_cn": "在目标与掩体上熊熊燃烧、持续造成火焰焚蚀伤害的圣油净火指示物。",
        "min": 0,
        "max": 10,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "sanctifiers-the-emperor-protects",
          "title": "The Emperor Protects",
          "title_cn": "The Emperor Protects",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from The Emperor Protects during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【The Emperor Protects】战术增益。"
        },
        {
          "id": "sanctifiers-fervent-brawl",
          "title": "Fervent Brawl",
          "title_cn": "Fervent Brawl",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Fervent Brawl during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Fervent Brawl】战术增益。"
        },
        {
          "id": "sanctifiers-zealous-persecution",
          "title": "Zealous Persecution",
          "title_cn": "Zealous Persecution",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Zealous Persecution during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Zealous Persecution】战术增益。"
        },
        {
          "id": "sanctifiers-rally-the-flock",
          "title": "Rally the Flock",
          "title_cn": "Rally the Flock",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Rally the Flock during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Rally the Flock】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "sanctifiers-rosarius",
          "title": "Rosarius",
          "title_cn": "Rosarius",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Rosarius.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Rosarius】。"
        },
        {
          "id": "sanctifiers-ardent-eradication",
          "title": "Ardent Eradication",
          "title_cn": "Ardent Eradication",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Ardent Eradication.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Ardent Eradication】。"
        },
        {
          "id": "sanctifiers-redeemed-through-fire",
          "title": "Redeemed Through Fire",
          "title_cn": "Redeemed Through Fire",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Redeemed Through Fire.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Redeemed Through Fire】。"
        },
        {
          "id": "sanctifiers-unwavering-devotion",
          "title": "Unwavering Devotion",
          "title_cn": "Unwavering Devotion",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Unwavering Devotion.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Unwavering Devotion】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "sanctifiers-净化者教宗",
        "name": "净化者教宗",
        "nameCn": "净化者教宗 (Confessor)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "sanctifiers-净化者圣偶",
        "name": "净化者圣偶",
        "nameCn": "净化者圣偶 (Cherub)",
        "apl": 2,
        "move": "7\"",
        "save": "5+",
        "maxWounds": 5,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "sanctifiers-焚焰狂徒",
        "name": "焚焰狂徒",
        "nameCn": "焚焰狂徒 (Conflagrator)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "sanctifiers-死亡狂热刺客",
        "name": "死亡狂热刺客",
        "nameCn": "死亡狂热刺客 (Death Cult Assassin)",
        "apl": 3,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "sanctifiers-教导修士",
        "name": "教导修士",
        "nameCn": "教导修士 (Drill Abbot)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "sanctifiers-神迹行者",
        "name": "神迹行者",
        "nameCn": "神迹行者 (Miraculist)",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "sanctifiers-传教士",
        "name": "传教士",
        "nameCn": "传教士 (Missionary)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "sanctifiers-惩恶使",
        "name": "惩恶使",
        "nameCn": "惩恶使 (Persecutor)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "sanctifiers-布道修士",
        "name": "布道修士",
        "nameCn": "布道修士 (Preacher)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "sanctifiers-圣髑侍从",
        "name": "圣髑侍从",
        "nameCn": "圣髑侍从 (Reliquant)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "sanctifiers-救赎医者",
        "name": "救赎医者",
        "nameCn": "救赎医者 (Salvationist)",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 7,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "scout-squad": {
    "slug": "scout-squad",
    "title_en": "Scout Squad",
    "title_cn": "星际战士侦察兵",
    "archetypes": [
      "RECON",
      "INFILTRATION"
    ],
    "faction_rules": [
      {
        "title": "Forward Scouting",
        "title_cn": "Forward Scouting",
        "description": "Select up to 6 Forward Scouting options at the end of setup:",
        "description_cn": "Select up to 6 Forward Scouting options at the end of setup:"
      },
      {
        "title": "Redeploy",
        "title_cn": "Redeploy",
        "description": "(max 1): Change setup of 1/3 of team.",
        "description_cn": "(max 1): Change setup of 1/3 of team."
      },
      {
        "title": "Reposition",
        "title_cn": "Reposition",
        "description": "(max 2): Free 3\" reposition from drop zone.",
        "description_cn": "(max 2): Free 3\" reposition from drop zone."
      },
      {
        "title": "Trip Alarm",
        "title_cn": "Trip Alarm",
        "description": "(max 2): Seek light / seek rules against enemies within 2\" of marker.",
        "description_cn": "(max 2): Seek light / seek rules against enemies within 2\" of marker."
      },
      {
        "title": "Booby Trap",
        "title_cn": "Booby Trap",
        "description": "(max 1): 2D3 damage mine triggering on enemy approach.",
        "description_cn": "(max 1): 2D3 damage mine triggering on enemy approach."
      },
      {
        "title": "Tactical Manoeuvre",
        "title_cn": "Tactical Manoeuvre",
        "description": "(max 1): +1 APL to friendly operative.",
        "description_cn": "(max 1): +1 APL to friendly operative."
      },
      {
        "title": "Diversion",
        "title_cn": "Diversion",
        "description": "(max 1): -1 APL to enemy within 6\" of edge.",
        "description_cn": "(max 1): -1 APL to enemy within 6\" of edge."
      },
      {
        "title": "Devise Plan",
        "title_cn": "Devise Plan",
        "description": "(max 1): Gain 1 bonus CP!",
        "description_cn": "(max 1): Gain 1 bonus CP!"
      },
      {
        "title": "Designate Target",
        "title_cn": "Designate Target",
        "description": "(max 1): Re-roll attack dice against designated target.",
        "description_cn": "(max 1): Re-roll attack dice against designated target."
      },
      {
        "title": "Spy",
        "title_cn": "Spy",
        "description": "(max 1): Force opponent to reveal tac op.",
        "description_cn": "(max 1): Force opponent to reveal tac op."
      }
    ],
    "faction_resources": [
      {
        "name": "Forward Scouting Strategy",
        "name_cn": "前哨侦察战术生效数",
        "description": "Strategic pre-battle deployments (Target Acquisition, Ambush, Camouflage).",
        "description_cn": "战前布署阶段实施的前沿渗透规划（目标捕获、陷阱伏击、迷彩潜伏）。",
        "min": 0,
        "max": 3,
        "start": 1
      },
      {
        "name": "Designate Target Token",
        "name_cn": "战术指示目标标记",
        "description": "Sergeant designated enemy operative for combined sniper suppression.",
        "description_cn": "军士指定引导全队实施交叉狙击压制的敌方目标指示标记。",
        "min": 0,
        "max": 1,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "scout-squad-guerrilla-engagement",
          "title": "Guerrilla Engagement",
          "title_cn": "Guerrilla Engagement",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Guerrilla Engagement during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Guerrilla Engagement】战术增益。"
        },
        {
          "id": "scout-squad-ambush",
          "title": "Ambush",
          "title_cn": "Ambush",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Ambush during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Ambush】战术增益。"
        },
        {
          "id": "scout-squad-adaptable-training",
          "title": "Adaptable Training",
          "title_cn": "Adaptable Training",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Adaptable Training during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Adaptable Training】战术增益。"
        },
        {
          "id": "scout-squad-stealth-relocation",
          "title": "Stealth Relocation",
          "title_cn": "Stealth Relocation",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Stealth Relocation during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Stealth Relocation】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "scout-squad-astartes-training",
          "title": "Astartes Training",
          "title_cn": "Astartes Training",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Astartes Training.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Astartes Training】。"
        },
        {
          "id": "scout-squad-raw-physiology",
          "title": "Raw Physiology",
          "title_cn": "Raw Physiology",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Raw Physiology.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Raw Physiology】。"
        },
        {
          "id": "scout-squad-emboldened-aspirant",
          "title": "Emboldened Aspirant",
          "title_cn": "Emboldened Aspirant",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Emboldened Aspirant.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Emboldened Aspirant】。"
        },
        {
          "id": "scout-squad-covert-position",
          "title": "Covert Position",
          "title_cn": "Covert Position",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Covert Position.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Covert Position】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "scout-squad-scout-sergeant",
        "name": "SCOUT SERGEANT",
        "nameCn": "SCOUT SERGEANT",
        "apl": 3,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 11,
        "weapons": [
          {
            "name": "Astartes shotgun",
            "atk": 4,
            "hit": "2+",
            "dmg": "4/4",
            "rules": "Range 6\""
          },
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Boltgun",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Chainsword",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Fists",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "scout-squad-scout-heavy-gunner",
        "name": "SCOUT HEAVY GUNNER",
        "nameCn": "SCOUT HEAVY GUNNER",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Heavy bolter (focused)",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Heavy (Dash only), Piercing Crits 1"
          },
          {
            "name": "Heavy bolter (sweeping)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Heavy (Dash only), Piercing Crits 1, Torrent 1\""
          },
          {
            "name": "Missile launcher (frag)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "Blast 2\", Heavy (Dash only)"
          },
          {
            "name": "Missile launcher (krak)",
            "atk": 4,
            "hit": "3+",
            "dmg": "5/7",
            "rules": "Heavy (Dash only), Piercing 1"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "scout-squad-scout-hunter",
        "name": "SCOUT HUNTER",
        "nameCn": "SCOUT HUNTER",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Combat blade",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "scout-squad-scout-sniper",
        "name": "SCOUT SNIPER",
        "nameCn": "SCOUT SNIPER",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Sniper rifle (mobile)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Sniper rifle (stationary)",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Devastating 3, Heavy (Dash only), Silent"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "scout-squad-scout-tracker",
        "name": "Scout Tracker",
        "nameCn": "Scout Tracker",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 10,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "scout-squad-scout-warrior",
        "name": "Scout Warrior",
        "nameCn": "Scout Warrior",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 10,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "spectre-squad": {
    "slug": "spectre-squad",
    "title_en": "Spectre Squad",
    "title_cn": "幽灵特遣队",
    "archetypes": [
      "RECON",
      "INFILTRATION"
    ],
    "faction_rules": [
      {
        "title": "Elite Fieldcraft",
        "title_cn": "Elite Fieldcraft",
        "description": "Ready step: Gain 1 Fieldcraft point (or 2 if Vox-Operator is on killzone and free of enemy control range). Points discard at end of TP. Reaction Interrupt: After an enemy operative with Engage order performs an action during its activation, spend 1 Fieldcraft point to interrupt with a ready friendly operative (perform free Shoot, Dash, or Reposition). (Max 1 interrupt per enemy activation; max 1 free action per friendly op per TP).",
        "description_cn": "Ready step: Gain 1 Fieldcraft point (or 2 if Vox-Operator is on killzone and free of enemy control range). Points discard at end of TP. Reaction Interrupt: After an enemy operative with Engage order performs an action during its activation, spend 1 Fieldcraft point to interrupt with a ready friendly operative (perform free Shoot, Dash, or Reposition). (Max 1 interrupt per enemy activation; max 1 free action per friendly op per TP)."
      },
      {
        "title": "Camo Cloaks",
        "title_cn": "Camo Cloaks",
        "description": "Retain 1 additional cover save or retain 1 cover save as critical success.",
        "description_cn": "Retain 1 additional cover save or retain 1 cover save as critical success."
      }
    ],
    "faction_resources": [
      {
        "name": "Fieldcraft Points",
        "name_cn": "荒野战技点数",
        "description": "Tactical fieldcraft reserves spent on advanced camouflage, silent kills, and tripwires.",
        "description_cn": "精湛野战生存技巧积蓄的点数，用于高级光学迷彩潜行、消音暗杀与诡雷布置。",
        "min": 0,
        "max": 6,
        "start": 3
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "spectre-squad-disappear",
          "title": "Disappear",
          "title_cn": "Disappear",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Disappear during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Disappear】战术增益。"
        },
        {
          "id": "spectre-squad-hidden-engagement",
          "title": "Hidden Engagement",
          "title_cn": "Hidden Engagement",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Hidden Engagement during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Hidden Engagement】战术增益。"
        },
        {
          "id": "spectre-squad-ambushing-volley",
          "title": "Ambushing Volley",
          "title_cn": "Ambushing Volley",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Ambushing Volley during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Ambushing Volley】战术增益。"
        },
        {
          "id": "spectre-squad-patience",
          "title": "Patience",
          "title_cn": "Patience",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Patience during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Patience】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "spectre-squad-dodge",
          "title": "Dodge",
          "title_cn": "Dodge",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Dodge.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Dodge】。"
        },
        {
          "id": "spectre-squad-silent-killers",
          "title": "Silent Killers",
          "title_cn": "Silent Killers",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Silent Killers.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Silent Killers】。"
        },
        {
          "id": "spectre-squad-sharp-reactions",
          "title": "Sharp Reactions",
          "title_cn": "Sharp Reactions",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Sharp Reactions.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Sharp Reactions】。"
        },
        {
          "id": "spectre-squad-prepared-defence",
          "title": "Prepared Defence",
          "title_cn": "Prepared Defence",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Prepared Defence.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Prepared Defence】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "spectre-squad-spectre-veteran-sergeant",
        "name": "SPECTRE VETERAN SERGEANT",
        "nameCn": "SPECTRE VETERAN SERGEANT",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "Scoped lascarbine",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Bionic arm",
            "atk": 3,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "spectre-squad-spectre-field-medicae",
        "name": "SPECTRE FIELD MEDICAE",
        "nameCn": "SPECTRE FIELD MEDICAE",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Lascarbine",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Lasrifle",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "spectre-squad-spectre-grenadier",
        "name": "SPECTRE GRENADIER",
        "nameCn": "SPECTRE GRENADIER",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Lascarbine",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Lasrifle",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "spectre-squad-spectre-guide",
        "name": "SPECTRE GUIDE",
        "nameCn": "SPECTRE GUIDE",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "spectre-squad-spectre-gunner",
        "name": "SPECTRE GUNNER",
        "nameCn": "SPECTRE GUNNER",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "spectre-squad-spectre-heavy-gunner",
        "name": "SPECTRE HEAVY GUNNER",
        "nameCn": "SPECTRE HEAVY GUNNER",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "spectre-squad-spectre-loader",
        "name": "SPECTRE LOADER",
        "nameCn": "SPECTRE LOADER",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "▪▪▪ Laspistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "Range 8\""
          },
          {
            "name": "⚔ Fists",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "spectre-squad-spectre-sharpshooter",
        "name": "SPECTRE SHARPSHOOTER",
        "nameCn": "SPECTRE SHARPSHOOTER",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "▪▪▪ Long-las (concealed)",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Devastating 3, Heavy, Silent, Concealed Position"
          },
          {
            "name": "▪▪▪ Long-las (mobile)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/3",
            "rules": "-"
          },
          {
            "name": "▪▪▪ Long-las (stationary)",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Devastating 3, Heavy"
          },
          {
            "name": "⚔ Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "spectre-squad-spectre-stub-gunner",
        "name": "SPECTRE STUB-GUNNER",
        "nameCn": "SPECTRE STUB-GUNNER",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "▪▪▪ Autostubber (focused)",
            "atk": 5,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Heavy (Dash only)"
          },
          {
            "name": "▪▪▪ Autostubber (suppressive)",
            "atk": 5,
            "hit": "5+",
            "dmg": "0/0",
            "rules": "Heavy, Lethal 5+, Seek Light, Stun, Torrent 1\""
          },
          {
            "name": "▪▪▪ Autostubber (sweeping)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Heavy (Dash only), Torrent 1\""
          },
          {
            "name": "⚔ Fists",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "spectre-squad-spectre-trooper",
        "name": "SPECTRE TROOPER",
        "nameCn": "SPECTRE TROOPER",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "▪▪▪ Lascarbine",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "Rending"
          },
          {
            "name": "▪▪▪ Lasrifle",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "Heavy (Reposition only), Lethal 5+"
          },
          {
            "name": "⚔ Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "spectre-squad-spectre-vox-operator",
        "name": "SPECTRE VOX-OPERATOR",
        "nameCn": "SPECTRE VOX-OPERATOR",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Lascarbine",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "Rending"
          },
          {
            "name": "Lasrifle",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/3",
            "rules": "Heavy (Reposition only), Lethal 5+"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "spectre-squad-spectre-vox-relay-beacon",
        "name": "SPECTRE VOX-RELAY BEACON",
        "nameCn": "SPECTRE VOX-RELAY BEACON",
        "apl": 1,
        "move": "0\"",
        "save": "5+",
        "maxWounds": 3,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "tempestus-aquilons": {
    "slug": "tempestus-aquilons",
    "title_en": "Tempestus Aquilons",
    "title_cn": "风暴忠嗣突击队",
    "archetypes": [
      "SEEK & DESTROY",
      "RECON"
    ],
    "faction_rules": [
      {
        "title": "Drop Insertion",
        "title_cn": "Drop Insertion",
        "description": "First third set up normal on battlefield; remaining two thirds can be set up `Above` (in orbit/transport). Deploys `Drop markers` in drop zone. In TP 1 & 2 Strategic Gambits, move Drop markers up to 4\" horizontally. Operatives above land within 3\" horizontally of a Drop marker (counts as Reposition action) and gain Obscured until next activation. Drop markers removed in TP 2 and TP 3 Ready steps; unlanded operatives after TP 2 are incapacitated.",
        "description_cn": "First third set up normal on battlefield; remaining two thirds can be set up `Above` (in orbit/transport). Deploys `Drop markers` in drop zone. In TP 1 & 2 Strategic Gambits, move Drop markers up to 4\" horizontally. Operatives above land within 3\" horizontally of a Drop marker (counts as Reposition action) and gain Obscured until next activation. Drop markers removed in TP 2 and TP 3 Ready steps; unlanded operatives after TP 2 are incapacitated."
      },
      {
        "title": "Grav-chute",
        "title_cn": "Grav-chute",
        "description": "When dropping, ignore vertical distance.",
        "description_cn": "When dropping, ignore vertical distance."
      }
    ],
    "faction_resources": [
      {
        "name": "Drop Markers Active",
        "name_cn": "空降重力索着陆标记",
        "description": "Aerial insertion drop beacons designating precise landing sites across the battlefield.",
        "description_cn": "空投重力索突击队在战场各处布置的高精度空降指引着陆信标。",
        "min": 0,
        "max": 4,
        "start": 2
      },
      {
        "name": "Detected Tokens",
        "name_cn": "目标锁定指示物",
        "description": "High-altitude targeting sensors locking onto enemy movements.",
        "description_cn": "高空鹰眼遥感锁定敌军动向、辅助重武器精确倾泻弹雨的目标指示物。",
        "min": 0,
        "max": 10,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "tempestus-aquilons-sudden-offensive",
          "title": "Sudden Offensive",
          "title_cn": "Sudden Offensive",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Sudden Offensive during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Sudden Offensive】战术增益。"
        },
        {
          "id": "tempestus-aquilons-maintain-momentum",
          "title": "Maintain Momentum",
          "title_cn": "Maintain Momentum",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Maintain Momentum during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Maintain Momentum】战术增益。"
        },
        {
          "id": "tempestus-aquilons-eye-above",
          "title": "Eye Above",
          "title_cn": "Eye Above",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Eye Above during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Eye Above】战术增益。"
        },
        {
          "id": "tempestus-aquilons-drop-and-secure",
          "title": "Drop and Secure",
          "title_cn": "Drop and Secure",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Drop and Secure during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Drop and Secure】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "tempestus-aquilons-hot-drop",
          "title": "Hot Drop",
          "title_cn": "Hot Drop",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Hot Drop.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Hot Drop】。"
        },
        {
          "id": "tempestus-aquilons-adjust-coordinates",
          "title": "Adjust Coordinates",
          "title_cn": "Adjust Coordinates",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Adjust Coordinates.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Adjust Coordinates】。"
        },
        {
          "id": "tempestus-aquilons-tempestus-exemplars",
          "title": "Tempestus Exemplars",
          "title_cn": "Tempestus Exemplars",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Tempestus Exemplars.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Tempestus Exemplars】。"
        },
        {
          "id": "tempestus-aquilons-progena",
          "title": "Progena",
          "title_cn": "Progena",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Progena.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Progena】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "tempestus-aquilons-aquilon-tempestor",
        "name": "AQUILON TEMPESTOR",
        "nameCn": "AQUILON TEMPESTOR (Top Card)",
        "apl": 3,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 9,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "tempestus-aquilons-aquilon-grenadier",
        "name": "AQUILON GRENADIER",
        "nameCn": "AQUILON GRENADIER",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "tempestus-aquilons-aquilon-gunfighter",
        "name": "AQUILON GUNFIGHTER",
        "nameCn": "AQUILON GUNFIGHTER",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "tempestus-aquilons-aquilon-gunner",
        "name": "AQUILON GUNNER",
        "nameCn": "AQUILON GUNNER",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "tempestus-aquilons-aquilon-marksman",
        "name": "AQUILON MARKSMAN",
        "nameCn": "AQUILON MARKSMAN",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "tempestus-aquilons-aquilon-precursor",
        "name": "AQUILON PRECURSOR",
        "nameCn": "AQUILON PRECURSOR",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "tempestus-aquilons-aquilon-servo-sentry",
        "name": "AQUILON SERVO-SENTRY",
        "nameCn": "AQUILON SERVO-SENTRY",
        "apl": 2,
        "move": "4\"",
        "save": "3+",
        "maxWounds": 10,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "tempestus-aquilons-aquilon-trooper",
        "name": "AQUILON TROOPER",
        "nameCn": "AQUILON TROOPER",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "vespid-stingwings": {
    "slug": "vespid-stingwings",
    "title_en": "Vespid Stingwings",
    "title_cn": "胡蜂螯翼小队",
    "archetypes": [
      "RECON",
      "INFILTRATION"
    ],
    "faction_rules": [
      {
        "title": "FLY",
        "title_cn": "FLY",
        "description": "faction trait rule.",
        "description_cn": "faction trait rule."
      },
      {
        "title": "Communion Points",
        "title_cn": "Communion Points",
        "description": "In Ready step of Strategy phase, roll D3 (or 2D3 choose 1 with Neurostimulant) to gain Communion points! Communion points are spent to command Vespids to perform mission actions and Pick Up Marker actions.",
        "description_cn": "In Ready step of Strategy phase, roll D3 (or 2D3 choose 1 with Neurostimulant) to gain Communion points! Communion points are spent to command Vespids to perform mission actions and Pick Up Marker actions."
      }
    ],
    "faction_resources": [
      {
        "name": "Communion Points",
        "name_cn": "共鸣交感点数",
        "description": "Hive mind communion points used to adjust weapons, reroll, or perform high-mobility flight moves.",
        "description_cn": "通过交流头盔激发的虫巢意识交感点数，用于调整中子晶体光束、重掷与高速振翅飞跃。",
        "min": 0,
        "max": 6,
        "start": 3
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "vespid-stingwings-hardened-exoskeleton",
          "title": "Hardened Exoskeleton",
          "title_cn": "Hardened Exoskeleton",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Hardened Exoskeleton during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Hardened Exoskeleton】战术增益。"
        },
        {
          "id": "vespid-stingwings-aerial-agility",
          "title": "Aerial Agility",
          "title_cn": "Aerial Agility",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Aerial Agility during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Aerial Agility】战术增益。"
        },
        {
          "id": "vespid-stingwings-airborne-predators",
          "title": "Airborne Predators",
          "title_cn": "Airborne Predators",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Airborne Predators during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Airborne Predators】战术增益。"
        },
        {
          "id": "vespid-stingwings-sting",
          "title": "Sting",
          "title_cn": "Sting",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Sting during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Sting】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "vespid-stingwings-ocelli",
          "title": "Ocelli",
          "title_cn": "Ocelli",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Ocelli.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Ocelli】。"
        },
        {
          "id": "vespid-stingwings-darting-flight",
          "title": "Darting Flight",
          "title_cn": "Darting Flight",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Darting Flight.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Darting Flight】。"
        },
        {
          "id": "vespid-stingwings-neutron-overload",
          "title": "Neutron Overload",
          "title_cn": "Neutron Overload",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Neutron Overload.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Neutron Overload】。"
        },
        {
          "id": "vespid-stingwings-vicious-venom",
          "title": "Vicious Venom",
          "title_cn": "Vicious Venom",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Vicious Venom.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Vicious Venom】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "vespid-stingwings-蜂群头领",
        "name": "蜂群头领",
        "nameCn": "蜂群头领 (Strain Leader)",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 10,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "vespid-stingwings-监察无人机",
        "name": "监察无人机",
        "nameCn": "监察无人机 (Oversight Drone)",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "vespid-stingwings-长刺狙击手",
        "name": "长刺狙击手",
        "nameCn": "长刺狙击手 (Longsting)",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "vespid-stingwings-暗影刺客",
        "name": "暗影刺客",
        "nameCn": "暗影刺客 (Shadestrain)",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "vespid-stingwings-爆空掷弹兵",
        "name": "爆空掷弹兵",
        "nameCn": "爆空掷弹兵 (Skyblast)",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "vespid-stingwings-蜂群近卫",
        "name": "蜂群近卫",
        "nameCn": "蜂群近卫 (Swarmguard)",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "vespid-stingwings-蜂群战士",
        "name": "蜂群战士",
        "nameCn": "蜂群战士 (Warrior)",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "void-dancer-troupe": {
    "slug": "void-dancer-troupe",
    "title_en": "Void-Dancer Troupe",
    "title_cn": "丑角虚空舞者剧团",
    "archetypes": [
      "INFILTRATION",
      "RECON",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Saedath",
        "title_cn": "Saedath",
        "description": "Select an Allegory (`Epic` or `Melodrama`) and designate an operative with the `Pivotal Role`. Completing the performance grants `Accolade` bonuses (Balanced melee or Balanced shooting).",
        "description_cn": "Select an Allegory (`Epic` or `Melodrama`) and designate an operative with the `Pivotal Role`. Completing the performance grants `Accolade` bonuses (Balanced melee or Balanced shooting)."
      },
      {
        "title": "Harlequin's Panoply",
        "title_cn": "Harlequin's Panoply",
        "description": "Degrades enemy Piercing, 2\" vertical climbing, ignores enemy control zone during movement.",
        "description_cn": "Degrades enemy Piercing, 2\" vertical climbing, ignores enemy control zone during movement."
      }
    ],
    "faction_resources": [
      {
        "name": "Active Allegory",
        "name_cn": "生效演剧寓言",
        "description": "Current Saedath allegory performed by the troupe (Comedy, Epic, Tragedy) determining tactical flow.",
        "description_cn": "剧团当前在杀戮剧场上演的神话寓言篇章（喜剧篇、史诗篇、悲剧篇）。",
        "min": 0,
        "max": 4,
        "start": 1
      },
      {
        "name": "Accolade Tokens",
        "name_cn": "赞赏喝彩标记",
        "description": "Pivotal roles performance tokens granting supernatural acrobatics and invulnerability.",
        "description_cn": "精湛戏法斩杀赢得的笑神喝彩标记，赋予超自然翻滚与戏谑闪避。",
        "min": 0,
        "max": 10,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "void-dancer-troupe-darting-salvo",
          "title": "Darting Salvo",
          "title_cn": "Darting Salvo",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Darting Salvo during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Darting Salvo】战术增益。"
        },
        {
          "id": "void-dancer-troupe-rising-crescendo",
          "title": "Rising Crescendo",
          "title_cn": "Rising Crescendo",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Rising Crescendo during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Rising Crescendo】战术增益。"
        },
        {
          "id": "void-dancer-troupe-prismatic-blur",
          "title": "Prismatic Blur",
          "title_cn": "Prismatic Blur",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Prismatic Blur during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Prismatic Blur】战术增益。"
        },
        {
          "id": "void-dancer-troupe-cegorach-s-jest",
          "title": "Cegorach's Jest",
          "title_cn": "Cegorach's Jest",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Cegorach's Jest during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Cegorach's Jest】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "void-dancer-troupe-murderous-entrance",
          "title": "Murderous Entrance",
          "title_cn": "Murderous Entrance",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Murderous Entrance.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Murderous Entrance】。"
        },
        {
          "id": "void-dancer-troupe-the-curtain-falls",
          "title": "The Curtain Falls",
          "title_cn": "The Curtain Falls",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for The Curtain Falls.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【The Curtain Falls】。"
        },
        {
          "id": "void-dancer-troupe-elusive-target",
          "title": "Elusive Target",
          "title_cn": "Elusive Target",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Elusive Target.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Elusive Target】。"
        },
        {
          "id": "void-dancer-troupe-domino-field",
          "title": "Domino Field",
          "title_cn": "Domino Field",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Domino Field.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Domino Field】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "void-dancer-troupe-shadowseer",
        "name": "Shadowseer",
        "nameCn": "Shadowseer",
        "apl": 3,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 9,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "void-dancer-troupe-lead-player",
        "name": "Lead Player",
        "nameCn": "Lead Player",
        "apl": 3,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "Fusion pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "5/3",
            "rules": "-"
          },
          {
            "name": "Neuro disruptor",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Shuriken pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Blade",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "-"
          },
          {
            "name": "- Caress",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Embrace",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Kiss",
            "atk": 5,
            "hit": "3+",
            "dmg": "3/7",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "void-dancer-troupe-death-jester",
        "name": "Death Jester",
        "nameCn": "Death Jester",
        "apl": 3,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "Shrieker cannon (focused)",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Shrieker cannon (sweeping)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Shrieker blade",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "void-dancer-troupe-player",
        "name": "Player",
        "nameCn": "Player",
        "apl": 3,
        "move": "7\"",
        "save": "4+",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Fusion pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "5/3",
            "rules": "-"
          },
          {
            "name": "Neuro disruptor",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Shuriken pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Blade",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "-"
          },
          {
            "name": "- Caress",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Embrace",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Kiss",
            "atk": 5,
            "hit": "3+",
            "dmg": "3/7",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "warpcoven": {
    "slug": "warpcoven",
    "title_en": "Warpcoven",
    "title_cn": "亚空间秘会",
    "archetypes": [
      "SECURITY",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Boons of Tzeentch",
        "title_cn": "Boons of Tzeentch",
        "description": "Each Sorcerer selects a unique boon:",
        "description_cn": "Each Sorcerer selects a unique boon:"
      },
      {
        "title": "Incorporeal Sight",
        "title_cn": "Incorporeal Sight",
        "description": "Saturate, enemy cannot be obscured.",
        "description_cn": "Saturate, enemy cannot be obscured."
      },
      {
        "title": "Time-Walk",
        "title_cn": "Time-Walk",
        "description": "+1\" Move stat.",
        "description_cn": "+1\" Move stat."
      },
      {
        "title": "Echoes from the Warp",
        "title_cn": "Echoes from the Warp",
        "description": "Extra 1AP free action during counteraction.",
        "description_cn": "Extra 1AP free action during counteraction."
      },
      {
        "title": "Warp Swell",
        "title_cn": "Warp Swell",
        "description": "+1 Normal Dmg to melee weapons.",
        "description_cn": "+1 Normal Dmg to melee weapons."
      },
      {
        "title": "Mutant Appendage",
        "title_cn": "Mutant Appendage",
        "description": "Pick Up Marker / mission action costs 1 less AP.",
        "description_cn": "Pick Up Marker / mission action costs 1 less AP."
      },
      {
        "title": "Immaterial Flight",
        "title_cn": "Immaterial Flight",
        "description": "Fly on Charge/Reposition.",
        "description_cn": "Fly on Charge/Reposition."
      },
      {
        "title": "Twist of Fate",
        "title_cn": "Twist of Fate",
        "description": "Piercing Crits 1 on psychic ranged weapons.",
        "description_cn": "Piercing Crits 1 on psychic ranged weapons."
      },
      {
        "title": "Astral Bombardment",
        "title_cn": "Astral Bombardment",
        "description": "Devastating weapon rules on psychic attacks.",
        "description_cn": "Devastating weapon rules on psychic attacks."
      },
      {
        "title": "Master of the Immaterium",
        "title_cn": "Master of the Immaterium",
        "description": "+3\" psychic range.",
        "description_cn": "+3\" psychic range."
      },
      {
        "title": "Astartes",
        "title_cn": "Astartes",
        "description": "Heretic Astartes double Shoot or double Fight.",
        "description_cn": "Heretic Astartes double Shoot or double Fight."
      }
    ],
    "faction_resources": [
      {
        "name": "Boons of Tzeentch",
        "name_cn": "奸奇神恩变幻赐福",
        "description": "Mutations and sorcerous alterations chosen for sorcerers and rubric thralls.",
        "description_cn": "千子巫师与红字战士所承载的万变之主神秘基因突变与以太附魔。",
        "min": 0,
        "max": 6,
        "start": 0
      },
      {
        "name": "Fate Dice Pool",
        "name_cn": "命运占卜骰池",
        "description": "Preserved fate dice used to substitute rolls for miraculous spells and saves.",
        "description_cn": "战前以太占卜锁定的宿命骰池，可在关键时刻直接替换任意投骰结果。",
        "min": 0,
        "max": 6,
        "start": 3
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "warpcoven-aetherial-warding",
          "title": "Aetherial Warding",
          "title_cn": "Aetherial Warding",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Aetherial Warding during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Aetherial Warding】战术增益。"
        },
        {
          "id": "warpcoven-fate-itself-is-my-weapon",
          "title": "Fate Itself is My Weapon",
          "title_cn": "Fate Itself is My Weapon",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Fate Itself is My Weapon during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Fate Itself is My Weapon】战术增益。"
        },
        {
          "id": "warpcoven-brotherhood-of-sorcerers",
          "title": "Brotherhood of Sorcerers",
          "title_cn": "Brotherhood of Sorcerers",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Brotherhood of Sorcerers during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Brotherhood of Sorcerers】战术增益。"
        },
        {
          "id": "warpcoven-savage-herd",
          "title": "Savage Herd",
          "title_cn": "Savage Herd",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Savage Herd during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Savage Herd】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "warpcoven-all-is-dust",
          "title": "All is Dust",
          "title_cn": "All is Dust",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for All is Dust.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【All is Dust】。"
        },
        {
          "id": "warpcoven-capricious-plan",
          "title": "Capricious Plan",
          "title_cn": "Capricious Plan",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Capricious Plan.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Capricious Plan】。"
        },
        {
          "id": "warpcoven-psychic-cabal",
          "title": "Psychic Cabal",
          "title_cn": "Psychic Cabal",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Psychic Cabal.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Psychic Cabal】。"
        },
        {
          "id": "warpcoven-mutant-herd",
          "title": "Mutant Herd",
          "title_cn": "Mutant Herd",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Mutant Herd.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Mutant Herd】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "warpcoven-sorcerer-of-destiny",
        "name": "SORCERER OF DESTINY",
        "nameCn": "SORCERER OF DESTINY",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 15,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "warpcoven-sorcerer-of-tempyrion",
        "name": "SORCERER OF TEMPYRION",
        "nameCn": "SORCERER OF TEMPYRION",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 15,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "warpcoven-rubric-marine-warrior",
        "name": "RUBRIC MARINE WARRIOR",
        "nameCn": "RUBRIC MARINE WARRIOR",
        "apl": 3,
        "move": "5\"",
        "save": "2+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "Inferno boltgun",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Piercing 1"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [
          {
            "name": "Sorcerous Automata",
            "description": "Whenever this operative is activated, subtract 1 from its APL stat until the end of that activation, unless a friendly WARPCOVEN SORCERER operative is within 9\" of it.\n- **Slow and Purposeful**: Whenever this operative is shooting, if it hasn't performed the Charge or Reposition action during the activation, or if it's a counteraction, its ranged weapons have the Ceaseless weapon rule. Note this operative isn't restricted from performing these actions after shooting."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "warpcoven-tzaangor-champion",
        "name": "TZAANGOR CHAMPION",
        "nameCn": "TZAANGOR CHAMPION",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 10,
        "weapons": [
          {
            "name": "Greataxe",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Brutal, Lethal 5+"
          },
          {
            "name": "Greatblade",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Lethal 5+, Rending"
          }
        ],
        "abilities": [
          {
            "name": "Savage Brutality",
            "description": "The first time this operative performs the Fight action during each of its activations, if it isn't incapacitated, it can immediately perform a free Fight action afterwards (you don't have to select the same enemy operative to fight against!). This takes precedence over action restrictions."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "warpcoven-tzaangor-horn-bearer",
        "name": "TZAANGOR HORN BEARER",
        "nameCn": "TZAANGOR HORN BEARER",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "Dagger",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/5",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "warpcoven-tzaangor-icon-bearer",
        "name": "TZAANGOR ICON BEARER",
        "nameCn": "TZAANGOR ICON BEARER",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "Dagger",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/5",
            "rules": "-"
          }
        ],
        "abilities": [
          {
            "name": "Herd Banner",
            "description": "Whenever an attack dice inflicts Normal Dmg of 3 or more on a friendly WARPCOVEN TZAANGOR operative that's visible to and within 3\" of this operative, subtract 1 from that inflicted damage.\n- **Icon Bearer**: Whenever determining control of a marker, treat this operative's APL stat as 1 higher. Note this isn't a change to its APL stat, so any changes are cumulative with this."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "warpcoven-name",
        "name": "Name",
        "nameCn": "Operative Name",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 9,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "warpcoven-sorcerer-of-warpfire",
        "name": "Sorcerer of Warpfire",
        "nameCn": "Sorcerer of Warpfire",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 15,
        "weapons": [
          {
            "name": "Firestorm",
            "atk": 5,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "PSYCHIC, Saturate, Seek Light, Torrent 2\""
          },
          {
            "name": "Inferno bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\", Piercing 1"
          },
          {
            "name": "Mindburn",
            "atk": 5,
            "hit": "4+",
            "dmg": "1/1",
            "rules": "PSYCHIC, Lethal 5+, Saturate, Seek Light, Mindburn"
          },
          {
            "name": "Warpflame pistol",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "Range 6\", Piercing 1, Torrent 1\""
          },
          {
            "name": "Force stave",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "PSYCHIC, Shock"
          },
          {
            "name": "Prosperine khopesh",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "Lethal 5+"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "warpcoven-rubric-marine-gunner",
        "name": "Rubric Marine Gunner",
        "nameCn": "Rubric Marine Gunner",
        "apl": 3,
        "move": "5\"",
        "save": "2+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "Soulreaper cannon (focused)",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Piercing 1"
          },
          {
            "name": "Soulreaper cannon (sweeping)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Piercing 1, Torrent 1\""
          },
          {
            "name": "Warpflamer",
            "atk": 4,
            "hit": "2+",
            "dmg": "4/4",
            "rules": "Range 8\", Saturate, Piercing 1, Torrent 2\""
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "warpcoven-rubric-marine-icon-bearer",
        "name": "Rubric Marine Icon Bearer",
        "nameCn": "Rubric Marine Icon Bearer",
        "apl": 3,
        "move": "5\"",
        "save": "2+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "Inferno boltgun",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Piercing 1"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "wolf-scouts": {
    "slug": "wolf-scouts",
    "title_en": "Wolf Scouts",
    "title_cn": "太空野狼侦察兵",
    "archetypes": [
      "RECON",
      "INFILTRATION",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Elemental Storm",
        "title_cn": "Elemental Storm",
        "description": "Strategic Gambit: Place Storm marker in killzone; 6\" radius aura represents the STORM. Operatives can Charge with Conceal order if ending wholly within STORM.",
        "description_cn": "Strategic Gambit: Place Storm marker in killzone; 6\" radius aura represents the STORM. Operatives can Charge with Conceal order if ending wholly within STORM."
      },
      {
        "title": "Hunting Astartes",
        "title_cn": "Hunting Astartes",
        "description": "Can perform two Shoot (bolt rules) or two Fight actions per activation. Can counteract regardless of order; within STORM can flip order before counteracting or flip order instead of action.",
        "description_cn": "Can perform two Shoot (bolt rules) or two Fight actions per activation. Can counteract regardless of order; within STORM can flip order before counteracting or flip order instead of action."
      }
    ],
    "faction_resources": [
      {
        "name": "Storm Marker",
        "name_cn": "芬里斯暴风雪标记",
        "description": "Chilling blizzard beacon blinding enemy vision and screening wolf scout charges.",
        "description_cn": "召唤芬里斯极地寒冬狂风呼啸的暴风雪信标，掩蔽狼隐潜行与凶猛近身扑杀。",
        "min": 0,
        "max": 1,
        "start": 1
      },
      {
        "name": "Runic Charms",
        "name_cn": "符文护符标记",
        "description": "Ancient Fenrisian talismans warding against hostile psychic witchcraft and deadly blows.",
        "description_cn": "符文牧师祝圣的野狼利齿骨符，用于驱散异端巫术并抵御致死打击。",
        "min": 0,
        "max": 4,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "wolf-scouts-cloaked-by-the-storm",
          "title": "Cloaked by the Storm",
          "title_cn": "Cloaked by the Storm",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Cloaked by the Storm during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Cloaked by the Storm】战术增益。"
        },
        {
          "id": "wolf-scouts-tempestuous-wrath",
          "title": "Tempestuous Wrath",
          "title_cn": "Tempestuous Wrath",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Tempestuous Wrath during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Tempestuous Wrath】战术增益。"
        },
        {
          "id": "wolf-scouts-storm-s-bite",
          "title": "Storm's Bite",
          "title_cn": "Storm's Bite",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Storm's Bite during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Storm's Bite】战术增益。"
        },
        {
          "id": "wolf-scouts-savage-fighters",
          "title": "Savage Fighters",
          "title_cn": "Savage Fighters",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Savage Fighters during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Savage Fighters】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "wolf-scouts-acute-senses",
          "title": "Acute Senses",
          "title_cn": "Acute Senses",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Acute Senses.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Acute Senses】。"
        },
        {
          "id": "wolf-scouts-counterattack",
          "title": "Counterattack",
          "title_cn": "Counterattack",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Counterattack.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Counterattack】。"
        },
        {
          "id": "wolf-scouts-touched-by-lokyar",
          "title": "Touched by Lokyar",
          "title_cn": "Touched by Lokyar",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Touched by Lokyar.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Touched by Lokyar】。"
        },
        {
          "id": "wolf-scouts-transhuman-physiology",
          "title": "Transhuman Physiology",
          "title_cn": "Transhuman Physiology",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Transhuman Physiology.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Transhuman Physiology】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "wolf-scouts-wolf-scout-pack-leader",
        "name": "Wolf Scout Pack Leader",
        "nameCn": "Wolf Scout Pack Leader",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 13,
        "weapons": [
          {
            "name": "Plasma pistol (standard)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "Range 8\", Piercing 1"
          },
          {
            "name": "Plasma pistol (supercharge)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Range 8\", Hot, Lethal 5+, Piercing 1"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "wolf-scouts-wolf-scout-fangbearer",
        "name": "Wolf Scout Fangbearer",
        "nameCn": "Wolf Scout Fangbearer",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 13,
        "weapons": [
          {
            "name": "Absolvor bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Range 8\", Piercing Crits 1"
          },
          {
            "name": "Combat blade",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "wolf-scouts-wolf-scout-frosteye",
        "name": "Wolf Scout Frosteye",
        "nameCn": "Wolf Scout Frosteye",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 13,
        "weapons": [
          {
            "name": "Instigator bolt carbine",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Piercing Crits 1, Silent"
          },
          {
            "name": "Combat blade",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "wolf-scouts-wolf-scout-gunner",
        "name": "WOLF SCOUT GUNNER",
        "nameCn": "WOLF SCOUT GUNNER",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 13,
        "weapons": [
          {
            "name": "Plasma gun (standard)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "Piercing 1"
          },
          {
            "name": "Plasma gun (supercharge)",
            "atk": 4,
            "hit": "3+",
            "dmg": "5/6",
            "rules": "Hot, Lethal 5+, Piercing 1"
          },
          {
            "name": "Combat blade",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [
          {
            "name": "Tempest's Fury",
            "description": "Whenever this operative is wholly within your STORM:\n- All profiles of its plasma gun have the Punishing weapon rule.\n- Its plasma gun (supercharge) doesn't have the Hot weapon rule."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "wolf-scouts-wolf-scout-hunter",
        "name": "WOLF SCOUT HUNTER",
        "nameCn": "WOLF SCOUT HUNTER",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 13,
        "weapons": [
          {
            "name": "Plasma pistol (standard)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "Range 8\", Piercing 1"
          },
          {
            "name": "Plasma pistol (supercharge)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "Hot, Lethal 5+, Piercing 1"
          },
          {
            "name": "Combat blade",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [
          {
            "name": "Fierce Temperament",
            "description": "Whenever this operative is wholly within your STORM, its weapons have the Severe weapon rule."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "wolf-scouts-wolf-scout-rune-priest-skjald",
        "name": "WOLF SCOUT RUNE PRIEST SKJALD",
        "nameCn": "WOLF SCOUT RUNE PRIEST SKJALD",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 13,
        "weapons": [
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "Range 8\""
          },
          {
            "name": "Jaws of the World Wolf",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/5",
            "rules": "PSYCHIC, Blast 2\", Severe"
          },
          {
            "name": "Thunderclap",
            "atk": 5,
            "hit": "2+",
            "dmg": "2/2",
            "rules": "PSYCHIC, Range 6\", Saturate, Seek Light, Stun, Torrent 2\""
          },
          {
            "name": "Runic stave",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/6",
            "rules": "PSYCHIC, Shock"
          }
        ],
        "abilities": [
          {
            "name": "Cast the Runes",
            "description": "After selecting this operative, before the battle, roll three D6 and put them to one side. For each result of 1-4, you can use the Command Re-roll firefight ploy for 0CP once during the turning point that matches the result. If one or more results are 5-6, you gain 1CP. For example, if you roll 2, 2 and 5, you gain 1CP and twice during the second turning point you can use Command Re-roll for 0CP.\n\n> **RULES CONTINUE ON OTHER SIDE ▶**"
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "wolf-scouts-wolf-scout-trapmaster",
        "name": "Wolf Scout Trapmaster",
        "nameCn": "Wolf Scout Trapmaster (front side)",
        "apl": 3,
        "move": "7\"",
        "save": "3+",
        "maxWounds": 13,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "wolf-scouts-wolf-scout-fenrisian-wolf",
        "name": "Wolf Scout Fenrisian Wolf",
        "nameCn": "Wolf Scout Fenrisian Wolf",
        "apl": 2,
        "move": "8\"",
        "save": "5+",
        "maxWounds": 9,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "wrecka-krew": {
    "slug": "wrecka-krew",
    "title_en": "Wrecka Krew",
    "title_cn": "毁击小子团",
    "archetypes": [
      "SEEK & DESTROY",
      "SECURITY"
    ],
    "faction_rules": [
      {
        "title": "Wrecka Rampage",
        "title_cn": "Wrecka Rampage",
        "description": "Gain 1 Wrecka point whenever an attack dice roll of 6 is retained. Spend up to 2 Wrecka points to turn fails into normal successes. Max 6 Wrecka points pool!",
        "description_cn": "Gain 1 Wrecka point whenever an attack dice roll of 6 is retained. Spend up to 2 Wrecka points to turn fails into normal successes. Max 6 Wrecka points pool!"
      },
      {
        "title": "Tanked Up",
        "title_cn": "Tanked Up",
        "description": "First time an operative with Engage order performs Charge, Shoot, or Fight, add +1 to its APL until next activation.",
        "description_cn": "First time an operative with Engage order performs Charge, Shoot, or Fight, add +1 to its APL until next activation."
      }
    ],
    "faction_resources": [
      {
        "name": "Wrecka Points",
        "name_cn": "毁击狂暴点数",
        "description": "Tokens generated by demolishing terrain and smashing enemy fortifications with brute krumpin'.",
        "description_cn": "通过砸烂地形工事与狂暴重击敌军积攒的搞毛毁击点数，赋予火箭超载破坏力。",
        "min": 0,
        "max": 10,
        "start": 0
      },
      {
        "name": "Bomb Squig Status",
        "name_cn": "炸弹跳跳存活状态",
        "description": "Readiness and detonation availability of the heavy demolition bomb squig.",
        "description_cn": "重型攻城炸弹跳跳的待命装填状态（1为存活待命，0为引爆）。",
        "min": 0,
        "max": 1,
        "start": 1
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "wrecka-krew-waaagh",
          "title": "WAAAGH!",
          "title_cn": "WAAAGH!",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from WAAAGH! during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【WAAAGH!】战术增益。"
        },
        {
          "id": "wrecka-krew-tuff-gitz",
          "title": "Tuff Gitz",
          "title_cn": "Tuff Gitz",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Tuff Gitz during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Tuff Gitz】战术增益。"
        },
        {
          "id": "wrecka-krew-destruction",
          "title": "Destruction",
          "title_cn": "Destruction",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Destruction during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Destruction】战术增益。"
        },
        {
          "id": "wrecka-krew-amped-up",
          "title": "Amped Up",
          "title_cn": "Amped Up",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Amped Up during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Amped Up】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "wrecka-krew-just-a-scratch",
          "title": "Just a Scratch",
          "title_cn": "Just a Scratch",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Just a Scratch.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Just a Scratch】。"
        },
        {
          "id": "wrecka-krew-demolition-job",
          "title": "Demolition Job",
          "title_cn": "Demolition Job",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Demolition Job.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Demolition Job】。"
        },
        {
          "id": "wrecka-krew-proppa-scrap",
          "title": "Proppa Scrap",
          "title_cn": "Proppa Scrap",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Proppa Scrap.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Proppa Scrap】。"
        },
        {
          "id": "wrecka-krew-kaboom",
          "title": "Kaboom!",
          "title_cn": "Kaboom!",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Kaboom!.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Kaboom!】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "wrecka-krew-breaka-boy-krusha",
        "name": "BREAKA BOY KRUSHA",
        "nameCn": "BREAKA BOY KRUSHA",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 12,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "wrecka-krew-tankbusta-gunner",
        "name": "TANKBUSTA GUNNER",
        "nameCn": "TANKBUSTA GUNNER",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 12,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "wrecka-krew-tankbusta-rokkiteer",
        "name": "TANKBUSTA ROKKITEER",
        "nameCn": "TANKBUSTA ROKKITEER",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 12,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "wrecka-krew-wrecka-boss-nob",
        "name": "WRECKA BOSS NOB",
        "nameCn": "WRECKA BOSS NOB",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 14,
        "weapons": [
          {
            "name": "Rokkit pistol",
            "atk": 6,
            "hit": "5+",
            "dmg": "4/5",
            "rules": "Range 8\", Blast 1\""
          },
          {
            "name": "Two rokkit pistols (focused)",
            "atk": 6,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "Range 8\", Blast 1\", Ceaseless"
          },
          {
            "name": "Two rokkit pistols (salvo)",
            "atk": 6,
            "hit": "5+",
            "dmg": "4/5",
            "rules": "Range 8\", Blast 1\", Salvo"
          },
          {
            "name": "Choppa",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Smash hammer",
            "atk": 4,
            "hit": "3+",
            "dmg": "5/6",
            "rules": "Brutal"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "wrecka-krew-wrecka-bomb-squig",
        "name": "WRECKA BOMB SQUIG",
        "nameCn": "WRECKA BOMB SQUIG",
        "apl": 2,
        "move": "6\"",
        "save": "5+",
        "maxWounds": 5,
        "weapons": [
          {
            "name": "Explosives",
            "atk": 6,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "Blast 1\", Limited 1, Explosive"
          },
          {
            "name": "Bite",
            "atk": 3,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "wrecka-krew-breaka-boy-demolisha",
        "name": "BREAKA BOY DEMOLISHA",
        "nameCn": "BREAKA BOY DEMOLISHA",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 12,
        "weapons": [
          {
            "name": "Tankhammer (bash)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "wrecka-krew-breaka-boy-fighter",
        "name": "BREAKA BOY FIGHTER",
        "nameCn": "BREAKA BOY FIGHTER",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 12,
        "weapons": [
          {
            "name": "Smash hammer",
            "atk": 4,
            "hit": "3+",
            "dmg": "5/6",
            "rules": "Brutal"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "wyrmblade": {
    "slug": "wyrmblade",
    "title_en": "Wyrmblade",
    "title_cn": "巨龙之刃基因窃贼",
    "archetypes": [
      "INFILTRATION",
      "SEEK & DESTROY"
    ],
    "faction_rules": [
      {
        "title": "Familiar Territory",
        "title_cn": "Familiar Territory",
        "description": "One third of team sets up in Hiding, emerging within 6\" of drop zone.",
        "description_cn": "One third of team sets up in Hiding, emerging within 6\" of drop zone."
      },
      {
        "title": "Cult Agent",
        "title_cn": "Cult Agent",
        "description": "Ignores Piercing & Saturate; gains extra cover saves.",
        "description_cn": "Ignores Piercing & Saturate; gains extra cover saves."
      },
      {
        "title": "Cult Ambush",
        "title_cn": "Cult Ambush",
        "description": "Changing order from Conceal to Engage grants Ceaseless on attacks.",
        "description_cn": "Changing order from Conceal to Engage grants Ceaseless on attacks."
      }
    ],
    "faction_resources": [
      {
        "name": "Hiding Operatives",
        "name_cn": "潜伏隐匿特工数",
        "description": "Operatives deployed in concealed ambush ready to strike with sudden surprise attacks.",
        "description_cn": "在阴影地下伏击待命、可在近距离发动出其不意致命奇袭的潜伏特工数。",
        "min": 0,
        "max": 4,
        "start": 2
      },
      {
        "name": "Crossfire Tokens",
        "name_cn": "交叉火力指示物",
        "description": "Tokens placed on exposed enemy operatives to grant accurate fire to allies.",
        "description_cn": "在开阔地带被照射的敌军交叉火力标记，赋予信徒枪械无休与穿刺加成。",
        "min": 0,
        "max": 10,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "wyrmblade-the-day-is-at-hand",
          "title": "The Day is at Hand",
          "title_cn": "The Day is at Hand",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from The Day is at Hand during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【The Day is at Hand】战术增益。"
        },
        {
          "id": "wyrmblade-crossfire",
          "title": "Crossfire",
          "title_cn": "Crossfire",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Crossfire during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Crossfire】战术增益。"
        },
        {
          "id": "wyrmblade-one-with-the-shadows",
          "title": "One with the Shadows",
          "title_cn": "One with the Shadows",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from One with the Shadows during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【One with the Shadows】战术增益。"
        },
        {
          "id": "wyrmblade-divert-and-disappear",
          "title": "Divert and Disappear",
          "title_cn": "Divert and Disappear",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Divert and Disappear during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Divert and Disappear】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "wyrmblade-slink-into-darkness",
          "title": "Slink into Darkness",
          "title_cn": "Slink into Darkness",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Slink into Darkness.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Slink into Darkness】。"
        },
        {
          "id": "wyrmblade-coiled-serpent",
          "title": "Coiled Serpent",
          "title_cn": "Coiled Serpent",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Coiled Serpent.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Coiled Serpent】。"
        },
        {
          "id": "wyrmblade-unquestioning-loyalty",
          "title": "Unquestioning Loyalty",
          "title_cn": "Unquestioning Loyalty",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Unquestioning Loyalty.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Unquestioning Loyalty】。"
        },
        {
          "id": "wyrmblade-a-plan-generations-in-the-making",
          "title": "A Plan Generations in the Making",
          "title_cn": "A Plan Generations in the Making",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for A Plan Generations in the Making.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【A Plan Generations in the Making】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "wyrmblade-neophyte-leader",
        "name": "NEOPHYTE LEADER",
        "nameCn": "NEOPHYTE LEADER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 8,
        "weapons": [
          {
            "name": "Autopistol",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Bolt pistol",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Master-crafted autopistol",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Web pistol",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Chainsword",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/5",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "wyrmblade-kelermorph",
        "name": "KELERMORPH",
        "nameCn": "KELERMORPH",
        "apl": 3,
        "move": "",
        "save": "",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "Custom liberator autostubs",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "wyrmblade-locus",
        "name": "LOCUS",
        "nameCn": "LOCUS",
        "apl": 3,
        "move": "",
        "save": "",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "Locus blades",
            "atk": 5,
            "hit": "3+",
            "dmg": "4/5",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "wyrmblade-neophyte-gunner",
        "name": "NEOPHYTE GUNNER",
        "nameCn": "NEOPHYTE GUNNER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Flamer",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "-"
          },
          {
            "name": "Grenade launcher (frag)",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/4",
            "rules": "-"
          },
          {
            "name": "Grenade launcher (krak)",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Webber",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "wyrmblade-neophyte-heavy-gunner",
        "name": "NEOPHYTE HEAVY GUNNER",
        "nameCn": "NEOPHYTE HEAVY GUNNER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Heavy stubber (focused)",
            "atk": 5,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Heavy stubber (sweeping)",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Mining laser",
            "atk": 5,
            "hit": "4+",
            "dmg": "5/6",
            "rules": "-"
          },
          {
            "name": "Seismic cannon (long-wave)",
            "atk": 6,
            "hit": "4+",
            "dmg": "2/2",
            "rules": "-"
          },
          {
            "name": "Seismic cannon (short-wave)",
            "atk": 4,
            "hit": "3+",
            "dmg": "4/4",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "wyrmblade-neophyte-icon-bearer",
        "name": "NEOPHYTE ICON BEARER",
        "nameCn": "NEOPHYTE ICON BEARER",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Autogun",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Shotgun",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/3",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "wyrmblade-sanctus-sniper",
        "name": "SANCTUS SNIPER",
        "nameCn": "SANCTUS SNIPER",
        "apl": 3,
        "move": "",
        "save": "",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "Sanctus sniper rifle (mobile)",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Sanctus sniper rifle (stationary)",
            "atk": 4,
            "hit": "2+",
            "dmg": "3/3",
            "rules": "-"
          },
          {
            "name": "Fists",
            "atk": 4,
            "hit": "3+",
            "dmg": "2/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "wyrmblade-sanctus-talon",
        "name": "SANCTUS TALON",
        "nameCn": "SANCTUS TALON",
        "apl": 3,
        "move": "",
        "save": "",
        "maxWounds": 9,
        "weapons": [
          {
            "name": "Sanctus bio-dagger",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/6",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "wyrmblade-neophyte-warrior",
        "name": "NEOPHYTE WARRIOR",
        "nameCn": "NEOPHYTE WARRIOR",
        "apl": 2,
        "move": "",
        "save": "",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Autogun",
            "atk": 4,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          },
          {
            "name": "Shotgun",
            "atk": 4,
            "hit": "3+",
            "dmg": "3/3",
            "rules": "-"
          },
          {
            "name": "Gun butt",
            "atk": 3,
            "hit": "4+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  },
  "xv26-stealth-battlesuits": {
    "slug": "xv26-stealth-battlesuits",
    "title_en": "XV26 Stealth Battlesuits",
    "title_cn": "XV26 潜行战斗服小队",
    "archetypes": [
      "INFILTRATION",
      "RECON"
    ],
    "faction_rules": [
      {
        "title": "Kauyon",
        "title_cn": "Kauyon",
        "description": "Strategic ambush doctrine. Battlesuits gain `Accurate X` based on the battlefield zone: Drop Zone / Neutral Zone / Enemy Territory escalations by Turning Point.",
        "description_cn": "Strategic ambush doctrine. Battlesuits gain `Accurate X` based on the battlefield zone: Drop Zone / Neutral Zone / Enemy Territory escalations by Turning Point."
      },
      {
        "title": "Stealth Fields",
        "title_cn": "Stealth Fields",
        "description": "While having Conceal order, operative cannot be targeted at range > 3\" unless specific detectors are present; always treated as in cover from vantage points.",
        "description_cn": "While having Conceal order, operative cannot be targeted at range > 3\" unless specific detectors are present; always treated as in cover from vantage points."
      },
      {
        "title": "Camouflage Fields",
        "title_cn": "Camouflage Fields",
        "description": "Free Dash / Reposition during setup.",
        "description_cn": "Free Dash / Reposition during setup."
      }
    ],
    "faction_resources": [
      {
        "name": "Stealth Field Cloak",
        "name_cn": "隐形力场发生器状态",
        "description": "Active camouflaging disruption shields confounding enemy sensors and targeting systems.",
        "description_cn": "全息偏折伪装力场，使战斗服特工即使身处开阔地形依然视同受到坚固掩护。",
        "min": 0,
        "max": 3,
        "start": 3
      },
      {
        "name": "Markerlight Tokens",
        "name_cn": "引导标记指示物",
        "description": "High-altitude targeting sensors painting enemy positions.",
        "description_cn": "机载高精度激光瞄准标记，提升等离子枪与爆发加农炮的点射命中率。",
        "min": 0,
        "max": 10,
        "start": 0
      }
    ],
    "option_definitions": [],
    "equipment_options": [
      {
        "id": "ammo_cache",
        "name": "弹药储备",
        "name_en": "Ammo Cache",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军可执行【弹药补给 (0 AP)】：使用数据卡武器射击时可重掷1枚攻击骰。"
      },
      {
        "id": "razor_wire",
        "name": "铁丝网",
        "name_en": "Razor Wire",
        "type": "universal",
        "description": "易受损与阻碍地形。战斗前放置于己方区域地面。特工在其1\"内跨越时，移动距离额外增加1\"。"
      },
      {
        "id": "comms_device",
        "name": "通讯装置",
        "name_en": "Comms Device",
        "type": "universal",
        "description": "战斗前放置于己方区域。控制该标识的友军特工，其指向友军特工的【支援】规则距离要求 +3\"。"
      },
      {
        "id": "mines",
        "name": "地雷",
        "name_en": "Mines",
        "type": "universal",
        "description": "战斗前放置于己方区域。首次有特工进入其控制范围时触发，移除该标识并对该特工造成 D3+3 点伤害。"
      },
      {
        "id": "light_barricades",
        "name": "轻型掩体",
        "name_en": "Light Barricades",
        "type": "universal",
        "description": "包含2个轻型掩体。属于轻型地形（基座微不足道且易受损）。战斗前放置于己方区域地面提供掩护。"
      },
      {
        "id": "heavy_barricade",
        "name": "重型掩体",
        "name_en": "Heavy Barricade",
        "type": "universal",
        "description": "属于重型地形。战斗前放置于己方空降区4\"内地面提供坚固掩护。"
      },
      {
        "id": "portable_barricade",
        "name": "可移动掩体",
        "name_en": "Portable Barricade",
        "type": "universal",
        "description": "轻型、保护性、便携地形。提供掩护时豁免 +1（至多2+）。相连特工可执行【随掩体移动 (1 AP)】行动。"
      },
      {
        "id": "ladders",
        "name": "梯子",
        "name_en": "Ladders",
        "type": "universal",
        "description": "包含2个梯子。微不足道且易受损地形。特工可直接穿过，或在爬坡时将垂直距离视为1\"。"
      },
      {
        "id": "explosive_grenades",
        "name": "爆破手雷",
        "name_en": "Explosive Grenades",
        "type": "universal",
        "description": "选取时选择2枚（破片/穿甲组合）。提供额外手雷武器：破片手雷（伤害2/4、爆炸2\"）与穿甲手雷（伤害4/5、穿刺1）。"
      },
      {
        "id": "utility_grenades",
        "name": "功能手雷",
        "name_en": "Utility Grenades",
        "type": "universal",
        "description": "选取时选择2枚（烟雾/震荡组合）。烟雾手雷(1 AP)制造遮挡烟雾；震荡手雷(1 AP)减缓敌方行动并使其易受损。"
      },
      {
        "id": "breaching_charge",
        "name": "破障炸药",
        "name_en": "Breaching Charge",
        "type": "universal",
        "description": "对地形进行爆破破坏，创造通道并对附近特工造成破坏性伤害。"
      }
    ],
    "ploys": {
      "strategy": [
        {
          "id": "xv26-stealth-battlesuits-patient-hunters",
          "title": "Patient Hunters",
          "title_cn": "Patient Hunters",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Patient Hunters during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Patient Hunters】战术增益。"
        },
        {
          "id": "xv26-stealth-battlesuits-bonds-of-unity",
          "title": "Bonds of Unity",
          "title_cn": "Bonds of Unity",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Bonds of Unity during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Bonds of Unity】战术增益。"
        },
        {
          "id": "xv26-stealth-battlesuits-prepare-ambush",
          "title": "Prepare Ambush",
          "title_cn": "Prepare Ambush",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Prepare Ambush during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Prepare Ambush】战术增益。"
        },
        {
          "id": "xv26-stealth-battlesuits-holowave-countermeasures",
          "title": "Holowave Countermeasures",
          "title_cn": "Holowave Countermeasures",
          "cp_cost": 1,
          "description": "Friendly operatives gain tactical benefits from Holowave Countermeasures during this turning point.",
          "description_cn": "在本转折点期间，己方特工获得【Holowave Countermeasures】战术增益。"
        }
      ],
      "firefight": [
        {
          "id": "xv26-stealth-battlesuits-vectored-retro-thrusters",
          "title": "Vectored Retro-Thrusters",
          "title_cn": "Vectored Retro-Thrusters",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Vectored Retro-Thrusters.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Vectored Retro-Thrusters】。"
        },
        {
          "id": "xv26-stealth-battlesuits-ghostshroud",
          "title": "Ghostshroud",
          "title_cn": "Ghostshroud",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Ghostshroud.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Ghostshroud】。"
        },
        {
          "id": "xv26-stealth-battlesuits-engage-jet-pack",
          "title": "Engage Jet Pack",
          "title_cn": "Engage Jet Pack",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Engage Jet Pack.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Engage Jet Pack】。"
        },
        {
          "id": "xv26-stealth-battlesuits-saviour-protocols",
          "title": "Saviour Protocols",
          "title_cn": "Saviour Protocols",
          "cp_cost": 1,
          "description": "Use this firefight ploy during an activation or combat sequence for Saviour Protocols.",
          "description_cn": "在特工激活或战斗流程中发动交战计谋【Saviour Protocols】。"
        }
      ]
    },
    "operatives": [
      {
        "id": "xv26-stealth-battlesuits-xv26-shas'vre",
        "name": "XV26 SHAS'VRE",
        "nameCn": "XV26 SHAS'VRE (Front of Card)",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 13,
        "weapons": [
          {
            "name": "Burst cannon (focused)",
            "atk": 5,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "Ceaseless"
          },
          {
            "name": "Burst cannon (sweeping)",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "Ceaseless, Torrent 1\""
          },
          {
            "name": "Fusion blaster (short range)",
            "atk": 4,
            "hit": "4+",
            "dmg": "6/3",
            "rules": "Range 6\", Devastating 4, Piercing 2"
          },
          {
            "name": "Fusion blaster (long range)",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "Range 12\", Piercing 1"
          },
          {
            "name": "Pulse pistol (ranged)",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "Range 8\""
          },
          {
            "name": "Pulse pistol (point-blank)",
            "atk": 3,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "Accurate 1"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "xv26-stealth-battlesuits-xv26-designator",
        "name": "XV26 DESIGNATOR",
        "nameCn": "XV26 DESIGNATOR (Front of Card)",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 12,
        "weapons": [
          {
            "name": "Burst cannon (focused)",
            "atk": 5,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "Ceaseless"
          },
          {
            "name": "Burst cannon (sweeping)",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "Ceaseless, Torrent 1\""
          },
          {
            "name": "Fusion blaster (short range)",
            "atk": 4,
            "hit": "4+",
            "dmg": "6/3",
            "rules": "Range 6\", Devastating 4, Piercing 2"
          },
          {
            "name": "Fusion blaster (long range)",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "Range 12\", Piercing 1"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "xv26-stealth-battlesuits-xv26-infiltrator",
        "name": "XV26 INFILTRATOR",
        "nameCn": "XV26 INFILTRATOR",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 12,
        "weapons": [
          {
            "name": "Burst cannon (focused)",
            "atk": 5,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "Ceaseless"
          },
          {
            "name": "Burst cannon (sweeping)",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "Ceaseless, Torrent 1\""
          },
          {
            "name": "Fusion blaster (short range)",
            "atk": 4,
            "hit": "4+",
            "dmg": "6/3",
            "rules": "Range 6\", Devastating 4, Piercing 2"
          },
          {
            "name": "Fusion blaster (long range)",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "Range 12\", Piercing 1"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [
          {
            "name": "Covert Protocols",
            "description": "This operative can counteract regardless of its order, but if it has a Conceal order during that counteraction, it cannot perform any actions other than Pick Up Marker, Place Marker or mission actions."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "xv26-stealth-battlesuits-xv26-liberator",
        "name": "XV26 LIBERATOR",
        "nameCn": "XV26 LIBERATOR",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 12,
        "weapons": [
          {
            "name": "Burst cannon (focused)",
            "atk": 5,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "Ceaseless"
          },
          {
            "name": "Burst cannon (sweeping)",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "Ceaseless, Torrent 1\""
          },
          {
            "name": "EMP bomb",
            "atk": 5,
            "hit": "3+",
            "dmg": "2/2",
            "rules": "Range 4\", Blast 2\", Devastating 1, Heavy (Reposition only), Lethal 4+, Limited 1, Saturate"
          },
          {
            "name": "Fusion blaster (short range)",
            "atk": 4,
            "hit": "4+",
            "dmg": "6/3",
            "rules": "Range 6\", Devastating 4, Piercing 2"
          },
          {
            "name": "Fusion blaster (long range)",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "Range 12\", Piercing 1"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [
          {
            "name": "Grenadier",
            "description": "This operative can use frag, krak, smoke and stun grenades (see universal equipment). Doing so doesn't count towards any limited uses you have (i.e. if you also select those grenades from equipment for other operatives). Whenever this operative is using a frag or krak grenade, improve the Hit stat of that weapon by 1."
          }
        ],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "xv26-stealth-battlesuits-xv26-lodestar",
        "name": "XV26 LODESTAR",
        "nameCn": "XV26 LODESTAR",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 12,
        "weapons": [
          {
            "name": "Burst cannon (focused)",
            "atk": 5,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "Ceaseless"
          },
          {
            "name": "Burst cannon (sweeping)",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "Ceaseless, Torrent 1\""
          },
          {
            "name": "Fusion blaster (short range)",
            "atk": 4,
            "hit": "4+",
            "dmg": "6/3",
            "rules": "Range 6\", Devastating 4, Piercing 2"
          },
          {
            "name": "Fusion blaster (long range)",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "Range 12\", Piercing 1"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [
          {
            "name": "Electroshaft Launcher",
            "description": "Once per turning point, when an enemy operative is performing the Shoot action and your opponent selects a valid target (excluding DRONE), you can use this rule, providing this operative isn't within control range of enemy operatives. If you do, until the end of that action, whenever an enemy operative is shooting a friendly **XV26 STEALTH BATTLESUIT** operative that's both visible to and within 3\" of this operative and more than 2\" from that enemy operative:\n- Ignore the Piercing weapon rule.\n- That friendly operative is obscured."
          },
          {
            "name": "Homing Beacon",
            "description": "This operative is carrying your Homing Beacon marker. Operatives (excluding DRONE) can perform the Pick Up Marker action on that marker. The first time an enemy operative performs the Pick Up Marker action on your Homing Beacon marker, discard that marker (remove it from the battle).\n\nIn the Ready step of each Strategy phase, when you gain CP, if your Homing Beacon marker is placed in the killzone, roll one D6, adding 1 to the result for each objective marker your Homing Beacon marker is within 6\" of. If the result is 5+, you gain 1CP."
          }
        ],
        "limited_abilities": {
          "electroshaft_launcher": {
            "type": "per_turn",
            "name": "Electroshaft Launcher",
            "label": "Electroshaft Launcher",
            "used": false
          }
        },
        "keywords": []
      },
      {
        "id": "xv26-stealth-battlesuits-mv75-marker-drone",
        "name": "MV75 MARKER DRONE",
        "nameCn": "MV75 MARKER DRONE",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "xv26-stealth-battlesuits-xv26-neutraliser",
        "name": "XV26 NEUTRALISER",
        "nameCn": "XV26 NEUTRALISER",
        "apl": 3,
        "move": "6\"",
        "save": "3+",
        "maxWounds": 12,
        "weapons": [
          {
            "name": "Burst cannon (focused)",
            "atk": 5,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Burst cannon (sweeping)",
            "atk": 4,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          },
          {
            "name": "Fusion blaster (short range)",
            "atk": 4,
            "hit": "4+",
            "dmg": "6/3",
            "rules": "-"
          },
          {
            "name": "Fusion blaster (long range)",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Fists",
            "atk": 3,
            "hit": "4+",
            "dmg": "3/4",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      },
      {
        "id": "xv26-stealth-battlesuits-mv15-gun-drone",
        "name": "MV15 GUN DRONE",
        "nameCn": "MV15 GUN DRONE",
        "apl": 2,
        "move": "6\"",
        "save": "4+",
        "maxWounds": 7,
        "weapons": [
          {
            "name": "Twin pulse carbine",
            "atk": 4,
            "hit": "4+",
            "dmg": "4/5",
            "rules": "-"
          },
          {
            "name": "Ram",
            "atk": 3,
            "hit": "5+",
            "dmg": "2/3",
            "rules": "-"
          }
        ],
        "abilities": [],
        "limited_abilities": {},
        "keywords": []
      }
    ]
  }
};
const KILL_TEAM_DATA = KILL_TEAM_FACTIONS;

if (typeof window !== 'undefined') {
  window.KILL_TEAM_FACTIONS = KILL_TEAM_FACTIONS;
  window.KILL_TEAM_DATA = KILL_TEAM_FACTIONS;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = KILL_TEAM_FACTIONS;
}
