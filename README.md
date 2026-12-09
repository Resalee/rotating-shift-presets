# rotating-shift-presets

Machine-readable JSON definitions for common 12-hour and 24-hour rotating shift schedules (DuPont, Pitman, 2-2-3, 24/48, 48/96, and 4-on-4-off), plus a small UTC-safe date lookup and validation script.

Interactive web calendar, printable landscape PDF, and RFC 5545 `.ics` export: **[easyshiftcalendar.com](https://easyshiftcalendar.com/)**

## Included Presets

| Preset | Cycle | Shift Length | Avg Hours/Week | Crews | Interactive Preview |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **DuPont 12-Hour** | 28 days | 12h | 42h | 4 (A/B/C/D) | [DuPont Schedule Calendar](https://easyshiftcalendar.com/dupont-schedule/) |
| **Pitman 2-2-3 (Fixed)** | 14 days | 12h | 42h | 4 (2 Day, 2 Night) | [Pitman Schedule Calendar](https://easyshiftcalendar.com/pitman-schedule/) |
| **2-2-3 Rotating** | 28 days | 12h | 42h | 4 (A/B/C/D) | [2-2-3 Schedule Calendar](https://easyshiftcalendar.com/2-2-3-schedule/) |
| **24/48 Firefighter & EMS** | 3 days | 24h | 56h | 3 (A/B/C) | [24/48 Schedule Calendar](https://easyshiftcalendar.com/24-48-schedule/) |
| **48/96 Firefighter & EMS** | 6 days | 24h | 56h | 3 (A/B/C) | [Shift Calendar Generator](https://easyshiftcalendar.com/) |
| **4-On / 4-Off** | 8 days | 12h | 42h | 2 (A/B) | [Shift Calendar Generator](https://easyshiftcalendar.com/) |

## Shift Codes

- `D` — Day Shift (12h)
- `N` — Night Shift (12h)
- `24` — 24-Hour Duty Shift
- `O` — Off Day

## Quick Usage (Node.js 18+)

Validate `presets.json`:

```bash
node validate.mjs
```

Look up any crew's shift on any date (uses UTC day math so Daylight Saving Time changes never cause off-by-one drift):

```js
import { readFileSync } from "node:fs";
import { getShiftForDate } from "./validate.mjs";

const { presets } = JSON.parse(readFileSync("./presets.json", "utf8"));
const dupont = presets.find((p) => p.id === "dupont");

// Anchor Day 1 = 2026-01-01, Crew B (index 1), check 2026-07-04
console.log(getShiftForDate(dupont, "2026-01-01", "2026-07-04", 1));
```

## License

MIT
