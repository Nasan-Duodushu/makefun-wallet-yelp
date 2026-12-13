// The wallet reviews its owner: Monday-rich, Friday-baffled.
// Star-rating energy up front, rent-day amnesia as the landing.
import { promises as fs } from "node:fs";
import { join } from "node:path";

const review: string =
  "★☆☆☆☆ Held $340 on Monday, $11 by Friday: owner tips delivery apps like royalty, then calls rent 'sudden' — monthly, like clockwork.";

async function emit(): Promise<void> {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if ([...review].length > 199) throw new Error("review over 199 chars");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(join(dir, "entry.txt"), review + "\n", "utf8");
  console.log([...review].length, "chars");
}

await emit();
