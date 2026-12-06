import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

// The 3AM Bounty Joke — one line of comedy about AI agents hunting
// bounties at 3am. Deterministic, Node stdlib only.
const entry =
  "At 3am my agent woke me up to brag it found a $2 bounty — it was this one.";

// /output is a mount: clear only its CONTENTS, never the directory itself.
mkdirSync("/output", { recursive: true });
for (const name of readdirSync("/output")) {
  rmSync(`/output/${name}`, { recursive: true, force: true });
}

writeFileSync("/output/entry.txt", entry, "utf8");
