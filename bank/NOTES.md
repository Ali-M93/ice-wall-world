# بنك العقول (bank of minds), 2026-12-24
Ali's idea: about 1000 minds kept on GitHub, each with a number and a name; whoever is born in the game gets a random one; they go on developing after every experiment or game. What matters most to him: development and surprises, never at the cost of the spirit of the game.
Page: https://claude.ai/artifact/8KHf3opttVK3GRN3G6pChW (slug 3b3d9f84-10b5-451e-8d2b-22422e738bc1), a separate copy of the living world. Branch `claude/mind-bank`. The bank itself: branch `mind-bank-data`, always one commit, with the bank before it beside it.

## A mind
- The taught mind (`life/stock/stage23_s43.json`, 328) is shared. A mind adds a character: 49 outputs x 9 numbers (always, and in each of 8 kinds of moment, the main directions of the hidden cells, `basis.js`). 441 bytes instead of 62 KB; 1000 minds with their records are under 1 MB.
- The hidden cells of the enemies page are the same 80, and its first 49 outputs are the same, so the same bank fits there (`dress` writes the first 49 rows only).
- Eight peoples (`FOLK`): each is judged by living well plus its own craft, against its own people only. One in ten places is kept for whoever lives least like the others.
- Inheritance: the mind from the bank; looks, talents, strength, courage, faith and craft from the parents, as before; upbringing by copying, as before. Tested (8 lands, year 8): 82 people when everyone gets the taught mind out of a bank, 79 when it is inherited.
- `basis.S` (.15) is how far characters lie apart. 8 lands, year 8, before any lesson: S 0: 82 people, .1: 78, .2: 72, .35: 48.

## A round
- `round.js` plays whole lands until its time is up (every second land one people alone); `mind.js` `Diary` scores each life against others of the same age in the same land. `learn.js`: a ridge regression from character to success over all lives, plus each mind's own record; the lower part is replaced by children of the best, a step along what paid; 15% of what children learned by copying stays in their mind.
- `bank.yml` starts only when `bank/go.json` changes on this branch, runs at most 8 rounds and then an exam (`exam.js`) on unseen lands: `now` (the page's mind, inherited), `same`, `first` (untrained bank), `bank`. Stop it: Actions, bank, Cancel run. `fresh: false` goes on from the kept bank and grows it to `size`.

## At home (Ali's games)
- `home.js`: what each life added to a mind is kept in the page's database (`home_<round>/p<k>`, 32 minds a piece) every 45 s and is there at the next birth. Leading someone teaches them (`follow`). A quarter of what a life added stays, at most 1.5 in any number.
- Before a new bank goes on the page: list the collection, `node bank/take.js bank.json docs.jsonl out.json`, then build from that, or his games are lost to the bank.
- `python3 bank/build.py <bank.json> <folder>` makes the page from the present `life/`. In `life/sim.js` there are three small additions only: `hook.mind` in `child`, `hook.led` in `step`, and both names in `hook`.

## الصنايع والحكم (24/12، طلب علي: البنّاء والحداد والحاكم بصفحة الشعوب يشتغلون بعقول البنك)
- `lean`: كل عقل عنده 7 أرقام زيادة، ميله لكل صنعة. تنضاف على حسابه هو من يختار (`choose`)، وما تجبره.
- `knack`: الصنعة اللي عاش بيها بحياة سابقة يتعلمها أسرع (`KNACK` مقسوم على الصنايع حسب شگد اشتغل بيها).
- `ways`: من حكم، طرق حكمه تنحفظ وتنخلط نص بنص ويا طرق بيته من يحكم مرة ثانية.
- `patch.py` يركب الخطافات على أي sim.js (عالم العيشة أو الشعوب) وينعاد بلا ضرر. `bank/world/` نسخة عالم الشعوب e31 (eda51aa)، والجولات 15 إلى 22 تعلمت على e19 (707a125).
- `SIM=world` (العادي) أو `SIM=life` يختار العالم. الجولات والامتحان لازم بنفس العالم.
- فحص 8 أراضي، 5 سنين، عالم الشعوب: العايشين 80.4 العقول الحالية، 81.6 البنك بلا ميل ولا خبرة، 81.8 البنك وياهم. اللي يشتغل صنعته الأولى 57% (219 من 382). 8 أراضي قليلة، فهذا يگول «ماكو ضرر واضح» بس.
- التركيب على صفحة الشعوب: `python3 bank/build.py <bank.json> <out> <فولدر enemies>`. يركب الباتش على sim.js ويضيف mind/bank/home/ui.js وقسم البنك بآخر الصفحة، والصفحة لازم تعلن صلاحية db. انفحص بالمتصفح على e18: بلا أخطاء، والحفظ والرجوع يشتغلون.

## نتيجة الـ1000 (تشغيل 51641574362، عالم العيشة، 24 أرض، سنة 13)
عايشين: العقول الحالية 177.8، عقل واحد للكل 180.8، البنك قبل التعليم 159.5، البنك بعد 8 جولات **208.0** (الفرق +30.2، الخطأ 6.0، أعلى بـ20 أرض من 24). الجوع 2.1 بدل 4.0 من كل 100. الكتب ما زادت (2.5 مقابل 2.7). بسنة 5 ماكو فرق يبين (8 أراضي).
بالصفحة: بنك الجولة 14 + 294 حياة من ألعاب علي (take.js: العقل اللي طلع من البنك ينطي نص اللي تعلمه لأولاده). هذا البنك بعده بلا ميل لصنايع، الميل يجي ويا بنك عالم الشعوب.

## أول امتحان بعالم الشعوب (e19، بعد 4 جولات بس، 24 أرض، سنة 13)
عايشين: الحالي 202.8، البنك 189.0 (الفرق -13.7، الخطأ 18.9). مو مثبت لا أحسن ولا أخس، بس قتلى العدو 56.6 بدل 36.0 بالأرض، فما نقلناه. الجولات وگفت على 4 لأن أرض وحدة طاحت (`T.road` فارغ بـ paving)، فصار اللي يطيح ينترك والباقي يكمل.
الأراضي هنا تختلف عن بعضها هواي (الخطأ 19 على 24 أرض)، لازم 48 أو أكثر. `arms` بـ go.json يختار المقارنات (plain بلا ميل وخبرة، noways بلا ذاكرة حكم)، و`rounds: 0` يشغّل الامتحان وحده.
طرق الحكم صارت توزن بدرجة سنين الحاكم (best2)، قبل چانت كل الحكام سوا.
- من e32 صفحة الشعوب تحفظ الأرض وترجعها (keep.js). build.py ينسخه ويربط `Minds.resume` بـ `reopen`: كل واحد يرجع لعقله برقمه، واللي عاشه قبل السدّة ما ينحسب مرتين (`p.past`). انفحص بالمتصفح: 54 عايش رجعوا كلهم بعقولهم.

## الامتحان الثاني بعالم الشعوب (e31، 48 أرض، سنة 13، بنك الجولة 18)
الحالي 220.0، البنك 166.9 (الفرق -53.2، الخطأ 11.8): **أضعف، ما ينتقل**. بلا ميل وخبرة 162.4، بلا ذاكرة حكم 166.8، يعني الصنايع والحكم مو السبب، السبب الطبع نفسه. الجوع 11.1 بدل 5.7، العطش 2.0 بدل 0.4، قتلى العدو 19.1 بدل 12.5 (كلها من كل 100). الخلايا المشتركة نفسها بالعالمين، والأساس (basis) يصلح للاثنين، فمو منه.
الجاي: امتحان على e33 يقارن نفس العقول بنص الاختلاف (half)، وبنك عالم العيشة قبل جولات الشعوب (life).

## امتحان e33 (48 أرض، سنة 10): الحل طباع أقرب
الحالي 172.0، عقل واحد للكل 175.6، البنك (S .2) 151.2 (-20.8، الخطأ 9.4)، **نفس البنك بنص الاختلاف 174.5 (+2.4، الخطأ 8.9)**، بنك عالم العيشة 154.8، ونصه 169.2.
يعني البعد عن العقل المتعلم هو اللي چان يضعفهم بعالم الشعوب. `half` = نفس الأرقام بـ S .1 (متأكدين: فرق الأوزان صفر). هذا انسلم لصفحة الشعوب (bank_r18_near.json، ووياه ألعاب علي)، وهو تعادل مو تحسّن. التعليم يكمل من عنده بـ S .1.
take.js: آخر رقم هو S البنك اللي لعبوا بيه.

## 8 جولات بعالم الشعوب بـ S .1 (تشغيل 51698108132، e33، 48 أرض، سنة 13)
الحالي 206.2، عقل واحد للكل 228.6، البنك 201.9 (الفرق -4.3، الخطأ 10.8): تعادل، والتعليم **ما نفع** (الجولات 142 إلى 139). السبب المحتمل: كل جولة بيها حوالي 17 حياة لكل عقل، والأراضي هنا تختلف هواي، فالدرس ضايع بالحظ. الصفحة بقت على bank_r18_near. بنك الجولة 26 محفوظ بـ bank_r26.json.
الحل: `pool` بـ learn.js، أدلة الجولات السابقة تبقى وتخف شوية شوية (FADE .9). بحيوات مصطنعة نعرف جوابها، بعد 8 جولات الدرس أقرب للصح (0.58 بدل 0.42، و0.31 بدل 0.27 من يكون الأثر أضعف)، والعقول تتحسن أسرع (+0.37 بدل +0.27، و+0.07 بدل +0.04). هذا فحص للحساب بس، مو للعبة. وياه 28 دقيقة للجولة، وامتحان على 96 أرض. يبدي من bank_r18_near.

## الدرس الأهم: لا تقيس الواحد على جيرانه (تشغيل 51726395899، e33، 96 أرض، سنة 13)
الحالي 220.3، البنك بعد 8 جولات بالأدلة المتراكمة 187.0 (الفرق -33.2، الخطأ 7.2): **أضعف**، ما نزل. بالتعليم هم العايشين نزلوا من 147 إلى 133.
السبب: `gen` چان يقيس كل واحد على جيرانه بنفس الأرض، فاللي يغلبهم ياخذ درجة حتى لو القرية كلها خسرت. ومن قوّينا التعليم، قوّينا هالشي. والضرر يبين متأخر (سنة 8: -7، سنة 13: -33)، والجولات چانت 9 سنين.
التصليح (ما انفحص بعد): `USUAL` يقيس على المعتاد بكل الأراضي؛ كل أرض بيها 16 عقل بس (`few`)، ونصيب من حال الأرض كلها يرجع إلهم؛ 12 سنة بدل 9؛ `FOLKISH` .25 بدل .5. يبدي من bank_r18_near ووياه ألعاب علي بصفحة الشعوب.

## المكافأة على حال الأرض نفعت (تشغيل 51770624070، e33، 96 أرض، سنة 13)
عايشين: الحالي 220.3، البنك **233.0** (الفرق +12.7، الخطأ 7.4، أعلى بـ57 أرض). الموت المبكر 15.7 بدل 22.0 من كل 100 (الخطأ 2.3)، قتلى العدو 6.5 بدل 12.0، البيوت 60.7 بدل 48.7، الكتب 1.4 بدل 1.8. نفس الـ96 أرض انستعملت بالامتحان اللي قبله.
بعدها دخلت 4461 حياة من ألعاب علي (since.js يطلع الجديد بس، take.js ينطي تعلم العقل اللي طلع بلا أولاد لأقرب واحد يشبهه). صفحة الشعوب صارت e53، فالامتحان ينعاد عليها قبل التسليم: `life` هنا = البنك اللي بالصفحة (r18_near).

## عالم المخازن وليل الشتا (تشغيل 52010909550، e75 + `DUSK`، 8 جولات بـ12 سنة، امتحان سنة 13)
من 96 أرض، 79 كملت بيها النسخ الثلاث. عايشين: العقل المتعلم وحده (now) 232.9، بنك الصفحة r26 (life) 222.9، البنك الجديد (bank) **232.8**.
- مقابل بنك الصفحة (84 أرض كملن بيها الاثنين): +8.3، الخطأ 5.9، أعلى بـ41 أرض بس. يعني **مو أضعف، والتحسن مو مثبت**. وفيات العطش أقل (-1.6، الخطأ 0.7).
- مقابل العقل المتعلم وحده: **تعادل** (-0.2، الخطأ 5.4). قتلى العدو أقل (21.4 بدل 24.0 من كل 100)، والبيوت أكثر (48.5 بدل 39.8)، بس الجوع **أكثر** (22.0 بدل 19.5، الخطأ 1.2).
- برا بليالي الشتا: 47.5 من كل 100، بنك الصفحة 49.1، والمتعلم 53.2. النسخ الثلاث بيها `DUSK`، فهذا فرق العقول وحدها.
- الجولات نفسها ما صعدت (230.9 إلى 235.3).
- الأراضي الناقصة وگفت من خللين بالعالم: `lifeIn` بقرية بلا مخزن (تصلح بـ e75.1)، و`carry` بالإغاثة (تصلح بـ 4ce2bae).
بعدها دخلت 1123 حياة جديدة من ألعاب علي (home_26 لحد 27/12 08:30 بغداد): `r34_ali.json`، وهذا اللي ينزل. البنك بعد هالإضافة ما انعاد عليه الامتحان. الألعاب الجاية تتجمع بـ home_34، وتندخل على `r34_ali.json` (هو «before»).

## عالم e80 (تشغيل 4: كوبلن، قوانين الحرب، مراحل، بلوغ 15)
يبدي من `r34_ali.json` ووياه 900 حياة جديدة من ألعاب علي (home_34 لحد 27/12 19:45 بغداد؛ النسخة المقروءة `home_34_2026-12-27.jsonl` بملفات المشروع). `before.json` = بنك الصفحة (r34_ali). الامتحان صار يطلع «bank minus life» مباشرة.
قبل التشغيل: 4 أراضي لسنة 12 بلا أخطاء، بيها 2 إلى 3 أعشاش كوبلن. الجوع حوالي 10 من كل 100 (چان 22 بعالم e75). فحصنا 55 ميت جوع (4 أراضي، 9 سنين): 52 منهم مخزن قريتهم فارغ، وأغلبهم بعد الشتا مباشرة. هذا شي يتعلموه، مو خلل، فما غيرنا العالم.

**نتيجة تشغيل 4 (52142257890، e80، 96 أرض كلها كملت، سنة 13):** عايشين: المتعلم 255.0، بنك الصفحة r34_ali 255.3، الجديد **271.8**. الجديد ناقص بنك الصفحة **+16.5 (الخطأ 5.5)، أعلى بـ63 أرض**. الجوع 8.8 بدل 11.2 من كل 100 (الخطأ 0.7)، الموت المبكر 36.9 بدل 39.7 (الخطأ 1.4)، البيوت نفسها، قتلى العدو نفسهم. هذا أول تحسن مثبت من e53. معدل الجولات صعد 260 إلى 268 وهو مو امتحان. النسخة: `out/exam_e80_run4.txt`.
`r42_ali.json` = هذا البنك ووياه 9 حيوات جديدة من ألعاب علي.
**تشغيل 5:** امتحان بس (`rounds` 0) لـ`r42_ali` مقابل `r34_ali` على عالم e83 (الكوبلن الجدد وتغيير الزرع)، لأن الصفحة صارت عليه.

**نتيجة تشغيل 5 (52203017329، e83، 96 أرض، سنة 13):** عايشين: المتعلم 316.5، بنك الصفحة r34_ali 300.2، `r42_ali` **317.9**. ناقص بنك الصفحة **+17.8 (الخطأ 6.4)**، أعلى بـ58 أرض. الموت المبكر 22.7 بدل 27.6 (1.8)، قتلى العدو 13.0 بدل 16.9 (1.6)، الجوع 2.0 بدل 2.8 (0.3)، البيوت 65.4 بدل 58.9 (1.7). **بس مقابل العقل المتعلم وحده تعادل** (+1.4، الخطأ 7.7)، والي زايد عليه البيوت (+10.1). فينزل مكان r34_ali.

## أدوات الفحص
show.sh (جولات البنك)، visit.js وreopen.js (الصفحة بالمتصفح بحفظ وهمي)، home.test.js (حفظ البيت). النسخ المحفوظة بفرع `mind-bank-kept`. التسليم الكامل: Ali-M93/C.riko-ziko-ali ملف projects/ice-wall-handover-2026-12-25-bank.md.

## r46 (run 6, e85, 28 December) and run 7 (1 January 2027): the two rivers, e114
- `r46.json` is the bank on the page since e87. Exam on e85, 96 lands, year 13: 342.8 alive, r42_ali 326.6 (+16.2, standard error 7.2), the taught mind alone 316.7. But `land.js` only ever used the small and the large land with two peoples, and the page has opened with the two rivers and three peoples since e86. There r46 and r42_ali tied (480.0 and 478.6).
- `go.json` now has `land` and `peoples` (read by `land.js`): run 7 trains and examines on `land` 2 with 3 peoples, the world of e114, branch `claude/ziko-minds` (the game goes on moving on `claude/ziko-iraq`, this one stands still).
- Start: `r46_ali.json` = r46 with Ali's games in `home_42` (214 lives, never taken in before) and `home_46` up to 1 January 18:59 Baghdad (855). What was read: `home_42_taken.jsonl`, `home_46_taken.jsonl`; next time `since.js` against the latter. The evidence of earlier rounds (`pool`) counts half, for it is of another world. `before.json` = r46, as on the page.
- Fourteen runners instead of eighteen, so that the lab of other threads is not kept waiting. A land takes much longer here, so rounds are 100 minutes.
- `worlds.js`, `worlds.yml`, `worlds.json`: new lands grown in two versions of the world. Why: one new land of e114 (two peoples) stood at 152 to 162 people from year 7 to 13. Nobody had grown a new land past year 7 since the houses became somebody's (e106).
- **Run 7 stopped after one round (21:10 Baghdad, 1 January).** From e103 to e117 a coat of mail from the tower had no worth, and the number that is none spread to others and to children's minds (found by the thread of the king of fiends, mended in e118b, `fea9f9e`). In round 1 it stood in the records of hundreds of minds a machine (`g`, `ways`), and 40 minds of the new bank had broken ways of ruling. Nothing of that round is kept. Ali's games and `r46`, `r46_ali`, `start.json` were looked through number by number: clean. **Run 8** starts again from the same `start.json` in the world of e118b. `mind.js` leaves out a life whose numbers are none, `land.js` counts the living who have one (`none`), the exam prints it.
- New lands, 16 seeds, r46, e105 against e114 (run 53164136198): year 3 149.8 and 131.8 people, year 6 218 and 183, year 9 310 and 255, year 12 417 and 342 (-75, standard error about 30). Both had the broken number in them. They go on growing, no standstill; the first land I saw was an unlucky one with two peoples. Which release slows them: second run of `worlds.yml`, e105, e106, e110, e111 and e118b to year 4.
- **What slows new lands** (run 53178196480, 16 seeds, people less than in e105 after 1, 2, 3, 4 years): e106 15, 15, 12, 11; e110 16, 17, 16, 15; e111 16, 18, 18, 20 (standard error 1 to 2); e118b is e111 to the last birth. So nearly all of it is the first year of e106: no wedding without a house (Ali's law), 12 births instead of 28. Solid houses (e111) add a little: 46 houses at year 4, 50 before. Nothing is broken.
- Run 8, round 1: 241 lands, 383 alive, no number that is none, no slips.
- **Run 8, the exam (e118b, the two rivers, 3 peoples, 70 lands, year 13): not released.** Alive: taught mind 401.3, page's r46 410.0, new bank 418.9. New minus r46 **+8.8 (standard error 9.4)**, higher on 41 lands: not weaker, but not proven better, and Ali was told it goes on the page only if better. Hunger 1.6 both (taught mind 2.2), killed by enemies 2.3 and 2.1, houses 85.9 and 84.1. No number that is none. Kept as `r49.json`.
- **Run 9** goes on from `r49.json` in the world of e139 (`41cc130`): 4 rounds, exam on 96 lands against r46. If better: new games of `home_46` with `since.js` against `home_46_taken.jsonl`, then `take.js`, then the name in `tools-temple/build.sh`.
- **Run 9, the exam (53237776127, e139, 96 lands, year 13): a tie, not released, and no run after it.** Alive: taught mind 437.8, r46 458.9, new bank 460.0. New minus r46 **+1.0 (standard error 8.5)**, higher on 49 lands. The rounds stood still (433, 433, 432, 434). The bank is `bank/out/bank.json`.
- What it does show: **r46 is better than the taught mind alone on the two rivers, +21.1 (8.4)**, hunger 2.2 against 3.1, so the page's minds are right for today's world though they learned on the old lands.
- More rounds of this kind are not worth it: after seven on the two rivers the bank is where r46 is. A character is 441 small numbers on top of one shared mind; the shared mind (`taught.json`) has been the same since before e31 and never learned in this world. A gain would have to come from teaching that one. Not tried.
- Ali's games since 1 January 18:59 Baghdad are still in `home_46`, not taken in; they stay and go on working on his page.
