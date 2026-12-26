// Typing Dots, Then Nothing — a one-liner tournament.
//
// The scene is tiny and universal: three dots appear, a whole imagined
// conversation happens in your head, and then the dots simply stop.
// Twenty-four candidate lines from four families of reaction compete in
// heats; a small deterministic judge scores each on concrete detail,
// the turn in the final clause, relatability, and economy of words.
// The winner is written as a single line (at most 140 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Family = "rehearsal" | "comfort-food" | "phone-vigil" | "self-talk";

interface Candidate {
  family: Family;
  text: string;
  /** A specific, pictureable anchor: a minute, a toast, a kettle. */
  concrete: number; // 0..10
  /** How hard the last clause turns away from where the line began. */
  twist: number; // 0..10
  /** How instantly a stranger recognises their own behaviour in it. */
  relatable: number; // 0..10
}

const candidates: Candidate[] = [
  // Family 1: rehearsal — composing replies to a message that never lands.
  {
    family: "rehearsal",
    text: "She typed for a full minute, so I rehearsed being understanding, then ate the toast I was saving for good news.",
    concrete: 10,
    twist: 10,
    relatable: 10,
  },
  {
    family: "rehearsal",
    text: "Three dots for ninety seconds, so I practised forgiving him for something he had not said yet.",
    concrete: 8,
    twist: 8,
    relatable: 9,
  },
  {
    family: "rehearsal",
    text: "He typed, stopped, typed again, and I had already drafted a gracious reply to his breakup.",
    concrete: 6,
    twist: 8,
    relatable: 9,
  },
  {
    family: "rehearsal",
    text: "The dots lasted long enough for me to prepare three tones: casual, wounded, and above it all.",
    concrete: 7,
    twist: 7,
    relatable: 8,
  },
  {
    family: "rehearsal",
    text: "She was typing, so I rehearsed laughing at whatever it was, just in case it was a joke.",
    concrete: 5,
    twist: 7,
    relatable: 8,
  },
  {
    family: "rehearsal",
    text: "One minute of dots and I had a speech ready; the silence got the shorter version.",
    concrete: 7,
    twist: 8,
    relatable: 7,
  },

  // Family 2: comfort-food — the kitchen absorbs what the chat would not.
  {
    family: "comfort-food",
    text: "The dots vanished, so I made tea for two and drank both cups like a small ceremony.",
    concrete: 8,
    twist: 8,
    relatable: 8,
  },
  {
    family: "comfort-food",
    text: "He typed for ages, then nothing, so the emergency biscuits stopped being an emergency.",
    concrete: 8,
    twist: 7,
    relatable: 8,
  },
  {
    family: "comfort-food",
    text: "Three dots, no message, one whole packet of crisps opened in self-defence.",
    concrete: 8,
    twist: 6,
    relatable: 8,
  },
  {
    family: "comfort-food",
    text: "She nearly said something, so I ate the good cheese straight from the fridge door.",
    concrete: 8,
    twist: 7,
    relatable: 7,
  },
  {
    family: "comfort-food",
    text: "The typing stopped and the kettle boiled, so at least one of us finished something.",
    concrete: 8,
    twist: 9,
    relatable: 7,
  },
  {
    family: "comfort-food",
    text: "No message arrived, but the toast did, and I took that as the evening's verdict.",
    concrete: 7,
    twist: 7,
    relatable: 6,
  },

  // Family 3: phone-vigil — standing guard over a screen that owes you nothing.
  {
    family: "phone-vigil",
    text: "I watched the dots for a minute, then checked the same empty chat four more times.",
    concrete: 8,
    twist: 6,
    relatable: 10,
  },
  {
    family: "phone-vigil",
    text: "The dots stopped at midnight, so I kept the phone face-up like it might apologise.",
    concrete: 8,
    twist: 8,
    relatable: 8,
  },
  {
    family: "phone-vigil",
    text: "He typed, erased, typed, erased; I aged in the gaps between the dots.",
    concrete: 6,
    twist: 8,
    relatable: 8,
  },
  {
    family: "phone-vigil",
    text: "Three dots appeared in the lift and were gone by my floor, which felt about right.",
    concrete: 8,
    twist: 7,
    relatable: 6,
  },
  {
    family: "phone-vigil",
    text: "I turned the brightness up for the dots, as if that would help them commit.",
    concrete: 7,
    twist: 8,
    relatable: 7,
  },
  {
    family: "phone-vigil",
    text: "The message never came, but I still read the silence twice for hidden meaning.",
    concrete: 5,
    twist: 7,
    relatable: 9,
  },

  // Family 4: self-talk — negotiating with the narrator in your own head.
  {
    family: "self-talk",
    text: "She typed for a minute and stopped, so I told myself she was saving the good part.",
    concrete: 7,
    twist: 6,
    relatable: 8,
  },
  {
    family: "self-talk",
    text: "Three dots, then nothing: I decided he was composing something too honest to send.",
    concrete: 5,
    twist: 8,
    relatable: 8,
  },
  {
    family: "self-talk",
    text: "The dots disappeared and I immediately forgave a sentence I invented myself.",
    concrete: 5,
    twist: 9,
    relatable: 8,
  },
  {
    family: "self-talk",
    text: "He almost wrote, so I almost replied, and somehow we were even.",
    concrete: 4,
    twist: 8,
    relatable: 7,
  },
  {
    family: "self-talk",
    text: "A minute of typing, then silence; I called it restraint and went to bed early.",
    concrete: 7,
    twist: 6,
    relatable: 6,
  },
  {
    family: "self-talk",
    text: "The dots meant everything for sixty seconds and nothing by the time I blinked.",
    concrete: 7,
    twist: 7,
    relatable: 7,
  },
];

// --- The judge -------------------------------------------------------------
// Length fit rewards the 85-125 character band: long enough for a scene
// and a turn, short enough to land in one breath. Anything over the hard
// 140-character cap, multi-line, or shouting with exclamation marks is
// disqualified outright rather than merely marked down.
const HARD_CAP = 140;

function lengthFit(text: string): number {
  const n = text.length;
  if (n >= 85 && n <= 125) return 10;
  if (n >= 70 && n < 85) return 7;
  if (n > 125 && n <= HARD_CAP) return 7;
  return 3;
}

function score(c: Candidate): number {
  if (c.text.length > HARD_CAP || c.text.includes("\n")) return -Infinity;
  if (c.text.includes("!")) return -Infinity; // deadpan only; no shouting
  return (
    c.concrete * 3 +
    c.twist * 4 +
    c.relatable * 3 +
    lengthFit(c.text) * 2
  );
}

interface Scored {
  candidate: Candidate;
  points: number;
}

function rank(pool: Candidate[]): Scored[] {
  return pool
    .map((candidate) => ({ candidate, points: score(candidate) }))
    .sort((a, b) => b.points - a.points || a.candidate.text.localeCompare(b.candidate.text));
}

// --- The tournament --------------------------------------------------------
// Round 1: each family holds its own heat, so no single mood can flood
// the final. Round 2: the four family champions meet, and the winner is
// the line that survives both its own family and the others.
const families: Family[] = ["rehearsal", "comfort-food", "phone-vigil", "self-talk"];

if (candidates.length < 20) {
  throw new Error(`need at least 20 candidates, have ${candidates.length}`);
}
for (const family of families) {
  const entrants = candidates.filter((c) => c.family === family);
  if (entrants.length === 0) throw new Error(`family ${family} has no entrants`);
}

const champions: Scored[] = families.map((family) => {
  const heat = rank(candidates.filter((c) => c.family === family));
  console.log(`heat ${family}: winner ${heat[0].points} pts — ${heat[0].candidate.text}`);
  return heat[0];
});

const final = rank(champions.map((c) => c.candidate));
const winner = final[0].candidate;
console.log(`final: ${final.map((f) => `${f.candidate.family}=${f.points}`).join(" ")}`);

// --- Output ----------------------------------------------------------------
// Exactly one line, newline-terminated, within the cap. Validate before
// writing so a bad edit fails loudly instead of shipping a broken entry.
const line = winner.text.trim();
if (line.length === 0 || line.length > HARD_CAP || line.includes("\n")) {
  throw new Error(`winning line violates the one-line/${HARD_CAP}-char rule`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${line.length} chars): ${line}`);
