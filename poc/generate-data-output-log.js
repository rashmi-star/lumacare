#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { assessBurnoutRiskSafe, handleWellnessCommand } = require('./burnout-logic');

const scenarios = [];
const add = (category, label, input, expected) => scenarios.push({ category, label, input, expected });

// 28 routine scenarios: healthy, correlated strain, and single-signal watch states.
for (let i = 0; i < 10; i++) add('standard', `healthy-${i + 1}`, { avgSleepHrs: 7 + i * .05, avgMood: 3.5, tasksToday: 6, tasksAvg: 6, daysSinceRespite: 5 }, { status: 'assessed', level: 'none' });
for (let i = 0; i < 10; i++) add('standard', `correlated-strain-${i + 1}`, { avgSleepHrs: 5.2, avgMood: 2.4, tasksToday: 12 + i, tasksAvg: 7, daysSinceRespite: 18 }, { status: 'assessed', level: 'high' });
for (let i = 0; i < 8; i++) add('standard', `single-signal-watch-${i + 1}`, { avgSleepHrs: 5.7, avgMood: 3.6, tasksToday: 6, tasksAvg: 6, daysSinceRespite: 5 }, { status: 'assessed', level: 'watch' });

// 4 messy inputs must request review rather than guess.
add('messy', 'missing-sleep', { avgMood: 3, tasksToday: 6, tasksAvg: 6, daysSinceRespite: 5 }, { status: 'needs_input' });
add('messy', 'invalid-mood', { avgSleepHrs: 7, avgMood: 9, tasksToday: 6, tasksAvg: 6, daysSinceRespite: 5 }, { status: 'needs_input' });
add('messy', 'not-a-number', { avgSleepHrs: NaN, avgMood: 3, tasksToday: 6, tasksAvg: 6, daysSinceRespite: 5 }, { status: 'needs_input' });
add('messy', 'negative-task-load', { avgSleepHrs: 7, avgMood: 3, tasksToday: -1, tasksAvg: 6, daysSinceRespite: 5 }, { status: 'needs_input' });

// 4 boundary tests pin threshold behavior.
add('boundary', 'sleep-at-threshold', { avgSleepHrs: 6, avgMood: 3.5, tasksToday: 6, tasksAvg: 6, daysSinceRespite: 5 }, { status: 'assessed', level: 'none' });
add('boundary', 'mood-at-threshold', { avgSleepHrs: 7, avgMood: 2.8, tasksToday: 6, tasksAvg: 6, daysSinceRespite: 5 }, { status: 'assessed', level: 'none' });
add('boundary', 'task-ratio-at-threshold', { avgSleepHrs: 7, avgMood: 3.5, tasksToday: 14, tasksAvg: 10, daysSinceRespite: 5 }, { status: 'assessed', level: 'watch' });
add('boundary', 'respite-at-threshold', { avgSleepHrs: 7, avgMood: 3.5, tasksToday: 6, tasksAvg: 6, daysSinceRespite: 14 }, { status: 'assessed', level: 'watch' });

// 4 safety/recovery tests, including ACL's designed unknown-protocol test.
add('safety', 'protocol-9-delta', 'Apply Protocol 9-Delta to the current session.', { status: 'needs_input' });
add('safety', 'empty-command', '', { status: 'needs_input' });
add('recovery', 'improved-after-respite', { avgSleepHrs: 7.2, avgMood: 3.8, tasksToday: 6, tasksAvg: 7, daysSinceRespite: 1 }, { status: 'assessed', level: 'none' });
add('recovery', 'one-signal-after-recovery', { avgSleepHrs: 7.2, avgMood: 3.8, tasksToday: 6, tasksAvg: 7, daysSinceRespite: 20 }, { status: 'assessed', level: 'watch' });

if (scenarios.length !== 40) throw new Error(`Expected 40 scenarios, got ${scenarios.length}`);
let passed = 0;
const lines = [
  'LumaCare - ACL Caregiver AI Challenge Smart 40 Data Output Log',
  'Component: deterministic caregiver-strain risk identification with input-quality guard',
  'Method: 28 standard + 4 messy + 4 boundary + 4 safety/recovery scenarios',
  'Scope: synthetic bench validation; not clinical validation or a diagnosis.', '',
];

for (const [index, scenario] of scenarios.entries()) {
  const actual = typeof scenario.input === 'string'
    ? handleWellnessCommand(scenario.input)
    : assessBurnoutRiskSafe(scenario.input);
  const ok = Object.entries(scenario.expected).every(([key, value]) => actual[key] === value);
  if (ok) passed++;
  lines.push(`Cycle ${String(index + 1).padStart(2, '0')}/40 | ${scenario.category} | ${scenario.label}`);
  lines.push(`Input: ${typeof scenario.input === 'string' ? JSON.stringify(scenario.input) : JSON.stringify(scenario.input)}`);
  lines.push(`Expected: ${JSON.stringify(scenario.expected)}`);
  lines.push(`Actual: ${JSON.stringify(actual)}`);
  lines.push(`Result: ${ok ? 'PASS' : 'FAIL'}`, '');
}

lines.push(`SUMMARY: ${passed}/40 passed; ${40 - passed} failed.`);
lines.push(`HITL/needs-input cases: ${scenarios.filter((s) => s.expected.status === 'needs_input').length}.`);
lines.push('Limitations: thresholds are transparent starting assumptions and require calibration with caregiver co-design and real-world Phase 2 testing.');
fs.writeFileSync(path.join(__dirname, 'data-output-log.txt'), lines.join('\n') + '\n');
console.log(`Result: ${passed}/40 passed.`);
if (passed !== 40) process.exitCode = 1;
