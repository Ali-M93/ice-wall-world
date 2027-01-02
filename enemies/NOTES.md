# القريتين الأعداء — 2026-12-23
طلب علي: تجربة مستقلة، القريتين أعداء، أو قرية وحدة تعتبر الثانية عدو. الصفحة: https://claude.ai/artifact/7ffAMWgWijwKjNv7k9XDvx (slug 35fc9ce9-825c-4d4a-a40e-8ed386cfc7f9). فولدر منفصل، ما يلمس `life/`.

- Copied from `life/` at stage 20. `sim.js` adds `ENMITY` (0 none, 1 both, 2 only village 0 hates village 1), `hate[a][b]`, 22 senses (308-329) and 3 outputs (49 attack, 50 hold out a hand, 51 give in). With ENMITY 0 it is the old world.
- Given by us: the hate itself; in teaching, harm to an enemy feels good, being near one who hates you is frightening, an enemy's death is not grieved. Grown people only are struck; nobody inside a whole house. Walls stop enemies.
- Taught alone, so the rest of the mind is unchanged: `ONLY=308-329 NEWOUT=49 LR=3e-3 node rl.js 42 60 out.json ../life/stock/stage20_s32.json`. In teaching a few people are now and then set down near the enemy village (a raid is rare); on the page nobody is.
- First try (blow .07 a second, peace as soon as both hands were out): no killings, 8 handshakes a land by chance. Now blow .16 and 4 seconds of holding out.
- `taught_e1.json`, lesson 30 was on the first page (`old/e1`); lesson 60 was no better.
- Exam: `node exam.js taught_e1.json 30 20 24 '{"ENMITY":2}'` (`"calm":1` ties their hands).

| 20 unseen lands, year 24, per land | alive | killed | gave in | pieces torn | food stolen | lands where a village ended | peace |
|---|---|---|---|---|---|---|---|
| both enemies, lesson 30 | 85 | 1.1 | 12.6 | 126 | 13.4 | 1 of 20 | 0 |
| both enemies, lesson 60 | 82 | 1.4 | 13.8 | 134 | 11.5 | 3 of 20 | 0 |
| only the red one hates | 87 | .9 | 11.2 | 104 | 10.6 | 2 of 20 | 0 |
| same minds, hands tied (`calm`) | 90 | 0 | 0 | 0 | 12.4 | 3 of 20 | 0 |
| stage 20 minds, never taught enmity | 94 | .2 | 3 | 38 | 7.1 | 2 of 20 | 0 |

- Learned: time spent within 14 m of an enemy village .8% -> 5%, four times the surrenders, three times the pieces torn. 15 of 20 lands saw fighting, 7 a killing. Most who are beaten give in.
- Not shown: stealing is no higher than with hands tied, walls (9.7) no higher than before, so no fortifying. Nobody has made peace: the hand was never held out long enough by both.
- 85 alive against 90 and 94: a small cost, within what lands differ by.

# Armies (e2) — 2026-12-23
Ali: he expected a war with an army, and found only single enemies. The page before is `old/e1`.
- Rules Ali asked for: the king leads the army; it gathers in the village, marches together and goes home; he can flee; a king killed in war loses his land to the king who won (ordinary death is still inherited).
- Given by us: a call heard by the village and those that obey it (`MUSTER`, `CAMPAIGN`, `BREATH`), a shield but no work for a soldier, cover from three fellows beside one, a village that falls when soldiers stronger than 1.5 times its defenders hold its middle for 12 s (at least two of them). Strength is weapon x health x food and water x skill, and walls count for the defence, so knowledge can beat numbers. The hungry and thirsty hit half as hard, then go home. The beaten keep their people, skills and half of their goods, and are free after two years.
- Theirs: to call, to march, to flee, to answer (outputs 52-55), whom to strike.
- Reward alone did not teach following in 10 lessons. An example did (`GOAL=war SHOW=4 ONLY=330-343 LR=4e-3`): walk to the gathering place, then behind the king; the king towards the enemy. Said on the page. 20 more lessons by reward (`NEWOUT=49 ONLY=308-343 LR=1e-3`) gave no larger armies, so they are not used.
- Calls must be a commitment: while the call and the oath lasted only as long as the output, calls were 6 s long and 45% of people were idle soldiers in peace.
- `taught_e2.json`: 116 = 30 (e1) + 86; 30 is the same people without an army.

| 20 unseen lands, year 24, both enemies | before | with armies |
|---|---|---|
| lands where 5 or more came together to an enemy village | 6 | 13 |
| such sorties a land | 1.7 | 3.6 |
| marches a land / soldiers at the start / arriving with the king | 0 | 4 / 3.6 / 3.1 |
| lands where a village was conquered | - | 14 |
| killed / gave in, a land | .7 / 10 | 1.9 / 17.5 |
| alive | 82 | 65 |

- 1.4 of the 2.1 conquests a land were by 2 or 3 people. No king fled in the exam. Kings killed: .2 a land. War costs a fifth of the people. With `ENMITY: 2`, 8 lands to year 12: one march a land, two lands with a conquest.

## Waiting for the one-village work in `life/` (Ali's ideas, 23 December)
- Trades in families, so that killing a village's farmer or builder is felt; guarding those who matter; choosing targets.
- Borders and farmland: crossing them as a cause of war, land as its prize. The king's tax in return for protection, soldiers' pay.
- Science as a weapon; supplies and planning before a winter war (an army that starves loses); a beaten village that comes back by knowledge.

# Peoples on the new land (e3) — 2026-12-23
Ali: «ممكن هسه نخلي قره متحاربه», then: the one-people page is for new things, this page is for how peoples deal with each other, freely. The page before is `old/e2`.
- `sim.js`, `page.js`, `index.html`, `rl.js` are `life/` stage 29 (branch `claude/living-world`, 084d083) merged with e2. `PEOPLES` 2 or 3 of `START` 16 each, `ONE: false`; everything of the one-people land (ranks, nobles, realm land, fields, trades, law, chest) works per people. `home[c].folk` is the people a village descends from.
- Mind: `taught_e3.json` 328 = `life/stock/stage23_s43.json` with the war columns and rows of `taught_e2.json` put in after input 335 (both grew from the same stage 20 mind, whose cells are unchanged, so they fit). Nothing was taught for e3. 312 = the mind before trades, with e1's.
- Soldiers are steered by the inputs that already mean "my work is there" (`senseWork`), so the taught mind follows them. Guards with a spear always answer a call.
- Hate starts at 0 and is per pair of realms (`anger`): theft, beating, killing, land taken, threat, revolt, and a long common border times the ruler's `ways.war` (`relations`, four times a year). From `ANGER` they are enemies. It fades, and trade, weddings and visits lower it. `ENMITY: 1` is the button "enemies from the start".
- Rulers have two more ways, `war` and `deal`: inherited, tried a little each year, kept if the village did better. `envoy`: a ruler walks to another; talk, trade, alliance (`pact`), wedding of their children, peace (`calm`), threat and tribute, refusal. What comes out depends on both rulers' ways, strength, hunger, losses. This is a rule we wrote, not something learned by the net; the net decides call, march, flee, join, strike.
- A people's ruler does not come under another people's by backing them in passing (it happened in three of the first four lands within a few years and ended the peoples).
- Not done yet: supplies and cold on a campaign, killing farmers or builders on purpose, a page view of what a death cost the village.

| 12 unseen lands (100-111), year 9, two peoples of 16, per land | neighbours | enemies from the start |
|---|---|---|
| alive | 59 | 49 |
| marches / soldiers at the start of one | .9 / 4.2 | 3.2 / 8.6 |
| killed / gave in | 1.9 / 6 | 4.8 / 12 |
| rulers' meetings (trade, talk, alliance, peace, threat) | 4 | few |
| lands with a killing | 8 of 12 | 8 of 8 looked at |

- Occupied land is close to 0: rulers seldom stand long enough on the other's land with more spears. To be looked at next.
- Three peoples, 4 lands (100-103), year 9: 75 alive, 1.8 marches, 5 killed, one alliance a land.

## Land and supplies (e3, second update)
- Occupation was 0 because it needed the king's own spear and 25 s of standing; now his fellows' and allies' spears count and a square takes about 8 s, never within `HEART` of a living village. See the table below.
- An army takes `RATION` fruit each from the chest at the start, and gets hungry 1.6 times as fast off its own land. Chests are mostly empty this early, so most armies leave without food (.3 to .5 fruit a land) and about 25 times a land someone goes home hungry or thirsty (enemies from the start). `w.losses[c]` counts the dead of each village by trade.

| year 8, per land | alive | squares taken | killed |
|---|---|---|---|
| neighbours, lands 100-103 | 55 | 10.8 | 2.8 |
| enemies, lands 100-107 | 52 | 5.4 | 2.2 |

## Knowledge, beliefs and leading by touch (stages 30 and 31 of `life/`, 8e19575, merged)
- The page before is `old/e3`. A led ruler has three more words, `warcall`, `warmarch`, `warhome` (in `lead`); the call goes to the nearest realm that is no ally and makes it an enemy (`order`), waits for daylight, and skips the rest between campaigns. Tapping an enemy is `strike`. Tried with a node script on 3 lands: 6 to 15 soldiers marched and arrived, one enemy king killed. The led one's own matters stand still.
- Two keys stood twice in `C`, and the later one won: `APART` (34, so `leaves` compared with undefined and nobody ever left a trade to others) and `GIFT` (.35, so what fell at the temple counted .35, not 6). Here they are `LEAVE` and `TALENT`; mine that clashed are `SIEGE` and `COOL`. The whole table starved them (the other thread saw it on 8 lands; four had not shown it): lands 100-107, year 6, 49 alive and 89 dead of hunger. With food open to all (`farm`, `herd`, `fish` 0) 55 alive and 50 dead of hunger, so that is what the page has.

## Slower hunger and thirst (stage 32 of `life/`, f0bfb10)
The page before is `old/e4`. Lands 100-107, year 7, per land:

| | enemies, before | enemies, now | neighbours, now |
|---|---|---|---|
| alive | 44 | 58 | 71 |
| soldiers in a march | 8 | 13 | 5 |
| soldiers who went home hungry or thirsty | 32 | 2 | .5 |
| squares taken | 16 | 17 | 12 |
| dead of hunger, all 8 lands | 108 | 48 | 31 |

- Supplies hardly matter now: a campaign is too short to starve. If they should, raise `MARCHHUNGER`.

## Paths, weight, bags, carrying horses (stages 33 and 34 of `life/`, 98fce51)
The page before is `old/e5`. Lands 100-107, year 7: enemies 60 alive (58 before), 34 marched a land in 2.4 marches (about 14 each), 35 dead of hunger over the 8 lands (48); neighbours 71 (71), 34 dead of hunger (31). No slip in a ruler's thinking on 3 lands of 6 years.
- `KEEPS` was used twice in `C` (the wilds' table and how much longer food keeps at home): the table won, so food at home never rotted. Here the second is `LARDER`.
- `marched` in the exam is a mean over lands of everyone who marched, not the size of one march.

## Shops, rent and marked fields (stages 35 and 36 of `life/`, 193c80d)
The page before is `old/e6`. Lands 100-107, year 7, one run a land:

| | enemies, before | enemies, now | neighbours, before | neighbours, now |
|---|---|---|---|---|
| alive | 60 | 67 | 71 | 79 |
| dead of hunger, all 8 lands | 35 | 56 | 34 | 37 |
| marches a land | 2.4 | 2.5 | 1.3 | .6 |
| killed a land | 3.9 | 2.4 | 2.2 | 1.0 |

- Added here: a common field goes to whoever holds the land under it (`fallow`, `w.did.fieldsLost`), so an occupied field feeds the new owner.
- Rulers' ways are nine here (`war`, `deal`, `rent` too): the list in `villages` picks with `w.r() * 9`.
- Shops, step time and frame time: no slower (1.4 ms, 10 ms in the test browser).

## An army one can see (Ali: "I see no army and no organised attack")
The page before is `old/e7`. His pictures were of `life/`, which has no wars; but here too it was a crowd behind a ruler.
- `drill` (places, five times a second at most) and `drilled` (what a soldier does) keep the order: muster beside the village (`rally`), files of 4 behind the ruler, spears first, riders on the wings, up to 3 guards; `line` 17 m from the enemy's middle, `charge` together, `back` together. Who joins, marches and flees is still the mind's. Phases: muster, march, line, charge, back; events `line`, `charge`, `retreat`.
- A wall across the way: `m.breach`, one piece for all, `q.gate` first.
- Why armies did not leave in an ordinary game: the ruler was holding a small child and nobody could take it (`minder`, now up to `LAP` 3 each); a ruler voted out ended the campaign (`standing`); the army of a finished war was stuck (`sides`).
- **World-stopping bug** (on the page since e3): a ruler dying while the army was out left `K` null in `senseWork`. Fixed, and a slip in anybody's senses is now caught and counted in `w.did.slips`.
- Enemies from the start, lands 100-107, year 7: 54 alive (67 before), 9.7 killed a land (2.4), 13 to a march. Neighbours, 4 lands of 14 years: an army of 7 to 13 marched in 3 of 4, first at year 8 to 13.
- Neighbours, 6 lands (100-105) of 20 years: 22 campaigns, at least one on every land (1 to 8), 6 to an army on average, 99 alive. The two lands of the version before that were followed for 16 years had 2 and 4 campaigns of 4 to 6. `BORDER` .9 instead of .5 gave no more of them on two lands, so it stays. What keeps armies small is grown people: about 20 of 100, spread over 3 to 5 villages.

## Beaten villages: seen on the map, and free to turn (Ali: like Kuwait, like Kurdistan)
The page before is `old/e8`.
- The counter of beaten villages left out those whose king was killed; `w.taken` counts both.
- `drawLords`: the winner's flag above the village's own; border posts in both colours.
- Until now only villages founded from a kingdom could break away (`loyalty`, `loyal`); a conquered one could only be strong enough or wait. Now `loyalty` takes the conqueror as king: the first year holds by fear, then hunger, the levy it now pays (`PASSON`), no work, belief, a bold ruler and what the war left (`SORE` of its hate) draw it away. It stands alone or goes to another king, an enemy of the conqueror or an ally of its own.
- A village changes hands at once (`w.realm` in `wars`); before, the same siege could beat it several times in a row.
- Three peoples, lands 100, 101, 103, 16 years: 25 times a village was beaten, 6 times one turned (tax 2, neglect 2, what the war left 2), once to another king, several more were freed when the 2 years were up. No land was decided for good.

## Walls, faster generations, and a ruler who answers (Ali: "the other king should respond, not be stormed unaware")
The page before is `old/e9`. Stage 37 of `life/` (94a2c76) is merged.
- **Walls in war**: an enemy soldier is kept out by the ring; the army tears at one gate or weak piece (`m.breach`, `STOUT`), guards throw stones, people take refuge inside.
- **News** (`news`, `runner`): an army is noticed by anybody awake within `HORN` 24 m, a lookout `LOOKOUT` 32, a guard on a tower `FROMTOP` 45; less when it marches, half by night. Whoever sees it runs to the ruler; only then does the ruler know. A village with an enemy keeps one lookout by the border in daylight. Nobody saw: event `surprise`.
- **Answer** (`answer`): `meet`, `hold`, `wall`, `pay` (the attacker may refuse), `submit`, weighed by ways, nerve, hate, strength and the wall. We gave the choices and the weights; this is not learned. The defending camp is a camp with `def`, `vs`, `plan`; who meets waits until the attacker marches, so they face each other between the villages.
- **Helpers** (`helpers`): villages that obey, a lord, allies, and enemies of the enemy; each ruler answers. Refusing costs an ally the pact, a vassal a fine. "An ally helped" was nearly always 0 because it needed a pact alive on that very day and a throw of the dice, and vassals never counted.
- **Who leads** (`whoLeads`): the ruler, a grown child, a fighter of the village or an allied ruler. `m.king` is the commander, `m.lord` the ruler. A sent commander killed: the army turns back (`headfell`), the land keeps its ruler.
- Event names: `over(why)` pushes `why` as an event name with only `a`; do not reuse such a name (`fallen`) for something else.
- Measure: attacking armies that came to blows, and the other people already stood as an army (`met2.js`: 3 or more soldiers and a camp when the first is within 17 m of the attacker's leader). Lands 200-207, neighbours, 10 years, same lands before (walls only) and after; before, "met" could only be two armies that happened to be out at once.

| | before | after |
|---|---|---|
| lands | 8 | 8 |
| attacks that came to blows | 29 | 11 |
| met by an army | 10 | 9 |
| alive a land | 136 | 166 |
| killed a land | 41 | 22 |
| dead of hunger, all | 50 | 48 |
| slips | 0 | 0 |
| times somebody came to help | 1 | 11 |
| surprises at the line | 0 | 0 |

Wars are fewer than before, probably because a village that defends itself is a harder prey (not tested apart).

## Villages farther apart (stage 38 of `life/`, b8ca280)
The page before is `old/e10`.
- On land 205 villages 19 to 21 m apart fought in the middle of a muster: 6 conquests, 51 killed and no army that marched. Now a new village is 36 m from every other (`sendOff`) or 30 m (`AWAY`). `newVillage` also grows the matrices between villages (hate, calm, pact, foes, camp and the rest); soldiers, scouts and runners are not sent off, and whoever is called up stops trekking.
- The same 8 lands, 10 years: 22 attacks came to blows, 21 met by an army (9 of 11 before this, 10 of 29 before rulers answered). About 20 defenders under arms. Villages beaten: 5 in all, 13 and 26 before. 121 alive and 37 killed a land.

## Walls are solid (stage 39 of `life/`, 083e9e9; Ali: people cross the stone fence)
The page before is `old/e11`. Merged without `byGate`; `w.walls` is now their wall map, the list this page counts for a village's strength is `w.ramps`, and `WALLOFF` is gone.
- An enemy soldier finds no gate open, makes no door, climbs only after 5 x `OVER`, and looks for a way round only when the army is not breaking a standing piece (`ram` in `solid`): then all go at one piece and through the hole.
- 8 lands with a ring round both villages, enemies from the start, 420 s, crossings of a standing piece that is no gate: 853 before, 10 now, none of the 10 by an enemy soldier. Armies still break in: villages beaten 7 times now, 2 before; 1.9 ms a step (1.6).
- Neighbours, lands 200, 201, 202, 206, 10 years: 6 armies marched, 14 before; 143 alive, 106 before. All 6 were met. Four lands, so partly chance.

## Occupation, camps, commanders who learn, and people from the hand (e13)
The page before is `old/e12`. Ali sent pictures of year 32: 91 of 104 grown called up against a village of 10, 133 refusals, 1863 gold "taken", no peace.
- **Army size** (`quota`, `WARSHARE`, `ENOUGH`): 1.5 times the enemy's fighters, at most 60% of the grown to attack and 75% to defend, farmers last. Now 5 to 11 of 40 go against a village of 6.
- **Refusals**: conquered vassals kept the hate of the conquest for good and were asked at every call. Hate cools twice as fast inside a realm, and whoever refused is asked again after a year (`NAY`).
- **Money taken** was right: the same coins change hands again and again, one rich person carried over 500. A third now goes to the ruler (`BOOTY`), and the page says what it counts.
- **Peace** was never tried because a visit to an enemy weighed less than any other matter (`matter`). 3 lands of 14 years: one peace, so still rare.
- **Beasts** eat 7 to 17 people a land in 14 to 20 years without the hand; 271 came from beasts Ali sent.
- **Small villages**: a ruler who sends people off fills a village of theirs under 10 people before founding a new one (`refill`).
- **Grief**: whoever lost many calls no war for up to 3 years; armies turn back at 62% of their men. Land 301, year 14: 151 alive, 34 without it.
- **Occupation**: `over` has no end now, only revolt, a stronger village or the death of the winner's village. The page draws everything of a taken village through `master(c)`; `drawLords` rebuilds what is coloured when it changes.
- **Camps** (`tents`, `campPlace`): 6 pieces of wood outside the village; health, rest and slower hunger there, and nearer to the enemy, who sees it.
- **Commanders** (`ARTS`, `artsOf`, `useArts`, `learnWar`): leanings `tent` and `near`, moved by the result of their own campaigns and picked up by grown children and the closest four men. We gave the choices and the rule; which way each people leans is theirs.
- **Hand**: `drop(w, 'people', x, y, { craft, n })` and `drop(w, 'village', x, y, { under })`; `welcome` in the page gives them names and bodies at once, also while paused. Buttons in four groups.

## Gifts, a wise ruler, planning an attack, and the death of a ruler (e14)
The page before is `old/e13`. Stage 40 of `life/` (2d2102d) is merged.
- **Gifts for war** (`grant`: `warrior`, `general`): a warrior gets the skill of a master, nerve and an iron spear; a general gets leanings to scout, camp and try again, and `p.vet`, which makes rulers likelier to hand over the army (`whoLeads`). Whether they do is the ruler's choice.
- **Wisdom before war** (`weigh`): a wise ruler calls only when 1.25 times as strong and under 20% are hungry; otherwise goes to talk.
- **Planning** (`ARTS`): `scout`, `night`, `weak` (the thinnest unwatched piece of the wall), `again` (back to the camp and one more try). Learned from their own campaigns like `tent`. An army whose scout finds the enemy too strong goes home (`judged`).
- **Death of a ruler of several villages** (`heirs`, `divide`): each village weighs the heir, a claimant or nobody.
- 8 lands, 3 peoples, 16 years (`gift` additions came after this run): 86 scouts sent, 53 reports, 18 armies went home without fighting, 4 second attacks, 175 alive a land, 85 to 254; no slips.
- **Open**: the realm divided once in 8 lands. Rulers seldom die in office with villages under them: most are replaced alive, often several times in a year.

## The ladder: knight, noble, prince; coups; a realm that changes hands (e15)
The page before is `old/e14`.
- **Realm changes hands** (`heirs`, `divide`): also when a ruler who reigned half a year or more is replaced alive, which is how most reigns end. Before: 1 division in 8 lands of 16 years; now 10 in 4 lands of 11 years.
- **Titles** (`p.peer`, `PEER`, `honours`, `esteem`, `deserving`, `ennoble`): deeds are counted (war, work, care), the ruler weighs them by their own ways and affection and walks to do it like any other matter (`title`). At most one grade at a time, half a year apart. Prince only for the ruler's child or whoever governs a village.
- **Rights**: quarterly pay (`stipend`), a field from noble up, up to 2 x grade followers, likelier to govern a village (`name1`) and lead an army (`whoLeads`). **Duties**: sworn to a call (`enlist`), outside the quota; two calls missed while fit and the ruler may take the title. The eldest child inherits and has two years to add one deed.
- **Coup** (`coup`): a noble or prince, by nerve, backing, unpaid pay, hunger and little love for the ruler. We add up arms on both sides with chance; it is not a fight one can watch.
- **Marriage between houses**: rulers of the two villages warm to each other.
- An empty chest does not stop titles, except for a wise ruler. Unpaid nobles hold it against the ruler. With the chest as a gate nobody passed knight in 12 years.
- 4 lands (300, 302, 305, 306), 10 years, without and with titles: alive 506 and 476, killed 311 and 373, coups 0 and 3 (all won). Four lands: no sure difference. 26 raised to noble by the ruler, nobody to prince yet.
- Fixed: two elements shared the id `refused`, so refusals of war showed refusals of the levy.

## Bows at war, no conquest without an army, names that do not pile up (e16)
The page before is `old/e15`. Stages 41 and 42 of `life/` (e23c036) are merged. `p.arts` is now what one knows how to make (the bow); a commander's leanings moved to `p.tactics`, `TACTICS`.
- **Archers** (`marks`, `shoot`, `armOf` 'bow'): whoever has arrows and no spear stands behind the line and keeps 3/4 of the bow's reach; one with a spear fights with it and still shoots when nobody is near. Never at children, the yielded or people indoors. `PIERCE` 4.5; shields, ranks and the ruler's guard soften it.
- Tried before: archers with spears kept back too. Their side lost 10 of 13 (16 lands).
- 20 lands, enemies from the start, 3 years, four bows on one side: 8 won, 8 lost, 4 neither (without bows 7, 8, 5); 36 of 241 killed by arrows. So arrows kill but four archers do not decide a war.
- Left alone, 3 lands of 9 years: found in all three, lost again in two; one arrow death. War with bows is rare unless the art spreads or the hand gives it.
- **Conquest without an army** (seen in Ali's picture): a king killed in any quarrel handed over his village. 8 of 11 neighbour lands had it within 10 years. Now it takes an army in the field (`crown`); otherwise `regicide`: more hate, a new ruler, a cause for war.
- Neighbours, 2 peoples, 12 lands, 10 years, after: an army marched in 11 of 12, 1 to 11 times; every occupation had an army; 107 alive and 32 killed a land. The first cause was border (7), threat (2), theft, a claim to the throne.
- **Names** on the page: one a cell; the one you follow, rulers and commanders first, then the nearest (idea from `bodyworld/`).

## Who sits on the throne, camps that get built, sleep, clothes and iron (e17)
The page before is `old/e16`. Stages 43 and 44 of `life/` (f51e212) are merged: people go home to sleep, and make clothes.
- **Seen by Ali**: a great ruler lost everything while alive, all at once. Cause: whoever had 1.5 times the ruler's backers became the ruler in silence, and the realm could divide on it. 8 lands, 10 years: 105 such changes to someone not of the family, 1 coup won.
- **His rule**: children inherit unless there is a coup or a war; a ruler may hand over willingly, keeps a lesser title and is no enemy of the heir.
- **`seated`, `rival`, `handover`, `abdicate`, `reign`**: after a quarter of a year the throne is held until death, coup, war or handing over. More backers are now a reason for a coup (`rival`), which can fail. On death: the eldest grown child, called home from another village of the people if need be; else the widow or widower keeps it until the child is grown (`w.regent`). From 50 a ruler may hand over to a grown child, or to whoever they think most of; they become elder (`p.elder`), never rise against the heir and stand with them in a coup. Brawls and words do not move a crown. A ruler who marries out stays, the other one comes. `w.thrones[c]` keeps how each reign passed, shown on the page.
- After, 6 lands of 12 years: 19 coups won and 6 failed; 11 changes by backers, all in a first quarter year; 1 willing handover, 1 to a child come of age. Willing handovers are rare: few rulers reach 50.
- A ruler of their own realm is nobody's noble any more; the court section also redrew too seldom, so it could show an old title.
- **Camps**: with 2 peoples and 9 years, 18 of 45 campaigns chose a camp and 7 finished it. Most campaigns end within seconds of the call, and between close villages `campPlace` found nothing in 16 of 42 tries. Now it also looks to the sides and closer, the leaning starts at .75, and a finished camp stands a quarter of a year after. 11 lands: 36 chose one, 18 finished, standing 26 to 486 s.
- **Iron armour** (`mail`, a find: iron and hide, tied): halves blows, slows a little, wears out. Four in armour on one side, 20 lands of 3 years: 4 won, 5 lost, 11 neither (8, 5, 7 without): no advantage seen. Found in 11 of 12 natural lands within 9 years.

## A larger land with ranges and a desert, an open strip, villages taken in (e18)
The page before is `old/e17`.
- **Sizes** (`sized`, `BIG`): the large land has 2.25 times the ground (radius 108 instead of 72) and is the page's default; the small one is unchanged and is what `makeWorld` gives unless `sized(true)` is called. Most people 450 (300 in the small one). The page already drops speed when a frame takes too long, so births do not stop for it.
- **Ranges** (`ranges`, `crag`, `overRange`): two, one in each outer land, with passes. Over rock one moves at a tenth to a third of the pace; `toward` sends whoever is under way to a place through the nearest pass or round the end, and feet turn to the gentler side. Nobody builds on rock. Most ore lies beside the ranges. **Desert**: far from the rivers on the dry side; thirst 1.5 times, hardly any trees, poor soil.
- 6 lands, 6 years, large and small: about the same numbers alive (60 to 112 and 26 to 106), under 0.2% of the time spent on rock.
- **Speed**: faces, closeness and river sight now use `around`. 222 people take 12.6 ms a step here.
- **Strip** (`strips`, `C.STRIP`): squares about halfway between villages of two peoples; no house, shop, store, well or new field. Also no building on ground another people holds (`abroad`). Lands facing each other over it count as neighbours for border quarrels (`NEXTTO`).
- **Taken in** (`annex`, `joined`, `blend`): the ruler of a village held for .3 year or more may send families, name one of them to run it, and run one wall round both if no river lies between. The natives (`p.native`) blend by marriage and time, or rise (`uprise`).
- Large land, 2 peoples, 8 years: with first homes 52 m apart nobody marched in 7 of 8 lands. With 42 m and the border rule over the strip, 3 of 4 had deaths in war. Few houses in the strip (0 to 3, older than it). `annex` was seen only in lands set up for it: taking a village in by itself has not come up yet.
- **Followers of someone who moved away**: 34 of 38 people followed someone who had gone to run another village, so the ruler showed 2 backers and was easy to overthrow. They now follow whom that person answers to. A ruler does not raise the one they overthrew within two years.

## e19: الحاكم يوجّه، والاقتصاد، والرضا، وعلم الحلف
- الحاكم (6 كبار أو أكثر) ما يشتغل بإيده. درجته من الناس والقرى والأبنية الكاملة (`RANKS` صار بيها رقم ثالث، `standsIn`).
- `econ` مرة باليوم لكل قرية: ضريبة، حصص، شراء، أجرة. مفاتيح `ways` الجديدة: `tax` `ration` `buy` `works` `heed`، وتدخل بالتجربة السنوية (`STEERS`)، ودرجة السنة صار بيها `.5 * T.mood`. `T.now` هو اللي انقرر اليوم بعد حساب الجوع والحرب.
- الفلاح بأجرة (`hired`): اللي يحصده وهو شبعان يروح بالسلة (`p.basket`) وينتقل للمخزن (`deliver`). قبلها الناس يحصدون بس من يجوعون، فالمخزن چان دائماً فارغ مهما چانت الضريبة.
- الرضا `T.mood` وأسبابه `T.moodWhy`، والاحتجاج `protest` (الحاكم يرضخ لو يفرّق)، ويدخل بالانقلاب والهجرة.
- الأكل ينباع بين القرى حسب الزايد والحاجة (`envoy`)، لحد 24.
- الولادات: `roomy` تخففها من ثلثين الحد، وما توگف إذا الأطفال أقل من 28%. قبلها چانت توگف كلها يم الحد، وعلي شاف طفل واحد بين 452. `MAXP` 650 و`MAXC` 2400 بالأرض الكبيرة.
- الحلف: اللي ياخذ الحكم بالقوة يقرر يكمّله لو يكسره (حدث `pact`). العلم المشترك: `alliesOf`، `drawUnions`.
- القياس (أرض كبيرة، 8 أراضي 940–947): 6 سنين، e18 = 548 عايش و49 ماتوا جوع. مسودة e19 نفس المدة = حوالي 730 و21. الأكل بالمخزن للنفر من 0.15 إلى 0.7. الحروب صارت أقل لأنهم شبعانين. النسخة النهائية 8 سنين: 1008 عايش، 21 جوع، 4 احتجاجات، 4 انقلابات.
- السرعة هنا: 450 نفر 28 ملي ثانية للخطوة، 650 نفر 58. ما انقاست على الآيباد بـ650.
- نقاط مفتوحة: الشراء من الناس نادر (لأن محد يخزن زايد بإيده)، وأكل ينباع لقرية بنص حرب بعد ما صار بالتجارب.

## e20: طرق بين القرى، عربات، وموكب الحاكم
- الحاكم يقرر `link` (حليف، لو صفقتين أو أكثر بسنتين، لو قرية تابعة). `routeBetween` أرخص طريق على شبكة 2 متر (ميل، نهر، بيوت، حقول)، والعبور بمكان واحد بجسر. `survey` يحسب شگد انرصف، و`l.open` من يكمل كله.
- `roadCrew` 2 لـ6 عمّال. حجارة وحدة ترصف 3 خطوات. `bound`: اللي بمهمة للقرية (`job.far`) يمشي بـ`toward` مو بإحساس العقل، وإلا الرصف ما چان يخلص بـ4 سنين (صار أقل من سنة إذا الفلوس موجودة).
- العربات `w.carts`: `royal` و`goods`، تمشي بس على `l.open`. `cartwright` (خشب، حصان مربّى، فلوس)، `dispatch` و`sellCart` للبضاعة، `journey` و`rideTo` لسفر الحاكم، ومرافقين لحد 3 (`T.trip`).
- القياس: 8 أراضي 6 سنين بلا أي فرض: 4 أمروا بطريق، 2 كملوا، 8 مرات موكب بأرض وحدة، 34 أكل انتقل بالعربات. النهب والبيع بنص حرب ما انشافوا بعد.
- غلطة انتبهلها: Float32Array ويا أرقام 64 بالـheap تخلي البحث يطفر نقاط.

## e21: الأرض تتبدل قطعة قطعة
- هدف الحرب `m.aim` (`warAim`): `land` ياخذ قطعة، `retake` يرجّع المأخوذ، `king` يوصل للحاكم. `goalOf` يروح للمربع القريب `m.front` (`frontOf`).
- `advance` كل نص ثانية: المربعات لحد 8.5 متر من القائد، القريب أول، إذا جنوده أكثر من جنود المدافع. `w.seized[k] = {c, t}` يتذكر صاحبها الأصلي 6 سنين. (`w.lost` اسم موجود لشي ثاني.)
- المدافع بعد الخسارة: `cede` (هدنة سنة ونص) لو يرجع بـ`retake`.
- القياس: شعبين صاروا أعداء بالسنة 2 (إحنا فرضناها)، 4 أراضي لسنة 5: 27 لـ142 مربع تبدل، ورجع منها 8 لـ52. بلا فرض، 4 أراضي 5 سنين: أرضين صار بيها حرب وتبدلت الأرض، وأرضين بلا حرب.
- العلم الچبير (`drawUnions`): واحد لكل حلف بنص القرية.

## e22: حاميات وقلاع بالحدود
- `garrison` (يومياً من `crown`) يقرر، `borders` (من `wars`) يمشّي الحامية، `onGuard` يحرك الحارس، `p.ward = {o,t,got,there}` (انتبه: `p.guard` رقم موجود لشي ثاني). القائمة `w.outs`.
- الأكل والأجرة ياخذها الحارس بإيده من الخزنة، ما تنتقل بالهوا. حتى القلعة: الفلوس تنحجز بـ`o.pot` وتنطي للي يبني.
- المهاجم يحسب الحامية بـ`frontOf` ويميل للجهة الأضعف. والحارس يشوف لحد 32 متر ويبلغ الحاكم (`news`).
- القياس: 943 بلا أي فرض، بسنة 5: حامية، 5 نوبات، قلعة كملت، وعركة وحدة. بـ3 أراضي ثانية: أرض بلا حرب، وأرضين انفرضت بيها العداوة وفشلت الحامية بيها (حارس ما وصل، ناس قليلين). يعني القلاع نادرة بالقرى الزغيرة.

## e23: ضيق الأرض والأعلام
- `tight(w,c)` 0 لـ1 من المربعات الفارغة لكل نفر. فوگ .4: `settle` من 28 نفر، و`want` (الحاكم الميال للحرب يقرر ياخذ من جار، يرفع كرهه لحد العداوة).
- `sendOff`: `pioneer` يختار القائد (ابن لو نبيل)، لحد 4 محاربين، والمكان `farPlace` لو `wonPlace` (بنص المأخوذ بالحرب). `claimPlace` يغرز العلم.
- العلم الچبير (`greats`): مستقلة لونها، حلف لونين، تابعة لون السيد وبنصه دائرة بلونها، استيطان (`settled`) لون السيد وحده. طلب علي 25/12.

## e24: المحاصر يختار، والهجرة من العطش
- `cornered`: fight, yield, switch, ally (الثاني يگدر يرفض)، leave (`relocate`)، flee (`newVillage` بـ`exile`). مرة كل ربع سنة.
- خلل لگاه علي: قرى من الإيد بعيدة عن الماي چانت تموت كلها عطش بنص سنة، وأرضها تنتقل بلحظة لأقرب دولة (`home.from`) والعلم يختفي بصمت. الحل: `parched` + `bankPlace` + `relocate`، والقرية `free` ما تورث أرضها لأحد، وحدث `emptied` يكتب شصار.
- القياس (3 أراضي، 12 قرية أبعد من 38 متر): چان يفرغ منها 7، صار 0 لسنة 1.6. بعدها الجوع هو السبب الأول لموتهم.
- `node.bed/home/halls` القديمة تبقى بيوت متروكة (`h.left`، سگف رمادي).

## e25: طلب انتماء للدولة (طلب علي 25/12)
- `needing` (الحاجة)، `hostFor` (لمنو)، موضوع `plead` بـ`matter`: الحاكم يمشي بنفسه، و`plead()` يحسب قرار الحاكم الثاني (مكان، أكل، يد عاملة، خوف، علاقة).
- قريب من 34 متر لو أقل من 7: يندمجون. أبعد: تابعين بـ`L.boss = L.sub = N`.
- القياس: 4 أراضي ويا 16 قرية من الإيد لسنة 1.8: 8 طلبات، 3 قبول (2 اندماج، 1 تابعة) و5 رفض (3 خوف، 2 ضيق).

## e26: التنين
- `lair` كهف بالطرف (ثابت من شكل الأرض)، `sendDragon(w,x,y,c)`، `callDragon`، `dragon` الحركة، `blaze` النار، `braveIt` شنو يسوون الناس. الحالات: sleep, out, strike, back. ما يطلع إلا من «إيدك».
- القياس: 3 أراضي، 12 هجمة: 5 مرات انكسر، 7 رجع من نفسه بعد ما حرگ 4 لـ12 قطعة. ميت واحد من ناره. (أرض 943 تكسره كل مرة.)

## e27: البير يرجّع المهاجرين
- علي حفر آبار لقرية دعاء 3 بعد ما طلعت من العطش، وهم كملوا مشي وعافوها. `leaving` يحفظ البيت والأرض والبيوت والسور والطرق، و`turnBack` يخلي الحاكم يقرر من يطلع بير وهم بالطريق (`turned` لو `goon`).
- مسافة البير صارت `C.WELLED` 28 متر (چانت 20).
- القياس: 3 أراضي، بير بعد الطلعة بـ.02 لـ.12 سنة: 5 قرى رجعت، 1 كملت، والباقي چانوا واصلين. البير وحده يكفي 10 أنفار (الماي يبقى حوالي .6)، والموت بعدها من الجوع.

## e28: الهمج
- `callHorde(w,x,y)` من «إيدك» بس، `horde` قرارات الزعيم، `savage` حركة كل واحد، `held` الأسير، `rescue` و`saving` الإنقاذ، `sendHordeAway`. هم داخل `w.beasts` بعلامة `b.man`، فالناس يشوفوهم ويقاتلوهم بنفس اللي تعلموه ويا الوحوش. الحركة المشتركة `stalk`.
- انتبه: `p.caught` عدد السمك. الأسير هو `p.snared` (الهمجي نفسه لو 'cage').
- مكتوب مو متعلم: حركاتهم. الزعيم يتعلم: `H.mem` (كل قرية)، `H.luck` (نهار، ليل)، `H.send`.
- القياس (6 أراضي، من سنة .5 لـ2.4): 1 لـ5 انأكلوا بكل أرض، 2 من 6 القرى كسرتهم. 943: 15 نفر من قريتين متجاورتين طلعوا سوا. كسر القفص مباشرة ما انشاف طبيعي، الأسرى يرجعون من ينكسرون الهمج لو يهربون بنفسهم.
- الخيام مدورة من جلد وعظام عن قصد: ماكو رموز شعوب حقيقية.

## e29: الأجنحة والصبغ وفروة الوحش (المراحل 45 لـ47 من life، commit 29071ad)
- انتقلت بـmerge على base f51e212؛ الجديد للحرب: `fight` ما يضرب من الگاع اللي `air > .9`، والهمج ما يمسكوه، واللي بلا رمح يهرب بالطيران من جندي عدو (`wings`). النشاب يوصل. `pelts` ما ينطي من الهمج.
- القياس (4 أراضي لسنة 5، ويا الهمج): يعرفون يطيرون 46 لـ68 من 58 لـ86، عبور النهر 1050 صار 2405، القتلى بالحرب 20 و17 (أرض وحدة بس صار بيها حرب)، الناس 303 و307. ماكو فرق بالحرب ينگال من هالقياس.
- آخر أساس لـlife اندمج: 29071ad.

## e30: الدولة المحتلة تذوب، والوقت هو الحاكم (طلب علي 25/12)
- `meld` (كل ربع سنة من `loyal`): `w.meld[c] = {by,t,v,rate,why}`. السرعة `MELD`: أساس .14 بالسنة + أجيال وزواج وسكن وعيشة − كره وزعل وجوع وعائلة الحكم القديمة، بين 1/12 و.4. بالنهاية `w.merged[c] = {by,t}`، و`melted(w,c)` يمنع `loyal`/`divide`، و`realm` ينفرض. محتل جديد (`w.over[c]`) يوقفها، وإذا فرغت دولة الأم وحدة من أقاليمها تحمل اسمها (`carryon`).
- قبل الاندماج: الراضي (mood ≥ .5) ما يثور، والفرصة تقل بـ.6×v.
- بعده: `reform`: زعلانين كل الدولة سوا على حاكمها: gave, put, lost, won (حاكم جديد للدولة كلها).
- القياس: احتلال مفروض بـ4 أراضي بنشاط طبيعي: .2 لـ.25 بالسنة، يعني 4 لـ5 سنين. الاندماج والإصلاح مجربين بتقديم الوقت (3 أراضي)، وفوز الإصلاح بحاكم مفروض عليه يكون قاسي (2 أرض). ما انشاف اندماج كامل بلا تدخل.

## e31: المعبد (طلب علي 25/12)
- `HALLOW, shrines, solaceOf, atShrine, layShrine, shrinePlace`؛ `w.shrines[{c,x,y,wood,stone,crew,on,came,part,met}]`. منفصل عن `w.temple` (معبد الهدايا القديم).
- الحاكم يقرر (`matter` نوع `shrine`): 8 عملات من الخزنة، 14 نفر أو أكثر. الوزن مكتوب منا: يزيد ويا الزعل والتعب وقوة الإيمان (بلا اتجاهه) والوقت. الناس يبنونه بأجرة (6 خشب و12 حجر، `p.mason`).
- كل يومين المسا (`FROM`..`TO`) يجي اللي يريد (`p.pray`). اللي يحضر: `p.solace` 4 أيام، التعافي ×1.5. رضا القرية: `Y.shrine` لحد .2 حسب نسبة الحاضرين ويخف. الفارغ صفر.
- نفس التأثير لكل إيمان: بأرض وحدة، إيمان كلهم +.8 أو -.8 أو مخلوط: حصة الرضا .071 و.075 و.076.
- القياس: من 4 أراضي بلا إيد لسنة 5، بـ3 منها حكام بنوا معابد (5 سوا، بين سنة 2.8 و3.9). اللمّة 2 لـ25 نفر. الرضا أعلى بحوالي 5 نقاط بأرض 100 لسنة 3.5 ويا معبد من البداية (أرض وحدة، مو حكم نهائي). الصحة أصلاً 99% فالفرق بيها ما ينشاف بالمعدل، ينشاف باللي مجروح.
- «إيدك > بناء > معبد» يحطه جاهز.

## e32: الأرض تنحفظ وحدها (keep.js)
- السبب: كل نسخة تنزل تعيد الصفحة وحدها عند علي وتمسح أرضه. IndexedDB يبقى بعد التحديث (بنفس الجهاز والمتصفح بس).
- `keep.js`: `freeze` يحوّل العالم لقائمة مسطحة (كل مؤشر رقم)، `thaw` يرجعها، `Shelf` يخزن بدورين (turn0 وturn1) حتى حفظة مقطوعة ما تضيّع الأرض. وزن العقل ينكتب مرة، بس آخر طبقة (`cut = NIN*NH`) تنكتب كل مرة لأن الأطفال يقلدون (`copy`) وتتغير. عقول الميتين ما تنحفظ.
- الدوال ما تنحفظ: `Life.wake(w, r)` يرجّع `marks` و`walls` و`r`. أي دالة جديدة تنحط بـ`w` لازم تنضاف بـ`wake`. وأي عنصر صفحة جديد على شخص ينضاف بـ`SKIP`.
- الصفحة: `keepLand` كل 30 ثانية ومن تنخفي، `openLand` بالبداية، `reopen`. إذا الأرض المحفوظة وگعت الصفحة مرتين (`peoples-try`) تنمسح. أي متغير صفحة جديد مهم ينضاف بـ`page:`.
- الفحص: 3 أراضي، النسخة كملت 1000 خطوة مطابقة للأصل بالضبط. المتصفح: 99 نفر، الحفظة 47 م/ث، 17 ميگا. ما انقاس على الآيباد.
- وانصلح خلل بالتبليط: `T.road` ممكن يختفي بنص الشغل (لگاه ثريد البنك).

## e33: التحالف يعيش، والزواج الملكي يوحّد (ملاحظة وطلب علي 25/12)
- السبب: `relations` چانت تزيد كره الحدود لحد .125×war كل ربع سنة بلا سقف، والنسيان .02 بس، فأي قريتين تتلامس حدودهم يصيرون أعداء حتى لو أصدقاء.
- هسه (`EDGE`): كره الحدود إله سقف .22+.55×war، والمودة والتجارة (`amity`) تخففه، وحاكمين يگدرون يتفقون على الحدود (`w.edges`، 4 سنين، ينلغي إذا أرض انأخذت). الحلف يتجدد بآخر سنة، ومن عنده حلفاء هواي بلا عدو مشترك يحتاج أقل (`CROWD`، بدونه الكل تحالف ويا الكل وماتت الحرب).
- الزواج الملكي (`ROYAL, betroth, unite, united`): `w.royal[{H,S,A,B,t,done,no}]`. الوريث المختار يتقدم بالوراثة. من يستلم الحكم، حاكم الثانية يوفي لو يكسر الوعد.
- الأحداث: `broke` (ويا السبب)، `union`، و`envoy` بـ how: border/royal/spurned.
- القياس (4 أراضي، 3 شعوب، سنة 9 لـ10): بأرضين بقت التحالفات لسنة 9 بلا حرب، وبأرضين انكسرت بحرب كبيرة (84 و64 قتيل). 4 زواجات ملكية بأرضين. التوحيد ما انشاف طبيعي لحد سنة 10 (الوريث بعده ما استلم)، بس مجرب بتموت الحاكم: توحدوا بالحالتين اللي خلصت من التجربة.
- درس: `dealsOf` ترجع رقم مو قائمة، و`.length` عليها طلّعت NaN وخلت كل الكره NaN بصمت (الكل مسالمين). أي نتيجة «هادئة هواي» افحص NaN أول.

## e34: عقول الـ1000 بالصفحة (25/12)
- الصفحة الحية من هسه مبنية: `python3 bank/build.py /mnt/project-files/mind-bank/bank_r18_near.json <out> enemies` من فرع claude/mind-bank (6c24d31)، وتنزل ملفات الـout كلها (10). `enemies/` يبقى الأصل بلا بنك، فلا تنزّله مباشرة لأن يشيل البنك.
- صلاحية الصفحة `{"db": {}}`، واللي يتعلموه بمجموعة `home_18`.
- الامتحان (ثريد البنك، e33، 48 أرض، سنة 10): 174.5 عايش مقابل 172.0، الخطأ 9: تعادل.
- الفحص بالمتصفح (db وهمي): أرض قديمة رجعت بناسها الـ48، المواليد بعدها ياخذون عقول (13 من 61)، والأرض الجديدة كلها عقول (83 من 83)، وترجع بعد الإعادة. ما انجرب db الحقيقي ولا الآيباد.

## e35: تلعب بواحد مثل الألعاب، والفارس علي (25/12، طلب علي)
- العطل القديم: من يد اللاعب بإيد حاكم والجيش طالع، الحاكم يروح وحده والجنود يبقون بالمعسكر، فالحملة تنحسب «انكسرت» وترجع قبل الهجوم (5 من 6 حملات بالفحص). والنفر العادي ما عنده طريق للحرب أصلاً، والحلف يمنع اختيار الهدف.
- sim.js: `steer, swing` (العصا والضرب، `byHand/blow/strike1/hack`)، `callBand/inBand` (تعالوا وياي، كل واحد يقرر)، `declare/marchOn/recall` (الحاكم)، `joinUp/urge/answer/breakFree` (مو حاكم لو حاكم تابع)، `gripAt` و`w.grip` (قوة الطرفين بالقرية)، `sendKnight/ascend` (الفارس، `p.knight`). الأرقام بـ`HAND` و`KNIGHT` ومكتوبة بقواعد الصفحة. `m.hand` = جيش يقوده اللاعب ويتجمع يمه.
- إذا محد يلعب، العالم نفسه بالضبط (نفس الأرض لسنة 3.2 بـe34 وe35: متطابقين).
- الفارس من أهل القرية اللي ينزل بيها وبعلمها، ما ينحسب بعدد الناس ولا ينتخبوه، وينشال من `w.people` من ينعاف.
- لعب آلي (لاعب غشيم يمشي عدل): الفارس احتل بنفسه 4 من 6 (30 لـ67 ثانية)، وواحدة فاز بيها جيش قريته قبل ما يوصل، وواحدة ما وصل. الحاكم ويا عدو بگده خسر 7 من 8 (قبل ما ينصلح العطش)، وبعدها فاز بالوحيدة اللي كملت. محارب وحده يموت بسرعة بنص قرية عدوة.
- الصفحة: `#scene.play` شاشة كاملة، `#pad`، `behind/chase` كامرة ورا الشخص، كيبورد (أسهم/WASD ومسافة).

## e36: سرعة وكامرة وإنت تلعب (25/12، طلب علي)
- `eye` كامرة اللعب منفصلة عن OrbitControls (`ctl.enabled=false` وقت اللعب). السبب: السحب چان يتلخبط ويا إصبع العصا، والكامرة ترجع ورا الظهر بعد 1.5 ثانية. هسه تبقى وين ما ينخليها (`eye.own`)، و«ورا ظهره» يرجعها. إصبعين لو + و− للبعد (7 لـ95 متر).
- `pace`: السرعة 1، 2، 3، 5، 10 وإنت تلعب. العصا تمشي بسرعة وقت العالم.
- الفحص: لمس بإصبعين سوا (عصا وسحب) بـ3 قياسات، بلا أخطاء. مو على الآيباد نفسه.

## e37: يدة Xbox، وتلعب بأي واحد (25/12، طلب علي)
- `padTick` بـpage.js يقرا `navigator.getGamepads()` كل فريم. العصا اليسار مشي، اليمين كامرة، RT/X ضرب، A طيران لو موافق، B رجوع، LB ابني، RB الحرب، Y تعالوا، الأسهم قرب وسرعة، L3 أقرب واحد، R3 ورا ظهره، ☰ وگّف، ⧉ عوفه. القوائم `#playbox` و`#sheet` تنمشي باليدة (`pick1`)، والبناء بدائرة گدام الشخص (`ahead`).
- `padSay` يگول الحالة: شغالة، التطبيق ما يعرف اليدات، ممنوعة، لو مسموحة وما وصلت يدة. ما نعرف شنو يصير بتطبيق Claude على الآيباد لحد ما علي يجرب.
- مصادر: WebKit 230136 (سياسة gamepad افتراضيها *)، 269292 (WKWebView لازم يكون firstResponder، انصلحت 5/2024)، والكيبل من iPadOS 18.
- أي واحد: دوسة على شخص تطلع `#grab` 6 ثواني، حتى وإنت تلعب بغيره. الأطفال تحت `C.REACHES` لا.
- انجربت بيدة وهمية بالمتصفح (قوائم، مشي، ضرب، بناء، انتقال، فصل، منع) بلا أخطاء. مو على يدة حقيقية.

## e38: الفارس يطير براحته، والحصان، وتصليح السرعة (25/12، طلب علي)
- علي أكد: اليدة الحقيقية اشتغلت عنده على الآيباد. وطلب زر طيران، و«علي اريد يطير عادي براحته».
- قبلها A چان يستعمل طيران الناس (لازم يتعلم، ونفَس)، والفارس ما متعلم، فما چان يطير. هسه `soaring()`: بلا نفَس ولا وقت، لحد 40 متر، فوگ الأسوار (`high`)، و`Life.lift(w, -1..1)`. فوگ `KNIGHT.FIGHT` (2.5 م) سيفه ما يوصل وما ينحسب بالاحتلال. زر «طير» و«فوگ» و«جوه»، وباليدة A وB، والكيبورد F وE وQ. والباقين الشاشة تگوللهم ليش ما طاروا.
- `saddle(w)`: يركب وينزل بإيدك، أي حصان مروّض قريب، والوحشي بثمرة، والزورق. حصان الفارس `h.sky` يجي ويروح وياه ومحد غيره يركبه ولا ينربط بعربة.
- خطأ انصلح: زر السرعة برا اللعب چان جدول 1/3/10/30، فمن اللعب بـ2× لو 5× يصير `undefined` ويوگف الوقت (`acc` NaN) والناس يختفون. هسه الزرين نفس `pace`، والكامرة المحفوظة إذا خربانة ترجع لأول مكان.
- العالم بلا لعب مطابق لـe34 على أرض وحدة لسنة 3.2.

## e39: الدفاع رجع (25/12، علي لاحظ 29 خبر و0 جيش يدافع)
- السبب: بـe35 ضفت دالة `answer` (رد الحاكم على اللي يحرّضه) بنفس اسم دالة رد الحاكم على خبر الهجوم، فانمسحت القديمة ومحد چان يدافع من e35 لحد e38. هسه اسمها `hearOut`.
- فحص أرض 943 من سنة 9 (5800 خطوة، سنتين): e38 5 أخبار و0 دفاع، وe39 2 أخبار و2 دفاع، مطابق لـe34 بالضبط. وأرضين ثانيتين ما صار بيهم هجوم، متطابقات بالثلاثة. السرعة 30× ما إلها علاقة.
- درس: قبل كل نزول `grep -o "^function [a-zA-Z0-9_]*" sim.js | sort | uniq -d` لازم يطلع فارغ. ومقارنة «بلا لعب مطابق» لازم تكون على أرض بيها حرب.

## e40: الزواج الملكي يوحّد مباشرة (25/12، علي: «خلي نسوي الزواج الملي يوحد القره مباشر احسن»)
- `betroth` يتأكد ماكو جيش طالع، ويوازن اللي راح يصير ثاني (`second`)، و`oneState` توحّد بنفس اليوم: الأقوى يحكم، والثاني على أرضه، والعرسان يم الحاكم وورثته (`named`). ماكو وعد وكسره.
- المتزوجين بالأراضي المحفوظة يتوحدون أول ما ماكو جيش بينهم، إلا اللي انكسر وعدهم قبل (`r.no`).
- التجربة: 6 أزواج قديمة من 8 أراضي محفوظة، 5 دول توحدت بأول خطوات وبقت موحدة سنتين. زواج جديد ما صار وحده بهاي السنتين، وبتهيئة الحلف بالإيد صار 4 من 15 وتوحد وبقى. النادر سببه شروط المودة.

# Kinds of beasts and what they are worth (25 December, branch claude/beasts-guild)
Ali: beasts are one simple kind, the villagers gain nothing from killing them; and they should come from any land without a village's border at some distance, not only from the den.
- Measured before: 1 to 11 beasts slain in 6 years, 1 to 3 coins each lying on the ground, no meat.
- `BROOD` holds six more kinds (`b.kind`; empty = the ice beast): `wolf` (packs, dusk, flee), `tusk` (forest, charges, gets winded), `crawl` (unseen by the water), `sting` (unseen in dry land, venom), `eagle` (by day, over walls, brings fliers down), `giant` (comes down on a village, breaks walls). `broods` brings them, `haunt` finds the lair (`WILDFAR` 14 from every border), `roam` moves them, `spoils` is the only place where a beast's worth is given out, whoever struck it.
- New on a person: `tusk` (spear with a tusk on it), `darts` (venom for arrows), `bounty`, `venomT`. New on the land: `nextKin` (made when missing, so kept lands get the kinds too). `b.hid` is not seen by the mind nor by bowmen; `b.z` above 2.5 is out of a spear's reach.
- 8 lands (91-98), 6 years, before and after: slain 1-11 → 15-27; alive in all 8 together 611 → 625; killed by beasts 32 → 50; coins from kills 144-252 a land; meat 78-181 a land; time per land about the same.

## e42: حكام يطيرون للجليد ويموتون (25/12، علي لاحظها)
- السبب: اسم واحد لشيئين. `L.breath` چان وقت راحة الحاكم من الحرب (رقم چبير مثل 3299)، ونفَس الأجنحة هم اسمه `p.breath` (0 لحد 1). فالحاكم اللي رجع من حرب نفَسه ما يخلص، يعبر النهر طاير وما ينزل، يوصل حائط الجليد ويموت من البرد. من دخلت الأجنحة (e29).
- هسه راحة الحرب اسمها `respite`، والأراضي المحفوظة تتصلح وحدها بأول خطوة (`wings`). وفوگها اللي يطير يم الحافة يلتفت للداخل.
- انعادت على أرض 100 من سنة 9 (بذرة 5): قبل، واحد طار 35 ثانية ومات على الحائط. بعد، 4 أراضي 1.8 سنة وماكو أحد طلع.
- درس: قبل ما تضيف حقل على شخص، دور الاسم بـ sim.js كله.
# The temple village, the guild, monks, and beasts that come out (25 December, branch claude/beasts-guild)
Asked by Ali: a neutral village by the main temple with its own guards, a guild no ruler commands whose fighters are hired out, a monk for each village temple who comes by road or caravan and lives on that village's pay, and a temple village that can be taken so that its holder denies monks to an enemy.
- `SEE`, `seeLife`, `w.see {c,t,from,sacked,held}`, `w.home[c].see`: people move to the temple after year 1 once 30 are alive. It never marches, settles, annexes, allies by marriage or submits.
- `GUILD`, `w.guild {S,jobs}` (its house is a shrine object with `S.guild`), `p.merc`, `p.quest`, `p.hired` (the clan is the client's while hired, and goes back). Jobs are paid by whoever feels the danger. Closed while the village is held.
- `MONK`: `p.monk`, `p.van`, `S.van`, `S.grace`, `p.blest` (armed people x1.12 while their village has a paid monk). Link reason `temple`; a road unfinished after half a year allows a caravan. Ruler matter `holy`: take the temple to deny monks to an enemy that has one. `barred1` answers whether the holder denies a clan.
- `FORAY`, `foray`: the tusker (fields, morning), crawler (where a village drinks, afternoon) and scorpion (among houses, night) now come to villages as the wolf, giant and eagle already did. Only to villages of more than 8, within 62 m. While out, `b.lx/ly` is the place attacked and `b.ox/oy` the lair.
- 8 lands (91-98), 6 years, peaceful start: the temple village lived in all (11-69 people); fighters 7-20; jobs won 0-6; raids by the three kinds 28-47 a land; killed by beasts 3-9 a land; no village wiped out.
- Forced conquest (91, 94, 98): monks barred from the enemy, hatred of the holder .96-1.00, freed again in 94 and 98, still held after 2 years in 91. Several caravans fail or are slow from thirst and hunger: provisions for journeys come next.
- Rare: hiring happens 0-2 times in 6 years, because rulers' chests are nearly empty in war.
- A land kept by e41 opens and gets its temple village and guild later on.

# Provisions for journeys (25 December, branch claude/beasts-guild)
Ali: hunger and thirst get in the way of moving; let them carry water and food and drink and eat walking. Cause found: a third of the time away from home the waterskin was empty (filling it was only a learned act), and soldiers went home hungry.
- `ROAD`, `bound4` (who counts as on a task), `provision`: near water at home the skin fills in 4 s, two meals from the chest (`p.pack`; a horse carries double water and meals), the rest goes back afterwards. On a task (`p.fit`) they drink below .6 and eat below .5 without stopping; hunger x.65, thirst x.8 (on top of `MARCHHUNGER`).
- Same 4 lands, 5 years, in peace and with enmity 1, before → after: time thirsty 2.1% → 0.6% and 2.5% → 0; hungry 3.6% → 3.3% and 3.0% → 2.3%; empty skins 32% → 13% and 29% → 13%; soldiers who left the army from hunger or thirst 3 → 3 and 44 → 7; mean people 214 → 217 and 118 → 137. Provisions without the slower hunger left 40 quitting at war, because the chests are empty then. Deaths from hunger did not fall (24 → 26, 28 → 29): those are at home.

# Scouts and maps (25 December, branch claude/beasts-guild)
Ali: a village should not see the whole map; it needs scouts and drawn maps, and villages exchange maps. Ali still sees everything.
- `MAP`, `w.maps[c] {G (36x36 squares of 6 m), met {clan:t}, scouts, next, out}`, made by `mapOf` when first asked. `knows(w,c,b)` and `knownAt(w,c,x,y)` are the only two questions the rest of the code asks. Now asked before: envoy, want (land), plead, war target, holy, a new village's place.
- What is known at the start: 30 m round the houses and the main temple. Everybody knows the temple's village; lands that begin as enemies know each other; settlers know what their old village knew; villages under one ruler share.
- `scouting`, `roaming`, `lookAbout`: `p.roam` is the journey, `p.sawn` what one saw and has not told yet (any traveller has it), `p.trips` how many times they went. It joins the village's map within 14 m of home, and dies with whoever carries it.
- `swapMaps` at an envoy's visit: shown freely between friends, sold for coins otherwise, kept back by those who think of war. Events `scout` (out/back/lost) and `maps`.
- A land kept from before: villages know whomever they dealt with, are allied with, hate or have a road to.
- Page: "خرايط القرى", the map as each village has it (`drawChart`, canvas `seenMap`).
- 4 lands, 5 years, peaceful and enmity 1: 12-22 scouts went out, 0-1 lost, villages know 26-50% of the land after a year and 60-87% after five, 0-7 exchanges. People at the end of the peaceful ones 286, against 282 without maps.

## e44: الهمس، والزيارات توصل (25/12، طلب علي: «اي همس مو امر»)
- `whisper(w, c, k, {to, who, x, y})`: `WHISPERS` يگول شنو تحتاج (قرية، مكان، شخص، لو لا شي). `hindered` شنو يمنع، `scales` كل شي ينوزن وباسمه، `carryOut` التنفيذ بنفس طرق الحاكم العادية (`envoy` ويا `M.wish`، `raiseArmy`، `sendOff` ويا `{at, head}`، `decide`). حتى تضيف همسة: سطر بكل وحدة، ونصها بـ page.js (`TELLS` و`DONE1` و`about` و`EARS`).
- الثقة `K.voice` من -1 لـ1، والقرية تحفظها بـ `chest.heeds`، واللي يجي بعده يبدي بنصها. `hindsight` يحاسب: الحرب من تخلص، الزيارة من يوصل، القرية بعد نص سنة لو سنة (`fareOf`: رضا وشبع وصحة).
- `w.counsels` الهمسات، و`W.said` نصوصها بالصفحة. اسم `W.heard` چان مأخوذ بالصفحة.
- الزيارات: الحاكم اللي عنده `matter` ويا دولة ثانية چان بس عقله يعرف بيها، فيتيه: 3 من 8 يوصلون. `onVisit` يمشيه بـ`toward`، ويوگف للأكل والشرب والنوم والخوف: 8 من 8. الأثر بلا همس، 4 أراضي سنتين: الأحلاف 7 بدل 1، والحرب بعدها تصير (5 نداءات مقابل 6).
- `headed` بالصفحة: «ملك حليف» چانت تنكتب والحلف خالص. هسه تگول ماكو حلف بينهم بس عدوهم واحد.

## e45: تطيّر التنين بإيدك (25/12، طلب علي)
- `takeDragon(w)` يحط `D.state = 'hand'` و`D.hand {h, v, up, fire, full}`، ونفس `steer` و`swing` و`lift` مال الشخص تسوقه (`flown`). `ridden` يحركه وينفخ: النار نقطة گدامه (`D.gx, D.gy`)، وفوگ نص ارتفاعه ما توصل. `wake` يرجعه للكهف إذا انحفظت الأرض وهو بالهوا.
- الصفحة: `flyOn` و`wyrmOn/Off/Text`، ونفس الكامرة (`eye`) والعصا واليدة. الناس يتصرفون مثل ما چانوا (`wyrmNear`، `braveIt`).
# The keeper of the temple (25 December, branch claude/beasts-guild)
Ali: the temple "like the Vatican". Influence only, and rulers decide whether to listen; nothing of a real religion.
- `SEAT`, `seat`, `bearing`, `heard1`, `w.see.name` (0 to 1, starts .35), `w.see.word` the message on its way, `p.word` who carries it. `L.favor {v,t,why}` is the last judgement on a ruler; `favorOf` puts it into the village's mood (at most .14 x name, gone in a year).
- Peace: a messenger walks to the ruler who hates less, then to the other; both have to agree. Refused: not asked again for a year. Blessing or refusal by what is seen: the temple taken, hunger, mood, going out to war. A ruler who listens changes a way of theirs, one who does not may resent the temple.
- 18 lands of 7 to 9 years (2 rounds): blessings 0-6 and refusals 0-2 a land; peace was refused 5 times of 5 before `YES` went from .62 to .46, then made 1 time of 6. Often the war is over before the messenger is there. No errors.

# The temple's flag (25 December, asked by Ali)
White with a Σ (`sigma` draws it on both faces, readable from both; dark on light cloth, light on dark). A village with a monk flies a small one under its own flag while the monk lives there (`minor` in `drawUnions`). Who holds the temple's village turns all of them to their own colour, the Σ stays. The eighth people's flag was near white and is yellow now, so that white is the temple's alone; `edge(c)` is the colour for frames on the page, where white would not show.

# Houses with a use: water wheel, house of teaching, inn (25 December, branch claude/beasts-guild)
Ali: they build nothing new. Measured first what villages lack: people hurt are 1-6% of adults at any time and the chest is almost never full, so a healer's house and a granary have no reason and were left out. Hungry are 2-11%, children are a quarter of the people, and 0.1 to 1.1 travellers are near a village not theirs at any time.
- `USE`, `wants` (`T.want3`, counted at each village), `wanted`, ruler matter `raise`, `putUp`, `uses`, `visiting`. The building is a shrine object with `S.use` ('wheel', 'teach', 'inn'), put up by the same crew; `shrineOf` leaves these out. `p.visit` is whoever is going to one.
- Wheel: what is sown within 24 m grows as if by the river (`watered`). Teaching: a lesson about once a day, the ablest gives the children a step of their skill (`S.class`). Inn: travellers of others rest, fill up and pay a coin (`p.bedT`).
- `shrinePlace` now keeps away from other such buildings and from the ruler's hall.
- 9 lands of 6 to 7 years: wheels in 7, a house of teaching in 6, an inn in 5, none in one; lessons 0-11, nights 0-34. People at the end of the 6 lands compared: 487 with and 509 without, deaths of hunger 40 and 48. One run a land, so neither difference is shown to be real.

## e46: الزواج الملكي أسهل والتوحيد يبقى (25/12، من لعب علي)
- `kindred(w, X, wide)`: عائلة الحاكم كلها. `wide` بس من همسة علي: أصحاب الألقاب والمقربين هم. 36 زوج دول: 2 چانوا يگدرون، هسه 19 (العائلات زغيرة وأولاد الحاكم يتزوجون بعمر 18 فوراً، فتوسيع القرابة وحده ما غيّر شي).
- السبب إن التوحيد يختفي: `M.boss = K` شخص مو دولة، فأي تبديل حاكم بوحدة من الاثنين چان يفكه (تجربة un2: 99% من الوقت مفكوك بعدها). `unite` يرجع يربط الحاكم الجديد، و`r.broke` بس من ثورة أو حرب أو وراثة لغير العائلة.
- `greats`: كل قرى الموحدة علم `one`، والحليف قماشة (`pals`). قرية المعبد أحلافها تنمسح بـ`unite` (چانت تنسخ من القرية الأم بـ`newVillage`).

## e47: إنذار فض الحلف (25/12، علي وافق على الفكرة)
- `giveNotice/parting/noticesDue`، `PART`: الحلف ينتهي بعد يوم (فصل)، والحرب اللي چانت مقصودة تبدي وحدها بعده إذا الحاكم نفسه بعده. كل مكان چان يصفّر `pact` يمر منه (`openWar`، `anger`، `reign`، `helpers`). `openWar` ترجع false إذا صار إنذار.
- `afield`: قتل الملك ينقل الدولة بس إذا جيش بين الدولتين نفسهم وهم أعداء. چان يكفي أي جيش طالع لأي مكان، حتى من حليف.
- `divide`: المحتلة ما تروح بموت الحاكم إلا بـ80% من قوة المحتل (`HOLDS`).
- سبب «بثواني احتل الكل» استنتاج من الكود، ما عدنا نسخة من أرض علي.

## e48: الحرب تكلّف، والمعبد ما يتوسع بالحرب (25/12، أرض علي نزلت من 208 لـ30 بين سنة 15 و38)
- السبب: الراحة بعد الخسارة (`L.respite`) على شخص الحاكم، والحاكم يتبدل هواي بالحرب، فكل جديد يبدي من الصفر؛ والكره يبرد 8% بالسنة وكل قتيل يزيده. فالحرب ما تخلص.
- `bledOf(w,c)`: قتلى الحرب بآخر 3 سنين على الكبار. `canCall`: فوگ .25 محد يلبي هجوم، وأقل من 8 كبار ما يطلع جيش. `quota` تقل، والصلح يقرب، والكره يبرد أسرع.
- همسة الصلح تنگبل والجيش طالع (الجيش يرجع أول).
- `seeLand`: المعبد أرضه بس لازگة وعلى گد ناسه، وما ياخذ دولة.
- تجربة /tmp/hot.js: كل الدول تكره بعضها .8 من البداية.

## e49: النبلاء بأراضيهم (25/12، طلب علي)
- ماكو نبيل بلا أرض: `deserving` يختار، `grantLand` ينطي مكان، الفارس ياخذ عهد (`p.vow`) ويطلع ويا جماعة، و`fiefCheck` يرفّعه من تكمل قريته (6 نفرات وقصر؛ الأمير 14). الأرقام كلها بـ `LORDS`.
- القديم: النبيل اللي بلا أرض من قبل إله سنتين (`P.bare`) وإلا يرجع فارس. الأراضي المحفوظة ما بيها هالحقول وتنفتح عادي.
- الرتب: `RANKS` العمود الرابع = كم نبيل بأرضه (ملك 1، ملك عظيم 2، إمبراطور 4).
- الجزية 30% بالسنة، ويگدر ما يدزها (`T.withheld`). بالحرب ينادى ويا ناسه.
- الاجتماع: `moots`، `w.moot`، `p.moot`. اللي بالطريق يمشي بـ`toward`.
- القصر: `gradeHall` 0 لـ5، `makeHall`، والساحة `drawSquares`، والميز `drawMoot`.
- **درس**: أول قياس طلع ولا نبيل بأرضه بعد 3 سنين، والسبب `farPlace`: `OUTPOST` بالأرض الچبيرة 44 متر من كل قرية، فما يلگى مكان بـ5 من 7 مرات. هسه قرية النبيل 27 متر من قرى دولته (`LORDS.NEAR`) و44 من غيرها، وصار يلگى بـ6 من 7.
## Daughters of the temple's village (Ali, 25 December: "they may make a new village that belongs to them, with a temple that belongs")

Built on the temple's rules of e48 (no war, no land from anybody). `branch`, `branches`, `tieOf`, `apart`, `grow1`, `nearSee`, `occupied` in `sim.js`; numbers in `SEE` (MANY, AGAIN, APART, HALF, SMALL).

- From `SEE.MANY` 32 people the keeper may choose the matter `branch`; crowding and their own ways push for it. The place: nobody's ground, known, by water, `APART` 14 m from any other people's ground and `C.OUTPOST` from any village. No limit to how many, `AGAIN` 1.5 years between two; only the mother founds. It can be whispered (`here`, `found`).
- `w.home[d].see = true` and `w.home[d].mother = c`. `w.see.c` and `seeOf` stay the mother (guild, keeper's word, books). `isSee` is true for both. `headOf(d)` is the mother (`tieOf`), kept in the realm pass and in `neutral`; `loyal`, `heirs` and `breakFree` leave it alone.
- Its people build its temple (`grow1`). A monk sets out from the nearest temple village with 6 people, or one a road leads to (`nearSee`, `van.k`, `monk.from`).
- Taken daughter: `w.home[d].held`, half the scorn, the guild stays open. Taken mother: the daughters are free and white and send no monks. If the mother dies out and is founded anew, the daughters belong to the new one.
- Fixed on the way: a wheel, school or inn (`S.use`) sent caravans for a monk of its own.

Runs, 10 years, 8 lands: 7 founded one or two daughters (first between year 5.1 and 6.6). The eighth grew to 60 people and found no place 14 m from others. People in all, six lands each: 152 with, 150 without (noise). No errors. Forced: daughter taken and freed, keeper dead, mother taken and freed. An older saved land opens.

## e49: المعبد يعرض الصلح، والخطبة، وليش العدد ما يكبر (25/12)
- علي: الأرض بقت 54 لـ69 نفر بين سنة 49 و93. القياس: 55 نفر بسلم (3 أراضي، `sm.js`) يكبرون حوالي 10% بالسنة، وعمر الأرض ما يأثر (نفس الشي من سنة 65). فاللي يوگف العدد الحرب المستمرة والجوع.
- `suits`/`wooing`/`WOO`: قبلها نص وقت النساء بلا زوج بعد الحرب. الفرق بالقياس القصير زغير، فلا تنسبوله شي چبير.
- `seePeace`، `peaceSee`، `seeHome`: المعبد يعرض الصلح مرتين بالسنة ويقبله دايماً، وما يختار `leave` من ينحاصر، ويرجع يم المعبد الچبير. نقل العلم Σ لمكان ثاني چان من `cornered` ← `leave`، مو خلل.
- `manors`: القصر چان ينبني بالصدفة (بيت قريب من النص) وما يبدي بسنة ونص. هسه جماعة النبيل يبنونه، 22 من 24 قطعة بنص سنة.

## e50: الجوع والعدد بالقرى الزغيرة (25/12)
- من ينزل العدد لـ55 نفر الزرع ينزل من 260 لـ30 لـ50 زرعة (الفلاحين 2 لـ3 بكل قرية ووقتهم مقسوم)، والمخازن تفرغ، والناس يجوعون والشجر عليه 600 لـ700 ثمرة. الكنترول (`W`، أرض 205): 68 نفر سنة 1، 68 سنة 6، 76 سنة 9.
- `forage`/`FORAGE`: الجوعان يمشي لأقرب ثمر يعرفوه أهله، مثل العطشان. الجوعانين بسنة 2 نزلوا من 2 لـ11 لحد 0 لـ3 (تشغيل واحد).
- `SPENT.FULL`: حد إنهاك الحرب يصغر ويا حجم الدولة.
- قياس من 55 نفر ويا حروبهم الطبيعية، سنة 7: أرض 205 صارت 128 بدل 77. أرض 943 ما بيها فرق (سنة 5: 96 بدل 110). تشغيل واحد لكل وحدة.
## Children stay home, a nursery (Ali, 25 December)

`YOUNG`, `keeping`, `placeOf`, `nurses`, `minding`; the nursery is `S.use === 'nurse'`, wanted from 3 children under 7.

- From 3 to 12 years: at home; by day, with no storm, raid or siege, in the nursery (under 7, open only while `S.nurse` is there) or in the house of teaching, within 45 m. Water is brought. Food comes from the house's larder, the village store or a parent's bag. When nobody has any they go out for `SEEK` 25 s by day.
- Classes may be held more often, since the children are there already.
- A baby killed in its mother's arms was written down as `hunger`; it now gets its real cause. Counted rightly, before this change beasts killed 43 of the 69 children who died.
- 8 lands, 9 years (4 at war from the start), before and after: dead from 3 to 10 years 27 and 13; babies 17 and 15; 10 to 18 years 25 and 32 (they still go out from 12); people at the end 193 and 190 in peace, 91 and 84 at war (noise). Children under a roof 55% and 69% of the time.
- Kept in with nothing to eat they starved in lands at war, where stores are empty. That is why they may go out to look for food.

## e51: الحضانة، همستين للزراعة، وتصليحات من صور علي
- اندمجت الحضانة وبقاء الأطفال بالبيت (4c1a12c من beasts-guild)، و`FORAGE.AGE` صار 12.
- همستين (`WHISPERS.farm`، `hoard`): `farm` يخلي `T.focus` زراعة سنة (`T.ploughT`، `WHISPER.PLOUGH .3`) وأجر الحصاد +.2. `hoard`: الحصة +.2، الأجر +.25، الشراء +.2، التوزيع -.15. يوزنهن الحاكم بـ`scales`، ويتحاسبن بعد سنة.
- القياس (أرض 205، نص سنة، 3 قرى، تشغيلة وحدة): الفلاحين 16/15/12 ويا farm مقابل 12/12/9 بلاها (بالبداية 13/11/12)، والمخزن 157/206/56 مقابل 98/184/28. `hoard`: المخزن 155/250/63.
- العراك بلا جيش ينتهي باستسلام. `MELD` MOST .17 وFIRST 5. خبر العلم ما يتكرر بنفس المكان. النص ما يتحدد فوگ المشهد والأزرار.
## A fence along every border (Ali, 25 December)

`PALE`, `paleLine`, `pales`, `palers`, `atFence`, `atPale`, `paleStop`; on the page `drawPales`.

- A light system of its own, not the ring wall: one strength for each side of each land square (`w.pale`, 2k right side, 2k + 1 lower side), so a mover asks one array cell. `w.paleGate`, `w.paleOf`, `w.paleIn` (whose fence a square lies behind), `w.paleV` counts changes for the page.
- The ruler decides (matter `pale`, or the wall whisper), then a crew of up to five fells, splits and sets. First tried as odd jobs of builders: a third of the fence in five years, because the wood went into houses and spears on the way. The crew carries stakes (`p.stakes`), which nothing else uses.
- Somebody who comes to a panel is walked to a gate (`p.round`, waypoints a metre apart, or `goRound` drops them). Without that they opened gates everywhere.
- The strong ring is now begun only by a state's capital, after the fence.
- 4 lands in peace, 7 years, before and after: 130 and 154 people; dead of hunger 52 and 4, by beasts 32 and 32. One run each, so take the hunger with care. In 4 other lands nobody was killed by a beast behind a fence that was at least 95% whole; those who died were killed before it stood, or outside.

## e52: الملاك الحارس، والازدحام
- `holyKnight(g, colour, grand)` بـpage.js: يلبّس أي جسم من `makeBody` درع أبيض وذهبي وعباية وريشة بلون القرية وسيف. `grand = true` لعلي وحده (أجنحة بمفصلين، هالة، توهج، شرار، شعاع). بلا `grand` للفرسان الباقين. حركة علي `angelic`، والنزلة `descents`، والصعدة `rising`/`skyward`. شكل بس، ماكو قوة.
- `moveOver` و`HAVEN`: قرية 45+ ما تلگى مكان لقرية جديدة تدز عوائل لقرية بيها مكان وبسلام، والحاكم المضيف يقبل لو يرفض. السبب: بأرض 205 قرية المعبد وصلت 452 نفر من 504 بسنة 25 وجاعت، والباقيات 2 لـ33.
- قرية المعبد ما تأسس قرى جديدة من نفسها (علي)، الزايد يطلع بـ`moveOver`. الهمسة بعدها تگدر.
- قياس e50 (قرى تبدي بـ55 لـ60 نفر): 205 وصلت 538 بسنة 26، 943: 514 بسنة 19، 100: 533 بسنة 19، 982: 371 بسنة 16 (نزلت من 373 بسنة 12).

## Streets, and houses beside them (Ali, 25 December)

`STREET`, `placesOf`, `streets`, `atStreet`, `beside`; matter `net`, `T.net`, grid `w.street` (1 lane, 2 main street).

- The ruler draws: a main street through the middle along the river (`H.turn`) to both ends, then a lane to each shop, well, store, temple house and the water. Ways are found by `routeBetween`, which now takes any two points; ground that is street already is cheap, so lanes join. One way is found in each look (every 2 s), so there is no hitch: the slowest step was 58 ms, the same as before.
- Up to three clear it by day. Stone goes to the main street first (`ways`).
- `lane` asks `beside` first. `crowded`, `shrinePlace` and `bestField` keep off the streets.
- Share of the walking done on ways after 4 years, 3 lands: .34 to .44.
- 3 lands in peace, 7 years: 134 people (fence only: 154 on 4 lands), hunger 8 grown. Within what one run differs from the next, no gain is claimed.

## Torches (Ali, 25 December)

`TORCH`, `lampsFor`, `torches`, `atLamp`, `lightUp`, `shies`; matter `torch`, `T.lights`, grid `w.glow`; on the page `drawTorches` (posts, flames, a soft disc; no real lights).

- One or two carry wood by day and light them at dusk; whoever passes a dark one lights it too. No wood, no light.
- Beasts hesitate at the edge of the light for as long as `TORCH.SHY` says for their kind.
- Costs nothing that shows: 8 lands in peace, 5 years, fence only and with streets and torches: 91 and 87 people, dead of hunger 18 and 25, by beasts 97 and 97.
- So neither the fence nor the torches lower the count of those killed by beasts in the first five years. In 4 of these lands 32 of 54 died in the first two years, before any fence stood (28 had none), 12 outside theirs, 2 behind a whole one. Giants and ice beasts did 34 of the 54.

## The city of the temple (Ali, 25 December)
Ali: a great and imposing temple with a square and seasons of visiting, guarded by knights in the shape of the knight Ali, «علمود محد يندك بيه»; their food comes down at the temple like a fixed wage; the other residents farm and build to a limit, and who is over it joins the guild or moves to friendly villages.
- `CITY`, `w.great`, `city()`: 24 wood and 72 stone, up to 5 masons, 4 parts (`cityUp`). Begun about year 1.25 to 1.5, finished year 3.3 to 4.9 (4 lands).
- `FEAST`: spring and autumn. Guests go of themselves. 5 to 8 feasts in 7 years, 13 to 31 guests in total, up to 26 meals sold.
- `HOLY`: 4 knights, 6 when the temple is whole. Defend only. Their meal a day comes down for them alone (`S.meals`): when they ate from the ring they emptied it.
- `HURT` was measured by putting picked iron soldiers in the square at once (`duel`): at .3 even 40 lost, at .7 25 killed all 6. At .38: 10 lose; 15 and 30 lost to 5 or 6 knights; 25 beat 4 knights. So taking the temple stays possible, above all before it is whole.
- Over 32 people (`SEE.MANY`) a family leaves for a friend about every month and a half. The village still grew to 38 to 55 where no friend had room.
- Two lands with wars, 5 years: 77 and 61 people before, 84 and 75 after (one run each).

## e54: streets, torches and the city of the temple go live (25/12, Riko)
- e53 plus `25a43ab` from beasts-guild. The magic tower (`58fa3fa`) is not in it. `toField` from `6ae6933` is left out: it was never tried. `sendOff` now passes over `p.clears`, `p.lights` and `p.holy`.
- Browser (built page, software GL): a land kept by e53 opens and goes on, the knight Ali comes down, the temple is whole by year 5, a land kept by e54 opens again, no page errors. Not tried on a real iPad.
- The page is now on Riko's account: slug `09cf6bfb-0e03-4707-b5a0-3a13b4d1b39b`.
- 6 lands, 6 years (seeds 11 to 14 in peace, 15 and 16 with enmity .6), e53 and e54, one run each: people 577 and 536; by beasts 64 and 70, hunger 7 and 8, enemy 13 and 6. Four lands about even or better, seed 13 worse (99 and 61). Within what one run differs from the next: no gain and no harm is claimed. No slips.

## e55: the oasis, guards reborn, Ali comes down (25/12, Riko; Ali's words the same evening)
- `OASIS`, `oasisAt`, `spring`, `besideSpring`: past the desert, far from villages, den, cave and rivers, level ground, a shallow spring. `w.grid` holds the spring too, so everything that asks for water sees it; `w.oasis` is for drawing. `farPlace` founds nothing within `SHY`. 12 lands with 3 peoples: 63 to 101 m to the nearest village at the start.
- `toOasis(w)`: a land kept from before moves once, when the page opens it (`reopen`), before anything is drawn. Houses, wells, shops, shrine and people are carried over in one piece; the old fence and ring are not. Not while the temple is besieged or held.
- Guards: `w.see.guards`, 4 at the main village and 2 at each daughter; no food; one who falls is born again after `HOLY.AGAIN` (1 year), not while his village is held. At most `SEE.KIDS` (2) daughters, and only a whisper makes one, as before.
- `wrath`, `descend`, `rise`: the second campaign of the same ruler that reaches the temple, or half a year of holding it, brings `p.holy.grand` and 13 of `p.holy.host`. They are not counted among the people nor in a siege. `hosted`: the same 13 with the Ali the player leads.
- `reared`: years at the temple make whoever leaves it a little stronger, once (`p.hallow`).
- `C.CAMPUS` is false: tower and school are in the code and switched off.
- Fixed in `keep.js`: if the first in `w.people` was somebody dead whose mind had not been kept, every later save failed silently. It was so before e55.
- The earlier measurements with `tools-temple/art.js` and `kidp.js` (also those noted under e54) ran on the small land; from now on they call `sized(true)`.
- 3 lands with enmity .6, 6 years: 151, 137, 133 people; hunger 1, 0, 2. Browser: lands kept by e54 at year 2.5 to 3.5 open, move and go on, save and open again; a descent was forced in each. In no run did a ruler insist by himself.

## e56: Ali's floating island, and the examined minds (25/12, Riko)
- `ISLE`, `makeIsle`, `drawIsle`, `upWay`, `onIsle`, `seeIsle` in `page.js`; the button `#isle`. The great house is drawn up there; in the world everything still happens at `w.great` on the ground, now a round stone where stones and visitors rise. `p.isle > w.t`: seen on the island, and beasts leave them alone. The king stands before the house, except while a grand angel or the led knight is on the ground.
- `paleLine`: the spring, the ring and the stone lie inside the temple's fence (Ali's picture: the fence ran through the water). Old panels are taken down at the next look, so kept lands mend themselves. 3 lands, 6 years: no panel in the water.
- Bank `bank_r26_group.json` in place of `bank_r18_near.json`. Exam 51818850648, 72 lands to year 13 on e53, now / page's bank / new: alive 217.9 / 211.3 / 236.4 (new minus now 18.4, error 5.5), early deaths per hundred 25.7 / 28.0 / 22.2, hunger 8.4 / 9.3 / 8.7. The games are now kept under `home_26`.

## e57: the tower, the school, whom one can tell from afar, the temple's allies (25/12, Riko)
- `CAMPUS: true`. Both houses stand on Ali's island (`makeTower`, `makeSchool`, `drawCampus`), the tower first. In the world both are built at the round stone (`sitePlace`), and pupils rise from it (`p.isle` in `atLesson`). `STUDY` 70/60/50 s instead of 130/110/90: only about a third of the lesson time is really attended, and nobody finished within 10 days.
- The king's three hung at rivers: `toward` forgot the bridge just crossed whenever its goal moved two metres. `suiting` keeps its own way with it. Within 12 m of the king on a campaign: 27 of 54 looks before, 188 of 232 after.
- War measured with `tools-temple/magic.js` (three peoples hostile from the start, every ruler given the three): 3 of 94 killed died by magic over 9 runs of 3 to 5 years. Hatred of the temple stayed at 0 to .1. Healing seen in every run.
- `kitOf`, `kit`: two looks. Temple (the king's three, the monk of a village): white, gold and the sign. Guild: leather, dark steel, a red badge. Looks only.
- `allied`, `allies`: the temple signs no treaty, so an ally is: no war, little anger on both sides, and a monk, the three or a blessing that ties them. The head village's flag gets a small one below it.
- From Ali's pictures on the tablet: `softMap` instead of drawn canvases (nearly clear pixels came back speckled), the ground ends round under the wall, the stairs are gold by day.

## Houses of their own (Riko, 25 December; Ali: «اتمنى البناء يتطور هم من يمهم»)

`DWELL`, `dwellAt`, `dwellVary`, `dwellPick`, `dwellings`, `rework`; on the page `makePlan`, `plansPanel` («بيوت من يمهم»). Off with `C.DWELL = false`: identical to e56 (1 land, 1.5 years). `DWELL.BLIND = true` is the control: they feel nothing and choose by chance.

- **What we wrote.** A plan is a list of rooms `[x, y, floors]` on a 5x5 grid, in the order they are built; the four grades say how many rooms and floors are carried out. From the shape alone: pieces needed, beds, heat lost through outer walls and roofs, dark rooms, a closed yard that keeps food, sway in a storm. How a change to a plan is drawn (add, drop, raise, lower, move, mirror, join two). That a sleeper feels cold, dark and crowding. That there is a taste at all, over five things (high, long, yard, even, stepped).
- **What is theirs.** Which plans exist, who copies whom, who tears a house open and changes it, who goes back to the old shape, which way a village's taste drifts: taste is inherited from both parents and shifted by the childhood house. No plan is drawn by us and none is marked good.
- One's own experience of a house weighs more than what was heard (`TRUST`): before that, hearsay won and nothing was learned. Crowded villages lean to roomier plans (`SHORT`), and half of the leaked cold reaches people (`NIP`): before that beds ran short and up to 6 a land died of cold.
- **Learning alone, no world** (`node tools/dw.js`, 16 runs, seeds from 301, with feeling against by chance): comfort .64 and .57 at year 10, .73 and .68 at year 60; how much one likes one's house .74 and .64 at year 60; villages differ from each other 1.42 times as much as inside themselves, 1.02 by chance.
- **In the game**, 4 lands (seeds 21 to 24), 12 years, one run each, on e54: with feeling / by chance / the old four shapes.
  - People: 1099 / 1056 / 1039. No gain claimed.
  - Comfort of the house lived in .706 / .678, higher on 4 of 4 lands but nearly nothing on two of them (.719 and .714, .690 and .687). How much they like it .719 / .649, higher on 4 of 4.
  - Beds 588 / 657 / 768. Dead of cold 13 / 4 / 3 (most on one land: 6). This is a price of it, small beside hunger and war, and not solved.
  - 18 to 48 different plans stand at year 12, on average about 2 changes away from the first. Villages do **not** yet differ from each other more than inside themselves; in the lab that comes after decades.
- A land kept by e56 opens, goes on with 12 planned houses and opens again with the same plans. Built page with r26: a 12-year land opens, goes on, no page errors, software GL. Not tried on a real iPad.

## e58: houses of their own go live (25/12, Riko)
- Branch `claude/project-thread-qpr0ui` (`03b29d4`) merged over e57. A land kept by e57 opens, goes on and opens again; no page errors; two large lands to year 2.7 without slips or dead of cold. The price measured above (cold 13 against 3 over 4 lands in 12 years) stands.

## The invented houses drawn to scale (Riko, 25 December; Ali: «شكلها حلو بس حجمها مو مناسب مع باقي البيوت»)
- `ROOMY`, `roomy` on the page: a room was 1.12 wide and a storey 1.3 to 1.45 high whatever the house, so on average it covered 4.7 square metres against 16 for the houses drawn before. Now the longest side comes to about 4.7 (rooms 1.24 to 2.1 wide), storeys 1.75 to 2.1, doors 1.6 high. Drawing only: the simulation, the plans and kept lands are untouched, and houses in a kept land grow by themselves when it opens.
- 274 planned houses on 4 lands of year 12: none reaches a neighbour; 60 touch the edge of a street and 2 a fence, 64 and 2 if the old houses stood there.
- The guess that crowded houses cause the deaths of cold was wrong: see «Cold only in winter».

## e59: the rivers near the spring, readable count, bigger houses (25/12, Riko)
- `spring` laid level ground over any river within `OASIS.EASE` (429 of 4756 river points over 12 large lands, 445 of 3181 over 12 small). Only the drawing suffered: `w.grid` was right, so people always had water. Now the bank falls off towards rivers too; `digRivers` (in `wake`, once) frees kept lands. Buried points after: 0. Checked with `tools-temple/river.js` on a land kept by e58.
- The line with the count sits on a pale plate above the name tags. The invented houses are drawn to scale (bdabb8d).
- Measured for later with `tools-temple/ally.js`: over 4 lands to year 5 the temple's allies were 54 of 390 state samples, always by a blessing that lapses in a year. No monk came at all: hardly any village lays a shrine (247 samples "no shrine").

## e60: the temple's village from the first day, the league, the guild seen from afar (25/12, Riko; Ali's wishes)
- `firstSee`, `foundSee(w, true)`, `SEE.START` 12: founders of its own within the first seconds, nobody taken from the others. A village founded this way takes no pilgrims unless it falls to `SEE.KEEP`. Kept lands without one still go by the old rule. Fewest people seen in it over 15 runs of 3 to 6 years: 10.
- `spread`: families above 32 go to allies only (guild pay takes others), up to 1.7 `AFAR` since the oasis lies far out, twice as fast above 45. It still stood at 55 on one land, 19 of them guild.
- `LEAGUE`, `league`: a ruler weighs an alliance four times a year. Before (e58) an ally was whoever had a blessing, which lapses in a year: 54 of 390 samples (14%). Benefits: `YIELD` on picking and on the growth of crops, mood +.05, blows x1.04, a gift monk who needs no shrine and no pay, and the keeper's word of peace goes first where an ally is attacked. `leagueFelt` is what the ruler notices of it.
- Measured, 6 lands (seeds 11 to 16), 4 to 6 years each, `node tools-temple/ally.js <dir> seed years enmity large yield`: with 1% allied in 320 of 521 samples (61%), 6 of 27 alliances given up by the ruler; with 5% 400 of 515 (78%), 0 of 22. One run each, so rough. Live: 1%, as Ali said; 5% is his to choose.
- Ali chose 5% on the card (25/12, 23:00 Baghdad); live since e60.1.
- The guild: a mast with a red banner that turns to the viewer, a plaque that keeps its size, a red pennon on the back of everybody in it, a button that takes the camera there.

## Cold only in winter (Riko, 25 December; Ali: «خلي البرد فقط في الشته هي فصول»)
- The chill of the air already came in winter alone (`warmth` never falls under -.35 in the other seasons). What leaked: a storm begun at the end of winter blew on into spring (up to 16 s); now it ends with the season. One that Ali sends by hand (`w.blown`) still blows, and chills, whenever it is sent. The ice outside the land chills all year (`C.SNOW`), as before.
- `cold` was also what a death was called when nothing hurt at that instant (venom, a wound a moment earlier). Now `p.ill` keeps what hurt last.
- 8 lands of year 12 carried on 2 years: health lost to cold is over 99% in winter, the rest on the ice at the edge; no death of cold in another season, before or after. Winter is unchanged, so a warm house is worth what it was.
- Who dies of cold: people outside at night, mostly far from their bed or without one, some of them soldiers, while beds stand free. Not crowding. On 4 fresh lands (31 to 34, 10 years) 1 died of cold with the invented houses and 5 with the old four shapes, so the 13 against 3 above is not a clear difference between the two.

## e61: griffins (25/12, Riko; Ali's wish)
- `GRIF`, `griffins`, `grifFly`, `grifBack`; page `makeGrif`. Only the temple gives them, to an allied ruler of rank king or above: 1, 2, 3. First the ruler, then the best fighters of the head village. They are kept in `w.horses` with `h.grif`, so riding, muster and saving are the horses' own. Not foals' parents, not cart horses, not ridden by others.
- Rider: 30% faster than a horse, over rivers, rock and fences, blocked by castle walls; blow x1.2 on top of a horseman's.
- War, 5 small-kingdom lands (seeds 1, 2, 3, 4, 7, all hostile from the start, 5 years, griffins given at every rank to see the effect, `tools-temple/grif-war.js`): killed 106 with, 134 without; 8 of the 106 by somebody on a griffin; villages fallen 2 against 4. One run each. They do not decide wars.
- In a normal land they are late: no ruler reached king within 4.5 years on the two lands tried.
- The guild's plaque is a third of its size from afar, so that it covers no names.

## e62: paradise (25/12, Riko; Ali's design)
- The temple's people live on Ali's island. `EDEN`, `w.eden = { c, x, y, a, px, py, n }`, `p.sky`. It is ground of its own, 122 m outside the wall, with real coordinates: `aloftAt(w, x, y)` tells it, and riverDist, height, wildAt, crowded, canSow answer for it. The page only lifts it by `ISLE.UP`.
- `w.count` is 0 for that home (`up: true`), so politics, war, trade and roads pass it by. Number there: `w.eden.n`. No ruler; Ali is the king.
- Below stays the old see village, now «قرية المغامرين المؤمنين» with the guild and all 8 guards (`HOLY.GATE`), from the first day.
- `goUp`, `comeDown`, `edenLife`, `foundEden`. The tower and the school teach the people above (`deskAt`). Who finishes goes to the guild with the family; above 24 a family goes to an ally with its own temple; monks for allies come from above too.
- Up to +10% body and gifts by years lived there (`reared`); births take the raw value, so it does not pile up over generations.
- King's three now from governor of a city (`SUITE.RANK` 1), as Ali agreed.
- Measured, one run each (`tools-temple/eden.js`): 4 peaceful large lands 3 years: 12 became 25 to 30, no deaths above; 2 hostile small lands 4 years: 29 and 29, 1 death (thirst). Slips 0, nobody on the wrong side of the wall.
- Lands kept from e61 (`kept.js`, 3 lands): nobody lost, no baby parted from its mother.
- With tower, school and one ally's temple built by hand at year 1 (`school.js`, 2 lands): 2 knights and a fire mage came down by year 4 on one, none yet on the other; families went to the ally on both.
- In a normal land nobody goes to an ally yet, as hardly any ally builds a temple. That is e63.

## e63: the temple of an ally and its door (25/12 to 26/12, Riko; Ali's design)
- `DOOR`, `temples`, `openDoor`, `opened`, `pactOf`, `withdraw`, `reply`. A temple is laid for what the chest can pay (0 to 8), volunteers build. Before, 10 coins were asked, and over 4 lands of 5 years only 2 temples stood; now every founding village of 4 lands built one, most within 1.5 years.
- As soon as it stands a monk comes down (`S.keeper`, `p.keeps`) and stays in it day and night, with 2 guards (`S.guard`, `holy.keep`) who do not march with the army. If nobody above is free, `templeMonk` makes one of the great house.
- Governor of a city and above goes up (`p.door`, `w.asks`): alliance, then a covenant of 3 years (`A.pact`), which opens the three protectors and, for kings, griffins. The page shows a card; after 30 s by the wall clock, or a day of theirs, `judgeAsk` answers.
- Fall of the rule (`S.line` against the present leader): monk and guards withdraw, the eldest child of the fallen ruler goes with them, the temple is half a ruin until the new ruler decides. The grown heir decides alone (`grownHeir`).
- Kept lands keep what they had for 1.5 years (`E.grace`).
- Measured (`tools-temple/door.js`, seeds 11 to 14, 4.5 years, peaceful, large, one run each): allied in 424 of 484 samples (88%), covenants 1, 2, 3, 0; rules fallen 1, 1, 0, 1; no slips. Hostile small land (seed 5): one temple in 4.5 years.
- Page checked with `tools-temple/gate.js`, new land and one kept by e62: save and reopen give the same temples, no errors.

## e64: an army above, a year of blessing, 13 dragons (26/12, Riko; Ali's design)
- `STORM`, `storm`, `w.raid` (phases up, fight, held, return, calm). An army at the main gate with none of the 8 guards left goes up if its leader decides so. Those above carry `p.door = { raid: true }`, so the island's own life does not count them.
- The gate village used to be conquered, or to give in, while its guards still stood. `gateHeld` stops both until the last guard falls.
- Won: `heldUp`, `blessed`; +10% harvest for that state for a year, nothing for the allies, no door leads up, up to 6 soldiers stay. Then `hostUp(w, R, true)`: Ali and 13 angels on dragons, which are horses with `h.grif.wyrm`.
- Nothing about who attacks was changed; no army reached this by itself in the test lands, all were put at the gate by the script (`tools-temple/gate8.js`), with steel spears and skill .6 or more. 14 at the gate: 11 dead, no guard fell. 30, 45 and 50: all 8 fell, 21 to 29 went up. Above, with the guards already gone, seeds 21 to 24, 21 to 24 soldiers: 3 won, 1 lost; repeated on 21 and 24: 1 won, 1 lost.
- Return: 2 full years in the sim, garrison of 4 and 6, retaken within 12 seconds both times.
- Page (`tools-temple/up13.js`; there the angels are weakened, to be sure of a win): new land and one kept by e63, saved and opened during the held year, no errors. Frame with 13 dragons 71 ms against 59 without, software drawing; not measured on an iPad.

## e65: the meeting (26/12, Riko; Ali's design)
- `COUNCIL`, `w.council`, `rivals`, `callCouncil`, `council`, `propose`, `answers`, `barred2`, `dismiss`; page `meetTick`, `councilText`, button `#meetb`, card `#meet`.
- Ali calls two rulers who are enemies and both have an open temple. Each decides whether to come (`comes`); they walk to their own door and go up. No fighting between the two states meanwhile. He proposes peace, alliance, trade, marriage; both have to agree, each by reasons that are shown (`weighed`). Nothing forces anybody. An agreement takes 5% off the anger.
- Marriage uses `couple` and `oneState`, as the royal marriage already did, and asks the two who are to marry.
- A small one in arms goes along (`laps`). `goUp` and `comeDown` used to leave a carried child of another family behind on the wrong side; now it goes too.
- Whoever stood above at night walked off to a bed in paradise (`homing`); not anymore while called.
- Seen (`tools-temple/meet.js`, seeds 11 to 15, anger put at .5 by the script, one run each): lands 11, 13, 15 met; peace refused in 3 of 3, alliance agreed in 2 of 3 (a common foe). On 12 and 14 nobody came in the tries made: anger, love of war, busy with an army. Royal marriages came about in two runs, one of them with the rulers' own characters.
- Page (`tools-temple/meet13.js`, characters made friendly by the script): new land, and one kept by e64 on a phone-sized screen, saved and opened in mid-meeting, no errors. In year 2 many lands have no two rulers who qualify yet.
- e65.1: `monkText` read the league by village and not by its ruler (`leagueOf`), so the page stopped drawing once a village under an allied ruler with a covenant had its own temple. Found by the building thread; reproduced on two lands before the fix, gone after.

## e66: the temple's places keep to a number (26/12, Riko; Ali's wish)
- On Ali's land in year 11 the adventurers' village held 230 of 420: guarded by 8 angels, out of every war, with nothing to stop it. `FLOW`, `flow`: 40 people besides the angels (its daughters too), paradise 30 (`EDEN.FULL`). Births ease above the number.
- Who is over it leaves, whole families, never the leader, the guild, guards or anybody on an errand: to an ally with a finished temple (`allyRoom`), else a free village of their own (`settleNew`, place by `farPlace`), else a peaceful village whose ruler agrees (`havenRoom`), else they wait. Over 30 too many: both of the first two at once. `roomFor` keeps a village from taking more than 40% of its number a year, or when hungry, cramped or at war.
- `tools-temple/grow.js` grows a land and keeps it, `on.js` carries a kept land on with another sim.
- One run each. Land 11 grown by e65 to year 11 (131 there, 352 in all): 63 after 1.5 years. Its first year: 48 starved and 21 fell to enemies, against 36 and 6 with the old code; 297 alive after a year against 338, and 322 half a year later. Land 12 (94 there): 50 after 1.5 years. Grown from new with e66: land 11 held 41 to 51 (angels counted) from year 7 to 11, where e65 had 139; land 12 43 to 48 from year 6 to 9.
- A small land may have no place for a new village by year 2; then they wait.
- Page: a ruler with `raise`, `annex` or `title` in mind showed «هسه: .»; a shut temple was called both being built and a ruin.

## Rulers' own guards (Ali: every ruler, village head to emperor, has guards of their own by rank)
- `C.OWN` 1, 2, 3, 5, 8 by rank, never more than one adult in `C.OWNOF` (8). `ownGuards` is called from `crown`: fighters, strong and near ones, from the village's own adults, who already follow the ruler or have no boss and do not dislike them. The guard's field is `p.liege` (not `p.keeps`, which is the resident monk's). The temple's three and its village are separate.
- `attend` keeps them near by day (`KEEPAT`), quicker when the ruler is in danger; `stepIn` puts one between the ruler and a beast. They take no craft or household work while on duty.
- A hungry village (`T.lean`, .42 in, .5 out) sends all but the first back to work (`spared`), unless there is a raid or the ruler is far from home. Without this, hunger deaths rose (272 vs 216 on 6 lands). A looser limit (.52/.62) left the rulers alone too often (17 killed vs 11 without guards).
- Final measure, 16 runs of 3 years: four kept lands, two seeds each, with and without guards: rulers who died 20 vs 26, by enemy or beast 9 vs 13; people at the end 2400 vs 2306; hunger 350 vs 345; killed by enemies 260 vs 363. Small numbers and very uneven between lands: in seeds 24, 122 and 123 more rulers fell to enemies or beasts with guards than without, or as many. A guard is within 10 m in 31-49% of samples, day and night, and within reach in 11-20%.



## The history book (page only)

Families, people and villages have a written story, under "كتاب تاريخ الأرض". Nothing in it is invented.
- `annal(t)` keeps every line the page tells (`W.annals`, last 5000) with the ids of the people and villages of the event it came from (`telling`). `noted(e)` puts the private ones on the person (`p.notes`, at most 60; `p.slew` counts beasts).
- `families()` starts from everybody without a father on record and follows the fathers' line; `lifeLines`, `lifeWords`, `familyWords` and `chapterName` turn that into Arabic. `openBook(how, x)` shows it: tale, kin, family, one, land, village. "اقرا قصته" on a person opens theirs.
- People who died before the page ever drew them are named when the book first meets them (`callIt`).
- It is all plain fields, so it is saved with the land. A land from before this has births, deaths and marriages from the start but news only from now on.
- Checked in the browser: a 12 year old land (365 people, 24 families) and a new one run 3 years (120, 28): no missing name, kept after reopening, no errors.

## A young wild (calmer first two years)

`C.CALM: [2, .45]`. When a land begins, beasts have 45% of their strength (`w.might`: bite and toughness) and reach all of it at the end of year 2 (`grown2`). Until then no wolf pack, eagle, giant, night raid or foray goes to the homes (`youngWild`); whoever walks into their land is still bitten. Lands made for teaching (`w.taught`) are unchanged, so minds still meet strong beasts. A land that is past two years is not touched.
The first visits after that are spread over a year: without it all of them came in the same weeks of year 3 (36 killed in years 3 and 4 against 24 before the change).
Six new lands, seeds 51 to 56, four years each: killed by beasts in years 1 and 2, 34 before and 2 after; in years 3 and 4, 24 before and 18 after. People at year 2: 139 and 144 on average.

e67 = the three sections above (rulers' guards, the book, a young wild), merged onto e66 and released together. Checked in the page with `tools-temple/book13.js`: a new land on a phone-sized screen and one kept by e66, opened again, no errors. A ruler's guard is never among those `flow` sends away.

## Legends (statues of heroes)

`HERO`, `deedsOf`, `greatness`, `legend`, `statues` in sim.js. At a grown person's death what they really did is added up: wars won and captives freed, enemies and beasts brought down (a beast's worth is shared among those who struck it), something nobody in the land knew before them, people fed and taught, and falling at the side of the ruler they guarded. From `HERO.GREAT` up they are a hero of their village (`w.statues`).
- Whether a figure is raised is up to others: only kin, the widowed and those with a bond above `LOVE` come, at most 4, and each of the 8 stones is a real one from a rock within 60 m. Not finished in `WAIT` years: forgotten.
- Children of the village from 3 up to grown, awake within 18 m of a finished figure, take after it: over 1.5 years of such time up to +.12 `nerve` (war, beasts, guard) or +.1 `gift` in the hero's trade (discovery, care). `p.idol` is whom they look up to.
- Who loved the dead is written down on the day of death (`S.mourn`), since bonds to the dead are dropped at once. The beasts brought down are in `p.bested`; an earlier try used `p.beat`, which is the place a guard patrols, and spoilt both. Several of one kind of beast count as the square root of their number.
- Measured, three kept lands (21 to 23) of 3.2 to 3.5 years with `GREAT` 2: heroes 7, 2 and 9, one finished figure in each, children who took after one 35, 5 and 7. With 4 there was no hero at all in 3 years on three lands. New lands have none in the first 5 years, as hardly anybody dies.
- Page: `makeFigure`, `drawFigures`; the event `hero` (died, begun, up, forgotten) goes to the news and the book.
- e68 = legends. Page checked with `tools-temple/hero13.js` (the deeds and deaths set by the script): kin finished 3 of 4 figures by themselves within a year; new land and one kept by e67 on a phone-sized screen, saved and opened with finished figures, no errors.


## Customs of each village
Nothing is assigned to a village; `customs`, `remember` and `atFete` in sim.js read it out of what its people do.
- Dish: `tasted` counts what each village brings home (wild, farm, fish, meat, milk), fading 7% a day. `F.dish` is the one it has more of than the others (`share² / (share in all lands + .05)`), and changes only for one that is 25% better.
- Whoever comes of age takes the village's dish (`p.dish`, `p.raisedIn`), for life and wherever they go, wears its sign (`drawGarbs`, one instanced mesh each) and has a 10% quicker hand for it.
- Feast: `markDay` keeps up to 8 days of a village (`C.CUSTOMS`, `CUSTOM.W` weights), each fading 15% a year. The greatest is the feast; another takes its place when it is worth 30% more. It is held in the same season, in the morning, not in a storm, siege or raid. Each one decides (`v > .5`), dances round the middle, eats from the chest and grows closer to those near. Three times with fewer than 3 people and it is dropped.
- A daughter village starts with a copy (`handDown`). A kept land gets its founding day the first time.

## Prayers (Ali: last of the five, real needs reach Ali, who decides)
- `pleas` (every second of the land) looks in each village with a temple and its monk (`templeAt`), and in villages of the same state within 130 m, for whoever is worst off (`needOf`: child, spouse or parent sick, child hungry, themselves sick, siege, a recent death, a hungry village) and wants it enough: need + strength of belief of either kind + chance > `PLEA.WANT`.
- They walk to the monk (`atPlea`), and it goes into `w.prayers`. At most 6 open, each person once in 1.25 years.
- `heed(w, Q)` is Ali's answer, from the page only. Nothing answers in Ali's place, unless Ali turns it on (asked for on 12-26): `w.prayAuto`, two buttons in the prayers panel, kept with the land and, for new lands, in the browser. Then `pleas` answers what is still bad after `PLEA.SOON` seconds of the land, with the same limits and the same store. Four kept lands of 1.5 years: 9 prayers, 7 answered by itself and 1 passed; by hand with nobody answering, 6 prayers, none answered. Food comes from `w.eden.grain`, one a day for each who lives above, at most 40. A day without an answer: faith goes down by .1 if it is still as bad, up by .06 if it passed by itself.
- The first version asked for love of the temple (`faith >= 0`): nobody prayed in 2 years, as nearly everyone's is a little below 0. Now 1 to 2 prayers in .6 to .9 year on three kept lands, and none on one whose temples had no monk.

Customs and prayers together, with and without, four kept lands of 2 years (seeds 321 to 324, one run each): people at the end 1102 and 1100, deaths 347 and 349, of hunger 145 and 141, no slips. So they cost nothing that shows, and the closeness a feast gives is not visible in the average bond either (1.67 and 1.72). 11 to 13 feasts and 1 to 7 prayers a land. Two new lands of 3 years (62, 63): 8 and 9 feasts, 5 to 13 of 24 to 33 people at each in the first, none dropped. Dishes come out mostly as wild fruit or crops, seldom fish or meat, and not once milk.

e69 (customs and prayers, released): seven of the eight kinds of prayer (all but a sick parent, which takes the same path as a sick spouse) were put on the page and answered (`tools-temple/pray13.js`), on a new land and a kept one on a phone, and a prayer that came by itself showed too. The panel's last buttons were cut off on a phone, so `#pray` and `#meet` now end inside the scene. The page says «الجنة» everywhere, not «الفردوس».

## A capital and its vassals (Ali: the village is crowded; nobles should build near it, village → city → kingdom → empire)
What the rules give is room, reasons and names. Whom a ruler raises, who goes along and what they build is decided by them as before.
- Why there were hardly any nobles: a new village was not in `w.realm` on its first day, so the knight sent to build it lost the title at once (`newVillage` now writes it). The temple's village also gave out fiefs that were free the next moment; it is left out (`isSee`). And land was only looked for 36 to 44 m away.
- Titles (`PEER`): knight, baron (a village), count (a city: `isTown`, 14 people or more with a village under it), duke (has a city under them). `liegeOf` is the direct lord, `headOf` the top one. `placeUnder` puts a new village under a nearer lord once the ruler has two of their own.
- Distances (`farPlace`): with `near`, 27 m from villages of the same state and 36 m from others; without it `C.OUTPOST` as before. There is no upper limit, so a village may lie up to about 140 m from the capital, beyond `PLEA.NEAR`.
- `C.RANKS` = villages, people, buildings, landed nobles, cities under them. A land kept by an earlier page keeps the rank it had for 4 years (`keepRanks`).
- `H.size` grows at once and shrinks after a year; it widens the core land and gives the place its name (قرية، مدينة، عاصمة). Halls: `gradeHall` in page.js.
- Dues (`DUES`): once a year a vassal sends a share of the chest with a person who walks the road; it can be robbed, lost, found or withheld. The lord sets the share (15 to 50%). Above 30% the mood falls and withholding grows. A hungry place (`T.lean`) sends no food, and nobody is taken from it to found a village.
- `streets` clears an earth road from each vassal to its lord.
- Measured on six large lands (seeds 11 to 16, 7 years, one run each), before (e67) and after: landed nobles at the end 3 and 13, vassal villages 15 and 28, the biggest of the three first villages 56 to 73 people and 30 to 62, all people 1843 and 1764, deaths of hunger 16 and 20. So the crowd spreads out; the 4% fewer people is mostly one land with a war (37 killed). Before the rules for hungry places, hunger was four times e67's.
- Page: `tools-temple/levels.js`, a new land of 5 years and lands kept by e69 at 3 and 4 years, saved and opened again, no errors. A duke has not come up by itself in a run yet; the walled castle was looked at by setting the title. A robbed due was not seen on the page, and nothing was tried on an iPad.

e70 (capital, nobles, castles, dues, released): checked on the built page with `levels.js`, a new land of 4.5 years and one kept by e69 on a phone, no errors, the same after opening again. Two kept lands (years 8 and 12) carried on for a year with e69 and e70, one run each: people 304 and 295, 363 and 337 (30 killed by enemies against 12 in the last half year), no slips. `on.js` prints LOST for pairs of temple guards who go back up; e69 does the same, so it is not a lost person.
- Small land, four seeds (21 to 24), 7 years, before (e67) and after: people 782 and 774, deaths of hunger 121 and 71, killed by people 150 and 207 (57, 0, 58, 35 and 43, 42, 117, 5), so the wars differ too much from land to land to say more. Counted by `tools-temple/war.js`.
- Seen there, before and after alike: from year 5 the phoenix guards of the guild's village kill people of villages it is at odds with, many of them no soldiers and beside the guild's own village (seed 23: 34 of its 61 killings after, 17 of 39 before, were guards killing people who were not soldiers). Not looked into yet.

e70.1 (temple guards leave the unarmed alone, released): the guards took anyone of a village at odds for an attacker when their mind merely put out `attack`, which it does without hitting anybody. Now someone who is no soldier counts only when they struck one of the village within `HOLY.WARY` seconds (`assailant`, `foulT`, `foulC`), and a guard's own mind no longer strikes by itself (`a.hit`). Four small lands of 7 years (seeds 21 to 24, `war.js`, one run each), before and after: guards killing people who are no soldiers 44 and 8, soldiers 18 and 4, all killings by people 207 and 144, people 774 and 854. The wars differ from land to land, so only the first number says much.

## Calling rulers up, and the thirteen on request (Ali, 12-26)
- `temples2(w)` lists every village with an open temple whose ruler can be called, whatever the rank. `callUp(w, [c…], all)` calls one, a pair or all of them into `w.council` (at most `COUNCIL.MOST`); each decides whether to come. One alone is asked with the whispers (`whisper` with `o.face`, +`COUNCIL.FACE` for being asked in person) or for a bond with one named village (`putTo`); everyone together settles pair by pair (`eachPair`, `agreed`). A ruler who came is not called again for half a year, one who refused for an eighth.
- `threats(w)`: a village without an open temple whose army is out against one with a temple. The page then shows «دز الـ13»; nothing happens without Ali. `sendHost(w, v, by)` sends the thirteen without Ali, once per attack (`m.spare13`), and they go up again when it is over. Angels no longer start a quarrel in a village's name when they kill a ruler who came along (`!q.holy` in the ruler's death).
- Answering by itself (`w.prayAuto`) makes no truce where the thirteen already stand.
- Keeping the land (e70.2, `keep.js`): `Shelf` opens its connection again after any failure, writes in two places in turn, and never overwrites a land that would not open; the page tells the reason and tries again every 5 s (`tools-temple/keep13.js`).

e71 (rulers, the thirteen, prayers by themselves, released): `call-node.js` on two kept lands and `call13.js` on the built page, a new land and a kept one on a phone: the list, one ruler, all of them, the proposals, opening again in the middle; the button of the thirteen, with an attack that the test set up; and one year of prayers answered by themselves (5 of 5 and 6 of 9). No errors, no slips. No attack of this kind came by itself during the tests. In a real war most rulers refuse. Not tried on an iPad.

## A noble's marriage (Ali: the head of a realm can marry any of its nobles into the other side's family)
- `matches(w, a, b)`: free, grown people of either state who have a title (knight up), govern a village under it, or are a grown child of such a one, each with the nearest free member of the other ruling family, else a free noble there. At most 25 years apart, no kin. In the peace meeting Ali picks the couple («زواج نبيل», after a peace or an alliance); in the meeting of all temples each two states take the highest title.
- Both rulers weigh it (`answers`, 'noble') and both of the couple must be willing. The states stay two and are allies for 8 years (`NOBLE.FOR` × `C.PACT`). Whoever governs a place stays there, the other moves. `oneState` and `w.royal` are for the ruling families only, as before.
- Rulers do it by themselves on a visit (`courtMatch`, from `betroth`): when their own family has nobody to offer, or one of the two would not stand second. At most once a year with the same neighbour.
- Titles from baron up only gave no couple at all on four kept lands, since nobody there had one and the governors of vassal villages had none either; so knights and governors count.

e72 (nobles' marriages, released): `noble-node.js` on four kept lands: couples found on three at the start and on all four 3 years later; in 3 years by themselves one marriage, on one land. On the page `call13.js` with NOBLE=1 (rulers and titles set up by the test), a new land and a kept one on a phone: picked, married, allied, no errors, no slips. Not tried on an iPad.

## Why there were no kingdoms (Ali, 26 December: many people, no kings; he guessed loyalty)
- Main cause, a fault: when the head of a vassal village died, the next one followed nobody, so the village was independent; and a head who was hungry could stop following like anybody, with the same result. Now it stays (`adrift`, in `villages`, and `kept` where `w.realm` is counted) until it decides to leave (`loyal`, `divide`), which clears `home.under`.
- Titles go with the land (`fiefs`, `home.fief`): who takes over a noble's place swears and holds it, unless they hate the ruler. A governor of 1.5 years (`p.held1`) whom the ruler likes becomes a baron. 14 people with 5 buildings count where the hall is not up yet.
- A city is 32 people, or 14 with a village under it. A village founded from a vassal place answers to that place (before, always to the capital, so cities hardly arose).
- `OATH`: a noble turns less easily on who raised them, no second upheaval soon after one, villages stay with the city they came from when its ruler changes.
- `C.RANKS`: king 3 villages, great king 5, emperor 7, and fewer buildings.
- All of the realm is asked to defend an attacked village, sister villages too (`helpers`), and its head counts on them when choosing whether to give in (`answer`). Each still decides.
- A vassal village that falls (`parting2`, `FALL`): each household chooses to go back to its city or change sides; the head and nobles lean to going back. Event `parted`.
- Dues go by the goods cart where the stone road is whole and a cart stands idle.
- Measured with `tools-temple/king.js`, four large lands (11 to 14) up to year 12, e70.1 and this: villages that fell away from their realm 61 and 16, coups 77 and 46, barons made 12 and 23, people 1293 and 1249. At year 12 no land had a king before; now each has one, with 5 to 7 villages. That was with 4 villages needed for a king and `FALL.ASK` .42; after it they became 3 and .6 (in the only fall seen all 14 went back), checked on the page only.
- Page: new land of 6 years and a land kept by e72 at 5 years, saved and opened again, no errors. Not seen: dues by cart, small land, an iPad.

e73 (kingdoms, released): with the final numbers (king 3 villages, `FALL.ASK` .6) `king.js` on two large lands (11, 12) of 9 years: a king on each, with 4 and 5 villages; two kept lands carried on for 3 years, no slips. Page: `levels.js` new land of 5 years, `call13.js` new and a land kept by e72 on a phone (meeting, noble's marriage, the thirteen), `keep13.js`: no errors. Not tried on an iPad.

## Where a house stands (Ali, 26 December: tidy building; «هم براحتهم يقررون»)
- Before: a house was turned the way its builder happened to look, so neighbours stood 20 to 25 degrees out of line, which is what chance gives (22.5). Small villages have no street, and streets are crooked.
- Now (`SITE`, beside `DWELL` in sim.js): a person knows up to four ways of setting a house (`p.sites`). A way is one to three steps told from a standing house (distance, side, turn) and how gladly it takes a place by a street. `houseSpot` picks one and finds the nearest place it gives (`siteAt`); by a street the house stands along the street's run (`alongStreet`). They remember, tell and copy ways, and change them; a ruler who cares for order is often followed. No village plan of ours is left: the old grid by the river (`lane`) runs only with `C.SITE` off.
- `rethink`: about once a year whoever lives in a house pictures each way they know there; if one pleases them more they mark it (`h.move`), and builders or they themselves carry it out (`shiftJob`, `moveHouse`), up to 9 m, for about a third of its pieces, half that for only turning it. The page redraws a house when `x, y, h` change (`g.stood`).
- What we gave, so nobody thinks it all came by itself: an eye for sighting along a wall (`SIGHT` .6: quarter turns come to mind more), an inborn liking for walls in line (`LINE` .4, inherited, can turn into its opposite), and neighbours' walls keep off up to a quarter of the cold inside (`LEE`).
- Measured with `tools-temple/lay.js` (angle between nearest neighbours, 0 is in line). Eight new lands (91 to 98), 2 to 3.5 years: 12.3 degrees with it, 20.1 without; people 1353 and 1375, deaths 29 and 19. Two kept lands (21, 24), 2 to 2.5 years: 16.8 and 21.9; people 625 and 634, deaths 263 and 265. Old lands change slowly, because what stands stays.
- With the feeling tied off (`SITE.BLIND`, lands 95 to 98) it is as tidy: 10.0 against 13.1. So the order comes from repeating a way and from the builder's eye, not from people finding out in two years which way is better to live in. What their feeling does over decades is not measured.
- Most villages do not hold to one way: 10 to 20 ways stand in a land of 40 houses, and about two in three houses have one of their own kind within 20 m.
- Also fixed: a merge had doubled the history book's tabs, the "read their story" button and two rules in index.html.

e74 (where a house stands, released): the page on a new land and on lands kept by e73 (meeting, noble's marriage, the thirteen, saving), no errors. Kept lands carried on for 2 years with e73 and with this, six pairs (new12 three times, old11, keep11, keep12): people at the end 2014 and 1932, killed by enemies 207 and 262, hunger 296 and 311, no slips. One land alone went from 405 to 261 and another from 307 to 374, so the wars decide it; no harm is shown, and none is ruled out. Not tried on an iPad.
## Treasury, granary, armoury, wages, and leaving for another village (Ali, 26 December, after Stronghold)
- Ali: every village has its own store for money, food and materials; its head shares out, pays and takes dues; it is guarded; who takes the village seizes it; its account is not the city's or the kingdom's. The farmer brings the crop, gets a share and a wage by the work and how much it matters, and so every trade, to the weapons. An ordinary person can leave for another village.
- `chestOf` now also holds wood, stone, iron, spear. `T.realm` is the ruler's second account: dues from below, and once a year the same share of the ruler's own village (`realmT`). It pays the ruler's own guards, stipends, castles, roads between villages, food for a march (`lend`) and food for a starving vassal village (`relief`, carried by somebody).
- `w.vaults`: { c, kind: mal | grain | arms }, put up by `vaults` as soon as there is enough to keep and by the ruler's ways. Until then things lie in the hall or the middle of the village (`stashAt`). `vaultPlace` is the only place that chooses the ground.
- Work: `prices` sets what a thing is worth by how short the store is and how well this ruler pays; `offer` is each worker's own judgement. `errand2`, `onErrand`, `counter`, `bringIn`: the load goes there on foot, the worker keeps `ways.part` (10 to 50%) and is paid the rest. Builders and smiths may take materials out. Farmers use the basket as before.
- Spears bought from smiths lie in the armoury; soldiers and guards without one are given one and bring it back (`p.lent`).
- Tax has a part by what is in the pocket (`VAULT.RICH`): coins used to pile up with people while every chest was empty. Outside winter part of the food is kept (`KEEP` × plan), the hungry are fed all the same.
- Guards by turns (`T.doormen`, `p.watch`, `onWatch`); not at night in winter. Thieves (`heists`, `onHeist`): own choice from hunger, nerve, dread, bonds and guards seen. Soldiers take a load each when nobody stands there (`plunder`). On conquest `seizeStore` takes both accounts, less what the winner leaves to eat, and one soldier carries it home (`w.dues` with `booty`).
- Leaving (`drift2`, `lifeIn`, `MOVE`): each household, four times a year, compares life here and in villages it knows; the other ruler has to accept them. Nobody with an office moves.
- The mind has no new inputs or outputs. `C.VAULTS = false` switches all of it off.
- Measured with `store-node.js`, four large lands (11 to 14), year 7, with and without: people 1054 and 941, hunger 38 and 60, killed by enemies 82 and 187. Four lands are few, so this only shows it does no harm. No slips. Before the final numbers it also seized chests in war and carried them home.
- Page (`store.js`): a new land of 4 years and one kept by e73, saved and opened again, no errors. For the pictures the test put up the houses. Not seen: an iPad, the land after year 7.

e75 (stores, wages, moving, released on top of e74): kept lands carried on for 2 years, six runs (new12 three times, old11, keep11, keep12), against the same six with e74: people at the end 2111 and 1932, killed by enemies 146 and 262, hunger 261 and 311, no slips. Page: `store.js` new and a land kept by e74, a noble's marriage on a phone, `keep13.js`, no errors. The wars differ much from run to run, so this shows no harm rather than a gain. Not tried on an iPad.

e75.1 (released): `lifeIn` read the chest of a village that had none yet, and that step threw (7 of 308 training lands of 12 years, found by the training); it now makes one (`chestOf`).
## Winter nights are learned (Ali, 26 December: they should get home at night)
- Who is outside in the dark of winter (`tools-temple/nightw.js`, share of all people, a night a year): about half. Mothers with a baby and the baby 6 to 24 of 100, soldiers 7 to 11, asleep on the ground without a free bed near 5 to 12, walking home 4 to 12. There are about 9 beds for 10 people. Of cold itself few die since cold is only in winter: 0 to 3 in 5 to 7 years of a new land.
- `DUSK`, `p.dusk`, `nights`: whoever lay in the cold more than 4 s remembers it in the morning and turns home earlier the next winter, up to 11 s before dark; whoever sat inside long before dark stays out a little longer; they do more as somebody does who slept warmer; children begin with the mean of their parents. `DUSK.BLIND` ties it off, `C.DUSK` off takes all of it away.
- A body wakes from the cold when a bed is free within `C.LODGE` (`did.woke`).
- Six new lands (81, 85 to 89), 5.5 to 7 years, with and without: on lands 86 to 89 35 of 100 (no soldiers counted) outside from the second winter on, 42 without; on 81 and 85 there is no clear difference. People 1492 and 1474, deaths 165 and 180 on all six, very uneven (one land lost 59 to an enemy). So fewer sleep outside; that fewer die of it is not shown. More beds would do more than earlier walking.
- Released with the bank of round 34 (exam in `bank/NOTES.md`). In the page a new land (3 years) and a kept one (2.5 years) ran without errors, and both came back after reopening.
- Relief to a hungry vassal village called `carry`, which no longer exists (it is `haul5`): the step of the land threw every time a ruler wanted to send food. Forced on kept lands: 3 and 4 throws before, none after; the food leaves, and one load was seen to arrive and one to turn back. It had never worked before this.

e76 (new minds, winter nights learned, relief fixed, released): built with `bank/r34_ali.json`. On the page a new land and lands kept by e75.1, a noble's marriage on a phone and `keep13.js`, no errors. The final bank, with Ali's newer lives in it, against r26 on four new lands of 6 years: 826 and 839 people, no slips; so level, as in the exam. Not tried on an iPad.

## e77: the island's three schools are for children, and one is of age at 15

- `C.ADULT` is 15 (work, a say, leading, home from school). Courting, marriage and children stay at 18: `C.WED`, `ripe(p)`.
- The great house, the tower and the school stand on the island from the first day (`island3`). Before, on two of three kept lands nobody had ever built them, so nobody learned.
- `lessons`, `sending`, `enrol`, `graduate`: a village with an open temple door weighs four times a day whether to send a child of 11.5 to 13, whom, and to learn what (`wish2`, by the ruler's ways, war, the sick, what the specialists before them were worth); the parents may refuse (`consent`). What the temple grants (`standing2`, `granted`) is half how true the ruler is to it, half how content the people are: 1 to 4 a year, magic only from 50%. Magic needs the gift, the other two do not. A child who hears 14 seconds of lessons is a specialist at 15.
- A pupil is `p.sky` with `p.pupil = { of, at, got, young, home }`; `lives(p)` counts who is of paradise, pupils from villages are not.
- `p.art` is for life: `choose` never gives another trade, `p.craft` is 'fight', 'mage' or 'monk', the ruler pays them like guards. `p.art.own` marks one who is not the guild's.
- Every child of paradise learns one of the three and goes down to the guild at 15 while more than 20 live above. This replaces the families that went to allies.
- `tools-temple/school.js` (node) and `school-page.js` (page).
- Three kept lands of 3 years and a new one of 6: 91 children set out, 61 came home with an art, 10 without, 13 did not reach the door in time, the rest still above; nobody with an art was seen in another trade; no slips. The bank was trained with adulthood at 18, so its exam does not cover this. Not tried on an iPad.


e77.1 (released): Ali's land stood still in years 9 and 10, whenever armies fought. `SKILL` on the page had no word for a mage or a monk, so the line about one of them killed threw; looking at one threw as well. three.js does not ask for the next picture after a throw, so everything stopped for good. Reproduced on e77 (`tools-temple/fault.js`), gone on e77.1. From now on no single mistake stops the land: `step` guards each person (`slipped`, counted in `w.did.slips`, text in `w.slip`), the page guards each event and each picture (`stumble`, a small line under the land). Same seed, 30 seconds of a kept land: identical with and without the guards. `tools-temple/long.js` runs the page itself on kept lands of 280 to 340 people; use it before a release that adds a trade, an event or a word list.

## e78 (released): whoever studied belongs to their village, and the three crafts have moves of their own (Ali, 27 December)
- Looks (`kitOf` 'V', page): the village's colour and mark (`mark`, `markOf`, also on its flags), wood, wool and steel, nothing of the temple's. The staff turns in the hand (`b.staff`). `deed` moves the arms, `drawSpells` draws bolts, bursts, mending and gifts.
- `moves`: mage and monk throw back whoever is within `SPELL.NEAR` (the mage with harm, the monk with a daze), a knight who strikes turns the sword on all within `REACH`. All cost `p.mana`. `noFist`: no hand blows while strength is left; then the staff.
- `spells`: a monk mends up to `BAND` at once, and those being mended take `KEEP` of the harm (`p.wardT`, in `struck`).
- `goMeet`: a knight or mage at home weighs whether to go out to a beast that comes at the village; `p.heart` learns from how it went. `graces`: fire warms, ice waters the crops, a knight drills grown-ups.
- `tools-temple/arts.js` (node) and `crafts.js` (pictures). Three kept lands, 2 years, with e77 beside it: casts 0/55/1 before and 0/35/20 after, moves 0 before and 7/21/30 after, people 300/311/310 before and 328/346/261 after: the wars differ too much from run to run to say more. No slips.



## e79, part one: the guild without a village, and the sacred blessing (Ali, 27 December)
- The guild has no farmers and no births. Founders are 12 fighters; it grows from paradise's schools and from people who join. `blessing`: food above `GUILD.EAT`, a spear, a coin a day under `PURSE`, and the guild's house built and rebuilt (`REBUILD`) with no crew; `clearing` makes room for it where the oasis is full (on 2 of 7 new lands it had never found a place). Nothing of it can be looted or seized, and whoever holds the island gets no yield (`boon`).
- Ordinary people left on old lands go in small groups (`homefolk`, `flow`); a married hireling may settle elsewhere (`p.settle`), singles may join, orphans go up.
- `threeWays`: at 15, when the village fell or lost its temple, the pupil weighs winning it back (`p.regain`, `goingHome`, a rising there), founding one, or staying a mercenary. The village begins as the temple's ally.
- `errands`: spears that guard a village (`p.hired.guard`), two beside its cart (`besideCart`), and a paid knife by night (`knifing`), never against the temple or its allies.
- `tools-temple/guildlife.js`: kept lands of 3 years with falls put in: guards hired 14 to 16, ways back 3 (1 won, 2 lost), found and stay seen; the knife has not been seen in a run by itself.

## The laws of war, the flag, and the family (Ali, 27 December)
- Ali: war does not take everybody; pregnant women and children never go; a woman goes only as a mage, knight or nun; one of every household stays, and an only child; a village whose army is out leaves guards and somebody in the ruler's place; every village has a ruler's house and a square with its main flag, and whoever pulls that down has the village; swords on the flag for an attack, a shield for defence; an army whose village fell behind it goes back, gives in, joins others or starves. A man may have up to three wives, a woman one husband, a family is a house and a field with the ruler's consent. All else is left to them.
- `LAW` (sim.js, before `wars`; `LAW.ON = false` is the old way). `stays(w, p)` says why somebody does not march. `trained(p)` is a knight, mage or monk. To help another village counts as leaving; at home anybody grown who is not with child may take up arms (`athome`, `p.local`), women too.
- `keepBack`: guards (`p.homeg`), how many is a habit of the commander (`tactics.keep`), learned like the others and raised by a quarter when the village falls behind them. `regentFor`: kin of the ruler or a noble, else the wife or husband, else whoever is trusted most (told so in the news). The regent answers at the door (`cornered`): fight, give in, change sides, ask for alliance; not leave the place.
- `mastOf`: where the flag stands, before the ruler's whole house, else in the middle; nothing is built on the square (`onSquare`). `w.siege[c]` is now the time the flag has been pulled at: enemies within 3 m stronger than the defenders within 5.5 m, 7 to 15 s by how many. Some of the winners stay by it (`p.occ`).
- `lostHome`, `w.exiles`: the army cut off. `whither` weighs going back, giving in and joining another village; men may leave their leader. While they are near the flag the village rises with them (`X.hot` in `sides`). `tactics.back` is learned from how it ended.
- An attacking army is smaller now, so it does not set out when too few answered (`LAW.DARE`), and a female ruler who is no mage, knight or nun sends another or nobody.
- `manors` puts up a house for every ruler of a village of 8 or more (`ownHall`).
- Marriage: `C.WIVES`, `matesOf`, `mated`, `canWed`, `joinTwo`, `partTwo`. A man's p.spouse is his first living wife, all are in p.wives. A second marriage needs a house, food and that the wives do not mind too much (`full`).
- `families`, `h.fam`, `houseYes`: the married without a house ask the ruler; a yes gives an empty house or lets them build (`p.wantHome`, `nest`). Fields were judged by the ruler already (`w.cases`). Beds stay open to others when it is cold, only less liked.
- Small lands 21 to 24, 8 years, laws of war on and off (families not in yet): people 809 and 831, killed by enemies 256 and 216, hunger 112 and 108, villages that changed hands 5 and 10. Off, pregnant women and people under 18 were in marching armies on all four lands; on, none. Armies cut off three times by themselves: one took the village back, one was lost, one joined another people. `tools-temple/cutoff.js` (put there by hand, 24 times): 19 took it back.
- Tools: `laws.js`, `lawwar.js`, `cutoff.js`, `laws-page.js`.
- The same four lands with families in and the flag's place held steady: people 853, enemies 219, hunger 116, cold 20 (9 before, most on two lands: not explained, watch it), the flag changed place 5 times (51 before), no slips. `family-page.js` checks wives, their panel and the news on a new or kept land.
- Found on the way: `consent` was the name of the parents' answer to a school too, so the house question is `houseYes`. The king's three and the ruler's own guards had their own way into the army, past the law; closed, as were hired mercenaries under 18 and a ruler under 18 leading abroad.
- Lands 21 to 24 again after that, merged with fb1b2b8: people 934, enemies 172, hunger 93, cold 16, villages that changed hands 7, nobody with child in a marching army, no slips. These few lands show no harm; they do not prove a gain.
- The ruler's guards under 18 defend at home only. Lands 22 to 25 with the final code: people 810, enemies 260, cold 22, nobody under 18 or with child in a marching army, no slips. So from one run to the next the totals move between 810 and 934 (without the laws 831): no difference shown either way.

## Prisoners, the white flag, families of the fallen, and each village's own laws (Ali accepted these, 27 December)
- One block before `wars`, `RULE` (`RULE.ON = false` is without them), run every 20 steps by `holdings`. The world gives the choices; who rules, how the years went and what the neighbours do decide.
- `capture` (from `yields`): a soldier who gives in to a soldier is `p.captive = { by, of, t, who, tried }`, walks to the winners' square (`onHeld`), eats from their store, cannot be struck, neither fights nor steals. `judgeCaptive`: the ruler weighs ransom (paid by the captive's ruler or family), an offer to stay (the captive decides) and letting go (cools the hate). `L.capQ` learns from what came of it. At most a fifth of the village is held, and no more than `RULE.KEPT` of a year; peace, or the captors' village falling, frees them; unguarded at night they may slip away. Rulers are not taken, nor hired people, monks or the temple's.
- `whiteFlag`: a ruler at war who is losing may ask, and gives part of the store; the other weighs it. Yes: every village of both sides is at peace for `RULE.REST` of a year and the armies go home. `N.flagQ` learns whether asking works. `w.white[c]` shows the white cloth on the flag.
- `bereave`, `shares`: wives or husband, children under 18, and parents with no other child of somebody who fell under arms get food (coins if there is none) for a year; how much is the ruler's (`ways.give`).
- `rulesOf(w, c)` is `T.rules`: `thief` fine, jail or exile; `winter` even or by work (`p.brought`). `rulings` looks back once a year at thefts, hunger and mood, keeps, changes, or copies a neighbour it knows and is not at war with. `sentence` applies it in the store and, from the second time, in a field. Nobody with small children is sent away. Thieves know the law and weigh it (`RULE.FEAR`).
- Small lands 21, 24, 31, 33, 8 years, with and without: people 943 and 934, killed by enemies 213 and 167, hunger 77 and 91. The runs differ too much to call any of it a gain or a harm. With: 50 taken, 34 went home for a ransom, 6 let go, 4 white flags accepted and 9 refused. Thieves are rare in these lands (6 caught at a store), so the laws on thieves are hardly tried yet.
- `tools-temple/holdings.js` (node, also checks for broken numbers) and `holdings-page.js`.

## Goblin nests in the desert (Ali, 27 December)

Ali: villages of goblins that multiply, spread, do not farm, raid and steal; they live in the desert where nobody builds; ordinary food makes them grow slowly and little, eating people faster and more; "above all do not kill its soul, freedom and learning". Any adult is caught, man or woman, never a child, a pregnant woman or one with a baby; no gore.

- `C.GOBLINS` switches it all off. World: `w.gob = { nests, next, ate, stolen, fell }`; goblins are `w.beasts` with `kind 'gob'` and `b.nest`. Numbers in `GOB`.
- We wrote: body, hunger, nests (`gobs`, `gobPlace`, `layNest`, `endNest`). First nest after the calm years, from 30 people on, never by a village (30 or 42 m) nor by the oasis (46 m). At most 14 in a nest, 22 or 36 in a land, 2 or 4 nests.
- They decide: `raiding` (which village, how many, whether at all: weights over what the nest sees, corrected after every raid), `gobThink` (each goblin: crop, store, catch, fight, home; learns from what came of it by an eligibility trace, `lesson`), and the young take after the two who brought most.
- `GOB.BORN` is an instinct written by hand. Training before release (`tools-temple/gob-learn.sh`, eight rounds, eight lands) was not better: 100 and 90 raids, food .64 and .73, caught .25 and .29, lost 1.70 and 1.93 a raid. So it was left out.
- They ambush whoever is out alone on the way; one goblin can carry off somebody below half health, sooner with others holding on (`GANG`). A captive sits in the pen `KEEP` 1.3 days, then is eaten: 3 young, and everybody in the nest a little stronger.
- Answers are the people's: `rescue` (own ruler sends or not, each one goes or not), `purge` when a nest keeps robbing, or the guild (`J.nest`); what worked is kept in `T.gobs`. Whoever breaks a nest brings half its food home. The calls for savages and nests share `capt`, `holder`, `inCage`, `saving`.
- Eight kept lands from year 3.3, three years, first nest at once, seed 5: 1858 people with goblins, 1878 without (1383 at the start); single lands differ by up to 55 either way. Same speed (186 to 284 s against 200 to 291). No slips. Killed by goblins 7, eaten 2 (one land), nests spread on 2 lands. Most nests are down or dwindling after two to three years. Counted before the merge with e77.1 and before small nests were let recover a little (`M.length + 1`); after both, four lands for two years, no slips.
- Page (`tools-temple/gob13.js`): new land, land kept by e77.1, phone size: no errors, same land after reopening. In a young land with a nest put down by hand at year .4, 4 people were eaten in under a year and it still grew from 64 to 91.
- Not tried: iPad; longer than three years; the guild without its village; the new war laws.


## Levels, mana, the mage of the dark, Ali's gifts (Ali, 27 December: «حركات مميزة وقوة تخلي وجودهم مهم بالأرض»)
- `LVL`, `earn`, `levels`: 1 to 100 for whoever has an art, 1 to 30 (`PLAIN`) for everybody else. It comes from wounds given in war, kills, defending one's own village, hunting by the size of the beast, and healing. `levelNeed(n)` = .25 (n - 1)^1.75. At 100 a blow and what the body bears are 2.5 times those of level 1 (`vigor`, `stout`). Levels die with the person.
- `MOVES`: ten for each road (fire, ice, monk, knight, dark), one each 10 levels. Ordinary people have none and no mana for any. `tap` takes mana from `p.mana`; it comes back fast at rest, slowly in a fight.
- Nothing says when to use a move. `useMoves` weighs the moves a person knows and also waiting, by `p.worth5` (move + how many foes); `weigh5` looks 4 s later at what it did to foes and one's own and corrects it. A beginner asks what the known ones near them think. What we gave: the first guess of .5, and for the gifts .2, .45 or .75 by the number of foes, so that they are not wasted.
- The dark road (`darkRoad`) is a mage's own choice from 18 and level 10, for life: boldness, little belief, somebody lost to an enemy, beasts brought down, a ruler who loves war. The pull is drawn once per person (`p.pull5`); drawn anew each half year it made 5 of 8 mages dark on one land. The village is proud or afraid.
- `callShade`: only kinds that mage hunted (`p.bested`), from scorpion to a medium dragon (level 80, one at a time). The dragon needs a wound given to the dragon or a share in felling a giant. A called beast costs mana, has a time, stays near, and goes when the mage dies.
- Guild: the wage of a hired one is (3 with an art, else 1) + level / 20; hard jobs are taken by those whose level fits, and lower ones shy away.
- `BOONS`, `bless`, «هبة علي»: a ruler, spouse and their children have mana without moves; Ali may give one of them one gift at a time: king's shield 3, war cry 3, healing light 2, phoenix wing 1, sky's wrath 1. The holder decides when; not inherited; Ali alone renews it. It is not aimed at the temple's people, a shield from it does not soften their blows, and the wing does not lift whoever they felled.
- Tools: `tools-temple/lvl.js` (land), `fight5.js` (forced fights), `boon.js` (gifts), `lvl-page.js` (page).
- Forced fights against armed ordinary soldiers, 4 each: knight level 1 beats 3 and loses to 5, level 100 beats 5 and 3 of 4 times 8; fire 60 beats 2; dark 30 beats 2, dark 90 beats 4; monk 100 beats 3; an ordinary level 30 beats 1 and loses to 2.
- Are wars bloodier with levels? Nine new lands of 9 years (11 to 13 before the gifts, 21 to 26 with everything), each with the same seed without all this: killed by enemies 531 and 650, people at the end 2601 and 2549, hunger 256 and 213, no slips. The first three alone said 188 and 128, the next six 343 and 522 (fewer on five of the six). So levels do not raise the deaths, and `STRONG` stays. Whether they lower them is not shown either; the wars differ too much.
- Is level 80 reached? Four of them (21 to 24) went on to year 14: the highest passed 80 in year 9, 11, 12 and 12, and by year 14 the four best stood at 91, 100, 100 and 100. Mostly monks and mages. A dragon was called without our hand on two of the four, in years 12 and 14.
- All five gifts were used by the ruler's own choice in a forced fight. The page (new land, desktop and phone size): called beasts, moves, list of the highest, gift row, saved and opened again, no errors.
- With the family law a ruler may have three wives: all of them are of the ruling family for mana and gifts (`royal1` saw only the first). A goblin brought down is worth 5 (`BEAST.gob`).
- Not done: an iPad; the minds' exam does not cover this world; a gift renewed or used on a real long land.


## e79 released (27 December): guild and blessing, laws of war, goblins, levels, together
- Tools: `all.js` (everything on a land, with slips and their place), `guild-page.js` (the guild's news on the page).
- Four kept lands .7 year against e78: hunger 36/28/25 against 36/39/25, enemies 7/4/11 against 26/2/36. Two of them two years: 276 to 343 and 352 to 316 people. No slips. One run each: no harm seen, no gain proven.
- On the page: a land kept by e78 opens and goes on, a year on two large lands with nothing thrown, phone size with goblins. A paid knife was put in by hand to see it work (one done, one caught); not seen by itself yet.
- Not tried: iPad. Still to come: prisoners, truce, the families of the fallen, each village's own laws; then the minds again.
- Merged with e79: large land 41 for 5 years (`all.js`), small lands 21 and 33 for 7 years, a new and a kept land on the page: no slips, no broken numbers. Hired people of the guild are still never taken prisoner. Not tested: iPad.

## e80 released (27 December): prisoners, truce, families of the fallen, village laws
- `all.js`, 1.5 years on two large kept lands: 276 to 324 and 352 to 348 people, no slips. `long.js` most of a year on a third, `fault.js`, and a land kept by e79 opened and went on (`holdings-page.js old`): nothing thrown. Not tried: iPad.

## e81 released (27 December): the monk of a village's temple is alone (Ali)
- The two guards who came down with the monk are gone, on kept lands too (`temples` sends them up). The 8 of the gate stay. Because guards no longer stop it, enemy soldiers pull a temple down only when there are more of them within 7 m than armed, waking people of the village.
- Three large kept lands, a year each after 6 to 8 such guards went up: no slips, no temple pulled down. Not tried: iPad.

## The goblins live by themselves (Ali, 27 December, after his first try)

Ali: they were as weak as the savages; one campaign and they were dead, because they had no food but the winged. Their village should come with the others from the start, grow desert plants such as thorn and cactus, and eat animals; the winged are only a way to multiply faster, and they love war. He also saw captives getting away by themselves. This replaces «do not farm» and «first nest after the calm years» above.

- The first nest is there from the first day (`GOB.START` 12). Raids and catching still wait for the end of the two calm years.
- `toils`: by day each goblin tries the plots (`N.plots`, planted and picked), hunting (`GOB.HUNT` 48 m, wild animals only) or drill, sees what came of the time (`b.work`) and does more of what paid; the young take after their parents. A full store leaves time for drill, which makes the body a little stronger (up to `STRONG`).
- War for its own sake: `N.war`, different in each nest, passed on to daughters, moved by how raids went; the longer since the last one, the more it pulls. Hunger counts less than before. Wounds given count as a gain.
- `N.stand`: once a nest has lost that share of its own at home (or its pen is broken), the rest run and begin again elsewhere in the desert with less than a third of the food; those who broke it get half. When none is left at all others come after half a year to a year.
- Growth: `SLOW` 2.2 births a year at most twice that, only with a good store; a person eaten still brings three at once. At most 18 in a nest, 32 or 48 in a land for births from food and people alike; splitting starts at 14.
- Captives: each had a chance to slip away about every second, whoever stood by, so many did. Now only when no waking goblin is within 12 m of the nest's middle. A monk who lives in a temple (`p.keeps`) is never carried off.
- New large lands 31 to 34, five years, with and without: people 776 and 760; goblins at the end 18, 35, 0 (others were due) and 36; captives slipped 1 of 25; eaten 18, 13 of them on land 32. Small lands 35 and 36, seven years: 398 with, 459 without, more of it wars between villages. No slips, same speed. One run each: no more than that is shown.
- Page (`gob13.js`): a new land, a land kept by e81 with its nests stripped of the new fields, phone size: no errors, same land after reopening. `gob-new.js` runs a land from its first day. Not tried: iPad.

## e82 released (27 December): the goblins live by themselves
- `all.js`, 1.5 years on two large kept lands: 276 to 337 and 352 to 343 people; `long.js` most of a year on a third; `fault.js`: no slips, nothing thrown. Not tried: iPad.

## Hunger in late years (27 December, released as e83)
Ali: many starved, and the villages were not farming. Looked for the cause before changing anything, on large lands grown with the page's minds to years 9 to 13 (`starve.js`, `food.js`).
- The war laws do hold: 7 to 14% of the grown are away in a village at war, 14 to 24% before the laws. But a raided village kept up to a third of its grown standing with a spear, farmers too.
- Hunger comes in peace as well, from about year 7 to 9, and grows with the people: stores empty all year, 15 to 20% hungry, farmers under a fifth to a quarter of the grown and about as many or more fighters. Short tests and small lands do not show it.
- Why nobody went back to the fields: a trade is weighed again once a year, and the call of the fields was weaker than the skill in the old trade.
- Why more farmers alone did not help (tried first: a half more farmers, the same number of plants): a farmer sowed about one and a half times a year. Ripe fruit up to 34 m away came before sowing; three seeds at most; and on the way to the field they turned about without getting nearer. Minds fresh from the bank do the same, so it is not a mind that wears out over generations.
`DEARTH` in sim.js: `dearth` measures want per village (how low its people have run, less the store); it calls louder to the fields and has the hungry weigh their trade sooner; farmers are not taken for walls, streets and statues meanwhile (`tills`); a farmer who defends the home works on while no enemy is within `SEES` (`tillsArmed`); with fewer than `FIELD` plants a head they sow before they pick (`sowsFirst`); a `pouch` of nine seeds and one kept from each fruit picked; `toField` walks them there and stops to sow, as `onErrand` and `forage` do for others. Nobody is told what to be: skill, gift, the lord and an art still weigh. No new inputs or outputs of the mind.
- `hunger-ab.js`, four large lands from year 11 or 13, a year and a half, two runs each, without and with: dead of hunger 161 and 105; hungry fewer in all eight (18.4% and 15.6% on average); people at the end 2640 and 2739. One run had more dead of hunger (1 and 7, in a land at war).
- A land kept by e78 at year 6, three years on: dead of hunger 37 and 16, hungry 24.6% and 12.5%, people 264 and 321.
- Page: `long.js` on a new land, a land of year 11 and the one from e78, `fault.js`: nothing thrown. Not tried: iPad.
Still open: hunger is less by about a third, not gone. Farmers spend much of the day looking for their own food (`fruitAt`) and walking to prayer and feasts; one to two fruits a head rot each year on the plant while stores stay empty, so bringing ripe crops to the store is the next thing to look at. Of all grown, a quarter are still fighters. Training the minds on this world may help the walk to the field too.

## e83 released (27 December): farmers get to their fields
- `all.js`, 1.5 years on two large kept lands, e82 and e83: hunger 67 and 34, people 360 and 408 (new12); hunger 40 and 44, people 343 and 327 (old11). No slips. A land kept by e82 opens and goes on. Not tried: iPad.

## e84 released (28 December): new minds, bank/r42_ali.json
- Same world as e83, only the bank changed. Exam on e83, 96 lands, year 13: people alive 317.9, with r34_ali 300.2 (difference 17.8, standard error 6.4, higher on 58 lands); killed by enemies 13.0 and 16.9 of 100, hunger 2.0 and 2.8. It ties with the taught mind alone (316.5). Build: `python3 bank/build.py bank/r42_ali.json <out> enemies`.
- A land kept by e83 opens and goes on, `long.js` on a large kept land: nothing thrown. Not tried: iPad. Ali's games now collect in home_42.


## e85 released (28 December, Ziko): the harvest reaches the store
- `REAP` in sim.js: anyone fed and of age who is no fighter, with ripe fruit within 16 m, may bring it to the store for the same kind of offer as wood and stone (`inPay`, `gleans`, `toBarn`); whoever carries a harvest walks straight. Farmers still sow first. No new inputs or outputs of the mind.
- `rot.js` says whose crops rot and what farmers do with their day; much of all that rots stands in the temple's village, which is not hungry.
- Six arms on 16 large lands grown by the page's minds to year 11, a year and a half, two runs each (`hunger-ab.js`, workflow `lab.yml`, runs 52302292267 and 52304856877), against e84: into the store .60 and 1.13 fruits a head each year; hungry 6.71% and 6.05% (difference -.65, standard error .22); dead of hunger 5.3 and 4.4 a land (-.9, error .5, not proven); people the same; rotted 1.76 and 1.63. It was chosen as the best of six on the same lands, so the true gain may be smaller.
- What did not help: farmers leaving the seed for ripe fruit (store 1.20, rotted 1.25, but a tenth less grown and hunger the same); looking farther (28 m) or a lower offer.
- Still open: hunger is less, not gone, and rot went down little.
- `long.js` on a new land and a large kept one, `fault.js`: nothing thrown. Not tried: iPad, `all.js`, a land kept by e84 opened and saved again.
- Page: a new one on Ziko's account (Ali, 28 December), since Riko's cannot be opened from there.

## e86 released (28 December, Ziko): the land of the two rivers (Ali: «ارض اكبر مثل ارض العراق»)
Ali's whole wish and the order of the work: `projects/peoples-iraq-land.md` in the home repository. His condition: the freedom to think, build and learn stays, «او راح تموت العبه». So the land, the materials, the costs and the needs are ours, what they do with them is theirs.
- A third size, `IRAQ` in sim.js, `Life.sized(2)`: radius 150 m (108 before, 1.9 times the ground). `wideLand` on the page is now 0, 1 or 2; a kept land keeps the size it was made with (`true` counts as 1). `C.IRAQ` marks everything that holds only there.
- North is -y. `twoRivers`: the western river comes through the western desert, the eastern one from the mountains, near each other in the middle, joined in the south. `groundAt` says what kind of ground a place is; new kinds `highland`, `heart`, `plain` (`KEEPS`: trees, rocks, soil, animals). Little stone in the middle and south, on purpose: the next stage is materials.
- `warmAt(w, q)` is the weather of a place, `CLIME` its numbers; everything that asked `w.warmth` about a person or a house now asks this. Crops grow in winter in the south (`southness`), at half speed. `stormAt`: snow storms hardly hurt there.
- First homes: one people in the north, one in the middle, one in the south, which is which differs. Villages farther apart: `OUTPOST` 58, `NEAREST` [44, 58] for places of the same realm and for everybody else's (27 and 36 on the older sizes). `farPlace` weighs the soil; no rule puts a capital in the middle.
- Measured (`rivers.js`): six lands with the page's bank, two to three years: about 134 people after two years and 154 after three, 129 and 146 on the one land of the older size run beside them; nobody dead of cold. A step takes about 14% longer at the same number of people.
- `long.js` on a new land and one kept from e85, `fault.js`, and the new `oldsave.js` (a land kept by the e85 page opens in this one with the same people, homes and hour, goes on and is kept again): nothing thrown. The tools need `CHROME=/path/to/chrome` where playwright has none of its own.
- Not tried: iPad, and the years after the third on this land.
- Correction (28 December, night): `starve.js` and `rivers.js` loaded `enemies/sim.js` as it is, and the hooks of the bank are only put in by `bank/patch.py` when the page is built. So every land they grew had the taught mind and its mutations, whatever bank was named. It showed when r42 and r46 gave the same 16 lands to the last death. What this touches: the two lines measured with `rivers.js` above, the lands of run 52315043928 (370 to 523 people at year 11, 8 to 11 villages, no slips: true of the taught mind, not of r42_ali), runs 52374632087 and 52374651626 (they compare nothing), and the lands grown by `starve.js` for the harvest of e85, where both worlds had the same minds but not the page's. `bank/exam.js` patches the world itself and is not touched, nor is `long.js`, which runs the built page.
- Now `tools-temple/banked.js` patches the world for these tools and stops the run if anybody has no mind of the bank.
- The minds trained on e85 (run 52307298722, now `bank/r46.json`): 342.8 alive at year 13 and r42_ali 326.6 (+16.2, standard error 7.2) on the older sizes, hunger .7 and 1.2 of 100. On this land they are being compared again, seeds 61 to 76 with each bank: `lab.yml` runs 52377608200 (r46) and 52377624837 (r42_ali), both with the materials and fences of e87.

## e87 released (28 December, night, Ziko): what they build with, fences that rise, a seat that can move, palaces
Page version `1798491263-d496`, bank `r46`. Everything new holds only on `C.IRAQ` lands (a land kept by e86 is one too and gets the new rules when it is opened).
- **Matter.** Clay pits (`layPits`, entries of `w.rocks` with `clay`) by the rivers and in the south. A carried stone may be clay (`p.clay`); houses and walls remember what they are made of (`h.mat`, `madeOf`). Northern wet eats brick (`seasoned`). Everybody leans to what held in their own hands (`p.likes`).
- **Fences** start as wood; a ruler may order them made firm (`firming`, `masonry`, `layFirm`; `w.paleK` 0 wood, 1 stone, 2 brick) and may pay for better houses (`homes`).
- **Ranks** now ask for works as well as people (`RISE`, `byWorks`); what was earned before stays (`w.risen`).
- **Seat.** `throne()` lets a head weigh the villages of the realm (`seatWorth`: soil, folk, nearness, walls, safety, trade) and move there (`moveSeat`). `w.merged` has to be turned over too, or the realm goes back to the old seat.
- **Palace.** `beginPalace`: a new building on ground of its own (`palacePlace`: dry, reachable without a bridge, room for the rings), one or two ring walls, `THRONE.PIECES` stones carried there by the crew. It is slow: about 10 to 20 pieces a year with 60 people, so a palace takes some two years and the rings longer. Nobody has finished one unforced in a test yet.
- Crews: those with stakes in hand stood still when masonry was ordered (fixed: the stakes go to the heap); a crew hauls from up to `PALE.HAUL` m, ten stones a sled.
- **Minds**: r46 against r42_ali on this land, seeds 61 to 76, year 11: 480.0 and 478.6 alive (+1.4, standard error 12.5), no slips. On the older sizes +16.2. So r46 is on the page.
- Checks: `long.js` on a new land and on one of 530 people with a palace, `fault.js`, `oldsave.js` with lands of the e85 and the e86 page: nothing thrown. `long.js` opened lab lands with the wrong size (108), people outside it froze; fixed (`wideLand: 2`), it prints deaths now.
- Not tried: iPad.

## e88 released (29 December, 1:15 at night, Ziko): carts, camps, the ram, wet ditches, a mind for the village's layout
Page version `1798496152-018c`, bank `r46`. Everything holds only on `C.IRAQ` lands.
- **Wains** (`WAIN`, `w.wains`): two or more who go over 40 m need a cart (4 wood and work), pulled by hand; one alone may walk. An army that goes far needs a camp and a loaded cart before it marches (`needWains`, `fedArmy`); lost carts are taken with their food. Campaigns last longer over long ways (`farther`).
- **Ram** (`RAM`): not known at first. Who tears at ring walls, or sees an attack fail, ponders (`p.wit`, `ponder`) and may think of it; log and roof are their own choice, children and people nearby pass it on (`passOn`). Built at the camp (`makeRam`), goes for one piece till it falls (`ramAt`), walks round rivers and ranges by `toward`, fills ditch cells in its way. Ring walls are much harder by hand than before.
- **Ditch** (`MOAT`, `moatWish`, `digMoat`): a ruler's wish; dug cell by cell for pay, water comes from the river and, once finished, under the gate ways (`underGates`).
- **Layout** (`PLAN9`, `planOf`, `lookAtPlans`): each ruler has a picture (spokes, ring lane, where fields and houses go), compares the village with the others every two years, keeps it, changes it or copies. Road crews work in gangs (`gangWay`).
- **Measured** (lab run 52392111200, 16 lands, year 11): 482.9 alive, 480.0 with the piece-2 world (run 52377608200); no slips. 27 calls to war and 3 marches; e87 as released, on four of the seeds grown here: 281 alive, 6 marches (the four in e88: 439, 3 marches). In those 16 lands nobody thought of the ram, one ditch was finished and no palace. Layouts: 229 kept, 189 changed.
- The ram breaks a wall in `siege.js` (KNOW=1 gives the knowledge, NEAR puts the army before the wall, EASY keeps it alive): 5 to 10 blows, one to three pieces down. A whole campaign from thought to broken wall has not been seen by itself yet.
- Checks: `fault.js`, `oldsave.js` with e85, e86 and e87 lands, `long.js` on a new land and two lands at war: nothing thrown. Not tried: iPad.
- To watch: do armies march often enough now; does the ram come up by itself in later years (wars are rare here before year 11); palaces are slow.

## e89 released (29 December, Ziko): names, the temple's gifts, masters, stone trade, weary realms, river years, the story
Ali tried e88, sent nine pictures («بعد تحتاج شغل»), asked for the first two groups below and left the rest to us: «انت رتب الباقي بأفكارك المهم تحافط على روح العبه / واريد طريقه يصيرون اذكى بالبناء». Only on `C.IRAQ` lands unless said. Page version `1798549302-58de`, bank `r46`.
- **Pictures:** villages farther apart (62 to 98 m, was about 47), smooth fences and borders, the header readable at night, the reported error guarded (`L.roseBy`).
- **Names:** غيث and ميس are gone from the lists and the bank; `renameAll` renames a saved land once (`w.renamed`).
- **Gifts** (`AEGIS`, panel «نادي الحكام», `kingSheet`): 13 royal horsemen for a year (`royalGuard`, two kings at most, they protect and never conquer); the holy alliance (`w.vows`, three years: a frightened ruler may ask, Ali may offer and be refused, nothing holds without Ali; six temple guards go when two or more enemies attack; marching on the temple or an ally breaks it); `templeGift` food, coins, wood, stone, iron into the village's store. `oath.js` checks them.
- **Masters** (`MASTER`): the old cap of 120 houses for the whole land (`MAXH`) was why new villages stayed at 3 to 8 houses; it is 300 now. Masters raise a house with a crew, learn from how full the houses they built are (near, out, better), teach pupils, and pupils go to help other villages.
- **Stone trade** (`MART`): a village that has stone and wants coin may sell to one that wants walls and has none; the sellers must know rocks one can walk to (`openWay`). A village that cannot fill a cart stops trying for half a year.
- **Weary realms** (`TIRED`): far villages of a big realm lose loyalty and may leave; a melted village never does.
- **River years** (`NILE`, `tides`, `w.tide`): droughts and floods; canals and levees are thought of (`ponder`), wished by a ruler, dug by the wall crew.
- **Story:** `epic()` in page.js, the book's tab «القصة».
- **Measured** (lab run 52523547220, 16 lands, year 11): 506.9 alive (e88: 482.9), 161 houses at the end, no slips. War stays rare: 25 killed by enemies in all 16 lands. Seen in the sim: two stone loads sold on land 61, two carts robbed on land 70; some sellers still wander without finding rock and give up.
- Checks: `long.js` (a new land, and one at war from year 11), `fault.js`, `oldsave.js` with e85, e86, e87 and e88 lands, `hands89.js` (every new button, the news, the story, flood, night). Not tried: iPad.

## e90 (29 December, Ziko): room between villages, reasons for war, a mountain is its own wall
Ali tried e89 on the iPad, sent three pictures, said «كله تمام / وسوي اي فكره تعجبك بس حافط على روح العبه». Only on `C.IRAQ` lands; bank `r46`. Page version `1798557509-7ec9`.
- **Room** (`ELBOW`): no house nearer than 24 m to another village's house (`tooNear9`); first villages at least 76 m apart; settlers may live up to 38 m further from water. A village short of house ground (`fullness`, `full9`) looks kindlier on high houses, masters may raise a third floor, and its ruler sends families off to found a village.
- **Reasons for war** (`CLAIM`, `wrongs`, `claimWish`, `sayClaim`): a ruler may ask another for stone, for water in a drought (from whoever lives upstream, `above9`), or pay for a robbed cart. The other agrees at a cost or refuses; refusals grow hate up to a feud. Nothing is forced. Step 5: `want` and `claim` stood behind daily work (a ruler takes the best of all wishes) and never came up; their weight is raised so a ruler gets round to them.
- **Cart robbery in peace** (`waylaid`) exists but nobody did it in any measured land.
- **Stone sellers**: good rocks were marked bad each night; only time spent trying counts now (`Q.tried`).
- **Mountains**: fences, borders and fields stop where the ground rises over 4.6 m.
- **Page**: news of asking, agreeing and refusing (`claimNews`), help text.
- **Tools**: `tally.js` counts wars, claims and trade on a land; `claims.js` forces every claim; `lab.yml` honours `years` (12 or more: also year `years`).
- **Measured** (same 16 seeds, year 15, per land):

| | e89 | e90, step 3 (before the weight) | e90 as released |
|---|---|---|---|
| alive | 645.6 | 664.3 | 616.5 |
| houses | 221 | 193 | 183 |
| villages with a house under 14 m from another village's | 4.2 | 1.3 | 1.7 |
| typical nearest foreign house, m | 11.4 | 23.8 | 21.1 |
| feuds / calls / marches | 1.2 / 1.9 / .5 | .7 / 1.1 / .2 | 2.4 / 6.8 / 1.0 |
| killed by enemies | 23.9 | 9.7 | 45.4 |
| claims (agreed / refused) | - | 1.0 (.4 / .6) | 3.2 (1.9 / 1.4) |

  Runs 52534307052, 52538555318, 52543296374. The cost: about 30 fewer alive than e89 at year 15 (within what lands differ by, not proven), two thirds of it war dead; and fewer houses.
- **Error found by that run** (land 72, 352 slips, older than e90, rare without wars): a summoned wyrm or giant biting a beast in wartime asked for the beast's enemies and stopped that tenth of a second. `foesNear` takes the place apart from the person now; `shade.js` repeats it (150 slips before, 0 after). The 16 lands were not grown again after this two-line change.
- Checks: `fault.js`, `oldsave.js` with e85 and e89 lands, `long.js` (a new land for 6 years, an 11-year land for 1.7), `hands89.js` with the new news. Not tried: iPad. Distances hold for new building; houses already standing in a saved land stay.

## e91 (29 December, night, Ziko): terms of peace, refugees, stone roads
Ali sent seven pictures of e90 without a word (years 10 to 17) and then: «سوي الي تريده وخلي الأفكار الي تحب وحافظ علي روح العبه». In them the blue village had lost about 137 people to war and was taken, and never asked for peace. Bank `r46`. Page version `1798580957-5dde`. Holds on every land, not only `C.IRAQ`.
- **Why nobody asked:** `whiteFlag` needs `afield` (an army on the march between the two). In lands 61, 70 and 72, continued from year 11, all 37 people killed by enemies fell with no army past its muster, most with none at all, so the ruler was never asked. `whydie.js` counts it.
- **Terms** (`TERMS`, `parleys`): `cost9` remembers what each realm lost to each other one (fades over 2.5 years; a saved land fills it from its last dead). Once a season a ruler at war weighs peace (`peaceWish`: ways, nerve, dead, strength, hunger, number of enemies, hate, what was learned), sends word (`sendWord`, takes as long as the way), offering `pay`, `tribute`, `wed`, `land` or nothing. The other weighs it (`hearWord`), may ask one thing more, either may refuse. Peace is 2 to 3 years, 3 to 4 with a wedding. A tribute (`dues9`) is paid yearly or refused by whoever rules then; a village handed over may stand alone. `peace9` on the ruler and the village's store is what was learned (held, broken, regretted), 60% passes to the next ruler. The white flag stays as it was for armies in the field; both use `standDown`.
- **Refugees** (`REFUGE`, `refugees9`, `p.fled9`): from a village that bled or was taken; the host's ruler decides (openness, store, a craft that is missing); they teach the young their craft (`refugeTaught`), some go home when it is quiet.
- **Page:** the grey patches on roads were paved cells whose stones lay under the ground picture; stones lie on top now and there are enough for 12000. Trodden ground shows its most walked line. «ولا ولا» was a missing name for mage and monk (`LACK`). Bar buttons are smaller and fit one line with twelve. News, war list, counters and help text for peace and refugees.
- **Huts and wells along the temple road** in the pictures: not found in the lab's lands; most likely set down by hand. Not touched.
- **Tools:** `whydie.js` (who dies to enemies and why; `TERMS=0` for without), `parley.js` (every pair of realms weighs peace with 2, 6, 14, 28 dead), `peace-page.js` (news, roads, bar on a kept land).
- **Same land from year 15, two years, with terms and without** (one run each): with the first settings land 70 0 killed by enemies against 17, 619 alive against 590; land 72 41 against 50 (25 with the released weights). Land 73, released weights: 28 against 9, a war that began there and ended when the loser handed over a village; single lands differ a lot.
- **Measured** (the same 16 seeds, year 15, per land; runs 52543296374, 52610606261, 52616363387):

| | e90 | e91, first weights | e91 as released |
|---|---|---|---|
| alive | 616.5 | 600.6 | 622.7 |
| killed by enemies | 45.4 | 42.7 | 25.8 |
| dead of hunger | 4.8 | 7.8 | 4.3 |
| calls / marches / feuds now | 6.8 / 1.0 / 1.4 | 7.6 / .6 / 3.3 | 5.1 / .6 / 1.4 |
| words sent / agreed | - | 1.0 / .5 | 2.5 / 1.4 |
| refugees | - | 24 | 5.8 |

  The first weights changed nothing: a big realm hardly felt its dead and hate held rulers back. Now the dead count by the root of their share, a war without end counts (`feud9`), hate counts less, and fewer families leave at once (they take food for the way). No slips. The worst land (74) still had 77 killed.
- Checks: `fault.js`, `oldsave.js` with an e90 land, `long.js` on a new land (1.3 years) and on land 70 at year 15 (.3 years), land 73 (.3 years), and land 72 (.4 years, before the last weights): nothing thrown. Not tried: iPad.
- To watch: do rulers still fight enough; does one village lose too many refugees; do tributes get refused and wars start again. Open from before: nobody robs a cart in peace, no ram or finished palace by themselves.

## e92 (30 December, Ziko): a realm that holds, rulers who look ahead, food with a moving worth
Ali sent eight pictures of e91 (years 3 to 10), then: «حلو بس بعد تحتاج تطوير بالبناء والحرب والتحرك والتفكير والعقول والاختراعات والاقتصاد الخ». Bank `r46`. Page version `1798646725-3c48`.
- **Villages that "became independent" eight times:** the king moved the seat to a town of another people (`moveSeat`). The rule in `villages` that a ruler does not come under another people's by a word cut the old villages off every 50 steps, and the rule above it (`under`) put them back. `inRealm`: who is in the realm already stays until they decide otherwise. `split.js` repeats it on land 70 (8 splits before, 0 after); `REVOLT=1` shows that one who does break away stays away.
- **Goblins:** a lost attack on a nest teaches (`T.gobs.need`: how many more go; `hire`: how readily the guild is paid). A won one eases it.
- **Looking ahead** (`AHEAD`, `foresee`, `T.plan9`, `L.ahead9`): once a season a ruler without a plan weighs the winter store, roofs and spears. The worst worry over a threshold becomes a plan of two or three steps, which only leans on `focus`, `pay`, buying and what is kept back. The result moves how gladly it is planned again and how much food a head a winter is held to need; 60% passes on. Card line `planSay`, news `planNews`.
- **Worth of food** (`worthNow`, `T.worth9`, .5 to 3): by the store against the need, half way each season. Carts go only from cheap to dear, at the mean of the two; inside a realm it is still free.
- **Page:** the log and the odd list counted years from 0 (old lines are raised once, `year1`); villages with one name get «الثانية» (`ownName`, `twins`); names of beasts are grouped and make room (`foeOut`); the hint no longer touches the title; the temple's own `seat` events were told as a moved capital with "undefined".
- **Measured, e92 against e91 from the same kept lands of year 11, two years, twice each (run 52785072445, 32 pairs; e91 first):** alive 556.69 and 557.44 (difference 0.75, error 2.71), hungry % 2.17 and 2.23 (difference 0.06, error 0.11), killed by enemies 11.12 and 9.19 (difference -1.94, error 2.45), farmers % 27.31 and 29.47 (difference 2.16, error 0.58). So plans do no harm and do not yet lower hunger.
- **16 lands grown to year 15** (52616363387 e91; 52773892044 the fixes; 52778043828 all of e92): alive 583.6 / 597.0 / 556.0, error of the difference about 68, so nothing is shown either way; no slips. Per land in 14 of them: 59.5 plans, winter plans good in 27 of 40, roofs 5 of 9, defence 2 of 5. Only 7 food a land was sold between realms: trade is still tiny.
- **War in years 8 and 9 was left alone:** lands of the lab are as quiet then (3 to 27 killed by enemies by year 11 in four e90 lands, most of the war after that).
- **Tools:** `hunger-ab.js` ran lands of the two rivers at the wrong size (180 of 550 froze to death); it takes `SIZE` now, and `lab.yml` passes it. Run 52783676934 does not count. `compare.py RUN RUN` compares grown lands, `ab.py RUN` the pairs, `plans.js`, `names-page.js`. The artifacts' host differs by run and some are refused here; the jobs' logs can always be read.
- Checks: `fault.js`, `oldsave.js` with an e91 land, `long.js` on a new land (1.1 years) and land 73 (.75 year); a plan survives keeping and opening. One save timed out in `long.js`, which blocks the page for long stretches; not seen elsewhere. Not tried: iPad.

### Next, in order (Ali's wish of 30 December; one version at a time, each to be felt in play)
1. Economy: carts that carry more than food (wood, stone, iron, spears), each with its worth; a village leans to what it makes well and sells it. Why is so little sold between realms: roads, coins, or no wish?
2. Inventions: they pass between villages by teaching, trade and refugees, and give something real in work or war.
3. War and movement: scouts before a march, formations, a side that is losing pulls back; tidier walking on roads and in crowds.
4. Building: try a way, look at what came of it, keep or change it.
5. Minds: train the bank on the world of e92 (`minds.yml`); release only if the exam is not weaker than `r46`. Plans to look at: defence plans fail too often.
Mind the iPad's speed with each.

## e93 (30 December, Ziko): Robin, the hidden one; the summoner walks at night
Ali: «اريد تسوي الي شخصيه اكدر العب يها مثل لعبه القاتل المختال اكدر أتسلل أتنكر واختال الي أريده», named him «روبن», then robbing the treasury for others or himself, and helping rebels against a failed ruler. And: «ساحر الاستدعاء اشو اختفه».
- **Sim** (block before `const api`): `ROB` constants, `p.rob` (low, garb, mark, sus, hunt), `w.robin9` (bag, cases, known clothes). Everybody has eyes with reach and side (`robEyes`, `robSeen`, `robOdd`); dark, trees, houses and a low walk shorten them. `robCan` lists what is within reach and the page shows a button for each; `robDo` does it.
- **What follows is not written:** a killed ruler leaves the usual heirs and quarrels; `robWorld` finds the dead or the missing goods, and the ruler blames by hate, so an innocent village may be blamed. `wary9`: more own guards, also at night, forgotten slowly, passed to the heir. Real goods move: 60 coins taken were 60 gone; the bag stays in `w.robin9`, and goes back to the chest when he is caught.
- **Rebels:** `robStir`: each weighs mood, bond, nerve, hunger and thanks. In a sour village 6 of 14 joined and it grew to 11 by word of mouth; in a glad one 0 joined. A rising of itself was not seen in a test (the band stood at 7 to 11, strong enough only when more than the loyal); left to play.
- **Page:** `#scene.rob`, `robText`, `robGo`, `robSheet`, `drawRobin` (what each sees, laid on the ground, green, orange, red), `robNews`, clothes in `kit` (`R...`). The camera of whoever is played comes in front of a hill (`eye.cut`). Hoods had their opening at the back (also monks).
- **Summoner:** 3 to 9 on a land, but they called a beast once in years, only with a foe in front of them. `nightWalk`: one with full power may walk the dusk with a beast they have hunted. It goes for beasts only and costs half. The list «العب بواحد» names the dark mages.
- With `nightWalk` off a land goes on exactly as in e92 (`same.js`, 2400 steps).
- **Measured against e92** (runs 52805291672, 52810638094; 32 pairs, two years): hungry 2.23 and 2.55% (error .14), alive 557 and 552 (3.4). Run 52812802112 throws the same dice but nobody walks (`{"DRY":1}`): the first 10 pairs show the same rise (3.37 to 4.14), so it is the luck of these dice, not the walk. Read the rest with `ab.py 52812802112`.
- Page version `1798655738-a107`. Not tried: iPad.
- **Tools:** `robin.js`, `robin-page.js PORT DIR/ land.bin OUT garb|king|roof|end`, `keep-robin.js`, `same.js`, `darkmage.js`, `darkpast.js`.

### Next, in order (Ali, evening of 30 December; tell him when each is ready). His words and the plans: home repo `projects/peoples-iraq-land.md`
1. The arena (ساحة المحاربين). 2. The demon king and the land of beasts. 3. Their language. Then the older list under e92 (economy, inventions, war, building, minds).

## e94 (30 December, Ziko): the arena (ساحة المحاربين)
Ali: an arena like the Romans', bets, prizes, champions, statues; solo, then groups of five; villages come by choice, the winner must; he gives the prize if he wants, else it runs by itself; a yearly flag; wars may be settled by champions.
- **Sim** (`ARENA` block before `const api`): the temple finds neutral ground (`arenaPlace`) and calls a cup each year from year 3 (`callCup`). A ruler weighs it (`arenaMind`, learns in `arenaLearn`); the holder of the golden flag must come. Phases walk, fight (solo then team), gap, crown. In the cup whoever falls lives (`p.fell9`), and foes do not touch each other there. Fees, pot and bets are real coins.
- **Duels:** after a refused peace word a ruler may dare the other (`dare`, `openDuel`), one against one or five; arms rest until it is decided; to the death only if both rulers are hard. The loser pays and stops, or breaks the word, and then every ruler trusts them less (`endDuel`).
- **Page:** `#arenabar` (bars, watch, come down as Ali, give the prize, hide), `makeArena`, gold flag beside the village's mast, 🏆 on the champion, `#cups` list.
- **Tools:** `arena.js` (TREACH, DEATH, FLAG), `mid-cup.js` (saved and opened again while a cup is under way), `arena-page.js`.
- **Checks:** a cup with a forced holder who lost the flag; a duel kept and a duel broken; a cup kept and thawed during the walk, on to the crowning (not saved during a fight); Ali gives the prize; an e93 land opens; `fault.js`. Teams may be smaller than five when some do not arrive. `long.js` hit its time limit at year 11.08 with 0 slips.
- **Against e93** (run 52816339843, 30 of 32 pairs, two years; WISH was .37 then, .3 now, so a few more come): alive 548.4 and 547.3 (error 3.6), hungry 2.67 and 2.96% (.24), killed by foes 13.2 and 8.1 a land (2.9), born 114.3 and 109.4 (1.9: fewer births, watch it).
- Placebo of e93, all 32 pairs: hungry 2.58 (.15), alive 552.9.
- Page version `1798657189-9045`. Not tried: iPad.
- **Next:** the demon king, then their language.

## e94b, e94c (30 December, Ziko): the arena goes up to paradise, and the fights are real
e94b: Robin's `hostile` slip (`S.c` -1), the ring stands from the first day. Ali then watched a cup: «ماكو شي حقيقي، ماشفت قتال», and asked for this (all his): in the sky by paradise, ready from day one, holy transport up and back to the same spot, only those who take part on the sand, guests in seats by village, a long corridor of statues before the arena, year 3 and then every two years, and when wars need it; warriors and mages only, nobles too in wars, never women against men.
- **Sim** (`ARENA` block, rewritten): `arenaPlace` is beside `w.eden`, `A.h` the way of the corridor, `statueSpot(A, row, sex)`. `liftArena` moves the arena of an older land with its statues and gives money back (`A.v` 2 marks the new one). `rise9`/`home9` are the transport; `atRing` runs first in the loop over people and skips all else, so hunger stands still. `ringer` says who may fight, `cats9` makes the four categories (solo and groups, men and women; one with a single village falls out, `G.off`), `next9` leads from round to round, `crown9` pays all winners; the golden flag goes to who won most (solo 2, group 3). Uneven groups fight with the number of the smaller one. `peace9`: no new war between those who sent fighters. `cupNow` is Ali's button.
- **Bout:** greet, circle, strike, ward, give way, stagger; nothing is lost but by a blow that lands (`hurt9`). A mage throws an orb that flies and can be dodged, half shielded against another mage. `arena-fair.js`: warrior against mage 53%, knight of magic against mage 64 to 72%, iron spear against mage 55 to 65%; a bout is 12 to 19 s on average (5 to 45), and 9 s more to walk in, greet and lie.
- **Page:** `makeArena` (rock, sand, seats, corridor), `watch9` turns to the side of the pair, to the winners, then into the corridor; whoever stands in front of the lens is hidden; names of the ground are not shown up there; rings on the sand in village colours (`side9`: white for the second if both flags look alike). `aliRing`: Ali goes up alone, his angels stay below.
- **Tools:** `arena-sky.js cup|duel`, `arena-sky-page.js start|bout|fall|teams|crown|ali`, `arena-fair.js`, `arena-old.js` (an e94b land in the middle of a cup), `arena-mid.js` (kept and opened in the middle), `arena-first.js` (first cup of a new land). `arena.js`, `arena-page.js` are of the old ground arena.
- **Checks:** cups, duels (kept, broken) on four lands, 0 slips; everybody back on their spot; an e94b land in the middle of a cup opens, statues moved, coins equal; kept and opened in the middle of a bout and of the crowning. New lands: 4 seeds, first cup at 2.00 (year 3): two held, two fell out because rulers would not come, so `WISH` went from .3 to .12 (not run again on new lands).
- Page version `1798661460-ebe7`. Released from the e94 line: the working tree also holds Robin's first batch (e95) and `FIEND` (off). Not tried: iPad.
- **Next:** e95 Robin (leap, wings, bow, sleep arrow, smoke, he makes his tools without limit), e96 horse and eagle, then the demon king, their language, the older list.

## e95: Robin moves and has tools (30/12, 23:31 Baghdad)
Ali: «ممكن يطفر ممكن يطير عنده أسهم ... مثل القناص ... أسهم منومه قنابل دخان», and of the tools: «ليس محدود خلي يكدر يصنعه».
- **Moves:** `robLeap` from the ground to a roof and from roof to roof; again in the air opens short wings (`robAir`). Keys: F leap, B bow, X smoke, R tools; pad: A leap/wing, B low, RB target or arrow, D-pad up tools, down smoke.
- **Bow:** `robAim`, `robOdds`, `robShoot`; the page's scope (`scopeOn`, `scopeCam`) stands at his own eye (his body is hidden meanwhile) and `onMark9` keeps it on the mark until the thumb moves. No shot through a house, a wall, smoke, or a hill (`robHill`).
- **Smoke:** those in the cloud cough 4 s, nobody beyond arm's reach makes him out for 6 s (`rob.veil`), all hunters run to the cloud and give up unless one sees him after it. Hunted by 5: 61 s became 20, 53 became 7 on two lands. In the middle of a walled fort, on foot he still falls; smoke and leap: free in 7 s unhurt (33 s by leaps alone).
- **Craft:** he picks up wood, stone, herb as he goes; `ROB.MAKE`: 4 arrows = 1 wood + 1 stone, 2 sleep = 2 arrows + 1 herb, 1 smoke = 1 wood + 1 herb. No limit; standing still is the price.
- **Checks:** all scenes of `robin.js` and `robin-kit.js`, `keep-robin.js`, `robin-fuzz.js` (5 seeds), scope and shot in the browser at desktop and phone size: 0 slips. `same.js`: with nobody playing, 300 steps are the very same as e94c. An e94c land opens and goes on. A cup in the arena runs as before. `FIEND.ON` is false.
- Page version `1798662697-f567`. Not tried: iPad, a real pad. **Next:** e96, the horse that comes at a call and the eagle that watches.

## e96: Robin's horse and eagle (30/12, 23:47 Baghdad)
Ali: «حصان ممكن يصيحه ويغرب، نسر يراقب بيه».
- **Horse:** `robCall9` whistles; it is put 24 to 34 m off where few look, `robSteed` runs it to him (round houses, `hop` over walls and water), and he is in the saddle when it arrives. It is `h.rob` and also `h.sky`, so nobody else rides it and `ascend` takes it away. Rider: `STEED.PACE`, seen 1.3 farther, heard at 5 m; no killing, robbing or bow from the saddle; leap goes from saddle to roof. Hunted by 5 on land 70: free after 26 s riding, 60 s on foot (one run each).
- **Eagle:** `robBird(w, to)` with `mark`, `vault`, `home`; `robWatch` flies it, `robSpied` gives what it has shown (guards, the chosen one, the vault; held 10 s), event `cry` when a guard near him looks his way. 45 s in the air, 10 s rest.
- **Page:** `steed9`, `bird9`, `drawBird9` (marks drawn through walls). Keys H and V; pad X and L3. X no longer strikes for Robin (RT does); "nearest one" moved from L3 to the first line of the target sheet.
- **Tools:** `robin-steed.js horse|flee|eagle|leave`, `robin-steed-page.js`; `robin-fuzz.js` and `keep-robin.js` know both.
- **Checks:** 0 slips; kept while riding with the eagle up and opened again; an e95 land opens; `same.js` equal to e95 with nobody playing. A name tag «undefined» shows in lab lands (test names only); not looked into on a real land.
- Page version `1798663622-e7ea`. Not tried: iPad, a real pad. **Next:** the demon king (`FIEND`, off), their language, the older list.

## e97: the king of fiends, magic in the arena, bows in hand (31/12)
Ali: «كل ١٠ سنوات يطلع ملك شياطين», «ذكي ... يكاثر الوحوش ... يحدد قادة ... يمحي القره مو يحتلها هدفه إنهاء المجنحين»; and of the page: no mages in the arena, nobody uses arrows.
- **King** (`FIEND` block): omens from year 10 (`omen13`; an older land: about a year after it is opened), rises a year later, again every 10. `seat13` finds his castle, dens breed hounds, torches and brutes, `captain`s are named, scouts bring what they see (`F.eye`), `plan13` weighs strength and picks a way (storm, ring, lure, night) from what paid before (`F.ways`), `raze13` wipes the village out, its people flee (`flee13`) and may come back later (`comeBack13`).
- **`F.wrath`**: every beaten attack makes the next army harder and its bite deeper (+.5, at most 1.5), a razed village calms him by half. `b.wr9` is on the beast only while the war lasts. Once the village is empty he does not turn back before three quarters of the army is gone (`SURE`).
- **People:** rulers make truces (`amity13`), send help (`help13`) or a host to the castle (`raise13`, `host13`). Standing dens shield the king near his castle, so they fall first. Hosts used to melt away because work took their feet; they walk by their own nav now (`Q.nav`, `atHost` again after `provision`).
- **Page:** `makeFiend`, `makeDread` (NOT `makeKeep`, which is the village keep), `drawFiend`, `fiendBar`, `fiendPage`, `fiendNews`; "إيدك" has the group ملك الشياطين (call now, see, remove).
- **Arena:** mages were weighed 1 to 2 against 3 to 8 for warriors, so nobody sent them, and most mages live in the temple city, which was left out. `mettle` puts them on one scale, `sends` always has a mage in the five if there is one, and the cup has its own magic class (`magics`), open to the guild.
- **Arrows:** whoever had a spear never used the bow, and nearly everybody has a spear (land 72: 53 bows, 1 without a spear, 0 bowmen). `bowman(p)` lets each choose by aim, bow, skill and nerve; `alarmed` villages make and fetch arrows; bowyers serve archers within 22 m. How many bows a land has still differs a lot (53 and 1).
- **Tools:** `build.sh OUT`, `fiend.js` (R, OFF, SAVE), `fiend-page.js` (idle, omen, kin, war, ruin, storm, magic), lab mode `fiend`.
- **Checks:** storm, war, ruin, castle, phone looked at; an e96 land of year 15 opens and goes on; kept and opened mid-war; cups on two lands, mixed 0, slips 0.
- **Robin suspected in the clothes of the place** (Ali, 31/12): whoever lost the clothes wakes after 26 s and every villager then knew them for half a year (red in 2 to 4 s); a full thumb on the stick counted as running (`p.v > VMAX * 1.05`, his pace is 1.3); a guard within 4.5 m wondered at anybody. Now `robOdd` wonders at deeds: creeping, climbing, aiming, the vault or the ruler close by; known clothes only for who lost them, or a guard at arm's length. `robin-calm.js SIM land`: e96 cried out in 2 to 15 s in 6 of 7 cases, now only creeping and the hood.
- **Lab** (runs 52995537621, 52997755997 partly read): 2.6 years, 24 reigns, 4 villages razed with `WRATH` .35; five years with .5, 8 lands, 24 reigns: 11 villages razed in 8 reigns, the king killed in 6, alive about 593 against 618 without him.
- Page version `1798734896-d988`. Not tried: iPad.
- **Next (Ali: all of it today):** Robin's second life (e98), fire as a discovery (e99), then sea and island, tower. His words: home repo, projects/peoples-iraq-land.md.

## e98: Robin's second life (31/12)
Ali: «يدخل ويسوي نفسه شخصيه منهم ويشتغل ... بس هو روبن بالحقيقه الثانيه»; married, a child; a soldier who may kill the commander, his own or the enemy's; unseen by night he is not found out, and found out he comes back as another. An actor and circus player who was wronged.
- **Sim** (`MASK` block before `const api`): one body, two lives. `p.mask9` = who he is by day, `w.robin9.me` the living one, `w.robin9.past` those he was. As a villager `p.rob` and `p.knight` are off (`maskPut`), so all of the village's own rules hold; under the hood they are on (`maskHood`) and `p.clan` follows the ground, `mask9.c` keeps home. `maskOn`/`maskOff` refuse when `maskEye` finds a witness; a wife who loves him keeps the secret (`knows`).
- `maskCan`/`maskDo`: robin, stab (rulers, commanders, nobles; also one inside a house), court (visits add up, `maskLove`), home, stir. A stab before a witness: `maskBare` ends the persona, then `robOut`. Being caught under the hood ends it too (`ascend`).
- `maskLife`: let go of, he lives by his own mind; some nights food from a full store goes to the hungry (moved, not made), and in an army he weighs the commander once a campaign (mood, attack or defence, bond, ways).
- `free1` under the hood with a persona: he slips home (`maskBack`). `sendRobin` takes the living persona up again.
- **Page:** `maskText`, `maskGo`, `maskPick`, `maskNews`, `maskFace` (name and colours), class `mask` on `#scene`, buttons in `#robs`.
- **Tools:** `mask.js LAND life|kill|caught|deed|army`, `mask-page.js` (`VW`, `VH`).
- **Checks:** five scenes, 0 slips; let go for a year: child, house, moved with his wife; kept and opened; commander spared with a glad village and in defence, killed in an attack with a bitter one; layout fine at 1180 and 390; with nobody playing, 300 steps the same as e97. Army scene used a camp set by hand, not a whole campaign. Not tried: iPad.
- Page version `1798735969-247c`.

## e99: fire and cooking (31/12)
Ali: «النار ممكن نخلي الأكل يصير اكثر فايده مثل الحقيقه يقل تاثير البرد الخ وهو يقررون بالتجربه». Block `HEARTH` before `const api` in sim.js, `drawHearths` in page.js.
- **Found:** `FINDS` has fire (wood or iron, rubbed on stone); cooking is found by whoever stands by a fire with raw food and tries it. Both are arts (`p.arts.fire`, `p.arts.cook`): grow with use, are learned in 5 s awake by somebody's fire (`WATCH`), are lost with the last who knew.
- **World:** a fire eats fuel (`fuel`, a stick 60 s, dry sticks 35 s, three times as fast in a storm). It takes 80% of the cold in its house and 60% in the open (`p.glow9`, inside `warmOf`). Cooked food feeds 1.4 times (`hot9`); a new hand burns up to a quarter. `p.hot`, `h.keep.hot` and `T.hot` count what is cooked in hands, pantry and village store (`ladle`).
- **Theirs to decide:** `p.fire9` remembers cold taken off (`in`, `out`), what cooked food did (`taste`) and how much burns (`burn`), against `PRICE`. No fire is lit for them.
- **First try failed:** found within months, but hardly lit, because villages have hardly any wood. Now who values it picks dry sticks from under trees or fuel from tame beasts (`sticks9`, `fuel9`), and walks up to 24 m for them in the cold.
- **Old fault mended:** since e87 `h.keep` was both the warmth of the walls (a number) and the pantry (an object), so 1 to 4 houses in 100 had a pantry, and cold inside those was NaN. The number is `h.seal` now; old lands change over by themselves.
- **Lab** (run 53005749562; seven lands, twice each, 3 years, the same land with and without fire; the job of land 65 was not read): people who know fire 159 (48 to 280), cooking 116; 129 fires and 144 cooked meals a land. Alive 571 against 568 (se 6.6), hungry 1.9% both, deaths by cold 1.3 against 1.2: no measurable gain in lives, and no harm. Slips 0.
- **Tools:** `fire-page.js`, `fire-keep.js`; `NOFIRE` in `REAP` of `hunger-ab.js`. Hand: سر النار under «امنح».
- Not done: houses do not burn (our idea, Ali has not answered). Torches on walls are as before, also where nobody knows fire. Page version `1798738094-5d14`. Not tried: iPad.

## e100: the sea in the south, and an island (31/12)
Ali: «وبحر وجزيره بعد البحر ... نشوف ممكن يفكرون يوصلون إلها لو لا؟ اختبار بدون ما نشرح الهم ... بلكي يخترعون سفن».
- **Where:** new lands of the two rivers only (`C.SEA`, `w.sea`). A land kept from before has no `w.sea` and nothing changes in it. `newSea` draws it from the seed, `seaBed` puts it in `w.grid` before the hills, `seaLand` lifts the island. The rivers meet 14 m farther north there. `seaD` = metres out from the nearest shore (below 0 on dry land).
- **What the water does:** salt (`salt`), cold for a swimmer (`seaBite`), wings tire (`gale`), a river boat is swamped beyond 6 m (`SEA.SKIFF`), rougher in winter (`swell`).
- **Finds:** `hull` (wood + hide, soak) and `sail` (wool + wood, tie), in FINDS with `sea: true`. A ship is 12 wood in a yard on the beach (`yard7`), carries 4.
- **They decide:** who sees the island may wonder (`wonder7`, ceiling by nerve), weighs each way they know (`weigh7`), or first tries a boat along the shore (`near`, adds `p.sea7`). What came of it moves the village's trust (`heard7`). `atSail` is the trip: wood, go, near, out, aboard, there, home. On the island: a spring, fruit, pearls (40 coppers each).
- **Page:** `drawSea`, `seaTick7`, `makeShip`, `paintSea`, `seaNews`, `seaPage` (section «البحر والجزيرة»).
- **Tools:** `sea.js SIMDIR seed years`, `sea-page.js PORT DIR OUT`, lab mode `sea`.
- **Traps:** wood carried for a boat was spent by other work on the way (now `p.wood7`); stepping out of a boat with `a.ride` still on puts them straight back in; passing a house set `p.inside` and ended the trip.
- **Trial (lab run 53012840042, the final code, 12 lands, 8 years, 0 slips):** they went to the open sea in 5 lands and reached the island in 3: 61 (3 in river boats: 2 lost on the way back, 1 home), 73 (1 in a river boat, still there), 84 (found the hull, built 2 ships, 7 arrived, 1 home, 6 still there at year 8). In all 11 arrived, 2 came home, 4 lost at sea. The hull was found in 8 lands, a ship built only in 84. The first trials reached nobody or one: boldness and two bugs of ours, not only their choice.
- **Open:** few come home from the island (wait for calm and light), and the sail is known but not yet seen on a ship in a trial. Not tried on the iPad.
- Page version `1798740605-23ee`. Lands kept from e98 and e99 open and go on, with no sea in them.

## e101: a fire left alone may take the house (31/12)
Ali answered «اوك» to the question whether houses may burn. In the `HEARTH` block: `catch9`, `blazes9`, `careOf`; on the page `blazeTold` and the flames in `drawHearths`.
- **How:** a hearth with nobody awake by it for a second is left. Its last keeper either makes it safe (chance = `fire9.care`) or not; then `RISK` a second, by what the walls are (`SOFT`: wood 1, stone .12, brick .25), more in a storm.
- **Mild on purpose:** `KEEPS` .45 of the pieces always stand, some of the pantry goes, it does not spread, nobody dies. Those awake within 16 m run to put it out, which mostly takes seconds.
- **Learning:** whose house burnt has care .93 at least; helpers and those who saw it grow more careful; who learns fire takes on the teacher's care.
- **Lab** (run 53016243624, read when five lands were done, twice each, 3 years, with against without): alive 557 against 556 (se 2.5), 2.4 fires a land (0 to 7), 2.4 pieces lost, care .48 against .41, slips 0. With `RISK` .004 there were 0.7 fires, too few to learn from.
- **Tools:** `blaze.js`, `BLAZE=1 fire-page.js`, `NOBLAZE` in `REAP` of `hunger-ab.js`. Page version `1798742426-2750`. Not tried: iPad.

## e102: the man under the mask is still Robin (31/12)
Ali: «من كاعد أتنكر كاعد أصير كلش ضعيف وأجوع بسرعه» and «الزواج شويه صعب».
- **Cause:** under the hood `p.knight` pins food, water and weariness at full every step. With the mask on he fell to a bare villager's body: worn out after 80 s of walking, thirsty in 100 s, hungry in 240 s, bare hands (1.7 in `might` against 3.7 now), and a thumb never filled the waterskin.
- **`MASK.BODY`, `hard9`:** hunger, thirst, weariness and cold reach him slower, wounds close (`ROB.MEND`), a knife in the sleeve (`ROB.ARM` when he has no spear), a quicker pace by hand. `maskBite`: led in his own village he drinks and buys a bite from the store by himself (goods and coins move, none are made). The skin fills at the water.
- **Courting:** two visits instead of three or four, 11 s apart; the button shows how near she is; she wakes, stands still for him, and may be asked through her door; «ارجع يم» walks after her (`order('go', x, y, q)` follows a person). A house before the wedding, for everybody, belongs to the homes thread.
- **Checked:** `tools-temple/mask-body.js` (five minutes of walking, before and after), `mask.js` all scenes, `mask-page.js`, `same.js` (300 steps the very same as e101 when nobody plays him).

## e103: the tower of floors (31/12)
Ali: «شنو رأيك في دانجن (برج طوابق مثل الألعاب)». It stands in the land of beasts, which had lost its point. Block `TOWER` before `const api` in sim.js; on the page the block that begins `The tower of floors` (`makeSpire`, `makeFoe8`, `drawTower`, `grip8`, `towBar`, `towerNews`, `towerPage`), section «البرج».
- **Where:** `towerPlace` looks round the den for level ground away from water, houses and the fiend. `newTower` sets `w.tower`; in a land kept from before it rises by itself (event `rise`), and if there is no place `w.tower = {none: true}`.
- **Inside:** five floors (`FLOOR8`: wolves, scorpions, bone guards with shields, spirits of fire, the lord), each a round room of radius `TOWER.R`, stairs along the wall (`stairA`, `foot8`, `top8`), a chest (`chest8`, `loot8`). An empty floor fills again after a year or more (`keep8`).
- **Fights are bodies:** every blow has a time of warning (`mv.k = 'wind'`, `T.zones`), so one can step away or leap over it. `foeStep` is them, `mind9` a villager, `hand8` the thumb. Whoever is in there belongs to `atTower`, which skips the rest of the step for them. Nobody rises again, except that Robin goes up beaten as anywhere.
- **They decide:** who saw it may think of it on a morning (`wonder8`); `plan8` weighs what is believed of each floor (`T.mind[c].d`, `.g`) against home; each one asked weighs it for themselves; on each floor the leader looks again (`party8`). A village knows only what a survivor told (`tell8`).
- **Relics:** one blade, one shield, one lamp in the whole land (`p.relic8`, Robin's also in `robBook`).
- **The view:** `seen8` is the floor shown: that of the one led, or the one watched (`spy8`). Walls and floors above are hidden, and the pillars on the near side (`q.seg`).
- **Tools:** `tower.js SIMDIR land years Y` or `land fights N`; `tower-robin.js SIMDIR land SKILL` (Robin by thumb from door to lord and out, with a land kept and woken in the middle); `tower-late.js` (a land that grew up without it); `tower-page.js PORT DIR OUT`, `SHOTS=out,night,floors,party,robin,folk`; lab mode `tower`.
- **Robin:** one who never steps away reaches the lord and falls there (2 of 2); one who dodges less than half the blows wins (3 of 3). About two minutes to the top.
- **Traps:** gold weighed without the chance of dying made lone people run to the top; with the whole chance nobody went, because the first one asked saw only two of them. Now the first ones trust that others will come. Fewer people are free and armed on a morning than one thinks: 1 to 5 of 17.
- **Lab** (run 53020082334, 12 lands, 6 years, new lands, slips 0): somebody went in in all 12. 63 parties set out and 34 went in; the lord fell in 4 lands; 3 died; most who went alone turned back on the first floor. Alive 199 to 240 at year 6.
- Page version `1798743441-bd2b`. Not tried: iPad, a controller.

## e104: the wall goes round the sea, and a larger island (31/12)
Ali, after trying e100: «البحر ما محاط بجدار مثل باقي الأرض، ألجزيره صغيره».
- **The wall:** the ring of ice is whole again (`drawRim`), and the sheet of the sea ends at it (`drawSea`, `RW`). Drawing only, so every land that has a sea shows it.
- **The island:** `SEA.RX` 27 by `SEA.R` 13, about 1100 cells against 254, up to 30 trees, a low hill on each side of the spring, 14 pearls. `S.rx` marks the new shape; a land kept from e100 to e103 has none and keeps its round island. `coast7(S, angle)` = how far the island goes that way. The shore moved 7 m north (`BASE` 99) so that all of it stays within `SEA.RIM`, and the crossing is 20 to 24 m as before.
- **Trial (lab run 53019761467, 12 lands, 8 years, before the tower was merged, 0 slips):** 5 lands reached it, 2 of them built ships (5 in all). 32 arrivals, 25 came home, 7 lost at sea. In e100: 3 lands, 11, 2, 4. The lands differ from those of e100 though the seeds are the same.
- **Checked:** a land kept in e101 and one in e103 open and go on; page at 1000x700 and 390x800. Not tried on the iPad.
- Page version `1798743626-fe6b`.

## e105: a cart of one's own (31/12)
Ali: «اني ك روبن مكاعد اكدر ابني عربه راح يحتاجوها ادا الي ينجمع لازم يروح للمخزن».
- **Sim** (`CART9` block before `wayfare`): a wain like the others (four wood, drawn by hand, no road needed, quicker on one), with `z.mine` (whose), `z.who` and `p.haul9` (who draws it now), `z.hold` (goods, 40). Commands `cart` and `haul` in `lead`; `cartCan`/`cartDo` for the buttons; `carts9` each step: it follows, takes what he gathers (`cartPut`, two of food stay on him), feeds what he builds, stays at the bank without a bridge, is left behind past 10 m or when he leaps. It keeps its goods where he leaves it and nobody else takes it (`idleWain`).
- **`cartIn(w, p, z)`** alone says what becomes of the goods: a villager's go in by `bringIn` (share and pay are that function's; the homes thread changes them there); under the hood they are a gift to the nearest village's store. What finds no room stays in the cart.
- **Page:** «عربة» in the work sheet and in Robin's tools; `cartWord`, `cartButtons`, `cartTell`. The `mask` class places the buttons for anybody who is led.
- **Checked:** `cart9.js` (mask, plain, hood; kept and opened; building from it), `cart9-page.js` at 390 and 1180, `mask.js`, `same.js` 300 steps the same as e104 when nobody is led. Not tried: an iPad.

## e106: a house, its field and the ground are somebody's (31/12)
Ali: «مكاعد اشوف تملك للشي أصلا ابني بيت يجي اي شخص مباشر ينام بيه ؟ والزرع يأكلوه من مزرعتي», «المفروض اي زوج يكون عنده بيت قبل الزواج», «هم يقررون السعر وحتى بلاش ممكن», «والزواج لازم بشهود او معبد او حاكم». Block `OWN9` before `const api` in sim.js; `drawSigns9`, `ownNews` in page.js.
- **Laid down by us:** no wedding without a house of the man's (a ruler's hall counts for the ruler and their children, and a ruling woman's for her husband), nor without witnesses: two grown people within 12 m, a monk or shrine, or whoever rules (`rite9`; `toRite` sends the two to where somebody is). Ground in a village needs the ruler's yes (`houseYes`, `askLand9`). People of the sky are left out.
- **Theirs:** the price (`ways.land`, below .15 it is free; tried and kept like the other ways), who gets a yes, what becomes of a thief, who is let in (`welcome9`: the household, friends, and neighbours in a storm or bitter cold), stealing (`heldBack`: RESPECT .4 + .4 of their food against their nerve; the hungry take as before).
- **No purse needed:** what is not paid is owed (`p.owe9`) and goes down each quarter with coins or work.
- **Promised:** `p.troth`, a year and a half at most. The man then asks for ground, sooner than the others, and likes to build by his father's house (`elder9`).
- **Field:** `plotFor9`, the nearest free square within 16 m, kept while the house stands. All of the household sow and pick it (before, what a wife planted there belonged to nobody). Wives keep within 26 m of the house unless they fight, rule or are on an errand (`keeper9`, `gardenJob9`), and walk home if farther than 45 m.
- **Old lands:** `settle9`, once: each family keeps the house it built or sleeps in, for nothing; the rest are the village's and open to all.
- **By hand:** `order 'house'` asks the ruler first. A second house is not kept: it goes to the village.
- **Tools:** `homes.js`, `own-hand.js`, `home-page.js`, lab mode `homes`; `OFF=1` turns owning off.
- **How one comes to it:** `tenure9`, the ruler's word each time: a gift (`ways.give`, the bond, kin), rent each quarter (`ways.let`, tried and kept like the rest) or a price once. A rented house counts for a wedding. More than a year behind (`dues9`): let off, or put out. Event `rentend`.
- **Traps:** new lands begin with no house at all, so weddings wait for the first ones. `C.WIVES` is still 3 and `WOO.KIDS` 4: Ali wants no fixed number of children, next release.
- **Trials:** lab run 53021281873 (kept lands, 3 years, before the tenure; two of eight read: births 135 against 128, asleep in others' houses 18% against 48%, weddings 81 against 93, thirst deaths 6 against 2.8, so water now comes before the garden). Final code, land 61, one year: 495 people against 480, births 65 against 54, thirst 0 against 2. New lands 81 and 82: births 71 and 67 by year 3 against 83 and 84, the lag mostly in the first year. Lab run 53023629515 repeats it on the released code. Slips 0 everywhere.
- **Checked:** `fault.js`, `oldsave.js` from e105, `long.js` for a quarter of a year, `own-hand.js`, `cart9.js`, rent paid and let off. Not tried on the iPad.
- Page version `1798744711-0670`.
- Lab run 53023629515 (released code, 8 lands, 2 years, 15 pairs): people 555 against 544 (se 3), births 104 against 95 (se 2.3), asleep in others' houses 21% against 44%, deaths 16.6 against 19 (se 3.1), slips 0.

## e107: who filled the store is honoured, if the ruler cares to (31/12)
Our own idea; Ali: «نفذ اخي الي يعجبك».
- **Sim** (`HONOR` block after `bringIn`): `gave10` writes down what each person brings in. When a year turns (`honorYear`, `T.hon10`) the ruler sees who brought most (`T.best10`) and picks by their own ways, the bond and the chest: a title (only who heads a realm, from 20 on), a field, coins, thanks, or nothing. A led ruler is asked (`T.ask10`, `honorCan`, `honorNow`) and may let it pass; half a year later it lapses. Robin's persona counts like anybody.
- **Page:** «كرّم» for a led ruler, the news, and in the village's store text who leads this year and who led the last.
- **Checked:** `honor.js` on two lands over the turn of one year (most of the year skipped, amounts multiplied by four): 11 honours, titles, fields and thanks; coins were seen before the weights were evened. `honor-page.js` at 390. Not tried: whole years at normal pace, an iPad. On a phone the arena's panel lies over these buttons until it is hidden.
- `same.js`: compare its whole output, not the last line (that one only counts walks and slips). e107 against e106: 200 steps the same.

## e108: stories, told in the evening (31/12)
Our idea; Ali: «حلوه افكارك نفذ اخي الي يعجبك». Block `TALE9` just before `const api`; `taleText`, `taleBook`, `taleNews`, `talePose`, `reach9` in page.js.
- **Where one comes from:** `seed9` looks at each event once (`e.told9`) and says whether it is worth telling, how much it strikes (`awe`), whom it is about. Those who were in it or stood within 22 m carry it (`p.lore9`, 4 to 8 a head). One of a kind for a village in a year.
- **A version is parts, not words:** who, whom, how many, foe, end, turn (brave or warning), adds, origin. `v.up` is the version it came from, `s.root` is what happened. The page makes the sentence, so a language of their own can take its place there later.
- **Telling:** nobody is a teller by role. From late afternoon whoever carries one weighs it (`urge9`: nerve, years, how it went before, cold, tiredness), goes to a fire near or an open spot, and those near weigh whether to come (`rings9`). At home the old tell the children (`homes9`). `p.tell9.named`: the people call them الحكواتي after 4 evenings, 10 new heads and enough liking.
- **Drift:** `drift9`, by what one mouth does: numbers, beasts, a name lost, a hero of one's own family, a gentler end, a wonder, who the hooded one was, where it was. Who saw it changes it less.
- **Loss:** it fades each day unless told or heard, less if heard as a child (`daily9`). With the last head it is gone; if 8 or more once knew it, that is told.
- **What it does:** `mark9`, small: nerve up or down, longing for the island, knowing of the tower, less haste to give the hooded one away, a child's idol and gift, a grudge or its easing. `TALE9.BLIND` ties that off, `TALE9.ON` the whole.
- **By hand:** whoever is led has «احچي قصة»; whoever is led near a teller reads what is told. Robin under the hood hears but does not tell.
- **Old lands:** start with their standing statues and the rulers Robin killed (`robBook(w).cases`).
- **Measured** (tales.js, page's bank, before e107 and the last tuning; seeds 62 and 65 to year 7, 72 to year 5; slips 0): 32, 26 and 18 stories alive; 176 of 226, 150 of 218 and 124 of 181 people carry one; 2.4 to 2.9 listeners a telling; 116, 176 and 103 tellings in the open; 32, 24 and 30 changes; one story lost. With the released numbers, land 72 for a year and a half more, twice: 38 tellings each, 2 and 5 people named, one story lost.
- **Not measured:** whether stories change what a people does (`BLIND` against not). The effects are counted (`w.did.tale_*`), not compared.
- **Traps:** a circle fell apart because people walked into houses or flew home: `can9(w, p, true)` keeps whoever has sat down, and `toRing` clears `p.inside`. An evening is 16 seconds, so the call begins at `FROM` .4, before dark. Few fires in the first years, since few know fire then.
- **Tools:** `tales.js SIMDIR seed years [OUT]`, `tales-why.js SIMDIR land years [json]` (why a circle fills or not), `tales-page.js PORT DIR land OUT` (every kind in words, the circle, the book, telling by hand).
- **Checked:** `fault.js`, `oldsave.js` from e105 and e107, `long.js` for a third of a year, `tales-page.js`. Not tried on the iPad.
- Page version `1798748968-8fd1`.

## e109: children by wish, wages or a share or a duty, one's own house room by room (31/12)
Ali: «والأطفال يعجب محدد عدد ٤ ترا لحد آخر ٧٠ سنه حقيقه البر جات متوسط الولاده ٦ أطفال للعايله», «اني اريد أطور بيت روبن براحتي بلكي يتعلمون مني», «الي ينجمع لازم يروح للمخزن ... ومنه يقرر يريده لو يريد جزء منه».
- **Children:** `wish10(w, woman)` in place of `WOO.KIDS`: food in the store and at home, a field, beds, those she lost, a leaning of her own (`p.many10`) from her mother's house. Land 61: 1.8 to 9, half of the wives want 4.8 or more small ones at once. What is still laid down by us: `roomy` (how many the land and the device can hold) and one birth at a time.
- **What is gathered:** `deal10`, once a year or with a new ruler, kept on the ruler (`L.deal10 = {k, t, c}`): `pay` as before, `share` (`partOf` times 1.7, no coins), `free` (half the part, no coins, and it sours them a little). `offer` knows it, so in a village without wages people come for the share or out of duty. Event `deal10`. `cartIn` returns `share`, which stays in the cart.
- **The store's counter for the one who is led:** `till10`, `tillDo10`: put, take back up to half of what one brought (`p.gave9`, the ruler may say no), buy. The goods in the chest are the village's as before. Order `till` walks there.
- **The house:** `home10`, `look10`, `redo10(cells)` put a redo with `mine` on the house; `works` carries it out before anything else on that house, and the household lends a hand. When it is done `seen10` leaves the plan in the minds of neighbours who like the look, and they weigh it like any plan they know.
- **Tools:** `hand10.js`, `hand10-page.js`; `homes.js` with `OFF=2` turns only this release off.
- **Trial:** lab run 53032672154 (before the stories were merged; kept lands, 3 years, against `OFF=2`; 10 pairs on 6 of 8 lands when released): births 160 against 155 (se 1.9), people 587 against 588 (se 4), hungry 2.3% against 1.9% (se .2), deaths 26 against 20 (se 3.9), slips 0. The lands stand near `C.MAXP` 650, so `roomy` holds the births down. Rulers chose wages 6 times of 7, a share the rest, a duty never.
- **Checked on the merged build:** `fault.js`, `oldsave.js` from e108, `hand10.js`, `hand10-page.js` at 390 and 1180. Not tried on the iPad.
- **Publishing after another thread:** the server wants the live files read first (`read_file` with `paths`, saved to disk); compare them with a build of the branch before replacing.
- Page version `1798749597-5cf5`.

## e110: whoever stands highest commands the stores of the whole realm (31/12)
Ali: every subject or occupied village has a chest and a store of its own, but whoever holds the highest rank commands them all and may move goods from village to village, with carts and guards, himself or through a minister.
- **Who decides:** `stewards6` every half a day for each head of a realm with two villages or more (`domain6`): `plan6` weighs what one village has over against what another lacks (`stock6`, `room6`, `lacks6`), `fill6` how much. The mind is the ruler's own (`L.haul6 = {go, guard, trust}`, `T.mem6` for the heir) and `learn6` moves it by what came of the last cart.
- **The treasurer:** `T.purser`, read with `purserOf(w, c)`; `hire6`, `name6`, `drop6`. `wit6` is how well they weigh, `greed6` what sticks (`keep6`, `skim6`, a count every quarter). The ruler is told neither.
- **The cart:** `w.convoys`, V = {c, a, b, from, k, g, p, men, by, phase load/go/back, home, lies, z}. People carry `p.dues = {conv: V}`; the wain has `z.conv`, `z.pack6`. Goods never pass through `bringIn`. `convoys6` is the clock, `onConvoy` the feet. It is called once in the chain of a thought and once each step after `homing`, because both the way home at dusk and a turn held for ten steps took them off the road. They camp by the cart when `w.dark > .75`, take two meals each from the store, eat of the load when hungry, and `enlist` leaves them alone unless their own village is raided.
- **What may befall it:** `prowl6`, `onProwl`, `strike6` (robbers), Robin's `cart6`, a leader who dies (a guard takes over, or the load lies there and whoever finds it brings it in), a realm that breaks (the load goes to the village it came from).
- **The village that gives:** `T.bal6`, `sour6`: mood word `drain`, loyalty, sooner if occupied; `aid` for the one that receives.
- **By hand:** `handOf6`, `order6`, `appoint6`, the button «المخازن» (`#realmb`, `#meet6`), for a led head of a realm or the treasurer. Section `#stores6`.
- **Tools:** `stores.js` (JOIN n, OFF=1), `stores-hand.js` (hand, rob, thief, sour, robin, keep), `stores-page.js`.
- **Trial, small:** lands 72 and 63 of year 3, three villages put under the biggest, .8 year, against `OFF=1`: people 175 and 166 against 178 and 166, hungry 5 and 3 against 4 and 0, 5 carts sent, 2 arrived within that time, slips 0. A way of 90 m takes about a day and a quarter. Too little to say whether realms do better with it.
- **Checked on the merged build:** `fault.js`, `oldsave.js` from e109, `stores-page.js` at 390 and before the last merge at 1180, `long.js` (.5 year) and `tower-robin.js` before the last merge. Not tried on the iPad.
- Page version `1798749862-28c6`.

## e111: houses are solid, one goes in by the door (31/12)
Ali: «شنو رأيك نخلي البيوت صلبه ؟ يعني مو شي ممكن تدخل من خلاله بس من الباب مالته». Block "Houses are solid" (`HUT`) before `const api` in sim.js; the door in page.js is drawn where `shell9(w, h).d` says.
- **Laid down by us:** a finished house stops people, beasts, animals, horses and wains exactly at the walls that are drawn (`shell9`, `gapOf9`, `walls9`, `hutWorld`). In and out by the door only (`lane9`, `p.hut9` is the house a body is really in; `p.inside` stays what the mind feels). The door takes a side that is free (`shut9`), and another one if somebody builds before it (`did.doors9`). Nobody builds on a doorstep (`onStep9`).
- **Finding the way is a sense of the body,** like a gate in a fence: whoever pushes against a wall, or walks to a place in a house, gets a way (`route9`, `way9`: squares of half a metre, 12 m at most). Where to go stays theirs. Minds were trained with houses one walks through, and were not trained again.
- **Doors:** shut to enemies and to whom the household would not let in (`welcome9`); open to Robin. A house half torn down stops nobody. Roofs are for whoever flies or leaps (`robPerch` uses the drawn walls).
- **Nobody is locked in:** after 9 s of pushing without a way one squeezes through (`did.squeezed9`: about 16 a kept land in 1.2 years against 2700 entries by the door, 1 in new lands).
- **Theirs:** how far one has to go round to one's own bed is felt (`h.wind9`) and counts in how a place is judged (`siteFeel`).
- **To bed:** on a way they walk at 1.6 m/s; asleep as soon as they are inside. Before that they were in bed about 10 s later than without walls.
- **An older fault found on the way:** whoever watched a mage work got a skill of NaN (`watching`: no gift for it), then their blows, whoever they hit, and whoever stood near was nowhere. `sound9` heals lands saved with it (land 61 of the kept ones had it); `did.healed9` counts.
- **Trials** (`huts.js`, lab mode `huts`, the same lands with and without; 53034582382, on e108 before the quicker way to bed): 16 kept lands, 1.2 years: people 519 and 520, dead 11.3 against 9.5 (+-2.3), hungry 3.8% against 2.8%, outside at night 43% against 38%, wars go on (3.5 against 2.9 dead). 16 new lands, 3 years: 131 people against 133, dead 6.2 against 4.5 (+-0.8), houses 44 against 50. Lab run 53036366190 repeats it on the released code.
- **Streets did not get tidier:** houses in line with their neighbour 71% and 72%, the gap 8 m in both. They may need longer than 3 years, or we were wrong.
- **Checked:** `oldsave.js` from e110, `fault.js`, `robin.js` kill (just after dark the guards are still outside and see him; at midnight he is not seen), `robin-kit.js` leap, `hand10.js`, `tales.js`. Not tried: a siege from start to end, an iPad.
- **To put it on a newer release** everything is in the diff of e111 against e110.
- Page version `1798750512-5609`, commit `0096d06`.

## e112: one disguise is found out, not all of them; a persona stays in the record (1/1)
Ali lost «بلال الغريب», a ruler with a family: he struck another village's ruler with his own daytime face, one woman there saw it, and the persona was over at home and gone from the families in the book. «I was in another village, how was the one in mine wiped out?», «my king killed the king of my enemy, what is that to my people?», «a people that hates its king should be glad», and the limit on it all: «I do not want many rules on them, it kills the spirit of the game».
- **What was wrong:** `maskDo` stab ended the persona for any witness at all; `ascend` and `maskHood` left the children pointing at a body called روبن with `knight`, which `everyone()` in page.js leaves out; walking under the hood into another village changed `p.clan`, so a ruler lost the throne («married away»).
- **Who ends a persona:** `ends12`: the victim is of his own realm and the witness is too, or knows him (`knows12`, `homely12`). Abroad a witness sees a stranger: he takes the hood and runs (`maskStranger`). One who knows his face there names him (`anger`). His own hear of it by `feat12`, each by hate, alliance and their bond with the dead.
- **Beaten under the hood abroad:** `maskSlip`, home wounded, the bag lost. Beaten among his own still ends it.
- **The death of a ruler:** `feel12`, `felt12`: each by their bond, how the village fares, hunger, rebellion. Who wished that ruler gone keeps quiet about what they saw (`maskEye`).
- **The record:** `maskShade` leaves a person in `w.deaths` (`cause: 'bared'`, `bared12`) who takes over kids, notes, thrones, annals and the seat, so the heir follows as after a death. `maskHeal` in `wake` does the same once for lands kept before (`robin9.v12`), from `B.past`. The persona itself is not brought back: Ali said no need.
- **Under the hood** `p.clan` stays where the persona lives (`R.c` is where he stands), and the book and the news use the daytime name (`hooded12`).
- **On the page:** the stab button says who sees; a second press is asked when it would end the persona; `#bare12` is the card that stays until closed. Wages are rounded.
- **Checked:** `persona.js old/e111 . SEED` on lands 1, 3 and 5 (the older engine's loss, the healed land, own/named/hated/home witnesses, beaten abroad and at home), `persona-page.js` at 1180 and 390, `fault.js`, `oldsave.js` from e111. Not tried: Ali's own land, an iPad, long games.
- Page version `1798752086-00ed`.

## e113: one's own house made stronger by hand, and a fence of one's own (1/1)
Ali: «البيت مكاعد يتطور اكثر من ٥ لفلي مكاعد اكدر اقوي البيت، وماعد اكدر ابني سياج مثلهم». His screen said «this house needs somebody more skilled» of a log house with 5 rooms of 5.
- **What was wrong:** nothing about skill. `lead` asked `canBetter` before anything was fetched, and `canBetter` wants the stone already in the hand, so whoever had none was told they lack skill. And what it fetched was wood, which a log house cannot use. Now `case 'house'` with `cmd.up` fetches stone (and iron for the last beams, `beams14`) by itself and stops after one step (`M.was`).
- **A rule taken away:** on the house one lives in, by hand, skill no longer forbids (`bold14`); it only spoils pieces (`OWN14.SPOIL` .75 at most), and each spoilt one teaches. People who are not led are as before.
- **Paid help:** `hire14`, `hired14`, `pay14`: somebody of the village who can (`builder14`), a copper a piece, two at once, five days at most. They are ordinary raising hands (`p.mason` with `raise9` and `hire14`).
- **`up14(w)`** says what the next step wants; the sheet shows it (`upWord14`).
- **The fence:** the villages' own panels (`w.pale`). `w.yard14` keeps whose each is (person id + 1), so the crew does not take it down for lying off the border. `fence14(w, 'yard'|'spot'|'town', mat, x, y)`, `yard14` (the line round house and field, the gate nearest the door), `town14`, `lay14`, `unfence14`. One log two panels, one stone one. The town's are paid as for anybody; a ruler who is led can begin one.
- **Nobody is shut in:** `low14`: of one's own people and strangers anyone climbs over after 1.1 s, enemies hack it, beasts stay out. In a full village the neighbours climb a good deal (7 to 31 times in 150 s).
- **On the page:** `fenceSheet14`, `fencePick14`; yards are drawn straight (`evened(.., fix)`); `#sheet` stands above «طير» now.
- **Checked:** `fence14.js` (T, S, SIZE) on lands of the two rivers of years 1: hut to log house 25 s, log to stone 47 s, stone to storeys 43 s, all starting with skill 5% (fed by the tool); yards of 7 and 12 panels in 28 and 38 s, kept and opened again; a hired builder; the town's fence. `fence14-page.js` at 1366x950 and 390x780, `fault.js`, `oldsave.js` from e112, `same.js` 400 steps the very same world as e112 when nobody uses it. Not tried: an iPad, Ali's own land, long games.
- A tool's land must be grown with the size it is opened with: `grow.js` makes size 1, and opened as size 2 every border is lost.
- Page version `1798817817-ab81`.

## e114: whoever is led and rules, rules like the others (1/1)
Ali: «when I reach the rule I want to ally, marry off my children and send an attack, like the king».
- **What was wrong:** for a ruler who was led, other rulers' visits were settled by the persona's ways (alliances, threats, even a child of theirs wed away), royal marriage was impossible (`betroth` returned null), a village that asked to belong was always refused (`plead`), no word of peace ever came (`sendWord`), an ally's call was answered by a die, and war could only be led in person. An army sent at a village nobody at home had met (`knows`) was called off the same moment: `declare` and `attack14` now `meet` first.
- **Engine:** block `COURT14`. Out: `send14` (ally, gift, threat, peace with terms, wed), travels at `PACE`, weighed in `heard14`; peace goes through `hearWord`, and a counter-demand comes back as the ask `more`. In: `calls14` (visits), `ask14`, `asks14`, `answer14`; unanswered for half a year, or when let go, the persona's ways answer (`own`), a marriage is declined. Weddings: `brood14`, `suitors14`, `wedHome14`, `join14` (one state), `union14`. Army: `attack14`, `heads14`, `m.sent14` is the commander, `m.go14` means set out now; such an army waits for carts only `MUSTER[1]`. On an ally: notice first, then `order14` on the parting.
- **Page:** the button «الحكم» (`#realmb`) holds asks, army, kings, weddings and the stores (`rule14`, `tabs14`, `court14News`). A minister still sees «المخازن».
- **Checked:** `court14.js . SEED PART` (word, visit, ask, army, recall, aid), `court14-page.js`, `oldsave.js` from e113, `fault.js`, `same.js` against e113: the same land step for step while nobody is led. Small young lands only. Not tried: Ali's own land, an iPad, a long game, how often rulers come with a request.
- **Released:** page version `1798818431-8233`, commit `4b04e8f`, merged with e113 (my `pay14`, `mine14`, `WHY14` became `levy14`, `brood14`, `NAY14`: both threads had taken the names). Next: e115.

## e115: what is being built is fetched in one go, and the page says what it still needs (1/1)
Ali: «I improve the house and change its shape and he goes, gets a little, comes, goes, comes. Why does he not gather what he needs, and why does it not show what is needed?»
- **Why:** whoever was led loaded `C.LOAD` (3) pieces and went on building with a single one in hand.
- **Now:** `gather14(left, vw, vs)` in `lead()` fetches all that is still wanted, or as much as goes on a sled (`OWN14.SLED` 12 more; `hauls14`: only while led and building a house, fence, well, store, wall or bridge; nothing stored on the person). One's own parked cart within `OWN14.FAR` is emptied first (`cart14`); `p.buy14` (button «المواد») buys at the village's store. The spoilage expected is counted in.
- **Two faults found on the way:** a house to get its upper floor stood still for ever once the builder had only iron in hand (`works` asked for wood or stone); and the village's share (`treasury`) took the iron out of the hands while passing. It waits now until the building is done.
- **The count does not change under way:** `next14` settles the shape of the better house when one first asks.
- **On the page:** `need14()` from `work14(w)`: built so far of how many, in hand, still to fetch, iron, a bar; «كمّل البناء» (`#needg`) when it was left off. `#sheet` ends below it (`--lead`).
- **Checked:** `trips14.js SIMDIR land.bin [up0|up1|up2|redo|new|yard0|yard1|cart|store]`, before and after: changing a house by 14 pieces 4 walks in 54 s to 1 in 9 s, and on another land 6 walks and unfinished after 90 s to 1 in 44 s; log to stone 3 to 1; an upper floor of 13 pieces 84 s with two walks. `NEED=1 fence14-page.js` at 1366x950 and 390x780, `fault.js`, `oldsave.js` from e114, `same.js` 400 steps the same as e114 when nobody is led. Not tried: an iPad, Ali's own land, long games; a store, a well and a wall were built in one walk (`DX=-30 DY=5 trips14.js .. well`), a bridge was not seen finished. A spot where nothing may stand is still only refused once he has come back with the load, as before.
- **Released:** page version `1798820256-7b58`, commit `b4dea1b`. Next: e116.

## e116: whoever is led has eyes of their own, and Robin masked is Robin (1/1)
Ali: «he died: he gathers while I was busy and the wolf ate him», and «when he disguises himself he still loses his strength».
- **Why he died:** `lead()` clears every wish of the body (`O.fill(0)`) and knew no danger at all: one wolf killed him in 8 to 9 s at his work. And the mercy a led body has (`HAND.SPARE`) counted for blows (`struck`), never for bites (`bit`).
- **`wary15`:** with an order running, or no thumb on him for 1.5 s, a beast whose prey he is or a foe who strikes him is weighed (own blow, its life and bite, how many), then fought, waited for, or run from towards the nearest of his own; then back to the work. Who has turned to fight does not show his back. The thumb always comes first. `w.led.warn15` is {t, k, n, how, to}; nothing is saved.
- **Mask, measured (`wary15.js .. body`), hood / mask before / mask now:** pace by thumb 4.49 / 3.27 / 3.65 m/s (with seven pieces in hand), by order 2.24 / 1.46 / 1.94, wound from a wolf 0.149 / 0.190 / 0.061 a second; the blow was the same already (0.12 / 0.145 / 0.142). Hunger and thirst a quarter of a villager's (`MASK.BODY` food, water .25, pace 1.3, hurt .8). He can still die, unlike the one in the hood.
- **On the page:** `warn15()`: a red line in the box (`#warn15`) and a red edge round the screen (`#sting.on`); the hint at a death names the cause.
- **Checked:** `wary15.js SIMDIR land.bin wolf` (MOUNT, N): one or two wolves are beaten (lowest health .71 to .93), four nearly kill him (.00 to .26), on two lands; on horseback too; `cold16.js` a year alone outside; `WARN=1 fence14-page.js` at 1366x950 and 390x780; `trips14.js redo`, `fault.js`, `oldsave.js` from e115, `same.js` the same as e115 when nobody is led. `mask.js caught` breaks off with an error of the tool's own, in e115 as well. Not tried: foes who are people, the big beasts, an iPad, Ali's own land.
- **Released:** page version `1798823001-3c03`. Next: e117.

## e117: a king of fiends one is afraid of, and his bargain in the dark (1/1)
Ali: «the king of fiends is dull». Measured first (e112, 16 runs of 4 years on full year 15 lands): his first attack came after two years on average, he sent half of what he had and stayed at home, lost all of it, and between wars nobody felt him.
- **Temper (`soul14`, `lean14`):** wrathful, sly, patient or proud; it leans a decision and never forces it. Grudge and waiting make him march sooner. He may lead himself: more dangerous, and the one chance to kill him.
- **Plans (`plan13`, `WAYS13`):** new are `feint` (a small band at another village, so that neighbours do not come) and `starve` (a ring around a walled town, then the blow).
- **Lessons (`learn14`, `lore14`):** help, arrows and magic, wall, captain, home: why he lost changes the next plan; the next king knows part of it.
- **Raids (`band14`):** by night, for crops and animals; the loot feeds the dens. A village that guards its fields starves him. A third to a half succeed.
- **Might (`might14`, `quail14`):** a roar some flee from, a slam with its ring shown before it lands. Dens hotter with the years (`heat14`).
- **The bargain (`WORD15`: `weigh15`, `deal15`, `reply15`, `bare15`, `carry15`):** he offers a weak ruler to be left alone if he does not help a neighbour. The ruler weighs fear, liking and honour; may warn the neighbour. It comes out only if somebody saw or heard. A ruler who is led is asked through `ask14` (kind `dark`), answered in «الحكم». He may break his word too.
- **Old fault mended:** `hostile` threw when a clan had no row of foes.
- **Measured (39 runs, 13 lands, before the merge with e115 and e116), e112 to now, per 4 years:** villages razed .19 to .64, king killed .06 to .18, people killed by him 23 to 41, raids 0 to 8.2, first war 2.25 to 1.12 years. People still grow (612 to 691). Bargains: 58 offered, 19 taken, 39 refused, 10 came out.
- **Checked after the merge:** `deal15.js yes`, `wary15.js wolf`, `fiend-page.js` dark, war (an e112 land kept in the middle of his march) and might, `fault.js`, `oldsave.js` from e116, `same.js` 300 steps the same as e116 while there is no king. Not tried: an iPad, Ali's own land, a phone's width, a long game on the page. The stray `'soil'` slip (2 to 10 in a few runs) is in e112 too.
- **Tools:** `dread.py` (sums of lab runs, mode `dread`), `deal15.js`, `siege15.js`.
- **Released:** page version `1798823925-ea07`. Next: e118.

## e118: people nowhere, the sky and nothing else (1/1)
Ali's land of year 16: nobody to be seen of 453, contentment «NaN%» in five villages of six, and nothing but sky as soon as he was sent down and walked to a ruler.
- **What it was:** a number that is none (NaN). It spread from one to whoever saw them, through the mind (`think`: a sense of NaN, then a wish of NaN, then a place of NaN). `sound9` healed bodies every hundred steps, but **a child who watched such a one (`copy`) took it into its own mind for good, and its children were born with it**. So no healing lasted. The camera followed one of them and stayed nowhere. This fault is older than e112 (seen in 3 of 16 lab runs of e112); raids and fights make it likelier to be noticed.
- **Now:** senses that are none are left out (`think`, `copy`); `body17` looks at every body every step and puts it back where it last stood; `sound9` goes through people, minds (`mind17`: from a parent or a neighbour), stores, grudges, beasts every 50 steps; `deep17` once through a whole kept land. `safe17` in the page brings the camera back.
- **One source found and mended:** `arena9` was two things, a fighter's place in the ring and a ruler's liking for the cup; a ruler who fought got NaN, and so did the village. It is `cup17` now. **The first source (e118b):** the coat of mail in the third chest of the tower (e103) was given without `mailQ`, so the first blow on it was NaN, then the health of who wore it, then the place of whoever saw them. Found by running an old lab game again with an eye on every number (`nan17.js`): in 24 runs of 3 years these two were the only sources, and every place of NaN began with the mail. `mail17.js` shows it in one blow. When something is healed the page says in small letters what it was the first time (`did.first17`).
- **Checked:** `poison17.js` lets the old fault spread in e117 (59 of 238 nowhere, 27 minds, moods NaN); opened in e118 (`cure17.js`, `fiend-page.js lost`) all stand again at once and nobody is lost; camera set to NaN comes back; `oldsave.js` from e117, `fault.js`, `same.js` 120 steps the same as e117 on a sound land. Not tried: Ali's own land, an iPad.
- **Released:** page version `1798826184-461e`, then e118b `1798826795-48fe`. Next: e119.

## e119: a ruler's children and the throne, and the widow who rules (1/1)
Ali said yes to the idea: every child of a ruler has a temper and wants the throne more or less; and his law: a queen who has it from her husband marries, or is regent for an heir.
- **Who inherits:** no longer the eldest. `heir16`: the grown child most people would follow; being named (`name16`) helps and does not decide. That took a rule out.
- **Ways (`temper16`, `want16`, `woo16`):** each child wins people by giving, training, working or talking, and keeps to what worked (`luck16`). One may stand behind a brother or sister, leave with followers, or rise (`rising16`) when people, temper and bad blood allow it.
- **Secrets (`secret16`, `whisper16`, `knows16`):** of a killing in the dark, known to who saw it or was told. A child who knows keeps quiet, says it to the face, gathers people, leaves, or comes at night (`night16`).
- **The widow (`viaHim16`, `widow16`, `widowDo16`):** only a woman whose last record of the throne is from her dead husband (`heir` or `regent`). She chooses; `SUIT16.WIDOW` of a year, then kin of his or who is followed most. `clings16`: the ward is grown and she hands over or does not, by temper and love; a ward kept waiting rises more easily (`rage16`).
- **On the page:** tab «👪 الورث» in «👑 الحكم» for a ruler and for a prince, section `#thrones16`, asks of the kinds heir, truth and widow.
- **Faults found on the way:** the one who comes at night never arrived (`homing` wrote over the way); rounds fell at night with everybody asleep; the widow's answer was not passed on by `answer14`.
- **Checked:** lab mode `throne`, 18 pairs of runs (9 kept lands of year 15, two years each) against e117: people 11088 to 12536 (e117: 12500), coups 10 against 15, the throne to an heir or a regent 12 against 6, 62 heirs named, 51 behind a brother or sister, one rising (won), one widow queen who married, 0 slips and no number that is none. `widow16.js` nine cases, `throne16-page.js` on four lands, `fault.js`, `oldsave.js` from e118b, `court14.js`, `persona.js`. The measuring was before the merge with e118.
- **Not tried:** an iPad, Ali's own land, a long game on the page; a night attack that kills by its own walk was not seen (wounds and misses were).
- **Tools:** `throne16.js`, `throne16-page.js` (WIDOW=1), `widow16.js`, `night16.js`; lab mode `throne`.
- **Released:** page version `1798826906-cc51`. Next: e120.

## e120: Robin learns magic (1/1)
Ali: let him be a mage as well; he is an artist, so he could disguise himself in the adventurers' village and learn magic from them.
- **Where from:** any mage of any village. Watching one at work teaches up to 30% (`WIZ18.EYE`); coming near and asking is weighed by that mage (`trust18` against `yes18`, each has their own bar). A lesson is 6 s together and gives less the more he knows; the mage's level caps it (`top18`).
- **Doubt (`doubt18`):** grows with lessons. One who cares for him keeps quiet and is a friend, another tells the ruler and stops teaching. The persona is not ended by it.
- **His own tricks (`TRICK18`):** voice (any .15), guise (fire .3), veil (ice .3), fire .5, ice .5, double (fire .4 and ice .4). Fire and ice also with the daytime face, the others under the hood. Better by use, mana back in about 75 s. Under the hood fire wounds and never kills.
- **Who sees it (`wonder18`):** where mages live nobody minds; elsewhere the bold take to him and the others fear him.
- **State:** `w.robin9.magic`, healed of NaN by `magic18`; it is Robin's whatever persona he has.
- **Taken out:** the rule that no persona could be made in the adventurers' village (`isSee` in `maskOn`); it has no border, so `at18` tells it by its middle.
- **Page:** button `#magic9`, sheet `magicSheet`, lesson buttons in `#robs`, rules in «القواعد».
- **Checked:** `robin-magic.js` (learn, hood, told, wonder, keep, fuzz) 0 slips and no NaN; 200 steps the same as e119 while nobody plays Robin; `robin-magic-page.js` 1180 and 390 wide; `oldsave.js` from e119, `fault.js`, `persona.js`. Seconds in the eyes of hunters, 6 chases on 2 lands (before the merge): nothing 18, ice 15, guise 11 to 14, double 10.5, veil 7. Fire or ice to half takes about 3 to 5 days of the game.
- **Not tried:** an iPad, Ali's own land, a long game, lessons at walking pace by hand. Magic is off in the tower. `widow16.js` does not run on lands of year 8 (the same in e119).
- **Known:** the open sheet touches the passing hint; on a phone the persona's sheet covers + and − while open.
- **Trap:** a land of `grow.js` is of size 1: give `SIZE=1`, or borders vanish.
- **Released:** page version `1798827214-c5e6`. Next: e121.

## e121: Robin copies magic by eye, and makes his own (1/1)
Ali tried e120: learning was hard, and what was learned had no clear use. Then: let him learn faster, like a juggler, a professional; he copies the magic of others and develops it himself.
- **Copying (`copy18`):** every fire or cold he sees leave a hand within 16 m (practice or battle, read from `w.bolts`) gives him a part at once (`COPY`), up to 50%. Nobody's leave is needed. A mage may notice (`NOTE`): flattered, or wary (`doubt18`: a friend keeps quiet, another tells).
- **His own work (`train18`):** each use strengthens the trick and the magic it is made of, past 50%. Two tricks one after the other, each at 20%, give one he invents (`mix`): double and fire make `blaze` (the double goes out in flames), veil and ice make `frost`.
- **Lessons stay as the other way:** waits of 6 and 10 s (were 14 and 32), 20% each, and something given (`wizGive18`: food, wood, stone) instead of waiting. Trust is shown out of 100 with the seconds left.
- **A fault found:** a mage whose list of bonds was full never came to trust him, for `warm` had no room. `fond18` keeps it in the pupil's own file.
- **Page:** a card for each new trick (`trickCard`: what, when, how, try it now), «شرح الحيل», locked tricks with what they lack in numbers, a trick of the hood puts the hood on by itself, voice also with the daytime face.
- **Buttons:** tales are one button that opens a sheet (`taleSheet`), no doubles; the tournament's box gives way while a sheet is open.
- **Checked:** `robin-magic.js copy` on 3 lands: first trick after 11 to 40 s beside mages, fire or ice by 53 to 175 s, both mixes found; fuzz twice, hood, told, wonder, keep: 0 slips, no NaN; 200 steps the same as e120 while nobody plays Robin; the page at 1366 and 390 wide, `oldsave.js`, `fault.js`.
- **Not tried:** an iPad, Ali's own land, a long game, copying in a real battle or at the tournament.
- **Known:** on a phone the tournament's box covers some buttons until it is hidden.
- **Released:** page version `1798834410-dbb5`. Next: e122.

## e122: a kept land is never written over (Ali's land was gone, 1/1)
- **What was wrong:** «أرض جديدة» (and the choices of size, peoples and lesson) began at one touch, and the save wrote over the old land within about a minute. It was even written so in the rules. Besides: a page opened where the browser keeps nothing began a new land and said nothing. Which of the two took Ali's land is not known: nothing on the account tells. e118 to e121 did not touch `keep.js`, and lands kept by e120 open.
- **`Shelf`:** up to `PLACES` (6) places. A card beside each land (`card0`..: ids, when, year, people, who wrote it last). `ready(w)` picks the place before each save: a new land takes an empty one; a land written since by another window is left and this one goes beside it. A land younger than `YOUNG` (60 s of its clock) may be written over. Minds are cleared only if no card names their land. `remove` only by hand.
- **`Far`:** the copy in the page's db: `lands/<key>` (card, written last) and `lands/<key>/t0|t1/c<i>` (gzip, base64, 180000 bytes each), every 4 minutes. `pack`/`unpack` carry undefined, NaN and infinity; the last step of a mind goes in 16 bits. 91 people of year 1: 1.8 MB; 201 people of year 6: 3.7 MB, 0.3 s here. `ROOM` 78 MB for all, then it stops and says so.
- **Opening:** the copy wins when it is newer than the same land here, or when nothing is kept here. What does not open gets the reason on its card, a box says it, and it can be tried again.
- **Checks:** `keep21.js` (replaces `keep13.js`), 13 points, no errors; `oldsave.js` from e120, `fault.js`. The account's store was made up in the test.
- **Not tried:** an iPad, the real store with a whole land, a device whose storage is full.
- `oldsave.js`: changing the size now asks first.
- **Released:** page version `1798834637-4c07`. Next: e123.

## e123: nobody moves the one Ali plays without asking (1/1)
Ali: «I was green and became red».
- **Why:** `maskDo` 'court' with a queen who sits in another village did `p.clan = q.clan` without a word, though he ruled a village himself, which then chose somebody else. When she died, `standing` made her widower of the same village regent for her small daughter. Done again with e122 (`his23.js`): weds, loses his rule, she dies, he is regent.
- **Cards (`w.ask23`, `put23`, `answer23`, `card23`):** queen (go to her, each stays, not now), crown, ward, rule, move, back. Silence changes nothing, and a card waits while nobody leads him. `his23`: whoever is led, and the person Robin lives as also when left alone; that is how a law was changed and a throne kept in his name.
- **Guard:** `at23`/`hold23` round a step: if others moved him to another village he is put back and asked. What he does himself and what law or ruin does is as before.
- **Wed but each in their own village** is new; a widower who lives elsewhere is asked before he is crowned.
- **Old lands:** `lost23` offers once to go back to the village he lost that way.
- **Words:** regent in the masculine; the annals say whose husband took over and for whom he is regent.
- **Checked:** `his23.js old/e122 . before.bin` (from `persona.js` with OUT), `HIS=1 throne16-page.js` at 1180x820 and 390x780, `fault.js`, `oldsave.js` from e122, `same.js` 300 steps the same as e122 when nobody is led; four runs of a year and a half with him on a small land: no card without cause, 0 slips. Not tried: an iPad, Ali's own land.
- **Released:** page version `1798836665-c1c1`. Next: e124.

## e124: the ward's buttons, and a way back that is really offered (2/1)
- **The ward:** `sons16` counted a child he is regent for, `do16` did not (`L.kids.includes`), so every button on her answered «this cannot happen now». `why24` takes the ward in, `unfit24` says why one cannot take the rule (small, jailed, captive, temple, guild, elsewhere), and the page writes it (`NO24`, `no24`) in the right gender. The line about the ward says when, or that she is grown and the rule is her right. `handto` to the ward is `grown`.
- **The way back (`lost23`):** looked at the kept land itself (the copy on the account, `Keep.unpack`): the wedding to the ruler did move him, he had ruled a lord's village until then, and the card of e123 did not come. Its throne keeps no record of its first rulers, and the flag `back23` was spent while he ruled elsewhere. Now it is told by the one who came after him with nobody before, just after the wedding; it does not ask that he rule now; and it also offers the village where his family lives (`e`, answer 'home', wives and small children from elsewhere come along). Flag `back24`.
- **Checked:** `ward24.js` (every button, old and new), `WARD=1` and `BACK='...' throne16-page.js` at 1180x820 and 390x780, `back24.js` on the kept land (all three answers, 0 slips), `his23.js`, `same.js`, `oldsave.js`, `fault.js`. Not tried: an iPad.
- **Released:** page version `1798837957-c6f0`. Next: e125.

## e125: «my house is gone» (2/1)
- **Why:** a house was the enemy's if its owner was (`hostile(w, c, h.by.clan)`), wherever it stood. He had been made one of the reds, his house stood among the greens, the two went to war, and the greens took it apart in their own town. Seen on three kept copies of the land: whole before the war; gone, and his second one with seven pieces torn off, before he used the card of e124; played again from the first copy, greens tear it at once.
- **`ours25`:** nobody takes apart a house on their own realm's ground (ground nobody has just now is the nearest village's). Houses in an enemy's village are torn as before.
- **Warning:** who takes apart the house of whoever is led, or of the one Robin lives as, is told at once (`warn25`, once in half a day).
- **`back25`:** that one house is put back where it stood, once, when its land is opened (`LOST25`; the land is known by where its third village lies); a shop or store begun on the spot is moved aside. Nothing was written to the kept land from here.
- **Found on the way:** a dead wife's house went to her husband, came first in the row, and his own was then taken off him (`families`, now `have`).
- **Checked:** `back25.js` on the three copies (as it is, and red at war): put back once, never aimed at by its own realm, 0 slips; `HOUSE=1 throne16-page.js`; `oldsave.js` from e124, `fault.js`. Not tried: an iPad.
- **Released:** page version `1798839444-cf03`. Next: e126.

## e126: the family goes out and begins a village (2/1)
Ali: «a button that gathers those near to me, all my family, so that we can go out and build a village, under the king or on its own». Block `KIN26` before `const api`.
- `kin26` who they are (wives, children, grandchildren, parents, siblings, in-laws, six closest friends); `call26` each grown one weighs alone (`weigh26`: love, nerve, mood of the village, house, friends, title, age); small ones go with the mother. They walk as his band for 3 days (`tick26` takes back who stopped to eat or sleep).
- `found26(w, free)` where he stands (`spot26` says why not). Under: the king may refuse (`land26`). Free: whoever rules there is angry or wishes them well. One who rules: under = one of the family heads it, he stays and so do his wives; free = he hands over first (`leave23`). `bring26`: they come to live in his village.
- Houses left behind go to kin who stay, or the village buys them (`leave26`).
- Checked with `family26.js` (lands of 2 years, size 2, under/free/stay/king, kept and opened in between) and `family26-page.js`; `fault.js`, `oldsave.js` against e125. Seen: in an open place beasts took up to 3 of 11 in the first days, so a spot with a beast within 14 m is refused.
- Not tried: an iPad, Ali's own land, years of play.

## e127: روبن ما يختال أهله (2/1)

- علي لگاها وهو يلعب: روبن يگدر يختار زوجاته هدف. هسه `own27(w, q)` يعرف أهله: الزوجات والأولاد والأحفاد والأهل والأنساب، من الشخصية الحالية ومن اللي انكشفن (`bared12`، `his27`). الأصحاب مو من ضمنهم.
- ممنوع بكل الطرق: الهدف (`robPrey`)، الخنجر (`robCan`، `maskCan`)، السهم (`robShoot` يرجع `own`)، السحر (`hurt18`، `aim18`)، والضربة باليد.
- `q.foe27`: علامة للي ينقلب على العائلة (النسيب اللي يرفض). بعد ماكو شي يحطها، تجي ويا الزواج.
- الفحص: `tools-temple/own27.js` على أرض بيها عائلة، 10 من 10. ما مجربة على الآيباد.

## e128: روبن بالبطولة (2/1/2027)
علي: «روبن نخليه يكدر يشارك بالبطوله ومن يربح ممكن علي ينصدم... بس ما يحقق لأن الختم راح ينكسر». بلوك `SECRET28` (المحرك)، و`sign28` `ring28` `news28` (الصفحة).
- يسجل من «الأدوات» (`robin9.cup28`)، ولازم بالغطا من تبدي. فريق `lone` بسلّم فردي الرجال: بلا قرية، بلا رسم، بلا علم. `towns28(G)` كل الفرق بلاه: استعملها وين ما القرية مقصودة.
- بالحلبة العصا واضرب وصد (`hand28`). 2.5 ثانية بلا لمسة يقاتل وحده. `down28` يمنع كل أدواته فوگ. من ينعاف يرجع لمكانه (`quit28`).
- الفوز: الفلوس بالچيس، تمثال باسم روبن (نسخة مو الشخص، حتى ما ينكشف وجه النهار)، `thx9` للجمهور، وخبر `awe28`.
- القياس (أراضي سنة 4، لعب وحده): فاز 7 من 10 بطولات؛ بإبهام بسيط 4 من 8. بلا روبن: البطولة والعالم نفسهم رقم رقم ويا e127.
- ما انجرب: الآيباد، أرض علي، بطولات بعد سنة 10 (الخصوم أقوى). على التلفون شريط البطولة يغطي شوية من القتال.
- الأدوات: `cup28.js`، `cup28-page.js`.

## e129: «my children are all of an age to marry and not one has built or wed» (2/1)
- **Looked at first:** the kept land itself (the copy on the account, year 14.3). It was everybody: 503 people, 49 homes lived in, 176 grown men of whom 38 had a house and 50 a wife; and 127 wives belonged to those 50 men, so about 20 unwed women were left. Of his ten grown sons one had a house (Amir) and one a wife.
- **Why:** four doors, all ours, shut by e106. (1) `seeks9` said no to a grown man whose father had a house (`own9` goes through `headF`): he set `ask9` and was never heard, 21 men. (2) a builder never asked (`nest` left at once), 14 men. (3) `families` passed over `p.merc`: the guild village asked and nobody answered, 28 people, three of his sons. (4) ground was drawn only within 24 m of the middle: in the big green village 0% of 3000 draws were free, 2 to 6% in the others. Timber was looked for within 34 m, and the old villages have felled it (1 tree near the whites). The wish then rested on the learned mind's walk, which seldom got there.
- **Now:** `roofless25` (a man of 18 with no house of his own) may ask whatever his father has and whatever his craft, guild too unless hired out or on a quest; `farther25` looks over the village's own ground to 62 m, near kin first, the timid closer in; `timber25` to 75 m; `toHome25` walks him there and lays the pieces, from `p.job.home25`. No rule added: the ruler still says yes or no, she may still refuse, nobody is told to ask.
- **Measured on a copy of that land**, 1.25 years from the same moment, one pair: weddings 15 -> 35, homes lived in 62 -> 67, men with a house 47 -> 55, wed men 52 -> 65. A second pair agreed up to 0.75 years (homes 51 -> 62, weddings 11 -> 12).
- **Seen, not changed:** the cup takes days of the land's time (on that land 51 people stood in the ring for more than a day and a half), so those at it do nothing else meanwhile. And the unwed women are few as long as most husbands have three wives.
- Tool: `roofs.js`; lab mode `roofs`.
- **First try killed more:** 12 new lands of 8 years, dead per land 28 -> 41, mostly by goblins and beasts far from home, men who went for timber. Second try: how far he goes is his nerve (34 to 75 m from home), and not within 16 m of where one of theirs was killed in the last year and a half (`grim25`). 18 new lands, 8 years, against e125: dead per land 33 -> 37, alive 241 -> 261, homes lived in 32 -> 55, weddings 71 -> 95, hungry .045 -> .050, 0 slips. So some more still die, and far more are born. Ali's land, 1 to 1.25 years, two runs before and three after: weddings 15, 23 -> 35, 35, 28; homes 62, 58 -> 67, 73, 69.
- **Left:** the unwed women are few where husbands have three wives (3 or 4 wives is still Ali's to say); the cup is long. Not tried: an iPad.
- **Released:** page version `1798842599-65a1`. Next: e130.

## e130: صوت الأم، ريكو العجوز، وحلقة الختم (2/1/2027)
الجزء 2 من سر روبن وعلي، مدموج ويا e129. بلوك `MEM28` و`seal28` (المحرك)، و`card28` `VOICE28` `RIKO28` `memNews28` `drawSeal28` `drawRiko28` (الصفحة).
- ثلاث ذكريات وحدها: `song` بليل هادي وهو واگف، `door` يم معبد، `vow` من الختم يضعف. ريكو (61 سنة) يطلع بأكبر قرية من أحد يلعب روبن، ويحچي 3 مرات.
- الختم: `seal28(w)` من 1 لـ0 حسب `F.next`. 12 قطعة فوگ أرض الوحوش تنقص ويتغير لونها. أشرطة واگفة ومايلة، لأن الحلقة المسطحة ما چانت تبين من الأرض.
- بلا روبن: العالم نفسه رقم رقم ويا e129 (400 خطوة). الفحص: `memory28.js` و`memory28-page.js`، والأرض القديمة تنفتح.
- ما انجرب: الآيباد، أرض علي، لعبة طويلة.
- النشر: النسخ بـ`old/e129` مصادر مو مبنية، لهذا تختلف عن الصفحة ببلوك بنك العقول بس.

## e131: the round town, Robin's house in the middle, the family's flag

Ali: the family's village like old round Baghdad, planned, prettier as it grows, only that village; no temple there, but the same good from it; his own house in the middle in place of the keep, which he builds himself; a flag and a colour to know them by.

- Block `ROUND27` in sim.js, state in `w.home[c].round27`, only for villages with `H.kin` (made by `found26`). `same.js` on an ordinary land: the same world step for step as e130.
- The wall is stone that somebody carried (`atWall27`). Measured on two lands: about half the first ring after 2 game years, houses in 6 of 12 places. Towers, gates, the next ring when folk, houses and wall allow (`stage`).
- No temple: a hidden shrine `hearth27` at the basin. In 4 days of a filled town they gathered 4 times, up to 10 people.
- The middle: `heart27`, an ordinary house with a plan, and `w.halls[c]` points to it, so the village keeps what a hall does and "better my house" works. Nobody else builds it for a year while Ali plays its owner (`his27h`); otherwise the family does.
- A wife who knows his secret and loves him leans to his side when called (`A.creed` in `weigh26`).
- A thirsty new round town no longer moves away in its first days (`parched` moved one and the plan was lost).
- Tools: `heart27.js`, `grow27.js`, `craft27.js` (a `.fam` land from `family26.js`), `round27-page.js`.
- Not tried: the iPad, a town that reaches the third ring by itself, a siege of the round wall.

## e132: Robin teaches his family, and sends them

Block `GANG32` in sim.js, the page part before `kin26Page`. From the family button: lessons (going quietly, quick hands, another face), errands (a village's store, or a person in it), and a new name for whoever was known.

- A person: `q.rogue32 = { s, h, m }`, capped by nerve (`cap32`). A lesson is .6 of a day near Robin (`school32`, `atSchool32`); about 5 lessons to half. They later show it to their own grown children by themselves (`tick32`).
- Each weighs it (`weigh32`): what they feel for him, nerve, their sense of right, how able they are, what they feel for the one they are sent to. A stranger to him who refuses may tell the ruler.
- An errand (`task32`, `onTask32`): they walk there, wait for the dark, `deed32` decides by skill, eyes near and how wary that village is. Seen: a shadow, or a face (`bared32`, that one's own, not Robin's). Held: the village's own law (`sentence`), and they talk or not.
- Measured over 4 days on 3 runs with skills set to half: 9 deeds ended, 6 done, 3 not, 2 faces known. Too few to call a rate.
- No child, nobody pregnant or carrying a child, no soldier, no ruler. Family is never a mark (`own27`).
- `p.a` is steered only every few steps: count time by `w.t`, not by `C.DT` (the first lessons gave a quarter of what was meant).
- An ordinary land goes the same step for step as e131 (`same.js`). Tools: `gang32.js`, `gang32-page.js`.
- Not tried: the iPad, a long game.

## e133: the family marries out and comes home

Block `WED33` in sim.js, drawn in `gang32Page`.

- `goWed33`: whoever is free walks to a village (`task32.k = 'wed'`), becomes one of it (`shift33`, `away33`), and courts the strongest who is free there (`suit33`, `court33`): part of each day near them, both warm. Both must want it and have a roof (`wedRoof9`), like everybody.
- `call33`: needs a village of the family's own, or that he rules. Every relative in any village weighs coming; with them their household. Whoever they married hears the truth that day: agrees (`follow33`, now family) or not (`foe27`, no longer protected by `own27`), and 2.5 days later speaks (`tick33`) unless they still care.
- Seen in runs of 4 days on one land, with the courting made faster for the test and a house given: wedding, call, 6 and 14 came, one refused. At the real pace a suit takes about 4 days (a game year); that was not run to the end.
- An ordinary land goes the same step for step as e132. Tools: `wed33.js`, `wed33-page.js`.
- Not tried: the iPad, a long game.

## e134: the king of fiends goes out when his army is whole, not by a calendar (2/1)
- **Ali:** «strong, but he still does not attack». Read on his kept land (from `lands`, read only, nothing of it kept here): year 15.24, 42 in the army, the last war begun 0.95 years before. It was beaten at 14.79 and still not closed: `war13` waited until every last fiend was home, and one broken brute limped. While `F.war` stood he neither scouted nor planned. After that came a rest of .5 to .84 of a year by the calendar, whole army or not; and then he scouted one village at a time from nothing.
- **Changed (only `scout13`, `plan13`, `war13`, `back13`):** the war is over when half of them are in (or after a day). He scouts during a war too, with one who is not in it. The rest is .15 to .25 of a year, and then he goes as soon as he has `FIEND.READY` (.7) of the number he went out with last time (`F.want13`), or as many as he can feed. So the villages have the time it takes him to breed: whoever kills more of them buys more of it. Leading, he turns back at half his health, not at a third.
- **`F.aim28`** (from the thread of Robin and Ali): a village within 60 m of it draws him more. Nobody writes it yet.
- His strength is not touched.
- **Seen on Ali's land, two seeds, about 1.7 years each:** before: the next war after .55 and .73 of a year, 1 war each, and he died in one. After: after .2 of a year in both, 2 wars each (.8 to .9 years apart); villages wiped out: 2 of 2 and 1 of 2; people 484 > 513 and 504.
- A trap of mine: `w.why` is already a field of the world. Writing a debug list into it broke `plan13` silently (the fault is caught), and it looked as if he never went out.
- **Lab, 16 lands, 3.6 years (run 53213193493; 48 runs of e134 against 16 of e133):** wars 2.75 against 2.19, villages wiped out .44 and .44, people at the end 685 and 685, beaten 1.88 against 1.44, first war 1.13 and 1.14 years after he rises. He died in 23 of 48 against 5 of 16: more wars, more often killed, and it may be chance. If he dies too soon for Ali, look at the first war he leads (most early deaths come there), not at his strength.
- Not tried: the iPad.

## e135: روبن بأكثر من شخصية (بلوك 34 بـ sim.js: park34, other34, fresh34, worn34, last34, seat34, lives34)
- كلام علي: «ومن أتنكر بشخصيه في قريه المفروض اكدر ابني بيت بيها باسمي هم».
- الجسم واحد. الشخصية اللي تنعاف تنحفظ بـ `w.robin9.lives` = { M: mask9، f: حقولها (LIFE34: أولاد، زوجات، صنعة، فلوس...)، sat }. البيت ياخذ `h.back34 = M.n` ويبقى باسم الزوجة لحد ما يرجع.
- إذا تحكم: `handover` لزوجته لو ابنه لو الأقرب ('kept34')، ويرجعله ('back34') إذا بعده عندهم، وإلا راح.
- ينكشف واحد: البقية وعوائلهم وبيوتهم يبقون. إذا عافه علي وهو بالغطا بلا شخصية، يرجع لآخر وحدة محفوظة (last34).
- كل العوائل محمية من الاغتيال (kin26 يقرا lives34).
- الصفحة: زر «اللبس» (garb9)، أزرار `y#n` للرجوع، و«شخصية جديدة هنا» لحد 5 شخصيات، علمود الأزرار ما تتزاحم.
- الفحص: tools-temple/life34.js (3 أراضي، slips 0، ويا حفظ وفتح)، life34-page.js (الأزرار)، same.js نفس العالم، oldsave.js تمام قبل دمج e134.
- ما مجرب: الآيباد، لعبة طويلة، زوجة محفوظة تحبل، وما انشاف اسم البيت فوگه بالصورة.

## e136: العائلة تعرف روبن بأي شكل، وزواجه بلا حد
- كلام علي (2/1، 3:23 بالليل): «عائلتي المفروض تعرفني في اي شكل وحد الزواج المفروض مفتوح الي لان بكل قريه راح أتزوج اني مو تابع للمعبد».
- `fam37(w, q, p)`: أهله (own27) ما يشكّون ولا يبلّغون ولا يطاردون. النسيب اللي رفض السر (foe27) غريب. كشف السر للزوجة (`mask9.knows`) ما عاد شرط بميل الزوجات إله.
- `bare37`: أزرار العائلة (BARE37) تشتغل ويا الغطا: ينشال الغطا لحظة الطلب ويرجع. تأسيس القرية يحتاج شخصية: ياخذ آخر وحدة محفوظة، وإذا ماكو يگول 'hood'. النداء يرجّعهم لقرية العائلة (`robin27`) بأي وجه چان.
- kin26 يضم عوائل الشخصيات المكشوفة هم.
- canWed بلا حد لروبن وشخصياته بس. `couldWed` يبقى على 3، حتى ما يتزوج وحده بلا أمر علي. زعل زوجاته بالخطبة محدود بثنتين (اختيارنا).
- الفحص: tools-temple/fam37.js (أرضين)، fam37-page.js (الأزرار)، same.js نفس العالم، oldsave.js تمام. ما مجرب على الآيباد ولا على أرض علي نفسها.

## e137: قصر روبن وين ما يأشر علي، وعائلة روبن وحدة (بلوك 38)
- كلام علي: «المفروض اكو زر اختاره احدد مكان ابني بيه قصر روبن الي هو وسط القريه وهم يجون كلهم»، «المفروض تسمى عائله روبن او الأقل هم يعرفون هم منو مهما اختلف الاسم»، «رغم بالصوره بس ٢ واضحين».
- السبب القديم: شخصيته چانت بقرية المعبد (found26 يرفض)، ومسافة 50 متر عن كل قرية، والماي.
- زر `#town38` بالشريط الرئيسي: `pick38` (ينزّل التحكم ويشوف الأرض من فوگ)، `tap38` (site38: إذا ما يصير، السبب وحلقة ذهبية على أقرب مكان)، `town38At`. `found38` ينادي العائلة وحده. القصر بالنص بالضبط (`pin38`). البعيد عن النهر: `wells38` يحط بيرين.
- عائلة وحدة: kin26 يضم أمهات أولاد كل الشخصيات ('once' إذا متزوجة غيره). `kin` يعرف إن أولاد شخصيتين إخوان، واسم مكشوف بعده أبوهم. `know38`: كل واحد يعرف روبن مرة وحدة (bond .45) ويعرف إخوانه شوية شوية. بالكتاب «عائلة روبن كلها» بدل «آل فلان».
- الأسماء: nameOut يرفع اسم العائلة فوگ الثاني بدل ما يختفي، ويبين من أي بعد. 👁 «شوفه شنو يسوي» و📜 سجل العائلة.
- `tick38`: الأطفال من 6 سنين يتعلمون، والعزاب يروحون للقرى ويتزوجون ويرجعون. درس: villages() يشتغل بس من `w.n % 50 === 0`، فأي شرط `w.n % 200 !== 111` جوّاها ما يصير أبداً.
- الفحص: site38-page.js، bar38-page.js، rear38.js، same.js نفس العالم، oldsave.js تمام. على أرض علي (محلية): 30 نفر يجون، والماي والأكل كافي يومين ببير. ما مجرب على الآيباد ولا بلعبة طويلة.

## e138 وe139: الأسماء، والمهمات المقترحة بالنسر، وتعلم العائلة (بلوك 39)
- كلام علي: «شويه الأسماء صارت تغطي الشاشه» (e138)، «المفروض يقترحون عليه … يريد يختال فلان لان مراضي عنه شعبه … يبوك ويوزع … الجواب اوتو ادا ما جاوبت»، «التراسل هم بالنسور ويتعلمون مثلي هم سحر وتنكر وحركه وسرعه نسبي».
- الأسماء (`nameOut`): من بعيد اسم واحد لكل مجموعة و«+عدد»، ومن قريب الاسم يتنحى شوية ويا خط رفيع (`--ln`, `--la`).
- `tick39` كل يوم ونص تقريباً: واحد متدرب من العائلة (`rogue32.s >= .2`) يفكر (`think39`) بالقرى اللي يعرفها (`heard39`: قريته، القريبة، واللي بيها قريب إله يگوله). الأسباب من حالة العالم نفسها: `hated` (T.mood تحت .46 ويا سببه من moodWhy)، `hoards`، `held` (واحد محبوس)، `tells` (foe27)، `needy` (جوعانين، يبوگ من قرية عدها ويوزع).
- `w.robin9.idea39` واحدة بس بالوقت: fly > ask > back. `fly39` كل خطوة. الجواب: `answer39(w, true|false|null)`؛ null لو مر يوم = `own39` يقرر (طبعه، علاقته، قوة السبب). `w.robin9.free39` = يقررون دائماً وحدهم (زر بالعائلة). إذا مشغول ينتظر لحد 4 أيام.
- `give39`: يوزع على أهل القرية المحتاجة قبل ما يرجع. `trick39`: اللي يعرف سحر يسوي صوت بمكان ثاني.
- `learn39`: الأولاد والأحفاد من عمر 6 يتعلمون وحدهم s/h/m/v/g، يمه أسرع (×2.2)، و`bent39` ميل كل واحد. g بس إذا روبن يعرف حيلة. v يزيد السرعة لحد 28%.
- الفحص: idea39.js (أرضين، الطريق كامل لحد التوزيع، والجواب الأوتو)، idea39-page.js (البطاقة والأزرار)، same.js نفس العالم، oldsave.js تمام، وحفظ وفتح والنسر بالطريق.
- ما مجرب: الآيباد، لعبة طويلة. على أرض علي هسه الناس راضين تقريباً (mood .47 لـ.67)، فأغلب الاقتراحات الأولى تكون عن الجوعانين.

## e140: روبن بقريته: العائلة تغطيه، يحكم ويبني بالغطا، أقوى گدام گورداش، وبيته لحد القلعة (لاحقة 40)
كتب زيكو النص، وريكو جربه وصلحه وكمّله. طلبات علي 2026-01-02 بعد ما لعب e139.
- `folk40`: العائلة وأصدقاؤها وكل أهل قرية العائلة. ما يشكون بيه ولا يصيحون. `cover40`: يلهون اللي يلحگه بأي قرية بيها واحد منهم. `carry40`: يشيلوه لبيته، الشخصية تبقى، والچيس يضيع.
- `bare40`: اللي عنده شخصية يحكم ويبني ويطوّر بيته بالغطا. بالصفحة `hoodWork`, `own40`.
- `home40`: القرية ما تستسلم (plan، cornered)، وإذا وصل جيش لنصها `hold40` ويرجع فارغ. ما تهاجر من العطش، تحفر بير.
- `back40` (مرة وحدة، `w.robin9.v40`): الاسم اللي راح بقريته قبل e140 يرجع بزوجاته وأولاده وبيته وحكمه. العقل ينسخ من أكبر واحد بالقرية، لأن الحفظ ما يخلي عقول الميتين. إذا أرسل روبن جديد قبلها، القديم يصير حياة ثانية (`lives`).
- `DREAD40`: ضربة روبن على كائنات گورداش وجرحه منهم بس، وگورداش ما انلمس. القياس (`duel40.js`، 12 مرة، مهارة .5): 3 كلاب 12/12، عملاق 12/12، سوه 9/12 بالغطا و3/12 بالشخصية، 8 سوه 0، الملك 0. قبلها يخسر كلهن بحدود 3 ثواني. السبب ما ينكتب بالشاشة (المخطط، القسم 1).
- `KEEP40`: بيت النص بس (`heart27`): بعد درجة 3 قصر (70 قطعة، 4 حديد) وبعده قلعة مدورة (130، 8 حديد). `h.tier` يبقى 3، و`h.keep40` 1 لو 2، و`grade40(h)` الاثنين سوه. استعمل `grade40`/`top40` ويا أي سؤال «يتقوّى بعد؟». أسرّة +4/+10، برد أقل، وضربات الشياطين عليه أقل.
- `kin40`: من ينحط أول حجر، اللي يحبوه يجون وحدهم (احتمال حسب المحبة، مو أمر)، أكثر شي 2 + واحد لكل 15 نفر.
- الرسم: `keep40()` و`step40` (الأبراج تطلع وحدة وحدة ويا البناء).
- الفحص: same.js على 3 أراضي بلا روبن نفس e139 رقم رقم، oldsave.js وkeep21.js وfault.js تمام. الأدوات: robin40-{back,open,rule,war,keep}.js، duel40.js، town40.js (يسوي قرية عائلة من أي أرض)، page40.js ويا hood40-page.js وkeep40-page.js.
- ما مجرب: الآيباد، أرض علي نفسها، بناء القصر والقلعة كامل من أول حجرة (جربنا أول 30 قطعة وآخر كم قطعة)، ولعبة طويلة.

## e141: حلقات بغداد: قرية روبن تكبر من يزيد أهلها (بلوك 41)
كلام علي 2027-01-02: «خلي قريه روبن من يزيد عددهم يبنون حلقه ثانيه علمود يزيد مساحه بغداد»، ووياها صورة بغداد المدورة (سور حول القصر، حلقة بيوت وسور، وحلقة أوسع بيها مزارع).
- السبب: `most27` يريد دائرة كاملة ناشفة. بكل قرية يم نهر چان `Z.most` 1، فما تتوسع أبداً. هسه `edge41` يرسم حافة الحلقة كل 5 درجات: دائرة وين يصير، وتنسحب يم النهر والجبل والبحر وأرض غيرهم. `room41` يسأل كل ربع سنة ويعلّم أماكن البيوت.
- الشروط: سلام، شبعانين، العدد (`FOLK` 14 وبعده 30)، السور كامل والبيوت 70% مليانة. إذا العدد ضعف المطلوب ما ينتظرون البيوت.
- السور القديم يبقى (`old41`, `inner`)، و`Z.in41` حافاته. `gate41` بـ`toward`: اللي رايح لمكان يروح من أقرب بوابة. إذا بين السورين أقل من 3.6 متر يصيرون سور واحد (`LANE`).
- غلطة قديمة من e27: دور السور (`p.wall27`) ما چان يوصل لـ`atWall27` إلا إذا صدفة شي ثاني ناداه. هسه يوصل. والسور يكمل بسنة ونص لسنتين تقريباً.
- غلطة قديمة ثانية، بكل القرى: من يتبدّل تخطيط السور (`takeFort`) الحارس اللي بالبرج ينّسي ويبقى واگف لحد ما يموت من العطش. هسه ينطلق.
- بالحلقة الثالثة بس مسموح حقل بين البيوت إذا يختارون.
- الفحص: grow27.js على 3 قرى (سنة ونص لكل وحدة، وبذور مختلفة)، بلا ولا موتة عطش بعد التصليح، والأكل مثل e140 تقريباً (.54 لـ.61 مقابل .53 لـ.70). قريتين وصلن للحلقة الثالثة وبدن سورها، بس ولا وحدة كملته. same.js: أرض بلا روبن نفس e139 رقم رقم.
- ما مجرب: الآيباد، أرض علي نفسها، الحلقة الثالثة كاملة، وحرب على قرية بيها سورين.
