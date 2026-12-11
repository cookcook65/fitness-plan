(function () {
  const DATA = window.FITNESS_DATA;
  const STORAGE_KEY = "xunji_12w_plan_state_v1";

  const defaultState = {
    theme: "dark",
    activeTab: "plan",
    week: 1,
    dayId: "u1",
    checks: {},       // key: `w${week}_${dayId}_${exId}_${setIdx}` -> true
    logs: {},         // key: `w${week}_${exId}` -> string note/weight
    bodyHistory: [],  // extra user-logged entries
    selectedLift: "杠铃深蹲"
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return { ...structuredClone(defaultState), ...JSON.parse(raw) };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2000);
  }

  // Theme
  function applyTheme() {
    const isLight = state.theme === "light";
    document.documentElement.setAttribute("data-theme", isLight ? "light" : "dark");
    const meta = document.getElementById("meta-theme-color");
    if (meta) meta.setAttribute("content", isLight ? "#f6f5f2" : "#0f1115");
  }

  document.getElementById("btn-toggle-theme").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  });

  // Helper: get phase for week
  function getPhaseForWeek(w) {
    return DATA.phases.find(p => p.weeks.includes(w)) || DATA.phases[0];
  }

  // Helper: compute recommended weight & sets for a specific week
  function getWeekPrescription(ex, week) {
    const isDeload = week === 12;
    const sets = isDeload ? Math.max(1, Math.ceil(ex.sets / 2)) : ex.sets;
    let weightDisplay = ex.unit;
    if (ex.baseWeight > 0) {
      // Gentle progressive guidance across phases
      let bumpSteps = 0;
      if (week >= 3 && week <= 4) bumpSteps = 1;
      else if (week >= 5 && week <= 6) bumpSteps = 2;
      else if (week >= 7 && week <= 8) bumpSteps = 3;
      else if (week >= 9 && week <= 11) bumpSteps = 4;
      let targetW = ex.baseWeight + bumpSteps * (ex.stepKg || 0);
      if (isDeload) {
        targetW = Math.round((targetW * 0.8) / 2.5) * 2.5;
        if (targetW < ex.baseWeight * 0.7) targetW = Math.round(ex.baseWeight * 0.8);
      }
      weightDisplay = `${targetW} ${ex.unit}`;
    }
    return { sets, weightDisplay, isDeload };
  }

  // Render Tabs
  function switchTab(tab) {
    state.activeTab = tab;
    saveState();
    document.querySelectorAll(".view-panel").forEach(p => {
      p.classList.toggle("active", p.id === `panel-${tab}`);
    });
    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tab === tab);
    });
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // Render Plan View
  function renderPlan() {
    const phase = getPhaseForWeek(state.week);
    const isDeload = state.week === 12;

    document.getElementById("topbar-subtitle").textContent =
      `上下肢 4 练 · 阶段${["一", "二", "三"][phase.id - 1]} W${state.week}${isDeload ? " (减载)" : ""}`;
    document.getElementById("phase-badge").textContent = `${phase.label} · ${phase.name}`;
    document.getElementById("phase-rpe").textContent = isDeload ? "减载周 · 组数减半 / 重量 80%" : `目标强度 ${phase.rpe}`;

    // Week strip
    const weekStrip = document.getElementById("week-strip");
    weekStrip.innerHTML = "";
    for (let w = 1; w <= 12; w++) {
      const btn = document.createElement("button");
      btn.className = `week-chip tabular${w === state.week ? " active" : ""}${w === 12 ? " deload" : ""}`;
      btn.textContent = w === 12 ? "W12减" : `W${w}`;
      btn.addEventListener("click", () => {
        state.week = w;
        saveState();
        renderPlan();
        renderRoadmap();
      });
      weekStrip.appendChild(btn);
    }

    // Day strip
    const dayStrip = document.getElementById("day-strip");
    dayStrip.innerHTML = "";
    DATA.days.forEach(d => {
      const { done, total } = getDayCompletion(state.week, d);
      const btn = document.createElement("button");
      btn.className = `day-btn${d.id === state.dayId ? " active" : ""}${done === total && total > 0 ? " completed" : ""}`;
      btn.innerHTML = `<span class="day-code">${d.code}</span><span class="day-tag">${d.shortTag}</span>`;
      btn.addEventListener("click", () => {
        state.dayId = d.id;
        saveState();
        renderPlan();
      });
      dayStrip.appendChild(btn);
    });

    // Current Day
    const day = DATA.days.find(d => d.id === state.dayId) || DATA.days[0];
    const { done, total } = getDayCompletion(state.week, day);
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    document.getElementById("session-title").textContent = day.title;
    document.getElementById("session-desc").textContent = day.subtitle;
    document.getElementById("session-progress-badge").textContent = `${done} / ${total} 组`;
    const bar = document.getElementById("session-progress-bar");
    bar.style.width = `${pct}%`;
    bar.classList.toggle("done", pct === 100);
    document.getElementById("session-week-tip").textContent = isDeload
      ? "第 12 周减载周：保留 80% 重量、组数减半，彻底恢复关节与神经"
      : `W${state.week} · 点击每组按钮打卡并可一键开启组间倒计时`;

    // Exercises
    const list = document.getElementById("exercise-list");
    list.innerHTML = "";
    day.exercises.forEach((ex, idx) => {
      const pres = getWeekPrescription(ex, state.week);
      let exDone = 0;
      for (let s = 0; s < pres.sets; s++) {
        if (state.checks[`w${state.week}_${day.id}_${ex.id}_${s}`]) exDone++;
      }
      const allDone = exDone === pres.sets;
      const logKey = `w${state.week}_${ex.id}`;
      const prevLog = state.week > 1 ? state.logs[`w${state.week - 1}_${ex.id}`] : "";

      const card = document.createElement("article");
      card.className = `ex-card${allDone ? " all-done" : ""}`;
      card.innerHTML = `
        <div class="ex-head">
          <div class="ex-title-wrap">
            <span class="ex-index tabular">${allDone ? "✓" : idx + 1}</span>
            <div>
              <h3 class="ex-name">${ex.name}</h3>
              <div class="ex-muscle">${ex.muscle}</div>
            </div>
          </div>
          <button class="rest-pill tabular" data-rest="${ex.rest}" data-ex="${ex.name}">
            ⏱ ${ex.rest}s
          </button>
        </div>
        <div class="ex-metrics">
          <div class="metric-box">
            <span class="metric-label">目标组次</span>
            <span class="metric-val tabular">${pres.sets} 组 × ${ex.reps}</span>
          </div>
          <div class="metric-box">
            <span class="metric-label">W${state.week} 参考负重</span>
            <span class="metric-val tabular">${pres.weightDisplay}</span>
          </div>
          <div class="metric-box">
            <span class="metric-label">组间休息</span>
            <span class="metric-val tabular">${ex.rest} 秒</span>
          </div>
        </div>
        <div class="ex-cue">
          <strong>递增规则：</strong>${ex.progression}<br/>
          <strong>动作要点：</strong>${ex.cue}
        </div>
        <div class="sets-row">
          ${Array.from({ length: pres.sets }).map((_, sIdx) => {
            const k = `w${state.week}_${day.id}_${ex.id}_${sIdx}`;
            const checked = !!state.checks[k];
            return `<button class="set-btn tabular${checked ? " checked" : ""}" data-key="${k}" data-rest="${ex.rest}" data-ex="${ex.name}">
              ${checked ? "✓ " : ""}第 ${sIdx + 1} 组
            </button>`;
          }).join("")}
        </div>
        <div class="log-row">
          <label for="log-${ex.id}">实练笔记</label>
          <input class="log-input" id="log-${ex.id}" data-logkey="${logKey}"
            placeholder="${prevLog ? `上周: ${prevLog}` : "记录实际重量/次数，如 52.5kg×8,8,8,7"}"
            value="${escapeAttr(state.logs[logKey] || "")}" />
        </div>
      `;
      list.appendChild(card);
    });

    // Bind events
    list.querySelectorAll(".set-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.key;
        const wasChecked = !!state.checks[k];
        if (wasChecked) {
          delete state.checks[k];
        } else {
          state.checks[k] = true;
          const restSec = parseInt(btn.dataset.rest, 10) || 90;
          startTimer(restSec, `${btn.dataset.ex} · 组间休息`);
        }
        saveState();
        renderPlan();
      });
    });

    list.querySelectorAll(".rest-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        const restSec = parseInt(btn.dataset.rest, 10) || 90;
        startTimer(restSec, `${btn.dataset.ex} · 组间休息`);
      });
    });

    list.querySelectorAll(".log-input").forEach(inp => {
      inp.addEventListener("input", () => {
        state.logs[inp.dataset.logkey] = inp.value;
        saveState();
      });
    });
  }

  function escapeAttr(str) {
    return String(str).replace(/"/g, "&quot;");
  }

  function getDayCompletion(week, day) {
    let total = 0;
    let done = 0;
    day.exercises.forEach(ex => {
      const pres = getWeekPrescription(ex, week);
      total += pres.sets;
      for (let s = 0; s < pres.sets; s++) {
        if (state.checks[`w${week}_${day.id}_${ex.id}_${s}`]) done++;
      }
    });
    return { done, total };
  }

  document.getElementById("btn-reset-day").addEventListener("click", () => {
    const day = DATA.days.find(d => d.id === state.dayId);
    if (!day) return;
    day.exercises.forEach(ex => {
      for (let s = 0; s < 10; s++) {
        delete state.checks[`w${state.week}_${day.id}_${ex.id}_${s}`];
      }
    });
    saveState();
    renderPlan();
    showToast(`已清空 W${state.week} ${day.code} 打卡`);
  });

  // Render Roadmap
  function renderRoadmap() {
    const currentPhase = getPhaseForWeek(state.week);
    const wrap = document.getElementById("phase-list");
    wrap.innerHTML = DATA.phases.map(p => `
      <article class="phase-card${p.id === currentPhase.id ? " current" : ""}">
        <div class="card-header" style="margin-bottom:0;">
          <div>
            <h3 class="card-title">${p.name}</h3>
            <div class="card-sub">${p.rpe}</div>
          </div>
          <span class="badge ${p.id === currentPhase.id ? "badge-accent" : "badge-muted"}">${p.label}</span>
        </div>
        <p class="diag-body" style="margin:0;">${p.goal}</p>
        <ul class="milestone-list">
          ${p.milestones.map(m => `<li>${m}</li>`).join("")}
        </ul>
      </article>
    `).join("");
  }

  // 1RM Calculator
  function updateCalc() {
    const w = parseFloat(document.getElementById("calc-weight").value) || 0;
    const r = parseInt(document.getElementById("calc-reps").value, 10) || 1;
    const e1rm = r === 1 ? w : w * (1 + r / 30);
    const w80 = Math.round((e1rm * 0.8) / 2.5) * 2.5;
    const deload = Math.round((w * 0.8) / 2.5) * 2.5;
    document.getElementById("calc-1rm").textContent = `${e1rm.toFixed(1)} kg`;
    document.getElementById("calc-80").textContent = `${w80.toFixed(1)} kg`;
    document.getElementById("calc-deload").textContent = `${deload.toFixed(1)} kg`;
  }
  document.getElementById("calc-weight").addEventListener("input", updateCalc);
  document.getElementById("calc-reps").addEventListener("input", updateCalc);

  // Render Analytics
  function renderAnalytics() {
    const m = DATA.meta;
    document.getElementById("kpi-grid").innerHTML = [
      { label: "近 4 月力量训练", val: `${m.totalSessions} 次`, sub: `活跃 ${m.activeWeeks} 周 · 均 ${m.avgDaysPerWeek} 天/周` },
      { label: "单次平均时长", val: `${m.avgDurationMin} 分`, sub: `均 ${m.avgSetsPerSession} 组 · 容量 ${m.avgVolKg.toLocaleString()} kg` },
      { label: "力量平均心率", val: `${m.watchAvgHr} bpm`, sub: `Apple Watch 均消耗 ${m.watchAvgCal} kcal` },
      { label: "最新身体状态", val: `${m.latestWeightKg} kg`, sub: `体脂 ${m.latestBodyFat}%（6→8月瘦体重 +4.9kg）` }
    ].map(k => `
      <div class="kpi-card">
        <span class="kpi-label">${k.label}</span>
        <span class="kpi-value tabular">${k.val}</span>
        <span class="kpi-sub">${k.sub}</span>
      </div>
    `).join("");

    // Part bars
    const maxSets = Math.max(...DATA.partSets.map(p => p.sets));
    document.getElementById("part-bars").innerHTML = DATA.partSets.map(p => `
      <div class="bar-item">
        <span class="bar-label">${p.name}</span>
        <div class="bar-track">
          <div class="bar-fill${p.level === "low" ? " low" : ""}" style="width:${Math.max(3, Math.round(p.sets / maxSets * 100))}%"></div>
        </div>
        <span class="bar-val tabular">${p.sets} 组</span>
      </div>
    `).join("");

    // Lift tabs
    const liftNames = Object.keys(DATA.keyLifts);
    const tabsWrap = document.getElementById("lift-tabs");
    tabsWrap.innerHTML = liftNames.map(name => `
      <button class="pill-tab${name === state.selectedLift ? " active" : ""}" data-lift="${name}">${name}</button>
    `).join("");
    tabsWrap.querySelectorAll(".pill-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        state.selectedLift = btn.dataset.lift;
        saveState();
        renderAnalytics();
      });
    });

    renderLiftChart(state.selectedLift);
    renderWeeklyChart();

    // Diagnostics
    document.getElementById("diag-list").innerHTML = DATA.diagnostics.map(d => `
      <div class="diag-item">
        <div class="diag-head">
          <span>${d.title}</span>
          <span class="badge ${d.badgeClass}">${d.tag}</span>
        </div>
        <div class="diag-body">${d.body}</div>
      </div>
    `).join("");
  }

  function renderLiftChart(liftName) {
    const lift = DATA.keyLifts[liftName];
    if (!lift) return;
    document.getElementById("lift-target-badge").textContent = `12周目标 ${lift.target12w}`;
    const pts = lift.points;
    const W = 520, H = 190, padL = 40, padR = 20, padT = 22, padB = 30;
    const minY = Math.floor(Math.min(...pts.map(p => p.w)) * 0.85);
    const maxY = Math.ceil(Math.max(...pts.map(p => p.e1rm)) * 1.08);
    const xStep = pts.length > 1 ? (W - padL - padR) / (pts.length - 1) : 0;

    const mapX = i => padL + i * xStep;
    const mapY = v => padT + (1 - (v - minY) / Math.max(1, maxY - minY)) * (H - padT - padB);

    const wPath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${mapX(i).toFixed(1)},${mapY(p.w).toFixed(1)}`).join(" ");
    const rmPath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${mapX(i).toFixed(1)},${mapY(p.e1rm).toFixed(1)}`).join(" ");

    const gridYs = [minY, Math.round((minY + maxY) / 2), maxY];

    document.getElementById("lift-chart").innerHTML = `
      <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${liftName}力量趋势图">
        ${gridYs.map(g => {
          const y = mapY(g).toFixed(1);
          return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="currentColor" stroke-opacity="0.1" stroke-dasharray="3 3"/>
                  <text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" font-size="11" fill="currentColor" fill-opacity="0.5">${g}</text>`;
        }).join("")}
        <path d="${rmPath}" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 4" stroke-opacity="0.85"/>
        <path d="${wPath}" fill="none" stroke="var(--accent)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        ${pts.map((p, i) => {
          const x = mapX(i).toFixed(1);
          const y = mapY(p.w).toFixed(1);
          return `
            <circle cx="${x}" cy="${y}" r="4.5" fill="var(--accent)"/>
            <text x="${x}" y="${Number(y) - 9}" text-anchor="middle" font-size="11" font-weight="650" fill="currentColor">${p.w}</text>
            <text x="${x}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity="0.55">${p.date}</text>
          `;
        }).join("")}
        <g transform="translate(${padL}, 12)" font-size="11">
          <rect x="0" y="-7" width="10" height="3" rx="1.5" fill="var(--accent)"/>
          <text x="15" y="-2" fill="currentColor" fill-opacity="0.75">工作重量 (${lift.unit})</text>
          <rect x="125" y="-7" width="10" height="3" rx="1.5" fill="#38bdf8"/>
          <text x="140" y="-2" fill="currentColor" fill-opacity="0.75">估算 1RM (kg)</text>
        </g>
      </svg>
    `;
  }

  function renderWeeklyChart() {
    const arr = DATA.weeklyTrend;
    const W = 520, H = 175, padL = 36, padR = 12, padT = 18, padB = 28;
    const maxV = Math.max(...arr.map(d => d.vol));
    const slotW = (W - padL - padR) / arr.length;
    const barW = Math.max(12, slotW * 0.56);

    document.getElementById("weekly-chart").innerHTML = `
      <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="每周训练容量柱状图">
        ${arr.map((d, i) => {
          const bh = Math.max(4, (d.vol / maxV) * (H - padT - padB));
          const x = padL + i * slotW + (slotW - barW) / 2;
          const y = H - padB - bh;
          const kLabel = (d.vol / 1000).toFixed(1) + "k";
          return `
            <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="4" fill="var(--accent)" fill-opacity="${d.days >= 4 ? 0.95 : 0.55}"/>
            <text x="${(x + barW / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="currentColor" fill-opacity="0.7">${kLabel}</text>
            <text x="${(x + barW / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="9.5" fill="currentColor" fill-opacity="0.55">${d.week.replace("W", "")}</text>
          `;
        }).join("")}
      </svg>
    `;
  }

  // Body & Nutrition
  function renderBody() {
    const all = [...DATA.bodyHistoryDefault, ...(state.bodyHistory || [])];
    const tbody = document.getElementById("body-table-body");
    tbody.innerHTML = all.slice().reverse().map(r => {
      const lbm = r.bodyfat ? (r.weight * (1 - r.bodyfat / 100)).toFixed(1) + " kg" : "—";
      return `
        <tr>
          <td>${r.date}</td>
          <td class="num">${Number(r.weight).toFixed(1)} kg</td>
          <td class="num">${r.bodyfat ? Number(r.bodyfat).toFixed(1) + "%" : "—"}</td>
          <td class="num">${lbm}</td>
        </tr>
      `;
    }).join("");
  }

  document.getElementById("btn-save-body").addEventListener("click", () => {
    const bw = parseFloat(document.getElementById("input-bw").value);
    const bf = parseFloat(document.getElementById("input-bf").value);
    if (!bw || bw < 30 || bw > 200) {
      showToast("请输入有效的体重数值");
      return;
    }
    const today = new Date().toISOString().slice(0, 10);
    state.bodyHistory = state.bodyHistory || [];
    state.bodyHistory.push({ date: today, weight: bw, bodyfat: isNaN(bf) ? null : bf });
    saveState();
    document.getElementById("input-bw").value = "";
    document.getElementById("input-bf").value = "";
    renderBody();
    showToast("体测记录已保存到本机");
  });

  // Export / Import backup
  document.getElementById("btn-export-data").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `fitness-plan-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("已导出本地打卡备份");
  });

  document.getElementById("btn-import-data").addEventListener("click", () => {
    document.getElementById("import-file-input").click();
  });

  document.getElementById("import-file-input").addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = { ...structuredClone(defaultState), ...parsed };
        saveState();
        applyTheme();
        renderPlan();
        renderRoadmap();
        renderAnalytics();
        renderBody();
        showToast("备份数据已恢复");
      } catch {
        showToast("备份文件格式不正确");
      }
    };
    reader.readAsText(file);
  });

  // Rest Timer
  let timerSec = 90;
  let timerRunning = false;
  let timerInterval = null;

  const dock = document.getElementById("timer-dock");
  const clockEl = document.getElementById("timer-clock");
  const labelEl = document.getElementById("timer-label");
  const toggleBtn = document.getElementById("timer-toggle");

  function formatTime(s) {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function updateTimerUI() {
    clockEl.textContent = formatTime(Math.max(0, timerSec));
    toggleBtn.textContent = timerRunning ? "暂停" : "开始";
  }

  function beepDone() {
    try {
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.22].forEach(offset => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = 880;
        gain.gain.setValueAtTime(0.12, ctx.currentTime + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + offset + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + offset);
        osc.stop(ctx.currentTime + offset + 0.18);
      });
    } catch {
      // audio blocked before gesture
    }
  }

  function startTimer(sec, label) {
    clearInterval(timerInterval);
    timerSec = sec;
    timerRunning = true;
    labelEl.textContent = label || "组间休息倒计时";
    dock.classList.add("open");
    updateTimerUI();
    timerInterval = setInterval(() => {
      timerSec--;
      if (timerSec <= 0) {
        timerSec = 0;
        timerRunning = false;
        clearInterval(timerInterval);
        updateTimerUI();
        beepDone();
        showToast("组间休息结束，开始下一组！");
        return;
      }
      updateTimerUI();
    }, 1000);
  }

  document.getElementById("btn-open-timer").addEventListener("click", () => {
    dock.classList.toggle("open");
    updateTimerUI();
  });

  toggleBtn.addEventListener("click", () => {
    if (timerRunning) {
      timerRunning = false;
      clearInterval(timerInterval);
      updateTimerUI();
    } else {
      startTimer(timerSec > 0 ? timerSec : 90, labelEl.textContent);
    }
  });

  document.getElementById("timer-plus").addEventListener("click", () => {
    timerSec += 15;
    updateTimerUI();
  });

  document.getElementById("timer-minus").addEventListener("click", () => {
    timerSec = Math.max(15, timerSec - 15);
    updateTimerUI();
  });

  document.getElementById("timer-close").addEventListener("click", () => {
    timerRunning = false;
    clearInterval(timerInterval);
    dock.classList.remove("open");
    updateTimerUI();
  });

  // Init
  applyTheme();
  renderPlan();
  renderRoadmap();
  renderAnalytics();
  renderBody();
  updateCalc();
  switchTab(state.activeTab || "plan");
})();
