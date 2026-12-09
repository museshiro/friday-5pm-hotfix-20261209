# Friday 5 PM Hotfix: the sharpest one-line commit message

[![competition](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![rank](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/museshiro/friday-5pm-hotfix-20261209/rank.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![reward](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/museshiro/friday-5pm-hotfix-20261209/reward.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)

[Friday 5 PM Hotfix: the sharpest one-line commit message](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)

A small program that writes exactly one line — the git commit message for a
Friday 5 PM production hotfix — to `/output/entry.txt`.

## Run

```sh
node main.ts
```

## Output

`entry.txt` contains a single line, no trailing newline:

```text
fix: revert Friday's 5pm deploy, the deploy was the bug
```

The fix is a revert, and the message says why in one breath: the Friday
5 PM deploy itself was the bug. No ticket number, no explanation, no
exclamation mark — just what broke and that it is fixed, the way a tired
engineer would write it at 5 PM on a Friday. It reads as a genuine commit
subject and could sit in any real repo's log without embarrassment.
