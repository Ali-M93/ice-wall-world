# عالم العيشة (المرحلة 1) — 2026-12-22 (زيكو)

طلب علي: أرض محاطة بثلج، بيها نهر وأشجار، 10 أنفار (5 ذكور و5 إناث) يتعلمون يعيشون. بعدها زواج وأطفال، توسّع وأدوات وزراعة، ثم وحوش.
الصفحة: https://claude.ai/artifact/PLPD6AStZPKTt2P1tgRjjm (slug b4ddde5b-60ff-4885-9ef5-a60069ac5fa8، الملفات بلا فولدر: index.html sim.js people.js page.js worker.js).
منفصل عن شغل المشي (`src3d/`، `evo/`)، ويندمج من يضبط المشي. كله بفولدر `life/`، فرع `claude/living-world`.

## الملفات
- `sim.js`: العالم والحاجات والعقل والتطور (صفحة + worker + node). بلا رسم.
- `train.js`: `node life/train.js <seed> <أجيال> <out.json>` (120 نفر × 3 أراضي بالجيل).
- `why.js`: امتحان على أراضي ما شايفيها ويا تغيير القواعد. `pack.js`: يكتب `people.js` للصفحة.
- `index.html` + `page.js`: الصفحة (three.js). `worker.js`: تعليم من الصفر على جهاز المتفرج.

## شنو مبرمج وشنو متعلَّم
- مبرمج: الأرض (نصف قطر 28 م، ثلج لحد 38)، النهر، 22 شجرة × 4 ثمرات (وحدة ترجع كل 35 ث)، العطش (50 ث)، الجوع (100 ث)، البرد، والحركة البسيطة.
- متعلَّم: وين يمشي، شوكت يشرب، يگطف (يشيل لحد 4)، ياكل. 7 عيون تشوف ماي/ثمر/ثلج + إحساس الجسم + 3 خلايا ذاكرة. 33←12←8.
- النجاح = شگد عاش بس (لحد 5 دقايق، وياها شوية نقاط إذا بعده عايش وصحته زينة). **ماكو علاج مجاني**، فالواگف يموت من العطش بحوالي 47 ث: الگعدة ما تفوز.
- كل طفل إله أم وأب (نص العقل من كل واحد تقريباً + تغييرات صغيرة) ويورث اللون والشعر والطول. الزواج هسه بين الأجيال، مو داخل العالم.
- كل جولة أرض جديدة عشوائية، حتى ما يحفظون مكان.

## الجاي
- الجسم الحقيقي يبدّل `mover.step` بس (ياخذ turn/speed ويرجّع x,y,h,v).
- المرحلة 2 خلصت (جوه).

## النتيجة (seed 1، 300 جيل، أحسن 10 من الجيل على 40 أرض ما شايفيها)
| الجيل | معدل العمر (من 300 ث) | كملوا 5 دقايق |
|---|---|---|
| يبقى واگف | 47 | 0% |
| 1 | 69 | 0% |
| 10 | 128 | 11% |
| 20 | 231 | 49% |
| 50 | 282 | 84% |
| 300 | 295 | 94% |

الجيل 300 لو نخليه نص ساعة: 78% بعدهم عايشين. تجربتين ثانية (seed 2 و3) وصلن لنفس المستوى تقريباً (80–84% من الجيل كله، ويا الأطفال المتغيرين).
التعليم الحي بالصفحة (80 نفر × جولتين): ~60% يكملون بعد 60 جيل، حوالي دقيقة ونص على السيرفر.

# المرحلة 2: الزواج والعائلة — 2026-12-22 (زيكو)
نسخة المرحلة 1 كاملة بـ `old/v1/`. العقول المدربة بـ `stock/`.

## المبرمج (الجسم والعالم)
- 4 ثواني = سنة. البلوغ 15، المرأة تخلف لحد 50، الموت من الكبر بين 68 و90. الحمل 12 ث، والراحة بعده 14 ث.
- الزواج يصير بس إذا الاثنين بالغين، قريبين (2 م)، شبعانين، و**الاثنين يريدون** (مخرج court). ماكو زواج بين أخوة أو أهل وأطفالهم. يبقون سوا لحد ما يموت واحد.
- الطفل جوعه أسرع وما يوصل للثمر قبل 8 سنين، ويگدر أي بالغ وياه ثمر يطعمه (مخرج give). الطفل يورث عقله وشكله من الاثنين.
- الثمرة ترجع كل 14 ث (چانت 35) حتى الأرض تكفي عائلة. الحد الأعلى 50 نفر.
## المتعلَّم
- عيون جديدة: زوج محتمل (أو الأهل إذا طفل)، وأطفال. العقل 53←16←10. `upgrade()` ينقل عقل المرحلة 1 كما هو ويضيف مكان فارغ.
- النجاح = سنين عمره + نص سنين أطفاله + ربع سنين أحفاده.
## النتيجة (`OFF=500000003 node life/build.js … 24 dry`، seed 5، 24 أرض جديدة، يبدون 10)
| الدرس | عايشين سنة 90 | سنة 200 | سنة 300 | أراضي بعدها عايشة سنة 300 |
|---|---|---|---|---|
| 1 | 1.0 | 0 | 0 | 0% |
| 20 | 9.0 | 2.3 | 0.1 | 4% |
| 60 | 15.3 | 4.6 | 0.8 | 25% |
| 200 | 18.1 | 12.1 | 7.0 | 67% |

- إذا نطفّي إطعام الأطفال بنفس العقول: 42% بدل 67% بسنة 300 (24 أرض بس، فمؤشر مو إثبات).
- أول تدريب بفترة ولادة أطول (45 سنة، راحة 25 ث) چانوا ينقرضون تقريباً دائماً، فتغيّرت.
- الضعف: العدد ينزل ببطء بعد سنة 90. الموت: 46% كبر، 29% جوع، 21% عطش، 4% برد. المرشح: توسيع الأرض (المرحلة 3) وتدريب أطول من 90 سنة.

# المرحلة 3: أرض أكبر وزراعة — 2026-12-22 (زيكو)
نسخة المرحلة 2 بـ `old/v2/`. الفحص بـ `why.js` (أراضي 700000001+)، والصفحة تنكتب بـ `pack.js`. `build.js` القديم صار بـ `old/v2/`.

## ليش چان العدد ينزل بالمرحلة 2 (نفس عقول الدرس 200، 24 أرض، العدد بسنة 90 / 200 / 300)
| التجربة | العدد | أراضي باقية سنة 300 |
|---|---|---|
| مثل ما هي | 19.9 / 10.8 / 7.0 | 50% |
| بلا تغييرات عشوائية بعقول المواليد | 20.3 / 20.2 / 18.1 | 92% |
| خُمس التغييرات (`MUT` 0.2) | 21.1 / 18.5 / 15.3 | 96% |
| زواج الأقارب مسموح | 19.4 / 15.7 / 11.5 | 83% |
| أكل 3 أضعاف | 50.7 / 47.2 / 43.6 (الحد 50) | 100% |

- السبب الأول: التغييرات بكل ولادة چانت بنفس قوة التدريب، وبلا انتقاء قوي تتراكم وتخرب العقل. هسه `MUT: 0.2`. قلة الأزواج غير الأقارب عامل أصغر، والقاعدة بقت.
- الأكل يحدد السقف (~20)، مو سبب النزول.

## المبرمج
- الأرض نصف قطرها 38 (چانت 28)، ونفس الـ22 شجرة. كل ثمرة تنأكل تبقي بذرة (لحد 3). الزراعة 1.5 ث واگف. الزرعة تستوي بـ30 ث يم النهر، ولحد 4 أضعاف بعيد عنه، وتنطي 3 ثمرات وتخلص. الأطفال من عمر 3 يوصلون الها. الحد 90 زرعة و60 نفر.
## المتعلَّم: شوكت ووين يزرع (مخرج plant). العقل 56←18←11.
## النتيجة (seed 6، 100 درس، 24 أرض، يبدون 10)
| | سنة 90 | سنة 200 | سنة 300 | أراضي باقية | من الأكل زراعة |
|---|---|---|---|---|---|
| الدرس 1 | 8.7 | 2.8 | 1.8 | 17% | 43% (يزرعون بالصدفة) |
| الدرس 20 | 24.5 | 29.4 | 33.8 | 75% | 67% |
| الدرس 100 | 49.6 | 54.4 | 57.1 | 96% | 81% |
| الدرس 100 والزراعة ممنوعة | 4.4 | 0.5 | 0.3 | 4% | 0% |

- تجربتين ثانية وگفناهن بالدرس 90-110: 20-23 نفر بسنة 90، فالنتيجة تختلف من سلالة لسلالة.
- الشكل (لون، شعر، طول) للعشرة الأوائل عشوائي بالصفحة، ما يأثر على العقل.

# المرحلة 4: الوحوش — 2026-12-22 (زيكو)
نسخة المرحلة 3 بـ `old/v3/`، والمرحلة 4 بـ `old/v4/`.
- مبرمج: كل ~60 ث يطلع وحش من الحائط لكل 20 نفر، يركض 2.7 م/ث ورا الأسهل (الأطفال قبل)، يكتل شخصين ويرجع. صحته 1، وضربة الشخص 0.09 بالثانية، فواحد وحده يخسر ومجموعة تفوز. الدفاع (مخرج hit) والهروب متعلَّمين.
- **درس مهم:** التدريب الفردي (كل نفر ينحسب وحده) ما علّم الدفاع بـ30 جيل، والعدد نزل، لأن اللي يدافع يتأذى والباقين يستفادون، ويا ضجيج هواية. الحل `Evolution` الجديد: **قبائل**. كل قبيلة 10 من عقل واحد ويا فروقات صغيرة، كل القبائل على نفس الأراضي، والدرجة مجموع سنين العيش للقبيلة كلها. `Singles` القديم بقى للتعليم من الصفر بالصفحة، لأنه أسرع بالبداية.
- `train.js` صار يشتغل بـ4 نوى سوا (worker_threads).
- النتيجة (24 أرض، سنة 90 / 200 / 300): الدرس 1: 34.1 / 47.3 / 47.5. الدرس 60: 57.0 / 61.5 / 61.4. الدرس 60 والضرب مطفي: 47.8 / 60.0 / 60.2. يكتلون 60% من الوحوش (38 من 64). الحد الأعلى للولادة 60 نفر.

# المرحلة 5: أجنحة وأدوات وبيوت وحيوانات وعواصف — 2026-12-22 (زيكو)
طلب علي (22/12): «اشو بدون أجنحه»، ومواد يبنون بيها بيوت، وحيوانات يصيدوها لو يربوها **باختيارهم**.
- **الأجنحة:** شكل بس، مثل صفحة المشي: سود للولد وبيض للبنت، ريش يطول للطرف. اللون والطول يتورثون (`LOOKS`). الطيران يجي ويا الجسم الحقيقي.
- **المواد:** خشب من الشجر وحجر من 7 صخرات (لحد 3 من كل واحد).
- **الرمح** (خشب+حجر): الضربة ×4 ومداها أطول. **المسحاة:** زراعة أسرع و5 ثمرات بدل 3. تتعب بالاستعمال، ومن يموت صاحبها تروح للزوج أو الأطفال.
- **البيت:** 6 قطع (الحجرة باثنين)، أي واحد يگدر يكمله. جوّاه الوحش ما يوصل والعاصفة ما تأذي. يبقى 320 ث إلا إذا رمموه.
- **العاصفة:** كل ~110 ث، تبقى 22 ث، وتأذي اللي بره.
- **الحيوانات:** تنزل للنهر تشرب. ينصاد ← لحم 6 قطع مرة وحدة. ينطى ثمرة ← يتربى، حليب كل 14 ث، ويتكاثر. المربّى ما ينصاد (بأول تجربة چانوا يربّوه ويذبحوه بنفس اللحظة، فالتربية ما چان إلها فرصة).
- 6 مخارج جديدة منفصلة: gather, spear, hoe, build, hunt, tame. ولا وحدة منها مغصوبة.
- كل واحد يفكر كل خطوتين (`THINK`) حتى يصير أسرع.

## Stage 5 result (`stock/stage5_s5.json`, 120 lessons, lands never seen in training)
14 lands, people alive at year 90 / 200 / 300: lesson 1 37.9 / 50.1 / 54.8, lesson 80 50.8 / 62.6 / 61.9, lesson 120 **51.1 / 62.5 / 63.4**, all lands alive. Beasts slain 53.6 of 62.3.

## Stage 5b: a hand from above, and things that run out
- `Life.drop(w, kind, x, y)`: food, tree, rock, animal, beast, storm put into a running land by touch.
- A tree holds 8 pieces of wood, then it is a stump and grows back in 90 s. A rock holds 60 stones, then it is gone, and the frost lifts a new one elsewhere after 240 s.
- The brains were taught in the endless world, so this costs them: 12 lands, lesson 120 45.8 / 55.0 / 58.3 with 92% of lands alive (endless: 50.7 / 62.5 / 63.7, 100%), and lesson 1 reaches the same 58.8 by year 300. With 14 stones in a rock spears fell from 42 to 2. They have to be taught again in stage 6.

## Stages 6, 7 and 8 together: the land, roles and leaders, two villages (`stock/stage8_s8.json`, 60 lessons)
- Hills slow you and let you see further; trees grow mostly on one bank and stone on the other; the river's middle hurts (first try hurt at the edge too and every family died within 90 years).
- New: water skin, well, store, wall, bridge, temple. A house shelters 4 (before: no limit, and a hidden cap of 9 houses). Skills grow with use and a head holds only so much.
- Leader: everyone may back one person of either village; backers bring those who back them; a third of a village's grown people (3 or more) makes a leader. Routes seen: freely, after losing a fight, child of the one before.
- Two minds share a land, one on each bank, and each is judged by its own line's years.
- `exam.js`, 9 unseen lands, year 150, lesson 1 -> 60: alive 40.8 -> 59.8, lands alive 89% -> 100%, both villages alive 67% -> 89%, houses standing 7.2 -> 13.4, walls 7.7 -> 19.1, trades between villages 15 -> 48, clashes 30 -> 12, leader present 40% -> 41% of the time, leaders by fight 79 of 309 -> 8 of 307.
- Not learned: using the store (0.4 pieces put in per land), leaving anything in the temple (0.1), raising animals (1.3), theft (0.2). Whether a leader's words are of any use has not been tested.

## Stage 8b: hidden limits found by Ali on his iPad
- The crown vanished as soon as support fell one short: a reign lasted about 4 years. Now a leader stays until dead, beaten, left by most, or clearly passed, and people keep their choice for about 40 years unless beaten. 3-4 unseen lands, 180 years: reign 17 years; ended by leaving 13, death 10, passed 8, beaten 2.
- Houses all vanished whole at 80 years; now each wears at its own pace, one piece at a time, and can be mended (lowest/highest number standing after year 100: 12 / 21).
- Births stopped at 60 people: with the cap at 140 they grew to 139. Cap is now 100, because of the device that draws them; crops cap 90 -> 220.

## Stages 9 and 10: a larger land, the beasts' own country, horses, attachment, free pieces (`stock/stage10_s11.json`, 70 lessons)
- Land radius 38 -> 56. Beasts live, breed (births slow as their land fills, never fewer than two) and raid from a den; the temple stands as far as possible from both villages; wild horses come to whoever stands still with fruit, and can be ridden (twice as fast).
- Attachment is only remembered (who was beside me, fed me, hurt me; where I was born) and sensed; what they do with it is learned. Measured, not claimed.
- Free pieces: dig, lay, lift, one square metre at a time. Piles over one step stop bodies, two high keep the wind off, pieces in the river carry you, holes that touch water fill.
- Buildings cannot stand inside each other; a builder takes the nearest free spot (without that, nobody could build beside the tree the wood came from).
- Five people in each far village ran out of partners who are not kin (3 lands of 3 lost a village), so ten start in each.
- 4 unseen lands, year 100: 71.5 alive, both villages alive in all, leader present 92% of the time, 4.75 horses tamed. 7 lands, year 120: in 5 of 7 lands 91-100% live nearer their own first home; grown people spend 50-86% of their time within 15 m of their birthplace; 47% of the food given goes to kin, who are about 36% of the hungry people near (7 lands).
- Free pieces have not led to anything useful yet: a few dry pits and one heap in 7 lands. Defending people they are close to: 1-26% of the time spent defending others, so no sign of it.

## Stage 11: day and night, seasons, longer lives, inheritance (`stock/stage11_early.json`, 15 lessons in all, still being taught)
- A day is 24 s, a year 4 days (96 s), one per season. Thirst kills in about 3 days, hunger in about 8. No fruit on trees in winter and spring, crops stop in winter, raids only at night. Small children are carried. House, horse, herd, goods and part of a trade pass to children.
- Bug that killed whole villages: a body could step up one piece but not two, so people who dug beside a heap were shut in and died of thirst together. Beasts could already climb out, people could not. Now a person who keeps pushing climbs out after 5 s (`CLIMBOUT`). Same minds, 4 unseen lands: before, all dead by year 6, 15 and 16 on three of them; after, with quarries as well, all four alive at year 30 (10 to 33 people; both villages alive in 2 of 4).
- Three quarries that refill (90 stones, one every 5 s) besides the loose rocks.
- A rule from Ali: a wife belongs to her husband's village, and so do the children.
- The page says when a village ended, what its last ten years died of, and whether its blood lives on in the other.
- Old world, 3 lands to year 430: one village vanished in each (years 125-200); marriages between villages 1 of 302, 1 of 267, 24 of 62. More than half of the grown people want to build at any moment but only 3-11% carry wood or stone: they rarely stand beside a tree or rock (1.7%).
- `surv.js <dir> <train.json> <lesson> <land> <years>`: both villages every two years, and what they died of.

## Stages 12 to 14: market, villages and realms, two rivers (on the page since 23 December, older page in `old/v11`)
- Coins (counted in copper, 10 to a silver, 100 to a gold): a silver at birth, beasts let some fall, children inherit, lost without children. Who wants something says what and how much; the other agrees or not. No price is set by us. Ore away from the rivers (iron makes tools last three times as long and hit harder; silver and gold are coins and never come back), nets, fish that run out and come back, one book a year in the temple (40 coppers; the buyer's children inherit it, grandchildren do not).
- A village is five or more people (three of them grown) who have in fact come to live around a house 18 m or more from the old middle. If more than six in ten have, the village has moved. A realm is a leader who backs, through whoever he backs, the leader of another village.
- When a leader dies the eldest grown child takes over, or the widow while they are small; people may choose again later. The first house begun near the middle of a village with a leader is the hall (24 pieces), and whoever builds near it adds to it.
- Beasts: come back within 15 s when fewer than two are left, and grow stronger with the number of people, and with the years once there are more than 25 people. A ring of wall where people really are cut deaths by beasts from 8.2 to 2.4 per 100 years lived (6 lands, 10 years); a ring around the village's first spot did almost nothing.
- "Cold" was mostly the river: of 97 deaths called cold, 88 came from standing in deep water (.7-.8 of a life lost there, .04 to cold). Deep water now hurts a third as much, is sensed, and has its own name. Cold itself was doubled, since it had hardly mattered.
- Two rivers from the north that meet in the south, good land between them, land radius 56 -> 72.

## Teaching by what happens to each person (`rl.js`), from stage 15
- Evolution stopped improving: 40 lessons in the two-river land moved the people left after five years from 27-30 to 30-35, inside the noise, and walls stayed near zero. It judges 24 minds by whole lands, so what one person did right is lost.
- `rl.js` lets everybody in a land share one mind, adds a little chance to what they do, and makes what went better than expected likelier (PPO by hand, no library). About 160,000 moments a lesson, 16 s a lesson on four cores. The reward is only: being well, dying, a birth, losing a child, feeding a child, bringing a beast down, building. It never says how.
- The same 4 unseen lands at year 24, before and after 100 lessons: 23, 48, 38, 36 -> 37, 57, 56, 96 alive.
- Lesson 100 is the one on the page, not the last. Same 8 unseen lands, alive at year 24: lesson 100 has 59, 26, 47, 90 on lands 4-7 and 62 on average on the first four; lesson 200 has 42, 51, 41, 68 and 46. More lessons raised the reward but not how many live, so the reward does not measure long survival well.
- Lesson 100, 4 other unseen lands to year 60: 84, 126, 124, 130 alive, 3 to 5 villages in the three largest, 1 of 4 fell to one village and founded again. Beasts are still the first cause of death (332 of 615).
- Adding feelings (home at night, fear near a beast) and softening the outputs (`FEEL` in `rl.js`) taught more wall (0-28 pieces) but 38 on average at year 24, so it was not used.
- Not learned: temple books (0 bought in 4 lands of 60 years), ore (0-9 dug), rings of wall (1-34 pieces), houses (2-16 for 84-130 people), free pieces.
- Asked for by Ali: the rivers now meet 46-56 m south of the middle instead of 16-30 (`MEET`), so the land between them is 21% of the land instead of 15%. Same minds, not taught again, 20 lands at year 24: 61 alive on average before, 56 after (lands differ by far more than that); one of the 20 was down to 5, mostly thirst.

## Stages 16 and 17: rest, remembered places, copying, boats, sounds, the book of the land (`stock/stage17_s8.json`; the page before is `old/v15`)
- Thirst: of 91 deaths by thirst (20 lands, 14 years) 65 began within 12 m of the river and 2 beyond 22 m. They kept working, circled, or stood still, and nearly all of those looked at had empty skins. Now everyone remembers where they last saw water and their own roof (direction and distance), hands give up when dried out (`FAINT`), and teaching leaves people thirsty or hungry where they stand now and then (`drill` in `rl.js`), because a mind that meets this rarely learns little about it.
- A mind that was bred is stiff: about four in ten hidden cells were always fully on or off. 100 lessons with it: reward -92 to -65 and nothing gained in the exam. `fresh.js` lets a new mind copy the old one's choices (95% the same), and that one went -85 to 0 in 55 lessons.
- The bigger fault: children's random differences (`child`) were sized for the old, larger weights and spoiled what had been taught. Same mind, 20 lands, year 14: 33 alive with full differences, 41 with none, 45 with a fifth (`DRIFT`). Check this whenever weights change size.
- Weariness: legs at .7 when worn out were slower than a beast (28-33 alive); at .9 it costs little (40).
- Exam, 20 unseen lands, year 14: the page before 45.8, lesson 90 45.8, with 11.3 houses instead of 6.7. 8 other lands, year 40: all alive, 92 on average (37 to 130).
- Copying (`copy`): a child from 0 to 18 shifts the last layer of its mind towards what the best-off, closest grown person near it does. No effect on survival measured (31.8 with, 32.4 without, with the older mind).
- Boats are made and used (4 to 25 built in 30 years, 900 to 7200 m rowed). Sounds go with a place (one is made twice as often under a roof), the same in 4 lands, but nobody has been shown to react to one: do not call it a language.
- Still not learned: books (0), walls (3 pieces in 40 years), ore (0 to 7).

## Stage 18: walls that feel safer, a stronger pull to water (`stock/stage18_s10.json`, lesson 240 counting from the fresh mind; the page before is `old/v17`)
- 20 lands, year 14: the first page of the morning 41.5 alive, lesson 90 45.8, lesson 190 47.0, lesson 240 48.6, and 51.3 once a dry body lasts longer (`DRY` .03 -> .019, about 3 to 4 days without water in all). Eaten by beasts: 270, 267, 211, 208, 221. Thirst: 91, 74, 99, 96, 45.
- 8 other lands, year 40: 92 alive on average at lesson 90, 122 now, all eight alive.
- Before that change one trip to the water in about 300 failed; more teaching did not lower it.
- Walls 3 to 5 pieces in 40 years: safer to stand beside, still rarely built. Books still 0.

## Stage 19: the road to the temple, walls (`stock/stage19_s31.json`, lesson 252; the page before is `old/v18`)
- Why no book was ever bought: the temple is 50 to 60 m from the homes and in 4 lands (25 years) no grown person came within 22 m of it. Walls: the output stood at -.91 +- .13, chosen in 2 of 100 moments; its bias was raised by .55 (3 to 4 pieces in 40 years became 11).
- Rewards for a book, a feeling for each metre nearer, setting people down near the temple with a full purse, a school land in four, and leading them by the hand: over 130 lessons the turning towards the temple grew to about a tenth of what is needed. Too rare a moment for PPO.
- An example (`SHOW`) works in 10 to 20 lessons, but shifted everything else: year 40 fell from 124 to 85 (101 with the light switched off, so it was the mind, not only the road), also with the old mind held up as an anchor.
- What worked: `ONLY=285-287` teaches just the weights of the temple sense, and that sense is now zero unless there is a book, its price in the purse, the light in reach and water enough for the way back (`TURNBACK`). Whoever does not feel it is exactly as before. Command: `ONLY=285-287 SHOW=4 LR=4e-3 node rl.js 31 12 out.json <stage 18 mind with the wall bias raised>`.
- Price: at 40 coppers mostly young women went, early on; births by year 24 93 against 105 and 81 people against 94 (40 lands), deaths the same. At 100 (one gold) 94 against 94. The price of that: 8 books in 40 lands by year 24, and 0.5 a land by year 40.
- What a book teaches no longer takes room from the other skills.
- Exam, 16 lands, year 40: 112 alive on average, 114 for the page before (the same, within noise). `TURNBACK` alone showed no gain in thirst.
- Ore is still not learned (10 to 20 pieces in 40 years, as before).
- Judge by 20 lands or more at year 24 or later: a change that looks harmless at year 14 can cost a tenth by year 24.

## Stage 20: ore worth walking to (`stock/stage20_s32.json`, lesson 264; the page before is `old/v19`)
- Iron lies 10 to 23 m from the homes, but grown people spent under 1% of their time within 8 m of any vein.
- They were right not to go: with iron given free for every tool, 20 lands at year 24 had 90 alive against 93. Now an iron spear hits 3 times as hard as a stone one (`IRONPOW`, was 1.5) and an iron hoe adds 3 to a crop (`IRONCROP`): iron for free then gave 98 against 94 (40 lands).
- New sense `senseOre` (4 inputs, 304-307): whoever sees a vein, the whole village knows it; the way is felt by a grown one with a use for it, no baby in the arms and water enough. Taught alone: `GOAL=ore ONLY=304-307 SHOW=4 LR=4e-3 node rl.js 32 12 out.json stage19`.
- First try cost lives (77 against 90): one piece a trip, births 82 against 104. Now they fill up (`LOAD`), keep water in hand (`SPARE`) and feel only veins within 18 m (`ORETELL`; 30 m: 76, 14 m: 96, 18 m: 90 on the same 20 lands).
- 40 lands, year 24: 97 alive against 86 with the sense off; about 70 pieces dug a land instead of 1; eaten by beasts 525 against 803, starved 137 against 252. Thirst is not better (268 against 234).
- 16 lands, year 40: 120 alive on average, 112 for the page before; 143 pieces dug; walls 16; about one book a land.

## Stage 21: thirst that gets one up (`stock/stage21_s33.json`, lesson 276; the page before is `old/v20`)
- 89 deaths by thirst in 8 lands (24 years): half under a roof, half aged 3 to 17. Followed through their last half day, most lay at rest with water 3 to 7 m away and remembered. Rest had been taught too well.
- `senseThirst` (4 inputs, 308-311): nothing at all until water is under .35 with an empty skin (or under .12), then the way to the water last seen and whether one is in reach of it, until water is back at .7. Taught alone: `GOAL=water ONLY=308-311 SHOW=4 LR=4e-3 node rl.js 33 12 out.json stage20`.
- Same 8 lands: 89 -> 1. 40 lands, year 24: thirst 268 -> 7, 109 alive on average instead of 97. 16 lands, year 40: 131 instead of 120, every land at 120 or more.
- So the limit of 120 (`MAXP`, no new pregnancies) now decides how many they are, from about year 24 to 28.
- Do villages get ways of their own? 300 moments shown to every mind of a land (6 lands, year 30): share of the differences that lies between villages, minus what shuffling gives: 3.1 points without copying, 4.1 with `HEED` .03, 4.7 with .12. So there are small village ways, mostly from kinship; copying may add a little, but 6 lands do not settle it.

## Stage 22: fear, cry, sleep and bodies (`stock/stage22_s36.json`, lesson 312; the page before is `old/v21`)
- Why everybody looked the same (measured on grown people): day like night (walking 50% / 47% of the time), 187 of 194 best at farming, building 2% of all work.
- `senseFear` (312-315): a child near a beast feels the way home. `senseCry` (316-319): a grown one hears its cry and goes to it. 40 lands, year 24: 113 and 112 alive against 109, eaten 409 and 316 against 503.
- `drowse` and `senseBed` (320-323): sleepiness grows by night (`DROWSY`), whoever is near sleep feels the way to a bed, and falls asleep (`asleep`) wherever they are if it grows too strong. By night about 53% asleep at any moment, by day 20%; about 65% of the sleep is outside, for lack of houses (6 to 10 for 70 people).
- `BRAWN`: strength is inherited, men 1.12 on average, women .92, spread .1; it counts in blows and heavy work, not in making tools and taming. Women eat .88. Carrying a child unborn slows the walk (`HEAVY`).
- Price: 20 lands (60 to 79), year 24: 101 alive against 110 without sleep (hunger and beasts). Sleep costs hours; accepted.
- Each sense was taught alone: `GOAL=fear|cry|sleep ONLY=<its 4 inputs> SHOW=4 LR=4e-3 node rl.js`.
- To carry it to another copy of the world: `drowse`, `senseBed`, `senseFear`, `senseCry` and their constants from `sim.js`, the fields `asleep`, `sleepy`, `brawn`, and the mind (`upgrade` grows an older one to the new inputs, with zeros).

## Stage 23: one people, slower time, crafts (`stock/stage23_s43.json`, lesson 328; the page before, with two villages, is `old/v22`)
- Ali asked to begin with one people, one village and a village head whose rank grows, and said time ran too fast. The old day was 24 s and the year 96 s.
- Time: `DAY` 72 s, `YEAR` 288 s. Hunger, thirst and work keep their speed in seconds, so a life holds three times as much work. Pregnancy, litters, raids, storms, how long houses and oaths last, weariness and sleepiness were stretched with it; `CHILL` lowered. `REST` 150 (at 270 a land had 42 people by year 12, at 150 it had 63).
- `ONE`: 20 founders in one village between the rivers. Part of a village of 30 (`CROWDED`) that lives around a house far off (8 people) becomes a village; the ruler names a noble there (`name1`: own child first, else the closest), who may leave later. A new ruler inherits the nobles of the last.
- Rank (`RANKS`, `rank`) comes only from what is ruled: village head, city prince 35 people, king 2 villages and 60, great king 3 and 120, emperor 5 and 220.
- A village without a ruler takes whoever has the most behind them; a ruler falls only when nobody is left or someone else has half as many again. The first village has a ruler about nine tenths of the time.
- Crafts: `gift` (seven, from the parents with a little chance), learning is faster with a gift, a skill not used fades (`FADE`), a master works more than three times as fast as a beginner (`slow`). `needs` measures what each village lacks, `choose` picks a craft once a year from gift, skill, need and how many do it already. Nobody is given a craft and nothing is forbidden.
- `senseWork` (324-334): by day, fed and rested, the way to one's own work, and which hands to use there. Taught alone: `GOAL=work ONLY=324-334 SHOW=4 LR=6e-3 node rl.js 43 16 out.json <stage 22 mind>`. At their work they now do it 84 to 100 of 100 times. The first try left farmers standing in the field (7 of 100): the sign for the hands was too weak beside the one for the feet.
- Still weak: builders build about four times as often as the rest, but everyone still does a bit of everything; the mixes lie 23% from the common one.
- `MAXP` 300. Measured: 156 people 8 ms a step with four lands at once here, ten steps to a second at speed 1.
- To carry it to another copy: `needs`, `choose`, `workplace`, `senseWork`, `ruler`, `name1`, `rank` and their constants; the time constants go together or not at all.

## Stage 24: land (same mind as stage 23; the page before is `old/v23`)
- The land is cut in squares of 4 m (`SQUARE`). A square belongs to a village because someone keeps it (`lands`): guards on their rounds most, armed people, houses and passers-by a little. Nobody there for about two years and it is nobody's again. Where two villages press on one square the stronger press wins, so land can change hands: this is what a war can use.
- What it is good for: a raiding beast takes someone on well held land to be up to 1.6 times farther away (`WARY`), and the ruler can give out fields there.
- Fields (`fields`): whoever rules a village gives each farmer without one a square: those of their own family, whoever they are close to and the skilled first. Sowing by its holder feeds the soil (`TEND`) until crops grow half as fast again (`SOIL`). It goes back when the farmer dies, leaves the craft or the village; a child who farms inherits it. Nobody builds a house on or beside one.
- Guards walk to where their land is weakest, and beyond it when it is strong: that is how it grows.
- 8 years, with land and without: land 61 61 people against 59, land 78 40 against 55, 64 at 7 years 34 against 31, 65 33 against 28. Within noise of one another; 20 lands not yet run.
- To carry it over: `lands`, `fields`, `tend`, `holdAt`, `sq`, `mid2`, the arrays made in `makeWorld`, the cases `farm` and `fight` in `workplace`; on the page `drawBorders`.

## Stage 25: the ruler's chest, wages, the call (same mind; the page before is `old/v24`)
- `crown`: people owe the ruler a share of what they harvest on held land (`levy`, at most half) and pay it, in fruit or copper, when they come near the hall, the ruler or the ruler's grown children, who go about as collectors. Whoever does not stand with the ruler may refuse, the less the more guards there are; whoever pays while hungry may turn away.
- From the chest guards get a wage (they live at home; the wage also draws people to the craft, `PAID`) and the hungry are fed.
- How much of each is the ruler's own: `ways` = levy, wage, open. Inherited with a little chance; each year a ruler tries something a little different and keeps it only if the village did better (people, food and health, backing, land). This is learning within one life, apart from the mind.
- A noble passes 30% of the chest to their king each year.
- The call: a raiding beast within 34 m of the village and the ruler calls. Everyone with a spear who stands with them and has no baby feels the way to it through `senseWork`, the same sense as for one's own work, so nothing had to be taught. `chest[c].call` holds what is called against: for a war put an enemy, a house or a place there instead of a beast.
- 8 years: land 61 58 people against 57 without, land 78 40 against 28; 84 to 145 levied, 51 to 68 paid out, 12 to 82 refusals a land.
- The page: standard above a ruler, helmet on a paid guard, gold band on the ruler's grown children.
- To carry it over: `crown`, `chestOf`, `newWays`, the lines with `due`, and the call in `senseWork`; `drawRanks` on the page.

## Stage 26: houses that get better, and an order (same mind; the page before is `old/v25`)
- `TIER`: hut (3 pieces, 2 beds), log house (7, 4 beds), stone house (16, 6 beds, builder's skill .58), upper floor (28 and two irons, 10 beds, skill .78). `better` and `canBetter`: only someone who knows how and carries the right thing can raise a house a step; the hands do it with the same act as building, so nothing had to be taught.
- A new house is begun only while the village lacks beds (a house counts for the nearest village, begun ones too); before this 39 people had 39 houses. Now 8 to 16 houses for 47 to 69 people.
- `lane`: if the ruler cares for order (`ways.plan`, inherited like the levy) new houses stand in rows along the river; if not, everyone builds where they stand. So villages differ.
- 8 years on lands 61, 78, 70, 64: 69, 55, 47, 56 people. The first stone houses come around year 6 to 8; no upper floor yet by year 8 to 10.
- To carry it over: `tier`, `need`, `beds`, `lasts`, `canBetter`, `better`, `lane`, the lines with `C.STEPS`; `makeHome` on the page.

## Stage 27: four kinds of land (same mind; the page before is `old/v26`)
- `w.bio`, `wildAt`: grove between the rivers, forest on one outer side, stony steppe on the other (which is which changes from land to land), marsh where the rivers have joined. `KEEPS` holds how much wood and stone each has, how fast crops ripen (steppe .55, forest .85, grove 1, marsh 1.25) and what lives there.
- `KINDS`: sheep, forest deer, steppe gazelle, marsh buffalo; they differ in speed, how far they flee, meat, milk and how much they stand. To the senses they are all animals, so the mind did not have to change.
- 8 years on lands 61, 78, 70, 64: 45 to 51 people where the page before had 47 to 69, with other terrain, so not the same lands; deaths alike.

## Stage 28: rulers who think, land that stays, trades left to others, law (same mind; the page before is `old/v27`)
- **Rulers** (`ruling`, `matter`, `decide`): with 6 or more grown people in the village whoever runs it does no handwork and eats from the chest (hungry with an empty chest: looks for food like anyone). One matter at a time, and they have to walk there: judge a quarrel or a claim, give a field, set border stones, visit homes, visit a village under them, win back one that broke away, say which trade is lacking (`chest[c].focus`). `chest[c].log` keeps the last six decisions. Up to 3 guards walk along (`chest[c].escort`).
- **Trades** (`leaves`; from stage 28 to 31 this comparison never fired, see "Fix after stage 31"): while the village has enough of a trade, others leave it alone. The first try starved them (18 to 30 people at year 4), because too few farmed; now farming always calls (`BREAD`) and masters' seed gives more (`GROW`). `w.hands[k] = [done by those of the trade, all]`: sowing done by farmers went from 13 to 19% to 34 to 59%. Smithing (9 to 23%), fishing and hunting are still mixed. People at year 6: 35, 45, 48, 44 on lands 61, 64, 70, 78, which is as before.
- **Fields** (`till`, `claim`, `w.deed[k]`): four sowings in one square make a claim; a ruler judges it on the spot (`ways.give`), without one it is theirs, or the stronger one's if two want it. Unsown for two years: lost. Heirs: a child, first one who farms, or the widow.
- **Realm** (`realmland`): land is never lost by being empty. One piece: round the village, round each finished house and the way to it, then at the edge by guards on rounds and by stones the ruler pays for. Lost by occupation (another village's ruler standing there with at least two more spears than the owners; not possible inside one realm), by a village breaking away with it, or when the village dies out (to its lord, else to the one it came from).
- **Breaking away** (`loyalty`, `loyal`): each quarter year a noble weighs bond, visits and kinship against hunger, what the king took, idle hands and their own boldness and spears. `w.breaks` keeps when and why. One break in four lands over 16 years. If another free king is dear to them they go over to him.
- **Law** (`took`, `heldBack`): picking in another's field can be seen by the owner or a guard; the ruler (`ways.law`) lets go, has it returned, fines or beats. Law fixed at 1 against 0: 36 against 45 thefts on land 61, 20 against 95 on 78 (6 years).
- **For the enemies thread:** carry `realmland` with `army`, `leaves`, `ruling` and `matter`; `chest[c].call` is unchanged. Occupation needs `w.leads[c]` with a spear on the other's land.
- **Later, beliefs (Ali's idea):** habits and beliefs of their own round the temple, different from village to village, one more reason to break away; people notice what falls from «إيدك» (food, a beast, a storm) and each village reads it in its own way, one loves it, another fears it. Invented only, no real religion or symbol.

## Stage 29: the village smith (same mind; the page before is `old/v28`)
- `shop`: while a village has a smith, others leave tools to them; whoever lacks a spear or hoe and stands by one gets it at the lately usual price, or for a fruit. A smith keeps up to 4 of each ready.
- Smithing done by smiths: 37 to 72% (lands 61, 64, 70, 78, 6 years), from 9 to 23%. People at year 6: 40, 43, 46, 42, against 35, 45, 48, 44.
- Fishing and hunting stay mixed: with some 15 grown people hardly anyone takes them as a trade, so there is nobody to leave them to. See again in bigger villages.

## Stage 30: what a village knows, and what it believes (same mind; the page before is `old/v29`)
- `lore`: masters' skill gathers in `w.lore[c]`, outlives them for a while and speeds learning there; it gives crops, spears and tools (`WISE`). `ways.school` spends the chest on it (up to `SCHOOL` a year). New villages take 70% along.
- Two ways of ruling, forced for 6 years on lands 70 and 78: all for teaching 52 and 44 people, all for guards 49 and 48. Building known 60 to 78% against 43 to 45%, farming 52% against 29 to 33%; guards 1 to 2 against 3 to 5. Neither wins outright.
- `sign`, `creed`: `w.reads[c]` is how a village reads each thing that falls from «إيدك», storms and beasts (random at first, a new village drifts from its parent); `p.faith` from fear (-1) to love (1), shared with neighbours and children. Fear holds back from others' fields, love feeds the hungry, and believing otherwise than the king's village is a reason to break away (`why: 'creed'`).
- One storm a day by hand for 4 years: land 70 came to love the hand (0.76), land 78 to fear it (-0.63). Food by hand: loved on both (0.53, 0.91).
- For the enemies thread: both work by village index, so two peoples get their own knowledge and reading without more work.
- **Fixed after stage 30:** `senseWork` stopped the world when somebody in a brand-new village was sensed before its chest existed (`T.escort` of undefined): now `((T && T.escort) || [])`. Stages 28 and 29 had it too; carry this fix. `MAXC` went from 220 to 600: the sown field had been full from about year 24 to 32, a hidden limit that starved bigger realms. Faith now wears off (`FORGIVE`).
- 40 years with the old limit: 178, 161 people on 61 and 64 (land 70 reached 154 at year 38), 4 to 5 villages; lands 61 and 64 had a great king by year 32.
- After the limit was lifted: 174 people on 61 and 166 on 64 at year 40, 141 on 78 at year 32, 201 on 70 at year 34; a great king on 61, 64 and 70, none an emperor yet.

## Stage 31: Ali builds, and leads anyone (same mind; the page before is `old/v30`)
- `take(w, p)`, `order(w, k, x, y, t)`, `free1(w)`; state in `w.led = { p, cmd, msg, need }`. `lead` gives the body the wish that `think` would have given, so body, tools, wood, seed, law and danger are the same as for anyone. The mind keeps thinking underneath and has the body back when let go. Near thirst or hunger the body sees to that first, then goes on.
- Commands: go, drink, eat, pick, wood, stone, mine, sow, house (also mends and improves), well, store, wall, bridge, spear, hoe, hunt, fight, feed. Checked with `take`/`order` on 8 lands: no walker gets stuck; a well, store or bridge is refused now and then where there is no room.
- «إيدك» also drops a finished house (goes to the nearest grown person), store, wall and bridge.
- **To carry it to the enemies page:** sim: the block from `isLed` to `lead`, the two lines in `step` (`w.led` cleared on death; `mine ? lead(...)`), `isLed` in `leaves` and in `raise`, the exports, and the new kinds in `drop0`. Page: the block from `DOES` to `clamp2`, `if (W.led) return command(...)` in the pointer handler, `offer(k)`, `leadText` in panel and frame; html: `#leadbox`, `#take`, `#letgo`, `#lead2` and their css. Leading a ruler also stops his own matters while he is led.

### Fix after stage 31: two names used twice (found by the enemies thread)
- `C.APART` (shares of trades, and metres between villages) and `C.GIFT` (pieces laid in the temple, and spread of talents) were each written twice, and the later one won. So `leaves` never held anyone back for having enough of a trade, and a gift by hand to the temple counted .35 instead of 6. Now `LEAVE` and `TALENT`. The rise in sowing by farmers noted in stage 28 came from other changes (fields, `BREAD`, the ruler and the smith's shop), not from this comparison.
- The rule as first meant (farming left to farmers below .33) starves them: 34.3 against 41.5 people at year 6 on 8 lands (61, 64, 70, 78, 83, 91, 97, 103), 55 deaths by hunger against 25. The enemies page saw no loss on 4 lands; check more there.
- Now `LEAVE` is 0 for farm, herd and fish: food is open to all; building, smithing, stone and guarding are left to their people. Year 14, same 8 lands: 65.1 against 66.5 people, hunger 55 against 54; building done by builders 48 to 59%, smithing 33 to 38%.

## Stage 32: slower thirst and hunger (the page before is `old/v31`)
Ali led someone and found no time left between drinking and eating. Measured on 8 lands (61, 64, 70, 78, 83, 91, 97, 103), 8 years, grown people; a walk counts for what it ends in:

| | before | now |
|---|---|---|
| `THIRST` / `HUNGER` / `KID_HUNGER` per second | .025 / .0085 / .01 | .009 / .0042 / .005 |
| share of the day drinking / eating and picking / work | 24.5 / 24.2 / 15.5% | 14.0 / 28.9 / 19.1% |
| drinks a day | 4.5 | 2.5 |
| people at year 8 | 47.3 | 52.8 |
| deaths by hunger, all lands | 41 | 17 |
| pieces built (all `builds`) / houses | 57 / 10 | 89 / 14 |
| harvested, sold | 5165, 417 | 6160, 509 |
| levied / wages paid | 243 / 75 | 139 / 25 |

- Someone led to build house after house for 12 minutes (4 lands): 29 to 47% of the time went to the body, now 11 to 18%; 13 to 21 houses, now 25 to 42.
- To the temple and back, led, from water .7 and food .6, 70 to 80 m away (12 people, 3 lands): 5 came back, now 12, all with a book. Water still falls to between 0 and .23 on the way. Villagers left to themselves, given the price: 118 set out and 8 died, now 151 and 5 (all by beasts); about half turn back.
- The mind is the same, so people keep the habit of picking often: they still eat when full. Forbidding that (no eating above .9) halved the harvest, for seeds come from eating, and cost people (43.5 at year 8); a louder call to work (`PULL` 5) cost people too (47.9). Neither is in.
- The levy fell and varies a lot between lands; watch it when shops and rent come in.
- `TURNBACK` .014 to .008: less water is needed for the way back.
- Leading: a tap on the temple is `book`: go there and buy the year's book.
- **World-stopping bug** in `decide` (`work`): a village founded a moment ago has no `w.calls[c]`. Fixed, here and in `old/v31`.
- **To carry it to the enemies page:** the numbers above, `TURNBACK`, `N` guarded in `decide`, `case 'book'` in `lead`, and in the page the first line of `command` and the word for `book` in `DOING`/`FDOING`.

## Stage 33: paths and roads (the page before is `old/v32`)
Ali asked how to get them to build roads. Nobody is made to: `w.wear` counts metres walked on each square metre; from `TROD` 4 on it is a path (up to 20% quicker), grass takes it back in 1.4 to 5 years (`GRASS`). Feet lean a little to where it is trodden (`FEET`). A ruler with coins who finds `ROADMIN` worn metres can go there and pay for paving for a year (`road` in `matter`/`decide`, `T.road`); builders and stone gatherers lay one stone at a time for a coin (`paving`, `roadFor`). Paved (`w.pave`) is 45% quicker and stays.
- 8 lands, 8 years, against stage 32: people 53.9 (52.8), harvest 6045 (6160), 44% of all walking on paths, 12% on stone, 31 times a ruler paid, 130 m² paved a land.
- Two things failed first: with `TROD` 12 and no lean, no paths formed (tracks too scattered); and keeping crops off paths cut the harvest by a third, because farmers wear their own fields. Now sowing turns the path back into soil, and only paving is barred.
- By hand: «طريق» in «إيدك» (3 by 3 m), and `road` for someone led.
- **To carry it to the enemies page:** everything between `/* Paths.` and `const bankSide`, the two places in `mover.step`, `ways` in `step`, `road` in `matter`, `decide`, `drop0` and `lead`, `way` in `workplace` (`build`, `gather`), `paving` at the top of `works`, `p.jobT`; in the page `drawWays` and the words.

## Stage 34: weight, bags, home stores, horses that carry (the page before is `old/v33`)
- Weight (`heft`, `HEAVE`): each thing carried slows the legs, down to half speed. A hunted animal leaves a hide; whoever stands still with one sews a bag (`p.sack`, `SACK` 3 more of each good, .6 of the weight, 5 years), first for themselves, then for family. A horse carries `SADDLE` 6 more; what is over when they get off stays in its saddlebags (`h.hold`).
- Home store (`household`, `h.keep`): at one's own finished house the surplus goes down and the hungry take food; builders and smiths take material from it. Food keeps 4 times longer there. The ruler's hall has none.
- 8 lands, 8 years, against stage 33: people 49.9 (53.9), hunger deaths 13 (16), harvest 5887 (6045), 243 bags sewn (59 as gifts), 2100 things put down at home, 309 meals from it. The weight costs a few people; with `HEAVE` .035 it was 49.1.
- **World-stopping bug** (third of its kind): a ruler who changed village kept a case from the old one, `w.cases[c]` undefined in `matter`. Fixed here and in `old/v28` to `old/v33`. `workplace` now also catches a slip in a ruler's thinking and counts it in `w.did.slips` (text in `w.slip`), so tests see it and the land goes on.
- **To carry it to the enemies page:** from `/* Carrying.` to the end of `household`, `aboard` replaced by `p.mount && p.mount.boat` in three places, `spill` in `ashore` and `riding`, `p.hide` at the kill, the line in `mover.step`, the call in `step`, the guards for `w.cases` and the `try` in `workplace`; in the page the bag on the back.
- **Fix after stage 34** (found by the enemies thread): `KEEPS` was written twice in `C`, so food in a home store never spoiled. The time is now `LARDER`. Names in `C` are now checked for doubles before each stage; there are none.

## Stage 35: shops and rent (the page before is `old/v34`)
- Whoever has sold 6 times from hand to hand (`SELLER`), wants to sell and has wood or stone puts up a stall (`openShop`, a `builds` entry of kind `shop`; `w.shops`), one for every 9 people of the village. The keeper puts surplus there; it sells while they are away, and buys from others at `CUT` .6 of its price. Prices rise 12% with each sale and fall 15% for a day without one.
- What takes people there (`errand`): their own stall, hunger or a missing tool with money for it, and what they wish for (`p.want`, learned) at a price they would give (`p.bid`, learned). The hungry get food for what they have.
- Once a village has a shop, nobody sells from hand to hand on its land (`STREET`).
- Rent (`shops`): 1 to 5 coppers a day to the chest of whoever holds the land; the ruler's own way decides (`ways.rent`, tried out and inherited like the levy). Six days unpaid and it is closed. A dead keeper's family takes over.
- By hand: «محل» (goes to the best seller nearby). Led: `shop` to build, tap a shop to buy (`buy`). Building by touch now takes the nearest free place within 5 m of the tap, for houses too.
- 8 lands, 8 years, against stage 34 (49.9 people): people 53, hunger deaths 19, 51 shops opened, 34 open at the end, 16 closed for rent, 326 sales and 112 purchases from others by shops, 620 coppers rent; 1525 sales from hand to hand, nearly all before the village had a shop or off its land.
- **To carry it to the enemies page:** from the shops comment to the end of `shops` and `errand`, its call in `senseWork` before `workplace`, the call of `shops` in `step`, `shop` and `buy` in `lead`, `shop` in `drop`; in the page the stall, the words and the two counters. Rent goes to whoever holds the land (`w.own`), so a conquered street pays the new ruler.

## Stage 36: marked fields (the page before is `old/v35`)
- Seeds take only in a marked square: somebody's own (`w.plot`, for them and their family) or the village's (`w.field`, village number and one more), where everyone of the village may sow and pick. Nobody assigns the common ones: sowing beside a field widens it (`newField`, `markField`), up to one square for every person (`SHAREOF`); a second field starts at least `FIRSTFIELD` 16 m from the first. A year unsown and the square is wild again (`fallow`). Turned common soil gets better with sowing, like one's own.
- Farmers and whoever has two seeds and is not hungry walk to the nearest free place in a field (`furrow`, in `workplace` and `errand`).
- 8 lands, 8 years:

| | stage 35 | fields, nobody walks to them | fields, first try | now |
|---|---|---|---|---|
| people | 53 | 45 | 50 | 51 |
| deaths by hunger, all lands | 19 | 48 | 36 | 25 |
| harvest | 5986 | 3645 | 5854 | 6255 |

  The first try had one square for 1.4 people, let the half hungry walk off to sow, and common soil improved at .4 of the pace of one's own. The village of land 61 stays small in every version with fields (22 to 30 people, 41 before). One run a land, so small differences are chance.
- Led: `sow` marks a field wherever nobody else's land is.
- **To carry it to the enemies page:** from `/* Fields.` to the end of `furrow`, the first line of `canSow`, `markField` at the sowing, `tend`, `fallow` in `step`, the first line of case 'farm' in `workplace`, the first line of `errand`; in the page the common squares in `drawBorders`, the counter `commons` and the word for the event `field`.

## Stage 37: generations, and a wall round the village (the page before is `old/v36`)
Ali saw neither guards nor a safe place, and asked for births and generations to come faster while a day stays a day.
- Why there were no guards: at year 10, 48 to 52 of 55 to 70 people were children, and a village had 0 to 2 guards. That share is plain arithmetic when a body needs 18 years to grow and a pair has 5 children in 10.
- `AGING` [6, 2, 18]: a body ages 6 times faster than the calendar until 18, then twice (`aging`). `CARRYING` 216 to 144, `REST` 150 to 90; `TEACH` times 6 for children, so that they learn as much. Year 8, 6 to 8 lands: 96 to 100 people instead of 51, 45% children, 7 guards a land instead of 2; year 12: 219 to 246 people, fifth generation, few hunger deaths. `MAXP` 300 is reached about year 14.
- A village's wall (`planFort`, `takeFort`, `forts`): its ruler plans one ring when people were eaten, when the alarm was raised, or when people keep wanting walls (`reasons`; the learned wish `wall` counts as a voice in a village with a ruler, and no longer drops a lone piece). It goes round the heart of the village on one bank, follows the river, has up to 4 gates where feet go and a tower every 9 pieces. Standing walls are used, walls made by hand are never pulled down and the ring bends to pass through them where they stand on the same bank.
- `fortJob`, `layOne`: half of the builders and guards, gatherers, and whoever wants a wall lay it for a copper, a fruit, or in place of the levy.
- People pass by the gates (`byGate`), or climb over in `OVER` 9 s. Beasts have to break it. At night guards stand on towers (`watch`) and throw stones 14 m.
- 8 lands, 1.5 years, 5 beasts sent every day, the ring given: at first as many were eaten as without a wall (36 and 35 on the 7 lands both finished): 21 of 23 looked at had been outside. Now whoever is in the open at dark or at an alarm feels the way in (`senseBed`): 18 on those 7 lands.
- Left alone the first ring is closed between year 4 and year 8 on some lands; most are 80 to 100% by year 8. Without beasts sent, deaths by beasts are the same with and without walls (32 to 34 on 8 lands): there are few to save.
- What stopped it halfway: since stage 36 the errand to sow took 60% of the working day of builders and gatherers. Now a pocketful, then a day off from it (`SOWREST`).
- Speed: above `THRONG` 160 people each thinks every fifth step; `around` gives everyone near one spot one short list of what can be seen. About 26 ms a step for 280 people here, so high speeds slow down in a full land.
- By hand: «سور القرية» in «إيدك» (whole ring at once); a led ruler orders one with `fort`.
- **To carry it to the enemies page:** `aging` in the two places where `years` grows; from `/* Forts.` to the end of `watch`; the calls in `mover.step`, `beasts`, `matter`, `decide`, `crown` (`T.alarm`), `workplace`, `works`, `errand`, `raise`, `senseBed`, `senseWork`, `drowse`, `step`, `order`, `drop0`. Define `w.foes(c, k)`, which `letIn` asks; add people to what `watch` throws at. In the page `makeKeep`, `drawForts`, the branch for `q.ring` where places are drawn, `p.aloft` in the height of a body.

## Stage 38: villages farther apart, and a roof of one's own (the page before is `old/v37`)
- The enemies thread and the coordinator saw a new village founded against its mother, and 14 houses for 94 people. A new village used to form wherever 8 people had lived 18 m away (`AWAY`, now 30).
- Sending off (`settle` in `matter`/`decide`, `sendOff`, `farPlace`, `newVillage`): from `THRONGED` 45 people a ruler picks a place by water, at least `OUTPOST` 36 m from every village and 14 m from any house, and sends 8 to 17 people, young families first, those without a house before others. They walk there together by day (`p.trek`).
- First only the way was felt (as with the way to bed): 16 of 17 went astray in one land, pulled back by food and their old beds. Now they keep walking until they arrive; on 4 lands 116 arrived and none strayed, the rest were still on the way.
- `nest`: whoever is grown and has no house, where beds are short, cuts three pieces of wood and builds a hut. Year 10 on 4 lands: 16 to 28 houses, 80 to 124 beds for 86 to 159 people.
- 8 lands, 8 years, stage 37 against 38: people 96 and 88, hunger deaths 32 and 25, by beasts 33 and 39, houses 14.1 houses 17.9 (37, then 38).
- **Page bug fixed in stage 37:** `drawForts` used `time` without being given it, so the picture froze when a guard on a tower threw a stone (found by the enemies thread). Checks in the browser now include a throw.
- **To carry it to the enemies page:** `newVillage` to `sendOff`, its use in `villages`, `settle` in `matter` and `decide`, the first lines of `senseBed`, the line with `p.trek.go` in `step`, `nest` and its call in `errand`, `p.nest` in `leaves`; in the page `e.sent` and the two words for `settle`.

## Stage 39: walls are solid (the page before is `old/v38`)
Ali: people cross the stone wall. They did. `byGate` only looked at the ring as a circle round its middle, so whoever crossed at a slant, was moved by the river bank, or met a wall that is no ring, walked through; animals and horses were never asked.
- Measured from outside the rules (`cross`: does the line from one step to the next cut a standing piece that is no gate), 4 lands, the ring given at year 1.5 plus a hand-made wall: 387 to 2526 people in 3 years before. Now, in 2 years, all but 2 to 10 a land within one metre of a gate's middle, that is through it; the rest are climbers and children picked up by a parent.
- `wallmap` (made again when a wall changes, `wallCheck` every 5 steps): every standing piece reaches to the middle of the gap to its neighbours, whoever built it. `bars` says whether a step ends nearer than `THICK` to one; `solid` (people) and `fenced` (animals, loose horses, beasts) hold them. Gates are open to people `letIn` allows and to tame animals, shut to wild ones and beasts.
- Whoever pushes for a second gets the shortest way on foot to the other side (`wayTo`, half-metre squares, 30 m each way, never through the river) and walks it (`p.round`, `goRound`). No way at all: a wall of one's own gets a door there after `KNOCK` 6 s (`did.doors`, event `door`). Otherwise climbing after `OVER` 9 s (`p.climb`).
- What failed on the way: sliding along the wall towards the gate made people swing to and fro and die of thirst (6 in one land); following a way while still being held by the wall got them stuck at corners (up to 285 climbs). The way is free of walls by itself, so nothing holds them while on it.
- 8 lands, 8 years, stage 38 against 39: people 88 and 83, hunger deaths 25 and 33, by beasts 39 and 43, thirst 0 and 1, climbs 6 a land. Slightly dearer to live behind a real wall, within what 8 lands can tell.
- A piece with only its foundation (under 2 parts) can still be stepped over. At very high speeds the picture skips steps, so a figure can seem to cut the corner beside a gate.
- Led across the river: a bridge once chosen stays chosen (`V.via`); one led person had swung between two ways for 90 s. 24 of 24 walks in and out arrive on 4 lands.
- **To carry it to the enemies page:** from `/* Walls are solid.` to the end of `fenced`, without `byGate`; `solid` and the line with `p.round` in `mover.step`; `fenced` in `animals` and in the horses' step; the `bars` line in `beasts`; `between` in `ashore` and at boarding; `wallCheck` in `step`; `V.via` in `toward`; `climb`, `round`, `seek`, `noway` in `addPerson`; the constants beside `THICK`. `letIn` with `w.foes` keeps enemies out of the gates: they find no way and climb after 9 s, or break in as that page decides. In the page the branch `q.ring !== undefined || q.gate` and the event `door`.

## Stage 40: a village that stands still, and gifts to one person (the page before is `old/v39`)
Ali gave a village plenty of food and materials and it made nothing of them; and asked to give one person books and skills, "a hidden control over the course of events", and wisdom to a ruler.
- Made again (`poor`): 8 or so of the least skilled people of year 3 set down far away as a village of their own, skills cut to 30%, given 5 trees, 5 rocks, 5 meals and an iron vein every season for 4 years, 8 lands. Before: 2.6 houses, 5.0 house points (hut 1, log house 2, stone 3, with a floor 4), 23 lone pieces of wall. The same as a village that got nothing.
- Why: a village where all had a roof had no reason to build (`needs`); one who did not know a craft could not even try it (`canBetter`); lots are not found where stones lie thick; food from the hand had no seed; small villages spent stone on lone walls.
- Now: `plain` (much stone near, houses that could be better, enough to eat) is a reason to build; one can try up to `TRY` .32 above one's knowledge, the piece may be spoilt (`did.spoilt`) and one learns by it; gatherers with full hands put them to use; `LONE` 16 pieces and only after a death. After: 8.3 houses, 25.6 house points on the same lands. Nobody does their work for them.
- `watching`: who stands by while a better one works learns by it (`SHOW`). Books bought at the temple stay with the buyer and the children, as before.
- `grant(w, p, what, how)`: `skill` (90%, with talent, which is inherited; fades unless practised), `book` (70%, never fades, goes to the children), `lead` (people near may come to follow, `swayed`; teaches faster), `wise`. `g.reached` counts who learned something that goes back to the gift (`passed`, event `pupil`). A builder granted in the standing village: 14 people learned from it, the best builder at 79% instead of 62%, but no more houses than without (25.6 points both): the reason to build did that work, not the gift.
- Wisdom works only through a ruler's decisions (`counsel`, and in `took`, `decide`, `name1`, `matter`): weighs levy, open hand, wages every season by what is lacking, judges kin like others, asks if a thief is hungry, names the able, prefers a gift to force. 8 lands, 5 years, every ruler wise against none: about 20 weighings and 35 judgements a land, but people (63 and 64), hunger deaths (2.1 and 2.3) and backing the same: food is enough in these lands anyway. It should matter more where there is war or hunger.
- The hungry now go and ask a ruler with food and an open hand (`ASKFAR`).
- 8 lands, 8 years, stage 39 against 40: houses 16.7 and 23.8, people 83 and 76, hunger deaths 33 and 31, by beasts 43 and 44, cold 2 and 8.
- **To carry it to the enemies page:** everything between `/* Plenty.` and `needs`, the `build:` line in `needs`, `TRY` in `canBetter` and `better`, the last line of case 'gather', the `LONE` line in `raise`, `meat && !gift` where fruit is picked; `passed` to `swayed` before `attach` and the two calls in it; `counsel` and `deed` before `crown` and the lines with `L.wise`/`K.wise`; in the page `giftWord` to `gifts`, `#give`, `#givebox`, `#give2`, `#giftlist`, the star on the name, events `grant` and `pupil`. For war: ask `p.wise` before a ruler attacks (does he outnumber them, is there food for it, is a gift cheaper?).

## Stage 41: people and villages from the hand (the page before is `old/v40`)
Written by the enemies thread (`enemies/sim.js`, commit aed209c: `newcomer`, `settlers`, `hamlet`; on the page `GROUPS`, `FOLKS`, `handBar`, `welcome`) and brought over without its tables of hate and pacts. «إيدك» now has four groups of buttons.
- 6 lands, a village set down at a random place at year 1.5, independent and under the ruler, 4 years: all 12 still there with a leader, 5 to 24 people (10 at the start), 6 to 14 houses; two ended below 10, by hunger (8 and 12 deaths). In 11 of 12 the leader, also of a village set down as independent, ended up backing the first village's ruler; nothing makes them.

## Stage 42: the bow is found, not given (the page before is `old/v41`)
Ali: "they climb the royal ladder and have nobles, and still have not discovered the arrow".
- `tinker`: whoever is fed, unhurried and has two different things (on them or in the pantry) now and then puts them together one of four ways: `tie`, `bend`, `rub`, `split`. Nearly always nothing comes of it, a piece may be spoilt, and `p.trials` remembers what came to nothing. `FINDS` is the list of what works. We wrote it, and it has one line: wood and hide, bent, is a bow. A new find is a new line there and what it does.
- `gain`: knowledge of an art is 0 to 1 a person, starts at .1 to .22, grows by making. `seeArt`: learned by watching a maker or an archer (`GRASP` seconds), or at home. `secrets`: when the last who knew dies the art is gone (event `artlost`) until found again, or a book at the temple once somebody had reached half.
- `fletch`: a bow of wood and hide, as good as its maker; five arrows from a stick with a head of stone or iron; sold to guards and hunters. `shoot`: at game and beasts, 9 m for a poor bow to twice that; off a tower too. Arrows run out and a bow wears out. No use at arm's length.
- 12 lands, 10 years: found in 9, first in year 2.3, 2.3, 3.0, 3.6, 4.1, 5.1, 5.8, 8.2 and 9.5; not in 3 lands. Lost in two when the only one who knew died, in one of them found again 3.6 years later. Where it spread, 25 to 85 people knew it by year 10; in others only one or two.
- With and without it, 8 lands, 10 years: people 106.6 and 108.4, hunger deaths 32 and 37, by beasts 52 and 56, game 115 and 116 a land. No difference one can tell from 8 lands. At most 131 arrows a land, nearly all at game, 0 to 10 at beasts: few archers are near when a beast comes.
- Tried before: curiosity .3 and no memory of failures: found in 1 of 4 lands in 5 years. Understanding after 22 s of watching: hardly anyone learned it.
- **To carry it to the enemies page:** from `/* Trying things out.` to the end of `secrets`; its calls in `household`, `step`, `watching`, `villages`, `leaves`, `errand`, `workplace`; the constants beside `ARTS`; `bow` in `GIFTS2`; the new fields in `addPerson`. Define `w.marks(p)`: the people `p` would shoot at; `shoot` asks it. In the page `drawShots`, `g.tools.bowBack`, `bowHand`, `quiver`, `bowWord`, the events `invent`, `art`, `finer`, `artlost`.

## Stage 43: people sleep at home (the page before is `old/v42`)
Seen in a picture Ali sent: 50 of 87 asleep outside on an autumn night, with 27 houses.
- Measured in the middle of every night of years 3 to 6 on 8 lands: 27 to 61% of sleepers outside (mean 42), with 1 to 5 beds a head. Not a lack of houses: nearly all had a bed. They only felt the way and lay down on it, half of them within 8 m of the bed; most of the rest found it taken.
- `abed` and `homing`: from dusk (`EVENING`) the body walks home by itself, round by a bridge, if the bed is within `ABED` 48 m. Whoever has no bed or finds it full goes for a free place within `LODGE` 30 m: a child to its parents, then family, then neighbours. Guards, the frightened, dry or starving do not. Sleep wins after `NODWAY` 45 s.
- After: 2 to 10% in seven lands. In the eighth 54%, where there were .68 beds a head: 15 houses for 112 people. Houses there are simply too few; not looked into yet. Deaths in 6 years, all lands: 51 before, 43 after.
- Names no longer lie over one another (`nameOut`): the one you follow, rulers, then the nearest. The idea is from the body thread.
- **To carry it to the enemies page:** `abed` and `homing`, their calls in `step` and the condition in `drowse`; `toward` takes where it keeps its way as a last argument; `home` in `addPerson`; the constants beside `HOMING`. In the page `nameOut` and the lines in `frame` that fill `names`.

## Stage 44: clothes (the page before is `old/v43`)
Ali asked how they could come to make clothes. First part: warmth, leather, wool. Dye and what rulers wear come next; armour belongs to the enemies thread.
- The reason: in winter out of doors a body eats up to half more (`COLDFOOD`) and loses health (`CHILL`, as before). A leather coat keeps off up to 55% of it, wool up to 80%, by how well it was made. `p.shiver` is the cold felt lately; whoever shivers tries things out more often.
- Two lines in `FINDS`: hide split with a stone, wool rubbed round a stick. `shear` takes wool from a tame sheep without harm, once in `FLEECE` 200 s. `tailor` clothes oneself, then family, then neighbours who are cold, for coins. Leather lasts about 3 years, wool 2.
- 8 lands, 10 years: leather found in 6 (years 1.5, 2.6, 4.3, 4.8, 5.0, 6.3), lost in one after a year; wool in 2 (6.6, 7.8): it needs somebody who tamed sheep. Most worn at once: 41 of 96. The bow in 5 of these 8.
- Against stage 43 on the same lands: people 100.6 and 112.1, deaths about the same. Winter costs more than it did, and clothes come late and to some, so there are somewhat fewer people.
- **To carry it to the enemies page:** from `/* Clothes.` to the end of `tailor`; the call in `household`, `dress` in `tinker`, the two extra lines of `FINDS`, `wool` in `PUT`, the block with `frost` where food is spent and `warmOf` in `chill`; `dress` in `GIFTS2` and `grant`; the fields in `addPerson`; the constants beside `CLOTHES`. In the page `clothe` and its call in `pose`, `ART`, `HOWTO`. Armour could be another `wearK` with a weight and what it keeps off.

## Stage 45: colour (the page before is `old/v44`)
- A fifth way of trying: `soak`. Wool or hide soaked with fruit comes out red, seeds yellow, iron black, a river shell purple. Shells come up with 8% of the catch (`SHELL`). Only somebody who wears or makes clothes sees anything in it. A dyer knows some of the colours (`p.hues`) and passes on those.
- No colour is reserved. `rarity` is how few wear it now. People warm more to whoever wears a rare one (`regard`, so such a wearer is also likelier to be followed), and it costs more (`DYEPAY`). Rulers and the rich (over 25 coins) want what is rare and change when it gets common (`VAIN`); the rest take the colour most worn round them, a ruler counting four times (`w.fashion`).
- 8 lands, 14 years: dye found in 6 (years 5.6, 6.9, 8.8, 11.5, 12.1, 12.3). In the two where it spread, yellow became the colour of nearly every village; in one of them 4 rulers wore colours. Purple was found in those two, years 10.6 and 12.5, 4 pieces in all; no ruler wore it at the end.
- Clothes stay few: 0 to 44 worn among 134 to 234 people at year 14, and one land found nothing at all. In land 90, 133 people knew leather and 21 wore something: hides are the limit (about 16 animals a year). Hides from slain beasts would be a next step.
- On the page a ruler in a dyed coat also gets a cloak of that colour; that is only a picture.
- **To carry it to the enemies page:** `HUES`, `soak` and the dye lines of `FINDS`; from `/* Colour.` to the end of `dyer`; `colours` in `villages`; `regard` in `attach`; the shell where fish are caught; the condition with `F.hue` in `tinker` and the dye branch in `gain`; the constants beside `DYES`. In the page `DYE`, `HUEW`, `HUEFROM`, the event `hue`, the cloak in `clothe`.

## Stage 46: beast fur
- A slain beast gives a fur and three skins (`PELTS`) to those who fought it (`pelts`): the fur to whoever has fought beasts most, skins to the rest. Whoever can sew leather makes the warmest coat of it (`wearK` 'fur', up to 92% of the cold, about 6 years); it draws eyes like a rare colour and is not dyed.
- 8 lands, 12 years, without and with: 77 and 117 people wearing something, but 61 of the 117 in one land; people 149.9 and 149.1; deaths 69 and 83. No gain in lives one can see.

## Stage 47: wings (the page before both is `old/v45`)
Ali: they still do not use their wings.
- `wings` runs before `mover.step`. Unlearned, people flap now and then (`FLUTTER`): with a beast near, before a river, children at play. Mostly nothing comes of it; the chance grows with each try (`TAKEOFF`). Once lifted they can do it again, and get better. Whoever has seen `SAWFLY` 3 flights within 18 m gets it (a parent's counts twice).
- When to fly is each one's own: `p.wv` holds how it turned out for `flee`, `cross` and `play`, and moves by a third towards each new outcome (`landed`); whoever learns by watching starts from the teacher's.
- Limits, all ours: 2 to 9 s aloft, 1 to 3.2 m high, breath back in 40 s, food; not with more than `FLYLOAD` 3 in weight (fleeing, wood and stone are dropped), a child, a mount, in a storm, stiff with cold. Walls are never flown over (`solid` still holds them); beasts cannot bite above .9 m.
- 8 lands, 8 years, without and with: every land learned it, first in years .4 to 1.8, and by year 8 81 to 98% could fly. River crossings 2393 and 6437, 3082 of 4522 flights at a river ended dry on the other side. 67 of 69 flights from a beast got away. People 80.1 and 77.8, deaths 46 and 50, by beasts 24 and 21, bridges 10 and 13: no difference one can tell from 8 lands.
- A bug on the way: sleepers all share one `DREAM` object; writing speed into it sent every sleeper into the snow. Never write to `a` for somebody asleep.
- Led by hand: button «طير» (`Life.flap`); gift «سر الطيران».
- **To carry both to the enemies page:** `pelts` and its call in `beasts`, the fur part of `tailor`, `dress` with `fur`; from `/* Wings.` to the end of `flap`; the call before `mover.step`; `p.fly` in `mover.step` (speed, `dryfoot`), `treadOn`, `drowse`; the two conditions in `beasts`; `fly` left out of `seeArt` and of the yearly book; the fields in `addPerson`; the constants beside `WINGS`. In the page the lines with `p.fly` and `b.air` in `pose`, `flap`, `NOFLY`. For war: let blows from the ground miss whoever is above .9 m, and let archers aim at them.
