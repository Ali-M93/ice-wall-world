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
