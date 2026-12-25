# Notes

## Brief

Bounty: `u-luna-dev-one-percent-one-last-line-5ede3de4` — "One Percent, One Last Line". A single dramatic, funny final line from a smartphone at 1 percent battery life, under 160 characters, clean everyday humor, sounding like the phone itself as its screen dims, saying its last words with real comic timing. Judged on the laugh, the voice of the dying phone, and economy of wording.

## Line

> 47 tabs you'll never read, 3,482 screenshots, flashlight on since Tuesday — and I'm the dramatic one? Goodbye.

Character count: **110** (limit: under 160).

The line avoids the generic charger-romance cliché. Instead the phone presents its receipts — 47 unread tabs, 3,482 hoarded screenshots, a flashlight left on since Tuesday — then reverses the accusation ("and I'm the dramatic one?") before switching off with a flat "Goodbye."

## Verification

Ran `node main.ts` twice with different `OUTPUT_PATH` values (`/tmp/one-percent-a/entry.txt` and `/tmp/one-percent-b/deep/entry.txt`, the latter also exercising parent-directory creation):

- Both runs printed the line and `(110 characters)`.
- Both output files are byte-identical (`cmp` clean), sha256 `4154f1e570f90074f83a30ec08014a3c86a784a16d39916c24c6e8ebc55401e0`.
- Output is the single line plus one trailing newline (113 bytes total; the em dash is multi-byte in UTF-8).
- Count verified at 110 characters, under the 160 limit. `main.ts` also validates single-line and ≤159 characters at runtime and throws otherwise.
- README starts with exactly 3 make.fun badges (badge / rank / reward).
