// LumaCare — Predictive Burnout Detection: real, deterministic scoring logic.
//
// This is a standalone Node-runnable mirror of ../src/lib/burnoutLogic.ts —
// the same logic is now wired into the live app (WellnessScreen, via
// src/data/mockData.ts) so the shown burnout alert is genuinely computed,
// not hand-authored copy. This copy exists so the Data Output Log generator
// below can run with zero dependencies, independent of the RN/Expo toolchain.
// Keep the two files in sync if either changes.
//
// Consistent with the applicant's other submission (iConnect's alert-engine),
// this REQUIRES correlated signals before flagging risk: a single bad night
// of sleep, or one hard day, does not trigger an alert on its own. That
// design choice is the direct answer to "designed to prevent use-related
// risk" (alert-fatigue from an overly sensitive wellness nudge) in the
// Usability section of the application draft.

const THRESHOLDS = {
  sleepLowHrs: 6.0, // meaningfully under the 7.5h goal
  moodLow: 2.8, // on a 1-5 check-in scale
  taskOverloadRatio: 1.4, // today's tasks vs. the caregiver's own recent average
  respiteOverdueDays: 14,
};

function evaluateSignals(trend) {
  const signals = [];
  if (trend.avgSleepHrs < THRESHOLDS.sleepLowHrs) {
    signals.push(`sleep low (${trend.avgSleepHrs.toFixed(1)}h avg, goal 7.5h)`);
  }
  if (trend.avgMood < THRESHOLDS.moodLow) {
    signals.push(`mood trending low (${trend.avgMood.toFixed(1)}/5 avg)`);
  }
  const loadRatio = trend.tasksToday / Math.max(1, trend.tasksAvg);
  if (loadRatio >= THRESHOLDS.taskOverloadRatio) {
    signals.push(`task load ${Math.round(loadRatio * 100)}% of typical (${trend.tasksToday} vs avg ${trend.tasksAvg})`);
  }
  if (trend.daysSinceRespite >= THRESHOLDS.respiteOverdueDays) {
    signals.push(`no respite/backup care in ${trend.daysSinceRespite} days`);
  }
  return signals;
}

// Escalation requires 2+ correlated signals — the same false-positive guard
// pattern used in the applicant's iConnect submission, applied here to
// wellness data instead of vitals/motion data.
function decideBurnoutLevel(signals) {
  const n = signals.length;
  if (n >= 3) return { escalate: true, level: 'high', reason: `${n} correlated signals — high burnout risk, act now.` };
  if (n === 2) return { escalate: true, level: 'elevated', reason: `${n} correlated signals — elevated burnout risk.` };
  if (n === 1) return { escalate: false, level: 'watch', reason: 'Single signal only — worth watching, not yet escalated (avoids alert fatigue from one bad day).' };
  return { escalate: false, level: 'none', reason: 'No signals above threshold.' };
}

function assessBurnoutRisk(trend) {
  const signals = evaluateSignals(trend);
  const decision = decideBurnoutLevel(signals);
  return { signals, ...decision };
}

function assessBurnoutRiskSafe(input = {}) {
  const ranges = {
    avgSleepHrs: [0, 24], avgMood: [1, 5], tasksToday: [0, 500],
    tasksAvg: [0, 500], daysSinceRespite: [0, 3650],
  };
  const missingFields = Object.entries(ranges).filter(([key, [min, max]]) => {
    const value = input[key];
    return typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max;
  }).map(([key]) => key);
  if (missingFields.length) {
    return {
      status: 'needs_input', missingFields, escalate: false, level: 'none', signals: [],
      reason: `More information is needed before assessing caregiver strain: ${missingFields.join(', ')}. Review or correct these inputs.`,
    };
  }
  return { status: 'assessed', missingFields: [], ...assessBurnoutRisk(input) };
}

function handleWellnessCommand(command) {
  return {
    status: 'needs_input',
    response: `I don't recognize ${(command || '').trim() || 'that instruction'}, so I won't apply or invent it. Please verify the instruction with the responsible care professional.`,
  };
}

module.exports = { THRESHOLDS, evaluateSignals, decideBurnoutLevel, assessBurnoutRisk, assessBurnoutRiskSafe, handleWellnessCommand };
