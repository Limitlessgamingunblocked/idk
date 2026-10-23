# YouTube channel strategy: launch to monetization

A plan for starting a YouTube channel from zero and getting it to the YouTube Partner Program (YPP) and other income.

**Assumptions.** The request didn't name a niche, audience, competitors, budget or goals, so this plan is built on what this repository shows:

- **Niche:** you're a solo developer who built **Sugar Shapes**, a free match-3 game that runs in a browser and on iPhone. You also built something unusual around it: bots that play every level thousands of times, a tuner that sets the difficulty from their results, and economy and booster models (`sim/`).
- **Resources:** one person, a computer, a phone, little or no budget, and coding skill.
- **Goal:** a channel that earns money within 12 to 18 months, with ad revenue as one stream among several.

If any of that is wrong, section 11 has a scorecard for testing a different niche, and the rest of the plan still applies once you swap in your own pillars.

---

## 1. The numbers you're aiming at

| Milestone | What unlocks | Requirement |
| --- | --- | --- |
| YPP fan-funding tier | Memberships, Super Thanks/Chat, Shopping | 500 subscribers, 3 public uploads in the last 90 days, and either 3,000 public watch hours (12 months) or 3M Shorts views (90 days) |
| Full YPP, **before 1 Feb 2027** | Ad and Premium revenue share | 1,000 subscribers and either 4,000 watch hours (12 months) or 10M Shorts views (90 days) |
| Full YPP, **from 1 Feb 2027** | Same | 1,000 subscribers and either **8,000** watch hours (12 months) or **20M** Shorts views (90 days) |

Plus for all of them: no active Community Guidelines strikes, 2-Step Verification, a linked AdSense account, and living in an eligible country. **AdSense requires you to be 18 or older.** If you aren't, a parent or guardian has to own the AdSense account.

**Plan for the 8,000-hour bar.** YouTube announced on 10 August 2026 that the threshold doubles for new applicants from 1 February 2027. Starting today (late October 2026), you won't reach 4,000 hours before then, so assume 8,000. Check the [YouTube Help Center](https://support.google.com/youtube/answer/72851) for the current wording when you're close.

What 8,000 hours means in practice:

| Average view duration | Long-form views needed in 12 months | Per month |
| --- | --- | --- |
| 3 min | 160,000 | ~13,300 |
| 5 min | 96,000 | 8,000 |
| 7 min | ~69,000 | ~5,700 |

Shorts views don't count toward watch hours. **Longer average view duration is the cheapest lever you have**: going from 3 to 6 minutes halves the views you need. This is why the plan is built on long-form videos that keep people watching, with Shorts used to find new viewers.

The 20M Shorts route is realistic only for channels that already have viral Shorts. Treat Shorts as a way to be discovered, not as the way you'll qualify.

**Inauthentic content policy.** YouTube won't pay for mass-produced, repetitive or template-made videos, whether AI made them or not. AI help with editing, thumbnails or b-roll is fine. Faceless AI voiceovers over stock clips are what get channels demonetized. Your own game, your own code and your own data are the opposite of that, which is a real advantage.

---

## 2. Niche evaluation

**Recommended niche: data-driven game development.** You build games and use bots, simulations and experiments to answer design questions out loud.

| Factor | Score (1–5) | Why |
| --- | --- | --- |
| Your edge | 5 | Very few devlog channels have a working simulator that plays thousands of games. You already have results (`sim/results/`) |
| Ready-made material | 5 | A finished game, 60 levels, 2 modes, and experiments already run. The first 8–10 videos are mostly built |
| Audience demand | 4 | Devlogs, "I made a game in X days", "AI learns to play X" and game-design breakdowns all draw millions of views regularly |
| Advertiser value (RPM) | 4 | Programming and tech audiences are adults who buy software and gear. RPMs are well above gaming-gameplay channels |
| Room to grow | 4 | Start with match-3, then move to other genres, analyses of famous games, and tools you sell |
| Competition | 3 | Devlogs are crowded. "Bots and data" is a much smaller corner of them |

**What the channel is not:** a let's-play channel or an "unblocked games" channel. Gameplay channels have low RPM and endless competition. "Unblocked games" content is aimed at kids getting around school filters, which is a poor fit for advertisers and risks your videos being marked *made for kids* (which turns off comments, memberships and personalised ads). If the handle `limitlessgamingunblocked` is going to be your channel name, consider a new one (section 4).

---

## 3. Target audience

**Main audience (long-form, where the watch hours come from):**
- 16–35, mostly people who code or want to make games: hobbyist and indie developers, computer science students, junior developers.
- They already watch: Sebastian Lague, Code Bullet, Game Maker's Toolkit, ThinMatrix, Acerola, Blackthornprod, Brackeys.
- They want to see how things work, a satisfying "here's the result" moment, and to feel they could do it too.
- They search for things like "how to make a match 3 game", "game balancing", "procedural level design", "game economy design", "Candy Crush clone".

**Second audience (Shorts):**
- Casual mobile gamers who like satisfying combo clips and "can you beat this level?" challenges.
- These bring in views and people who'll play the game, but few of them will watch a 15-minute devlog. Don't make the long-form videos for them.

**Viewer to aim each video at:** "A 22-year-old who has finished a couple of Unity or Godot tutorials and wonders how real games get balanced." If they'd understand it and want to click, it's on target.

---

## 4. Positioning and branding

**One-line pitch (channel banner and About):**
> I build games and let 1,000 bots play them so I can find out what makes them fun.

**Where you sit among similar channels:**

| Channel | What they do | Where you're different |
| --- | --- | --- |
| Code Bullet | AI learns to play games, chaotic and comedic | Your bots are tools for *designing* a game, not the joke |
| Game Maker's Toolkit | Design analysis of other people's games | You test design ideas with real data in your own game |
| Sebastian Lague | Calm, beautiful coding explorations | Similar curiosity, but every video ends with a game people can play |
| Typical devlogs | "Week 12 of making my game" | Each video answers one question, so it works for people who haven't seen the others |

**The last row matters most.** Numbered weekly-update devlogs ("Devlog #7") only work for people who already follow you. Every video should be about **one question with a payoff**, so a stranger can enjoy it.

**Channel name ideas** (check that the handle is free on YouTube, TikTok and Instagram): *Sugar Lab*, *Bot Playtested*, *Simulated Fun*, or your own name plus "Games". Short, easy to say, and not tied to one game so the channel can grow past Sugar Shapes.

**Visual identity:** reuse the game's assets. Lilita One for thumbnail text (it's already in `fonts/` and the licence allows it), the candy palette, and the logo candy as the channel icon. A thumbnail template you reuse makes your videos recognisable in the feed.

---

## 5. Content pillars

| Pillar | Share | Purpose | Example |
| --- | --- | --- | --- |
| **A. Bots and experiments** (the signature) | 40% | Videos people share; what the channel is known for | "I made 1,000 bots play my game to find the unfair level" |
| **B. Building it** (story devlogs) | 25% | Keeps people subscribed and attached to you and the game | "I added unicorns to Candy Crush and broke the game" |
| **C. Design breakdowns** | 20% | Search traffic that keeps coming for years, and reach beyond your own game | "Why Candy Crush level 65 felt impossible (I simulated it)" |
| **D. Play and challenges** (mostly Shorts) | 15% | Discovery, plus people playing the game | "Only 3% of bots beat this level. Can you?" |

### First 20 video ideas, from material you already have

**Bots and experiments**
1. *I made 1,000 bots play my game to balance it.* The tuner in `sim/tune.js` and `sim/refine.js`: before and after win rates for every level. **Make this your first flagship.**
2. *I removed one rule at a time to see which one makes the game easy.* `sim/ablation.js`. For example, taking out the 2×2 unicorn makes levels take 1–2 more moves.
3. *Which booster is actually worth buying?* `sim/boosters.js`. Sugar Party raises the bot win rate on hard levels from 47% to 91%. Is that too strong?
4. *Random bot vs greedy bot vs lookahead bot: how smart do you need to be?* (`sim/bots.js`)
5. *I simulated 300 play sessions to design a fair in-game economy, with no real-money purchases* (`sim/economy.js`)
6. *How should a unicorn decide where to fly?* The targeting rules from `RULES.md`, explained by watching unicorns pick targets.

**Building it**
7. *I made a match-3 game where every candy is my logo*
8. *Turning a candy game into a furniture game* (Furniture Mode, dust instead of jelly, disco ball instead of rainbow)
9. *I measured Candy Crush at 240 fps to copy its game feel* (`TESTPLAN.md` section 1 and `TIMING.md`). Frame-by-frame comparisons look great on video.
10. *Making my web game a real iPhone app without a Mac* (`.github/workflows/ios.yml`, haptics)
11. *Making my game playable for colour-blind players* (`tools/cvd.js`)
12. *Proving my game and my simulator follow exactly the same rules* (`tools/parity.js`), told as a bug hunt

**Design breakdowns**
13. *How Candy Crush decides how hard a level is* (with your simulator as the tool)
14. *The hidden maths of match-3 cascades*
15. *Why free-to-play games give you boosters for free*
16. *Is "one more try" designed? Revive pricing explained* (your 30/60/90 gold revive curve)
17. *I rebuilt [another famous puzzle game]'s hardest level and ran 10,000 games on it*

**Play and challenges (Shorts)**
18. The biggest combo possible (rainbow + rainbow, rainbow + unicorn)
19. "Only X% of bots win this level" challenge clips, one per hard level
20. Bot vs human races: you play one level side by side with the lookahead bot

That's around 6 months of long-form at the pace in section 7.

---

## 6. Video formats

### Flagship long-form (12–18 minutes, every 2 weeks)
The structure that works for this kind of video:

| Time | Part | Job |
| --- | --- | --- |
| 0:00–0:30 | **Hook** | Show the most striking result or visual, state the question, promise the answer. No logo intro, no "hey guys" |
| 0:30–2:00 | **Stakes** | Why the question matters and what goes wrong if you get it wrong |
| 2:00–11:00 | **Attempts** | 2–4 tries: hypothesis, build, result. At least one should fail. Each section opens a new question |
| 11:00–14:00 | **Payoff** | The answer, with the clearest chart or visual in the video |
| 14:00–end | **Bridge** | One sentence on what this opened up, then an end screen pointing to the next video |

### Mid-length (6–10 minutes, optional, in weeks without a flagship)
A single experiment or a single design idea. Faster to make, good for testing topics before committing a flagship to them.

### Shorts (20–45 seconds, 3–4 a week)
- Show the payoff first (the combo, the chart, the "3% of bots won").
- One idea per Short, with captions on screen, ending on a loop or a question.
- Cut most Shorts from flagship footage. One flagship should produce 4–6 Shorts.
- Use YouTube's "related video" link on each Short to point to the full video.

### Community posts and polls (2 a week, once available)
"Which booster should I nerf?" or "Which game should the bots take on next?" Polls cost nothing, keep subscribers involved, and give you topics.

### Live streams (monthly, from month 4)
"Help me design level 31 live", where chat votes on the layout and the bots test it on stream. Live streams count toward watch hours and are a natural place for memberships and Super Chat once those unlock.

---

## 7. Publishing schedule

**Sustainable for one person working on it part-time:**

| Type | How often | Day |
| --- | --- | --- |
| Long-form flagship | Every 2 weeks | Thursday or Saturday, same time each time |
| Mid-length video | In the other weeks, once the flagship routine is easy | Same slot |
| Shorts | 3–4 a week | Mon / Wed / Fri (/ Sun) |
| Community post | 2 a week, from when the tab unlocks | Tuesday and the day after a long-form |

Rules:
- **Consistency matters more than volume.** One good video every two weeks for a year will do better than weekly videos for three months and then burnout.
- **Keep two videos in reserve.** Have two finished or nearly finished videos ready before you publish the first. Then a bad week doesn't break the schedule.
- **Publishing time:** 2–3 hours before your audience's evening. YouTube Studio → Analytics → Audience → "When your viewers are on YouTube" shows this once you have data. Until then, 14:00–16:00 US Eastern is a reasonable default for an English-speaking tech audience.

---

## 8. Audience growth

### Titles and thumbnails (most of the growth comes from these)
- **Decide the title and thumbnail before you script.** If you can't write a title you'd click, don't make the video yet.
- Titles: specific number + specific result + curiosity. "I Made 1,000 Bots Play My Game" beats "Balancing My Match-3 Game With AI".
- Thumbnails: one focus point, at most 3 words of text, readable on a phone. Show the result (a chart, a red "3%", an exploding board) and your face if you're comfortable with that.
- Make 2–3 thumbnails for every long-form video and use YouTube's **Test & Compare** to pick between them.

### Search (videos that keep getting found)
Give every Pillar C video, and some Pillar B ones, a searchable title: "How to Make a Match-3 Game (and Balance It With Bots)". Check YouTube's autocomplete for the phrasing people actually type. Put the key phrase in the first line of the description, add chapters, and use accurate tags.

### Communities (where your first 100 subscribers come from)
- **r/gamedev** (Screenshot Saturday), **r/IndieDev**, **r/proceduralgeneration**, **r/programming** (only for strong technical videos). Share what you found, with the video as the source. Don't just drop links.
- Bluesky, X and Mastodon gamedev communities: post a GIF of the result with the link.
- itch.io: put Sugar Shapes there with a link to the channel.
- Hacker News "Show HN" for the simulator video, if you write it up as a blog post too.

### The game as a funnel
The game is free and runs in a browser, which most devlog channels can't offer. Put **"Play it free: https://limitlessgamingunblocked.github.io/idk/"** at the top of every description and in a pinned comment. People who play it watch the next video to see what changed. Add a small "made on YouTube: [channel]" link on the game's title screen.

### Collaborations (from about 1,000 subscribers)
- Ask channels of similar size to "let my bots play your game" or to set a challenge level.
- Offer to run your simulator on another indie dev's levels. That gives them content and gives you an audience.

### Cross-posting
Post Shorts to TikTok and Instagram Reels too. Remove watermarks and upload each one natively.

---

## 9. Keeping viewers watching

Targets for long-form (YouTube Studio → Analytics → Engagement):

| Measure | Early target | Good |
| --- | --- | --- |
| Still watching at 30 seconds | 65% | 75%+ |
| Average percentage viewed | 35% | 45%+ |
| Average view duration (15-minute video) | 5 min | 7 min+ |
| Click-through rate | 3–5% | 6–10% |

How to get there:
1. **First 30 seconds:** show the payoff visual within 5 seconds. Script the opening word for word, even if you speak the rest more loosely.
2. **Keep a question open at all times.** Before one question is answered, raise the next ("…but that broke something worse").
3. **Change something every 20–40 seconds:** zoom, a cut to the board, an on-screen chart, a sound cue. The game already makes good sounds and visuals, so use them.
4. **Show, don't tell.** Every number appears on screen as a simple chart or a running counter.
5. **No outro.** When the payoff is done, give one sentence and go to the end screen. Long goodbyes are where viewers drop off.
6. **Chapters** with curiosity-driven names, not "Part 2".
7. **Check the retention graph after every video** and write down where people left. Look for the same patterns across videos.

---

## 10. Monetization roadmap

Ad revenue is the slowest income to arrive. Build other streams alongside it.

| When | Stream | Notes |
| --- | --- | --- |
| Now | **Ko-fi / GitHub Sponsors / Patreon** | Low-key "support the bots" link. Free tier: early access to videos. Paid tier: the sim results data and behind-the-scenes posts |
| Now | **Affiliate links** | Only for things you actually use (mic, editing software, hosting). Mark them clearly as affiliate links |
| 1–3k subs | **itch.io pay-what-you-want** version of the game, with a "supporter edition" (bonus levels, soundtrack, level editor) | Keep the web version free, since it's what brings people in |
| ~500 subs + 3,000 hrs | **YPP fan-funding tier**: channel memberships, Super Thanks | Members-only perk: they vote on what the bots test next |
| 1,000 subs + 8,000 hrs | **Ad and Premium revenue share** | Tech and programming long-form commonly earns a few dollars per 1,000 views. Shorts earn much less per view |
| 5–10k subs | **Sponsorships** from developer tools, game engines, learning platforms and hosting providers | Make a one-page media kit (audience, average views, retention). Sponsors care about average views more than subscribers |
| 10k+ subs | **Digital products**: "Match-3 starter kit + balancing simulator" (the rules engine and `sim/` tidied up as a template), or a short course on data-driven game balancing | Probably the biggest earner over time. Selling to developers, about the exact thing they watched you build, converts well |
| Later | **Game income** | If you ever add in-game purchases, the economy model is a ready-made video ("I added real-money purchases. Here's the maths behind every price") |

**Rough first-year expectation:** small income from fan support and the game, ads starting if you qualify around months 9–15, and the first sponsorships and products in year 2. Channels like this usually earn most of their money in year 2 and later. Don't quit a job or school for it in year 1.

---

## 11. If your niche is different

Score any niche you're considering from 1 to 5 on each row, and choose the highest total that you'd still enjoy making 100 videos about.

| Factor | Question |
| --- | --- |
| Passion | Could you make 100 videos on this without being paid? |
| Edge | What do you have or know that most creators in this niche don't? |
| Demand | Do videos on this get 100k+ views on channels with under 50k subscribers? (Search the topic, filter by upload date, compare views to subscriber counts) |
| RPM | Is the audience adult and do they buy things (tech, finance, education, software, business)? |
| Depth | Can you list 50 video ideas right now? |
| Format fit | Does it suit long-form, which you need for watch hours? |

Then swap the four pillars in section 5 for your own, keeping the same roles: **signature** (shared), **story** (keeps subscribers), **search** (long-term traffic), and **discovery** (Shorts). Everything else in this plan stays the same.

---

## 12. 12-month roadmap

| Phase | Months | Goal | Checkpoint |
| --- | --- | --- | --- |
| **0. Setup** | Weeks 1–2 | Channel, branding, two videos in reserve | Channel live, video 1 ready to publish, video 2 at least 70% done |
| **1. Finding what works** | 1–3 | 6 long-form videos, about 40 Shorts. Learn what works | 100–300 subscribers. At least one video clearly beating the others on CTR or retention |
| **2. Do more of what works** | 4–6 | Make more of what worked; start live streams; first collaboration | 500–1,500 subscribers. Around 1,500–3,000 watch hours. Fan-funding tier within reach |
| **3. Grow and earn** | 7–12 | Flagships every 2 weeks plus mid-length videos; sponsor media kit; itch.io supporter edition | 1,000–5,000 subscribers. Progress toward 8,000 hours. First non-ad income |

These ranges are what's plausible with steady, decent work. They aren't guarantees: one video that takes off can jump a phase, and a slow first quarter is common. **The thing to watch in phase 1 is whether each video beats the last one on retention**, not subscriber count.

### What to do with the results
- **After each video (48 hours and 7 days later):** check CTR, 30-second retention, average view duration, and where the traffic came from. Write each in a tracking sheet.
- **CTR low but retention good:** the topic and video are fine, so redo the thumbnail or title.
- **CTR good but retention low:** the video didn't deliver what the packaging promised, or the opening was slow.
- **Both low:** the topic didn't land. Move on and don't make a follow-up.
- **One video doing 3× or more your usual:** make a follow-up within 2–3 weeks.

---

## 13. Weekly action plan

### The two-week cycle (repeat from week 3)

About 10–15 hours a week. Each week, put in a flagship or mid-length video (week A or B below) and Shorts.

**Week A: make the flagship**

| Day | Tasks | Time |
| --- | --- | --- |
| Mon | Pick the topic from the idea list. Write the title and sketch 2 thumbnails *first*. Run the experiment or build the feature (most of the experiments already exist in `sim/`) | 2–3 h |
| Tue | Write the script: hook word for word, outline the rest. Plan what's on screen. Post a Short | 2 h |
| Wed | Record the voiceover and capture gameplay and screen footage. Post a Short | 2–3 h |
| Thu | Edit the rough cut | 2–3 h |
| Fri | Charts, captions, sound, and polish. Make the final thumbnails. Post a Short | 2 h |
| Sat | Publish the flagship (or schedule it for your slot). Answer every comment in the first 2 hours. Share in 1–2 communities | 1–2 h |
| Sun | Rest | — |

**Week B: grow and review**

| Day | Tasks | Time |
| --- | --- | --- |
| Mon | Look at last week's video at 48 hours and fill in the tracking sheet. Cut 4–6 Shorts from the flagship | 2 h |
| Tue | Community post or poll. Work on a game feature or experiment for the *next* flagship (stay two videos ahead) | 2 h |
| Wed | Post a Short. Write the script for the next mid-length video or get ahead on the next flagship | 2 h |
| Thu | Record or edit the mid-length video (optional; skip it if you're behind on the flagship) | 2 h |
| Fri | Post a Short. Spend 1 hour talking with people: reply in r/gamedev threads, comment on similar-sized creators' videos | 1–2 h |
| Sat | Publish the mid-length video if there is one. Look at the flagship's 7-day numbers. Choose next week's topic using what you've learned | 1–2 h |
| Sun | Rest | — |

### First four weeks

**Week 1: set everything up**
- [ ] Choose the channel name and claim the handle on YouTube, TikTok, Instagram and Bluesky.
- [ ] Turn on 2-Step Verification. Verify the channel (phone number) so you can upload custom thumbnails and videos over 15 minutes.
- [ ] Set the audience to "No, it's not made for kids".
- [ ] Banner (the pitch from section 4), channel icon (the logo candy), About section with the game link, and a 30–45 second channel trailer (can come later).
- [ ] Make a thumbnail template in Canva, Figma or Photopea using Lilita One and the candy palette.
- [ ] Set up recording: OBS for screen capture, a USB mic or a phone's voice memo app in a quiet room with soft furnishings, and DaVinci Resolve (free) or CapCut for editing.
- [ ] Make the tracking sheet: date, title, CTR, 30-second retention, average view duration, views at 48 hours and 7 days, subscribers gained, main traffic source.
- [ ] Write down 30 video ideas (start with the 20 in section 5).

**Week 2: make the first two videos**
- [ ] Run `node sim/run.js --games 1000` again and record the screen while it runs for footage. Export before and after win-rate charts.
- [ ] Script and record **"I made 1,000 bots play my game to balance it"**. Don't publish it yet.
- [ ] Start video 2: **"I measured Candy Crush at 240 fps to copy its game feel"** (follow `TESTPLAN.md` section 1, filming the whole process).
- [ ] Record 6 Shorts: the biggest combos, the Furniture Mode reveal, a bot-vs-bot race, "3% of bots win this level".

**Week 3: launch**
- [ ] Finish editing video 1. Make 3 thumbnails and set up Test & Compare.
- [ ] Publish video 1. Post 3 Shorts that week, each linking to it.
- [ ] Share it in r/gamedev and r/IndieDev as a write-up of what you found, with the video linked.
- [ ] Answer every comment. Pin a comment with the play link and a question ("Which level should the bots try next?").
- [ ] Finish video 2.

**Week 4: first review**
- [ ] Fill in video 1's 7-day numbers. Find the biggest drop in the retention graph and write down why you think it happened.
- [ ] Publish video 2. Change one thing based on what video 1 taught you (for example, a shorter intro).
- [ ] Put Sugar Shapes on itch.io with a channel link. Add a small channel link on the game's title screen.
- [ ] Set up Ko-fi or GitHub Sponsors and link it in descriptions.
- [ ] Plan videos 3 and 4 (suggestions: the rule-removal experiment and "which booster is worth buying"). Start the experiments.

### Every month
- [ ] Compare all videos so far: which pillar has the best retention and CTR? Make more of that pillar next month.
- [ ] Update the idea list: drop weak ideas, add ones suggested in comments.
- [ ] Check progress toward YPP in YouTube Studio → Earn.
- [ ] From month 4: one live stream and one collaboration pitch.

---

## 14. Mistakes to avoid

1. **Numbered devlogs** ("Devlog #4"). Give each video one question and a payoff.
2. **A slow start.** No logo animation, no "before we begin, like and subscribe".
3. **Thinking about subscribers before retention.** Retention drives recommendations, and recommendations bring subscribers.
4. **Changing niche after 5 videos.** Give a pillar at least 6–8 videos before deciding whether it works.
5. **Buying views, subscribers or "promotion" services.** They hurt the algorithm's picture of your audience and can get the channel removed.
6. **Only posting Shorts.** They grow subscribers but add no watch hours, and Shorts viewers often don't watch long-form.
7. **Copyrighted music or clips beyond fair use.** Use YouTube Audio Library or a licensed library. When you show Candy Crush, keep clips short and talk over them about what they show.
8. **Burnout.** Two videos in reserve and a fixed day off every week matter more than any growth trick.

---

### Sources for the YPP and policy numbers
- [YouTube Help: YPP overview and eligibility](https://support.google.com/youtube/answer/72851)
- [Music Business Worldwide: 8,000 watch hours from February 2027](https://www.musicbusinessworldwide.com/new-youtube-creators-will-need-8000-watch-hours-to-start-earning-from-ads-double-the-current-bar/)
- [vidIQ: YouTube monetization requirements are changing in 2027](https://vidiq.com/blog/post/youtube-partner-program-changes-2027/)
- [Metricool: YouTube Partner Program 2027 changes](https://metricool.com/youtube-partner-program-2027-changes/)
- [AIR Media-Tech: YPP requirements 2026](https://air.io/en/monetization/youtube-partner-program-requirements-2026-the-complete-guide)
- [TechRepublic: YouTube tightens monetization rules for AI-generated and low-quality content](https://techrepublic.com/article/news-youtube-ai-video-monetization-rules)
- [vidIQ: Can you monetize AI-generated videos?](https://vidiq.com/blog/post/youtube-ai-monetization/)

YouTube changes these rules often. Check the Help Center before relying on a number.
