// 基于训记 2026-08-16 至 2026-12-07 历史训练数据生成的 12 周阶段计划与分析数据
// 本文件仅包含脱敏后的训练统计与计划配置，不含任何 API Key 或个人隐私信息

window.FITNESS_DATA = {
  meta: {
    updatedAt: "2026-12-11",
    rangeLabel: "2026.08.16 – 2026.12.07",
    totalSessions: 51,
    activeWeeks: 15,
    avgDaysPerWeek: 3.2,
    avgDurationMin: 50.7,
    avgSetsPerSession: 16.3,
    avgVolKg: 6065,
    watchAvgHr: 112,
    watchAvgCal: 366,
    latestWeightKg: 84,
    latestBodyFat: 19
  },

  bodyHistoryDefault: [
    { date: "2026-06-26", weight: 83.0, bodyfat: 24.0, note: "训记初始记录" },
    { date: "2026-08-18", weight: 84.0, bodyfat: 19.0, note: "训记记录（瘦体重 +4.9kg）" }
  ],

  partSets: [
    { name: "背", sets: 213, level: "strong" },
    { name: "胸", sets: 180, level: "normal" },
    { name: "肩", sets: 180, level: "strong" },
    { name: "腿+臀", sets: 152, level: "normal" },
    { name: "二头", sets: 48, level: "normal" },
    { name: "腹部", sets: 26, level: "low" },
    { name: "小腿", sets: 19, level: "low" },
    { name: "三头", sets: 6, level: "low" }
  ],

  weeklyTrend: [
    { week: "W33", days: 1, sets: 19, vol: 7055 },
    { week: "W34", days: 3, sets: 58, vol: 21290 },
    { week: "W35", days: 3, sets: 59, vol: 24256 },
    { week: "W36", days: 5, sets: 87, vol: 28982 },
    { week: "W37", days: 4, sets: 69, vol: 30303 },
    { week: "W38", days: 4, sets: 69, vol: 28302 },
    { week: "W42", days: 4, sets: 98, vol: 32377 },
    { week: "W43", days: 4, sets: 56, vol: 17578 },
    { week: "W44", days: 3, sets: 57, vol: 31754 },
    { week: "W45", days: 3, sets: 51, vol: 14092 },
    { week: "W46", days: 2, sets: 27, vol: 11402 },
    { week: "W47", days: 3, sets: 53, vol: 18514 },
    { week: "W48", days: 4, sets: 57, vol: 21864 },
    { week: "W49", days: 4, sets: 54, vol: 19190 }
  ],

  keyLifts: {
    "杠铃深蹲": {
      unit: "kg",
      target12w: "100 kg × 5",
      points: [
        { date: "08-19", w: 60, e1rm: 80.0 },
        { date: "10-14", w: 55, e1rm: 69.7 },
        { date: "10-21", w: 60, e1rm: 76.0 },
        { date: "11-01", w: 70, e1rm: 88.7 },
        { date: "11-09", w: 80, e1rm: 96.0 },
        { date: "11-25", w: 90, e1rm: 105.0 }
      ]
    },
    "杠铃卧推": {
      unit: "kg",
      target12w: "62.5 kg × 6",
      points: [
        { date: "08-21", w: 40, e1rm: 50.7 },
        { date: "09-15", w: 45, e1rm: 57.0 },
        { date: "10-26", w: 50, e1rm: 60.0 },
        { date: "11-15", w: 52.5, e1rm: 63.0 },
        { date: "11-23", w: 55, e1rm: 64.2 },
        { date: "12-02", w: 50, e1rm: 63.3 }
      ]
    },
    "杠铃划船": {
      unit: "kg",
      target12w: "60 kg × 10",
      points: [
        { date: "09-02", w: 40, e1rm: 57.3 },
        { date: "09-09", w: 45, e1rm: 63.0 },
        { date: "11-04", w: 50, e1rm: 70.0 },
        { date: "12-06", w: 50, e1rm: 70.0 }
      ]
    },
    "悍马高位划船": {
      unit: "kg",
      target12w: "65 kg × 10",
      points: [
        { date: "08-25", w: 40, e1rm: 56.0 },
        { date: "09-02", w: 50, e1rm: 70.0 },
        { date: "09-09", w: 50, e1rm: 75.0 },
        { date: "09-16", w: 60, e1rm: 80.0 },
        { date: "10-12", w: 50, e1rm: 70.0 },
        { date: "11-04", w: 50, e1rm: 70.0 },
        { date: "12-06", w: 50, e1rm: 70.0 }
      ]
    },
    "哑铃推肩": {
      unit: "kg/单侧",
      target12w: "22.5 kg × 8",
      points: [
        { date: "08-26", w: 12.5, e1rm: 15.8 },
        { date: "09-13", w: 12.5, e1rm: 17.5 },
        { date: "09-17", w: 15, e1rm: 21.0 },
        { date: "10-16", w: 17.5, e1rm: 23.3 },
        { date: "10-23", w: 17.5, e1rm: 23.3 },
        { date: "11-08", w: 20, e1rm: 25.3 },
        { date: "11-21", w: 20, e1rm: 25.3 },
        { date: "11-29", w: 16, e1rm: 21.3 }
      ]
    },
    "坐姿腿弯举": {
      unit: "kg",
      target12w: "95 kg × 12",
      points: [
        { date: "08-19", w: 70, e1rm: 98.0 },
        { date: "08-28", w: 75, e1rm: 105.0 },
        { date: "09-11", w: 75, e1rm: 105.0 },
        { date: "09-20", w: 80, e1rm: 112.0 },
        { date: "10-14", w: 85, e1rm: 119.0 },
        { date: "11-01", w: 85, e1rm: 119.0 },
        { date: "11-09", w: 90, e1rm: 120.0 },
        { date: "11-25", w: 90, e1rm: 126.0 },
        { date: "11-30", w: 80, e1rm: 112.0 }
      ]
    }
  },

  diagnostics: [
    {
      tag: "优势",
      badgeClass: "badge-ok",
      title: "下肢与背部进步扎实，训练节奏高效",
      body: "4 个月内杠铃深蹲从 60kg 涨至 90kg，划船与腿弯举稳步上升；平均单次 50.7 分钟完成 16.3 组，且保持每周 3–4 练的稳定习惯，肩后束保护意识也非常好。"
    },
    {
      tag: "核心短板 1",
      badgeClass: "badge-accent",
      title: "单部位间隔偏长，卧推明显滞后于深蹲",
      body: "目前采用 5 部位单分化但每周 3.2 练，胸、腿经常隔 8–10 天才练一次。84kg 体重下卧推停在 50–55kg，改用「上下肢 4 练」让每个大肌群每周刺激 2 次，可显著打破平台。"
    },
    {
      tag: "核心短板 2",
      badgeClass: "badge-warn",
      title: "三头肌直接刺激严重不足（4 个月仅 6 组）",
      body: "二头练了 48 组而三头仅 6 组。三头既决定手臂视觉围度（占上臂 2/3），也是卧推和推举中后程锁定的核心发力肌。新计划已每周安排 6–8 组高质量三头动作。"
    },
    {
      tag: "核心短板 3",
      badgeClass: "badge-info",
      title: "缺少规律 Zone 2 有氧与体脂追踪",
      body: "4 个月仅 1 次跑步，其余多为 55–76 bpm 低心率散步；8 月后未更新体重体脂。每周增加 2 次 20–25 分钟坡度快走（心率 130–145 bpm）并每周晨重打卡，可稳步将体脂从 19% 推向 15–16%。"
    }
  ],

  phases: [
    {
      id: 1,
      weeks: [1, 2, 3, 4],
      label: "阶段一 · W1–W4",
      name: "高频适应与短板补齐期",
      rpe: "RPE 7.0 – 7.5",
      goal: "平滑过渡到上下肢 2×/周，补齐三头肌与核心短板，固定主力动作并建立双重递增基线。",
      milestones: [
        "<strong>杠铃卧推</strong>：稳定完成 52.5 kg × 4×8（触胸停顿控制）",
        "<strong>杠铃深蹲</strong>：稳定完成 85–90 kg × 4×6（深度一致）",
        "<strong>三头肌</strong>：每周稳定完成 6–8 组，无肘关节不适",
        "<strong>有氧习惯</strong>：每周 2 次 20 分钟坡度快走（心率 130–145 bpm）"
      ]
    },
    {
      id: 2,
      weeks: [5, 6, 7, 8],
      label: "阶段二 · W5–W8",
      name: "渐进超负荷突破期",
      rpe: "RPE 8.0 – 8.5",
      goal: "严格执行双重递增（组内全部达到上限次数后再加重），重点突破推类力量与上肢厚实度。",
      milestones: [
        "<strong>杠铃卧推</strong>：突破 57.5–60 kg × 6–8 次",
        "<strong>杠铃深蹲</strong>：冲击 95 kg × 5–6 次",
        "<strong>哑铃推肩</strong>：稳定 18–20 kg × 8–10 次",
        "<strong>体成分</strong>：体重保持 82–84 kg，腰围/体脂稳步下降"
      ]
    },
    {
      id: 3,
      weeks: [9, 10, 11, 12],
      label: "阶段三 · W9–W12",
      name: "峰值巩固与减载收官",
      rpe: "W9–11 RPE 8.5–9 · W12 减载",
      goal: "W9–11 冲击阶段个人最佳（PR），第 12 周安排标准减载周（组数减半、重量 80%）彻底超量恢复。",
      milestones: [
        "<strong>杠铃卧推</strong>：冲击 62.5 kg × 6（较当前 +10kg）",
        "<strong>杠铃深蹲</strong>：冲击 100 kg × 5（达成百公斤里程碑）",
        "<strong>背部拉类</strong>：杠铃划船 60 kg × 10 / 悍马高位划船 65 kg × 10",
        "<strong>W12 复测</strong>：完成体脂复测（目标 15–16%），开启下个周期"
      ]
    }
  ],

  days: [
    {
      id: "u1",
      code: "上肢 A",
      shortTag: "推主导",
      title: "上肢 A · 推力突破 + 背部协同",
      subtitle: "建议周一 · 约 55 分钟 · 17 组（重点突破卧推与三头）",
      duration: "55 分钟",
      exercises: [
        {
          id: "u1_bench",
          name: "杠铃卧推",
          muscle: "胸大肌 · 三头 · 前束",
          sets: 4,
          reps: "6–8",
          baseWeight: 52.5,
          stepKg: 2.5,
          unit: "kg",
          rest: 150,
          progression: "4 组均完成 8 次 → 下次 +2.5 kg 并回到 6 次",
          cue: "热身 2 组（空杆×12、40kg×6）；肩胛下沉收紧，杠铃轻触下胸，推起不耸肩。"
        },
        {
          id: "u1_hrow",
          name: "悍马高位划船",
          muscle: "背阔肌 · 上背",
          sets: 4,
          reps: "8–12",
          baseWeight: 50,
          stepKg: 5,
          unit: "kg",
          rest: 120,
          progression: "4 组均完成 12 次 → 下次 +5 kg",
          cue: "你最擅长的拉类器械之一，顶峰停顿 1 秒，离心慢放 2 秒。"
        },
        {
          id: "u1_incline",
          name: "上斜杠铃卧推",
          muscle: "上胸 · 前束",
          sets: 3,
          reps: "8–10",
          baseWeight: 35,
          stepKg: 2.5,
          unit: "kg",
          rest: 120,
          progression: "3 组均完成 10 次 → 下次 +2.5 kg",
          cue: "30° 凳角，下放至锁骨下方 3–5cm，稳定肩胛，补足上胸厚度。"
        },
        {
          id: "u1_fly",
          name: "newtech夹胸",
          muscle: "胸大肌中缝",
          sets: 3,
          reps: "10–15",
          baseWeight: 35,
          stepKg: 5,
          unit: "kg",
          rest: 75,
          progression: "3 组均完成 15 次 → 下次 +5 kg",
          cue: "微屈肘固定角度，感受胸肌挤压，避免肩膀前探代偿。"
        },
        {
          id: "u1_tri_push",
          name: "绳索臂屈伸（单）",
          muscle: "肱三头肌 · 补短板",
          sets: 3,
          reps: "10–14",
          baseWeight: 12.5,
          stepKg: 2.5,
          unit: "kg",
          rest: 60,
          progression: "3 组均完成 14 次 → 下次 +2.5 kg",
          cue: "大臂紧贴躯干不晃动，底部完全伸直挤压三头外侧头。"
        },
        {
          id: "u1_lat",
          name: "侧平举",
          muscle: "三角肌中束",
          sets: 3,
          reps: "12–15",
          baseWeight: 6,
          stepKg: 1,
          unit: "kg/单侧",
          rest: 60,
          progression: "3 组均稳定 15 次 → 尝试 7–7.5 kg",
          cue: "微前倾 10°，肘部引领向上，手腕略低于手肘，避免斜方肌借力。"
        }
      ]
    },
    {
      id: "l1",
      code: "下肢 A",
      shortTag: "蹲主导",
      title: "下肢 A · 股四头肌与深蹲强化",
      subtitle: "建议周二 · 约 55 分钟 · 16 组（稳步冲击百公斤深蹲）",
      duration: "55 分钟",
      exercises: [
        {
          id: "l1_squat",
          name: "杠铃深蹲",
          muscle: "股四头肌 · 臀大肌 · 核心",
          sets: 4,
          reps: "5–6",
          baseWeight: 85,
          stepKg: 2.5,
          unit: "kg",
          rest: 180,
          progression: "4 组均完成 6 次 → 下次 +2.5–5 kg",
          cue: "热身 2–3 组（40/60/75kg）；瓦氏呼吸绷紧腹压，蹲至髋折痕低于膝盖。"
        },
        {
          id: "l1_legcurl",
          name: "坐姿腿弯举",
          muscle: "腘绳肌",
          sets: 3,
          reps: "10–12",
          baseWeight: 80,
          stepKg: 5,
          unit: "kg",
          rest: 90,
          progression: "3 组均完成 12 次 → 下次 +5 kg",
          cue: "大腿压板卡紧，脚尖微勾，屈膝到底停顿 1 秒，控制慢放。"
        },
        {
          id: "l1_pendulum",
          name: "钟摆深蹲",
          muscle: "股四头肌",
          sets: 3,
          reps: "10–12",
          baseWeight: 20,
          stepKg: 5,
          unit: "kg",
          rest: 120,
          progression: "3 组均完成 12 次 → 下次 +5 kg",
          cue: "脚放低位偏前，全程保持股四张力，底部不弹震。"
        },
        {
          id: "l1_calf",
          name: "forward提踵",
          muscle: "小腿三头肌",
          sets: 3,
          reps: "12–15",
          baseWeight: 60,
          stepKg: 5,
          unit: "kg",
          rest: 60,
          progression: "3 组均完成 15 次 → 下次 +5 kg",
          cue: "底部充分拉伸停顿 1 秒，顶部踮高挤压 1 秒，拒绝快速弹跳。"
        },
        {
          id: "l1_abs",
          name: "抬腿",
          muscle: "下腹 · 核心",
          sets: 3,
          reps: "12–15",
          baseWeight: 0,
          stepKg: 0,
          unit: "自重",
          rest: 60,
          progression: "直腿可控 15 次后可脚夹小哑铃",
          cue: "卷动骨盆向上而非单纯抬腿，下落时不借助惯性甩动。"
        }
      ]
    },
    {
      id: "u2",
      code: "上肢 B",
      shortTag: "拉+肩",
      title: "上肢 B · 背部厚度 + 肩臂强化",
      subtitle: "建议周四 · 约 55 分钟 · 18 组（拉推平衡 + 二三头超级收尾）",
      duration: "55 分钟",
      exercises: [
        {
          id: "u2_bbrow",
          name: "杠铃划船",
          muscle: "背阔肌 · 中背 · 竖脊肌",
          sets: 4,
          reps: "8–10",
          baseWeight: 50,
          stepKg: 2.5,
          unit: "kg",
          rest: 120,
          progression: "4 组均完成 10 次 → 下次 +2.5–5 kg",
          cue: "俯身约 45°，核心锁死，杠铃沿大腿拉向下腹，避免借腰甩起。"
        },
        {
          id: "u2_dbpress",
          name: "哑铃推肩",
          muscle: "三角肌前/中束 · 三头",
          sets: 3,
          reps: "8–10",
          baseWeight: 17.5,
          stepKg: 2.5,
          unit: "kg/单侧",
          rest: 120,
          progression: "3 组均完成 10 次 → 升至 20 kg",
          cue: "靠背调至 75–80°，肘部略微内收在肩胛骨平面推起，护肩且发力稳。"
        },
        {
          id: "u2_pulldown",
          name: "newtech飞机拉背",
          muscle: "背阔肌宽度",
          sets: 3,
          reps: "10–12",
          baseWeight: 40,
          stepKg: 5,
          unit: "kg",
          rest: 90,
          progression: "3 组均完成 12 次 → 下次 +5 kg",
          cue: "先沉肩再屈肘下拉，顶部充分拉长背阔肌。"
        },
        {
          id: "u2_dbbench",
          name: "哑铃卧推",
          muscle: "胸大肌 · 稳定肌群",
          sets: 3,
          reps: "8–12",
          baseWeight: 20,
          stepKg: 2.5,
          unit: "kg/单侧",
          rest: 120,
          progression: "3 组均完成 12 次 → 升至 22.5 kg",
          cue: "作为本周第二次胸刺激，下放更深、拉伸更充分，辅助突破杠铃卧推。"
        },
        {
          id: "u2_facepull",
          name: "面拉",
          muscle: "三角肌后束 · 外旋肌",
          sets: 3,
          reps: "12–15",
          baseWeight: 17.5,
          stepKg: 2.5,
          unit: "kg",
          rest: 60,
          progression: "保持高质量控制，满 15 次再加半格",
          cue: "拉向额头两侧同时做外旋，大拇指指向后方，维持你原本优秀的肩部健康。"
        },
        {
          id: "u2_arms",
          name: "EZ杆二头弯举 + 绳索头后三头臂屈伸",
          muscle: "二头 + 三头（交替组）",
          sets: 3,
          reps: "10–12",
          baseWeight: 20,
          stepKg: 2.5,
          unit: "kg",
          rest: 75,
          progression: "二头/三头交替做，各 3 组，满 12 次加重",
          cue: "头后绳索臂屈伸重点拉长三头长头，与上肢 A 的单臂下压形成完美互补。"
        }
      ]
    },
    {
      id: "l2",
      code: "下肢 B",
      shortTag: "臀+后链",
      title: "下肢 B · 臀腿后链与单腿稳定",
      subtitle: "建议周六 · 约 50 分钟 · 15 组（保护下背、提升爆发力）",
      duration: "50 分钟",
      exercises: [
        {
          id: "l2_hipthrust",
          name: "newtech臀推",
          muscle: "臀大肌 · 腘绳肌",
          sets: 4,
          reps: "8–12",
          baseWeight: 45,
          stepKg: 5,
          unit: "kg",
          rest: 120,
          progression: "4 组均完成 12 次 → 下次 +5–10 kg",
          cue: "下巴微收，顶峰髋完全伸直停顿 1 秒，不要过度反弓下腰。"
        },
        {
          id: "l2_hack",
          name: "哈克机深蹲",
          muscle: "股四头肌",
          sets: 3,
          reps: "8–10",
          baseWeight: 85,
          stepKg: 5,
          unit: "kg",
          rest: 120,
          progression: "3 组均完成 10 次 → 下次 +5–10 kg",
          cue: "背部紧贴靠垫，慢下 2 秒稳上，安全高容量强化腿部。"
        },
        {
          id: "l2_bulgarian",
          name: "自重保加利亚蹲",
          muscle: "单腿股四 · 臀中肌",
          sets: 3,
          reps: "10/侧",
          baseWeight: 0,
          stepKg: 2.5,
          unit: "自重/哑铃",
          rest: 90,
          progression: "每侧稳 12 次后可单手/双手持 5–8 kg 哑铃",
          cue: "身体微前倾偏臀、直立偏股四；平衡左右腿力量差。"
        },
        {
          id: "l2_tbar",
          name: "俯卧T-bar划船（补背）",
          muscle: "中背 · 菱形肌",
          sets: 3,
          reps: "10–12",
          baseWeight: 40,
          stepKg: 2.5,
          unit: "kg",
          rest: 90,
          progression: "3 组均完成 12 次 → 下次 +2.5 kg",
          cue: "胸垫支撑不累下背，顺带保持每周背部高刺激量。"
        },
        {
          id: "l2_core",
          name: "平板支撑 / 稳定球卷腹",
          muscle: "核心深层肌群",
          sets: 3,
          reps: "45秒 / 15次",
          baseWeight: 0,
          stepKg: 0,
          unit: "自重",
          rest: 45,
          progression: "平板支撑从 45 秒逐步延至 60 秒",
          cue: "呼气收紧肋骨与臀部，提升深蹲与卧推的核心刚性。"
        }
      ]
    },
    {
      id: "cardio",
      code: "有氧",
      shortTag: "Zone 2",
      title: "有氧与主动恢复 · 降脂提心肺",
      subtitle: "每周 2 次（可安排在周三/周日，或力量练后 20 分钟）",
      duration: "25–30 分钟",
      exercises: [
        {
          id: "c_incline_walk",
          name: "跑步机坡度快走（Zone 2）",
          muscle: "心肺有氧 · 燃脂",
          sets: 1,
          reps: "25 分钟",
          baseWeight: 0,
          stepKg: 0,
          unit: "坡度 8–10% · 速度 5.0–5.5",
          rest: 60,
          progression: "心率稳定控制在 130–145 bpm（能说短句但略微喘气）",
          cue: "不要扶扶手！相比平地散步（60–75 bpm），Zone 2 燃脂效率高 2 倍且不影响力量恢复。"
        },
        {
          id: "c_mobility",
          name: "胸椎旋转 + 髋屈肌拉伸",
          muscle: "关节活动度 · 防伤",
          sets: 2,
          reps: "每侧 45 秒",
          baseWeight: 0,
          stepKg: 0,
          unit: "拉伸",
          rest: 30,
          progression: "每次练后或休息日坚持 8–10 分钟",
          cue: "改善深蹲底部骨盆眨眼与卧推起桥时的胸椎伸展度。"
        }
      ]
    }
  ]
};
