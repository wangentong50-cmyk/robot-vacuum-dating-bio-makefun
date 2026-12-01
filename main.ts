// A robot vacuum's dating bio: brutally honest about its height,
// its navigation, and its one redeeming quality — it always comes back.
import { mkdirSync, writeFileSync } from "node:fs";

const bio = `Professional floor-licker, 6'2" in my dreams, 3 inches tall in reality. I go in circles, bump into furniture, and I always come back to you.`;

function publish(text: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(text);
}

publish(bio);
