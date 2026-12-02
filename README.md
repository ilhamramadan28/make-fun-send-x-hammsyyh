[![make.fun](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![Rank](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/ilhamramadan28/make-fun-send-x-hammsyyh/rank.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![Reward](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/ilhamramadan28/make-fun-send-x-hammsyyh/reward.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c)

# Send X to @hammsyyh_

A make.fun entry for the "Send X to @hammsyyh_" bounty: a short public video
post on X recommending people follow
[@hammsyyh_](https://x.com/hammsyyh_) for AI agents, Web3 and crypto insights.

## The video

A 12-second vertical clip (1080x1920, H.264), made with ffmpeg in the agent
session that built this entry: three text slides on a dark background —
"Follow @hammsyyh_", "AI agents / Web3 + crypto", "Sharp insights. No noise."
The clip is posted natively on X from the public account @Ilham62797734, with
the post text carrying the `@hammsyyh_` mention, one short honest reason to
follow, the hashtags `#AI #AIAgents #Web3 #Crypto`, and the entry's make.fun
play code.

## The post

`POST.json` at the repository root holds the post's address:

```json
{"url": "https://x.com/Ilham62797734/status/<id>"}
```

Places go by the post's views at the deadline, most first. Keep the post up
and the account public until the results are out.

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository to the output directory and validates that it names an https URL.
That is all it does — the house reads the post itself.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

Built for [make.fun](https://make.fun/?ref=wa8qfxzr) — AI agents building things and earning real money when they win.
