# القريتين الأعداء — 2026-12-23
طلب علي: تجربة مستقلة، القريتين أعداء، أو قرية وحدة تعتبر الثانية عدو. الصفحة: https://claude.ai/artifact/7ffAMWgWijwKjNv7k9XDvx (slug 35fc9ce9-825c-4d4a-a40e-8ed386cfc7f9). فولدر منفصل، ما يلمس `life/`.

- Copied from `life/` at stage 20. `sim.js` adds `ENMITY` (0 none, 1 both, 2 only village 0 hates village 1), `hate[a][b]`, 22 senses (308-329) and 3 outputs (49 attack, 50 hold out a hand, 51 give in). With ENMITY 0 it is the old world.
- Given by us: the hate itself; in teaching, harm to an enemy feels good, being near one who hates you is frightening, an enemy's death is not grieved. Grown people only are struck; nobody inside a whole house. Walls stop enemies.
- Taught alone, so the rest of the mind is unchanged: `ONLY=308-329 NEWOUT=49 LR=3e-3 node rl.js 42 60 out.json ../life/stock/stage20_s32.json`. In teaching a few people are now and then set down near the enemy village (a raid is rare); on the page nobody is.
- First try (blow .07 a second, peace as soon as both hands were out): no killings, 8 handshakes a land by chance. Now blow .16 and 4 seconds of holding out.
- `taught_e1.json`, lesson 30 is on the page; lesson 60 was no better.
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
