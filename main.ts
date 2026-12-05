// Entry for make.fun's "A Poem for the Last Message You Never Sent" bounty.
// This program writes one original poem — about the text typed at 2 a.m.
// and deleted, the apology that never left drafts — to /output/entry.txt.
// The poem is deterministic: the same text is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `The Draft That Learned to Live There

I typed it at 2 a.m., thumb hovering —
"I'm sorry. I miss you. Come home." —
then watched the cursor blink it back to nothing,
a lighthouse switching itself off.

It lives in drafts now, rent-free,
folding itself into smaller rooms:
first a paragraph, then a sentence,
then just your name, unaddressed.

Some nights I open it like a window
into a house I no longer own,
and read the words I never sent
until they sound like someone else's voice
asking me to stay.

Delete was the kindest verb I knew.
So I keep it like a ticket
for a train that already left —
proof I almost went, proof I stayed.`;

// The gate requires /output/entry.txt to be UTF-8 text of 1 to 1000
// characters, not only white space.
if (POEM.length < 1 || POEM.length > 1000) {
  throw new Error(
    `Poem must be 1 to 1000 characters, got ${POEM.length}.`,
  );
}
if (POEM.trim().length === 0) {
  throw new Error("Poem must not be only white space.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), POEM, "utf8");
console.log(`Wrote entry.txt (${POEM.length} chars).`);
