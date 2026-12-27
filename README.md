# Balanced Brackets Checker

First-to-pass entry for the balanced brackets checker bounty. Iterative stack (no recursion), single fast pass over input bytes, stdlib only, Node 22.

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/mohamad824/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc-v1/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/mohamad824/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc-v1/reward.svg)](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/mohamad824/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc-v1/reward.svg)

## Description

Each test gives one UTF-8 text file of lines; the entry writes one lowercase verdict (`true`/`false`) per line. Only the six bracket characters `( ) [ ] { }` are counted; every other byte is ignored. A line is `true` iff every bracket opened on the line is closed later on the same line in reverse opening order (the empty string is balanced). Handles CRLF, missing trailing newline, empty files, lines with only non-bracket characters, up to 500k lines / 12 MB / 1 MB lines / 10800-deep nesting.

## How to run

```bash
node main.ts
```

The grader runs it once per test case: it reads the single input file from `process.env.MAKEFUN_INPUT_DIR` or `/input` and writes one `<basename>.out` verdict file to `process.env.MAKEFUN_OUTPUT_DIR` or `/output` (created if needed).

Local test:

```bash
mkdir -p /tmp/in /tmp/out
printf '()[]{}\n([)]\n' > /tmp/in/case.txt
MAKEFUN_INPUT_DIR=/tmp/in MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/case.txt.out
```
