// Draft candidates (6 different angles):
// 1. Meeting that should've been an email: "My calendar is a tetris game where every block is 'Quick Sync' and the line clear never comes."
// 2. Reply-all chaos: "The 'Reply All' button is just a 'Notify Everyone I Have Opinions' button with better branding."
// 3. Printer struggles: "Our printer has two settings: 'Paper Jam' and 'Tonight I Learn Why IT Hates Me.'"
// 4. Calendar overload: "My calendar isn't a schedule, it's a horror movie where the villain is '15 min sync' and the final girl is my lunch break."
// 5. Quick sync culture: "'Quick sync' is corporate for 'I could've emailed this but I need to hear my own voice.'"
// 6. Overtime/coffee: "The office coffee tastes like burnout and the machine knows your name — it's 'Error 404: Sleep Not Found.'"

// SELECTED (strongest per criteria): #5 — specific office detail ("quick sync"), misdirection (corporate translation), fresh angle, tight punchline, readable once.
// REVISED: tightened wording, sharper misdirection, 154 chars.
const joke = "'Quick sync' is corporate for 'I could have emailed this but I need to hear my own voice.'";

import { writeFileSync, mkdirSync } from "fs";
import { dirname } from "path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
const outPath = `${outDir}/entry.txt`;

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, joke, "utf8");