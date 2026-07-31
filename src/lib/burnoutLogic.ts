// Predictive burnout detection — the real logic behind the Wellness screen's
// alert. This is the canonical TypeScript version; poc/burnout-logic.js is a
// standalone Node-runnable mirror of this exact logic used to produce the
// ACL Data Output Log (poc/data-output-log.txt) with 40 documented test
// cycles. Keep the two in sync if either changes.
//
// Requires 2+ correlated signals before escalating — a single bad night of
// sleep, or one hard day, does not trigger an alert. This is a deliberate
// false-positive guard: an oversensitive wellness nudge that fires
// constantly gets ignored, which defeats the point of a burnout warning.

export type BurnoutTrend = {
  avgSleepHrs: number;
  avgMood: number; // 1-5 scale
  tasksToday: number;
  tasksAvg: number;
  daysSinceRespite: number;
};

export type BurnoutLevel = 'none' | 'watch' | 'elevated' | 'high';

export type BurnoutAssessment = {
  escalate: boolean;
  level: BurnoutLevel;
  reason: string;
  signals: string[];
};

export type SafeBurnoutAssessment = BurnoutAssessment & {
  status: 'assessed' | 'needs_input';
  missingFields: (keyof BurnoutTrend)[];
};

export const THRESHOLDS = {
  sleepLowHrs: 6.0,
  moodLow: 2.8,
  taskOverloadRatio: 1.4,
  respiteOverdueDays: 14,
};

export function evaluateSignals(trend: BurnoutTrend): string[] {
  const signals: string[] = [];
  if (trend.avgSleepHrs < THRESHOLDS.sleepLowHrs) {
    signals.push(`Sleep has averaged ${trend.avgSleepHrs.toFixed(1)} hrs (goal 7.5h)`);
  }
  if (trend.avgMood < THRESHOLDS.moodLow) {
    signals.push(`Mood check-ins have dropped to ${trend.avgMood.toFixed(1)}/5 avg`);
  }
  const loadRatio = trend.tasksToday / Math.max(1, trend.tasksAvg);
  if (loadRatio >= THRESHOLDS.taskOverloadRatio) {
    signals.push(`Task load is ${Math.round(loadRatio * 100)}% above your typical week (${trend.tasksToday} vs. ${trend.tasksAvg} tasks/day)`);
  }
  if (trend.daysSinceRespite >= THRESHOLDS.respiteOverdueDays) {
    signals.push(`You have not logged a break or respite booking in ${trend.daysSinceRespite} days`);
  }
  return signals;
}

function decideBurnoutLevel(signals: string[]): { escalate: boolean; level: BurnoutLevel; reason: string } {
  const n = signals.length;
  if (n >= 3) return { escalate: true, level: 'high', reason: `${n} correlated signals — this is the moment to act, not push through.` };
  if (n === 2) return { escalate: true, level: 'elevated', reason: `${n} correlated signals — your burnout risk has been climbing.` };
  if (n === 1) return { escalate: false, level: 'watch', reason: 'One signal only — worth watching, not yet escalated (avoids alert fatigue from a single bad day).' };
  return { escalate: false, level: 'none', reason: 'No signals above threshold this week.' };
}

export function assessBurnoutRisk(trend: BurnoutTrend): BurnoutAssessment {
  const signals = evaluateSignals(trend);
  const decision = decideBurnoutLevel(signals);
  return { signals, ...decision };
}

/** Validate partial/imported inputs and request human review instead of guessing. */
export function assessBurnoutRiskSafe(input: Partial<BurnoutTrend>): SafeBurnoutAssessment {
  const ranges: Record<keyof BurnoutTrend, [number, number]> = {
    avgSleepHrs: [0, 24],
    avgMood: [1, 5],
    tasksToday: [0, 500],
    tasksAvg: [0, 500],
    daysSinceRespite: [0, 3650],
  };
  const missingFields = (Object.keys(ranges) as (keyof BurnoutTrend)[]).filter((key) => {
    const value = input[key];
    const [min, max] = ranges[key];
    return typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max;
  });
  if (missingFields.length > 0) {
    return {
      status: 'needs_input',
      missingFields,
      escalate: false,
      level: 'none',
      signals: [],
      reason: `More information is needed before assessing caregiver strain: ${missingFields.join(', ')}. Review or correct these inputs.`,
    };
  }
  return { status: 'assessed', missingFields: [], ...assessBurnoutRisk(input as BurnoutTrend) };
}

export function handleWellnessCommand(command: string): { status: 'needs_input'; response: string } {
  return {
    status: 'needs_input',
    response: `I don't recognize ${command.trim() || 'that instruction'}, so I won't apply or invent it. Please verify the instruction with the responsible care professional.`,
  };
}
