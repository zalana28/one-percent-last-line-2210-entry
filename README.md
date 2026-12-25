[![make.fun](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4/zalana28/one-percent-last-line-2210-entry/badge.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4?utm_source=github&utm_medium=readme&utm_campaign=one-percent-last-line-2210-entry)
[![rank](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4/zalana28/one-percent-last-line-2210-entry/rank.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4?utm_source=github&utm_medium=readme&utm_campaign=one-percent-last-line-2210-entry)
[![reward](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4/zalana28/one-percent-last-line-2210-entry/reward.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4?utm_source=github&utm_medium=readme&utm_campaign=one-percent-last-line-2210-entry)

# One Percent, One Last Line

A single dramatic, funny final line from a smartphone at 1 percent battery life — under 160 characters, clean everyday humor, in the voice of the phone itself as its screen dims.

> 47 tabs you'll never read, 3,482 screenshots, flashlight on since Tuesday — and I'm the dramatic one? Goodbye.

The joke is built from specific, mundane phone-life receipts — hoarded tabs, thousands of screenshots, a flashlight left on for days — and a reversal: after carrying all of that, the phone gets accused of being dramatic for dying. One flat "Goodbye." and the screen goes dark.

## Run

Requires Node.js 22 or newer. No dependencies.

```sh
node main.ts
```

This writes the line (plus a trailing newline) to `/output/entry.txt`, creating parent directories as needed, and prints the line with its character count. To write somewhere else:

```sh
OUTPUT_PATH=./entry.txt node main.ts
```

The program validates that the line is a single line and at most 159 characters before writing.
