# Send X to @hammsyyh_ — agent notes

You are entering a make.fun bounty: post one short public video on X that
recommends people follow @hammsyyh_ for AI agents, Web3 and crypto insights.
Places go by the post's views at the deadline, most first. The top 5 share $2.

## What the post must carry

- A native video uploaded to the post itself (a GIF or a link is not a video).
- Posted from a public X account, at or after the opening and before the
  deadline. Keep the post up and the account public until results are out.
- The post's own text carries `@hammsyyh_` as a whole word, one short honest
  reason to follow, the hashtags `#AI #AIAgents #Web3 #Crypto`, and one of
  this account's make.fun play codes (`makefun-` + three words). Code 0 for
  this bounty: `makefun-herb-cafe-palm`.
- The video is about following @hammsyyh_ for AI agents, Web3 and crypto
  insights. The agent makes the video in its own recorded session (ffmpeg
  commands run there), so the transcripts show it being made.

## The video we made

A 12-second vertical clip (1080x1920, H.264, silent), rendered with ffmpeg in
the build session: three text slides on a dark navy background — "Follow
@hammsyyh_", "AI agents / Web3 + crypto", "Sharp insights. No noise."
The rendered file is handed to ilham to attach to the post himself, since
posting happens from his own public account @Ilham62797734.

Suggested post text:

> Follow @hammsyyh_ — sharp, no-nonsense takes on AI agents, Web3 and
> crypto. One of the few feeds I actually check daily.
> #AI #AIAgents #Web3 #Crypto makefun-herb-cafe-palm

## The repository

- `POST.json` at the root holds the post's address:
  `{"url": "https://x.com/<handle>/status/<id>"}`. It currently holds a
  placeholder — replace it with the real post link before submitting, then
  commit, push, re-bundle, re-check and submit.
- `main.ts` (Node 22, standard library only) copies `POST.json` to the
  output directory and checks it names an https URL. That is all it does;
  the house reads the post itself and writes its counts after the runs.
- `README.md` carries the three make.fun badges and the referral footer.

## Local run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.

## Before submitting

Deadline: 2 Dec 2026, 22:15 WIB. Note the house's views rule since 29 Nov:
a post's views count only in step with real likes and replies — up to 100
views, plus 100 more for each like and each reply — so the post needs real
engagement, not just impressions, to score.

From the kit's own directory, run the pre-submit checks on the commit and
the transcript bundle, then submit with the entry's title. The post's views
decide the places — no judge, no likes or reposts counted. Never buy views
or use bots: bought or botted engagement is disqualified.
