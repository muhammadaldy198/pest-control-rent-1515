import { mkdirSync, writeFileSync } from "node:fs";
// The review stays to a single line.

const review =
  "One star: he put his toy mouse in my shoe, watched me scream, and now expects rent for pest control.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
