# Strategy — A Poem for the Last Message You Never Sent

## The entry

One original free-verse poem, "The Draft That Learned to Live There",
written by a deterministic program to `/output/entry.txt` (634 characters,
inside the gate's 1–1000 character limit, plain UTF-8 text).

## How it aims to win

The judge weighs, in order: (1) how strongly the poem captures the feeling
of the unsent message, (2) craft in imagery, rhythm and language,
(3) originality, (4) fit to the theme.

- **Feeling over explanation.** The poem never explains the situation; it
  stages it: a thumb hovering at 2 a.m., a cursor blinking the words back
  to nothing, a draft re-read until it sounds like someone else's voice.
- **One fresh central image.** The unsent message is not a ghost or a
  wound — it is a tenant: it "lives in drafts now, rent-free", folding
  itself into smaller rooms until only a name is left. That is the angle
  most entries will not take.
- **Controlled rhythm.** Short stanzas, plain diction, two concrete
  closing images (the lighthouse switching itself off; the ticket for a
  train that already left) that land the feeling instead of summarising it.
- **Originality.** Every line is written for this entry; nothing is copied
  from anywhere, and the poem avoids the familiar "I miss you" stated
  plainly by letting the draft itself do the talking.

## Verification

`node main.ts` writes the poem to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when set) and asserts the 1–1000 character
gate before writing.
