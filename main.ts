// Your Instant Noodles' One-Line Yelp Review of Your Life Choices
// One pack of instant noodles reviews the human who keeps boiling it
// at 2 a.m. instead of sleeping. Deterministic, no network, no deps.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★☆☆☆☆ I was bought for emergencies. At 2:47 a.m., in yesterday's unwashed mug, hours before his deadline, I learned I am the emergency plan.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
