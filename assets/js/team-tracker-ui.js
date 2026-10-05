/**
 * UI Rendering and Event Binding Engine for Kill Team Trackers
 * Golden Template for KT2024:
 * - Pure official Chinese
 * - Resource tracking focused (No action logs, no verbose rule encyclopedias)
 * - Option Pickers (e.g. 2 Chapter Tactics)
 * - Equipment Selection (Max 4, max 1 each)
 * - Strategic Ploys (Toggle ON/OFF with CP refund on regret, auto-deactivate on TP advance)
 * - Firefight Ploys (Turn counter with 1 row of 4 boxes for TP 1-4, +/- buttons, CP refund, and per-turn / per-game limits)
 * - Clean Operative Datacards with Character Limited Abilities (per-turn vs per-game)
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.TeamTrackerUI = factory();
  }
})(typeof window !== 'undefined' ? window : this, function () {
  'use strict';

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function renderResourceStepper(res, teamType) {
    const title = res.nameCn || res.name;
    const desc = res.descriptionCn || res.description || '';

    return `
      <div class="res-card" data-res-id="${escapeHtml(res.id)}" data-team-type="${escapeHtml(teamType)}" ${desc ? `title="${escapeHtml(desc)}"` : ''}>
        <div class="res-meta">
          <span class="res-label">${escapeHtml(title)}</span>
          ${desc ? `<span class="res-desc">${escapeHtml(desc)}</span>` : ''}
        </div>
        <div class="res-stepper">
          <button type="button" class="res-btn btn-minus" data-action="res-minus" aria-label="减少">-</button>
          <span class="res-value" data-res-value>${res.current}</span>
          <button type="button" class="res-btn btn-plus" data-action="res-plus" aria-label="增加">+</button>
        </div>
      </div>
    `;
  }

  function renderOptionPickers(team, teamType) {
    if (!team.optionDefinitions || team.optionDefinitions.length === 0) return '';

    // Angels of Death has 2 pickers, Void-Dancer has 1, etc.
    const slotCount = team.slug === 'angels-of-death' ? 2 : 1;
    const selected = team.selectedOptions || {};

    let slotsHtml = '';
    for (let i = 0; i < slotCount; i++) {
      const currentVal = selected[`slot_${i}`] || '';
      const chosenOpt = team.optionDefinitions.find(o => o.id === currentVal);

      let optionsHtml = `<option value="">-- 选择战团战术 ${i + 1} --</option>`;
      team.optionDefinitions.forEach(opt => {
        // Prevent selecting the same tactic in both slots
        const isSelectedInOther = Object.entries(selected).some(([k, v]) => k !== `slot_${i}` && v === opt.id);
        const disabled = isSelectedInOther ? 'disabled' : '';
        const selectedAttr = opt.id === currentVal ? 'selected' : '';
        optionsHtml += `<option value="${escapeHtml(opt.id)}" ${selectedAttr} ${disabled}>${escapeHtml(opt.name)}</option>`;
      });

      slotsHtml += `
        <div class="option-slot-card">
          <div class="option-slot-header">战术槽位 ${i + 1}</div>
          <select class="option-select" data-action="pick-option" data-slot="slot_${i}" data-team-type="${escapeHtml(teamType)}">
            ${optionsHtml}
          </select>
          <div class="option-desc-preview">
            ${chosenOpt ? escapeHtml(chosenOpt.description) : '未选择战术。'}
          </div>
        </div>
      `;
    }

    return `
      <div class="option-pickers-section">
        <div class="section-label">
          <span>战团战术选取 (Chapter Tactics · 生效 ${slotCount} 项)</span>
        </div>
        <div class="option-slots-grid">
          ${slotsHtml}
        </div>
      </div>
    `;
  }

  function renderEquipmentPicker(team, teamType) {
    if (!team.equipmentOptions || team.equipmentOptions.length === 0) return '';

    const selected = Array.isArray(team.selectedEquipment) ? team.selectedEquipment : [];
    const chosenEquipments = selected
      .map(id => team.equipmentOptions.find(e => e.id === id))
      .filter(Boolean);

    let contentHtml = '';

    if (chosenEquipments.length === 0) {
      contentHtml = `
        <div class="equipment-empty-banner" data-action="open-equipment-sheet" data-team-type="${escapeHtml(teamType)}">
          <div class="empty-banner-content">
            <span class="empty-icon">🛡️</span>
            <div class="empty-text-wrap">
              <div class="empty-title">尚未配置装备 (0/4)</div>
              <div class="empty-subtitle">点击此处打开装备库，挑选本局携带的至多 4 件通用与专属装备</div>
            </div>
          </div>
          <button type="button" class="btn-config-cta" data-action="open-equipment-sheet" data-team-type="${escapeHtml(teamType)}">+ 配置装备</button>
        </div>
      `;
    } else {
      const cardsHtml = chosenEquipments.map(eq => {
        const isFaction = eq.type === 'faction';
        const tagText = isFaction ? '阵营专属' : '通用装备';
        const tagClass = isFaction ? 'tag-faction' : 'tag-universal';
        const title = eq.nameCn || eq.name;
        const desc = eq.descriptionCn || eq.description || '';

        return `
          <div class="equipped-card ${isFaction ? 'is-faction' : 'is-universal'}" data-eq-id="${escapeHtml(eq.id)}">
            <div class="equipped-card-header">
              <div class="equipped-title-group">
                <span class="equipped-tag ${tagClass}">${tagText}</span>
                <span class="equipped-name">${escapeHtml(title)}</span>
              </div>
              <button type="button" class="btn-remove-eq" data-action="remove-equipment" 
                      data-eq-id="${escapeHtml(eq.id)}" data-team-type="${escapeHtml(teamType)}" 
                      title="卸下该装备" aria-label="卸下">✕</button>
            </div>
            <div class="equipped-desc">${escapeHtml(desc)}</div>
          </div>
        `;
      }).join('');

      let addSlotBtn = '';
      if (chosenEquipments.length < 4) {
        addSlotBtn = `
          <button type="button" class="equipment-add-slot-btn" data-action="open-equipment-sheet" data-team-type="${escapeHtml(teamType)}">
            <span class="add-slot-plus">+</span>
            <span class="add-slot-text">添加装备 (${chosenEquipments.length}/4)</span>
          </button>
        `;
      }

      contentHtml = `
        <div class="equipped-cards-grid">
          ${cardsHtml}
          ${addSlotBtn}
        </div>
      `;
    }

    return `
      <div class="equipment-section">
        <div class="section-label">
          <span>装备配置 (Equipment · 已选 ${chosenEquipments.length}/4)</span>
          <button type="button" class="btn-manage-equipment" data-action="open-equipment-sheet" data-team-type="${escapeHtml(teamType)}">
            ⚙️ 调整装备
          </button>
        </div>
        ${contentHtml}
      </div>
    `;
  }

  function openEquipmentSheet(team, teamType, matchTracker, onUpdate) {
    const existing = document.getElementById('equipment-sheet-overlay');
    if (existing) existing.remove();

    if (!team || !team.equipmentOptions || team.equipmentOptions.length === 0) return;

    let selectedSet = new Set(Array.isArray(team.selectedEquipment) ? team.selectedEquipment : []);
    let activeFilter = 'all';

    const factionOptions = team.equipmentOptions.filter(e => e.type === 'faction');
    const universalOptions = team.equipmentOptions.filter(e => e.type !== 'faction');

    const overlay = document.createElement('div');
    overlay.className = 'equipment-sheet-overlay';
    overlay.id = 'equipment-sheet-overlay';

    overlay.innerHTML = `
      <div class="equipment-sheet-modal" role="dialog" aria-modal="true">
        <div class="sheet-drag-handle"></div>
        <div class="sheet-header">
          <div class="sheet-title-wrap">
            <h3 class="sheet-title">配置杀戮小队装备</h3>
            <span class="sheet-count-badge" id="sheet-count-badge">已选 ${selectedSet.size} / 4 件</span>
          </div>
          <button type="button" class="sheet-close-btn" data-sheet-action="close" aria-label="关闭">✕</button>
        </div>
        
        <div class="sheet-tabs" id="sheet-tabs-container">
          <button type="button" class="sheet-tab is-active" data-sheet-filter="all">全部 (${team.equipmentOptions.length})</button>
          <button type="button" class="sheet-tab" data-sheet-filter="faction">阵营专属 (${factionOptions.length})</button>
          <button type="button" class="sheet-tab" data-sheet-filter="universal">通用装备 (${universalOptions.length})</button>
        </div>

        <div class="sheet-list" id="sheet-eq-list"></div>

        <div class="sheet-footer">
          <div class="sheet-footer-hint">每种装备限选 1 件，至多携带 4 件</div>
          <button type="button" class="sheet-btn-done" id="sheet-btn-done" data-sheet-action="done">完成 (${selectedSet.size}/4)</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    const listContainer = overlay.querySelector('#sheet-eq-list');
    const countBadge = overlay.querySelector('#sheet-count-badge');
    const btnDone = overlay.querySelector('#sheet-btn-done');
    const tabButtons = overlay.querySelectorAll('[data-sheet-filter]');

    function updateBadgeAndDone() {
      if (countBadge) {
        countBadge.textContent = `已选 ${selectedSet.size} / 4 件`;
        countBadge.classList.toggle('is-full', selectedSet.size >= 4);
      }
      if (btnDone) {
        btnDone.textContent = `完成 (${selectedSet.size}/4)`;
      }
    }

    function renderListItems() {
      const filtered = activeFilter === 'faction'
        ? factionOptions
        : activeFilter === 'universal'
        ? universalOptions
        : team.equipmentOptions;

      listContainer.innerHTML = filtered.map(eq => {
        const isSelected = selectedSet.has(eq.id);
        const isFaction = eq.type === 'faction';
        const tagText = isFaction ? '阵营专属' : '通用装备';
        const tagClass = isFaction ? 'tag-faction' : 'tag-universal';
        const title = eq.nameCn || eq.name;
        const desc = eq.descriptionCn || eq.description || '';

        return `
          <div class="sheet-item-card ${isSelected ? 'is-selected' : ''}" data-sheet-eq-id="${escapeHtml(eq.id)}">
            <div class="sheet-item-checkbox ${isSelected ? 'is-checked' : ''}">
              ${isSelected ? '✓' : ''}
            </div>
            <div class="sheet-item-info">
              <div class="sheet-item-title-row">
                <span class="equipped-tag ${tagClass}">${tagText}</span>
                <span class="sheet-item-name">${escapeHtml(title)}</span>
              </div>
              <div class="sheet-item-desc">${escapeHtml(desc)}</div>
            </div>
          </div>
        `;
      }).join('');
    }

    updateBadgeAndDone();
    renderListItems();

    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) {
        closeSheet();
        return;
      }

      const closeBtn = e.target.closest('[data-sheet-action="close"]');
      if (closeBtn) {
        closeSheet();
        return;
      }

      const doneBtn = e.target.closest('[data-sheet-action="done"]');
      if (doneBtn) {
        closeSheet();
        return;
      }

      const filterBtn = e.target.closest('[data-sheet-filter]');
      if (filterBtn) {
        activeFilter = filterBtn.getAttribute('data-sheet-filter');
        tabButtons.forEach(btn => {
          btn.classList.toggle('is-active', btn.getAttribute('data-sheet-filter') === activeFilter);
        });
        renderListItems();
        return;
      }

      const itemCard = e.target.closest('[data-sheet-eq-id]');
      if (itemCard) {
        const eqId = itemCard.getAttribute('data-sheet-eq-id');
        const checkbox = itemCard.querySelector('.sheet-item-checkbox');
        if (selectedSet.has(eqId)) {
          selectedSet.delete(eqId);
          itemCard.classList.remove('is-selected');
          if (checkbox) {
            checkbox.classList.remove('is-checked');
            checkbox.textContent = '';
          }
        } else {
          if (selectedSet.size >= 4) {
            alert('已达装备携带上限！一场战斗至多携带 4 件装备，请先取消其他装备。');
            return;
          }
          selectedSet.add(eqId);
          itemCard.classList.add('is-selected');
          if (checkbox) {
            checkbox.classList.add('is-checked');
            checkbox.textContent = '✓';
          }
        }
        updateBadgeAndDone();
      }
    });

    function closeSheet() {
      team.selectedEquipment = Array.from(selectedSet);
      matchTracker.save();
      overlay.remove();
      if (typeof onUpdate === 'function') onUpdate();
    }
  }

  function renderStrategicPloyCard(ploy, teamType) {
    const activeClass = ploy.isActive ? 'is-active' : '';
    const title = ploy.nameCn || ploy.name;
    const desc = ploy.descriptionCn || ploy.description || '';
    const btnLabel = ploy.isActive ? '✓ 已激活 (点击取消并恢复 1 CP)' : '激活 (-1 CP)';

    // Sub-options (e.g. Combat Doctrine stances)
    let subOptionsHtml = '';
    if (ploy.isActive && ploy.subOptions && ploy.subOptions.length > 0) {
      const activeSub = ploy.selectedSubOption || ploy.subOptions[0];
      subOptionsHtml = `
        <div class="sub-options-bar">
          <span style="font-size:11px; color:#94a3b8; margin-right:4px;">条令姿态:</span>
          ${ploy.subOptions.map(opt => `
            <button type="button" class="sub-opt-btn ${opt === activeSub ? 'is-selected' : ''}" 
                    data-action="select-sub-option" data-ploy-id="${escapeHtml(ploy.id)}" data-sub-val="${escapeHtml(opt)}" data-team-type="${escapeHtml(teamType)}">
              ${escapeHtml(opt)}
            </button>
          `).join('')}
        </div>
      `;
    }

    return `
      <div class="ploy-card ${activeClass}" data-ploy-id="${escapeHtml(ploy.id)}" data-team-type="${escapeHtml(teamType)}">
        <div class="ploy-header">
          <span class="ploy-title">${escapeHtml(title)}</span>
        </div>
        <p class="ploy-desc">${escapeHtml(desc).replace(/\n/g, '<br>')}</p>
        ${subOptionsHtml}
        <button type="button" class="ploy-use-btn ${activeClass}" data-action="toggle-strategy-ploy" data-ploy-id="${escapeHtml(ploy.id)}" data-team-type="${escapeHtml(teamType)}">
          ${escapeHtml(btnLabel)}
        </button>
      </div>
    `;
  }

  function renderFirefightPloyCard(ploy, teamType, currentTp = 1) {
    const title = ploy.nameCn || ploy.name;
    const desc = ploy.descriptionCn || ploy.description || '';
    const currentUses = ploy.getTurnUses ? ploy.getTurnUses(currentTp) : 0;
    const canUse = ploy.canUseInTurn ? ploy.canUseInTurn(currentTp) : true;

    // 4 Turn Boxes (1 row, 4 boxes for TP 1, TP 2, TP 3, TP 4)
    let turnBoxesHtml = '';
    for (let t = 1; t <= 4; t++) {
      const isCur = t === currentTp;
      const count = ploy.getTurnUses ? ploy.getTurnUses(t) : 0;
      turnBoxesHtml += `
        <div class="turn-box ${isCur ? 'is-current-tp' : ''}">
          <span class="turn-box-label">TP ${t}</span>
          <span class="turn-box-count">${count}</span>
        </div>
      `;
    }

    // Limit badge if applicable
    let limitBadge = '';
    if (ploy.limits) {
      const parts = [];
      if (ploy.limits.perTurn < 999) parts.push(`每轮限${ploy.limits.perTurn}次`);
      if (ploy.limits.perGame < 999) parts.push(`全场限${ploy.limits.perGame}次`);
      if (parts.length > 0) {
        limitBadge = `<span style="font-size:11px; color:#fbbf24; margin-left:6px;">(${parts.join(' · ')})</span>`;
      }
    }

    return `
      <div class="ploy-card" data-ploy-id="${escapeHtml(ploy.id)}" data-team-type="${escapeHtml(teamType)}">
        <div class="ploy-header">
          <span class="ploy-title">${escapeHtml(title)}</span>
          ${limitBadge}
        </div>
        <p class="ploy-desc">${escapeHtml(desc).replace(/\n/g, '<br>')}</p>
        <div class="ploy-turn-boxes">
          ${turnBoxesHtml}
        </div>
        <div class="firefight-counter-controls">
          <button type="button" class="btn-ff-minus" data-action="firefight-minus" 
                  data-ploy-id="${escapeHtml(ploy.id)}" data-team-type="${escapeHtml(teamType)}" 
                  ${currentUses === 0 ? 'disabled' : ''}>
            - 撤回 (+1 CP)
          </button>
          <button type="button" class="btn-ff-plus" data-action="firefight-plus" 
                  data-ploy-id="${escapeHtml(ploy.id)}" data-team-type="${escapeHtml(teamType)}" 
                  ${!canUse ? 'disabled' : ''}>
            ${canUse ? '+ 使用 (-1 CP)' : '已达上限'}
          </button>
        </div>
      </div>
    `;
  }

  function renderOperativeCard(op, teamType) {
    let weaponsRows = '';
    if (op.weapons && op.weapons.length > 0) {
      weaponsRows = op.weapons.map(w => `
        <tr>
          <td class="wep-name">${escapeHtml(w.name)}</td>
          <td class="wep-stat">${w.atk}</td>
          <td class="wep-stat">${escapeHtml(w.hit)}</td>
          <td class="wep-stat">${escapeHtml(w.dmg)}</td>
          <td class="wep-rules">${escapeHtml(w.rules || '-')}</td>
        </tr>
      `).join('');
    }

    // Abilities with Character Resource Toggles
    let abilitiesHtml = '';
    if (op.abilities && op.abilities.length > 0) {
      abilitiesHtml = op.abilities.map(a => {
        // Find if this ability has an interactive toggle
        let toggleBtnsHtml = '';
        if (op.limitedAbilities) {
          for (const [k, v] of Object.entries(op.limitedAbilities)) {
            // Check match by name or key
            if (a.name.includes(v.name) || v.name.includes(a.name) || a.name.includes('条令战争')) {
              if (a.name.includes('条令战争') && !v.name.includes('条令战争')) continue;
              const isPerTurn = v.type === 'per_turn';
              const isReady = !v.used;
              const btnClass = isReady ? 'is-ready' : 'is-spent';
              const icon = isPerTurn ? '🔄' : '🔒';
              const typeText = isPerTurn ? '每轮一次' : '每场一次';
              const statusText = isReady ? '就绪 (点击使用)' : '已消耗 (点击重置)';

              toggleBtnsHtml += `
                <button type="button" class="ability-toggle-btn ${btnClass}" 
                        data-action="toggle-op-ability" data-op-id="${escapeHtml(op.id)}" data-ability-key="${escapeHtml(k)}" data-team-type="${escapeHtml(teamType)}">
                  <span>${icon} [${escapeHtml(v.label)} · ${typeText}]: <strong>${statusText}</strong></span>
                </button>
              `;
            }
          }
        }

        return `
          <div class="op-ability-item">
            <div class="op-ability-name">能力: ${escapeHtml(a.name)}</div>
            <div class="op-ability-desc">${escapeHtml(a.description || '')}</div>
            ${toggleBtnsHtml ? `<div class="ability-toggle-group">${toggleBtnsHtml}</div>` : ''}
          </div>
        `;
      }).join('');
    }

    // Unique Actions
    let actionsHtml = '';
    if (op.uniqueActions && op.uniqueActions.length > 0) {
      actionsHtml = op.uniqueActions.map(act => `
        <div class="op-action-item">
          <div class="op-action-name">独有行动: ${escapeHtml(act.name)}</div>
          <div class="op-ability-desc">${escapeHtml(act.description || '')}</div>
        </div>
      `).join('');
    }

    // Keywords
    let keywordsHtml = '';
    if (op.keywords && op.keywords.length > 0) {
      keywordsHtml = `
        <div class="op-keywords-wrap">
          ${op.keywords.map(kw => `<span class="keyword-badge">${escapeHtml(kw)}</span>`).join('')}
        </div>
      `;
    }

    return `
      <div class="op-card" data-op-id="${escapeHtml(op.id)}" data-team-type="${escapeHtml(teamType)}">
        <div class="op-header">
          <div class="op-title-row">
            <h4 class="op-name">${escapeHtml(op.nameCn || op.name)}</h4>
          </div>
        </div>

        <div class="op-stats-row">
          <div class="op-stat-box"><span class="stat-k">APL</span><span class="stat-v">${op.apl}</span></div>
          <div class="op-stat-box"><span class="stat-k">移动</span><span class="stat-v">${escapeHtml(op.move)}</span></div>
          <div class="op-stat-box"><span class="stat-k">豁免</span><span class="stat-v">${escapeHtml(op.save)}</span></div>
          <div class="op-stat-box"><span class="stat-k">耐伤</span><span class="stat-v">${op.maxWounds || '-'}</span></div>
        </div>

        ${weaponsRows ? `
          <div class="op-weapons-wrap">
            <table class="op-weapons-table">
              <thead>
                <tr>
                  <th>武器</th>
                  <th>A</th>
                  <th>WS/BS</th>
                  <th>D</th>
                  <th>规则</th>
                </tr>
              </thead>
              <tbody>
                ${weaponsRows}
              </tbody>
            </table>
          </div>
        ` : ''}

        ${abilitiesHtml ? `<div class="op-abilities-wrap">${abilitiesHtml}</div>` : ''}
        ${actionsHtml ? `<div class="op-actions-wrap">${actionsHtml}</div>` : ''}
        ${keywordsHtml}
      </div>
    `;
  }

  function renderTeamBoard(team, teamType = 'player', options = {}) {
    if (!team) {
      return `
        <div class="team-board-empty">
          <p>未选择小队。请在上方下拉菜单中选择一个杀戮小队。</p>
        </div>
      `;
    }

    const isFactionPage = Boolean(
      options.isFactionPage ||
      (typeof document !== 'undefined' && (document.getElementById('single-team-container') !== null || window.location.pathname.includes('/teams/')))
    );
    const showVp = options.showVp !== undefined ? Boolean(options.showVp) : !isFactionPage;
    const currentTp = options.turningPoint || 1;
    const factionResArray = Array.from(team.factionResources.values());

    return `
      <div class="team-board ${teamType === 'player' ? 'player-board' : 'opponent-board'}" data-team-slug="${escapeHtml(team.slug)}" data-team-type="${escapeHtml(teamType)}">
        <div class="team-board-header">
          <div class="team-identity">
            <span class="team-role-tag">${teamType === 'player' ? '★ 我方小队' : '⚡ 敌方小队'}</span>
            <h3 class="team-name">${escapeHtml(team.nameCn || team.name)}</h3>
          </div>
          <div class="team-archetypes">
            ${team.archetypes.map(arc => `<span class="arc-badge">${escapeHtml(arc)}</span>`).join('')}
          </div>
        </div>

        <!-- Resource HUD -->
        <div class="resource-hud">
          ${renderResourceStepper(team.cp, teamType)}
          ${showVp && team.vp ? renderResourceStepper(team.vp, teamType) : ''}
          ${factionResArray.map(res => renderResourceStepper(res, teamType)).join('')}
        </div>

        <!-- Option Pickers (e.g. Chapter Tactics) -->
        ${renderOptionPickers(team, teamType)}

        <!-- Equipment Selection -->
        ${renderEquipmentPicker(team, teamType)}

        <!-- Ploys Section -->
        <div class="ploys-section">
          <div class="ploy-group">
            <h4 class="ploy-section-title">战略计谋 (Strategy Ploys · 战略阶段持续生效)</h4>
            <div class="ploys-grid">
              ${team.strategyPloys.length > 0 ? team.strategyPloys.map(p => renderStrategicPloyCard(p, teamType)).join('') : '<p class="empty-hint">无专属战略计谋</p>'}
            </div>
          </div>
          <div class="ploy-group">
            <h4 class="ploy-section-title">交战计谋 (Firefight Ploys · 即时反应使用)</h4>
            <div class="ploys-grid">
              ${team.firefightPloys.length > 0 ? team.firefightPloys.map(p => renderFirefightPloyCard(p, teamType, currentTp)).join('') : '<p class="empty-hint">无专属交战计谋</p>'}
            </div>
          </div>
        </div>

        <!-- Operatives Section -->
        <div class="operatives-section">
          <div class="op-section-header">
            <h4 class="ploy-section-title">特工成员与数据卡 (Operative Datacards)</h4>
          </div>
          <div class="operatives-grid">
            ${team.operatives.length > 0 ? team.operatives.map(op => renderOperativeCard(op, teamType)).join('') : '<p class="empty-hint">无特工数据</p>'}
          </div>
        </div>
      </div>
    `;
  }

  function bindBoardEvents(container, matchTracker, onUpdate) {
    // Click & Change Events
    container.addEventListener('click', function (e) {
      const target = e.target.closest('[data-action]');
      if (!target) return;

      const action = target.getAttribute('data-action');
      if (!action) return;

      const teamType = target.getAttribute('data-team-type') || target.closest('[data-team-type]')?.getAttribute('data-team-type');
      const team = teamType === 'player' ? matchTracker.playerTeam : matchTracker.opponentTeam;
      if (!team) return;

      let changed = false;

      // Equipment Bottom Sheet Modal
      if (action === 'open-equipment-sheet') {
        openEquipmentSheet(team, teamType, matchTracker, onUpdate);
        return;
      }

      // Remove single equipped item
      else if (action === 'remove-equipment') {
        const eqId = target.getAttribute('data-eq-id');
        if (eqId && Array.isArray(team.selectedEquipment)) {
          team.selectedEquipment = team.selectedEquipment.filter(id => id !== eqId);
          changed = true;
        }
      }

      // Resource steppers
      else if (action === 'res-minus' || action === 'res-plus') {
        const resCard = target.closest('[data-res-id]');
        if (resCard) {
          const resId = resCard.getAttribute('data-res-id');
          let res = null;
          if (team.cp.id === resId) res = team.cp;
          else if (team.vp.id === resId) res = team.vp;
          else res = team.factionResources.get(resId);

          if (res) {
            const delta = action === 'res-plus' ? 1 : -1;
            res.change(delta);
            changed = true;
          }
        }
      }

      // Strategic Ploy Toggle (ON / OFF with CP refund on regret)
      else if (action === 'toggle-strategy-ploy') {
        const ployId = target.getAttribute('data-ploy-id');
        const ploy = team.strategyPloys.find(p => p.id === ployId);
        if (ploy) {
          if (ploy.isActive) {
            // Regret/Undo: refund 1 CP
            ploy.deactivate();
            team.cp.gain(ploy.cpCost);
            changed = true;
          } else {
            // Activate: spend 1 CP
            if (team.cp.current >= ploy.cpCost) {
              team.cp.spend(ploy.cpCost);
              ploy.activate();
              changed = true;
            } else {
              alert(`CP不足！需要 ${ploy.cpCost} CP，当前仅有 ${team.cp.current} CP。`);
            }
          }
        }
      }

      // Firefight Plus Counter (Spend CP and record turn use)
      else if (action === 'firefight-plus') {
        const ployId = target.getAttribute('data-ploy-id');
        const ploy = team.firefightPloys.find(p => p.id === ployId);
        const currentTp = matchTracker.turningPoint || 1;
        if (ploy) {
          if (!ploy.canUseInTurn(currentTp)) {
            alert('已达该交战计谋使用上限！');
          } else if (team.cp.current < ploy.cpCost) {
            alert(`CP不足！需要 ${ploy.cpCost} CP，当前仅有 ${team.cp.current} CP。`);
          } else {
            team.cp.spend(ploy.cpCost);
            ploy.useInTurn(currentTp);
            changed = true;
          }
        }
      }

      // Firefight Minus Counter (Regret: refund CP and decrement turn use)
      else if (action === 'firefight-minus') {
        const ployId = target.getAttribute('data-ploy-id');
        const ploy = team.firefightPloys.find(p => p.id === ployId);
        const currentTp = matchTracker.turningPoint || 1;
        if (ploy && ploy.getTurnUses(currentTp) > 0) {
          ploy.regretInTurn(currentTp);
          team.cp.gain(ploy.cpCost);
          changed = true;
        }
      }

      // Sub-option selection for Ploys (e.g. Combat Doctrine stances)
      else if (action === 'select-sub-option') {
        const ployId = target.getAttribute('data-ploy-id');
        const subVal = target.getAttribute('data-sub-val');
        const ploy = team.strategyPloys.find(p => p.id === ployId);
        if (ploy) {
          ploy.selectedSubOption = subVal;
          changed = true;
        }
      }

      // Character Ability Toggles
      else if (action === 'toggle-op-ability') {
        const opId = target.getAttribute('data-op-id');
        const abilityKey = target.getAttribute('data-ability-key');
        const op = team.operatives.find(o => o.id === opId);
        if (op) {
          op.toggleLimitedAbility(abilityKey);
          changed = true;
        }
      }

      if (changed) {
        matchTracker.save();
        if (typeof onUpdate === 'function') onUpdate();
      }
    });

    // Change listeners for Option Pickers and Equipment
    container.addEventListener('change', function (e) {
      const select = e.target.closest('select');
      if (!select) return;

      const action = select.getAttribute('data-action');
      const teamType = select.getAttribute('data-team-type');
      const team = teamType === 'player' ? matchTracker.playerTeam : matchTracker.opponentTeam;
      if (!team) return;

      let changed = false;

      if (action === 'pick-option') {
        const slot = select.getAttribute('data-slot');
        if (!team.selectedOptions) team.selectedOptions = {};
        team.selectedOptions[slot] = select.value;
        changed = true;
      }

      if (changed) {
        matchTracker.save();
        if (typeof onUpdate === 'function') onUpdate();
      }
    });
  }

  function initBackToTop() {
    if (typeof document === 'undefined') return;
    const btn = document.querySelector('[data-back-to-top]');
    if (btn && !btn.__bttBound) {
      btn.__bttBound = true;
      btn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      window.addEventListener('scroll', function () {
        if (window.scrollY > 200) {
          btn.style.opacity = '1';
          btn.style.pointerEvents = 'auto';
        } else {
          btn.style.opacity = '0.6';
        }
      }, { passive: true });
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initBackToTop);
    } else {
      initBackToTop();
    }
  }

  return {
    escapeHtml,
    renderResourceStepper,
    renderOptionPickers,
    renderEquipmentPicker,
    openEquipmentSheet,
    renderStrategicPloyCard,
    renderFirefightPloyCard,
    renderOperativeCard,
    renderTeamBoard,
    bindBoardEvents,
    initBackToTop
  };
});
