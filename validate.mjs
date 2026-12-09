import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("./presets.json", import.meta.url), "utf8"));
const validCodes = new Set(Object.keys(data.shiftCodes));

export function getShiftForDate(preset, anchorDateIso, targetDateIso, crewIndex = 0) {
  const [ay, am, ad] = anchorDateIso.split("-").map(Number);
  const [ty, tm, td] = targetDateIso.split("-").map(Number);
  const anchorUtc = Date.UTC(ay, am - 1, ad);
  const targetUtc = Date.UTC(ty, tm - 1, td);
  const dayDelta = Math.round((targetUtc - anchorUtc) / 86_400_000);
  const offset = preset.crewOffsets[crewIndex] ?? 0;
  const idx = (((dayDelta - offset) % preset.cycleDays) + preset.cycleDays) % preset.cycleDays;
  return preset.sequence[idx];
}

for (const preset of data.presets) {
  if (preset.sequence.length !== preset.cycleDays) {
    throw new Error(`${preset.id}: sequence length (${preset.sequence.length}) != cycleDays (${preset.cycleDays})`);
  }
  if (preset.crews.length !== preset.crewOffsets.length) {
    throw new Error(`${preset.id}: crews length != crewOffsets length`);
  }
  for (const code of preset.sequence) {
    if (!validCodes.has(code)) {
      throw new Error(`${preset.id}: unknown shift code "${code}"`);
    }
  }
  const workDays = preset.sequence.filter((c) => c !== "O").length;
  const computedWeekly = (workDays * preset.shiftHours * 7) / preset.cycleDays;
  if (Math.abs(computedWeekly - preset.avgWeeklyHours) > 0.01) {
    throw new Error(`${preset.id}: expected ${preset.avgWeeklyHours}h/wk, got ${computedWeekly}h/wk`);
  }
}

console.log(`Validated ${data.presets.length} rotating shift presets successfully.`);
