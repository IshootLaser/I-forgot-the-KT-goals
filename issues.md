# Kill Team Faction Rulebook Review & Discrepancy Log (issues.md)

## 1. Overview & Systemic Failures Identified

### 1.1 Root Causes of Implementation Failure
1. **Generic 4-Operative Placeholder Shortcut**:
   In `scripts/build_teams_database.py`, only 3 teams (`angels-of-death`, `kasrkin`, `kommandos`) received curated entries. The remaining 45 teams were filled with an identical generic placeholder structure:
   - 4 fake operatives per team (`Leader`, `Specialist`, `Gunner`, `Warrior`).
   - 2 generic placeholder strategy ploys (`Tactical Superiority`, `Defensive Stance`).
   - 2 generic placeholder firefight ploys (`Rapid Retribution`, `Heroic Resilience`).
   - Placeholder archetype tags (`SEEK & DESTROY`, `SECURITY`) regardless of real faction rules.
2. **Incorrect Feature Focus (Tracking Operative Lives / Wounds)**:
   - Per explicit user directive: **DO NOT track operative lives**.
   - The original tracker spent immense screen space and complexity on individual wound steppers (-5, -1, +1, +5, full), health percentage bars, and injury calculations for every single operative.
   - Operative tracking must instead focus on operative role selection, equipment options, order (Conceal/Engage), and activation state without micromanaging wound points.
3. **Missing Authentic Faction Mechanics**:
   - Every Kill Team has specific Strategic Gambits, specific Token/Marker ecosystems (e.g., Murderwing Damnation & Boost rules; Vespid Communion points; Hierotek Living Metal & Reanimation), and real Strategy & Firefight Ploys (4 Strategy + 4 Firefight per team in KT24).

---

## 2. Review Methodology & Batch Schedule

The manual review is conducted across 8 batches of 6 teams each, cross-referencing:
- High-resolution visual inspection of rendered pages (`pdftoppm -png -r 150`) from official rulebook PDFs in `rules_cache/en/` and `rules_cache/cn/`.
- Current code implementation in `data/teams.json`, `assets/js/teams-data.js`, and `teams/*.html`.
- Identification of exact operative roster counts, leader options, ploys, unique faction resources, and archetypes.

---

## 3. Batch 1 Review (Teams 1 - 6)

### 3.1 `murderwing` (屠戮之翼)
* **Official Source**: `rules_cache/en/murderwing.pdf` (18 pages, August 2026 update log).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **6 operatives**:
    - 1 `Chaos Lord` (Leader with options: Bolt/Plasma pistol, Lightning claw/Power fist/Power weapon/Relic claws).
    - 5 Operatives selected from: `Champion`, `Curseclaw`, `Depredator`, `Huntmaster`, `Raptor`, `Shrieker`, `Skysear` (Flamer/Meltagun/Plasma), `Warp Talon`.
  - **Archetypes**: Implemented as `SEEK & DESTROY`, `SECURITY`. **ACTUAL**: `RECON`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - Missing `JUMP PACK`: Boost movement during Charge, Fall Back, or Reposition.
    - Missing `Damnation's Path` on Chaos Lord: Starts with 1 Damnation Point (tracks 1 to 6 Damnation points!).
    - Missing `Chaos Champion` Challenge Token on Champion.
    - Missing `Slice the Veil` on Warp Talon.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Predators Above` (1 CP), `Cull the Weak` (1 CP), `Nightmare on High` (1 CP), `Instil Fear` (1 CP).
    - *Firefight Ploys*: `Malicious Narcissism` (1 CP), `Murderous Descent` (1 CP), `Long Forgotten Honour` (1 CP), `Wings of Darkness` (1 CP).
  - **Tracked Faction Resources**:
    - Needs `Damnation Points` tracker (1–6).
    - Needs `Challenge Token` (target operative tracker).

---

### 3.2 `vespid-stingwings` (胡蜂尖翼)
* **Official Source**: `rules_cache/en/vespid-stingwings.pdf` (16 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **11 operatives**:
    - 1 `Strain Leader` (with Communion Helm and Neutron Blaster).
    - 1 `Oversight Drone`.
    - 9 Operatives selected from: `Longsting` (Neutron rail rifle), `Shadestrain` (Neutron sting), `Skyblast` (Neutron grenade launcher), `Swarmguard` (Flamer), `Warrior` (Neutron blaster, repeatable).
  - **Archetypes**: Implemented as `SEEK & DESTROY`, `SECURITY`. **ACTUAL**: `RECON`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - Missing `FLY` faction trait rule.
    - Missing `Communion Points`: In Ready step of Strategy phase, roll D3 (or 2D3 choose 1 with Neurostimulant) to gain Communion points! Communion points are spent to command Vespids to perform mission actions and Pick Up Marker actions.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Hardened Exoskeleton` (1 CP), `Aerial Agility` (1 CP), `Airborne Predators` (1 CP), `Sting` (1 CP).
    - *Firefight Ploys*: `Ocelli` (1 CP), `Darting Flight` (1 CP), `Neutron Overload` (1 CP), `Vicious Venom` (1 CP).
  - **Tracked Faction Resources**:
    - Needs `Communion Points` tracker (range 0–6, gains D3 per Strategy Phase).

---

### 3.3 `hierotek-circle` (神圣技师之环)
* **Official Source**: `rules_cache/en/hierotek-circle.pdf` (17 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **8 operatives**:
    - 1 `Cryptek Leader` selected from: `Chronomancer`, `Psychomancer`, `Technomancer`.
    - 1 `Plasmacyte Accelerator`.
    - 1 `Plasmacyte Reanimator`.
    - 5 Operatives selected from: `Apprentek`, `Deathmark`, `Despotek` (Gauss/Tesla), `Guardian` (Gauss/Tesla, repeatable).
  - **Archetypes**: Implemented as `SEEK & DESTROY`, `SECURITY`. **ACTUAL**: `RECON`, `SECURITY`.
  - **Faction Rules**:
    - Missing `Living Metal`: In Ready step of Strategy phase, each friendly operative regains D3+1 lost wounds.
    - Missing `Reanimation Protocols`: Reanimation tokens placed upon incapacitation; Cryptek and Reanimator can roll reanimation.
    - Missing `Magnify`: Apprentek/Cryptek targeting conduit.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Relentless Onslaught` (1 CP), `Undying Androids` (1 CP), `Methodical Elimination` (1 CP), `Command Underlings` (1 CP).
    - *Firefight Ploys*: `Cortical Control` (1 CP), `Reanimated Function` (1 CP), `Living Lightning` (1 CP), `Dimensional Ambush` (1 CP).
  - **Tracked Faction Resources**:
    - Needs `Reanimation Tokens` counter (active markers on the board).

---

### 3.4 `angels-of-death` (死亡天使)
* **Official Source**: `rules_cache/en/angels-of-death.pdf` (16 pages).
* **Current Implementation Review**:
  - **Operatives**: Roster contained 8 datacards (Captain, Assault Intercessor Sgt, Intercessor Sgt, Assault Intercessor Grenadier, Eliminator Sniper, Heavy Intercessor Gunner, Intercessor Gunner, Intercessor Warrior).
  - **Issue**: Kill Team Selection Rule limits squad to **6 operatives**:
    - 1 Leader (`Captain`, `Assault Intercessor Sergeant`, or `Intercessor Sergeant`).
    - 5 Operatives from the above list (with restrictions: max 1 Gunner, max 1 Sniper).
  - **Operative Lives Issue**: Wound steppers were implemented for all operatives; per user instruction, operative wound counters must be removed from the tracker interface.
  - **Chapter Tactics**: Properly has Chapter Tactics, but needs clean selection state (Aggressive, Dueller, Resolute, Stealthy, Mobile, Hardy, Sharpshooter, Siege Specialist).
  - **Ploys**: Has 4 Strategy + 4 Firefight ploys, but should ensure Chinese localization matches official terminology.

---

### 3.5 `kasrkin` (卡舍津)
* **Official Source**: `rules_cache/en/kasrkin.pdf` (16 pages).
* **Current Implementation Review**:
  - **Operatives**: Roster currently has 7 cards.
  - **Issue**: Actual team composition is **10 operatives**:
    - 1 `Kasrkin Sergeant`.
    - 9 Operatives selected from: `Combat Medic`, `Demo-Trooper`, `Gunner` (Flamer / Grenade Launcher / Meltagun / Plasma Gun / Hot-shot Volley Gun - max 4 Gunners + Sharpshooter combined), `Recon-Trooper`, `Sharpshooter`, `Trooper` (repeatable), `Vox-Trooper`.
  - **Operative Lives Issue**: Remove wound dial tracking.
  - **Faction Mechanic**: Needs active selector for `Skill at Arms` (Light 'Em Up, Strike Fast, Ice In Your Veins, For Cadia!).
  - **Ploys**: Verify all 8 ploys (4 Strategy: `Elimination Pattern`, `Engage From Cover`, `Clearance Sweep`, `Relocate`; 4 Firefight: `Seize The Initiative`, `Covering Fire`, `Reposition`, `Take Cover`).

---

### 3.6 `kommandos` (特种兵)
* **Official Source**: `rules_cache/en/kommandos.pdf` (16 pages).
* **Current Implementation Review**:
  - **Operatives**: Currently listed 10 cards.
  - **Issue**: Actual team composition is **10 operatives** (plus Bomb Squig and Kommandogrot options):
    - 1 `Nob` (Power Klaw / Big Choppa).
    - 9 Operatives selected from: `Burna Boy`, `Dakka Boy`, `Breacha Boy`, `Comms Boy`, `Rokkit Boy`, `Slasha Boy`, `Snipa Boy`, `Boy`, `Bomb Squig`, `Kommando Grot`.
  - **Operative Lives Issue**: Remove wound tracking counters.
  - **Faction Rules**: Missing clean tracking for `Sneaky` / `Throat Slitta` activations and `Bomb Squig` single-use detonation.
  - **Ploys**: Has 4 Strategy + 4 Firefight ploys; needs verification against official KT24 text.

---

## 4. Batch 2 Review (Teams 7 - 12)

### 4.1 `blades-of-khaine` (凯恩之刃)
* **Official Source**: `rules_cache/en/blades-of-khaine.pdf` (15 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **8 operatives**:
    - 1 `Exarch` selected from: `Dire Avenger Exarch` (Shuriken catapult; or Twin shuriken catapult; or Diresword/Power weapon + Shuriken pistol/Shimmershield), `Howling Banshee Exarch` (Mirrorswords; or Executioner/Power weapon/Triskele + Shuriken pistol/Power weapon), `Striking Scorpion Exarch` (Biting blade; or Scorpion's claw + chainsword; or Twin chainswords + Twin shuriken pistols).
    - 7 Operatives selected from: `Dire Avenger Warrior`, `Howling Banshee Warrior`, `Striking Scorpion Warrior`.
  - **Archetypes**: Implemented as generic `SEEK & DESTROY`, `SECURITY`. **ACTUAL**: `SEEK & DESTROY` + the associated archetype of the most common Aspect keyword in the team:
    - Dire Avenger -> `SECURITY`
    - Howling Banshee -> `RECON`
    - Striking Scorpion -> `INFILTRATION`
  - **Faction Rules**:
    - Missing all **Aspect Techniques**:
      - Dire Avenger: `The Slicing Hurricane`, `Death of a Thousand Blades`, `Vigilance of the Avenger`, `Unstinting, Immovable`, `Raging Heat of the Dying Flame`.
      - Howling Banshee: `Rain of Tears`, `Acrobatic`, `Scream-That-Steals`, `Shriek-That-Kills`.
      - Striking Scorpion: `Patient Stalk, Sudden Blow`, `Strike and Fade`, `Scorpion's Eye`, `Merciless Strikes`, `One with the Gloom`.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Forewarned` (1 CP), `Ruthless Poise` (1 CP), `Khaine's Vengeance` (1 CP), `Dance of Death` (1 CP).
    - *Firefight Ploys*: `Bladewind` (1 CP), `Starfall` (1 CP), `Fading Light` (1 CP), `Contempt` (1 CP).
  - **Tracked Faction Resources**:
    - Aspect Technique readiness / activation markers.
    - Tokens: `Wraithbone Talisman`, `Rune of Shielding`, `Rune of Prophecy`.

---

### 4.2 `sanctifiers` (净化者)
* **Official Source**: `rules_cache/en/sanctifiers.pdf` (12 pages, updated Feb 2026).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **11 operatives**:
    - 1 `Sanctifier Confessor` (Leader).
    - 1 `Sanctifier Cherub`.
    - 9 Operatives selected from: `Conflagrator`, `Death Cult Assassin`, `Drill Abbot`, `Miraculist`, `Missionary` (Flamer + brazier / Holy relic / Meltagun / Plasma gun), `Persecutor`, `Preacher` (up to 4 Preachers allowed), `Reliquant`, `Salvationist`.
  - **Archetypes**: Implemented as generic. **ACTUAL**: `SECURITY`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - Missing `Blaze`: critical hits inflict Blaze tokens; burns D3 dmg on activation unless tested (3+) or -1 APL spent.
    - Missing `Ministorum Sermon` (Strategic Gambit): designates an `Orator` (Confessor or friendly operative); friendly operatives within 3" (or 6" for Confessor) gain damage reduction and bonuses.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `The Emperor Protects` (1 CP), `Fervent Brawl` (1 CP), `Zealous Persecution` (1 CP), `Rally the Flock` (1 CP).
    - *Firefight Ploys*: `Rosarius` (1 CP), `Ardent Eradication` (1 CP), `Redeemed Through Fire` (1 CP), `Unwavering Devotion` (1 CP).
  - **Tracked Faction Resources**:
    - `Active Orator` designation tracker.
    - `Blaze Tokens` on enemy targets.
    - Tokens: `Commanding Declamation`, `Burning Hands`, `Miracle Token`, `Doused Token`, `Imperial Cult Devotion`.

---

### 4.3 `nemesis-claw` (报应之爪)
* **Official Source**: `rules_cache/en/nemesis-claw.pdf` (14 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **6 operatives**:
    - 1 `Nemesis Claw Visionary` (Leader with Bolt/Plasma pistol + Power fist / Power maul / Power weapon / Nostraman chainblade).
    - 5 Operatives selected from: `Fearmonger`, `Gunner` (Flamer / Meltagun / Plasma gun), `Heavy Gunner` (Heavy bolter / Missile launcher), `Screecher`, `Skinthief`, `Ventrilokar`, `Warrior` (Bolt pistol + chainsword, or Boltgun + fists).
  - **Archetypes**: Implemented as generic. **ACTUAL**: `INFILTRATION`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - Missing `Astartes`: double Shoot (one must be bolt) or double Fight; counteracts regardless of order.
    - Missing `In Midnight Clad`: Obscured if > 8" from visible enemy and within 1" of Heavy terrain or underneath Vantage.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `We Have Come For You` (1 CP), `The Black Hunt` (1 CP), `Preysight` (1 CP), `Return to Darkness` (1 CP).
    - *Firefight Ploys*: `Vox Scream` (1 CP), `Death to the False Emperor` (1 CP), `Proclivity for Murder` (1 CP), `Dirty Fighter` (1 CP).
  - **Tracked Faction Resources**:
    - `Prescience Points` (Values 1 & 2) for the Visionary.
    - Tokens: `Portent`, `Terrorchem`, `Flay Them Alive`, `Disconcerting Mimicry`, `Grisly Trophy`, `Poison Objective`.

---

### 4.4 `phobos-strike-team` (隐秘先锋突击队)
* **Official Source**: `rules_cache/en/phobos-strike-team.pdf` (15 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **6 operatives**:
    - 1 Leader selected from: `Infiltrator Sergeant`, `Incursor Sergeant`, `Reiver Sergeant` (Special issue bolt pistol + combat knife, or Bolt carbine + fists).
    - 5 Operatives selected from: `Infiltrator Commsman`, `Infiltrator Helix Adept`, `Infiltrator Saboteur`, `Infiltrator Veteran`, `Infiltrator Voxbreaker`, `Infiltrator Warrior`, `Incursor Marksman`, `Incursor Minelayer`, `Incursor Warrior`, `Reiver Warrior`.
  - **Archetypes**: Implemented as generic. **ACTUAL**: `INFILTRATION`, `RECON`.
  - **Faction Rules**:
    - Missing `Omni-Scrambler` Strategic Gambit: delays an enemy operative's activation until after equivalent activations.
    - Missing `Terror`: enemies within 3" of Reivers spend +1 AP for mission/pick up actions and contest with -1 APL.
    - Missing `Multi-Spectrum Array`: Incursors ignore Obscured when shooting.
    - Missing `Astartes`: double Shoot (at least one bolt) or double Fight; counteracts in any order.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Guerrilla Warfare` (1 CP - enables 1AP Change Order action), `And They Shall Know No Fear` (1 CP), `Deadly Shots` (1 CP), `Lethal Assaults` (1 CP).
    - *Firefight Ploys*: `Patient Ambush` (1 CP), `Critical Shot` (1 CP), `Transhuman Physiology` (1 CP), `Stealth Assault` (1 CP).
  - **Tracked Faction Resources**:
    - `Omni-scrambler` target marker.
    - Tokens: `Vanguard`, `Tactical Advantage`, `Explosives`, `Haywire Mine`, `Auspex Scan`, `Remote Detonator`.

---

### 4.5 `novitiates` (新兵修女)
* **Official Source**: `rules_cache/en/novitiates.pdf` (14 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **10 operatives**:
    - 1 `Novitiate Superior` (Plasma pistol + power weapon, Relic boltgun + gun butt, or Relic bolt pistol + power weapon).
    - 9 Operatives selected from: `Condemnor`, `Dialogus`, `Duellist`, `Exactor`, `Hospitaller`, `Penitent`, `Preceptor`, `Pronatus`, `Purgatus` (up to 2 allowed), `Reliquarius`, `Militant` (Autopistol + blade, or Autogun + gun butt).
  - **Archetypes**: Implemented as generic. **ACTUAL**: `RECON`, `SECURITY`.
  - **Faction Rules**:
    - Missing `Acts of Faith`:
      - Gain Faith points in Ready step = half living operatives (rounded up).
      - Spend Faith points for `Guidance` (1 pt: re-roll 1 die), `Blessing` (2 pts: normal success to critical), `Intervention` (3 pts: fail to normal success).
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Ardent Vengeance` (1 CP), `Defenders of the Faith` (1 CP), `Blessed Rejuvenation` (1 CP), `Righteous Advance` (1 CP).
    - *Firefight Ploys*: `Glorious Martyrdom` (1 CP), `Blazing Inferno` (1 CP), `Blinding Aura` (1 CP), `Guided by Faith` (1 CP).
  - **Tracked Faction Resources**:
    - `Faith Points Pool` (0–10+) with spend/gain actions.
    - Tokens: `Icon of Faith`, `Whip into Frenzy`, `Divine Acquisition`, `Auto-chastisers`, `Auto-broadcaster`.

---

### 4.6 `exaction-squad` (征剿法务队)
* **Official Source**: `rules_cache/en/exaction-squad.pdf` (15 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **11 operatives**:
    - 1 `Proctor-Exactant` (Combat shotgun + repression baton, or Shotpistol + dominator maul + assault shield).
    - 10 Operatives selected from: `Castigator`, `Chirurgant`, `Leashmaster`, `R-VR Cyber-Mastiff`, `Malocator`, `Gunner` (Grenade launcher / Heavy stubber / Webber, max 2), `Marksman`, `Revelatum`, `Subductor` (up to 4 with assault shields), `Vigilant`, `Vox-Signifier`.
  - **Archetypes**: Implemented as generic. **ACTUAL**: `SECURITY`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - Missing `Marked for Justice` Strategic Gambit: designate an enemy operative as the Mark; all friendly attacks gain Punishing against it. Switch to another enemy when marked enemy is incapacitated.
    - Missing `Ruthless Efficiency`: friendly operatives in combat don't prevent shooting at engaged enemies.
    - Missing `Repress`: weapon rule allowing 1 block to stop 2 hits, and retaliating resolves defender first.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Guilt Reveals Itself` (1 CP), `Inviolate Jurisdiction` (1 CP), `Dispense Justice` (1 CP), `Terminal Decree` (1 CP).
    - *Firefight Ploys*: `Long Arm of the Emperor's Law` (1 CP), `Exact Punishment` (1 CP), `Brutal Backup` (1 CP), `Execution Order` (1 CP).
  - **Tracked Faction Resources**:
    - `Marked for Justice` designated target tracker.
    - Tokens: `Apprehend`, `Veriscant`, `Aggressive`, `Defensive`, `Swift`, `Nuncio-aquila`.

---

## 5. Batch 3 Review (Teams 13 - 18)

### 5.1 `pathfinders` (寻路者)
* **Official Source**: `rules_cache/en/pathfinders.pdf` (16 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **12 operative slots**:
    - 1 `Pathfinder Shas'ui` (Leader).
    - 11 Operatives selected from: `Assault Grenadier`, `Blooded`, `Comms Specialist`, `Drone Controller`, `Marksman`, `Medical Technician`, `Shas'la`, `Transpectral Interference`, `Weapons Expert` (Ion rifle or Rail rifle, max 2), `MB3 Recon Drone` (counts as two selections!), `MV31 Pulse Accelerator Drone`, `MV33 Grav-inhibitor Drone`, `MV1 Gun Drone`, `MV4 Shield Drone`, `MV7 Marker Drone`.
  - **Archetypes**: Implemented as generic. **ACTUAL**: `INFILTRATION`, `RECON`.
  - **Faction Rules**:
    - Missing `Markerlights`: 1AP action placing Markerlight tokens (up to 4) on an enemy.
    - Missing Markerlight benefit escalation table:
      - 1 Token: Saturate and Balanced
      - 2 Tokens: +1 Hit stat (max 3+)
      - 3 Tokens: Target cannot be Obscured
      - 4 Tokens: Seek Light
      - 5 Tokens: Seek
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Recon Sweep` (1 CP), `Suppressing Fire` (1 CP), `Bonded` (1 CP), `Take Cover` (1 CP).
    - *Firefight Ploys*: `A Worthy Cause` (1 CP), `Supporting Fire` (1 CP), `Saviour Protocols` (1 CP), `Point-Blank Fusillade` (1 CP).
  - **Tracked Faction Resources**:
    - `Markerlight Tokens` per enemy operative (0–5).
    - Tokens: `Mont'ka`, `Kauyon`, `Target Analysis Optic`, `Orbital Survey Uplink`, `Pulse Accelerator`.

---

### 5.2 `wrecka-krew` (摧毁小队)
* **Official Source**: `rules_cache/en/wrecka-krew.pdf` (13 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **8 operatives**:
    - 1 `Boss Nob` (Rokkit pistol + smash hammer, or Two rokkit pistols + choppa).
    - 2 `Bomb Squig` operatives.
    - 5 Operatives selected from: `Breaka Boy Demolisha`, `Breaka Boy Fighter`, `Breaka Boy Krusha`, `Tankbusta Gunner` ('Eavy rokkit launcha or Rokkit launcha), `Tankbusta Rokkiteer` (Rokkit launcha + pulsa rokkit or rokkit rack).
  - **Archetypes**: Implemented as generic. **ACTUAL**: `SECURITY`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - Missing `Wrecka Rampage`:
      - Gain 1 Wrecka point whenever an attack dice roll of 6 is retained.
      - Spend up to 2 Wrecka points to turn fails into normal successes. Max 6 Wrecka points pool!
    - Missing `Tanked Up`: First time an operative with Engage order performs Charge, Shoot, or Fight, add +1 to its APL until next activation.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `WAAAGH!` (1 CP), `Tuff Gitz` (1 CP), `Destruction` (1 CP), `Amped Up` (1 CP).
    - *Firefight Ploys*: `Just a Scratch` (1 CP), `Demolition Job` (1 CP), `Proppa Scrap` (1 CP), `Kaboom!` (1 CP).
  - **Tracked Faction Resources**:
    - `Wrecka Points` pool (range 0–6).
    - Single-use Bomb Squig tracker.
    - Tokens: `Demolition marker`, `Breach marker`, `Rokkit Rack`, `Tankhammer`, `Pulsa marker`.

---

### 5.3 `hearthkyn-salvagers` (炉裔搜寻队)
* **Official Source**: `rules_cache/en/hearthkyn-salvagers.pdf` (16 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **10 operatives**:
    - 1 `Hearthkyn Salvager Theyn` (Autoch bolt pistol/bolter/bolt revolver/EtaCarn plasma pistol/ion blaster/ion pistol + Concussion gauntlet or plasma weapon).
    - 9 Operatives selected from: `Dôzr`, `Field Medic`, `Grenadier`, `Gunner` (EtaCarn plasma beamer / HYLas auto rifle / HYLas rotary cannon / L7 missile launcher / Magna rail rifle - max 3 Gunners), `Jump Pack Warrior`, `Kinlynk`, `Kognitâar`, `Lokâtr`, `Lugger`, `Warrior`.
  - **Archetypes**: Implemented as generic. **ACTUAL**: `RECON`, `SECURITY`.
  - **Faction Rules**:
    - Missing `Grudge`: When an enemy incapacitates a friendly operative, it gains a Grudge token. Friendly attacks against it retain normal successes as critical successes per Grudge token!
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Need Keeps` (1 CP), `Toil Earns` (1 CP), `Wrought Defence` (1 CP), `Proximate Firepower` (1 CP).
    - *Firefight Ploys*: `The Ancestors Are Watching` (1 CP), `Worth It` (1 CP), `Sturdy` (1 CP), `Engage to Acquire` (1 CP).
  - **Tracked Faction Resources**:
    - `Grudge Tokens` assigned to enemy operatives.
    - Tokens: `Need Keeps`, `Toil Earns`, `Writ of Claim`, `Pan Spectral Scan`, `C8 HX Charge`.

---

### 5.4 `wyrmblade` (潜龙之刃)
* **Official Source**: `rules_cache/en/wyrmblade.pdf` (14 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **14 operative selections**:
    - 1 `Neophyte Leader` (Autogun/Shotgun or Web pistol/Bolt pistol/Master-crafted autopistol + Chainsword/Power maul/Power pick).
    - 13 Operatives selected from: `Kelermorph` (counts as 2 selections!), `Locus` (counts as 2 selections!), `Sanctus Sniper` (counts as 2 selections!), `Sanctus Talon` (counts as 2 selections!), `Gunner` (Flamer / Grenade launcher / Webber, max 2), `Heavy Gunner` (Heavy stubber / Mining laser / Seismic cannon, max 2), `Icon Bearer`, `Warrior` (Autogun or Shotgun). Max 2 Cult Agents total.
  - **Archetypes**: Implemented as generic. **ACTUAL**: `INFILTRATION`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - Missing `Familiar Territory`: One third of team sets up in Hiding, emerging within 6" of drop zone.
    - Missing `Cult Agent`: Ignores Piercing & Saturate; gains extra cover saves.
    - Missing `Cult Ambush`: Changing order from Conceal to Engage grants Ceaseless on attacks.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `The Day is at Hand` (1 CP), `Crossfire` (1 CP), `One with the Shadows` (1 CP), `Divert and Disappear` (1 CP).
    - *Firefight Ploys*: `Slink into Darkness` (1 CP), `Coiled Serpent` (1 CP), `Unquestioning Loyalty` (1 CP), `A Plan Generations in the Making` (1 CP).
  - **Tracked Faction Resources**:
    - `Hiding Operatives` roster state.
    - Cult Ambush order-flip indicators.

---

### 5.5 `void-dancer-troupe` (虚空舞者剧团)
* **Official Source**: `rules_cache/en/void-dancer-troupe.pdf` (12 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **8 operatives**:
    - 1 `Lead Player` (Fusion pistol / Neuro disruptor / Shuriken pistol + Blade / Caress / Embrace / Kiss / Power weapon).
    - 7 Operatives selected from: `Death Jester`, `Player` (Fusion/Neuro/Shuriken + Blade/Caress/Embrace/Kiss), `Shadowseer` (Neuro disruptor or Shuriken pistol + Miststave).
  - **Archetypes**: Implemented as generic. **ACTUAL**: `INFILTRATION`, `RECON`.
  - **Faction Rules**:
    - Missing `Saedath`: Select an Allegory (`Epic` or `Melodrama`) and designate an operative with the `Pivotal Role`. Completing the performance grants `Accolade` bonuses (Balanced melee or Balanced shooting).
    - Missing `Harlequin's Panoply`: Degrades enemy Piercing, 2" vertical climbing, ignores enemy control zone during movement.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Darting Salvo` (1 CP), `Rising Crescendo` (1 CP), `Prismatic Blur` (1 CP), `Cegorach's Jest` (1 CP).
    - *Firefight Ploys*: `Murderous Entrance` (1 CP), `The Curtain Falls` (1 CP), `Elusive Target` (1 CP), `Domino Field` (1 CP).
  - **Tracked Faction Resources**:
    - `Active Allegory` selection (`Epic` vs `Melodrama`).
    - `Pivotal Role` operative marker.
    - `Accolade` status on operatives.

---

### 5.6 `imperial-navy-breachers` (帝国海军突击队)
* **Official Source**: `rules_cache/en/imperial-navy-breachers.pdf` (16 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **11 operative selections** (up to 12 models with C.A.T. and Gheistskull):
    - 1 `Sergeant-at-Arms` (Navis shotgun + hatchet, or Bolt pistol/autopistol + chainsword/power weapon).
    - 10 Operatives selected from: `Armsman`, `Axejack`, `C.A.T. Unit` (half selection, requires Surveyor), `Endurant`, `Gheistskull` (half selection, requires Void-jammer), `Grenadier`, `Gunner` (Navis las-volley / meltagun / plasma gun, max 2), `Hatchcutter`, `Surveyor`, `Void-jammer`.
  - **Archetypes**: Implemented as generic. **ACTUAL**: `SECURITY`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - Missing `Void Armour`: Re-roll defence against Blast/Torrent (up to 2 for Grenadier), immune to Devastating distance splash.
    - Missing `Breach and Clear`: Once per TP, chain activate two ready friendly operatives within 3".
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Attack Order` (1 CP), `Defence Order` (1 CP), `Close Assault` (1 CP), `Brace for Counterattack` (1 CP).
    - *Firefight Ploys*: `Overwhelm Target` (1 CP), `Blitz` (1 CP), `Lock It Down` (1 CP), `Deck Hand` (1 CP).
  - **Tracked Faction Resources**:
    - `Breach and Clear` once-per-turning-point tracker.
    - `Attack Order` / `Defence Order` active board markers.
    - Tokens: `Lock it Down`, `Gheistskull Detonator`, `Weld Shut`, `Slugs`.

---

## 6. Batch 4 Review (Teams 19 - 24)

### 6.1 `mandrakes` (曼德拉克)
* **Official Source**: `rules_cache/en/mandrakes.pdf` (13 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **9 operatives**:
    - 1 `Mandrake Nightfiend` (Leader).
    - 8 Operatives selected from: `Abyssal`, `Choirister`, `Dirgemaw`, `Shadeweaver`, `Warrior` (Gleaming blade, Baleblast, or Haunting flenser).
  - **Archetypes**: Implemented as generic. **ACTUAL**: `INFILTRATION`, `RECON`.
  - **Faction Rules**:
    - Missing `Umbral Entities`: 5+ invulnerable save; immune to modifiers to defence stats/dice.
    - Missing `Within Shadow`: When Conceal within shadow terrain (or Heavy/Vantage shadow), cannot be targeted unless within 2".
    - Missing `Shadow Passage`: 1 AP action to teleport from shadow terrain to another shadow terrain feature wholly within 2" of shadow.
    - Missing `Soulstrike`: Critical hits in melee inflict Soulstrike, causing mortal wounds or reducing enemy attack dice.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Creeping Horror` (1 CP), `Gloaming Shroud` (1 CP), `Blade in the Dark` (1 CP), `Inescapable Nightmare` (1 CP).
    - *Firefight Ploys*: `Slither Out of Sight` (1 CP), `Soul Feast` (1 CP), `Nowhere to Hide` (1 CP), `Shadow's Bite` (1 CP).
  - **Tracked Faction Resources**:
    - `Shadow Passage` teleport availability.
    - Tokens: `Weave Shadow`, `Harrowing Wail`, `Soulstrike`, `Nightfiend Shroud`.

---

### 6.2 `death-korps` (克里格死亡军团)
* **Official Source**: `rules_cache/en/death-korps.pdf` (16 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **14 operatives**:
    - 1 `Death Korps Watchmaster` (Leader with Bolt pistol / Plasma pistol / Laspistol + Chainsword / Power weapon).
    - 4 `Death Korps Trooper` operatives (Can optionally replace all 4 Troopers to gain 0 CP Guardsmen Orders throughout the battle!).
    - 9 Operatives selected from: `Confidant`, `Demolition Expert`, `Gunner` (Flamer / Grenade launcher / Meltagun / Plasma gun, max 3), `Hardened`, `Medic`, `Sniper`, `Spotter`, `Trooper`, `Vox-operator`, `Zealot`.
  - **Archetypes**: Implemented as generic. **ACTUAL**: `SECURITY`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - Missing `Guardsmen Orders`: Strategic Gambit where Watchmaster or Confidant issues an Order across the killzone:
      - `Take Aim!` (Re-roll ranged attack dice of 1)
      - `Fix Bayonets!` (Re-roll melee attack dice of 1)
      - `Dig In!` (Re-roll defence dice of 1 when in cover)
      - `Move! Move! Move!` (+1" Move stat)
    - Missing `In Life, Shame; In Death, Atonement`: Incapacitated operatives can retaliate or shoot before being removed.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Siege Warfare` (1 CP), `Take Cover` (1 CP), `Clear the Line` (1 CP), `Regroup` (1 CP).
    - *Firefight Ploys*: `Inspirational Leadership` (1 CP), `Combined Arms` (1 CP), `In Life, Shame` (1 CP), `In Death, Atonement` (1 CP).
  - **Tracked Faction Resources**:
    - `Active Guardsmen Order` tracker (`Take Aim!`, `Fix Bayonets!`, `Dig In!`, `Move! Move! Move!`).
    - Option tracker for +4 Troopers vs Free Orders.
    - Tokens: `Spotter Target`, `Minefield marker`, `Medikit`, `Hardened Resilience`.

---

### 6.3 `farstalker-kinband` (远行猎手亲族团)
* **Official Source**: `rules_cache/en/farstalker-kinband.pdf` (16 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **12 operatives**:
    - 1 `Farstalker Kill-broker` (Kroot rifle, Pulse rifle, or Kroot scattergun + ritual blade).
    - 11 Operatives selected from: `Bow-hunter`, `Cold-blood`, `Cut-skin`, `Heavy Gunner` (Dvorgite skinner or Londaxi tribalest), `Hound` (up to 2 allowed), `Long-sight`, `Pistolier`, `Stalker`, `Tracker`, `Warrior` (Kroot rifle or Kroot scattergun).
  - **Archetypes**: Implemented as generic. **ACTUAL**: `INFILTRATION`, `RECON`.
  - **Faction Rules**:
    - Missing `Farstalkers`: At the start of the first turning point, before operatives are activated, up to D3+1 friendly operatives can change their order.
    - Missing `Rogues`: Stealth and hunting instinct modifiers in light and dense terrain.
    - Missing `Pech'ra / Bird`: Vision and Spotter assistance from the Tracker's pet.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Cut-Throats` (1 CP), `Rogue` (1 CP), `Prey` (1 CP), `Bound` (1 CP).
    - *Firefight Ploys*: `Savage Ambush` (1 CP), `Slip Away` (1 CP), `Poach` (1 CP), `Vengeance for the Kinband` (1 CP).
  - **Tracked Faction Resources**:
    - `Prey` target marker on enemy operative.
    - `Pech'ra` marker for scouting lines of sight.
    - Tokens: `Bounty`, `Meat token`, `Call the Kill`, `Kroot Hounds coordination`.

---

### 6.4 `gellerpox-infected` (盖勒痘感染者)
* **Official Source**: `rules_cache/en/gellerpox-infected.pdf` (13 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **11 base operatives** (plus up to 4 Mutoid Vermin if taken as equipment):
    - 1 `Vulgrar Thrice-Cursed` (Leader).
    - 1 `Bloatspawn`.
    - 1 `Fleshscreamer`.
    - 1 `Lumberghast`.
    - 4 `Glitchling`.
    - 1 `Mutant` with frag grenade and heavy axe.
    - 2 `Mutant` with frag grenade and improvised weapon.
    - *Mutoid Vermin* (faction equipment): `Cursemite`, `Eyestinger Swarm`, `Sludge-grub`.
  - **Archetypes**: Implemented as generic. **ACTUAL**: `SECURITY`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - Missing `Techno-Curse`: Select 1 Techno-Curse at the start of battle:
      - `Barrelwarp`: -1 Atk stat to enemy ranged weapons within aura range (2", or 3" from Glitchling).
      - `Screaming Rustspikes`: 1 damage to enemy who discards fail attack dice against friendly Gellerpox in melee.
      - `Viral Vox-static`: Enemy within aura (3", or 4" from Glitchling) cannot have APL increased.
    - Missing `Nightmare Hulks`: 3 APL monsters that cannot use Light terrain for cover; Pick Up Marker / mission actions cost +1 AP.
    - Missing `Revoltingly Resilient`: On damage of 3+, roll D6: on 4+, reduce damage by 1.
    - Missing `Mutoid Vermin`: Little pests that cannot contest objectives and cannot perform actions other than Charge, Dash, Fall Back, Fight, Reposition, Shoot.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Plagueridden Determination` (1 CP), `Blessings of Infection` (1 CP), `Drawn to the Hum` (1 CP), `Rust Emanations` (1 CP).
    - *Firefight Ploys*: `Revolting Technology` (1 CP), `Barge` (1 CP), `Putrescent Demise` (1 CP), `Frightening Onslaught` (1 CP).
  - **Tracked Faction Resources**:
    - Selected `Techno-Curse` active for battle (`Barrelwarp`, `Screaming Rustspikes`, `Viral Vox-static`).
    - Mutoid Vermin roster additions.

---

### 6.5 `wolf-scouts` (太空野狼斥候)
* **Official Source**: `rules_cache/en/wolf-scouts.pdf` (13 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **6 operatives**:
    - 1 `Fenrisian Wolf`.
    - 5 Operatives selected from: `Pack Leader`, `Fangbearer`, `Frosteye`, `Gunner`, `Trapmaster`, `Rune Priest Skjald`, `Hunter` (Hunter can be duplicated).
  - **Archetypes**: Implemented as generic. **ACTUAL**: `RECON`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - Missing `Elemental Storm` Strategic Gambit: Place Storm marker in killzone; 6" radius aura represents the STORM. Operatives can Charge with Conceal order if ending wholly within STORM.
    - Missing `Hunting Astartes`: Can perform two Shoot (bolt rules) or two Fight actions per activation. Can counteract regardless of order; within STORM can flip order before counteracting or flip order instead of action.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Cloaked by the Storm` (1 CP), `Tempestuous Wrath` (1 CP), `Storm's Bite` (1 CP), `Savage Fighters` (1 CP).
    - *Firefight Ploys*: `Acute Senses` (1 CP), `Counterattack` (1 CP), `Touched by Lokyar` (1 CP), `Transhuman Physiology` (1 CP).
  - **Tracked Faction Resources**:
    - `Storm Marker` killzone position & active Storm aura.
    - Tokens: `Runic Charms`, `Wolfteeth Necklaces`, `Cast the Runes`, `Haywire Mine`, `Call the Storm`, `Hunter's Senses`, `Pounce`, `Lupine Guile`.

---

### 6.6 `hernkyn-yaegris` (赫恩金游侠)
* **Official Source**: `rules_cache/en/hernkyn-yaegris.pdf` (14 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **10 operatives**:
    - 1 `Hernkyn Yaegir Theyn` (Leader).
    - 9 Operatives selected from: `Bladekyn`, `Bombast`, `Gunner`, `Ironbraek`, `Riflekyn`, `Tracker`, `Warrior` (Bolt revolver + plasma knife, or Bolt shotgun + fists).
  - **Archetypes**: Implemented as generic. **ACTUAL**: `INFILTRATION`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - Missing `Resourceful`: At Ready step of TP 2–4, gain Resourceful points based on operatives not in enemy control zone (5+ operatives = 2 pts, 1–4 operatives = 1 pt). Can spend 1 pt during activation to add +1 APL or heal D3+1 wounds.
    - Missing `Dauntless Explorers`: TP1 Strategic Gambit allows friendly operatives wholly within drop zone to perform a free Reposition up to 4".
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Hidden Engagement` (1 CP), `Masterful Bladework` (1 CP), `Tough Survivalists` (1 CP), `In Position` (1 CP).
    - *Firefight Ploys*: `Sturdy` (1 CP), `Bonds That Bind` (1 CP), `No Kin Left Behind` (1 CP), `Stalwart Defence` (1 CP).
  - **Tracked Faction Resources**:
    - `Resourceful Points` pool (Values 1 & 2) renewed each TP.
    - Tokens: `Outright Conviction`, `Throwing Plasma Knife`, `Throwing Hatchet`, `Fallen Kin marker`, `Minefield marker`, `HY-Pex Mine`, `Stabilised Bolt Shells`, `Firestorm Bolt Shells`.

## 7. Batch 5 Review (Teams 25 - 30)

### 7.1 `battleclade` (机变战团)
* **Official Source**: `rules_cache/en/battleclade.pdf` (16 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **10 operatives**:
    - 1 `Technoarcheologist` (Leader).
    - 1 `Servitor Underseer`.
    - 8 Operatives selected from: `Auto-Proxy Servitor`, `Breacher Servitor`, `Combat Servitor` (Servo-claw + incendine igniter / meltagun / phosphor blaster, max 3 igniter, max 1 meltagun), `Gun Servitor` (heavy arc rifle or heavy bolter), `Technomedic Servitor`.
  - **Archetypes**: Implemented as generic. **ACTUAL**: `INFILTRATION`, `RECON`.
  - **Faction Rules**:
    - Missing `Noospheric Network`: Once during each Servitor's activation, spend 1 AP to Transfer Power; then perform a free Network Counteract with another friendly Servitor before opponent activates.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Noospheric Possession` (1 CP), `Duty of Reclamation` (1 CP), `Incantation of the Iron Soul` (1 CP), `Prioritised Acquisition` (1 CP).
    - *Firefight Ploys*: `System Exorcism` (1 CP), `Remote Access` (1 CP), `Auto-Ferric Supplication` (1 CP), `Servile Surrogacy` (1 CP).
  - **Tracked Faction Resources**:
    - `Transfer Power` / `Network Counteract` state per activation.
    - Tokens: `Omniscanner`, `Mechanosuture Array`, `Prioritised Acquisition`, `Network Counteract`, `Gaze of the Omnissiah`, `Breach marker`.

---

### 7.2 `hunter-clade` (猎手战团)
* **Official Source**: `rules_cache/en/hunter-clade.pdf` (17 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **10 operatives**:
    - 1 Leader selected from: `Sicarian Infiltrator Princeps`, `Sicarian Ruststalker Princeps`, `Skitarii Ranger Alpha`, `Skitarii Vanguard Alpha`.
    - 9 Operatives selected from: `Sicarian Infiltrator Warrior`, `Sicarian Ruststalker Warrior`, `Skitarii Ranger Diktat`, `Skitarii Ranger Gunner` (Arc rifle / Plasma caliver / Transuranic arquebus), `Skitarii Ranger Surveyor`, `Skitarii Ranger Warrior`, `Skitarii Vanguard Diktat`, `Skitarii Vanguard Gunner`, `Skitarii Vanguard Surveyor`, `Skitarii Vanguard Warrior` (Max 5 Sicarians, max 1 Diktat, max 1 Surveyor, max 3 Gunners).
  - **Archetypes**: Implemented as generic. **ACTUAL**: `RECON`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - Missing `Doctrina Imperatives`: Select 1 Primary Mode for battle. Each TP as Strategic Gambit, choose an active Imperative (both Optimisation and Deprecation apply; once per battle, ignore Deprecation for Primary Mode):
      - `Protector Imperative`: Ceaseless ranged / worsen melee Hit stat.
      - `Conqueror Imperative`: Ceaseless melee / worsen ranged Hit stat.
      - `Bulwark Imperative`: -1 normal damage of 3+ / -1" Move.
      - `Aggressor Imperative`: +1" Move / worsen Save stat.
      - `Neutral Imperative`: No effect.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Debilitating Irradiation` (1 CP), `Neurostatic Interference` (1 CP), `Scouting Protocol` (1 CP), `Accelerant Agents` (1 CP).
    - *Firefight Ploys*: `Control Edict` (1 CP), `Scrapcode Overload` (1 CP), `Command Override` (1 CP), `Omnissiah's Imperative` (1 CP).
  - **Tracked Faction Resources**:
    - `Active Doctrina Imperative` tracker (`Protector`, `Conqueror`, `Bulwark`, `Aggressor`, `Neutral`) with Primary Mode designation and once-per-battle Deprecation ignore toggle.
    - Tokens: `Targeting Protocol`, `Signal`, `Spot`, `Control Protocol`, `Rad-Saturation`.

---

### 7.3 `inquisitorial-agents` (审判庭特工)
* **Official Source**: `rules_cache/en/inquisitorial-agents.pdf` (20 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **12 operatives**:
    - 1 `Inquisitorial Agent Interrogator` (Leader).
    - 1 `Tome-Skull`.
    - 5 Inquisitorial Agents: `Autosavant`, `Questkeeper`, `Death World Veteran`, `Enlightener`, `Hexorcist`, `Mystic`, `Penal Legionnaire`, `Pistolier`, `Gun Servitor` (Heavy bolter / Multi-melta / Plasma cannon).
    - 5 Additional Inquisitorial Agents OR 5 `Requisitioned Operatives` from one Ancillary group (`Death Korps`, `Exaction Squad`, `Imperial Navy Breachers`, `Kasrkin`, `Sisters of Silence`, or `Tempestus Scions`).
  - **Archetypes**: Implemented as generic. **ACTUAL**: `ANY` (Can select any Archetype from `SECURITY`, `SEEK & DESTROY`, `RECON`, or `INFILTRATION`).
  - **Faction Rules**:
    - Missing `Inquisitorial Requisition`: Cross-faction team building with keyword unification and selective rules inheritance.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Denounce` (1 CP + 1 CP each subsequent use), `Intense Scrutiny` (1 CP), `Quarry` (1 CP), `Irrefutable Jurisdiction` (1 CP).
    - *Firefight Ploys*: `Absolute Authority` (1 CP - cancels enemy ploy!), `Relentless in Pursuit` (1 CP), `The Emperor's Will` (1 CP), `Intimidating Presence` (1 CP).
  - **Tracked Faction Resources**:
    - `Denounce` usage counter (tracking escalating CP cost).
    - `Quarry` marked enemy target.
    - Tokens: `Denounce`, `Denunciation`, `Sanctification`, `Protection`, `Guidance`, `Chasten`, `Quarry`, `Weathered`, `Servo-skull`, `Tome-skull marker`, `Inquisitorial Rosette`.

---

### 7.4 `exodite-dragon-masters` (蛮荒灵族龙主)
* **Official Source**: `rules_cache/en/exodite-dragon-masters.pdf` (19 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **5 operatives**:
    - 1 `Exodite Dragon Master Clanblade` (Leader).
    - 1 `Exodite Dragon Master Leystalker`.
    - 1 `Exodite Dragon Master Stonesinger`.
    - 2 `Exodite Dragon Master Drakolithe`.
  - **Archetypes**: Implemented as generic. **ACTUAL**: `RECON`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - Missing `Drakesteed Agility`: Mounted operatives cannot Charge, Dash, Fall Back, or Reposition. They perform `Sprint` (0 AP, straight line up to 9" forwards / 3" back, pivot 45°) and `Turn` (1 AP, pivot up to 45°).
    - Missing `Draconic Cavalry Tactics`: Mounted operatives activate TWICE per turning point! Drakolithes set up normally; mounted operatives start in reserve at the killzone edge.
    - Missing `Mercurial Speed`: Speed tiers (`SPEED 3-`, `SPEED 4+`, `SPEED 7+`) providing automatic normal or critical defence retention!
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Wind-Swift Precision` (1 CP), `Draconic Fury` (1 CP), `Sinuous Flux` (1 CP), `Ride Them Down` (1 CP).
    - *Firefight Ploys*: `Survivalist Spirit` (1 CP), `Leap` (1 CP), `Feral Hunger` (1 CP), `Riding Mastery` (1 CP).
  - **Tracked Faction Resources**:
    - Operative activation counter (Track first vs second activation per mounted operative).
    - Current `Speed Tier` indicator (`3-`, `4+`, `7+`) per operative.
    - Templates/Tokens: `Sprint template`, `Pivot templates`, `Dragonscale Mesh`, `Clan Talismans`.

---

### 7.5 `legionaries` (混沌军团军团兵)
* **Official Source**: `rules_cache/en/legionaries.pdf` (15 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **6 operatives**:
    - 1 Leader: `Aspiring Champion` or `Chosen`.
    - 5 Operatives selected from: `Anointed`, `Balefire Acolyte`, `Butcher`, `Gunner` (Flamer / Meltagun / Plasma gun), `Heavy Gunner` (Heavy bolter / Missile launcher / Reaper chaincannon), `Icon Bearer`, `Shrivetalon`, `Warrior`.
  - **Archetypes**: Implemented as generic. **ACTUAL**: `SECURITY`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - Missing `Marks of Chaos`: Each operative must be dedicated to a Chaos God or Chaos Undivided:
      - `Khorne`: Wrathful Onslaught (Severe melee).
      - `Nurgle`: Disgusting Vigour (5+ damage shrug on 3+ dmg).
      - `Slaanesh`: Unnatural Agility (+1" Move).
      - `Tzeentch`: Empyreal Guidance (Severe ranged).
      - `Undivided`: Vicious Reavers (Ceaseless within 6").
    - Missing `Astartes`: double Shoot (one must be bolt) or double Fight; counteracts in any order.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Blood for the Blood God` (1 CP - Khorne), `Implacable` (1 CP - Nurgle), `Quicksilver Speed` (1 CP - Slaanesh), `Fickle Fates` (1 CP - Tzeentch).
    - *Firefight Ploys*: `Unending Bloodshed` (1 CP - Khorne), `Mutability and Change` (1 CP - Tzeentch), `Malignant Aura` (1 CP - Nurgle), `Sickening Captivation` (1 CP - Slaanesh).
  - **Tracked Faction Resources**:
    - `Mark of Chaos` assignment per operative.
    - Tokens: `Mark of Chaos` tokens (Khorne, Nurgle, Tzeentch, Slaanesh, Undivided), `Unleash Daemon`, `Tainted Rounds`, `Warded Armour`, `Grisly marker`.

---

### 7.6 `deathwatch` (死亡守望)
* **Official Source**: `rules_cache/en/deathwatch.pdf` (14 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **5 operatives**:
    - 5 Operatives selected from: `Watch Sergeant`, `Aegis`, `Blademaster`, `Bombard`, `Breacher`, `Demolisher`, `Disruptor`, `Gunner`, `Headtaker`, `Horde-Slayer`, `Marksman` (Max 1 Gravis operative; each selection unique).
  - **Archetypes**: Implemented as generic. **ACTUAL**: `SEEK & DESTROY`, `SECURITY`.
  - **Faction Rules**:
    - Missing `Veteran Astartes`: Can perform two Shoot or two Fight actions. Can counteract in any order, and counteracting operative gains an additional free 1AP action (two distinct actions, cannot be Shoot + Fight).
    - Missing `Special Issue Ammunition`: Once per turning point on Shoot action, choose one ammunition effect: `Blast 1"`, `Devastating 1`, `Lethal 5+`, `Piercing Crits 1`, `Saturate`, or `Severe`.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Mission Tactics` (1 CP), `The Long Vigil` (1 CP), `The Shield That Slays` (1 CP), `And They Shall Know No Fear` (1 CP).
    - *Firefight Ploys*: `Suffer Not the Alien` (1 CP), `Auspicator Tracking` (1 CP), `Advanced Auspex Scan` (1 CP), `Transhuman Physiology` (1 CP).
  - **Tracked Faction Resources**:
    - `Special Issue Ammunition` once-per-turning-point selector.
    - Mission Tactics active target order (`Conceal` vs `Engage`).
    - Tokens: `Ammunition Reserve`, `Digital Weapons`, `Scrutavore Servo-Thrall`, `Vigilant Marksman`, `Advanced Omni-Scrambler`, `Melta Bomb`.

## 8. Batch 6 Review (Teams 31 - 36)

### 8.1 `celestian-insidiants` (塞勒斯廷伏击修女)
* **Official Source**: `rules_cache/en/celestian-insidiants.pdf` (15 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **9 operatives**:
    - 1 `Celestian Insidiant Superior` (Relic condemnor stakethrower + relic bolt pistol + null mace, or Inferno pistol + null mace).
    - 8 Operatives selected from: `Abjuror`, `Censor`, `Cremator` (up to 2 allowed), `Denuncia`, `Mortisanctus`, `Reliquarius`, `Warrior`.
  - **Archetypes**: Implemented as generic. **ACTUAL**: `SECURITY`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - Missing `Inspiration`: An operative becomes `INSPIRING` whenever it incapacitates an enemy with Wounds >= 6, or performs a Charge action. INSPIRING operatives have the Severe weapon rule.
    - Missing `Martyrdom`: Whenever an INSPIRING friendly operative is incapacitated, select another friendly operative within 6" to gain one permanent `Benediction`:
      - `Ardour`: +1 APL until the end of the battle (cannot be Superior).
      - `Wrath`: Weapons gain Ceaseless until end of battle.
      - `Restoration`: Regains up to D3+2 lost wounds.
      - `Exigence`: Immediately perform a free Charge (max 3") or Dash towards the incapacitated inspiring operative.
    - Missing `Weapons of the Witch Hunters`: Psychic immunities and anti-psyker combat capabilities (enemy within 3" cannot cast psychic actions or ranged weapons).
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Suspect & Eliminate` (1 CP), `Wrathful Determination` (1 CP), `Suffering & Sacrifice` (1 CP), `Holy Resilience` (1 CP).
    - *Firefight Ploys*: `Glory to the Martyrs` (1 CP), `Faith & Fury` (1 CP), `Unshakeable Pursuit` (1 CP), `Fervent Hate` (1 CP).
  - **Tracked Faction Resources**:
    - `INSPIRING` status toggle per operative.
    - Assigned `Benedictions` (`Ardour`, `Wrath`, `Restoration`, `Exigence`) per operative.
    - Tokens: `Psyk-Out Grenades`, `Vocifera Mortis`, `Saintly Relics`, `Holy Defender`, `Ardour Benediction`, `Nullification`, `Inspirational Pyre`, `Holy Example`, `Wrath Benediction`, `Suspicion`, `Zealous Ultimatum`.

---

### 8.2 `chaos-cult` (混沌信徒)
* **Official Source**: `rules_cache/en/chaos-cult.pdf` (13 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **14 base operatives**:
    - 1 `Cult Demagogue` (Leader).
    - 2 `Blessed Blade` operatives.
    - 9 `Chaos Devotee` operatives.
    - 1 `Iconarch` operative.
    - 1 `Mindwitch` operative.
    - *Mutated forms*: `Mutant` (max 5) and `Torment` (max 3).
  - **Archetypes**: Implemented as generic. **ACTUAL**: `INFILTRATION`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - Missing `Mutation`:
      - Strategic Gambit each TP allows mutating Devotees into Mutants (TP1: 2, TP2: 2, TP3: 3, TP4: 4).
      - When a Devotee incapacitates an enemy in melee, it can mutate into a Mutant.
      - A Mutant can mutate into a Torment (max 2 per TP).
      - Retains lost wounds of preceding operative; gains updated stats and bases.
    - Missing `Accursed Gifts`: First Mutant selects Primary Accursed Gift; first Torment selects Secondary Accursed Gift:
      - 1: `Deformed Wings` (treat climb as 2", ignore drop).
      - 2: `Fleet` (+1" Move).
      - 3: `Chitinous` (+1 Save stat).
      - 4: `Horned` (Charge inflicts 1 dmg / D3 for Torment).
      - 5: `Sinewed` (Ignore injured melee penalty, melee has Brutal).
      - 6: `Barbed` (No enemy melee assist, first strike deals 1 dmg / D3 for Torment to adjacent enemies).
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Exaltation in Pain` (1 CP), `Fervent Onslaught` (1 CP), `Creatures of Nightmare` (1 CP), `Sickening Aura` (1 CP).
    - *Firefight Ploys*: `Faithful Follower` (1 CP), `Abhorrent Mutation` (1 CP), `Frenzied Demise` (1 CP), `Unleash the Daemon` (1 CP).
  - **Tracked Faction Resources**:
    - Operative type mutation tracker (`Devotee` -> `Mutant` -> `Torment`).
    - Primary and Secondary `Accursed Gifts` selection for the team.
    - Tokens: `Baleful Script`, `Covert Guises`.

---

### 8.3 `scout-squad` (星际战士侦察兵小队)
* **Official Source**: `rules_cache/en/scout-squad.pdf` (14 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **9 operatives**:
    - 1 `Scout Squad Sergeant` (Astartes shotgun, Boltgun, or Bolt pistol + chainsword).
    - 8 Operatives selected from: `Heavy Gunner` (heavy bolter), `Heavy Gunner` (missile launcher), `Hunter`, `Sniper`, `Tracker`, `Warrior` (Astartes shotgun, Boltgun, or Bolt pistol + combat blade).
  - **Archetypes**: Implemented as generic. **ACTUAL**: `INFILTRATION`, `RECON`.
  - **Faction Rules**:
    - Missing `Forward Scouting`: Select up to 6 Forward Scouting options at the end of setup:
      - `Redeploy` (max 1): Change setup of 1/3 of team.
      - `Reposition` (max 2): Free 3" reposition from drop zone.
      - `Trip Alarm` (max 2): Seek light / seek rules against enemies within 2" of marker.
      - `Booby Trap` (max 1): 2D3 damage mine triggering on enemy approach.
      - `Tactical Manoeuvre` (max 1): +1 APL to friendly operative.
      - `Diversion` (max 1): -1 APL to enemy within 6" of edge.
      - `Devise Plan` (max 1): Gain 1 bonus CP!
      - `Designate Target` (max 1): Re-roll attack dice against designated target.
      - `Spy` (max 1): Force opponent to reveal tac op.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Guerrilla Engagement` (1 CP), `Ambush` (1 CP), `Adaptable Training` (1 CP), `Stealth Relocation` (1 CP).
    - *Firefight Ploys*: `Astartes Training` (1 CP - double Shoot or double Fight), `Raw Physiology` (1 CP), `Emboldened Aspirant` (1 CP), `Covert Position` (1 CP).
  - **Tracked Faction Resources**:
    - `Forward Scouting` 6-option selection and activation tracker.
    - Tokens: `Designate Target`, `Auspex Scan`, `Optics`, `Track Enemy`, `Trip Alarm`, `Booby Trap`, `Smoke Grenade`, `Stun Grenade`.

---

### 8.4 `warpcoven` (混天法会)
* **Official Source**: `rules_cache/en/warpcoven.pdf` (17 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **5 operative selections** (which yields 5–10 models depending on Tzaangors):
    - At least 1 `Sorcerer` selected from: `Sorcerer of Destiny`, `Sorcerer of Tempyrion`, `Sorcerer of Warpfire` (Can take up to 3 Sorcerers).
    - Remaining selections from: `Rubric Marine Gunner` (warpflamer or soulreaper cannon), `Rubric Marine Icon Bearer`, `Rubric Marine Warrior`, and `Tzaangor Champion`, `Tzaangor Horn Bearer`, `Tzaangor Icon Bearer`, `Tzaangor Warrior` (Each Tzaangor counts as 1/2 selection!).
  - **Archetypes**: Implemented as generic. **ACTUAL**: `RECON`, `SECURITY`.
  - **Faction Rules**:
    - Missing `Boons of Tzeentch`: Each Sorcerer selects a unique boon:
      - `Incorporeal Sight`: Saturate, enemy cannot be obscured.
      - `Time-Walk`: +1" Move stat.
      - `Echoes from the Warp`: Extra 1AP free action during counteraction.
      - `Warp Swell`: +1 Normal Dmg to melee weapons.
      - `Mutant Appendage`: Pick Up Marker / mission action costs 1 less AP.
      - `Immaterial Flight`: Fly on Charge/Reposition.
      - `Twist of Fate`: Piercing Crits 1 on psychic ranged weapons.
      - `Astral Bombardment`: Devastating weapon rules on psychic attacks.
      - `Master of the Immaterium`: +3" psychic range.
    - Missing `Astartes`: Heretic Astartes double Shoot or double Fight.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Aetherial Warding` (1 CP), `Fate Itself is My Weapon` (1 CP - reserve 2 D6 dice), `Brotherhood of Sorcerers` (1 CP), `Savage Herd` (1 CP).
    - *Firefight Ploys*: `All is Dust` (1 CP - normal damage reduced to 1!), `Capricious Plan` (1 CP), `Psychic Cabal` (1 CP), `Mutant Herd` (1 CP).
  - **Tracked Faction Resources**:
    - Assigned `Boons of Tzeentch` per Sorcerer.
    - Reserved dice pool for `Fate Itself is My Weapon`.
    - Tokens: `Temporal Flux`, `Firestorm`, `Doombolt`, `Sorcerous Focus`.

---

### 8.5 `corsair-voidscarred` (海盗罹虚游侠)
* **Official Source**: `rules_cache/en/corsair-voidscarred.pdf` (15 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **9 operatives**:
    - 1 `Corsair Voidscarred Felarch` (Leader).
    - 8 Operatives selected from: `Fate Dealer`, `Gunner` (Blaster or Shredder), `Heavy Gunner` (Shuriken cannon or Wraithcannon; cannot take both Blaster and Wraithcannon), `Kurnathi`, `Kurnite Hunter`, `Shade Runner`, `Soul Weaver`, `Starstorm Duellist`, `Warrior`, `Way Seeker`.
  - **Archetypes**: Implemented as generic. **ACTUAL**: `INFILTRATION`, `RECON`.
  - **Faction Rules**:
    - Missing `Aeldari Raiders`: Each friendly operative can perform a free `Dash` action during its activation!
    - Missing `Rifles`: Shuriken rifle and Ranger long rifle have Accurate 1 if the operative did not move during the activation.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Plunderers` (1 CP), `Piratical Profiteers` (1 CP), `Mobile Engagement` (1 CP), `Outcasts` (1 CP).
    - *Firefight Ploys*: `Opportunistic Fighters` (1 CP), `Light Fingers` (1 CP), `Capricious Flight` (1 CP), `Contemptuous Adventurer` (1 CP).
  - **Tracked Faction Resources**:
    - Free Dash tracker per operative activation.
    - Tokens: `Erudite Hunter`, `Faolchú's Bond`, `Warding Shield`, `One Step Ahead`, `Mistfield`, `Runes of Guidance`.

---

### 8.6 `brood-brothers` (孵化兄弟会)
* **Official Source**: `rules_cache/en/brood-brothers.pdf` (18 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **10 to 13 operatives**:
    - 1 `Brood Brother Commander` (Leader).
    - 9 Operatives selected from: `Agitator`, `Gunner` (Flamer / Grenade launcher / Meltagun / Plasma gun, max 3 Gunners), `Iconward`, `Knife Fighter`, `Medic`, `Sapper`, `Sniper`, `Trooper`, `Veteran`, `Vox-operator`.
    - PLUS 3 additional operative selections from:
      - `2 Psychic Familiars` (counts as 1 selection).
      - `Magus` (counts as 2 selections).
      - `Patriarch` (counts as 3 selections, replaces Commander as Leader).
      - `Primus` (counts as 2 selections).
      - `Trooper`.
      - *(Note: up to 3 selections can be sacrificed to make Brood Brother ploys cost 0 CP!)*
  - **Archetypes**: Implemented as generic. **ACTUAL**: `INFILTRATION`, `SECURITY`.
  - **Faction Rules**:
    - Missing `Crossfire`: Resolving attack against an enemy without incapacitating it places a Crossfire token on that enemy. Friendly operatives can consume Crossfire tokens to re-roll attack dice.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Pervasive` (1 CP), `Uprising` (1 CP), `Embedded` (1 CP), `Cult Devotion` (1 CP).
    - *Firefight Ploys*: `Ruthless Coordination` (1 CP), `Unquestioning Loyalty` (1 CP), `Idolisation` (1 CP), `Insidious` (1 CP).
  - **Tracked Faction Resources**:
    - `Crossfire Tokens` (Values 1 & 2) placed on enemy operatives.
    - Sacrificed operative selections for 0 CP ploys tracker.
    - Tokens: `Devoted`, `Broodmind Devotion`, `Mind Control`, `Demolition Charge`, `Gene-needler`, `Jam token`, `Explosives marker`, `Cult Talisman`.

---

## 9. Batch 7 Review: Teams 37–42

### 9.1 `elucidian-starstriders` (欧克里迪安星行者)
* **Official Source**: `rules_cache/en/elucidian-starstriders.pdf` (16 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **10 operatives**:
    - 1 `Elucia Vhane` (Leader).
    - 9 Operatives selected from: `Canid` (Aximillion), `Cultist Death Cult Executioner`, `Lectro-Maester`, `Rejuvenat Adept`, `Voidmaster`, `Voidsman` (Rotor Cannon), `Voidsman` (up to 3).
  - **Archetypes**: Implemented as generic. **ACTUAL**: `RECON`, `SECURITY`.
  - **Faction Rules**:
    - `Warrant of Trade`: 4 uses per battle, triggered at start of turning point / initiative step:
      1. *Consideration*: +1 CP.
      2. *Coordinate*: 2 friendly operatives can activate sequentially.
      3. *Coerce*: Force opponent to reveal an order / counteract order.
      4. *Explore*: Reposition 1 operative up to 3".
      5. *Bribe*: Re-roll an initiative roll.
      6. *Seize*: Free Pick Up marker or mission action.
      7. *Adaptable Terms*: Change chosen Archetype / tac op.
    - `Privateer Support Assets`: Ranged orbital artillery battery assets callable by Leader/Comms/Voidmaster:
      - Archeotech beam, Plasma battery, Macrocannon, Guided shell, Cluster bomb. (Track used / available per battle).
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Lethal Proximity` (1 CP), `Stake Claim` (1 CP), `Undaunted Explorers` (1 CP), `Quick March` (1 CP).
    - *Firefight Ploys*: `Combined Arms` (1 CP), `Survivalist` (1 CP), `Great Endurance` (1 CP), `Well-Drilled` (1 CP).
  - **Tracked Faction Resources**:
    - `Warrant of Trade` ledger (4 slots per battle, track selected powers).
    - `Privateer Support Assets` battery tracker (single-use per asset per battle).
    - Tokens: `Archeotech Ward`, `Canid Command`, `Execution Target`, `Lectro-Charge`.

---

### 9.2 `xv26-stealth-battlesuits` (XV26潜行战斗服)
* **Official Source**: `rules_cache/en/xv26-stealth-battlesuits.pdf` (12 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **7 operatives**:
    - 1 `Stealth Shas'vre` (Leader: Burst Cannon or Fusion Blaster).
    - 2 Support Drones: `MV75 Marker Drone`, `MV15 Gun Drone` (or Shield Drone / Marker Drone variants).
    - 4 Stealth Battlesuit operatives selected from: `Stealth Designator`, `Stealth Infiltrator`, `Stealth Liberator`, `Stealth Lodestar`, `Stealth Neutraliser`.
  - **Archetypes**: Implemented as generic. **ACTUAL**: `INFILTRATION`, `RECON`.
  - **Faction Rules**:
    - `Kauyon`: Strategic ambush doctrine. Battlesuits gain `Accurate X` based on the battlefield zone:
      - Drop Zone / Neutral Zone / Enemy Territory escalations by Turning Point.
    - `Stealth Fields`: While having Conceal order, operative cannot be targeted at range > 3" unless specific detectors are present; always treated as in cover from vantage points.
    - `Camouflage Fields`: Free Dash / Reposition during setup.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Patient Hunters` (1 CP), `Bonds of Unity` (1 CP), `Prepare Ambush` (1 CP), `Holowave Countermeasures` (1 CP).
    - *Firefight Ploys*: `Vectored Retro-Thrusters` (1 CP), `Ghostshroud` (1 CP), `Engage Jet Pack` (1 CP), `Saviour Protocols` (1 CP).
  - **Tracked Faction Resources**:
    - `Kauyon Doctrine` stage & zone activation indicator.
    - `Stealth Field` cloak status toggles.
    - `Markerlight` tokens on enemy operatives.
    - Tokens: `Target Acquired`, `Designated Target`, `Decoy Holo`.

---

### 9.3 `canoptek-circle` (死灵机奴环会)
* **Official Source**: `rules_cache/en/canoptek-circle.pdf` (14 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **8 operatives**:
    - 1 `Geomancer` (Cryptek Leader).
    - 2 `Tomb Crawlers`.
    - 1 `Accelerator`.
    - 1 `Reanimator`.
    - 3 `Canoptek Warriors` / constructs.
  - **Archetypes**: Implemented as generic. **ACTUAL**: `RECON`, `SECURITY`.
  - **Faction Rules**:
    - `Obelisk Node Matrix`: Kill team deploys 3 Obelisk Nodes across the killzone.
      - Triangular / corridor line connecting the nodes creates the `Node Matrix`.
      - Friendly Canoptek operatives inside or touching the matrix gain `Accurate 1`, +1 APL, and re-roll saves.
      - Geomancer can re-orient and shift nodes dynamically.
    - `Living Metal`: Passive regeneration at start of activation.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Hypershielding` (1 CP), `Transdynamic Amplification` (1 CP), `Cryptogravitic Repulsion` (1 CP), `Souldrain` (1 CP).
    - *Firefight Ploys*: `Shield Flare` (1 CP), `Animate Obelisk Nodes` (1 CP), `Nodal Response` (1 CP), `Sacrificial Thrall` (1 CP).
  - **Tracked Faction Resources**:
    - `Obelisk Node Matrix` active status (Node 1, Node 2, Node 3 deployed/powered).
    - Cryptek Arcane points / Geomancy focus selector.
    - Tokens: `Matrix Resonance`, `Grav-Repulsion`, `Shielded Core`.

---

### 9.4 `ratlings` (格林鼠人 / 鼠人狙击队)
* **Official Source**: `rules_cache/en/ratlings.pdf` (15 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **11 operatives**:
    - 1 `Fixer` (Leader).
    - 10 Operatives selected from: `Battlemutt`, `Bullgryn`, `Ogryn`, `Big Shot`, `Bomber`, `Hardbit`, `Raider`, `Sneak`, `Sniper`, `Spotter`, `Stashmaster`, `Vox-thief`.
    - Restriction: Max 3 of `Bullgryn`, `Ogryn`, `Sniper` combined. Any of these 3 slots left unselected allows Ratling ploys to cost 0 CP!
  - **Archetypes**: Implemented as generic. **ACTUAL**: `SECURITY`, `INFILTRATION`.
  - **Faction Rules**:
    - `Scarper`: At the end of every enemy operative's activation, 1 friendly Ratling operative within 6" can perform a free `Dash` action.
    - `Diminutive`: Operatives treated as concealed when behind Light cover regardless of line of sight from vantage points.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Sniper Positions` (1 CP), `Crack Shots` (1 CP), `Shifty` (1 CP), `Frontline Assault` (1 CP).
    - *Firefight Ploys*: `Survival Instincts` (1 CP), `Sharpshot` (1 CP), `Larcenous` (1 CP), `Shoot and Hide` (1 CP).
  - **Tracked Faction Resources**:
    - `Scarper` reaction tracker (used this enemy activation turn toggle).
    - 0 CP Ploy sacrifice counter (based on omitted Ogryn/Bullgryn/Sniper choices).
    - Tokens: `Spotter Mark`, `Stash Cache`, `Mutt Bone / Guard`, `Tripwire`.

---

### 9.5 `raveners` (雷文纳 / 掘穴恶魔)
* **Official Source**: `rules_cache/en/raveners.pdf` (12 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of exactly **5 operatives**:
    - 1 `Ravener Prime` (Leader).
    - 4 `Ravener` operatives selected from: `Felltalon`, `Tremorscythe`, `Venomspitter`, `Warrior`, `Wrecker`. (Other than Warrior, all are max 1 each).
  - **Archetypes**: Implemented as generic. **ACTUAL**: `INFILTRATION`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - `Burrow`: During setup, first 2 must be on killzone; other 3 can start `Underground`. Underground operatives can only perform 1 AP `Burrow` action to emerge on TUNNEL, or dive underground from TUNNEL.
    - `Tunnel`: Deploy Tunnel marker '0' on drop zone edge. At TP 1–4 Strategic Gambits, place markers 1, 2, 3, 4 sequentially within 5" of previous. The path between markers is the `TUNNEL`.
    - `Predatory Instincts`: Can perform 2 `Fight` actions per activation. Can Counteract regardless of order; can change order or perform free `Burrow` on counteract.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Death From Below` (1 CP), `Whipcord Emergence` (1 CP), `Writhe Out of Sight` (1 CP), `Tunnel Lurkers` (1 CP).
    - *Firefight Ploys*: `Slithering Evasion` (1 CP), `Subterranean Horror` (1 CP), `Burrowing Strike` (1 CP), `Death Frenzy` (1 CP).
  - **Tracked Faction Resources**:
    - `Tunnel Network` markers (0 to 4) placement ledger.
    - Operative subterranean status (`Underground` vs `Surface` toggle per operative).
    - Tokens: `Poison`, `Subterranean Ambush`, `Distend Dorsal Sac`, `Heightened Senses`.

---

### 9.6 `blooded` (血契叛军)
* **Official Source**: `rules_cache/en/blooded.pdf` (16 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **12 to 14 operatives**:
    - 1 `Blooded Chieftain` (Leader).
    - 9 Operatives selected from: `Brimstone Grenadier`, `Butcher`, `Commsman`, `Corpseman`, `Flenser`, `Gunner` (Flamer / Grenade launcher / Meltagun / Plasma gun, max 3 Gunners), `Sharpshooter`, `Thug`, `Trench Sweeper`, `Trooper`.
    - 4 Operative slots filled by:
      - `Enforcer` (counts as 2 selections).
      - `Ogryn` (counts as 2 selections).
      - `Trooper` (counts as 1 selection).
  - **Archetypes**: Implemented as generic. **ACTUAL**: `INFILTRATION`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - `Blooded Tokens`: Earned in Ready step, first enemy kill per TP, first friendly operative kill within 6" of enemy per TP.
    - `Strategic Gambit`: Assign unassigned Blooded tokens to friendly operatives (max 1/op). Gives `Accurate 1`.
    - `Gaze of the Gods`: If 4+ operatives have Blooded tokens, designate 1 operative: converts normal Accurate success into critical success!
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Glory Kill` (1 CP), `Reckless Aspirant` (1 CP), `Malevolent Grit` (1 CP), `Bitter Demise` (1 CP).
    - *Firefight Ploys*: `Callous Disregard` (1 CP), `Moment of Repute` (1 CP), `Reward Earned` (1 CP), `Dark Favour` (1 CP).
  - **Tracked Faction Resources**:
    - `Blooded Token Pool` (unassigned stock + operative assignment toggles).
    - `Gaze of the Gods` active target selector.
    - Tokens: `Blooded token`, `Under the Gaze of the Gods`, `Diabolyk Bomb`, `Glory Kill token`, `Fortified Stimm`, `Enraged Stimm`.

---

## 10. Batch 8 Review: Teams 43–48 (Final Batch)

### 10.1 `hand-of-the-archon` (执政官之手)
* **Official Source**: `rules_cache/en/hand-of-the-archon.pdf` (15 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **9 operatives**:
    - 1 `Hand of the Archon Archsybarite` (Blast pistol/venom blade, Splinter pistol/venom blade, Splinter pistol/agoniser, Splinter pistol/power weapon, or Splinter rifle/array of blades).
    - 8 `Hand of the Archon` operatives selected from:
      - `Agent`
      - `Crimson Duellist`
      - `Disciple of Yaelindra`
      - `Elixicant`
      - `Flayer`
      - `Gunner` (Blaster / Shredder)
      - `Heavy Gunner` (Dark lance / Splinter cannon)
      - `Skysplinter Assassin`
      *(Max 2 darklight weapons: blast pistol, blaster, dark lance across team).*
  - **Archetypes**: Implemented as generic. **ACTUAL**: `RECON`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - `Power from Pain`:
      - Operatives gain a `Pain token` when an enemy operative is injured during its action (+1 token) or incapacitated (+1 token, or +2 tokens if enemy Wounds stat was 12+).
      - Operatives can spend Pain tokens for `Invigorations`:
        - *Dark Animus*: +1 APL until start of next activation.
        - *Accelerated Rejuvenation*: Regain D3+1 wounds.
        - *Vitalised Surge*: Free Dash action immediately upon kill.
        - *Stimulated Senses*: Re-roll dice results of one result.
    - `Rifles`: Splinter rifle has `Accurate 1` if operative has not Charged, Fallen Back, or Repositioned that activation.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Blade Artists` (1 CP), `Merciless Sadists` (1 CP), `From Darkness, Death` (1 CP), `Denizens of Night` (1 CP).
    - *Firefight Ploys*: `Cruel Deception` (1 CP), `Devious Scheme` (1 CP), `Heinous Arrogance` (1 CP), `Prey on the Wounded` (1 CP).
  - **Tracked Faction Resources**:
    - `Pain Token` ledger per operative (and team pool).
    - `Invigoration` use toggles per activation.
    - Tokens: `Pain tokens (1 & 2)`, `Brutal Display`, `Poison`, `Omen token`, `Hypex token`, `Painbringer`, `Toxin Coating`, `Sadistic Competition`.

---

### 10.2 `fellgor-ravagers` (玷污蛮角掠夺者)
* **Official Source**: `rules_cache/en/fellgor-ravagers.pdf` (13 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **10 operatives**:
    - 1 `Fellgor Ravager Ironhorn` (Corrupted pistol & chainsword, or Plasma pistol & bludgeon).
    - 9 `Fellgor Ravager` operatives selected from:
      - `Deathknell`
      - `Fluxbray`
      - `Gnarlscar`
      - `Gorehorn`
      - `Herd-goad`
      - `Mangler`
      - `Shaman`
      - `Toxhorn`
      - `Vandal`
      - `Warrior` (Autopistol & bludgeon/cleaver)
  - **Archetypes**: Implemented as generic. **ACTUAL**: `RECON`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - `Frenzy`:
      - When an operative would be incapacitated, it is NOT incapacitated and gains a `Frenzy token`. Attack dice discarded, order forced to Engage, treated as injured, APL=1 for control, cannot perform Pick Up Marker or Conceal.
      - Incapacitated when: activation ends, struck by critical in combat, struck by second normal hit in combat, critical shooting damage, or normal shooting damage from 2+ dice.
      - Opponent immediately scores kill VPs when frenzy starts.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Violent Temperament` (1 CP), `Ambush` (1 CP), `Pelting Firepower` (1 CP), `Reckless Determination` (1 CP).
    - *Firefight Ploys*: `Ruthless Rampage` (1 CP), `Wild Rage` (1 CP), `Animalistic Fury` (1 CP), `Bloodsense` (1 CP).
  - **Tracked Faction Resources**:
    - `Frenzy State` status flag per operative (`Normal` -> `Frenzied` -> `Incapacitated`).
    - Tokens: `Frenzy token`, `Gong Knell`, `Mantle of Darkness`, `Chaos Sigil`, `Brass Adornments`, `Gore Marks`, `Pelting Firepower`.

---

### 10.3 `tempestus-aquilons` (风暴天鹰空降兵)
* **Official Source**: `rules_cache/en/tempestus-aquilons.pdf` (15 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **11 operatives**:
    - 1 `Tempestus Aquilon Tempestor` (Hot-shot laspistol/power weapon, Relic bolt pistol/chainsword, or Hot-shot lascarbine/fists).
    - 1 `Tempestus Aquilon Servo-sentry` (Flamer, Grenade launcher, or Hot-shot volley gun).
    - 9 `Tempestus Aquilon` operatives selected from:
      - `Grenadier`
      - `Gunfighter`
      - `Gunner` (Melta carbine & fists)
      - `Gunner` (Plasma carbine & fists)
      - `Marksman`
      - `Precursor`
      - `Trooper`
  - **Archetypes**: Implemented as generic. **ACTUAL**: `RECON`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - `Drop Insertion`:
      - First third set up normal on battlefield; remaining two thirds can be set up `Above` (in orbit/transport).
      - Deploys `Drop markers` in drop zone. In TP 1 & 2 Strategic Gambits, move Drop markers up to 4" horizontally.
      - Operatives above land within 3" horizontally of a Drop marker (counts as Reposition action) and gain Obscured until next activation.
      - Drop markers removed in TP 2 and TP 3 Ready steps; unlanded operatives after TP 2 are incapacitated.
    - `Grav-chute`: When dropping, ignore vertical distance.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Sudden Offensive` (1 CP), `Maintain Momentum` (1 CP), `Eye Above` (1 CP), `Drop and Secure` (1 CP).
    - *Firefight Ploys*: `Hot Drop` (1 CP), `Adjust Coordinates` (1 CP), `Tempestus Exemplars` (1 CP), `Progena` (1 CP).
  - **Tracked Faction Resources**:
    - `Orbital Deployment Status` (`Above` vs `Landed` per operative).
    - `Drop Marker` position and remaining count tracker (TP 1, 2, 3 drop timers).
    - Tokens: `Detected token`, `Drop and Secure token`, `Drop marker`, `Melta Bomb token`.

---

### 10.4 `goremongers` (饮血食尸者 / 恐虐饮血者)
* **Official Source**: `rules_cache/en/goremongers.pdf` (16 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **8 operatives**:
    - 1 `Goremonger Blood Herald` (Leader).
    - 7 `Goremonger` operatives selected from:
      - `Aspirant`
      - `Bloodtaker`
      - `Impaler`
      - `Inciter`
      - `Skullclaimer`
      - `Stalker`
  - **Archetypes**: Implemented as generic. **ACTUAL**: `RECON`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - `Runes of Khorne`: Friendly operatives cannot lose more than 8 wounds per single Shoot action.
    - `Gore Tanks`:
      - Each operative has a Gore Tank with 3 levels: `Full`, `Half`, `Empty`. Starts battle at `Half`.
      - Increases level when incapacitating an operative within control range or visible within 2".
      - Decreases level to trigger one of 6 `Sanguavitae` powers:
        1. *Rejuvenate*: Regain D3+1 wounds.
        2. *Mania*: +1 APL.
        3. *Fury*: Two Fight actions, second is free.
        4. *Rake*: Inflict D3 damage on enemy within control range after Charge.
        5. *Surge*: +1" Move stat.
        6. *Rage*: +1 Atk stat to melee weapons.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Enhanced Violence` (1 CP), `Augmented Endurance` (1 CP), `Gory Tenacity` (1 CP), `Hunt for Blood` (1 CP).
    - *Firefight Ploys*: `Unbridled Aggression` (1 CP), `Gorethirst` (1 CP), `Destructive Demise` (1 CP), `Lacerate Flesh` (1 CP).
  - **Tracked Faction Resources**:
    - `Gore Tank Level` per operative (`Full`, `Half`, `Empty` tri-state selector).
    - `Sanguavitae` power usage tracker (max 2/activation, max 1 of each type).
    - Tokens: `Gore Tank (full/half)`, `Impending Apotheosis`, `Bleeding`, `Claim Skull`, `Bloody Cadaver`, `Gory Totem`.

---

### 10.5 `spectre-squad` (幽灵小队)
* **Official Source**: `rules_cache/en/spectre-squad.pdf` (15 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of **11 operatives** (10 humans + 1 beacon):
    - 1 `Spectre Squad Veteran Sergeant`
    - 1 `Spectre Squad Vox-Relay Beacon`
    - 9 `Spectre Squad` operatives selected from:
      - `Field Medicae`
      - `Grenadier`
      - `Guide`
      - `Gunner` (Meltagun / Plasma gun)
      - `Heavy Gunner`
      - `Loader`
      - `Sharpshooter`
      - `Stub-gunner`
      - `Trooper`
      - `Vox-operator`
  - **Archetypes**: Implemented as generic. **ACTUAL**: `INFILTRATION`, `RECON`.
  - **Faction Rules**:
    - `Elite Fieldcraft`:
      - Ready step: Gain 1 Fieldcraft point (or 2 if Vox-Operator is on killzone and free of enemy control range). Points discard at end of TP.
      - Reaction Interrupt: After an enemy operative with Engage order performs an action during its activation, spend 1 Fieldcraft point to interrupt with a ready friendly operative (perform free Shoot, Dash, or Reposition). (Max 1 interrupt per enemy activation; max 1 free action per friendly op per TP).
    - `Camo Cloaks`: Retain 1 additional cover save or retain 1 cover save as critical success.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Disappear` (1 CP), `Hidden Engagement` (1 CP), `Ambushing Volley` (1 CP), `Patience` (1 CP).
    - *Firefight Ploys*: `Dodge` (1 CP), `Silent Killers` (1 CP), `Sharp Reactions` (1 CP), `Prepared Defence` (1 CP).
  - **Tracked Faction Resources**:
    - `Fieldcraft Points` pool (0 to 2 per TP).
    - Friendly interrupt reaction tracker (used this TP toggle per operative).
    - Tokens: `Fieldcraft Points`, `Advanced Camouflage`, `Medic`, `Cool-headed`, `Issue Mission`, `Melta Mine`, `Patience`, `Starshell Flare`, `Tvid-feed Triangulation`, `Sniper Overwatch`.

---

### 10.6 `plague-marines` (瘟疫战士)
* **Official Source**: `rules_cache/en/plague-marines.pdf` (11 pages).
* **Current Implementation Discrepancies**:
  - **Operatives**: Implemented as 4 generic operatives. **ACTUAL**: Kill team consists of exactly **6 operatives**:
    - 1 `Plague Marine Champion` (Leader).
    - 5 `Plague Marine` operatives selected from:
      - `Bombardier`
      - `Fighter`
      - `Heavy Gunner`
      - `Icon Bearer`
      - `Malignant Plaguecaster`
      - `Warrior`
      *(Each operative unique, max 1 each).*
  - **Archetypes**: Implemented as generic. **ACTUAL**: `SECURITY`, `SEEK & DESTROY`.
  - **Faction Rules**:
    - `Astartes`: Can perform two Shoot actions or two Fight actions during activation. Can counteract regardless of order.
    - `Disgustingly Resilient`: Whenever attack dice inflict 3+ damage, roll D6: on 4+, subtract 1 from inflicted damage.
    - `Poison`: Weapons inflict Poison tokens on target when damage is dealt. Enemy with Poison token suffers 1 damage whenever activated.
  - **Ploys (Implemented: 2 generic / ACTUAL: 8 authentic)**:
    - *Strategy Ploys*: `Contagion` (1 CP), `Lumbering Death` (1 CP), `Cloud of Flies` (1 CP), `Nurglings` (1 CP).
    - *Firefight Ploys*: `Virulent Poison` (1 CP), `Poisonous Demise` (1 CP), `Sickening Resilience` (1 CP), `Curse of Rot` (1 CP).
  - **Tracked Faction Resources**:
    - `Poison Tokens` placed on enemy operatives.
    - `Cloud of Flies` marker deployed toggle.
    - `Contagion Aura` range tracker (3" around operatives, 3" around Icon Bearer).
    - Tokens: `Poison token`, `Cloud of Flies marker`, `Gift of Nurgle`, `Blight Grenade`, `Filth Siphon`.

---

## 11. Final Audit Conclusion & Implementation Architecture

### 11.1 Audit Results Summary
- **Total Teams Audited**: 48 of 48 Kill Teams (100% complete across 8 batches).
- **Core Findings**:
  1. **All 48 teams** in the previous codebase had been created with placeholder data (4 generic agents: Leader, Specialist, Gunner, Warrior; 2 fake strategy ploys; 2 fake firefight ploys; generic archetypes).
  2. **Every authentic team** has:
     - Real Kill Team model count ranging from 5 models (Custodes / Raveners) to 14 models (Chaos Cult / Death Korps / Blooded).
     - Authentic leader choices and specialized operatives with authentic weapon options and composition constraints.
     - Official Archetypes (`SECURITY`, `SEEK & DESTROY`, `INFILTRATION`, `RECON`).
     - Exactly **4 Strategy Ploys** and **4 Firefight Ploys** (8 authentic ploys per team).
     - Distinctive faction mechanics (e.g. `Faith Points`, `Apotheosis Ledger`, `Pain Tokens`, `Gore Tanks`, `Warrant of Trade`, `Obelisk Node Matrix`, `Drop Insertion`, `Markerlights`, `Sacrificial Thralls`, `Crossfire`, `Fieldcraft Points`).

### 11.2 Strict UI/UX Rules & Resolution Status
- **"Do NOT track operative lives" & No Status Toggles**:
  - As strictly instructed by the user, **operative wounds / health dials / wound steppers / health bars are completely omitted** from operative cards.
  - Furthermore, status toggles (Conceal/Engage order toggle, Ready/Activated toggle, Injured toggle, Alive/Dead toggle) are **NOT offered** on operative cards.
  - Operative cards serve as clean, read-only datacards displaying operative names, roles, APL, Move, Save, Wounds stat, and full weapon profiles.
- **Faction Trackers & VP Omission**:
  - Standalone faction pages (`teams/*.html`) track Command Points (CP) and authentic unique faction resources (e.g. Faith Points, Damnation Points, Communion Points, Elite Points, Markerlights).
  - **VP is strictly omitted from faction pages**; Victory Points are tracked exclusively on the dual-team match tracker (`tracker.html`).
- **Bilingual & Language Consistency**:
  - Resource titles and descriptions are strictly in the same language (Chinese title with Chinese description, English title with English description).
  - All 48 teams have authentic archetypes, authentic 4 Strategy + 4 Firefight ploys, authentic faction rules, and authentic faction resources.

