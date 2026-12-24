/* أرض الثلج — عالم العيشة، المرحلة 12: سوق وعملات ومعادن، سمك، وكتب.
   World + needs + brain + evolution. No drawing here: runs in the page, in a worker and in node.
   What is programmed: the land, what the body needs, what hands and mouth can do.
   What is learned: when to walk, where to, when to drink, pick and eat. */
(function (root) {
'use strict';
const C = {
  LAND: 72, WALL: 86,            // m: green land, then snow, then the ice wall
  RIVER_W: 1.5,                  // half width
  TREES: 92, FRUIT: 4, REGROW: 12, // fruit per tree, seconds for one to grow back
  DT: 0.1, ROUND: 480,           // s
  VMAX: 3, TURN: 3.2,
  SIGHT: 22, EYES: 7, FOV: Math.PI * 4 / 3,
  THIRST: .009, HUNGER: .0042, PULL: 3, WORK: 0.4, // per second (.025 and .0085 up to stage 31: over half the waking day went on drinking and eating); PULL: how loudly one's own work calls when the body is well; WORK = extra cost at full speed
  DRINK: 0.3, FRUIT_FOOD: 0.25, CARRY: 4, REACH: 1.7,
  DRY: .019, STARVE: .012, SNOW: 0.05, WET: 0.012, HEAL: .03,
  YEAR: 288, ADULT: 18, REACHES: 5, FERTILE: 50, OLD: [68, 90], // seconds in a year; ages in years
  CARRYING: 216, REST: 150, KID_HUNGER: .005, NEAR: 2, MAXP: 300, KIN: true,
  MUT: 0.2, // births inside the land: at 1 the children's minds slowly broke and every family died out (see NOTES)
  FARM: true, SEEDS: 3, SOW: 1.5, CROP: 3, RIPEN: 55, DRYLAND: 4, WETLAND: 7, SPACE: 1.6, ROT: 60, KIDPICK: 3, MAXC: 600, // seconds, fruit per crop, metres
  BEASTS: true, HIT: true, FIRST: 180, EVERY: 180, PACK: 20, BSPEED: 2.7, BITE: 0.35, BREACH: 1.3, BHEAL: 1, // one beast per PACK people, each wave
  HITPOW: 0.09, HREACH: 2.2, STAY: 40, FEAST: 8, KILLS: 2, THINK: 3, // everyone thinks every second step, in turns
  TOOLS: true, ROCKS: 20, QUARRY: 5, QUARRYSTONE: 90, SEEP: 5, GATHER: 1, MAKE: 2.5, LOAD: 3, // loose rocks, quarries that never go away, stone in a quarry and seconds for a piece to come back; seconds to pick up wood or stone and to make a tool; how many of each fit in the hands
  SPEARPOW: 4, SPEARREACH: 3.4, SPEARLIFE: 25, HOESOW: 0.5, HOECROP: 5, HOELIFE: 25, // spear: seconds of hitting; hoe: plantings
  WOOD: 8, REGROWTREE: 600, STONE: 60, NEWROCK: 1000, // pieces in a tree before it falls, seconds for a stump to be a tree again, pieces in a rock before it is gone, seconds before the frost lifts a new one somewhere else
  ONE: false, PEOPLES: 2, START: 16, // (this experiment) how many peoples, how many people each begins with, each with its own first village and ruler. ONE: one people, one first village; whoever leaves it to found another stays under the same ruler until they choose otherwise
  RANKS: [[1, 0], [1, 35], [2, 60], [3, 120], [5, 220]], // villages and people a ruler must have for each rank: village head, chief, king, great king, emperor
  LANDS: true, SQUARE: 4, CLAIM: .012, FORGET: .0016, WARY: .6, TEND: .05, SOIL: .5, PLOTS: 26, // land is held in squares of so many metres; how fast a guard's round makes a square theirs, how fast it is lost when nobody walks it (a second); how much farther a beast thinks someone on guarded land is; how much better soil grows for each sowing by the one who holds it, and the most; how far from the village a ruler gives out fields
  CROWN: true, PAYNEAR: 5, WAGE: [2, 2], TRYOUT: 288, PASSON: .3, SUMMON: 34, PAID: .5, // the ruler's chest: how near one pays or is paid; what a full wage is a day, in fruit and in copper; how long a ruler tries a way of ruling before judging it; what part of a noble's chest goes on to their king each year; how near a beast must be to the village for the ruler's call; how much a wage draws people to stand guard
  STEPS: true, TIER: { need: [3, 7, 16, 28], beds: [2, 4, 6, 10], stand: [.45, 1, 2.2, 3.5], skill: [0, .3, .58, .78] }, BEAMS: 2, LANE: 7.5, PLAN: 20, // a hut, a log house, a stone house, one with an upper floor: pieces, how many it shelters, how long it lasts, how well its builder must know the craft; iron in the last; metres between houses in a village with an order, and how far from its middle the order goes
  LORE: true, LEARNT: 1440, LOST: 5760, SCHOOL: 8, TOLD: 1, WISE: { crop: .3, arms: .5, tools: 1 }, // what a village knows: seconds until it holds what its masters can, and until it is lost without them; what a school costs a year at most; how much faster one learns where much is known; what knowing gives crops, spears and how long tools last
  CREED: true, SEESIGN: 18, MOVED: .22, FORGIVE: 864, SHARED: .012, SPLIT: .5, // how far a sign is seen, how much it moves one, seconds until it wears off, how fast neighbours come to believe alike, how much a different belief from the king's draws a village away
  SHOP: true, STOCK: 4, // while a village has a smith others leave tools to them; how many of each a smith keeps ready
  BREAK: true, RISE: .2, AFAR: 90, // nobles can break away, and take their village's land with them; how much more they must be drawn to it than held back; how far a ruler goes to a village of theirs
  REALM: true, CORE: 13, YARD: 6.5, HOMES: 42, ROUNDS: 1, STONES: [2, 40], OCCUPY: .12, HEART: 6, MARCHHUNGER: 1.6, RATION: 2, // (how near a living village's middle land cannot be taken; how much hungrier a soldier gets off his own land; fruit the chest gives each who marches)
  // land once taken stays taken: how far it reaches when a village is founded, round each house its people finish, and how far from the village a house still counts; how much slower a guard's rounds push the border out than they keep it; what border stones cost the chest, and one more for every so many squares held; how fast an army on another's land takes it
  LOADS: true, WEIGH: { carry: .5, wood: 1, stone: 1.4, iron: 1.4, earth: 1.2 }, HEAVE: .022, SACK: 3, SACKLAST: 1440, SADDLE: 6, SEWING: 4, PANTRY: 8, LARDER: 4, // what a piece weighs; how much of one's speed each weight takes; what a bag holds more, how long it lasts and how long it takes to sew; what a horse carries; what a house keeps of each good (for each step of building) and how many times longer food keeps there
  ROADS: true, TROD: 4, DEEPEST: 14, GRASS: 1440, WALKON: .2, PAVED: .45, FEET: .5, ROADPAY: 1, ROADMIN: 14, // steps on a square metre until it is a path, the most that counts, seconds for the grass to take the deepest one back; how much faster a path and a paved way are; how strongly feet keep to where it is trodden; coins from the chest for each stone laid; how many worn metres before a ruler thinks of paving
  RULE: true, COURT: 6, LEAVE: { farm: 0, fight: .3, build: .3, gather: .3, herd: 0, smith: .3, fish: 0 }, BREAD: [.75, .6], GROW: 6, ESCORT: 3, VISIT: 11, // LEAVE: the share of what the village asks of a trade below which others leave it to its own people (0 for what gives food: anyone may feed their family). (bread: how much a village always needs farmers, and more when hungry; what a master farmer's sowing gives beyond a beginner's; guards who walk with a ruler; how far a visit is felt)
   TILL: 4, FALLOW: 576, STAKE: .45, MULL: 70, FOCUS: .3, // the ruler's work is thought: from how many grown people on a village can carry one who does not work; how little a trade must be needed for others to leave it to those whose trade it is; how many sowings make a claim; how long a field may lie unsown (seconds); how much a ruler's visit makes a border square theirs; how long they stay with one matter; how much their word calls people to a trade
  LAWS: true, SEEN: 7, OWNSEEN: 9, DREAD: .5, EXAMPLE: .15, REGRET: 576, NEEDY: .3, // taking from someone's field: how far a guard and the owner see it; what a full punishment leaves in the one punished and in those who watch; how long it takes to wear off (seconds); how hungry one is when nothing holds them back
  WILDS: true, MARSH: 13, KEEPS: { grove: { trees: .55, rocks: .18, soil: 1, beast: ['sheep'] }, forest: { trees: 1, rocks: .3, soil: .85, beast: ['deer', 'deer', 'sheep'] }, steppe: { trees: .1, rocks: 1, soil: .55, beast: ['sheep', 'gazelle'] }, marsh: { trees: .22, rocks: .06, soil: 1.25, beast: ['buffalo'] } }, // four kinds of land: how far the marsh reaches from the joined river; how much grows and lies there, how fast crops ripen, what lives there
  KINDS: { sheep: { speed: 1, meat: 1, milk: 1, shy: 1, hp: 1 }, deer: { speed: 1.45, meat: 1.5, milk: .5, shy: 1.6, hp: 1 }, gazelle: { speed: 1.75, meat: 1, milk: .4, shy: 1.9, hp: .7 }, buffalo: { speed: .7, meat: 2.3, milk: 2, shy: .6, hp: 2.6 } }, // against a sheep: how fast it runs, meat, milk when tamed, from how far it flees, how much it stands
  HOUSES: true, NEED: 6, BUILD: 0.8, ROOM: 2.6, REST_IN: 3, MAXH: 120, BEDS: 4, STAND: 3600, // pieces of wood or stone in a house (stone counts double), metres, how many a house shelters, seconds it lasts
  STORMS: true, STORM1: 270, STORM: 450, BLOW: 16, FREEZE: .01, // a snow storm hurts whoever is not in a house; beasts cannot get in either
  HILLS: 14, TALL: [3, 7], WIDE: [6, 10], CLIMB: 1.3, HIGHSIGHT: .07, DIVIDE: .8, // hills, metres; how much a slope slows; further sight per metre up; share of the trees on one bank and of the stone on the other
  RIVERS: [13, 5], MEET: [46, 10], FERTILE_LAND: .8, // the two rivers: half the metres between them and how much that varies; how far south of the middle they meet, and how much that varies; how well the land between them grows without being by the water
  FORD: .35, DEEP: .012, SHALLOW: .6, SKIN: 1, POUR: .5, // speed left in the river, harm per second in its middle, metres of safe edge; water a skin holds, how fast it fills
  PLACES: { well: { need: 6, max: 40, gap: 12, reach: 2.2, last: 2800 }, store: { need: 5, max: 40, gap: 10, reach: 2.2, last: 2800 }, wall: { need: 2, max: 400, gap: 1.7, reach: 1.5, last: 2000 }, bridge: { need: 6, max: 40, gap: 9, reach: 3.2, last: 2800 } },
  STOREFULL: 30, WALLHP: 25, STAKES: .05, TEMPLE: true, GIFTS: 90, GIFT: 6, // seconds between gifts while they are being taught; on the page only a hand gives
  LEARN: { farm: .015, fight: .06, build: .04, gather: .025, herd: .1, smith: .12, fish: .08 }, KNOW: 1.5, // how much one go teaches (fight: a second), and how much skill one head holds in all: nobody is good at everything
  CLANS: true, GRUDGE: 300, // two families, one on each bank; seconds a clan remembers being robbed or beaten
  WORTH: { house: 2, hall: 5, wall: .5, store: 1, well: .5, food: .08 }, // years of life a building left standing counts for when a mind is taught
  MIGHT: [30, 25, 2.2], // how many people above 25, and how many years, make the beasts stronger, and the most; a small people is not hunted harder for being old
  HALLNEED: 24, HALLBEDS: 12, HALLREACH: 7, HALLNEAR: 14, // the leader's house: pieces, how many it shelters, from how far people add to it, how near the village it stands
  DEN: 12, DENOFF: 56, PACK0: 4, PACKMAX: 10, LITTER: 390, CUB: 330, RAID: 315, GUARDED: 7, // the beasts' own land: radius and distance from the middle; how many at first and at most; seconds between births, to grow up, between raids; how near they let anyone come
  HORSES: 9, HORSEMAX: 18, HSPEED: 3.6, RIDE: 2, FOAL: 900, TREATS: 1, APART: 34, // wild ones, most of both kinds, their speed, how much faster a rider is, seconds between foals, fruits before one trusts you; metres between the two first homes
  BONDS: 8, CLOSE: 5, WARM: .0015, // how many people one can be attached to, how near counts as beside, how fast it grows a second (three times as fast for a child)
  BLOCKS: true, TOP: 4, PIT: -2, LAY: .7, STEPUP: 1, WINDFAR: 3, STUCK: 25, CLIMBOUT: 5, // free pieces of a metre: highest pile, deepest pit, seconds to lay or dig one, what a body can climb, how near a windbreak helps, seconds a beast needs to climb out, and a person
  AWAY: 18, HAMLET: 9, SETTLERS: 8, CROWDED: 30, // metres from the old village, how near a house one has to live, and how many people, before they are a village of their own; how many a village must have before part of it can go its own way
  MARKET: true, BIRTHCOIN: 10, DROP: [1, 6], SILVER: .12, BOOK: 100, BOOKSKILL: .7, // coins are counted in copper: ten to a silver, ten silver to a gold; what a slain beast lets fall, how often it is silver, what a book costs and gives
  ORE: { iron: 11, silver: 5, gold: 2 }, VEIN: { iron: 30, silver: 5, gold: 2 }, MINE: 3, ORESHY: 13, IRONLIFE: 3, IRONPOW: 3, IRONCROP: 3, ORETELL: 18, SPARE: .4, PARCHED: .35, SCARED: 14, CRY: 22, DROWSY: [165, 21, 16.5, 27], NOD: .45, DOZE: .75, JOLT: 4, ASLEEP: .55, BRAWN: [1.12, .92, .1], EATS: [1, .88], HEAVY: .85, TALENT: .35, FADE: 0.0004, CALL: .9, HOLDS: .25, TERM: 288, FARWORK: 34, NEARWORK: 12, // deposits, pieces in each (silver and gold never come back), seconds a piece, metres from the river, what iron does for a spear, what an iron hoe adds to a crop, how far a body still feels the way to a vein its village knows, the water it keeps in hand for that; how dry a body is when thirst speaks louder than rest; how near a beast is when the young and those with a baby are seized by fear; how far a frightened child's cry carries; seconds awake until worn out by day and by night, seconds of sleep until fresh under a roof and outside; how drowsy one nods off at rest under a roof, and at rest anywhere; seconds a start keeps one awake; what a sleeper still uses of food and water; strength of men and women on average and how much people differ; what they need to eat; how fast one walks when carrying a child unborn; how much gifts differ, how fast a craft not practised fades, how loud what the village lacks calls, how much a craft one already has holds, seconds between second thoughts; how far one goes for work, and with a baby in the arms
  FISH: 60, SPAWN: 3, HANDFISH: .1, NETFISH: .45, FREACH: 1.8, // fish the river holds, seconds for one more, chance a second to catch one by hand and by net
  MIXED: true, ENDWORTH: 2, // teaching looks at five years of a village with all ages in it, and counts those still alive at the end as worth two more
  WEARY: [60, 12, 28], SLOWED: .1, SLOWHANDS: .3, FAINT: .08, EASY: .35, LIGHT: 70, TURNBACK: .008, // seconds of being up until worn out, seconds of rest under a roof and outside until fresh; what weariness takes from legs and hands; how dry a body is when its hands give up; how much farther a beast thinks someone is for each wall beside them; from how far the temple's light is seen while a book is waiting; how much water a body keeps for each metre of the way back
  DRIFT: .2, // how far a child's mind may differ from its parents'
  COPY: true, WATCH: 8, HEED: .03, // a child watches a grown person this near and grows a little more like them: metres, and how much each look changes
  BOATS: true, HULL: 3, BOATTIME: 6, ROW: 2.4, HOLD: 8, MAXBOATS: 40, BOATLAST: 2800, ONWATER: 2, BOATFISH: 1.6, // wood in a boat, seconds to make one, how much faster than legs it is, what it carries of each good besides what hands do, how many can lie on the rivers, seconds it lasts, how much farther a beast thinks someone in one is, how much easier fishing is
  SOUNDS: true, EAR: 26, // three sounds that mean nothing, and how far one is heard
  DAY: 72, SEASONS: true, NURSE: 3, ROTS: 70, CHILL: 0.005, TEACH: .006, // seconds in a day (four days, one to a season, make the year of 288 s); a child is carried and fed by the body of whoever carries it until this age; seconds for a carried fruit to go bad (a store keeps it); harm a second on the coldest night outside; how fast a child picks up the trade of a parent it is beside
  PEOPLE: true, FACE: 3.5, BLOW_P: .07, YIELD: .4, TRUCE: 60, LEAD: 3, LEADSHARE: .3, SWORN: 2400, // who is close enough to back or to strike; harm a second; who falls below this gives in; seconds of peace after; how many backers, and which share of the adults, make a leader; seconds before anyone may back somebody else, unless beaten
  ENMITY: 0, HATE_KILL: .34, HATE_HAND: .15, HATE_CHIEF: .5, STRIKE: .16, HOLDOUT: 4, SPEARMAN: 2.2, IRONMAN: 3.2, TEAR: 3, WALLOFF: 1.1, HANDSHY: 20, WARBAND: 10, ARMY: true, RANKED: 5, SHIELD: .75, WALLOFMEN: .5, FEW: 4, MORE: 1.5, MUSTER: [30, 60], CAMPAIGN: 110, BREATH: 200, OBEY: 1e9, BULWARK: [.5, 8], FIELD: 12, SIEGE: 12, REIGN: 2, SPOILS: .5, // war: how near soldiers stand to be in one rank, what a shield lets through, and what is let through with three fellows beside one; how many it takes to bring a village down, how many times its defenders, how near its middle, for how many seconds; years the beaten village obeys; the share of its goods that is taken
  TROOP: 3, ANGER: .3, COOL: .08, THEFT: .1, BEATEN: .12, TAKEN: .02, BORDER: .5, BARTER: .05, WEDDING: .2, ENVOY: .5, PEACE: 2, PACT: 4, TRIBUTE: 8, // how many make an army; between peoples: from how much hate they are enemies; how much of it is forgotten a year; what a theft, a beating, a square of land taken and a year of a long common border add; what a barter and a wedding between them take away; years between two visits to one ruler; years a peace and an alliance hold; what a threat asks for
  // the condition of this experiment: 0 nobody, 1 both villages are enemies, 2 only the first holds the second for one; how much a killing adds to the hate of those who lost someone, how much a hand taken takes away (a leader's more); harm a second of a bare hand; seconds two hands must be held out for it to count; what a spear of stone and of iron does to a person; seconds to tear a piece from a building; metres a wall keeps an enemy off; seconds between two hands; metres
  ANIMALS: true, WILD: 26, NEWWILD: 18, AHP: 0.15, MEAT: 6, SCARE: 2.6, ASPEED: 1.9, MILK: 22, BREED: 400, MAXA: 38 // hunted: meat once; tamed with a fruit: milk for good // pregnancy and rest after birth in seconds
};
// inputs: 7 eyes x (water, fruit, snow), body 9, memory 3, then 7 eyes x (mate or parent, children), family 6
// How big a mind was at each stage: inputs, hidden cells, outputs. New stages only add at the end, so old minds still fit.
// 3 adds seeds, can plant here, wet soil -> plant. 4 adds 7 eyes for beasts, beast in reach, being bitten, adults beside me -> hit.
// 5 adds 7 eyes each for rocks, houses, wild animals, tame animals, then 11 about the hands and the place
//   -> gather, make spear, make hoe, build, hunt, tame.
// 6 adds 7 eyes each for wells, stores, the temple and bridges, then 12 about water carried, slopes and what stands here
//   -> fill the skin, well, store, wall, bridge, put in, take out.
// 7 adds 7 eyes for whoever I back, his two words, my own standing, the grown person in front of me, my skills
//   -> back this person, strike this person, two words that everyone who backs me hears.
// 8 adds 7 eyes for the other clan, then whose store and whose hands these are, and whether they wronged us -> deal.
// 9 adds 7 eyes for horses and 2 about the one in reach, 7 eyes for the people I am attached to, then 5 about them and where I was born, 3 about the beasts' land -> ride.
// 10 adds the ground around the feet (8 neighbours and 2 ahead), shelter from the wind, water beside, earth in the hands, can lay, stuck -> dig, lay a piece, lift a piece.
// 11 adds the clock: hour (2), season (2), warmth, dark, shade or shelter, carrying a small child.
// 13 adds: I am in deep water, how fast I am being hurt, whose hall is waiting for hands, how strong the beasts are.
// 15 adds 7 eyes for boats, one in reach, sitting in one, what is in it, could make one here; three sounds, how loud, and where the loudest comes from
//   -> make a boat, three sounds.
// 14 adds where I last knew water and my own roof to be (which way, how far), how weary, parched and starving I am, the walls beside me, the temple's light.
// 12 adds what the person in front asks for (6) and offers, both purses, 7 eyes each for coins on the ground, ore and fish, then 6 about hands and the book
//   -> what I ask for (6), my bid, sell, make a net, fish, buy the book.
// 17 (this experiment) adds 7 eyes for enemies, then 15 about the one in reach, who hates whom, how many we and they are, their village and what of theirs stands here
//   -> attack (whoever of them is in reach, else what they built), hold out a hand, give in.
// 18 adds the leader's call to war and where he is, whether I am the one calling, whether I am a soldier, how many soldiers stand by me and how many there are, how near a village is to falling, enemy soldiers at our homes, the way home
//   -> call to war (heard only from a leader), be a soldier, the king's order to march, the king's order to flee.
const STAGE = [{ i: 33, h: 12, o: 8 }, { i: 53, h: 16, o: 10 }, { i: 56, h: 18, o: 11 }, { i: 66, h: 20, o: 12 }, { i: 105, h: 28, o: 18 }, { i: 145, h: 34, o: 25 }, { i: 173, h: 40, o: 29 }, { i: 188, h: 44, o: 30 }, { i: 212, h: 48, o: 31 }, { i: 227, h: 52, o: 34 }, { i: 235, h: 54, o: 34 }, { i: 271, h: 60, o: 45 }, { i: 275, h: 64, o: 45 }, { i: 288, h: 72, o: 45 }, { i: 304, h: 80, o: 49 }, { i: 308, h: 80, o: 49 }, { i: 312, h: 80, o: 49 }, { i: 316, h: 80, o: 49 }, { i: 320, h: 80, o: 49 }, { i: 324, h: 80, o: 49 }, { i: 335, h: 80, o: 49 }, { i: 357, h: 80, o: 52 }, { i: 371, h: 80, o: 54 }, { i: 371, h: 80, o: 56 }];
const [N1, N2, N3, N4, N5, N6, N7, N8, N9, N10, N11, N12, N13, N14, N15, N16, N17, N18, N19, N20, N21, N22] = STAGE, { i: NIN, h: NH, o: NOUT } = STAGE[STAGE.length - 1], NMEM = 3;
const NW = NIN * NH + (NH + 1) * NOUT;

function rng(seed) { // mulberry32
  let a = seed >>> 0;
  const r = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  r.n = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.283185307 * r());
  return r;
}
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const wrap = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };

/* ---------- the land ---------- */
function hills(w, r) {
  const N = w.gn, top = []; w.high = new Float32Array(N * N); w.side = r() * 6.283; w.builds = [];
  for (let k = 0; k < 400 && top.length < C.HILLS; k++) { const d = Math.sqrt(r()) * (C.LAND - 6), a = r() * 6.283, x = d * Math.cos(a), y = d * Math.sin(a); if (riverDist(w, x, y) > 9 && !top.some(t => (t.x - x) ** 2 + (t.y - y) ** 2 < 90)) top.push({ x, y, h: C.TALL[0] + r() * (C.TALL[1] - C.TALL[0]), s: C.WIDE[0] + r() * (C.WIDE[1] - C.WIDE[0]) }); }
  const ease = (v, a, b) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = i - C.WALL - 1, y = j - C.WALL - 1; let h = 0; for (const t of top) h += t.h * Math.exp(-((x - t.x) ** 2 + (y - t.y) ** 2) / (t.s * t.s)); w.high[j * N + i] = h * ease(w.grid[j * N + i], C.RIVER_W + 1.5, 10) * (1 - ease(Math.hypot(x, y), C.LAND - 4, C.LAND + 5)); }
  settle(w, r); den(w, r);
  w.temple = null; if (C.TEMPLE) { let best = -1; for (let k = 0; k < 400; k++) { const d = Math.sqrt(r()) * (C.LAND - 9), a = r() * 6.283, x = d * Math.cos(a), y = d * Math.sin(a), q = riverDist(w, x, y), far = Math.min(...w.home.map(h => Math.hypot(h.x - x, h.y - y)), Math.hypot(w.den.x - x, w.den.y - y) * 1.1); if (q > 5 && far > best) { best = far; w.temple = { kind: 'temple', x, y, h: r() * 6.283, food: 0, wood: 0, stone: 0, tool: 0 }; } } } // ready from the start, far from both villages
  w.nextG = C.GIFTS * r();
}
const height = (w, x, y) => on2(w, w.high, x, y);
// which land a place is on: trees like the one between the rivers, stone the two outside, so each has something the other lacks
const bank = (w, x, y) => w.reg[cell(w, x, y)];
const LANDSKIND = ['grove', 'forest', 'steppe', 'marsh'], wildAt = (w, x, y) => w.bio ? LANDSKIND[w.bio[clamp(Math.round(y) + C.WALL + 1, 0, w.gn - 1) * w.gn + clamp(Math.round(x) + C.WALL + 1, 0, w.gn - 1)]] : 'grove';
const allowed = (w, r, x, y, side) => w.bio ? r() < C.KEEPS[wildAt(w, x, y)][side ? 'trees' : 'rocks'] : r() < ((bank(w, x, y) === 1) === side ? C.DIVIDE : 1 - C.DIVIDE);
function addRock(w, r) {
  for (let k = 0; k < 600; k++) {
    const d = Math.sqrt(r()) * (C.LAND - 4), a = r() * 6.283, x = d * Math.cos(a), y = d * Math.sin(a);
    if (inDen(w, x, y, 1) || riverDist(w, x, y) < C.RIVER_W + 2 || w.trees.some(t => (t.x - x) ** 2 + (t.y - y) ** 2 < 9) || w.rocks.some(t => (t.x - x) ** 2 + (t.y - y) ** 2 < 120) || (w.temple && (w.temple.x - x) ** 2 + (w.temple.y - y) ** 2 < 30) || !allowed(w, r, x, y, false)) continue;
    w.rocks.push({ x, y, stone: C.STONE, size: .8 + r() * .5 }); return true;
  }
  return false;
}
function makeWorld(seed) {
  const r = rng(seed), ang = Math.PI / 2 + (r() - .5) * .5, off = (r() - .5) * 12, p1 = r() * 6.283, p2 = r() * 6.283, p3 = r() * 6.283, a1 = 2 + r() * 2.5, a2 = 1 + r() * 1.2, wide = C.RIVERS[0] + r() * C.RIVERS[1], meet = C.MEET[0] + r() * C.MEET[1];
  const ca = Math.cos(ang), sa = Math.sin(ang), at = (s, o) => ({ x: ca * s - sa * o, y: sa * s + ca * o }), mid = s => off + a1 * Math.sin(s * .07 + p1), east = [], west = []; // two rivers come out of the ice in the north, and meet in the south
  const gap = s => { const u = clamp((meet - s) / 46, 0, 1); return s >= meet ? 0 : (wide + a2 * 1.4 * Math.sin(s * .13 + p2)) * Math.sin(u * Math.PI / 2) ** .8; };
  for (let s = -C.WALL; s <= C.WALL; s += 1) { const m = mid(s) + a2 * Math.sin(s * .23 + p3) * (s > meet ? 1 : .5), g = gap(s); west.push(at(s, m + g)); if (s <= meet + 1) east.push(at(s, m - g)); }
  const rivers = [west, east], river = west.concat(east);
  const w = { seed, river, rivers, trees: [], crops: [], beasts: [], nextB: C.FIRST, came: 0, slain: 0, eatenBy: 0, sown: 0, farmed: 0, eaten: 0, t: 0, people: [], deaths: [], births: 0, weddings: 0, events: [], ids: 0 };
  const N = C.WALL * 2 + 3; w.gn = N; w.grid = new Float32Array(N * N); w.reg = new Uint8Array(N * N); // distance to the river's middle
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    let m = 1e9; const x = i - C.WALL - 1, y = j - C.WALL - 1;
    for (const p of river) { const d = (p.x - x) ** 2 + (p.y - y) ** 2; if (d < m) m = d; }
    w.grid[j * N + i] = Math.sqrt(m); { const s = ca * x + sa * y, o = ca * y - sa * x, m = mid(s) + a2 * Math.sin(s * .23 + p3) * (s > meet ? 1 : .5), g = gap(s); w.reg[j * N + i] = o > m + g ? 2 : s < meet && o > m - g ? 1 : 0; } // which land: beyond the one river, between the two, beyond the other
  }
  if (C.WILDS) { const flip = r() < .5 ? 2 : 0; w.bio = new Uint8Array(N * N); for (let k = 0; k < N * N; k++) { const x = k % N - C.WALL - 1, y = (k / N | 0) - C.WALL - 1, s = ca * x + sa * y; w.bio[k] = s > meet - 6 && w.grid[k] < C.MARSH + 3 * Math.sin(s * .4 + p1) ? 3 : w.reg[k] === 1 ? 0 : w.reg[k] === flip ? 1 : 2; } } // the south where the rivers have met is marsh; of the two outer lands one is forest and the other stony steppe
  hills(w, r);
  w.seen = river.filter((p, i) => i % 2 === 0 && Math.hypot(p.x, p.y) < C.LAND + 3);
  for (let k = 0; k < 4000 && w.trees.length < C.TREES; k++) {
    const d = Math.sqrt(r()) * (C.LAND - 2.5), a = r() * 6.283, x = d * Math.cos(a), y = d * Math.sin(a);
    if (inDen(w, x, y, 1) || riverDist(w, x, y) < C.RIVER_W + 1.8) continue;
    if (w.trees.some(t => (t.x - x) ** 2 + (t.y - y) ** 2 < 14) || (w.temple && (w.temple.x - x) ** 2 + (w.temple.y - y) ** 2 < 30) || !allowed(w, r, x, y, true)) continue;
    w.trees.push({ x, y, wood: C.WOOD, up: 1, fruit: C.FRUIT, grow: r() * C.REGROW, size: .85 + r() * .4 });
  }
  w.rocks = []; for (let i = 0; i < C.QUARRY; i++) if (addRock(w, r)) Object.assign(w.rocks[w.rocks.length - 1], { quarry: true, stone: C.QUARRYSTONE, size: 1.7, seep: 0 });
  while (w.rocks.length < C.ROCKS + C.QUARRY && addRock(w, r));
  w.frost = 0;
  w.houses = []; w.animals = []; w.storm = 0; w.nextS = C.STORM1; w.nextA = 0; w.n = 0; w.r = r;
  { const K = C.ONE ? 1 : C.PEOPLES, z = v => Array(K).fill(v), sq2 = f => z(0).map((_, a) => z(0).map((_, b) => a === b ? 0 : f(a, b))); w.hate = sq2((a, b) => C.ENMITY === 1 || C.ENMITY === 2 && a === 0 ? 1 : 0); w.calm = sq2(() => 0); w.pact = sq2(() => 0); w.foes = sq2(() => false); w.toll = z(0); w.war = { killed: 0, yielded: 0, torn: 0, hands: 0, peaces: 0, wars: 0, looted: 0 }; w.why = {}; w.slain2 = z(0); w.call = z(0); w.camp = z(null); w.crowns = 0; w.siege = z(0); w.over = z(null); w.army = z(0); w.raided = z(0); w.falls = 0; }
  w.hands = {}; w.felled = 0; { const e = v => Array(C.ONE ? 1 : C.PEOPLES).fill(v); w.leads = e(null); w.halls = e(null); w.wrong = e(0); } w.horses = []; w.lay = new Int8Array(w.gn * w.gn); w.kind = new Uint8Array(w.gn * w.gn); w.wet = new Uint8Array(w.gn * w.gn); w.laid = 0; w.shape = 0; w.nextRaid = C.FIRST; w.nextCub = C.LITTER; w.raids = 0; w.nextRaid = C.FIRST; { const G = w.lg = Math.ceil(2 * C.LAND / C.SQUARE); w.own = new Int16Array(G * G).fill(-1); w.hold = new Float32Array(G * G); w.soil = new Float32Array(G * G); w.plot = new Array(G * G).fill(null); w.landV = 0; w.area = []; } w.wear = new Float32Array(w.gn * w.gn); w.pave = new Uint8Array(w.gn * w.gn); w.paved = 0; clock(w); w.coins = []; w.boats = []; w.ore = []; w.fish = []; w.sales = []; w.minted = 0; w.sunk = 0; w.nextFish = 0; w.book = TRADES[r() * TRADES.length | 0]; w.nextBook = C.YEAR; lodes(w, r); for (let i = 0; i < C.FISH; i++) spawn(w); w.did = { sold: 0, soldOut: 0, spent: 0, mined: 0, iron: 0, precious: 0, fished: 0, netted: 0, nets: 0, books: 0, rotted: 0, adopted: 0, taught: 0, left: 0, dug: 0, laid: 0, lifted: 0, breeze: 0, canal: 0, trapped: 0, ford: 0, cubs: 0, broke: 0, rode: 0, foals: 0, stood: 0, stoodOwn: 0, gaveOwn: 0, gaveAll: 0, hadOwn: 0, hadAll: 0, home: 0, grownT: 0, traded: 0, abroad: 0, stolen: 0, clash: 0, mixed: 0, backed: 0, fights: 0, leaders: 0, ruled: 0, copied: 0, slept: 0, boats: 0, rowed: 0, sailed: 0, well: 0, store: 0, wall: 0, bridge: 0, filled: 0, sipped: 0, stored: 0, unstored: 0, offered: 0, blessed: 0, crossed: 0, spear: 0, hoe: 0, house: 0, hunted: 0, tamed: 0, milk: 0, meat: 0 };
  if (C.ANIMALS) for (let i = 0; i < C.WILD; i++) { const a = r() * 6.283, d = 10 + r() * (C.LAND - 13); addAnimal(w, d * Math.cos(a), d * Math.sin(a)); }
  if (C.BEASTS) for (let i = 0; i < C.PACK0; i++) addBeast(w, 1);
  for (let i = 0; i < C.HORSES; i++) { let x, y; do { const a = r() * 6.283, d = Math.sqrt(r()) * (C.LAND - 6); x = d * Math.cos(a); y = d * Math.sin(a); } while (inDen(w, x, y, 3)); addHorse(w, x, y); }
  return w;
}
function addHorse(w, x, y) { const h = { horse: true, x, y, h: w.r() * 6.283, v: 0, tame: false, trust: 0, rider: null, tired: 0, turn: 0, go: 0, want: 0, age: 100, breed: 0, id: w.ids3 = (w.ids3 || 0) + 1 }; w.horses.push(h); return h; }
function addBeast(w, size, at) { const a = w.r() * 6.283, d = Math.sqrt(w.r()) * w.den.r * .8, b = { id: w.came++, x: at ? at.x : w.den.x + Math.cos(a) * d, y: at ? at.y : w.den.y + Math.sin(a) * d, h: a, v: 0, hp: C.BHEAL * size, size, t: 0, feast: 0, kills: 0, raid: false, prey: null, turn: 0, want: a }; w.beasts.push(b); return b; }
function addAnimal(w, x, y) { const a = { animal: true, crop: true, x, y, h: w.r() * 6.283, v: 0, hp: C.AHP, tame: false, fruit: 0, milk: 0, breed: 0, turn: 0, age: 0, tired: 0, kind: 'sheep', land: undefined }; if (w.bio) { const L = wildAt(w, x, y), B = C.KEEPS[L].beast; a.kind = B[w.r() * B.length | 0]; a.land = L; a.hp *= C.KINDS[a.kind].hp; } w.animals.push(a); return a; }
const riverDist = (w, x, y) => on2(w, w.grid, x, y);
function on2(w, g, x, y) { // a value between four corners of a grid
  const N = w.gn, fx = clamp(x + C.WALL + 1, 0, N - 1.001), fy = clamp(y + C.WALL + 1, 0, N - 1.001), i = fx | 0, j = fy | 0, u = fx - i, v = fy - j, k = j * N + i;
  return (g[k] * (1 - u) + g[k + 1] * u) * (1 - v) + (g[k + N] * (1 - u) + g[k + N + 1] * u) * v;
}

/* ---------- people ---------- */
// gene = { sex:0 male|1 female, w:Float32Array(NW), look:{skin,hair,cloth,tall} }
const clanOf = i => C.ONE ? 0 : (i >> 1) % C.PEOPLES; // five men and five women in each village: with five in all, far from the others, a village ran out of partners who are not kin
function den(w, r) { let best = -1; for (let k = 0; k < 60; k++) { const a = r() * 6.283, x = Math.cos(a) * C.DENOFF, y = Math.sin(a) * C.DENOFF, far = Math.min(...w.home.map(h => Math.hypot(h.x - x, h.y - y))) + (riverDist(w, x, y) > 9 ? 40 : 0); if (far > best) { best = far; w.den = { x, y, r: C.DEN }; } } }
const inDen = (w, x, y, more = 0) => (w.den.x - x) ** 2 + (w.den.y - y) ** 2 < (w.den.r + more) ** 2;
const nearRiver = (w, x, y) => { const d = w.rivers.map(R => R.reduce((m, p) => Math.min(m, (p.x - x) ** 2 + (p.y - y) ** 2), 1e9)); return d[1] < d[0]; };
function settle(w, r) { // where each clan starts: its own river, not far from the water
  if (C.ONE) { let x = 0, y = 0; for (let k = 0; k < 900; k++) { const d = Math.sqrt(r()) * 34, a = r() * 6.283; x = d * Math.cos(a); y = d * Math.sin(a); const q = riverDist(w, x, y); if (q > 5 && q < 11 && bank(w, x, y) === 1) break; } w.home = [{ x, y, side: bank(w, x, y), born: 0 }]; return; }
  let best = -1e9; for (let t = 0; t < 40 && best < -6; t++) { const two = Array(C.PEOPLES).fill(0).map((_, c) => { let x = 0, y = 0; for (let k = 0; k < 900; k++) { const d = Math.sqrt(r()) * 48, a = r() * 6.283; x = d * Math.cos(a); y = d * Math.sin(a); const q = riverDist(w, x, y); if (q > 5 && q < 11 && x * x + y * y < 2300 && (c > 1 || c === (nearRiver(w, x, y) ? 1 : 0))) break; } return { x, y }; }), far = Math.min(...two.flatMap((a, i) => two.slice(0, i).map(b => Math.hypot(a.x - b.x, a.y - b.y)))); const fit = -Math.abs(far - C.APART - 6); if (fit > best) { best = fit; w.home = two; two.forEach((h, c) => { h.side = bank(w, h.x, h.y); h.born = 0; h.folk = c; }); } } }
function addPerson(w, gene, mom, dad) {
  const r = w.r, clan = mom ? mom.clan : clanOf(w.ids); let x, y, k = 0;
  if (mom) { x = mom.x + (r() - .5); y = mom.y + (r() - .5); }
  else do { const o = C.CLANS ? w.home[clan] : { x: 0, y: 0 }, d = Math.sqrt(r()) * (C.CLANS ? 5 : 18), a = r() * 6.283; x = o.x + d * Math.cos(a); y = o.y + d * Math.sin(a); } while (riverDist(w, x, y) < C.RIVER_W + 1 && ++k < 200);
  if (!mom) w.minted += C.BIRTHCOIN; const p = { id: w.ids++, clan, quit: 0, breath: 0, soldier: false, ranks: 0, callT: 0, wins: 0, foeman: null, gate: null, harm: 0, tearT: 0, slayer: null, shook: 0, heldT: 0, felledN: 0, baby: undefined, top: undefined, rot: undefined, shade: undefined, up: undefined, rd: undefined, near: undefined, cold: undefined, kid: undefined, mate: undefined, wetland: undefined, spot: undefined, foe: undefined, rock: undefined, site: undefined, full: undefined, game: undefined, pet: undefined, trunk: undefined, well: undefined, box: undefined, shrine: undefined, site2: undefined, slope: undefined, face: undefined, home2: undefined, a: undefined, court: undefined, dryfoot: undefined, hitting: undefined, wantDeal: undefined, sworn: undefined, act2: undefined, sd: undefined, brawl: undefined, doing: undefined, pain: undefined, duty: undefined, raising: undefined, pieces: undefined, sipped: undefined, last: undefined, foeP: undefined, widowOf: undefined, roseBy: undefined, hitB: undefined, hits: undefined, bit: undefined, since: undefined, rose: undefined, rode: undefined, gaveUp: undefined, lostTo: undefined, from: undefined, carer: undefined, jam: undefined, lx: undefined, ly: undefined, bite: undefined, lode: undefined, fishing: undefined, fishN: undefined, wareSteel: undefined, part: mom ? (mom.part + dad.part) / 2 : Math.min(1, clan), traded: 0, bonds: [], bx: x, by: y, mount: null, steed: null, mom: mom || null, dad: dad || null, line: mom ? Math.max(mom.line, dad.line) + 1 : 1, kids: [], spouse: null, preg: 0, rest: 0, unborn: null, fed: 0, gave: 0, seeds: 0, skin: 0, coins: mom ? 0 : C.BIRTHCOIN, iron: 0, net: 0, ware: { spear: 0, hoe: 0 }, steel: { spear: false, hoe: false }, want: -1, bid: 0, book: null, bought: 0, soldN: 0, earth: 0, lee: 0, pool: false, front: 0, boss: null, was: null, how: '', back: 0, words: [0, 0], truce: 0, struck: 0, skill: { farm: 0, fight: 0, build: 0, gather: 0, herd: 0, smith: 0, fish: 0 }, wood: 0, stone: 0, spear: 0, hoe: 0, workT: 0, inside: null, tired: 0, asleep: false, sleepy: w.r() * .3, jolt: 0, homeward: undefined, brawn: 1, gift: null, craft: null, job: null, think2: 0, field: null, lot: null, lot2: undefined, beat: null, beatT: 0, due: 0, owed: 0, wages: 0, ways: null, serves: null, tryT: undefined, was2: null, best2: 0, scoreT: 0, guard: 0, say: -1, skiff: null, rowed: undefined, wx: NaN, wy: NaN, bed: null, taught: null, built: 0, hunted: 0, tamed: 0, sowT: 0, sown: 0,
    years: mom ? 0 : C.ADULT + r() * 8, end: C.OLD[0] + r() * (C.OLD[1] - C.OLD[0]), gene, sex: gene.sex, x, y, h: r() * 6.283 - Math.PI, v: 0, water: .7, food: mom ? .5 : .7, health: 1, carry: 0, alive: true, age: 0, cause: '',
    mem: new Float32Array(NMEM), inp: new Float32Array(NIN), hid: new Float32Array(NH), out: new Float32Array(NOUT), pickT: 0, eatT: 0, act: '', drank: 0, picked: 0, ate: 0 }; { const B = C.BRAWN, off = q => q.brawn - B[q.sex]; p.brawn = clamp(B[p.sex] + (mom ? (off(mom) + off(dad)) / 2 : 0) + rnd(w) * B[2] * (mom ? .75 : 1), .6, 1.6); p.world = w; p.faith = mom ? (mom.faith + dad.faith) / 2 : 0; p.crowned = false; p.dread = 0; p.nerve = clamp((mom ? (mom.nerve + dad.nerve) / 2 : .45) + rnd(w) * .2, .08, .95); p.ways = newWays(w.r, mom && dad.ways, mom && mom.ways); p.gift = {}; for (const k in p.skill) p.gift[k] = clamp((mom ? (mom.gift[k] + dad.gift[k]) / 2 : 1) + rnd(w) * C.TALENT * (mom ? .6 : 1), .3, 1.9); }
  w.people.push(p); return p;
}
function look3(inp, o, rel, close) { // spread one seen thing over the two nearest eyes
  const f = (rel / C.FOV + .5) * (C.EYES - 1); if (f <= -1 || f >= C.EYES) return;
  const i = Math.floor(f), u = f - i;
  if (i >= 0) { const v = close * (1 - u); if (v > inp[o + i]) inp[o + i] = v; }
  if (i + 1 < C.EYES) { const v = close * u; if (v > inp[o + i + 1]) inp[o + i + 1] = v; }
}
const tier = h => h.tier || 0, need = h => h.hall !== undefined ? C.HALLNEED : C.STEPS ? C.TIER.need[tier(h)] : C.NEED, whole = h => h.parts >= need(h), beds = h => h.hall !== undefined ? C.HALLBEDS : C.STEPS ? C.TIER.beds[tier(h)] : C.BEDS, lasts = h => C.STAND * (h.wear || 1) * (C.STEPS && h.hall === undefined ? C.TIER.stand[tier(h)] : 1);
/* Building better. A house can be made into a better one by whoever knows how and has what it takes in their hands: logs or stone for a log house, stone for a stone house, stone and iron beams for one with an upper floor. Nobody else can, however much they carry. */
function canBetter(p, h) { if (!C.STEPS || !h || h.hall !== undefined || !whole(h) || tier(h) >= 3) return false; const t = tier(h) + 1; if (p.skill.build < C.TIER.skill[t]) return false; return t === 1 ? p.wood > 0 || p.stone > 0 : t === 3 && (h.iron || 0) < C.BEAMS ? p.iron > 0 || p.stone > 0 && (h.up || 0) + C.BEAMS * 2 < C.TIER.need[3] - C.TIER.need[2] : p.stone > 0; }
function better(w, p, h) { const t = tier(h) + 1; let v = 1; if (t === 3 && p.iron > 0 && (h.iron || 0) < C.BEAMS) { p.iron--; h.iron = (h.iron || 0) + 1; v = 2; } else if (p.stone > 0) { p.stone--; v = t === 1 ? 2 : 1; } else p.wood--; h.up = (h.up || 0) + v; if (h.up >= C.TIER.need[t] - C.TIER.need[t - 1]) { h.tier = t; h.parts = need(h); h.up = 0; h.age = 0; h.by2 = p; w.did['tier' + t] = (w.did['tier' + t] || 0) + 1; w.events.push({ k: 'better', a: p, h, t }); } }
/* Order. In a village whose ruler cares for it (ways.plan) a new house goes to the nearest free place along the lanes, which run along the river; elsewhere everyone builds where they stand. */
function lane(w, p) { const c = p.clan, H = w.home[c], L = w.leads[c]; if (!C.STEPS || !L || !L.alive || !L.ways || L.ways.plan < .4 || (H.x - p.x) ** 2 + (H.y - p.y) ** 2 > C.PLAN ** 2) return null; if (H.turn === undefined) { let m = 1e9, a = 0; for (const R of w.rivers) for (let i = 1; i < R.length - 1; i++) { const d = (R[i].x - H.x) ** 2 + (R[i].y - H.y) ** 2; if (d < m) { m = d; a = Math.atan2(R[i + 1].y - R[i - 1].y, R[i + 1].x - R[i - 1].x); } } H.turn = a; }
  const u = Math.cos(H.turn), v = Math.sin(H.turn), S = C.LANE, dx = p.x - H.x, dy = p.y - H.y, a = Math.round((dx * u + dy * v) / S), b = Math.round((dy * u - dx * v) / S); let best = null, m = 6.5 ** 2; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const x = H.x + ((a + i) * u - (b + j) * v) * S, y = H.y + ((a + i) * v + (b + j) * u) * S, d = (x - p.x) ** 2 + (y - p.y) ** 2; if (d < m && !crowded(w, 'house', x, y) && riverDist(w, x, y) > C.RIVER_W + 2.2) { m = d; best = { x, y, h: H.turn }; } } return best; }
const adult = p => p.years >= C.ADULT;
const kin = (a, b) => a.mom === b || a.dad === b || b.mom === a || b.dad === a || (a.mom && (a.mom === b.mom || a.dad === b.dad));
const couldWed = (a, b) => b.alive && a.sex !== b.sex && adult(a) && adult(b) && (a.spouse === b || (!a.spouse && !b.spouse && !(C.KIN && kin(a, b))));
const hungryKid = q => q.alive && q.years < C.REACHES && q.food < .75;
function sensePeople(w, p) {
  const I = p.inp, S2 = C.SIGHT * C.SIGHT, o = N1.i, grown = adult(p); let md = C.NEAR ** 2, kd = md; p.mate = p.kid = null;
  for (const q of w.live) { if (q === p || !q.alive) continue;
    const m = grown ? couldWed(p, q) : q === p.mom || q === p.dad, c = q.years < C.ADULT; if (!m && !c) continue;
    const dx = q.x - p.x, dy = q.y - p.y, d2 = dx * dx + dy * dy; if (d2 > S2) continue;
    const a = wrap(Math.atan2(dy, dx) - p.h), z = 1 - Math.sqrt(d2) / C.SIGHT, own = q.mom === p || q.dad === p;
    if (m) { look3(I, o, a, z); if (grown && d2 < md) { md = d2; p.mate = q; } }
    if (c) { look3(I, o + C.EYES, a, own ? z : z * .4); if (hungryKid(q) && d2 < kd) { kd = d2; p.kid = q; } } }
  let k = o + 2 * C.EYES;
  I[k++] = p.sex ? 1 : -1; I[k++] = grown ? 1 : 0; I[k++] = p.years / 75; I[k++] = p.preg > 0 ? 1 : 0; I[k++] = p.mate ? 1 : 0; I[k++] = p.kid ? 1 : 0;
}
const TRADES = ['farm', 'fight', 'build', 'herd', 'smith', 'fish'], WANTS = ['carry', 'wood', 'stone', 'iron', 'spear', 'hoe'];
function lodes(w, r) { for (const k of ['iron', 'silver', 'gold']) for (let i = 0; i < C.ORE[k]; i++) for (let t = 0; t < 500; t++) { const d = Math.sqrt(r()) * (C.LAND - 4), a = r() * 6.283, x = d * Math.cos(a), y = d * Math.sin(a); if (riverDist(w, x, y) < C.ORESHY || inDen(w, x, y, 2) || w.ore.some(o => (o.x - x) ** 2 + (o.y - y) ** 2 < 30) || (w.temple && (w.temple.x - x) ** 2 + (w.temple.y - y) ** 2 < 36)) continue; w.ore.push({ kind: k, x, y, left: C.VEIN[k], id: w.ore.length }); break; } }
function spawn(w, at) { const p = at || w.seen[w.r() * w.seen.length | 0]; w.fish.push({ x: p.x, y: p.y, h: w.r() * 6.283, turn: 0, id: w.fid = (w.fid || 0) + 1 }); }
const inWater = (w, x, y) => { const k = cell(w, x, y); return w.lay[k] <= 0 && (w.wet[k] || on2(w, w.grid, x, y) < C.RIVER_W - .15) && Math.hypot(x, y) < C.LAND + 4; };
/* Fish swim where there is water and nowhere else, so whatever closes the water closes it for them too. They come back while some are left. */
function fishes(w, dt) {
  if (w.t > w.nextFish && w.fish.length < C.FISH) { w.nextFish = w.t + C.SPAWN * (1 + 3 * Math.max(0, 1 - w.fish.length / (C.FISH * .5))); spawn(w, w.fish.length > 1 && w.r() < .7 ? w.fish[w.r() * w.fish.length | 0] : null); }
  if (w.n % 2) return; dt *= 2; for (const f of w.fish) { if ((f.turn -= dt) < 0) { f.turn = .6 + w.r() * 2; f.h += (w.r() - .5) * 2.4; } const x = f.x + Math.cos(f.h) * .8 * dt, y = f.y + Math.sin(f.h) * .8 * dt; if (inWater(w, x, y)) { f.x = x; f.y = y; } else f.h += 1.9; }
}
function pay(w, p, n) { p.coins += n; }
function senseMarket(w, p) {
  const I = p.inp, f = p.face, S = C.SIGHT; let k = N11.i; if (f && f.want >= 0) I[k + f.want] = 1; k += 6; I[k++] = f ? f.bid / 20 : 0; I[k++] = Math.min(1.5, Math.log10(1 + p.coins) / 2); I[k++] = f ? Math.min(1.5, Math.log10(1 + f.coins) / 2) : 0;
  const see = (list, reach) => { let best = null, m = reach * reach; for (const q of list) { const dx = q.x - p.x, dy = q.y - p.y, d2 = dx * dx + dy * dy; if (d2 < S * S) look3(I, k, wrap(Math.atan2(dy, dx) - p.h), 1 - Math.sqrt(d2) / S); if (d2 < m) { m = d2; best = q; } } k += C.EYES; return best; };
  see(w.coins, 0); p.lode = see(w.ore, 2.2); p.bite = p.rd < C.RIVER_W + 2 || p.pool ? see(w.fish, C.FREACH) : (k += C.EYES, null);
  I[k++] = p.lode ? (p.lode.kind === 'iron' ? .5 : 1) : 0; I[k++] = p.iron / C.LOAD; I[k++] = p.bite ? 1 : 0; I[k++] = p.net > 0 ? 1 : 0; I[k++] = (p.ware.spear + p.ware.hoe) / 2; I[k++] = p.shrine && w.book && p.coins >= C.BOOK ? 1 : 0;
}
/* Carrying. What one has with one weighs, and slows the legs. A bag sewn from the hide of a hunted animal holds more and sits on the back; a horse carries more still; and every finished house keeps things for those who sleep in it. */
const aboard = p => (p.mount ? p.mount.boat ? C.HOLD : C.LOADS ? C.SADDLE : 0 : 0) + (C.LOADS && p.sack > 0 ? C.SACK : 0);
const heft = p => { let s = 0; for (const g in C.WEIGH) s += (p[g] || 0) * C.WEIGH[g]; return s * (p.sack > 0 ? .6 : 1) * (p.mount ? .25 : 1) / (p.brawn || 1); };
const spill = p => { const over = {}; for (const g of HELD) { const n = Math.max(0, p[g] - (g === 'carry' ? C.CARRY : C.LOAD) - (p.sack > 0 ? C.SACK : 0)); p[g] -= n; over[g] = n; } return over; };
const homeOf = p => { const h = p.bed; return h && whole(h) && h.hall === undefined && (p.inside === h || (h.x - p.x) ** 2 + (h.y - p.y) ** 2 < 7) ? h : null; };
function household(w, p, dt) { // sewing, and what is put down at home and taken from there
  if (p.sack > 0) { p.sack = Math.max(0, p.sack - dt); if (!p.sack) { const o = spill(p); for (const g of HELD) p[g] += o[g]; } }
  if (p.hide > 0 && adult(p) && p.workT <= 0 && !p.asleep && p.v < .4 && p.rd > C.RIVER_W) { let to = p.sack > 0 ? null : p; if (!to) for (const q of w.live) if (q.alive && adult(q) && !(q.sack > 0) && (q === p.spouse || kin(p, q) || q.top === p) && (q.x - p.x) ** 2 + (q.y - p.y) ** 2 < 25) { to = q; break; } if (to) { p.hide--; to.sack = C.SACKLAST; p.workT = C.SEWING * slow(p.skill.smith); p.doing = 'make'; learn(p, 'smith'); w.did.sacks = (w.did.sacks || 0) + 1; if (to !== p) { warm(to, p, .15); w.did.sackGift = (w.did.sackGift || 0) + 1; } w.events.push({ k: 'sack', a: p, b: to }); } }
  if ((w.n + p.id) % 10) return; const h = homeOf(p); if (!h || p.years < C.REACHES || isLed(w, p) && w.led.cmd) return; const K = h.keep = h.keep || { carry: 0, wood: 0, stone: 0, iron: 0 }, top = C.PANTRY * Math.max(1, tier(h)), maker = p.craft === 'build' || p.craft === 'smith' || p.craft === 'gather';
  if (p.food < .55 && p.carry < 1 && K.carry > 0) { K.carry--; p.carry++; p.last = true; w.did.homeAte = (w.did.homeAte || 0) + 1; }
  else if (p.food > .6 && p.carry > 2 && K.carry < top) { p.carry--; K.carry++; w.did.homePut = (w.did.homePut || 0) + 1; }
  if (!maker) for (const g of ['wood', 'stone', 'iron']) if (p[g] > 0 && K[g] < top) { p[g]--; K[g]++; w.did.homePut = (w.did.homePut || 0) + 1; }
  if (maker && (p.craft !== 'gather')) for (const g of ['wood', 'stone', 'iron']) if (K[g] > 0 && p[g] < 1) { K[g]--; p[g]++; w.did.homeTook = (w.did.homeTook || 0) + 1; }
}
const holds = (p, g) => g === 'spear' || g === 'hoe' ? p.ware[g] : p[g], fits = (p, g) => g === 'spear' || g === 'hoe' ? !(p[g] > 0) : p[g] < (g === 'carry' ? C.CARRY : C.LOAD) + aboard(p);
/* Selling: the one who wants says what and for how much; the other looks at the offer and agrees or not. Nobody sets a price. */
function market(w, p, a, dt) {
  const O = p.out; let b = -1, m = 0; for (let i = 0; i < 6; i++) if (O[34 + i] > m && fits(p, WANTS[i])) { m = O[34 + i]; b = i; } p.bid = Math.min(p.coins, Math.max(1, Math.round(1 + 19 * ((O[40] + 1) / 2) ** 2))); p.want = p.coins > 0 ? b : -1;
  const q = p.face; if (a.sell && q && q.alive && q.want >= 0 && q.bid <= q.coins && q.bid > 0 && p.eatT <= 0 && q.eatT <= 0) { const g = WANTS[q.want]; if (holds(p, g) >= 1 && fits(q, g)) {
    if (g === 'spear' || g === 'hoe') { p.ware[g]--; q[g] = 1; q.steel[g] = p.wareSteel; } else { p[g]--; q[g]++; if (g === 'carry') q.last = p.last; }
    q.coins -= q.bid; p.coins += q.bid; p.soldN++; q.bought++; p.eatT = q.eatT = 1; p.act2 = 'deal'; w.did.sold++; w.did.spent += q.bid; if (p.clan !== q.clan) w.did.soldOut++; w.sales.push({ g, n: q.bid, t: w.t }); if (w.sales.length > 400) w.sales.shift(); warm(p, q, .03); warm(q, p, .03); w.events.push({ k: 'sale', a: p, b: q, g, n: q.bid }); } }
  if (w.coins.length) for (let i = w.coins.length; i--;) { const c = w.coins[i]; if ((c.x - p.x) ** 2 + (c.y - p.y) ** 2 < 1.7) { p.coins += c.n; w.coins.splice(i, 1); w.events.push({ k: 'coin', a: p, n: c.n }); } }
  if (a.book && p.shrine && w.book && p.coins >= C.BOOK && !p.book) { p.coins -= C.BOOK; w.sunk += C.BOOK; p.book = { trade: w.book, own: true }; p.skill[w.book] = Math.max(p.skill[w.book], C.BOOKSKILL); w.did.books++; w.events.push({ k: 'book', a: p, what: w.book }); w.book = null; w.nextBook = w.t + C.YEAR; }
  if (p.workT > 0) return;
  if (a.fish && p.bite && w.fish.includes(p.bite)) { let help = 0; for (const z of w.live) if (z !== p && z.fishing > 0 && (z.x - p.x) ** 2 + (z.y - p.y) ** 2 < 36) help++; p.fishing = .6; p.v *= .8; learn(p, 'fish', dt * .3); const net = p.net > 0; if (net) p.net = Math.max(0, p.net - dt / 60);
    if (p.carry < C.CARRY + aboard(p) && w.r() < (net ? C.NETFISH : C.HANDFISH) * (p.mount && p.mount.boat ? C.BOATFISH : 1) * (.6 + 1.8 * p.skill.fish) * (1 + .4 * Math.min(3, help)) * dt) { w.fish.splice(w.fish.indexOf(p.bite), 1); p.bite = null; p.carry++; p.last = true; w.did.fished++; if (net) w.did.netted++; if (!p.fishN) w.events.push({ k: 'fish', a: p, net }); p.fishN = (p.fishN || 0) + 1; } }
  else if (a.net && !p.net && p.wood >= 2) { p.wood -= 2; p.net = 1; p.workT = C.MAKE * 2; p.doing = 'make'; w.did.nets++; w.events.push({ k: 'net', a: p }); }
  else if (a.gather && p.lode && p.lode.left > 0 && (p.lode.kind !== 'iron' || p.iron < C.LOAD)) { const o = p.lode; o.left--; p.workT = C.MINE * slow(p.skill.gather); p.doing = 'mine'; learn(p, 'gather', 2); w.did.mined++; w.events.push({ k: 'mined', a: p, what: o.kind }); if (o.kind === 'iron') { p.iron++; w.did.iron++; } else { const n = o.kind === 'gold' ? 100 : 10; p.coins += n; w.minted += n; w.did.precious++; w.events.push({ k: 'ore', a: p, what: o.kind }); } if (o.left <= 0) { if (o.kind === 'iron') o.back = w.t + C.YEAR * 3; else w.ore.splice(w.ore.indexOf(o), 1); } }
}
const slow = k => 1.45 - 1.1 * k; // how long a piece of work takes a beginner (0) and a master (1)
/* Skills: what you do often you do better, and a head has room for only so much. */
/* Leaving a trade to others. While the village has enough hands in a trade, those of another trade leave it alone; when it is lacking, everyone turns to it again.
   A ruler with a village big enough to carry them leaves all handwork, and lives from the chest. If it is empty and they are hungry they look for food like anyone. */
const ruling = (w, p) => C.RULE && w.leads[p.clan] === p && !!w.grown && w.grown[p.clan] >= C.COURT;
/* What a village knows (w.lore[c]). Its masters' skill gathers in it, stays a while after they die, and whoever learns there learns faster. A ruler can spend the chest on teaching (ways.school) as they can spend it on guards: then it gathers faster and is lost slower.
   Knowing makes better crops, spears and tools, so a village of teachers can stand beside a village of fighters. A new village takes along part of what the old one knew. */
const known = (w, c, k) => C.LORE && w.lore && w.lore[c] ? w.lore[c][k] || 0 : 0;
function lore(w, dt) { w.lore = w.lore || []; for (let c = 0; c < w.home.length; c++) { if (!w.count || !w.count[c]) continue; if (!w.lore[c]) { const f = w.home[c].from; w.lore[c] = {}; for (const k of CRAFTS) w.lore[c][k] = f !== undefined && w.lore[f] ? w.lore[f][k] * .7 : 0; }
    const T = chestOf(w, c), L = w.leads[c], P = w.live.filter(p => p.alive && p.clan === c && adult(p)); if (w.t > (T.schoolT || 0)) { T.schoolT = w.t + C.YEAR; const n = L && L.alive ? Math.round(L.ways.school * C.SCHOOL) : 0, f = Math.min(T.food, n), m = Math.min(T.coins, n - f); T.food -= f; T.coins -= m; T.school = n ? (f + m) / C.SCHOOL : 0; w.did.taught = (w.did.taught || 0) + f + m; }
    const s = T.school || 0; for (const k of CRAFTS) { let a = 0, b = 0; for (const p of P) { const v = p.skill[k]; if (v > a) { b = a; a = v; } else if (v > b) b = v; } const top = .6 * a + .4 * b, l = w.lore[c][k]; w.lore[c][k] = top > l ? l + (top - l) * dt / C.LEARNT * (1 + 3 * s) : l + (top - l) * dt / C.LOST / (1 + 3 * s); } } }
/* What people make of what falls from the sky, storms and beasts. Nobody tells them. Each village reads a sign in its own way (w.reads[c]: does food from nowhere mean care, or a trap?), those who see it are moved, neighbours and parents pass it on, and a new village
   may come to read it otherwise. p.faith runs from fear (-1) to love (1) of the hand. Fear holds back from taking what is another's; love opens the hand; and a village that believes otherwise than its king's has one more reason to leave him. All of it is their own invention: no name or sign of any real faith. */
const SIGNS = { food: .7, tool: .7, tree: .5, rock: .2, iron: .4, silver: .5, gold: .6, coin: .5, well: .7, animal: .5, horse: .5, earth: .1, house: .7, store: .5, wall: .2, bridge: .6, road: .3, beast: -.8, storm: -.5, death: -.4, found: .4 };
const readings = (w, from) => { const o = {}; for (const k in SIGNS) o[k] = clamp((from ? from[k] : SIGNS[k]) + w.r.n() * (from ? .3 : .45), -1, 1); return o; };
function sign(w, k, x, y, hand) { if (!C.CREED || !w.reads) return; let n = 0; for (const p of w.live || []) { if (!p.alive || p.years < 4 || x !== undefined && (p.x - x) ** 2 + (p.y - y) ** 2 > C.SEESIGN ** 2) continue; const R = w.reads[p.clan]; if (!R) continue; p.faith = clamp(p.faith + C.MOVED * (hand ? 1 : .35) * R[k], -1, 1); n++; } if (n && hand) { w.did.signs = (w.did.signs || 0) + 1; const c = (w.live.filter(p => p.alive && (x === undefined || (p.x - x) ** 2 + (p.y - y) ** 2 <= C.SEESIGN ** 2))[0] || {}).clan; if (c !== undefined && w.reads[c]) w.events.push({ k: 'sign', what: k, clan: c, n, v: w.reads[c][k] }); } }
function creed(w, dt) { w.reads = w.reads || []; w.creed = w.creed || []; for (let c = 0; c < w.home.length; c++) if (!w.reads[c]) w.reads[c] = readings(w, w.home[c].from !== undefined ? w.reads[w.home[c].from] : null);
  for (let i = w.seenDeaths || 0; i < w.deaths.length; i++) if (w.deaths[i].cause === 'beast') sign(w, 'death', w.deaths[i].x, w.deaths[i].y); w.seenDeaths = w.deaths.length; if (w.storm > 0 && !w.stormSeen) { if (!w.byHand) sign(w, 'storm'); w.stormSeen = true; } else if (!(w.storm > 0)) w.stormSeen = w.byHand = false;
  const sum = w.home.map(() => [0, 0]); for (const p of w.live) if (p.alive && adult(p)) { sum[p.clan][0] += p.faith; sum[p.clan][1]++; } w.creed = sum.map(([a, n]) => n ? a / n : 0);
  const fade = Math.exp(-dt / C.FORGIVE); for (const p of w.live) { const m = w.creed[p.clan] || 0; p.faith *= fade; p.faith += (m - p.faith) * Math.min(1, C.SHARED * dt * .2); if (!adult(p) && p.mom) { const z = [p.mom, p.dad].filter(q => q.alive); if (z.length) p.faith += (z.reduce((a, q) => a + q.faith, 0) / z.length - p.faith) * .03; } } }
const wares = p => C.SHOP && p.craft === 'smith' ? C.STOCK : 2;
function shop(w) { w.smiths = w.home.map(() => 0); for (const q of w.live) if (q.alive && q.craft === 'smith' && adult(q)) w.smiths[q.clan]++; // who lacks a tool and stands by a smith who has one gets it for what tools go for lately, or for what they have
  for (const q of w.live) { if (!q.alive || q.craft !== 'smith' || q.asleep) continue; for (const p of w.live) { if (p === q || !p.alive || !adult(p) || p.asleep || p.clan !== q.clan || (p.x - q.x) ** 2 + (p.y - q.y) ** 2 > 36) continue; for (const g of ['hoe', 'spear']) { if (p[g] > 0 || q.ware[g] < 1) continue; const L = w.sales.filter(z => z.g === g).slice(-8), n = Math.min(p.coins, Math.max(2, Math.round(L.reduce((a, z) => a + z.n, 0) / (L.length || 1)))), own = kin(p, q) || p.spouse === q; if (n < 1 && !own && p.carry < 1) continue; q.ware[g]--; p[g] = 1; p.steel[g] = !!q.wareSteel; if (!own) { if (n > 0) { p.coins -= n; q.coins += n; w.sales.push({ g, n, t: w.t }); } else { p.carry--; q.carry++; } } w.did.shop = (w.did.shop || 0) + 1; warm(p, q, .06); } } } }
function leaves(w, p, k) { if (!C.RULE || !adult(p) || isLed(w, p)) return false; if (ruling(w, p)) return p.food > .3 || k === 'build' || k === 'smith' || k === 'gather'; if (!p.craft || p.craft === k || p.food < (k === 'farm' ? .5 : .35)) return false; if (k === 'gather' && (p.craft === 'build' || p.craft === 'smith' || !(p.spear > 0) && p.craft === 'fight')) return false; if (C.SHOP && k === 'smith' && w.smiths && w.smiths[p.clan]) return true; const N = w.calls && w.calls[p.clan]; return !!N && N[k] < C.LEAVE[k]; }
function learn(p, k, n = 1) { const D = p.world && p.world.hands; if (D && p.craft && adult(p)) { const h = D[k] = D[k] || [0, 0]; h[1] += n; if (p.craft === k) h[0] += n; if (p.crowned) D.ruler = (D.ruler || 0) + n; } const S = p.skill; S[k] += C.LEARN[k] * n * p.gift[k] * (1 - S[k]) * (p.world ? 1 + C.TOLD * known(p.world, p.clan, k) : 1); const kept = p.book ? p.book.trade : ''; let t = 0; for (const j in S) if (j !== kept) t += S[j]; if (t > C.KNOW) for (const j in S) if (j !== k && j !== kept) S[j] = Math.max(0, S[j] * Math.max(0, 1 - (t - C.KNOW) / (t - (k === kept ? 0 : S[k])))); } // a head holds only so much, but what is in a book of one's own need not be kept in the head
/* Standing: everyone may back one person. Nothing says how to choose: freely, after losing a fight, or the child of the one before.
   A leader is only whoever is backed by enough. What a leader has is two words that his people hear wherever they are. */
const HOW = ['free', 'fight', 'heir'];
function follow(w, p, q, how) { if (p.boss === q || p === q) return; let t = q; for (let i = 0; t && i < 9; i++) { if (t === p) { if (how !== 'fight') return; q.boss = null; break; } t = t.boss; } if (p.boss) p.was = p.boss; p.boss = q; p.how = how; p.sworn = w.t + C.SWORN; w.did.backed++; }
/* Villages are not given. Where people of one village have in fact come to live around a house far from it, that is a new village; if most of them have, the village itself has moved.
   Realms are not given either: when the one who leads a village backs (through whoever he backs) the leader of another, his village is part of that realm. */
/* Land. A square of it belongs to a village because someone keeps it: guards on their rounds most of all, houses and people a little. Nobody there, and it is slowly nobody's again.
   What it is good for: beasts keep off land that is walked and guarded, and the ruler can give a field in it to a farmer, whose soil gets better with every sowing. */
const sq = (w, x, y) => { const i = Math.floor((x + C.LAND) / C.SQUARE), j = Math.floor((y + C.LAND) / C.SQUARE); return i < 0 || j < 0 || i >= w.lg || j >= w.lg ? -1 : j * w.lg + i; };
const mid2 = (w, k) => ({ x: (k % w.lg + .5) * C.SQUARE - C.LAND, y: ((k / w.lg | 0) + .5) * C.SQUARE - C.LAND });
/* Realm. Land does not go back to nobody because nobody is there: a desert is still its country's. It starts as one piece round the village and grows by the houses its people build (with the way to them), and at its edge by guards on their rounds and by the border stones a ruler pays for.
   It is lost in one way: another village's ruler stands on it with more armed people than its own have there. When a village is founded inside, the land round it goes to whoever runs it; when a village dies out, its land goes to the one it was under or came from. */
function realmland(w, dt, add) { const G = w.lg, N = G * G, K = w.home.length, alive = c => w.count && w.count[c] > 0, D = w.did, D4 = [1, -1, G, -G], can = k => { const q = mid2(w, k); return q.x * q.x + q.y * q.y < (C.LAND - 1) ** 2 && !inDen(w, q.x, q.y); }, side = (k, d) => (d !== 1 || k % G < G - 1) && (d !== -1 || k % G > 0) && k + d >= 0 && k + d < N; let change = false; w.want = w.want || new Float32Array(N); w.core = w.core || [];
  for (let c = 0; c < K; c++) { const H = w.home[c], at = H.x + ',' + H.y; if (!alive(c) || w.core[c] === at) continue; w.core[c] = at; for (let k = 0; k < N; k++) { const q = mid2(w, k), d = Math.hypot(q.x - H.x, q.y - H.y), o = w.own[k]; if (d > C.CORE || !can(k) || o === c) continue; if (o >= 0 && alive(o) && (H.from !== o || Math.hypot(q.x - w.home[o].x, q.y - w.home[o].y) < d)) continue; w.own[k] = c; w.hold[k] = .6; change = true; } }
  for (let c = 0; c < K; c++) if (!alive(c) && w.core[c]) { w.core[c] = null; const U = w.home[c].under, to = U && U.alive && U.clan !== c && alive(U.clan) ? U.clan : w.home[c].from !== undefined && alive(w.home[c].from) ? w.home[c].from : -1; for (let k = 0; k < N; k++) if (w.own[k] === c) w.own[k] = to; change = true; }
  for (const h of w.houses) if (whole(h) && !h.landed) { let c = -1, m = C.HOMES ** 2; w.home.forEach((o, i) => { const d = (o.x - h.x) ** 2 + (o.y - h.y) ** 2; if (d < m && alive(i)) { m = d; c = i; } }); if (c < 0) continue; h.landed = true; const H = w.home[c], n = Math.ceil(Math.sqrt(m) / 2); // a finished house is a claim, and so is the way to it
    for (let k = 0; k < N; k++) { if (w.own[k] >= 0 || !can(k)) continue; const q = mid2(w, k); let near = (q.x - h.x) ** 2 + (q.y - h.y) ** 2 < C.YARD ** 2; for (let i = 0; i <= n && !near; i++) near = (q.x - H.x - (h.x - H.x) * i / n) ** 2 + (q.y - H.y - (h.y - H.y) * i / n) ** 2 < 12; if (near) { w.own[k] = c; w.hold[k] = .5; change = true; } } }
  const army = w.home.map((_, c) => { const L = w.leads[c]; if (!L || !L.alive) return null; const o = w.own[sq(w, L.x, L.y)]; if (o === undefined || o < 0 || o === c || !alive(o) || !hostile(w, c, o)) return null; const A = q => q.alive && adult(q) && q.spear > 0 && (q.x - L.x) ** 2 + (q.y - L.y) ** 2 < 144; let a = 0, b = 0; for (const q of w.live) if (A(q)) { if (headOf(w, q.clan) === headOf(w, c) || q.soldier && crier(w, q.clan) === headOf(w, c)) a++; else if (headOf(w, q.clan) === headOf(w, o)) b++; } return a > b + 1 ? { c, o, L } : null; }).filter(Boolean);
  for (const { c, o, L } of army) for (let k = 0; k < N; k++) if (w.own[k] === o) { const q = mid2(w, k); if ((q.x - L.x) ** 2 + (q.y - L.y) ** 2 > 64 || (q.x - w.home[o].x) ** 2 + (q.y - w.home[o].y) ** 2 < C.HEART ** 2) continue; if ((w.hold[k] -= C.OCCUPY * dt) <= 0) { w.own[k] = c; w.hold[k] = .4; D.occupied = (D.occupied || 0) + 1; change = true; anger(w, o, c, C.TAKEN, 'land'); if (D.occupied % 12 === 1) w.events.push({ k: 'occupied', a: L, clan: c, from: o }); } }
  w.area = w.home.map(() => 0); for (let k = 0; k < N; k++) { const o = w.own[k]; if (o >= 0) { w.hold[k] = Math.min(1, Math.max(.3, w.hold[k] + (add[k * K + o] * C.CLAIM - C.FORGET) * dt)); w.area[o]++; continue; }
    let b = -1, m = .1, n = 0; for (const d of D4) if (side(k, d) && w.own[k + d] >= 0) { const c = w.own[k + d]; if (add[k * K + c] > m) { m = add[k * K + c]; b = c; } let same = 0; for (const e of D4) if (side(k, e) && w.own[k + e] === c) same++; if (same >= 3) { b = c; n = 9; } } if (b < 0) { w.want[k] = Math.max(0, w.want[k] - C.FORGET * dt); continue; } if (!can(k)) continue; w.want[k] += n ? 1 : m * C.CLAIM * C.ROUNDS * dt; if (w.want[k] >= 1) { w.own[k] = b; w.hold[k] = .5; w.want[k] = 0; change = true; D.walked = (D.walked || 0) + 1; } }
  if (change) w.landV++; }
function lands(w, dt) {
  const G = w.lg, N = G * G, K = w.home.length, add = w.press && w.press.length === N * K ? w.press.fill(0) : (w.press = new Float32Array(N * K)); const put = (x, y, c, v, r) => { const k = sq(w, x, y); if (k < 0) return; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const a = k % G + i, b = (k / G | 0) + j; if (a >= 0 && b >= 0 && a < G && b < G) add[(b * G + a) * K + c] += v / (1 + Math.abs(i) + Math.abs(j)); } };
  for (const p of w.live) if (p.alive && adult(p) && !p.asleep) put(p.x, p.y, p.clan, p.spear > 0 ? p.craft === 'fight' || p.crowned ? 1 : .35 : p.crowned ? .8 : .12, 1);
  for (const h of w.houses) if (whole(h)) { let c = -1, m = 625; w.home.forEach((o, i) => { const d = (o.x - h.x) ** 2 + (o.y - h.y) ** 2; if (d < m && w.count && w.count[i]) { m = d; c = i; } }); if (c >= 0) put(h.x, h.y, c, .16, 1); }
  if (C.REALM) return realmland(w, dt, add);
  let change = false; w.area = w.home.map(() => 0); for (let k = 0; k < N; k++) { let b = -1, m = 0; for (let c = 0; c < K; c++) if (add[k * K + c] > m) { m = add[k * K + c]; b = c; } const o = w.own[k]; if (o < 0 && !m) continue; const mine = o >= 0 ? add[k * K + o] : 0;
    if (b === o || o >= 0 && mine >= m * .7) w.hold[k] += mine * C.CLAIM * dt; else w.hold[k] -= m * C.CLAIM * dt; w.hold[k] = Math.min(1, w.hold[k] - C.FORGET * dt);
    if (w.hold[k] <= 0) { w.hold[k] = 0; if (o >= 0) { w.own[k] = -1; change = true; } if (m > .1 && b >= 0) { const q = mid2(w, k); if (q.x * q.x + q.y * q.y < (C.LAND - 1) ** 2 && !inDen(w, q.x, q.y)) { w.own[k] = b; w.hold[k] = Math.min(1, m * C.CLAIM * dt * 2); change = true; } } }
    if (w.own[k] >= 0 && w.hold[k] > .25) w.area[w.own[k]]++; }
  if (change) w.landV++;
}
const holdAt = (w, x, y) => { const k = sq(w, x, y); return k >= 0 ? w.hold[k] : 0; };
const tend = (w, p) => { const k = C.LANDS ? sq(w, p.x, p.y) : -1; if (k < 0) return 0; if (w.plot[k] === p) w.soil[k] = Math.min(C.SOIL, w.soil[k] + C.TEND); return w.soil[k]; }; // whoever holds a field learns its soil and feeds it
const heldBy = (w, x, y) => { const k = sq(w, x, y); return k >= 0 && w.hold[k] > .25 ? w.own[k] : -1; };
/* How a field becomes someone's: they till it until it is theirs (where a ruler sits, the ruler has to agree), the ruler gives it, a parent leaves it, or a quarrel over it is settled. Whoever leaves it unsown too long loses it. w.deed[k] keeps how. */
function claim(w, k, p, how, by, from) { const old = w.plot[k]; if (old) old.lot2 = undefined; w.plot[k] = p; p.lot2 = k; p.field = null; w.sownT[k] = w.t; w.tilled[k] = null; w.deed[k] = { how, by, from, t: w.t }; w.landV++; w.did['l_' + how] = (w.did['l_' + how] || 0) + 1; }
const free = (w, k) => { const q = mid2(w, k); return !w.houses.some(h => (h.x - q.x) ** 2 + (h.y - q.y) ** 2 < (h.hall !== undefined ? 42 : 18)); };
function till(w, p) { const k = sq(w, p.x, p.y); if (k < 0 || !C.RULE) return; const o = w.plot[k]; if (o === p || o && (o.spouse === p || kin(o, p))) { w.sownT[k] = w.t; return; } if (!adult(p) || p.lot2 !== undefined || w.own[k] >= 0 && w.own[k] !== p.clan) return;
  const T = w.tilled[k] = w.tilled[k] && w.t - w.tilled[k].t < C.YEAR ? w.tilled[k] : { by: new Map(), t: 0 }; T.t = w.t; const n = (T.by.get(p) || 0) + 1; T.by.set(p, n); if (n < C.TILL || !free(w, k)) return; let r = null, rn = C.TILL - 2; for (const [q, m] of T.by) if (q !== p && q.alive && m > rn && !kin(q, p) && q.spouse !== p) { rn = m; r = q; } // someone else tilled it too
  const c = p.clan, L = w.leads[c], judge = L && L.alive && w.own[k] === c && ruling(w, L); if (o && w.t - w.sownT[k] < C.FALLOW * .4) return; const against = o || r;
  if (judge) { const Q = w.cases[c] = w.cases[c] || []; if (Q.some(z => z.k === k || z.p === p)) return; Q.push({ k, p, o: against, t: w.t }); if (against) { w.did.quarrels = (w.did.quarrels || 0) + 1; w.events.push({ k: 'quarrel', a: p, b: against, clan: c }); } return; }
  if (against && against.brawn + (against.top === L && L ? .1 : 0) > p.brawn) { T.by.delete(p); w.did.kept = (w.did.kept || 0) + 1; warm(p, against, -.2); if (!o && against.lot2 === undefined) claim(w, k, against, 'strong', null, p); return; }
  if (against) { warm(against, p, -.2); w.events.push({ k: 'land', a: p, b: against, how: 'strong', clan: c }); } claim(w, k, p, against ? 'strong' : 'tilled', null, against); if (!against && (w.did.l_tilled < 4 || w.did.l_tilled % 8 === 0)) w.events.push({ k: 'land', a: p, how: 'tilled', clan: c }); }
function bestField(w, c, p) { const H = w.home[c]; let best = -1, m = -9; for (let k = 0; k < w.own.length; k++) { if (w.own[k] !== c || w.hold[k] < .25 || w.plot[k]) continue; const q = mid2(w, k), d = Math.hypot(q.x - H.x, q.y - H.y), rd = riverDist(w, q.x, q.y); if (d > C.PLOTS || rd < C.RIVER_W + 1.2) continue; const v = -d * .05 - Math.max(0, rd - 5) * .3 + w.soil[k] * 2; if (v <= m || !free(w, k) || w.builds.some(h => h.kind !== 'wall' && (h.x - q.x) ** 2 + (h.y - q.y) ** 2 < 10)) continue; m = v; best = k; } return best; }
/* Whoever runs a village for a king can turn: stand alone, or go over to another king who is free himself. The land of the village goes along. What holds them is the bond to the king, his visits and help; what draws them is a bold nature with
   as many spears as his, and what their people suffer: hunger, what the king takes, no work to do. The king can come with his guards and win them back, by force or with a gift, or let them go. */
function loyalty(w, c) { const N = w.leads[c], K = N && N.boss; if (!N || !N.alive || !K || !K.alive || K.clan === c || w.leads[K.clan] !== K) return null; const arms = q => w.live.filter(p => p.alive && p.clan === q && adult(p) && p.spear > 0).length, P = w.live.filter(p => p.alive && p.clan === c), hunger = P.filter(p => p.food < .35).length / Math.max(1, P.length), other = w.creed ? Math.abs((w.creed[c] || 0) - (w.creed[K.clan] || 0)) / 2 : 0, tax = Math.min(1, (chestOf(w, c).gone || 0) / Math.max(1, P.length)), idle = clamp(((w.idle || [])[c] || 0) - .15, 0, 1), seen = Math.max(0, 1 - (w.t - (N.sawKing || w.home[c].born || 0)) / (3 * C.YEAR));
  const hold2 = .25 + .6 * kin1(N, K) + .3 * seen + (kin(N, K) ? .25 : 0), draw = .55 * N.nerve * Math.min(1.5, arms(c) / Math.max(1, arms(K.clan))) + .5 * (hunger + tax + idle) + C.SPLIT * other; const why = Object.entries({ hunger, tax, idle, creed: other, neglect: .6 * (1 - seen), bold: .35 * N.nerve }).sort((a, b) => b[1] - a[1])[0][0]; return { N, K, c, hold: hold2, draw, why, v: draw - hold2 }; }
function loyal(w) { if (!C.BREAK || w.t < (w.loyT || 0)) return; w.loyT = w.t + C.YEAR / 4; for (let c = 0; c < w.home.length; c++) { if (!w.count || !w.count[c] || w.grown[c] < 4) continue; const Y = loyalty(w, c); if (!Y) continue; const { N, K } = Y; N.loyal = Y.v; if (Y.v < C.RISE || w.r() < .4) continue;
    let R = null, m = .15; w.leads.forEach((q, i) => { if (q && q.alive && q !== K && i !== c && !q.boss && w.count[i] >= w.count[c] && kin1(N, q) > m) { m = kin1(N, q); R = q; } }); N.was = K; N.boss = R; N.sub = R; N.how = 'free'; N.noble = null; N.sworn = w.t + 2 * C.YEAR; w.home[c].under = R; warm(K, N, -.5); K.grudge = { c, t: w.t }; w.realm[c] = R ? headOf(w, R.clan) : c; anger(w, K.clan, c, .35, 'revolt'); anger(w, c, K.clan, .2, 'revolt'); const D = w.did; D.broke2 = (D.broke2 || 0) + 1; if (R) D.wentOver = (D.wentOver || 0) + 1; D['why_' + Y.why] = (D['why_' + Y.why] || 0) + 1; (w.breaks = w.breaks || []).push({ t: w.t, clan: c, from: K.clan, to: R ? R.clan : -1, why: Y.why, a: N.name }); w.events.push({ k: 'revolt', a: N, b: K, to: R, clan: c, why: Y.why }); } }
/* What a ruler does all day. One matter at a time: a quarrel or a claim to be judged on the spot, a farmer who asked for land, a stretch of border that is slipping or good land beside it, and which trade the village lacks.
   They have to walk there. What they decide comes from their own ways, which they change as they see how the village does. */
function matter(w, L) { if (L.matter && L.matter.k === 'envoy') L.truce = Math.max(L.truce, 1); const W3 = L.ways, c = L.clan, T = chestOf(w, c), H = w.home[c], far = q => Math.hypot(q.x - L.x, q.y - L.y); T.log = T.log || []; let M = L.matter;
  if (M && (w.t - M.t > (M.k === 'reclaim' || M.k === 'court' || M.k === 'envoy' ? C.MULL * 2 : C.MULL) || M.who && !M.who.alive)) { if (M.k === 'case') (w.cases[c] || []).shift(); M = null; } if (M && far(M) < (M.c !== undefined ? 6 : 4)) { decide(w, L, M, T); M = null; } if (M) { L.matter = M; return M; } L.matter = null; if (w.t < (L.restT || 0)) return { x: H.x, y: H.y, k: 'sit' };
  const Q = (w.cases[c] || []).filter(z => z.p.alive && z.p.clan === c && z.p.lot2 === undefined && (!z.o || z.o.alive)); w.cases[c] = Q; let best = null, v = 0; const put = (u, m) => { u *= .8 + .4 * w.r(); if (u > v) { v = u; best = m; } };
  if (Q.length) { const q = mid2(w, Q[0].k); put(3, { k: 'case', ...q, z: Q[0], who: Q[0].p }); }
  const ask = w.live.filter(p => p.alive && p !== L && adult(p) && p.clan === c && p.craft === 'farm' && p.lot2 === undefined && far(p) < 16).sort((a, b) => b.skill.farm + (kin1(L, b) || b.spouse === L ? .3 : 0) - a.skill.farm - (kin1(L, a) || a.spouse === L ? .3 : 0))[0]; if (ask) { const k = bestField(w, c, ask); if (k >= 0) put(2.2, { k: 'give', ...mid2(w, k), at: k, who: ask }); }
  const price = C.STONES[0] + Math.floor((w.area ? w.area[c] : 0) / C.STONES[1]); let b = null, m = -9; if (T.food + T.coins >= price + 2) { const G = w.lg; for (let k = 0; k < w.own.length; k++) { if (w.own[k] >= 0) continue; let e = false; for (const d of [1, -1, G, -G]) if (w.own[k + d] === c) e = true; if (!e) continue; const q = mid2(w, k), d = Math.hypot(q.x - H.x, q.y - H.y), rd = riverDist(w, q.x, q.y); if (far(q) > 33 || rd < C.RIVER_W + 1 || q.x * q.x + q.y * q.y > (C.LAND - 3) ** 2 || inDen(w, q.x, q.y, 5)) continue; const u = .8 + (rd < 7 ? .3 : 0) + (w.bio ? { grove: .15, marsh: .2, forest: .1, steppe: 0 }[wildAt(w, q.x, q.y)] : 0) - d * .02 + w.r() * .15; if (u > m) { m = u; b = { k: 'border', ...q, at: k, price }; } } }
  if (b) put(1 + m, b);
  if (L.grudge) { const g = L.grudge, N = w.leads[g.c]; if (!w.count[g.c] || w.t - g.t > 2 * C.YEAR || !N || !N.alive || N.boss === L) L.grudge = null; else if (T.guards > 0) put(2.4, { k: 'reclaim', x: w.home[g.c].x, y: w.home[g.c].y, c: g.c }); }
  for (let i = 0; i < w.home.length; i++) { const N = w.leads[i]; if (i !== c && N && N.alive && N.boss === L && w.count[i] && Math.hypot(w.home[i].x - H.x, w.home[i].y - H.y) < C.AFAR) { const u = (w.t - (N.sawKing || 0)) / C.YEAR; if (u > .7) put(1 + Math.min(1.4, u), { k: 'court', x: w.home[i].x, y: w.home[i].y, c: i }); } }
  { let g = null, m = 0; const seen = L.visited = L.visited || new Map(); for (const h of w.houses) if (whole(h) && h.hall !== c) { const d = far(h); if (d > 34 || d < 8) continue; let near = 0; for (const q of w.live) if (q.alive && q !== L && (q.x - h.x) ** 2 + (q.y - h.y) ** 2 < 100) near++; const u = near * Math.min(1, (w.t - (seen.get(h) || -C.YEAR)) / C.YEAR); if (u > m) { m = u; g = h; } } if (g) put(1 + Math.min(1, m * .2), { k: 'visit', x: g.x, y: g.y, h: g }); }
  if (headOf(w, c) === c) for (let b = 0; b < w.home.length; b++) { const N = w.leads[b]; if (b === c || headOf(w, b) !== b || !w.count[b] || !N || !N.alive || Math.hypot(w.home[b].x - H.x, w.home[b].y - H.y) > C.AFAR) continue; const y = (w.t - ((L.sent || {})[b] || L.since || 0)) / C.YEAR, foe = hostile(w, c, b); if (y > (foe ? .5 : C.ENVOY)) put(foe ? .5 + 2 * W3.deal + .1 * (w.toll[c] || 0) + 2 * Math.max(0, .4 - L.food) : 1.8 + 1.2 * Math.max(W3.deal, W3.war), { k: 'envoy', x: w.home[b].x, y: w.home[b].y, c: b }); }
  { const Z = C.ROADS && w.road && w.road[c], n = Z ? Z.length : 0; if (n >= C.ROADMIN && T.coins >= 6 && !(T.road && w.t < T.road.t)) { const q = Z.reduce((a, b) => far(b) < far(a) ? b : a); put(1 + Math.min(1.2, n / 60) + .4 * (L.ways.plan || 0), { k: 'road', x: q.x, y: q.y, n }); } }
  if (w.t > (T.focusT || 0)) put(1.6, { k: 'work', x: H.x, y: H.y }); if (!best) return { x: H.x, y: H.y, k: 'sit' }; best.t = w.t; return L.matter = best; }
function decide(w, L, M, T) { const c = L.clan, W = L.ways, D = w.did, note = (k, o = {}) => { T.log.unshift({ k, t: w.t, by: L, ...o }); T.log.length = Math.min(T.log.length, 6); D.decided = (D.decided || 0) + 1; }; L.restT = w.t + 8;
  if (M.k === 'case') { const { k, p, o } = M.z; (w.cases[c] || []).shift(); if (p.lot2 !== undefined || w.own[k] !== c) return; const near1 = q => (kin1(L, q) || L.spouse === q ? .3 : 0) + (q.top === L ? .1 : 0);
    const yes = o ? W.give + near1(p) - near1(o) + (w.r() - .5) * .2 > .5 : W.give + near1(p) > .3; const won = yes ? p : o, lost = yes ? o : p; if (o) { D.settled = (D.settled || 0) + 1; warm(p, o, -.1); warm(o, p, -.1); }
    if (won) { if (w.plot[k] !== won && won.lot2 === undefined) claim(w, k, won, o ? 'judged' : 'agreed', L, lost); else { w.sownT[k] = w.t; w.tilled[k] = null; } warm(won, L, .15); } else { w.tilled[k] = null; D.landNo = (D.landNo || 0) + 1; } if (lost) { warm(lost, L, -.1); if (lost.boss === L && w.r() < .25) { lost.was = L; lost.boss = null; D.landTurned = (D.landTurned || 0) + 1; } }
    note(o ? 'judged' : yes ? 'agreed' : 'refused', { a: p, b: o, won }); w.events.push({ k: 'land', a: won || p, b: lost, how: o ? 'judged' : yes ? 'agreed' : 'refused', judge: L, clan: c }); }
  else if (M.k === 'give') { const p = M.who; if (p.lot2 !== undefined || w.plot[M.at] || w.own[M.at] !== c) return; claim(w, M.at, p, 'given', L); D.plots = (D.plots || 0) + 1; warm(p, L, .15); note('given', { a: p }); w.events.push({ k: 'plot', a: p, b: L, clan: c }); }
  else if (M.k === 'road') { T.road = { t: w.t + C.YEAR, n: 0 }; D.roads = (D.roads || 0) + 1; note('road', { n: M.n }); w.events.push({ k: 'road', a: L, clan: c }); }
  else if (M.k === 'border') { if (w.own[M.at] >= 0 || T.food + T.coins < M.price) return; const f = Math.min(T.food, M.price); T.food -= f; T.coins -= M.price - f; const G = w.lg; let n = 0; for (const d of [0, 1, -1, G, -G]) { const k = M.at + d; if (w.own[k] !== -1) continue; const q = mid2(w, k); if (q.x * q.x + q.y * q.y > (C.LAND - 1) ** 2 || inDen(w, q.x, q.y) || Math.abs(q.x - M.x) > 7) continue; w.own[k] = c; w.hold[k] = .6; n++; } w.landV++; D.staked = (D.staked || 0) + 1; T.watch = { x: M.x, y: M.y, t: w.t + C.MULL * 2 }; (w.flags = w.flags || []).push({ x: M.x, y: M.y, clan: c }); if (w.flags.length > 60) w.flags.shift(); note('border', { n, price: M.price }); if (D.staked < 4 || D.staked % 10 === 0) w.events.push({ k: 'stake', a: L, clan: c, n }); }
  else if (M.k === 'court') { const N = w.leads[M.c]; if (!N || !N.alive) return; N.sawKing = w.t; warm(N, L, .25); warm(L, N, .1); for (const p of w.live) if (p.alive && p.clan === M.c && (p.x - L.x) ** 2 + (p.y - L.y) ** 2 < C.VISIT ** 2) { warm(p, L, .08); p.greet = w.t + 4; } D.courts = (D.courts || 0) + 1; note('court', { clan: M.c, a: N }); if (D.courts < 4 || D.courts % 6 === 0) w.events.push({ k: 'court', a: L, b: N, clan: M.c }); }
  else if (M.k === 'envoy') { const how = envoy(w, L, M, T); if (how) note('envoy', { clan: M.c, how }); }
  else if (M.k === 'reclaim') { const N = w.leads[M.c]; if (!N || !N.alive) return; const A = (x, z) => { let n = 0; for (const p of w.live) if (p.alive && p.clan === x && adult(p) && p.spear > 0 && (p.x - z.x) ** 2 + (p.y - z.y) ** 2 < 144) n += p.brawn * (.7 + p.skill.fight); return n; }, a = A(c, L), b = A(M.c, L); let how = 'gone'; if (a > b * 1.3 + .5) how = 'force'; else if (T.food + T.coins >= 8 && N.nerve < .3 + kin1(N, L) + .5 * (1 - W.law)) { how = 'gift'; const n = Math.min(8, T.coins); T.coins -= n; N.coins += n; T.food -= 8 - n; }
    if (how !== 'gone') { N.boss = L; N.how = how === 'force' ? 'fight' : 'free'; N.noble = L; w.home[M.c].under = L; N.sawKing = w.t; warm(N, L, how === 'force' ? -.1 : .4); } L.grudge = null; D['re_' + how] = (D['re_' + how] || 0) + 1; note('reclaim', { clan: M.c, a: N, how }); w.events.push({ k: 'reclaim', a: L, b: N, clan: M.c, how }); }
  else if (M.k === 'visit') { L.visited.set(M.h, w.t); let n = 0, won = 0, hungry = 0; for (const p of w.live) if (p.alive && p !== L && !p.asleep && (p.x - L.x) ** 2 + (p.y - L.y) ** 2 < C.VISIT ** 2) { n++; warm(p, L, .08); p.greet = w.t + 4; if (p.food < .35) { hungry++; if (T.food > 0 && p.carry < C.CARRY && w.r() < .3 + W.open + .3 * Math.max(0, L.faith)) { T.food--; p.carry++; T.fed++; D.fed = (D.fed || 0) + 1; warm(p, L, .1); } } if (adult(p) && p.clan === c && !p.boss && w.r() < .3) { let b = L, i = 0, loop = false; while (b && i++ < 40) { if (b === p) loop = true; b = b.boss; } if (!loop) { follow(w, p, L, 'free'); won++; } } } // seen with one's own eyes: who is hungry, who is without a lord, and what is lacking here
    D.visits = (D.visits || 0) + 1; D.visitWon = (D.visitWon || 0) + won; T.focusT = Math.min(T.focusT || 0, w.t); note('visit', { n, won, hungry }); if (D.visits < 4 || D.visits % 10 === 0) w.events.push({ k: 'visit', a: L, clan: c, n }); }
  else if (M.k === 'work') { const N = w.calls && w.calls[c]; if (!N) return; let k = null, m = 0; for (const j of CRAFTS) if (N[j] > m) { m = N[j]; k = j; } T.focus = k; T.focusT = w.t + C.YEAR * .5; note('work', { craft: k }); D.focused = (D.focused || 0) + 1; } }
function fields(w) { if (C.RULE && !w.deed) { w.deed = []; w.tilled = []; w.sownT = new Float64Array(w.plot.length); w.cases = []; } // whoever rules a village gives its farmers a field each on land that is held; it goes back when they die without a farmer among their children, leave the craft or leave the village
  for (let k = 0; k < w.plot.length; k++) { const p = w.plot[k]; if (!p) continue; if (p.alive && p.clan === w.own[k] && (C.RULE ? w.t - w.sownT[k] < C.FALLOW : p.craft === 'farm')) continue; if (C.RULE && p.alive) w.did.l_lost = (w.did.l_lost || 0) + 1; p.lot2 = undefined; w.plot[k] = null; w.landV++; if (!p.alive && p.clan === w.own[k]) { const ok = q => q && q.alive && adult(q) && q.clan === p.clan && q.lot2 === undefined, h = p.kids.find(q => ok(q) && q.craft === 'farm') || C.RULE && (ok(p.widowOf) && p.widowOf || p.kids.find(ok)); if (h && C.RULE) { claim(w, k, h, 'heir', null, p); w.did.plotHeir = (w.did.plotHeir || 0) + 1; } else if (h) { w.plot[k] = h; h.lot2 = k; w.did.plotHeir = (w.did.plotHeir || 0) + 1; } } }
  w.home.forEach((H, c) => { const L = w.leads[c]; if (!L || !L.alive || C.RULE) return; const want = w.live.filter(p => p.alive && adult(p) && p.clan === c && p.craft === 'farm' && p.lot2 === undefined); if (!want.length) return;
    want.sort((a, b) => (b.mom === L || b.dad === L || b.spouse === L ? .4 : 0) + b.skill.farm + kin1(L, b) - (a.mom === L || a.dad === L || a.spouse === L ? .4 : 0) - a.skill.farm - kin1(L, a)); const p = want[0]; let best = -1, m = -9;
    for (let k = 0; k < w.own.length; k++) { if (w.own[k] !== c || w.hold[k] < .25 || w.plot[k]) continue; const q = mid2(w, k), d = Math.hypot(q.x - H.x, q.y - H.y), rd = riverDist(w, q.x, q.y); if (d > C.PLOTS || rd < C.RIVER_W + 1.2) continue; let v = -d * .05 - Math.max(0, rd - 5) * .3 + w.soil[k] * 2; if (w.houses.some(h => (h.x - q.x) ** 2 + (h.y - q.y) ** 2 < (h.hall !== undefined ? 42 : 22)) || w.builds.some(h => h.kind !== 'wall' && (h.x - q.x) ** 2 + (h.y - q.y) ** 2 < 10)) continue; for (const t of w.trees) if (t.up > 0 && (t.x - q.x) ** 2 + (t.y - q.y) ** 2 < 6) v -= .6; if (v > m) { m = v; best = k; } }
    if (best < 0) return; w.plot[best] = p; p.lot2 = best; p.field = null; w.landV++; w.did.plots = (w.did.plots || 0) + 1; w.events.push({ k: 'plot', a: p, b: L, clan: c }); });
}
/* The ruler's chest. A ruler can take a share of what is harvested on land the village holds, pay those who guard it, and feed the hungry. How much of each is their own way of ruling (ways):
   it comes from their parents with a little chance, and each year they try something a little different and keep it only if their village did better by it. Nobody is made to like it: who is made to pay while hungry may turn away. */
const newWays = (r, a, b) => { const o = {}; for (const k of ['levy', 'wage', 'open', 'plan', 'law', 'give', 'school', 'war', 'deal']) o[k] = clamp((a ? (a[k] + b[k]) / 2 : k === 'plan' ? .55 : k === 'give' || k === 'deal' ? .5 : k === 'war' ? .4 : .3) + r.n() * (a ? .08 : .15), 0, 1); return o; };
const chestOf = (w, c) => (w.chest = w.chest || [])[c] || (w.chest[c] = { food: 0, coins: 0, paid: 0, taken: 0, fed: 0, refused: 0 });
/* The law. What grows in a field belongs to whoever holds the field and to their close family. Anyone can still take it: nothing in the world stops a hand. But the owner or a guard may see it, and then the ruler decides
   by their own way (ways.law): let it go, have it given back, a fine, or a beating. Who is punished, and who watches, takes less from others' fields for a while; hunger is stronger than that. A ruler who is hard loses the punished,
   a ruler who is soft loses the robbed, so no one answer is right everywhere. */
const ownerOf = (w, t) => { if (t.lot === undefined || t.lot < 0) return null; const q = w.plot[t.lot]; return q && q.alive ? q : null; };
const notMine = (w, p, t) => { const q = ownerOf(w, t); return q && q !== p && q.spouse !== p && !kin(p, q) && !(q.spouse && kin(p, q.spouse)) ? q : null; };
const heldBack = (w, p, t) => C.LAWS && t.lot !== undefined && p.dread + .25 * Math.max(0, -p.faith) > p.nerve && p.food > C.NEEDY && !!notMine(w, p, t);
function took(w, p, t) { const o = notMine(w, p, t); if (!o || !adult(p)) return; const D = w.did, add = k => { D[k] = (D[k] || 0) + 1; }; add('robbed'); if (p.food < C.NEEDY) add('robbedHungry'); p.robs = (p.robs || 0) + 1; o.lost = (o.lost || 0) + 1;
  const d = q => Math.hypot(q.x - p.x, q.y - p.y); let by = !o.asleep && d(o) < C.OWNSEEN ? o : null; if (!by) for (const q of w.live) if (q.alive && q !== p && q.clan === o.clan && q.craft === 'fight' && !q.asleep && d(q) < C.SEEN && !kin(p, q) && q.spouse !== p) { by = q; break; }
  if (!by || w.t < (p.judgedT || 0)) return; p.judgedT = w.t + 20; add('caught'); p.caught = (p.caught || 0) + 1; const back = () => { if (p.carry > 0) { p.carry--; o.owedBack = (o.owedBack || 0) + 1; if (o.carry < C.CARRY) o.carry++; else chestOf(w, o.clan).food++; } };
  if (p.clan !== o.clan && w.wrong) { w.wrong[o.clan] = C.GRUDGE; anger(w, o.clan, p.clan, C.THEFT, 'theft'); } const L = w.leads[o.clan]; let how, hard = 0;
  if (!L || !L.alive || L === p) { how = L === p ? 'above' : o.brawn > p.brawn ? 'alone' : 'lost'; if (how === 'alone') { back(); hard = .2; } } // nobody to judge: the stronger is right. And nobody judges the ruler
  else { const W = L.ways, law = clamp(W.law * (L === o ? 1.3 : 1) * (kin(L, p) || L.spouse === p ? .5 : 1), 0, 1); // rulers go easy on their own and hard for themselves
    if (p.food < C.NEEDY && W.open > law) { how = 'fed'; const T = chestOf(w, o.clan); if (T.food > 0) { T.food--; o.carry < C.CARRY ? o.carry++ : T.food++; } }
    else if (law < .2) how = 'let'; else { back(); hard = law; how = 'back'; if (law >= .4) { how = 'fine'; const n = Math.min(p.coins, Math.round(law * 6)); p.coins -= n; o.coins += n; } if (law >= .7) { how = 'beat'; p.health = Math.max(.15, p.health - .15 * law); p.pain = Math.max(p.pain || 0, .5); } }
    if (hard > .4 && p.boss === L && w.r() < (hard - .3) * .6) { p.was = L; p.boss = null; p.gaveUp = w.t; add('lawTurned'); }
    if (how === 'let' && o.boss === L && w.r() < .15) { o.was = L; o.boss = null; o.gaveUp = w.t; add('robbedTurned'); } else if (hard) warm(o, L, .05); }
  add('j_' + how); if (hard) { p.dread = Math.min(1, p.dread + C.DREAD * (.3 + hard)); for (const q of w.live) if (q.alive && q !== p && q !== o && !q.asleep && d(q) < 10) q.dread = Math.min(1, q.dread + C.EXAMPLE * (.3 + hard)); }
  w.events.push({ k: 'theft', a: p, b: o, by, how, judge: L, clan: o.clan }); }
function custom(w, dt) { const f = Math.exp(-dt / C.REGRET); for (const p of w.live) { if (p.dread) p.dread *= f; if (!adult(p) && p.years > 4) { const m = Math.max(p.mom && p.mom.alive ? p.mom.dread : 0, p.dad && p.dad.alive ? p.dad.dread : 0) * .8; if (m > p.dread) p.dread += (m - p.dread) * .1; } } } // it wears off; children learn from their parents what is not done
function crown(w, dt) { for (let c = 0; c < w.home.length; c++) { const L = w.leads[c]; if (!w.count || !w.count[c]) continue; const T = chestOf(w, c); if (!L || !L.alive) { T.call = null; continue; } const W2 = L.ways, H = w.halls[c], P = w.live.filter(p => p.alive && p.clan === c), D2 = C.PAYNEAR ** 2;
    const helpers = [L, ...L.kids.filter(q => q.alive && adult(q) && q.clan === c)]; for (const q of helpers) if (q !== L) q.serves = L; // grown children of the ruler go about and collect
    const near = p => H && whole(H) && (H.x - p.x) ** 2 + (H.y - p.y) ** 2 < D2 || helpers.some(q => (q.x - p.x) ** 2 + (q.y - p.y) ** 2 < D2);
    const guards = P.filter(p => p.craft === 'fight' && adult(p) && p !== L); T.guards = guards.length; T.escort = C.RULE ? guards.filter(p => p.spear > 0 && (p.boss === L || p.top === L || kin(p, L)) && (p.x - L.x) ** 2 + (p.y - L.y) ** 2 < 900).sort((a, b) => b.skill.fight - a.skill.fight).slice(0, L.matter && L.matter.k === 'reclaim' ? 99 : Math.min(C.ESCORT, Math.ceil(guards.length / 2))) : []; if (ruling(w, L) && !(L.spear > 0)) { const q = P.find(p => p !== L && p.ware.spear > 0 && (p.x - L.x) ** 2 + (p.y - L.y) ** 2 < 64); if (q) { q.ware.spear--; L.spear = 1; L.steel.spear = !!q.wareSteel; warm(L, q, .2); w.did.armed = (w.did.armed || 0) + 1; } }
    for (const p of P) { p.crowned = p === L && ruling(w, p); if (p.crowned && p.food < .6 && p.carry < 2 && T.food > 0) { T.food--; p.carry++; p.last = false; w.did.kept2 = (w.did.kept2 || 0) + 1; } if (!adult(p)) { if (T.food >= 1 && p.food < .35 && p.years > C.NURSE && p.carry < C.CARRY && w.r() < W2.open && near(p)) { T.food--; p.carry++; T.fed++; w.did.fed = (w.did.fed || 0) + 1; warm(p, L, .05); } continue; }
      if (p !== L && p.due >= 1 && near(p) && !p.asleep) { const loyal = p.top === L || p.boss === L; if (!loyal && w.r() < .5 + .5 * p.brawn - .1 * T.guards) { T.refused++; p.due = 0; w.did.refused = (w.did.refused || 0) + 1; } else { const hungry = p.food < .3; while (p.due >= 1 && p.carry > 0) { p.due--; p.carry--; T.food++; T.taken++; w.did.levied = (w.did.levied || 0) + 1; } if (p.due >= 1 && p.coins > 0) { const n = Math.min(p.coins, Math.floor(p.due)); p.coins -= n; T.coins += n; p.due -= n; T.taken += n; w.did.levied = (w.did.levied || 0) + n; } p.due = Math.min(p.due, 6); if (hungry && p.boss && w.r() < .3) { p.was = p.boss; p.boss = null; p.gaveUp = w.t; w.did.turned = (w.did.turned || 0) + 1; } } }
      if (p.craft === 'fight' && p !== L) { p.owed = Math.min(3, (p.owed || 0) + dt / C.DAY); if (p.owed >= 1 && near(p)) { const f = Math.min(T.food, Math.round(C.WAGE[0] * W2.wage * 2), C.CARRY - p.carry), m = Math.min(T.coins, Math.round(C.WAGE[1] * W2.wage * 2)); if (f + m > 0) { T.food -= f; p.carry += f; T.coins -= m; p.coins += m; p.owed = 0; p.wages = (p.wages || 0) + f + m; T.paid += f + m; w.did.wages = (w.did.wages || 0) + f + m; warm(p, L, .04); if (!p.boss && p !== L) { let b = L, i = 0, loop = false; while (b && i++ < 40) { if (b === p) loop = true; b = b.boss; } if (!loop) { p.boss = L; p.how = 'free'; p.sworn = w.t + C.SWORN * .3; } } if (p.wages === f + m) w.events.push({ k: 'wage', a: p, b: L, n: f + m }); } } }
      if (T.food >= 1 && p.food < .3 && p.carry < 1 && near(p) && w.r() < W2.open) { T.food--; p.carry++; T.fed++; w.did.fed = (w.did.fed || 0) + 1; warm(p, L, .04); } }
    if (T.food > C.STOREFULL * 3) T.food = C.STOREFULL * 3;
    // trying a way of ruling
    if (L.tryT === undefined) { L.tryT = w.t + C.TRYOUT; L.was2 = null; L.scoreT = P.length; } if (w.t > L.tryT) { const full = P.reduce((a, p) => a + p.food + p.health, 0) / P.length, score = (P.length - L.scoreT) / Math.max(8, P.length) + .5 * full + .5 * L.back / Math.max(1, w.grown[c]) + .1 * Math.min(1, (w.area && w.area[c] || 0) / 60); if (L.was2 && score < L.best2) L.ways = L.was2; else if (L.was2) { L.best2 = score; w.did.better = (w.did.better || 0) + 1; } else L.best2 = score; L.was2 = { ...L.ways }; const k = ['levy', 'wage', 'open', 'law', 'give', 'war', 'deal', 'school'][w.r() * (C.LORE ? 8 : 7) | 0]; L.ways = { ...L.ways, [k]: clamp(L.ways[k] + w.r.n() * .15, 0, 1) }; L.best2 -= .02; L.tryT = w.t + C.TRYOUT; L.scoreT = P.length; }
    // the call: a beast near the village, and the ruler sees or hears of it
    { let b = null, m = C.SUMMON ** 2; for (const q of w.beasts) if (q.raid) { const d = (q.x - w.home[c].x) ** 2 + (q.y - w.home[c].y) ** 2; if (d < m) { m = d; b = q; } } if (b && !T.call) { w.did.called = (w.did.called || 0) + 1; w.events.push({ k: 'call', a: L, clan: c }); } T.call = b; }
    // a noble's king has a part
    const K = L.boss && w.leads[L.boss.clan] === L.boss && L.boss.clan !== c ? L.boss.clan : -1; if (K >= 0 && w.t > (T.passT || (T.passT = w.t + C.YEAR))) { T.passT = w.t + C.YEAR; const f = Math.floor(T.food * C.PASSON), m = Math.floor(T.coins * C.PASSON), U = chestOf(w, K); T.food -= f; T.coins -= m; U.food += f; U.coins += m; T.gone = f + m; w.did.passed = (w.did.passed || 0) + f + m; } } }
/* Rank. A ruler is called by what they really rule. When people of theirs settle far off, the ruler names someone among them to run the new village: their own child first, else whoever they are closest to.
   The named one owes them, the settlers follow the named one, and any of them may turn away later as with any leader. */
const kin1 = (a, b) => (a.bonds.find(o => o.q === b) || { v: 0 }).v;
function ruler(w, c) { let L = w.leads[c], i = 0; if (!L || !L.alive) return null; const R = w.realm && w.realm[c]; if (R !== undefined && R !== c && w.leads[R] && w.leads[R].alive) L = w.leads[R]; return L; }
function name1(w, k, K, P) {
  const under = q => { let b = K, i = 0; while (b && i++ < 40) { if (b === q) return true; b = b.boss; } return false; }, A = P.filter(p => p.alive && adult(p) && p.clan === k && !under(p)); if (!A.length) return;
  const v = p => (p.mom === K || p.dad === K ? 3 : 0) + (p.spouse === K ? 2 : 0) + kin1(K, p) * 2 + p.back * .1 + Math.max(...Object.values(p.skill)) * .3, n = A.reduce((a, b) => v(b) > v(a) ? b : a);
  n.boss = K; n.how = 'named'; n.noble = K; n.sworn = w.t + C.SWORN; for (const p of A) if (p !== n && (!p.boss || p.boss.clan !== k)) { p.boss = n; p.how = 'named'; p.sworn = w.t + C.SWORN * .5; }
  w.leads[k] = n; n.back = Math.max(n.back, A.length - 1); n.roseBy = { free: 0, fight: 0, heir: 0, named: A.length - 1 }; w.did.named = (w.did.named || 0) + 1; w.events.push({ k: 'noble', a: n, b: K, clan: k });
}
function realmOf(w, c) { const R = w.realm || [], V = w.home.map((_, i) => i).filter(i => w.count && w.count[i] && (i === c || R[i] === c)); return { V, n: V.reduce((t, i) => t + w.count[i], 0) }; }
function rank(w, p) { const c = w.leads.indexOf(p); if (c < 0) return -1; const R = w.realm || []; if (R[c] !== undefined && R[c] !== c) return -2; const { V, n } = realmOf(w, c); let r = 0; C.RANKS.forEach(([v, m], i) => { if (V.length >= v && n >= m) r = i; }); return r; } // -2: runs a village for another
function villages(w) { needs(w); if (C.LORE) lore(w, 50 * C.DT); if (C.CREED) creed(w, 50 * C.DT); if (C.SHOP) shop(w); if (C.RULE) loyal(w); if (!C.ONE && w.count) relations(w); if (C.LAWS) custom(w, 50 * C.DT); if (C.CROWN) crown(w, 50 * C.DT); if (C.LANDS) { lands(w, 50 * C.DT); fields(w); } for (let c = 1; c < w.home.length; c++) { const K = w.home[c].under, N = w.leads[c]; if (K && !K.alive && N && N.alive && !N.boss) { const H = w.leads[K.clan]; if (H && H.alive && H !== N) { let b = H, i = 0, loop = false; while (b && i++ < 40) { if (b === N) loop = true; b = b.boss; } if (!loop) { N.boss = H; N.how = 'heir'; N.noble = H; w.home[c].under = H; } } } // a new ruler inherits the nobles of the last; they may leave later like anyone
  if (K && w.count && w.count[c] >= 3 && !(w.leads[c] && w.leads[c].alive)) { const H = K.alive ? K : w.leads[K.clan]; if (H && H.alive && H.clan !== c && w.leads[H.clan] === H) { w.home[c].under = H; name1(w, c, H, w.live); } } }
  const near = (h, x, y) => (h.x - x) ** 2 + (h.y - y) ** 2;
  for (let c = 0, K = w.home.length; c < K; c++) { if (!w.count || !w.count[c]) continue; let best = null, m = 0;
    for (const h of w.houses) { if (!whole(h) || near(w.home[c], h.x, h.y) < C.AWAY ** 2 || w.home.some((o, i) => i !== c && w.count[i] && near(o, h.x, h.y) < C.AWAY ** 2)) continue; const P = w.live.filter(p => p.alive && p.clan === c && p.lx !== undefined && near(h, p.lx, p.ly) < C.HAMLET ** 2); if (P.length > m && P.filter(adult).length >= 3) { m = P.length; best = { h, P }; } }
    if (!best || m < C.SETTLERS || w.count[c] < C.CROWDED) continue; const at = { x: best.h.x, y: best.h.y, side: bank(w, best.h.x, best.h.y), born: w.t, from: c, folk: w.home[c].folk };
    if (m > w.count[c] * .6) { Object.assign(w.home[c], { x: at.x, y: at.y, side: at.side }); w.did.moved = (w.did.moved || 0) + 1; w.events.push({ k: 'moved', clan: c }); continue; }
    const k = w.home.length; w.home.push(at); w.leads.push(null); w.halls.push(null); w.wrong.push(0); w.hate.forEach(H => H.push(H[c])); w.hate.push(w.hate[c].slice()); w.hate[k][k] = w.hate[k][c] = w.hate[c][k] = 0; for (const M of [w.calm, w.pact, w.foes]) { M.forEach(H => H.push(H[c])); M.push(M[c].slice()); M[k][k] = M[k][c] = M[c][k] = 0; } w.toll.push(0); w.slain2.push(0); w.call.push(0); w.camp.push(null); w.siege.push(0); w.over.push(null); w.army.push(0); w.raided.push(0); w.ends.push(null); w.lost.push({}); w.grown.push(best.P.filter(adult).length); w.count.push(m); w.count[c] -= m; for (const p of best.P) p.clan = k; { const K = ruler(w, c); if (K) { at.under = K; name1(w, k, K, best.P); } } for (const h of w.houses) if (h.by && h.by.clan === k) h.moved = true; w.did.founded = (w.did.founded || 0) + 1; w.events.push({ k: 'found', clan: k, from: c, people: best.P, a: best.P.includes(best.h.by) ? best.h.by : best.P.filter(adult).sort((x, y) => y.back - x.back || y.years - x.years)[0] }); }
  for (const L of w.leads) if (L && L.alive && L.boss && L.boss.clan !== L.clan && w.home[L.boss.clan].folk !== w.home[L.clan].folk && L.sub !== L.boss) L.boss = null; // the ruler of one people does not come under another's by a word in passing: only by war, or by breaking away to them
  w.realm = w.realm || []; const R = w.home.map((_, c) => { const L = w.leads[c]; if (!L || !L.alive) return c; let b = L.boss, i = 0, to = c; while (b && b.alive && i++ < 40 && (b === L.sub || w.home[b.clan].folk === w.home[c].folk)) { if (w.leads[b.clan] === b && b.clan !== c) to = b.clan; b = b.boss; } return to; }); if (w.over) for (let c = 0; c < R.length; c++) if (w.over[c]) R[c] = w.over[c].by;
  for (let c = 0; c < R.length; c++) { let i = 0; while (R[R[c]] !== R[c] && i++ < 9) R[c] = R[R[c]]; if (R[R[c]] !== R[c]) R[c] = c; }
  R.forEach((to, c) => { const was = w.realm[c] ?? c; if (to === was) return; if (w.over[c] || !w.leads[c]) return; if (to !== c && w.leads[to]) { w.did.joined = (w.did.joined || 0) + 1; w.events.push({ k: 'join', clan: c, to, a: w.leads[c], b: w.leads[to], how: w.leads[c].how }); } else if (w.count[c]) w.events.push({ k: 'split', clan: c, to: was }); }); w.realm = R;
}
function standing(w) { // each clan can have one, and only its own people's backing counts
  { const K = w.home.length, n = Array(K).fill(0), blood = [0, 0]; for (const p of w.live) if (p.alive) { n[p.clan]++; if (p.part < 1) blood[0]++; if (p.part > 0) blood[1]++; } w.ends = w.ends || w.home.map(() => null); w.lost = w.lost || w.home.map(() => ({})); w.count = n;
    for (let i = w.told = w.told || 0; i < w.deaths.length; i++) { const p = w.deaths[i], L = w.lost[p.clan]; L.last = p; (L.log = L.log || []).push({ c: p.cause, t: w.t }); if (L.log.length > 200) L.log.shift(); } w.told = w.deaths.length;
    for (let c = 0; c < K; c++) if (!n[c] && !w.ends[c] && w.lost[c].last) { const why = {}; for (const e of w.lost[c].log) if (w.t - e.t < 10 * C.YEAR) why[e.c] = (why[e.c] || 0) + 1; w.ends[c] = { t: w.t, why, last: w.lost[c].last, blood: blood[c], alone: n.some((m, i) => m && i !== c) }; w.events.push({ k: 'gone', clan: c, ...w.ends[c] }); } else if (n[c]) w.ends[c] = null; } // when a village ends: what its last ten years died of, and how many elsewhere carry its blood
  w.grown = w.home.map(() => 0); for (const p of w.live) { p.back = 0; if (p.alive && adult(p)) w.grown[p.clan]++; if (p.boss && !p.boss.alive) { p.was = p.boss; p.boss = null; } }
  for (let c = 0; c < w.home.length; c++) { const old = w.leads[c]; if (!old || old.alive || old.passed) continue; old.passed = true; // the crown goes to the eldest grown child, or while they are small to the widow or widower; those who backed the parent back the child until they choose otherwise
    const heir = old.kids.filter(q => q.alive && adult(q) && q.clan === c).sort((x, y) => y.years - x.years)[0] || (old.widowOf && old.widowOf.alive && old.widowOf.clan === c ? old.widowOf : null); if (!heir) continue; for (const p of w.live) if (p.alive && p !== heir && p.was === old && (!p.boss || p.boss === old)) { p.boss = heir; p.how = 'heir'; p.sworn = w.t + C.SWORN * .5; } if (old.boss && old.boss.alive && old.boss !== heir) { heir.boss = old.boss; heir.how = 'heir'; } else heir.boss = null; w.heir = w.heir || []; w.heir[c] = heir; }
  for (const p of w.live) { let b = p.boss, i = 0; while (b && b !== p && i++ < 60) b = b.boss; if (b === p) p.boss = null; } // nobody stands under themselves
  for (const p of w.live) { p.top = null; if (p.alive && adult(p)) { let b = p.boss, i = 0; while (b && b.clan === p.clan && b.alive && i++ < 40) { b.back++; p.top = b; b = b.boss; } } } // who backs someone brings along those who back him
  for (let c = 0; c < w.home.length; c++) { let top = null; const old = w.leads[c];
    for (const p of w.live) if (p.alive && p.clan === c && p.back >= (old && old.alive ? Math.max(1, Math.min(C.LEAD, w.grown[c] - 1, w.grown[c] * C.LEADSHARE)) : 1) && (!top || p.back > top.back || (p.back === top.back && p === old))) top = p;
    if (top) { w.did.ruled += .25; const n = { free: 0, fight: 0, heir: 0, named: 0 }; for (const p of w.live) if (p.alive && adult(p) && p.clan === c && p !== top) { let b = p, i = 0; while (b.boss && b.boss !== top && i++ < 40) b = b.boss; if (b.boss === top) n[b.how]++; } top.roseBy = n; }
    if (old && old.alive && top !== old) { // the crown does not hang on one voice more or less
      if ((old.back >= 1 || old.noble && old.noble.alive && old.boss === old.noble) && !(top && top.back > old.back * 1.5) && !(old.lostTo && old.lostTo.alive && old.boss === old.lostTo)) { if (!top) w.did.ruled += .25; top = old; } }
    if (top) { const n = { free: 0, fight: 0, heir: 0, named: 0 }; for (const p of w.live) if (p.alive && adult(p) && p.clan === c && p !== top) { let b = p, i = 0; while (b.boss && b.boss !== top && i++ < 40) b = b.boss; if (b.boss === top) n[b.how]++; } top.roseBy = n; }
    if (old && !old.alive && w.heir && w.heir[c] && w.heir[c].alive && w.grown[c] > 1 && !(top && top.back > w.heir[c].back * 1.5 + 1)) top = w.heir[c]; if (w.heir) w.heir[c] = null;
    if (old && old.alive && old.clan === c && isLed(w, old)) top = old; // nobody is voted out while Ali holds his hand
    if (top === old) continue; w.leads[c] = top; if (top && !top.roseBy) top.roseBy = { free: 0, fight: 0, heir: 0, named: 0 };
    if (old) w.events.push({ k: 'fell', a: old, clan: c, why: !old.alive ? 'dead' : old.clan !== c ? 'wed' : old.lostTo && old.boss === old.lostTo ? 'beaten' : top ? 'passed' : 'left', by: top, years: (w.t - old.since) / C.YEAR }); if (top) top.since = w.t;
    if (top) { const n = top.roseBy; top.rose = HOW.reduce((a, b) => n[b] > n[a] ? b : a); w.did.leaders++; w.events.push({ k: 'lead', a: top, how: top.rose, n: top.back }); } }
}
function senseRank(w, p) {
  const I = p.inp, b = p.boss, S = p.skill, share = q => Math.min(1, q.back / Math.max(3, w.grown ? w.grown[q.clan] : 0)); let k = N6.i;
  if (b && b.alive) { const dx = b.x - p.x, dy = b.y - p.y; look3(I, k, wrap(Math.atan2(dy, dx) - p.h), Math.max(.1, 1 - Math.hypot(dx, dy) / C.SIGHT)); }
  k += C.EYES; I[k++] = b ? 1 : 0; I[k++] = b ? b.words[0] : 0; I[k++] = b ? b.words[1] : 0; I[k++] = w.leads[p.clan] === p ? 1 : 0; I[k++] = share(p);
  p.face = null; if (adult(p)) { let m = C.FACE ** 2; for (const q of w.live) if (q !== p && q.alive && adult(q)) { const d = (q.x - p.x) ** 2 + (q.y - p.y) ** 2; if (d < m) { m = d; p.face = q; } } }
  const q = p.face; if (q) { I[k] = 1; I[k + 1] = q === b ? 1 : 0; I[k + 2] = share(q); I[k + 3] = p.was && (q.mom === p.was || q.dad === p.was) ? 1 : 0; I[k + 4] = kin(p, q) || p.spouse === q ? 1 : 0; I[k + 5] = q.health; I[k + 6] = q.years / 75; I[k + 7] = q.skill.fight; I[k + 8] = q.skill.farm; I[k + 9] = q.skill.build; }
  k += 10; I[k++] = p.struck > 0 ? 1 : 0; I[k++] = S.farm; I[k++] = S.fight; I[k++] = S.build; I[k++] = S.gather; I[k++] = S.herd;
}
const GOODS = ['carry', 'wood', 'stone'], ROOMFOR = { carry: C.CARRY, wood: C.LOAD, stone: C.LOAD };
const spare = (p, q) => { let k = null, m = 0; for (const g of GOODS) { const d = p[g] / ROOMFOR[g] - q[g] / ROOMFOR[g]; if (p[g] >= 1 && q[g] < ROOMFOR[g] && d > m) { m = d; k = g; } } return k; }; // what I have more of than you
function senseClan(w, p) {
  const I = p.inp, f = p.face; let k = N7.i; for (const q of w.live) if (q.alive && q.clan !== p.clan && adult(q)) { const dx = q.x - p.x, dy = q.y - p.y, d2 = dx * dx + dy * dy; if (d2 < C.SIGHT * C.SIGHT) look3(I, k, wrap(Math.atan2(dy, dx) - p.h), 1 - Math.sqrt(d2) / C.SIGHT); }
  k += C.EYES; I[k++] = p.box ? (p.box.clan === p.clan ? 1 : -1) : 0; I[k++] = f ? (f.clan === p.clan ? 1 : -1) : 0; I[k++] = f && spare(p, f) ? 1 : 0; I[k++] = f && spare(f, p) ? 1 : 0; I[k++] = f && f.wantDeal ? 1 : 0; I[k++] = w.wrong[p.clan] > 0 ? 1 : 0;
  I[k++] = bank(w, p.x, p.y) === w.home[p.clan].side ? 1 : -1; I[k++] = p.home2 = Math.min(1, Math.hypot(w.home[p.clan].x - p.x, w.home[p.clan].y - p.y) / 30);
}
/* A deal needs both to want it, and each to have more of something than the other. One piece for one piece. */
function deal(w, p, q) {
  const a = spare(p, q), b = spare(q, p); if (!a || !b || a === b || p.eatT > 0 || q.eatT > 0) return false;
  p[a]--; q[a]++; q[b]--; p[b]++; if (a === 'carry') q.last = true; if (b === 'carry') p.last = true; warm(p, q, .06); warm(q, p, .06); p.eatT = q.eatT = 1; p.act2 = 'deal'; p.traded++; q.traded++; w.did.traded++; if (p.clan !== q.clan) { w.did.abroad++; anger(w, p.clan, q.clan, -C.BARTER); anger(w, q.clan, p.clan, -C.BARTER); } w.events.push({ k: 'deal', a: p, b: q, x: a, y: b }); return true;
}
function dealings(w, p, a, dt) {
  p.words[0] = p.out[27]; p.words[1] = p.out[28]; if (p.truce > 0) p.truce -= dt; if (p.struck > 0) p.struck -= dt;
  p.wantDeal = a.deal; const q = p.face; if (!q || !q.alive) return;
  if (C.CLANS && a.deal && q.wantDeal && deal(w, p, q)) return;
  if (a.strike && !hostile(w, p.clan, q.clan) && p.truce <= 0 && q.truce <= 0 && p.health > C.YIELD) { q.health -= C.BLOW_P * (.6 + .4 * p.health) * (1 + p.skill.fight) * dt; q.struck = .5; q.foeP = p; warm(q, p, -.02); p.food -= .01 * dt; p.brawl = .4; learn(p, 'fight', dt * .5);
    if (q.health < C.YIELD) { q.truce = p.truce = C.TRUCE; w.did.fights++; if (q.clan !== p.clan) { w.did.clash++; w.wrong[q.clan] = C.GRUDGE; anger(w, q.clan, p.clan, C.BEATEN, 'beating'); } follow(w, q, p, 'fight'); q.lostTo = p; w.events.push({ k: 'beat', a: p, b: q }); } }
  else if (a.back && p.boss !== q && (!p.boss || w.t > p.sworn)) follow(w, p, q, p.was && (q.mom === p.was || q.dad === p.was) ? 'heir' : 'free');
}
function sense(w, p) {
  const I = p.inp, E = C.EYES, S2 = C.SIGHT * C.SIGHT; I.fill(0); p.up = height(w, p.x, p.y);
  let wd = S2; for (const q of w.seen) { const dx = q.x - p.x, dy = q.y - p.y, d2 = dx * dx + dy * dy; if (d2 < wd) { wd = d2; p.wx = q.x; p.wy = q.y; } if (d2 < S2) look3(I, 0, wrap(Math.atan2(dy, dx) - p.h), 1 - Math.sqrt(d2) / C.SIGHT); }
  let near = null, nd = C.REACH * C.REACH;
  for (const L of [w.trees, w.crops, w.animals]) for (const t of L) if (t.fruit > 0) { const dx = t.x - p.x, dy = t.y - p.y, d2 = dx * dx + dy * dy; if (d2 < S2) { if (t.lot !== undefined && heldBack(w, p, t)) continue; look3(I, E, wrap(Math.atan2(dy, dx) - p.h), 1 - Math.sqrt(d2) / C.SIGHT); if (d2 < nd && p.years >= (t.crop ? C.KIDPICK : C.REACHES)) { nd = d2; near = t; } } }
  const R = Math.hypot(p.x, p.y);
  for (let e = 0; e < E; e++) { // how far the snow is along each eye
    const a = p.h + (e / (E - 1) - .5) * C.FOV, b = p.x * Math.cos(a) + p.y * Math.sin(a), q = b * b - R * R + C.LAND * C.LAND;
    I[2 * E + e] = R > C.LAND ? 1 : Math.max(0, 1 - (-b + Math.sqrt(Math.max(0, q))) / C.SIGHT);
  }
  p.rd = riverDist(w, p.x, p.y); p.near = near; p.cold = clamp((R - C.LAND) / 4, 0, 1);
  let k = 3 * E;
  I[k++] = 1 - p.water; I[k++] = 1 - p.food; I[k++] = 1 - p.health; I[k++] = p.carry / C.CARRY;
  I[k++] = p.rd < C.RIVER_W + .7 ? 1 : 0; I[k++] = near ? 1 : 0; I[k++] = p.cold; I[k++] = p.v / C.VMAX; I[k++] = 1;
  for (let m = 0; m < NMEM; m++) I[k++] = p.mem[m];
  sensePeople(w, p);
  p.wetland = clamp(1 - (p.rd - C.RIVER_W) / C.WETLAND, 0, 1); if (bank(w, p.x, p.y) === 1) p.wetland = Math.max(p.wetland, C.FERTILE_LAND); if (p.pool) p.wetland = 1; p.spot = C.FARM && p.seeds > 0 && !leaves(w, p, 'farm') && canSow(w, p); k = N2.i;
  I[k++] = p.seeds / C.SEEDS; I[k++] = p.spot ? 1 : 0; I[k++] = p.wetland;
  p.foe = null; let fd = (p.spear > 0 ? C.SPEARREACH : C.HREACH) ** 2; const far = C.SIGHT * (1 + p.up * C.HIGHSIGHT) * (1 - .45 * w.dark), S3 = far * far; // from a hill you see further
  for (const b of w.beasts) { const dx = b.x - p.x, dy = b.y - p.y, d2 = dx * dx + dy * dy; if (d2 < S3) { look3(I, k, wrap(Math.atan2(dy, dx) - p.h), 1 - Math.sqrt(d2) / far); if (d2 < fd) { fd = d2; p.foe = b; } } }
  k += C.EYES; I[k++] = p.foe ? 1 : 0; I[k++] = p.bit > 0 ? 1 : 0;
  if (w.beasts.length) { let n = 0; for (const q of w.live) if (q !== p && q.alive && adult(q) && (q.x - p.x) ** 2 + (q.y - p.y) ** 2 < 25) n++; I[k] = Math.min(1, n / 5); }
  k = N4.i; const see = (list, o, reach, ok) => { let best = null, m = reach * reach; for (const q of list) { if (ok && !ok(q)) continue; const dx = q.x - p.x, dy = q.y - p.y, d2 = dx * dx + dy * dy; if (d2 < S3) look3(I, o, wrap(Math.atan2(dy, dx) - p.h), 1 - Math.sqrt(d2) / far); if (d2 < m) { m = d2; best = q; } } return best; };
  p.rock = see(w.rocks, k, 2.2); const hs = see(w.houses, k + 7, C.ROOM); { const H = w.halls && w.halls[p.clan]; p.duty = H && !whole(H) && (H.x - p.x) ** 2 + (H.y - p.y) ** 2 < C.HALLREACH ** 2 ? H : null; } p.site = p.duty && !ruling(w, p) || hs && !leaves(w, p, 'build') && (!whole(hs) || hs.age > lasts(hs) * .3 || canBetter(p, hs)) ? hs : null; if (p.duty && !ruling(w, p)) p.site = p.duty; const was = p.inside, done = hs && whole(hs); p.inside = done && !(hs.by && hostile(w, p.clan, hs.by.clan)) && (was === hs || (hs.n || 0) < beds(hs) || w.leads[p.clan] === p && hs.hall === p.clan) ? hs : null; if (p.inside && was !== hs) hs.n = (hs.n || 0) + 1; p.full = done && !p.inside;
  const ar = p.spear > 0 ? C.SPEARREACH : C.HREACH; p.game = see(w.animals, k + 14, ar, q => !q.tame); if (p.game && leaves(w, p, 'herd')) p.game = null; p.pet = see(w.animals, k + 21, C.HREACH, q => q.tame); k += 28;
  p.trunk = null; for (const q of w.trees) if (q.up >= 1 && (q.x - p.x) ** 2 + (q.y - p.y) ** 2 < C.REACH ** 2) { p.trunk = q; break; }
  I[k++] = p.rock ? 1 : 0; I[k++] = p.trunk ? 1 : 0; I[k++] = p.wood / C.LOAD; I[k++] = p.stone / C.LOAD; I[k++] = p.spear > 0 ? 1 : 0; I[k++] = p.hoe > 0 ? 1 : 0;
  I[k++] = p.inside ? 1 : p.full ? -1 : 0; I[k++] = p.site ? 1 : 0; I[k++] = w.storm > 0 ? 1 : 0; I[k++] = p.game ? 1 : 0; I[k++] = p.pet ? 1 : 0;
  const P = C.PLACES, B = w.builds, is = (q, t) => q.kind === t && q.parts >= P[t].need; k = N5.i;
  p.well = see(B, k, P.well.reach, q => is(q, 'well')); p.box = see(B, k + 7, P.store.reach, q => is(q, 'store'));
  p.shrine = w.temple ? see([w.temple], k + 14, 2.8) : null; const br = see(B, k + 21, 3, q => is(q, 'bridge')); k += 28;
  let walls = 0; p.site2 = null; for (const q of B) { const d2 = (q.x - p.x) ** 2 + (q.y - p.y) ** 2; if (q.kind === 'wall' && d2 < 16 && q.parts >= P.wall.need) walls++; if (q.kind === 'well' && d2 < wd && q.parts >= P.well.need) { wd = d2; p.wx = q.x; p.wy = q.y; } if (q.parts < P[q.kind].need && d2 < P[q.kind].reach ** 2) p.site2 = q; }
  const T = w.temple, e = 1.2, c = Math.cos(p.h) * e, s = Math.sin(p.h) * e; p.slope = (height(w, p.x + c, p.y + s) - p.up) / e;
  I[k++] = p.well ? 1 : 0; I[k++] = p.box ? 1 : 0; I[k++] = p.box ? p.box.food / C.STOREFULL : 0; I[k++] = p.shrine ? 1 : 0;
  I[k++] = T ? Math.min(1, T.food / 8) : 0; I[k++] = T ? Math.min(1, (T.wood + T.stone + T.tool * 3) / 8) : 0; I[k++] = p.skin / C.SKIN;
  I[k++] = p.slope * 2; I[k++] = (height(w, p.x - s, p.y + c) - p.up) / e * 2; I[k++] = p.up / 6; I[k++] = Math.min(1, walls / 5) ; I[k++] = p.site2 ? 1 : br ? .5 : 0;
  if (C.PEOPLE) senseRank(w, p);
  if (C.CLANS) senseClan(w, p);
  senseBonds(w, p);
  if (C.BLOCKS) senseGround(w, p);
  p.guard = walls; if (p.inside && p.inside.hall === undefined || p.inside && !p.bed) p.bed = p.inside; if (p.bed && !w.houses.includes(p.bed)) p.bed = null;
  // a body feels the way to water more the drier it is, the way home more in the dark and in a storm, and the way to the temple only with the price of a book in the purse and water enough in the body for the way back
  const toward = (x, y, pull = 1) => { const dx = x - p.x, dy = y - p.y, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx) - p.h, n = Math.min(1, d / 6) * pull; I[k++] = Math.sin(a) * n; I[k++] = Math.cos(a) * n; return d; };
  k = N13.i; if (p.wx === p.wx) I[k + 2] = Math.min(1, toward(p.wx, p.wy, .3 + 2.7 * clamp(1.1 - p.water * 1.6, 0, 1)) / 30); k = N13.i + 3; if (p.bed) I[k + 2] = 1 - .7 * Math.min(1, toward(p.bed.x, p.bed.y, .3 + 1.7 * Math.max(w.dark, w.storm > 0 ? 1 : 0) * clamp(p.water * 3, 0, 1)) / 40); k = N13.i + 6;
  I[k++] = p.tired; I[k++] = Math.max(0, 1 - p.water * 4); I[k++] = Math.max(0, 1 - p.food * 4); I[k++] = Math.min(1, walls / 3); if (T && w.book && !p.book) { const want = p.coins >= C.BOOK && Math.hypot(T.x - p.x, T.y - p.y) < C.LIGHT && p.wx === p.wx ? clamp((p.water - .2 - C.TURNBACK * Math.hypot(p.wx - p.x, p.wy - p.y)) * 5, 0, 1) : 0; if (want > 0) { toward(T.x, T.y, 3 * want); I[k] = want; } }
  if (C.BOATS) senseWater(w, p); if (C.MARKET) senseOre(w, p); senseFoes(w, p); senseWar(w, p); senseThirst(w, p); senseFear(w, p); senseCry(w, p); senseBed(w, p); senseWork(w, p);
  if (C.MARKET) senseMarket(w, p); k = N12.i; I[k++] = p.rd < C.RIVER_W - C.SHALLOW && !p.dryfoot ? 1 : 0; I[k++] = Math.min(1.5, (p.pain || 0) * 25); I[k++] = p.duty ? 1 : 0; I[k++] = (w.might || 1) - 1;
  k = N10.i; I[k++] = w.hourS; I[k++] = w.hourC; I[k++] = w.yearS; I[k++] = w.yearC; I[k++] = w.warmth; I[k++] = w.dark; I[k++] = p.shade ? 1 : 0; I[k++] = p.baby ? 1 : 0;
}
/* Enemies. That two villages (or one of them) hold each other for enemies is given: it is what this experiment asks. What they do about it is not: whether they attack, keep away, build walls, rob, give in or hold out a hand.
   hate[a][b] is how much village a holds b for an enemy, 0 to 1. A killing raises it in those who lost someone; two hands held out to each other lower it on both sides, and at nought it is peace. Those in one realm do not fight. */
const headOf = (w, c) => { const R = w.realm; return R && R[c] !== undefined ? R[c] : c; };
const hostile = (w, a, b) => !!w.foes[a][b];
function sides(w) { const K = w.home.length; w.atwar = false; for (let a = 0; a < K; a++) for (let b = 0; b < a; b++) { const f = headOf(w, a) !== headOf(w, b) && !(w.calm[a][b] > w.t) && !(w.pact[a][b] > w.t) && Math.max(w.hate[a][b], w.hate[b][a]) >= C.ANGER; w.foes[a][b] = w.foes[b][a] = f; if (f) w.atwar = true; } }
// what one people does to another is remembered by every village under the same ruler
function anger(w, a, b, v, why) { const A = headOf(w, a), B = headOf(w, b); if (a === b || A === B) return; const was = w.foes[a][b]; for (let x = 0; x < w.home.length; x++) if (headOf(w, x) === A) for (let y = 0; y < w.home.length; y++) if (headOf(w, y) === B) { w.hate[x][y] = clamp(w.hate[x][y] + v, 0, 1); if (v > 0 && w.pact[x][y] > w.t && w.hate[x][y] >= C.ANGER) w.pact[x][y] = w.pact[y][x] = 0; }
  if (v > 0 && why) { const Y = w.why[A + '>' + B] = w.why[A + '>' + B] || {}; Y[why] = (Y[why] || 0) + v; sides(w); if (!was && w.foes[a][b]) { const top = Object.entries(Y).sort((p, q) => q[1] - p[1])[0][0]; w.war.feuds = (w.war.feuds || 0) + 1; w.war['for_' + top] = (w.war['for_' + top] || 0) + 1; w.events.push({ k: 'feud', clan: A, to: B, why: top }); } } }
const power = (w, c) => { const A = headOf(w, c); let n = 0; for (const p of w.live) if (p.alive && adult(p) && headOf(w, p.clan) === A) n += might(p) * (p.spear > 0 || p.craft === 'fight' ? 1 : .35); return n; };
/* Between peoples. Nothing starts as hate. It comes from what is done: a theft, a beating, a death, land taken, a long common border that both want; and it is forgotten little by little. Four times a year. */
function relations(w) { if (w.t < (w.relT || 0)) return; w.relT = w.t + C.YEAR / 4; const K = w.home.length, G = w.lg; for (const H of w.hate) for (let b = 0; b < K; b++) H[b] = Math.max(0, H[b] - C.COOL / 4);
  const B = {}; for (let k = 0; k < w.own.length; k++) { const a = w.own[k]; if (a < 0) continue; for (const [i, j] of [[1, 0], [2, 0], [0, 1], [0, 2]]) { const b = k % G + i < G ? w.own[k + i + j * G] : -1; if (b === undefined || b < 0 || b === a) continue; const x = headOf(w, a), y = headOf(w, b); if (x !== y) { const i = Math.min(x, y) + ',' + Math.max(x, y); B[i] = (B[i] || 0) + 1; } } }
  for (const i in B) { const [x, y] = i.split(',').map(Number); for (const [a, b] of [[x, y], [y, x]]) { const L = w.leads[a]; if (w.count[a] && w.count[b] && !(w.pact[a][b] > w.t)) anger(w, a, b, C.BORDER / 4 * Math.min(1, B[i] / 10) * (L && L.alive ? L.ways.war : .4), 'border'); } } w.border = B;
  for (let c = 0; c < K; c++) { const o = w.over[c]; if (o && w.count[c] && w.count[o.by] && w.t - (o.t || 0) > 2 * C.YEAR && w.r() < .3) { let a = 0, b = 0; for (const p of w.live) if (p.alive && adult(p)) { if (p.clan === c) a += might(p); else if (p.clan === o.by) b += might(p); } if (a > 1.3 * b) { w.over[c] = null; w.realm[c] = c; w.war.risen = (w.war.risen || 0) + 1; w.events.push({ k: 'free', clan: c, by: o.by }); anger(w, o.by, c, .4, 'revolt'); } } } // who was conquered and grows stronger than the conqueror's own village can stand up again
}
/* One ruler goes to another. What they bring, ask for and answer comes from their own ways: war, how ready they are to use force, and deal, how ready to agree. Like the rest of their ways these are inherited, and tried a little differently each year. A ruler on such a visit is not struck. */
function envoy(w, L, M, T) { const c = L.clan, b = M.c, N = w.leads[b], W = L.ways, U = chestOf(w, b); L.sent = L.sent || {}; L.sent[b] = w.t; if (!N || !N.alive || headOf(w, b) === headOf(w, c)) return null; const V = N.ways, a = power(w, c), q = power(w, b), near = kin1(N, L), D = w.war, all = f => { for (let x = 0; x < w.home.length; x++) if (headOf(w, x) === headOf(w, c)) for (let y = 0; y < w.home.length; y++) if (headOf(w, y) === headOf(w, b)) f(x, y); }, tell = (how, o = {}) => { D['e_' + how] = (D['e_' + how] || 0) + 1; w.events.push({ k: 'envoy', a: L, b: N, clan: c, to: b, how, ...o }); return how; };
  const hand = (S, R, n) => { const f = Math.min(S.food, n), m = Math.min(S.coins, n - f); S.food -= f; S.coins -= m; R.food += f; R.coins += m; return f + m; };
  if (hostile(w, c, b)) { const gift = Math.round(8 * W.deal), have = Math.min(gift, T.food + T.coins), tired = Math.min(.5, (w.toll[b] || 0) * .06) + Math.max(0, .4 - N.food); if (V.deal + .4 * near + tired + .05 * have + (a > q ? .15 : -.15) + .2 * w.r() < .45 + .5 * w.hate[b][c]) return tell('refused'); const n = hand(T, U, have); all((x, y) => { w.hate[x][y] = Math.min(w.hate[x][y], .1); w.hate[y][x] = Math.min(w.hate[y][x], .1); w.calm[x][y] = w.calm[y][x] = w.t + C.PEACE * C.YEAR; }); delete w.why[c + '>' + b]; delete w.why[b + '>' + c]; D.peaces++; sides(w); warm(N, L, .2); warm(L, N, .2); return tell('peace', { n }); }
  const need = T.food < 3 ? .5 * w.live.filter(p => p.alive && p.clan === c && p.food < .35).length / Math.max(1, w.count[c]) : 0; // hunger makes hard rulers
  if (W.war + need > W.deal && a > 1.3 * q && !(w.pact[c][b] > w.t)) { if (V.war < .55 && a > 1.5 * q && U.food + U.coins > 0) { const n = hand(U, T, C.TRIBUTE); anger(w, b, c, .1, 'threat'); return tell('tribute', { n }); } anger(w, b, c, .2, 'threat'); anger(w, c, b, .1 + .35 * W.war, 'threat'); return tell('defied'); }
  const foe = w.home.some((_, x) => w.count[x] && hostile(w, c, x) && hostile(w, b, x)), kids = X => X.kids.filter(p => p.alive && adult(p) && !p.spouse && p.clan === X.clan && !(p.preg > 0)); warm(N, L, .15); warm(L, N, .15);
  if (!(w.pact[c][b] > w.t) && Math.max(w.hate[c][b], w.hate[b][c]) < C.ANGER / 2 && W.deal + V.deal + near + (foe ? .4 : 0) + .2 * w.r() > 1.25) { all((x, y) => { w.pact[x][y] = w.pact[y][x] = w.t + C.PACT * C.YEAR; }); let pair = null; for (const x of kids(L)) for (const y of kids(N)) if (!pair && x.sex !== y.sex && !kin(x, y)) pair = x.sex ? [x, y] : [y, x]; if (pair) { const [f, m] = pair, from = f.clan; f.spouse = m; m.spouse = f; f.clan = m.clan; f.boss = null; w.weddings++; w.did.mixed++; w.events.push({ k: 'wed', a: f, b: m, from }); } return tell('ally', { pair }); }
  let n = 0; if (T.food > U.food && U.coins > 0) { n = Math.min(4, T.food, U.coins); T.food -= n; U.food += n; U.coins -= n; T.coins += n; } else if (U.food > 0 && T.coins > 0) { n = Math.min(4, U.food, T.coins); U.food -= n; T.food += n; T.coins -= n; U.coins += n; } anger(w, c, b, n ? -.1 : -.04); anger(w, b, c, n ? -.1 : -.04); return tell(n ? 'trade' : 'talk', { n }); }
const might = p => armed(p) * (.6 + .4 * p.health) * fed(p) * (1 + p.skill.fight); // what one is worth in war: the weapon, the skill and a full stomach, not only the head
const fed = p => .5 + .5 * Math.min(1, 2.5 * Math.min(p.food, p.water));
const armed = p => p.spear > 0 ? (p.steel.spear ? C.IRONMAN : C.SPEARMAN) : 1;
function senseFoes(w, p) {
  p.foeman = p.gate = null; if (!w.atwar || !adult(p)) return; const I = p.inp, S = C.SIGHT, c = p.clan; let k = N21.i, m = (p.spear > 0 ? C.SPEARREACH : C.HREACH) ** 2, us = 0, them = 0, hand = 0, any = false; const r0 = m;
  for (let b = 0; b < w.home.length; b++) if (hostile(w, c, b)) any = true; if (!any) return;
  for (const q of w.live) { if (q === p || !q.alive || !adult(q)) continue; const dx = q.x - p.x, dy = q.y - p.y, d2 = dx * dx + dy * dy; if (d2 > S * S) continue; const near = d2 < C.WARBAND ** 2; if (!hostile(w, c, q.clan)) { if (near && q.clan === c) us++; continue; }
    if (near) them++; look3(I, k, wrap(Math.atan2(dy, dx) - p.h), 1 - Math.sqrt(d2) / S); if (d2 < C.FACE ** 2 && q.a && q.a.hand) hand = 1; if (d2 < m && !q.inside && q.truce <= 0) { m = d2; p.foeman = q; } }
  if (!p.inside) { m = r0; for (const q of w.builds) if (q.clan !== undefined && q.by && q.kind !== 'bridge') { const d2 = (q.x - p.x) ** 2 + (q.y - p.y) ** 2; if (d2 < m && hostile(w, c, q.clan)) { m = d2; p.gate = q; } }
    m = Math.max(m, C.ROOM ** 2); for (const h of w.houses) if (h.by) { const d2 = (h.x - p.x) ** 2 + (h.y - p.y) ** 2; if (d2 < m && hostile(w, c, h.by.clan)) { m = d2; p.gate = h; } } }
  k += C.EYES; const f = p.foeman; I[k++] = f ? 1 : 0; I[k++] = f ? f.health : 0; I[k++] = f && f.spear > 0 ? 1 : 0;
  let best = -1, bd = 1e9; for (let b = 0; b < w.home.length; b++) if (w.count && w.count[b] && hostile(w, c, b)) { const d = Math.hypot(w.home[b].x - p.x, w.home[b].y - p.y); if (d < bd) { bd = d; best = b; } }
  I[k++] = best < 0 ? 0 : w.hate[c][best]; I[k++] = best < 0 ? 0 : w.hate[best][c]; I[k++] = Math.min(1.5, us / 5); I[k++] = Math.min(1.5, them / 5);
  if (best >= 0) { const ang = Math.atan2(w.home[best].y - p.y, w.home[best].x - p.x) - p.h, n = Math.min(1, bd / 6); I[k] = Math.sin(ang) * n; I[k + 1] = Math.cos(ang) * n; I[k + 2] = Math.max(0, 1 - bd / 60); } k += 3; // everyone knows where the enemy lives
  I[k++] = p.gate ? 1 : 0; I[k++] = p.struck > 0 && p.slayer ? 1 : 0; I[k++] = Math.min(1, w.toll[c] / 3); I[k++] = hand; I[k++] = best >= 0 && w.grown ? w.grown[c] / Math.max(1, w.grown[c] + w.grown[best]) - .5 : 0;
}
/* War together. What counts is strength, not heads: an iron spear and skill are worth several bare hands, and walls count for the defenders. A leader may call: the whole village hears it and knows where he is. Whoever wants to is a soldier: he carries a shield and does no other work while he is one. Soldiers side by side cover each other.
   A village falls when enough enemies stand at its middle, more than those who defend it, for long enough: then it gives up a share of what it has and obeys for some years. One alone can never do that. Nobody is told to answer, to march or to stay together. */
const crier = (w, c) => { if (w.camp[c]) return c; const R = headOf(w, c); if (w.camp[R]) return R; for (let b = 0; b < w.camp.length; b++) if (w.camp[b] && w.camp[b].aid.includes(R)) return b; return -1; }; // whose campaign a village hears: its own king's, that of the king it obeys, or an ally's
function senseWar(w, p) {
  p.ranks = 0; if (!C.ARMY || !w.atwar || !adult(p)) return; const I = p.inp, c = p.clan; let foe = -1, bd = 1e9; for (let b = 0; b < w.home.length; b++) if (w.count && w.count[b] && hostile(w, c, b)) { const d = Math.hypot(w.home[b].x - p.x, w.home[b].y - p.y); if (d < bd) { bd = d; foe = b; } } if (foe < 0) return;
  let k = N22.i, n = 0, here = 0; const L = w.leads[c], h = w.home[c]; for (const q of w.live) { if (q === p || !q.alive || !q.soldier) continue; if (q.clan === c) { if ((q.x - p.x) ** 2 + (q.y - p.y) ** 2 < C.RANKED ** 2) n++; } else if ((q.x - h.x) ** 2 + (q.y - h.y) ** 2 < 400 && hostile(w, c, q.clan)) here++; } p.ranks = n;
  const way = (x, y, o) => { const dx = x - p.x, dy = y - p.y, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx) - p.h, m = Math.min(1, d / 5) * 2; I[o] = Math.sin(a) * m; I[o + 1] = Math.cos(a) * m; return d; };
  const cc = crier(w, c), camp = cc < 0 ? null : w.camp[cc], K = camp && w.leads[cc]; if (camp && K && !p.soldier) I[k] = camp.phase === 'muster' ? 1 : .5; else if (camp && K) { const at = camp.phase === 'muster' ? w.home[cc] : K === p ? w.home[camp.to] : K; I[k] = camp.phase === 'muster' ? 1 : .5; I[k + 3] = 1 - Math.min(1, way(at.x, at.y, k + 1) / 40); I[k + 4] = K === p ? 1 : 0; } // first the gathering place in the village, then the king, and for the king the enemy's village
  I[k + 5] = L === p ? 1 : 0; I[k + 6] = p.soldier ? 1 : 0; I[k + 7] = Math.min(1.5, n / 5); I[k + 8] = w.army[c] / Math.max(1, w.grown ? w.grown[c] : 1); I[k + 9] = w.siege[foe] / C.SIEGE; I[k + 10] = w.siege[c] / C.SIEGE; I[k + 11] = Math.min(1.5, here / 5); if (here) way(h.x, h.y, k + 12);
}
const minder = (w, p) => { const b = p.baby, o = b.mom === p ? b.dad : b.mom; return [o, ...w.live].find(z => z && z !== p && z.alive && adult(z) && !z.baby && !z.soldier && z.clan === p.clan && (z.x - p.x) ** 2 + (z.y - p.y) ** 2 < 900); }; // who could take the small one
function enlist(w, p, a) { // an oath: whoever answers a call, or takes up a shield because enemy soldiers are at the homes, stays a soldier until it is over, or until hunger or thirst sends him back
  if (!w.atwar || !adult(p)) { p.soldier = false; return; } const cc = crier(w, p.clan), king = cc >= 0 && w.leads[cc] === p, need = cc >= 0 || w.raided[p.clan] > w.t; if (!need || p.crowned && !king && cc >= 0) { p.soldier = false; return; }
  if (p.baby) { const b = p.baby, q = minder(w, p); if (!q || !(king || a.join)) { p.soldier = false; return; } b.carer = q; q.baby = b; p.baby = null; } // the small one stays with the other parent, or with somebody of the village
  if (p.soldier) { if (!isLed(w, p) && (p.water < .07 || p.food < .06)) { p.soldier = false; p.quit = w.t + 25; w.war.starved = (w.war.starved || 0) + 1; } } else if ((a.join || king || p.craft === 'fight' && p.spear > 0) && p.water > .3 && p.food > .15 && !(p.quit > w.t)) p.soldier = true; }
function wars(w, dt) { // the calls, the armies, and villages that fall
  const K = w.home.length; w.army = Array(K).fill(0); for (const p of w.live) if (p.alive && p.soldier) { w.army[p.clan]++; for (let b = 0; b < K; b++) if (b !== p.clan && (p.x - w.home[b].x) ** 2 + (p.y - w.home[b].y) ** 2 < 484 && hostile(w, b, p.clan)) w.raided[b] = w.t + 8; }
  for (let c = 0; c < K; c++) { const L = w.leads[c], m = w.camp[c]; let to = -1, bd = 1e9; if (L && L.alive && adult(L)) for (let b = 0; b < K; b++) if (w.count && w.count[b] && hostile(w, c, b) && w.hate[c][b] >= C.ANGER) { const d = Math.hypot(w.home[b].x - w.home[c].x, w.home[b].y - w.home[c].y); if (d < bd) { bd = d; to = b; } }
    const over = why => { w.camp[c] = null; w.call[c] = 0; if (L) L.breath = w.t + C.BREATH * (1.4 - L.ways.war); w.war[why] = (w.war[why] || 0) + 1; w.events.push({ k: why, clan: c, a: m.king }); };
    if (!m) { if (to >= 0 && L.a && L.a.call && (isLed(w, L) || L.water > .4 && L.food > .25) && (!L.baby || minder(w, L)) && w.dark < .3 && w.t > (L.breath || 0) && headOf(w, c) === c && crier(w, c) < 0) { const aid = []; for (let x = 0; x < K; x++) if (w.pact[c][x] > w.t && headOf(w, x) === x && w.count[x] && w.leads[x] && w.leads[x].alive && !(w.pact[x][to] > w.t) && w.r() < .3 + .7 * w.leads[x].ways.deal) { aid.push(x); anger(w, x, to, Math.max(0, C.ANGER + .1 - w.hate[x][to]), 'aid'); w.events.push({ k: 'aid', clan: x, to: c, a: w.leads[x], b: L }); w.war.aid = (w.war.aid || 0) + 1; } w.camp[c] = { phase: 'muster', t: w.t, to, king: L, aid }; w.call[c] = 1; w.war.calls = (w.war.calls || 0) + 1; w.events.push({ k: 'warcall', a: L, clan: c, to }); } }
    else if (m.king !== L || !L.alive) over('leaderless'); else if (to < 0 || !w.count[m.to] || !hostile(w, c, m.to)) over('done');
    else if (m.phase === 'muster') { const went = w.t - m.t; const men = went > C.MUSTER[0] ? w.live.filter(p => p.alive && p.soldier && crier(w, p.clan) === c && (p.x - w.home[c].x) ** 2 + (p.y - w.home[c].y) ** 2 < 144).length : 0; if (men >= C.TROOP && L.a.march && L.soldier) { m.phase = 'march'; m.t = w.t; m.n = men; { const T = chestOf(w, c); let g = 0; for (let i = 0; i < C.RATION; i++) for (const p of w.live) if (p.alive && p.soldier && crier(w, p.clan) === c && p.carry < C.CARRY && T.food >= 1) { T.food--; p.carry++; p.last = true; g++; } m.fed = g; w.war.rations = (w.war.rations || 0) + g; } w.war.marches = (w.war.marches || 0) + 1; w.war.marched = (w.war.marched || 0) + m.n; w.events.push({ k: 'march', a: L, clan: c, to: m.to, n: m.n, fed: m.fed }); } else if (went > C.MUSTER[1]) over('stayed'); }
    else if ((m.flee = L.a.flee && w.t - m.t > 5 ? (m.flee || 0) + dt : 0) >= 3) over('fled'); else if (w.t - m.t > C.CAMPAIGN || !L.soldier) over('home'); if (m && w.camp[c] === m && m.phase === 'march' && !m.came) { const h = w.home[m.to]; if ((L.x - h.x) ** 2 + (L.y - h.y) ** 2 < 256) { m.came = w.live.filter(p => p.alive && p.soldier && crier(w, p.clan) === c && (p.x - L.x) ** 2 + (p.y - L.y) ** 2 < 196).length; w.war.arrived = (w.war.arrived || 0) + 1; w.war.arrivedMen = (w.war.arrivedMen || 0) + m.came; w.events.push({ k: 'arrive', a: L, clan: c, to: m.to, n: m.came }); } }
    const o = w.over[c]; if (o && (w.t > o.until || !w.count[o.by] || o.by === c)) { w.over[c] = null; if (w.count[c]) w.events.push({ k: 'free', clan: c, by: o.by }); }
    if (!w.count || !w.count[c]) { w.siege[c] = 0; continue; } const h = w.home[c], by = {}; let def = 0; for (const q of w.walls) if ((q.x - h.x) ** 2 + (q.y - h.y) ** 2 < C.FIELD ** 2 * 1.6 && q.clan === c && def < C.BULWARK[1]) def += C.BULWARK[0]; for (const p of w.live) { if (!p.alive || !adult(p) || p.inside || (p.x - h.x) ** 2 + (p.y - h.y) ** 2 > C.FIELD ** 2) continue; if (p.clan === c) { if (p.truce <= 0) def += might(p); } else if (p.soldier && hostile(w, c, p.clan) && w.hate[p.clan][c] > 0) (by[p.clan] = by[p.clan] || []).push(p); }
    let best = null, top = 0; for (const b in by) { const m = by[b].reduce((a, p) => a + might(p), 0); if (m > top) { top = m; best = b; } } const A = best === null ? [] : by[best];
    if (A.length >= 2 && top >= C.FEW && top >= def * C.MORE) w.siege[c] += dt; else w.siege[c] = Math.max(0, w.siege[c] - dt); if (w.siege[c] < C.SIEGE) continue;
    w.siege[c] = 0; w.falls++; const G = { coins: 0, carry: 0, wood: 0, stone: 0, iron: 0 }; for (const p of w.live) if (p.alive && p.clan === c && adult(p)) for (const g in G) { const n = Math.floor(p[g] * C.SPOILS); p[g] -= n; G[g] += n; } for (const q of w.builds) if (q.kind === 'store' && q.clan === c) { const n = Math.floor(q.food * C.SPOILS); q.food -= n; G.carry += n; }
    w.war.looted += G.coins; const coins = G.coins; A.forEach((p, i) => { p.wins++; p.coins += (coins / A.length | 0) + (i < coins % A.length ? 1 : 0); for (const [g, top] of [['carry', C.CARRY], ['iron', C.LOAD], ['wood', C.LOAD], ['stone', C.LOAD]]) while (G[g] > 0 && p[g] < top) { p[g]--; p[g] += 2; G[g]--; } });
    if (!w.over[c]) w.over[c] = { t: w.t, by: +best, until: w.t + C.REIGN * C.YEAR }; w.events.push({ k: 'conquer', clan: c, by: +best, people: A, n: A.length, def, coins, a: A.find(p => w.leads[p.clan] === p) || A[0] }); }
}
function fight(w, p, a, dt) {
  const f = p.face, both = a.hand && !a.attack && f && f.alive && f.a && f.a.hand && !f.a.attack && w.t > p.shook && w.t > f.shook && hostile(w, p.clan, f.clan); p.heldT = both ? p.heldT + dt : 0; if (both && p.heldT >= C.HOLDOUT) { p.heldT = f.heldT = 0; p.shook = f.shook = w.t + C.HANDSHY; p.truce = f.truce = C.TRUCE; const x = p.clan, y = f.clan, n = w.leads[x] === p || w.leads[y] === f ? C.HATE_CHIEF : C.HATE_HAND; w.hate[x][y] = Math.max(0, w.hate[x][y] - n); w.hate[y][x] = Math.max(0, w.hate[y][x] - n); if (w.hate[x][y] < .01) w.hate[x][y] = 0; if (w.hate[y][x] < .01) w.hate[y][x] = 0; w.war.hands++; w.events.push({ k: 'hand', a: p, b: f }); if (!w.hate[x][y] && !w.hate[y][x]) { w.war.peaces++; w.events.push({ k: 'peace', a: p, b: f }); } return; }
  if (!(a.attack || p.soldier && a.hit) || p.truce > 0 || p.inside) return; const q = p.foeman, hate = q ? w.hate[p.clan][q.clan] : 0, reach = (p.spear > 0 ? C.SPEARREACH : C.HREACH) + .4;
  if (q && q.alive && !q.inside && q.truce <= 0 && hostile(w, p.clan, q.clan) && (q.x - p.x) ** 2 + (q.y - p.y) ** 2 < reach * reach) {
    const n = C.STRIKE * (q.soldier ? q.ranks >= 3 ? C.WALLOFMEN : C.SHIELD : 1) * armed(p) * fed(p) * (.6 + .4 * p.health) * (1 + p.skill.fight) * dt; q.health -= n; q.struck = .5; q.slayer = p; p.harm += n * hate; warm(q, p, -.02); p.food -= .01 * dt; p.brawl = .4; learn(p, 'fight', dt * .5); if (p.spear > 0) p.spear = Math.max(0, p.spear - dt / (C.SPEARLIFE * (p.steel.spear ? C.IRONLIFE : 1)));
    if (q.health > 0 && q.health < C.YIELD && q.a && q.a.yield) { q.truce = p.truce = C.TRUCE; w.war.yielded++; w.did.fights++; w.did.clash++; p.coins += q.coins; w.war.looted += q.coins; q.coins = 0; q.slayer = null; q.struck = 0; follow(w, q, p, 'fight'); q.lostTo = p; w.events.push({ k: 'yield', a: q, b: p }); } }
  else if (p.gate) { const g = p.gate, house = w.houses.includes(g); if (!house && !w.builds.includes(g)) { p.gate = null; return; } p.brawl = .4; p.v *= .6;
    if ((p.tearT += dt * Math.min(1.6, armed(p))) < C.TEAR) return; p.tearT = 0; p.harm += .06 * w.hate[p.clan][house ? g.by.clan : g.clan]; w.war.torn++; if (p.wood < C.LOAD) p.wood++; g.torn = (g.torn || 0) + 1; if (g.torn === 1) w.events.push({ k: 'tear', a: p, b: g.by, what: house ? 'house' : g.kind }); if (--g.parts <= 0) (house ? w.houses : w.builds).splice((house ? w.houses : w.builds).indexOf(g), 1); if (house) for (const z of w.live) if (z.inside === g && !whole(g)) z.inside = null; }
}
function fallen(w, p) { // whoever brought an enemy down takes what he carried; those who lost him hate more
  const q = p.slayer, x = p.clan, y = q.clan; w.war.killed++; if (p.craft) { const Z = (w.losses = w.losses || {})[x] = (w.losses || {})[x] || {}; Z[p.craft] = (Z[p.craft] || 0) + 1; } w.slain2[x]++; w.toll[x]++; q.felledN++; if (x !== y) { anger(w, x, y, C.HATE_KILL, 'killing'); }
  if (q.alive) { q.coins += p.coins; w.war.looted += p.coins; p.coins = 0; for (const [g, top] of [['carry', C.CARRY], ['iron', C.LOAD], ['wood', C.LOAD], ['stone', C.LOAD]]) while (p[g] > 0 && q[g] < top) { p[g]--; q[g]++; if (g === 'carry') q.last = p.last; } if (p.spear > 0 && !(q.spear > 0)) { q.spear = p.spear; q.steel.spear = p.steel.spear; p.spear = 0; } }
  if (w.leads[x] === p && x !== y && C.ARMY) { const lord = w.over[y] ? w.over[y].by : y; if (lord !== x) { w.crowns++; w.over[x] = { t: w.t, by: lord, until: w.t + C.OBEY, crown: true }; for (let b = 0; b < w.home.length; b++) if (w.over[b] && w.over[b].by === x) w.over[b] = null; w.events.push({ k: 'crown', a: q, b: p, clan: x, by: lord }); } } // a rule Ali asked for: when a king is killed in war, his land is ruled by the king who won; the villages that obeyed him are free
  w.events.push({ k: 'killed', a: q, b: p });
}
/* Animals run from people until they are tired. One that is given a fruit stays, gives milk, and has young. */
function animals(w, dt) {
  if (!C.ANIMALS) return; let wild = 0, tame = 0; for (const a of w.animals) a.tame ? tame++ : wild++;
  if (w.t > w.nextA && wild < C.WILD) { w.nextA = w.t + C.NEWWILD; const a = w.r() * 6.283; addAnimal(w, Math.cos(a) * (C.LAND - 1), Math.sin(a) * (C.LAND - 1)); }
  for (let i = w.animals.length; i--;) { const a = w.animals[i]; a.age += dt;
    if (a.hp <= 0) { w.animals.splice(i, 1); w.crops.push({ crop: true, meat: true, x: a.x, y: a.y, ripe: true, age: 0, grow: 1, rate: 0, fruit: Math.round(C.MEAT * C.KINDS[a.kind].meat), full: Math.round(C.MEAT * C.KINDS[a.kind].meat) }); w.did['got_' + a.kind] = (w.did['got_' + a.kind] || 0) + 1; continue; }
    if ((a.turn -= dt) < 0) { a.turn = 1 + w.r() * 3; a.go = w.r() < .5 ? .5 : 0; a.want = w.r() * 6.283; if (!a.tame && w.r() < .35) { a.goal = w.seen[w.r() * w.seen.length | 0]; if (a.land && !a.goal0) for (let t = 0; t < 12 && wildAt(w, a.goal.x + (a.goal.x > a.x ? -4 : 4), a.goal.y) !== a.land; t++) a.goal = w.seen[w.r() * w.seen.length | 0]; } } // wild ones come down to the river to drink
    let v = a.go, want = a.want;
    if (a.tame) { const dx = a.hx - a.x, dy = a.hy - a.y; if (dx * dx + dy * dy > 16) { want = Math.atan2(dy, dx); v = .9; }
      if (a.fruit < 3 && (a.milk += dt * C.KINDS[a.kind].milk) > C.MILK) { a.milk = 0; a.fruit++; }
      if (tame > 1 && w.animals.length < C.MAXA && (a.breed += dt) > C.BREED) { a.breed = 0; const b = addAnimal(w, a.x, a.y); b.kind = a.kind; b.hp = C.AHP * C.KINDS[a.kind].hp; b.tame = true; b.hx = a.hx; b.hy = a.hy; } }
    else { const K = C.KINDS[a.kind]; let m = (C.SCARE * K.shy) ** 2, q = null; for (const p of w.live) { const d = (p.x - a.x) ** 2 + (p.y - a.y) ** 2; if (d < m) { m = d; q = p; } } if (q && a.tired < 4) { want = Math.atan2(a.y - q.y, a.x - q.x); v = C.ASPEED * K.speed; a.tired += dt; } else { if (a.tired > 0) a.tired -= dt * .4; if (a.goal) { const dx = a.goal.x - a.x, dy = a.goal.y - a.y; if (dx * dx + dy * dy < 9) a.goal = null; else { want = Math.atan2(dy, dx); v = 1; } } } }
    if (Math.hypot(a.x, a.y) > C.LAND - 1.5) want = Math.atan2(-a.y, -a.x) + .6;
    a.h = wrap(a.h + clamp(wrap(want - a.h), -5 * dt, 5 * dt)); a.v = v; a.x += Math.cos(a.h) * v * dt; a.y += Math.sin(a.h) * v * dt; }
}
/* Wells, stores, walls and bridges: of what they want now, the strongest wish that can be done here. */
const WIDE = { house: 3.1, store: 2.3, well: 1.7, wall: .8, bridge: 1.6, temple: 3.6 }; // how much room each needs, so nothing stands inside something else
function crowded(w, kind, x, y) { if (C.LANDS && kind === 'house') for (let k = 0; k < w.plot.length; k++) if (w.plot[k]) { const q = mid2(w, k); if ((q.x - x) ** 2 + (q.y - y) ** 2 < 18) return true; } // nobody builds a house in a field
  const R = WIDE[kind], hit = (q, k) => (q.x - x) ** 2 + (q.y - y) ** 2 < (R + k) ** 2; if (w.temple && hit(w.temple, WIDE.temple)) return true;
  for (const h of w.houses) if (hit(h, WIDE.house)) return true; for (const q of w.builds) if (!(kind === 'wall' && q.kind === 'wall') && hit(q, WIDE[q.kind])) return true;
  if (kind !== 'wall') { for (const t of w.trees) if (t.up >= 1 && hit(t, -.6)) return true; for (const t of w.rocks) if (hit(t, t.quarry ? 1.2 : .2)) return true; } return false; }
function room(w, kind, p) { // the nearest free spot within a step or two of the builder
  for (const d of [0, 1.2, 2.1]) for (let i = 0; i < (d ? 8 : 1); i++) { const a = p.h + i * .785, x = p.x + Math.cos(a) * d, y = p.y + Math.sin(a) * d; if (!crowded(w, kind, x, y) && riverDist(w, x, y) > C.RIVER_W + 2.2) return { x, y, h: p.h }; } return null; }
const KINDS = ['well', 'store', 'wall', 'bridge'];
function crossing(w, x, y) { let m = 1e9, k = 1, B = w.rivers[0]; for (const R of w.rivers) for (let i = 1; i < R.length - 1; i++) { const d = (R[i].x - x) ** 2 + (R[i].y - y) ** 2; if (d < m) { m = d; k = i; B = R; } } return { x: B[k].x, y: B[k].y, h: Math.atan2(B[k + 1].y - B[k - 1].y, B[k + 1].x - B[k - 1].x) + Math.PI / 2 }; }
function raise(w, p, a) {
  if (!p.wood && !p.stone) return false; let kind = null, best = a.build ? p.out[15] : 0, spot = null;
  for (let i = 0; i < 4; i++) { const v = p.out[19 + i], k = KINDS[i], P = C.PLACES[k]; if (v <= best) continue;
    if (p.site2 && p.site2.kind === k && w.builds.includes(p.site2)) { kind = k; best = v; spot = p.site2; continue; }
    const s = k === 'bridge' ? crossing(w, p.x, p.y) : k === 'wall' ? { x: p.x, y: p.y, h: p.h } : room(w, k, p); if (!s) continue; let n = 0, close = false; for (const q of w.builds) if (q.kind === k) { if (!q.byHand) n++; if ((q.x - s.x) ** 2 + (q.y - s.y) ** 2 < P.gap ** 2) close = true; }
    if (n >= P.max && !isLed(w, p) || close || (k === 'wall' && crowded(w, k, s.x, s.y)) || Math.hypot(s.x, s.y) > C.LAND - 2) continue;
    if (k === 'bridge' ? p.rd > C.RIVER_W + 1.4 : p.rd < C.RIVER_W + (k === 'well' ? 5 : 1.2)) continue;
    if (w.temple && k !== 'bridge' && (w.temple.x - p.x) ** 2 + (w.temple.y - p.y) ** 2 < 20) continue;
    kind = k; best = v; spot = s; }
  if (!kind) return false;
  if (!spot.kind) { spot = { kind, x: spot.x, y: spot.y, h: spot.h, parts: 0, age: 0, food: 0, hp: C.WALLHP, by: p, clan: p.clan, id: w.ids2 = (w.ids2 || 0) + 1 }; w.builds.push(spot); }
  const v = p.stone ? 2 : 1, need = C.PLACES[kind].need; if (p.stone) p.stone--; else p.wood--; p.workT = C.BUILD * slow(p.skill.build); learn(p, 'build'); p.doing = 'raise'; p.raising = kind; p.built++;
  if ((spot.parts += v) >= need) { spot.parts = need; spot.age = 0; w.did[kind]++; w.events.push({ k: 'raised', a: p, what: kind }); }
  return true;
}
function swap(w, p, a) { // a store and the temple hold things: leave something, or take something
  const T = p.shrine, S = p.box; if ((!T && !S) || p.eatT > 0 || !(a.put || a.take)) return;
  if (a.put && (!a.take || p.out[23] > p.out[24])) { if (p.carry < 1) return; if (T) { T.food++; w.did.offered++; p.offered = (p.offered || 0) + 1; w.events.push({ k: 'offer', a: p }); } else if (S.food < C.STOREFULL) { S.food++; w.did.stored++; } else return; p.carry--; p.eatT = .6; p.act2 = 'put'; return; }
  if (T) { let what = null; if (T.tool > 0 && !p.spear) { T.tool--; p.spear = 1; what = 'tool'; } else if (T.food > 0 && p.carry < C.CARRY + aboard(p)) { T.food--; p.carry++; p.last = true; what = 'food'; } else if (T.stone > 0 && p.stone < C.LOAD) { T.stone--; p.stone++; what = 'stone'; } else if (T.wood > 0 && p.wood < C.LOAD) { T.wood--; p.wood++; what = 'wood'; }
    if (what) { w.did.blessed++; p.blessed = (p.blessed || 0) + 1; p.eatT = .6; p.act2 = 'take'; w.events.push({ k: 'bless', a: p, what }); } }
  else if (S.food > 0 && p.carry < C.CARRY + aboard(p)) { S.food--; p.carry++; p.last = true; p.eatT = .6; p.act2 = 'take'; w.did.unstored++; if (C.CLANS && S.clan !== p.clan) { w.did.stolen++; if (w.wrong[S.clan] <= 0) w.events.push({ k: 'steal', a: p, clan: S.clan }); w.wrong[S.clan] = C.GRUDGE; anger(w, S.clan, p.clan, C.THEFT, 'theft'); } }
}
/* Horses graze and run from people. They come to whoever stands still with fruit in hand. One that was given fruit trusts people for good, stays by whoever fed it, and can be ridden by anyone it stands beside. */
function horses(w, dt) {
  for (const h of w.horses) { h.age += dt; const o = h.rider; if (o) { if (!o.alive || o.mount !== h) { h.rider = null; continue; } h.x = o.x; h.y = o.y; h.h = o.h; h.v = o.v; continue; }
    if ((h.turn -= dt) < 0) { h.turn = 2 + w.r() * 4; h.go = w.r() < .4 ? .8 : 0; h.want = w.r() * 6.283; }
    let v = h.go, want = h.want; const f = h.friend;
    if (h.tame) { if (f && f.alive) { const dx = f.x - h.x, dy = f.y - h.y; if (dx * dx + dy * dy > 20) { want = Math.atan2(dy, dx); v = 2.4; } } else if (f) h.friend = f.kids.find(k => k.alive) || null; }
    else { let m = 9, q = null, lure = null, l = 144; for (const p of w.live) if (p.carry > 0 && p.v < 1) { const d = (p.x - h.x) ** 2 + (p.y - h.y) ** 2; if (d < l) { l = d; lure = p; } } if (lure) { want = Math.atan2(lure.y - h.y, lure.x - h.x); v = l > 3 ? 1.5 : 0; } else for (const p of w.live) { const d = (p.x - h.x) ** 2 + (p.y - h.y) ** 2; if (d < m) { m = d; q = p; } } if (q && h.tired < 3) { want = Math.atan2(h.y - q.y, h.x - q.x); v = C.HSPEED; h.tired += dt; } else if (h.tired > 0) h.tired -= dt * .25; }
    if (Math.hypot(h.x, h.y) > C.LAND - 2) want = Math.atan2(-h.y, -h.x); else if (inDen(w, h.x, h.y, 3)) want = Math.atan2(h.y - w.den.y, h.x - w.den.x);
    h.h = wrap(h.h + clamp(wrap(want - h.h), -4 * dt, 4 * dt)); h.v = v; h.x += Math.cos(h.h) * v * dt; h.y += Math.sin(h.h) * v * dt; }
  if (w.horses.length > 1 && w.horses.length < C.HORSEMAX && w.t > (w.nextF || C.FOAL)) { w.nextF = w.t + C.FOAL; const m = w.horses[w.r() * w.horses.length | 0], k = addHorse(w, m.x, m.y); k.age = 0; if (m.tame) { k.tame = true; k.friend = m.friend; } w.did.foals++; }
}
/* Attachment: who was beside me, who fed me, who hurt me; children take it in faster. It is only remembered here. What it is worth to them is theirs to learn. */
function warm(p, q, n) { const B = p.bonds; let b = B.find(e => e.q === q); if (!b) { if (n <= 0) return; if (B.length >= C.BONDS) { let k = 0; for (let i = 1; i < B.length; i++) if (B[i].v < B[k].v) k = i; if (B[k].v > n * 4) { B[k].v -= n; return; } B.splice(k, 1); } B.push(b = { q, v: 0 }); } b.v = clamp(b.v + n * (1 - Math.max(0, b.v)), -1, 1); }
const bond = (p, q) => { for (const b of p.bonds) if (b.q === q) return b.v; return 0; };
function attach(w, dt) { for (const p of w.live) { if (!p.alive) continue; if (p.lx === undefined) { p.lx = p.x; p.ly = p.y; } const e = dt / (C.YEAR * .5); p.lx += (p.x - p.lx) * e; p.ly += (p.y - p.ly) * e; if (p.bonds.some(b => !b.q.alive)) p.bonds = p.bonds.filter(b => b.q.alive); const g = C.WARM * dt * (adult(p) ? 1 : 3); for (const q of w.live) if (q !== p && q.alive && (q.x - p.x) ** 2 + (q.y - p.y) ** 2 < C.CLOSE ** 2) warm(p, q, g);
  for (const k in p.skill) if (!(p.book && p.book.trade === k)) p.skill[k] *= 1 - C.FADE * dt;
  if (!adult(p) && p.years > C.NURSE) for (const q of [p.mom, p.dad]) if (q && q.alive && (q.x - p.x) ** 2 + (q.y - p.y) ** 2 < C.CLOSE ** 2) for (const j in p.skill) if (q.skill[j] > p.skill[j] && !(q.book && q.book.trade === j)) { const g2 = C.TEACH * dt * (q.skill[j] - p.skill[j]) * 3; p.skill[j] += g2; w.did.taught += g2; }
  if (adult(p) && p.mom) { w.did.grownT += dt; if ((p.x - p.bx) ** 2 + (p.y - p.by) ** 2 < 225) w.did.home += dt; } } }
/* Watching: a child looks at the grown person beside it who is doing best and whom it is closest to, and its own mind shifts a little towards doing the same in that place.
   Only the last step of the mind changes (what a feeling leads to), and what was taken in goes on to its own children. Nobody says what is worth copying. */
const wh = new Float32Array(NH);
function copy(w, p) {
  let q = null, m = -1; for (const z of w.live) if (z !== p && z.alive && z.a && adult(z)) { const d = Math.hypot(z.x - p.x, z.y - p.y); if (d < C.WATCH) { const v = z.health + z.food + z.water + 2 * Math.max(0, bond(p, z)) - d / C.WATCH; if (v > m) { m = v; q = z; } } } if (!q) return;
  const W = p.gene.w, I = q.inp, O = q.out; let k = 0, s2 = 1; for (let h = 0; h < NH; h++) { let s = 0; for (let i = 0; i < NIN; i++) if (I[i] !== 0) s += W[k + i] * I[i]; k += NIN; wh[h] = Math.tanh(s); s2 += wh[h] * wh[h]; }
  for (let o = 0; o < NOUT; o++, k += NH + 1) { if (o >= 5 && o < 5 + NMEM) continue; let s = W[k]; for (let h = 0; h < NH; h++) s += W[k + 1 + h] * wh[h]; const e = O[o] - Math.tanh(s); if (Math.abs(e) < .1) continue; const g = C.HEED * e * 2 / s2; W[k] += g; for (let h = 0; h < NH; h++) W[k + 1 + h] += g * wh[h]; }
  w.did.copied++; const T = p.taught = p.taught || new Map(); T.set(q, (T.get(q) || 0) + 1);
}
function senseBonds(w, p) {
  const I = p.inp, far = C.SIGHT; let k = N8.i, m = C.HREACH ** 2; p.steed = null;
  for (const h of w.horses) { if (h.rider) continue; const dx = h.x - p.x, dy = h.y - p.y, d2 = dx * dx + dy * dy; if (d2 < far * far) look3(I, k, wrap(Math.atan2(dy, dx) - p.h), 1 - Math.sqrt(d2) / far); if (d2 < m) { m = d2; p.steed = h; } }
  k += C.EYES; I[k++] = p.steed ? (p.steed.tame ? 1 : -1) : 0; I[k++] = p.mount ? 1 : 0;
  let hurt = 0; for (const b of p.bonds) { const q = b.q; if (!q.alive || b.v <= 0) continue; const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy); if (d < far) { look3(I, k, wrap(Math.atan2(dy, dx) - p.h), b.v * (1 - d / far)); if (q.bit > 0 || q.struck > 0) hurt = Math.max(hurt, b.v); } }
  k += C.EYES; const f = p.face; I[k++] = f ? bond(p, f) : 0; I[k++] = hurt;
  const bx = p.bx - p.x, by = p.by - p.y, bd = Math.hypot(bx, by), ba = wrap(Math.atan2(by, bx) - p.h), n = Math.min(1, bd / 30); I[k++] = Math.sin(ba) * n; I[k++] = Math.cos(ba) * n; I[k++] = n;
  const ex = w.den.x - p.x, ey = w.den.y - p.y, ed = Math.hypot(ex, ey), ea = wrap(Math.atan2(ey, ex) - p.h), z = Math.max(0, 1 - (ed - w.den.r) / 25); I[k++] = Math.sin(ea) * Math.min(1, z); I[k++] = Math.cos(ea) * Math.min(1, z); I[k++] = ed < w.den.r + 3 ? 1 : 0;
}
/* Boats: wood put together at the water's edge. One goes only where there is water, faster than legs, and holds more than hands. What is left in it stays in it for whoever sits down next. */
const HELD = ['carry', 'wood', 'stone', 'iron'];
function ashore(p, w) { const b = p.mount; if (b && b.boat && w) for (const t of [.8, -.8, 1.57, -1.57, 0, 3.14]) { const x = p.x + Math.cos(p.h + t) * 2.4, y = p.y + Math.sin(p.h + t) * 2.4; if (riverDist(w, x, y) > C.RIVER_W) { p.x = x; p.y = y; p.v = 0; break; } } if (b && b.boat) { const over = spill(p); for (const g of HELD) b.hold[g] += over[g]; } if (b) b.rider = null; p.mount = null; }
/* Sleep. Being awake makes drowsy, the dark much more so. At rest the drowsy nod off, and in the end the body sleeps where it stands.
   Nothing sees, works or defends itself asleep; a bite, great thirst or a cry close by wakes it. Where to be by then, and who stays up, is theirs to find out. */
const HANDWORK = { make: 1, tame: 1 }; // what takes deft hands and not strength
const DREAM = { turn: 0, speed: 0 };
const rnd = w => Math.sqrt(-2 * Math.log(1 - w.r())) * Math.cos(6.283 * w.r());
/* Someone led by hand (w.led = { p, cmd }). Their own mind keeps thinking underneath and has the body back the moment they are let go. A command says what is wanted; the body still has to walk there, needs wood to build and seed to sow,
   and gets thirsty, hungry and hurt like any other. cmd.k: go, drink, eat, pick, wood, stone, mine, sow, house, well, store, wall, bridge, spear, hoe, hunt, fight, feed. */
const isLed = (w, p) => !!w.led && w.led.p === p;
function take(w, p) { if (!p.alive || p.years < C.REACHES || p.act === 'carried') return false; w.led = { p, cmd: null, msg: '' }; p.asleep = false; p.jolt = C.JOLT; w.did.led = (w.did.led || 0) + 1; return true; }
function free1(w) { w.led = null; }
const noHouse = (w, x, y) => w.houses.length >= C.MAXH || Math.hypot(x, y) > C.LAND - 3 || riverDist(w, x, y) < C.RIVER_W + 1.6 || crowded(w, 'house', x, y) || w.houses.some(q => (q.x - x) ** 2 + (q.y - y) ** 2 < 14);
function order(w, k, x, y, t) { if (!w.led) return; if (k === 'house' && !t && noHouse(w, x, y)) { w.led.cmd = null; w.led.msg = 'هنا ما يصير بيت، جرّب مكان ثاني'; return; } w.led.cmd = { k, x, y, t, n: 0, left: 90, old: w.builds.filter(q => q.kind === k && q.parts >= C.PLACES[k].need) }; w.led.msg = ''; }
function toward(w, p, x, y, stop) { let gx = x, gy = y; const d0 = Math.hypot(x - p.x, y - p.y); // round by a bridge if there is one not too far
  let wet = false; for (let i = 1; i < 12 && !wet; i++) { const u = i / 12; wet = riverDist(w, p.x + (x - p.x) * u, p.y + (y - p.y) * u) < C.RIVER_W - .1; } const V = w.led; if (!V.goal || (V.goal.x - x) ** 2 + (V.goal.y - y) ** 2 > 4) { V.goal = { x, y }; V.used = []; } if (wet && d0 > 2 && riverDist(w, x, y) > C.RIVER_W) { let b = null, m = d0 * 1.8 + 14; for (const q of w.builds) if (q.kind === 'bridge' && q.parts >= C.PLACES.bridge.need && !V.used.includes(q)) { const d = Math.hypot(q.x - p.x, q.y - p.y) + Math.hypot(q.x - x, q.y - y); if (d < m) { m = d; b = q; } }
    if (b) { const c = Math.cos(b.h), n = Math.sin(b.h), e = s => ({ x: b.x + 3.4 * s * c, y: b.y + 3.4 * s * n }), A = e(1), B = e(-1), far = (A.x - x) ** 2 + (A.y - y) ** 2 < (B.x - x) ** 2 + (B.y - y) ** 2 ? A : B, near = far === A ? B : A, dx = p.x - b.x, dy = p.y - b.y, on = Math.abs(dy * c - dx * n) < 1 && dx * dx + dy * dy < 16; if ((far.x - p.x) ** 2 + (far.y - p.y) ** 2 < 1.5) V.used.push(b); const g = on ? far : near; gx = g.x; gy = g.y; } }
  const err = wrap(Math.atan2(gy - p.y, gx - p.x) - p.h), there = d0 <= stop; return { there, turn: there ? 0 : clamp(err * 2.5, -1, 1), speed: there ? 0 : Math.abs(err) > 1.2 ? .15 : Math.min(1, .35 + d0 * .3) }; }
function lead(w, p, dt) { const L = w.led, M = L.cmd, a = { turn: 0, speed: 0 }, O = p.out; O.fill(0); p.say = -1; if (p.food < .5 && p.carry > 0) a.eat = true; if (p.water < .6) a.drink = true; if (p.soldier && p.foeman && (!M || M.k !== 'warhome')) a.attack = true; if (!M) return a;
  const end = m => { L.cmd = null; L.msg = m || ''; return a; }, go = (x, y, r) => { const g = toward(w, p, x, y, r); a.turn = g.turn; a.speed = g.speed; return g.there; }, near = (l, ok) => { let b = null, m = 1e9; for (const q of l) if (ok(q)) { const d = (q.x - p.x) ** 2 + (q.y - p.y) ** 2; if (d < m) { m = d; b = q; } } return b; };
  { const g = p.wood + p.stone + p.carry + p.seeds + p.built; if (g !== M.g) { M.g = g; M.left = Math.max(M.left, 45); } } // something is getting done
  if (p.workT <= 0 && p.sowT <= 0) M.left -= dt; if (M.left <= 0 && !L.need) return end('ما گدر يكمّل'); const busy = p.workT > 0 || p.sowT > 0;
  const chop = t => { if (go(t.x, t.y, C.REACH * .8)) { a.gather = true; p.trunk = t; p.rock = null; p.lode = null; } }, crack = t => { if (go(t.x, t.y, 1.7)) { a.gather = true; p.rock = t; p.lode = null; } };
  const wood = () => { const t = M.t && M.t.wood > 0 && M.t.up >= 1 ? M.t : near(w.trees, t => t.up >= 1 && t.wood > 0); if (t) chop(t); return !!t; }, stone = () => { const t = M.t && M.t.stone > 0 ? M.t : near(w.rocks, t => t.stone > 0); if (t) crack(t); return !!t; };
  const fruit = () => { const t = near([...w.trees, ...w.crops], t => t.fruit > 0); if (t && go(t.x, t.y, 1.2)) { a.pick = true; p.near = t; } return !!t; };
  if (p.water < .22 && M.k !== 'drink') L.need = 'drink'; else if (p.food < .15 && M.k !== 'eat' && !L.need) L.need = 'eat'; // the body comes first when it is close to giving up, then back to what was asked
  if (L.need && p.workT <= 0 && p.sowT <= 0) { if (L.need === 'drink') { const c = crossing(w, p.x, p.y); if (p.water > .85) L.need = ''; else if (p.rd < C.RIVER_W + .6 || p.well) a.drink = true; else go(c.x, c.y, .3); } else if (p.food > .6) L.need = ''; else if (p.carry > 0) a.eat = true; else if (!fruit()) L.need = ''; L.msg = L.need === 'drink' ? 'عطشان، يشرب أول' : L.need ? 'جوعان، ياكل أول' : ''; return a; }
  switch (M.k) {
    case 'go': if (go(M.x, M.y, .5)) return end(); break;
    case 'strike': { const t = M.t; if (!t || !t.alive || t.truce > 0) return end(t && t.alive ? 'استسلم' : 'انكتل'); if (!hostile(w, p.clan, t.clan)) return end('مو عدو'); if (p.health < .15) return end('مجروح هواية'); go(t.x, t.y, 1); if (p.foeman) { a.attack = true; M.left = 60; } break; }
    case 'warcall': case 'warmarch': case 'warhome': { const c = p.clan, m = w.camp[c]; if (w.leads[c] !== p || headOf(w, c) !== c) return end('هذا أمر الملك بس'); // the ruler's three words, said by whoever holds his hand
      if (M.k === 'warhome') { if (!m) return end('ماكو جيش طالع'); a.flee = true; M.left = 60; break; }
      if (!m) { if (M.k === 'warmarch' || M.said) return end(M.said ? 'خلصت الحملة' : 'نادي الجيش أول'); let to = -1, d = 1e9; for (let b = 0; b < w.home.length; b++) if (w.count[b] && headOf(w, b) !== c && !(w.pact[c][b] > w.t)) { const e = Math.hypot(w.home[b].x - p.x, w.home[b].y - p.y) + (hostile(w, c, b) ? 0 : 500); if (e < d) { d = e; to = b; } } if (to < 0) return end('ماكو أحد تحاربه'); if (!hostile(w, c, to) || w.hate[c][to] < C.ANGER) { for (const Z of [w.calm]) Z[c][to] = Z[to][c] = 0; anger(w, c, to, Math.max(.01, C.ANGER + .1 - w.hate[c][to]), 'order'); } if (w.dark >= .3) { L.msg = 'ينتظر الصبح حتى ينادي'; M.left = 60; break; } p.breath = 0; a.call = true; go(w.home[c].x, w.home[c].y, 2); if (M.left < 5) return end('ما گدر ينادي هسه، لازم ياكل ويشرب أول'); break; }
      M.said = true; M.left = 60; if (m.phase === 'muster') { a.march = M.k === 'warmarch'; go(w.home[c].x, w.home[c].y, 2); if (M.k === 'warcall') L.msg = 'الجيش يتجمع. دوس «امشوا» من يكملون 3'; } else { const h = w.home[m.to]; go(h.x, h.y, 3); } break; }
    case 'drink': { if (p.water > .96) return end('شرب وارتوى'); const c = crossing(w, p.x, p.y); if (p.rd < C.RIVER_W + .6 || p.well) a.drink = true; else go(c.x, c.y, .3); break; }
    case 'eat': if (p.food > .93) return end('شبع'); if (p.carry > 0) a.eat = true; else if (!fruit()) return end('ماكو أكل قريب'); break;
    case 'pick': { const t = M.t; if (!t || t.fruit <= 0 || p.carry >= C.CARRY + aboard(p)) return end(p.carry >= C.CARRY + aboard(p) ? 'ما يشيل أكثر' : ''); if (go(t.x, t.y, 1.2)) { a.pick = true; p.near = t; } a.eat = false; break; }
    case 'wood': if (p.wood >= C.LOAD + aboard(p)) return end('ما يشيل خشب أكثر'); if (!wood()) return end('ماكو شجر'); break;
    case 'stone': if (p.stone >= C.LOAD + aboard(p)) return end('ما يشيل حجر أكثر'); if (!stone()) return end('ماكو حجر'); break;
    case 'mine': { const t = M.t; if (!t || t.left <= 0 || t.kind === 'iron' && p.iron >= C.LOAD + aboard(p)) return end(); if (go(t.x, t.y, 1.6)) { a.gather = true; p.lode = t; p.rock = p.trunk = null; } break; }
    case 'sow': { if (M.n >= 6) return end('زرع 6 بذور'); if (p.seeds <= 0) { if (M.n && !busy) return end('خلصت البذور، زرع ' + M.n); if (p.carry > 0) a.eat = true; else if (!fruit()) return end('ماكو بذور'); break; } if (busy) break; const r = 1.15 * Math.sqrt(M.i || 0), g = (M.i || 0) * 2.4; if (go(M.x + r * Math.cos(g), M.y + r * Math.sin(g), .45)) { p.spot = canSow(w, p); if (p.spot) { a.plant = true; M.n++; M.left = 90; } M.i = (M.i || 0) + 1; if (M.i > 40) return end('الأرض هنا ما تنزرع أكثر'); } break; }
    case 'house': { let h = M.t; if (h && !w.houses.includes(h)) return end(); if (h && whole(h) && !(h.age > lasts(h) * .3) && !(M.up && canBetter(p, h))) return end(M.up ? 'هذا البيت يحتاج ماهر أكثر حتى يتطور' : 'كمّل البيت'); if (p.wood + p.stone <= 0) M.load = true; if (p.wood >= C.LOAD + aboard(p) || p.stone >= C.LOAD + aboard(p)) M.load = false; if (!busy && M.load) { const t = M.t; M.t = null; const ok = wood() || stone(); M.t = t; if (!ok) return end('ماكو خشب ولا حجر'); break; }
      if (go(M.x, M.y, 1.6)) { if (!h) { if (noHouse(w, M.x, M.y)) return end('هنا ما يصير بيت، جرّب مكان ثاني'); h = M.t = { x: M.x, y: M.y, parts: 0, age: 0, by: p, h: Math.atan2(M.y - p.y, M.x - p.x) }; w.houses.push(h); } if (M.up && tier(h) + 1 === 3 && !(p.stone > 0) && !(p.iron > 0)) return end('يحتاج حجر وحديد'); a.build = true; O[15] = 1; p.site = h; if (!busy) M.left = 90; } break; }
    case 'well': case 'store': case 'wall': case 'bridge': { const P = C.PLACES[M.k], done = w.builds.find(q => q.kind === M.k && q.parts >= P.need && !M.old.includes(q) && (q.x - M.x) ** 2 + (q.y - M.y) ** 2 < 40); if (done) return end('كمّل'); if (p.wood + p.stone <= 0) M.load = true; if (p.wood >= C.LOAD + aboard(p) || p.stone >= C.LOAD + aboard(p)) M.load = false; if (!busy && M.load) { if (!(wood() || stone())) return end('ماكو خشب ولا حجر'); break; } const c = M.k === 'bridge' ? crossing(w, M.x, M.y) : M, q = w.builds.find(q => q.kind === M.k && q.parts < P.need && (q.x - c.x) ** 2 + (q.y - c.y) ** 2 < 30); if (M.k === 'bridge' ? p.rd < C.RIVER_W + 1.2 && Math.hypot(p.x - c.x, p.y - c.y) < 5 || go(c.x, c.y, 1) : go(M.x, M.y, .6)) { a.turn = a.speed = 0; O[19 + KINDS.indexOf(M.k)] = 1; p.site2 = q || null; if (!busy) { if ((M.tries = (M.tries || 0) + 1) > 30 && !q) return end('هنا ما يصير، جرّب مكان ثاني'); } if (q) M.left = Math.max(M.left, 30); } break; }
    case 'book': { const T = w.temple; if (p.book && p.book.own) return end('عنده كتاب، وواحد يكفيه'); if (M.told === undefined) M.told = p.coins; if (!go(T.x, T.y, 2.2)) { M.left = Math.max(M.left, 20); break; } p.shrine = T; if (!w.book) return end('ماكو كتاب هسه، واحد ينزل كل سنة'); if (p.coins < C.BOOK) return end('الكتاب بـ' + C.BOOK + ' نحاسة، وعنده ' + p.coins); a.book = true; break; }
    case 'road': { if (p.stone <= 0) M.load = true; if (p.stone >= C.LOAD + aboard(p)) M.load = false; if (!busy && M.load) { const t = M.t; M.t = null; const ok = stone(); M.t = t; if (!ok) return end('ماكو حجر'); break; } if (busy) break; if (!paveable(w, M.x, M.y)) { let b = null, m = 36; const x0 = M.x, y0 = M.y; for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) { const x = Math.round(x0) + i, y = Math.round(y0) + j, d = i * i + j * j; if (d < m && paveable(w, x, y) && w.wear[cell(w, x, y)] >= C.TROD) { m = d; b = { x, y }; } } if (!b || M.n >= 12) return end(M.n ? 'رصف الدرب' : 'هنا ما ينرصف، جرّب مكان ثاني'); M.x = b.x; M.y = b.y; } if (go(M.x, M.y, 1.2)) { p.stone--; const n = pave(w, M.x, M.y, p); p.lain = (p.lain || 0) + n; M.n++; p.workT = C.LAY * slow(p.skill.build); p.doing = 'lay'; learn(p, 'build', .5); M.left = 90; } break; }
    case 'spear': case 'hoe': { const n = p[M.k] > 0 ? 1 + p.ware[M.k] : 0; if (M.was === undefined) M.was = n; if (n > M.was) return end('سوّاها'); if (n > wares(p)) return end('عده هواية منها'); if (busy) break; if (!p.wood) { if (!wood()) return end('ماكو شجر'); } else if (!p.stone && !p.iron) { if (!stone()) return end('ماكو حجر'); } else { a[M.k] = true; O[M.k === 'spear' ? 13 : 14] = 1; } break; }
    case 'hunt': { const t = M.t; if (!w.animals.includes(t)) { const m = near(w.crops, c => c.meat && c.fruit > 0 && (c.x - p.x) ** 2 + (c.y - p.y) ** 2 < 25); if (m) { M.k = 'pick'; M.t = m; } else return end(); break; } if (go(t.x, t.y, (p.spear > 0 ? C.SPEARREACH : C.HREACH) * .8)) { a.hunt = true; p.game = t; } break; }
    case 'fight': { const t = M.t; if (!w.beasts.includes(t) || t.hp <= 0) return end('انكتل الوحش'); if (p.health < .15) return end('مجروح هواية'); go(t.x, t.y, .8); if (p.foe) a.hit = true; break; }
    case 'feed': { const t = M.t; if (!t || !t.alive) return end(); if (p.carry <= 0) return end('ما عنده أكل ينطيه'); a.eat = false; if (go(t.x, t.y, 1.5)) { p.carry--; t.food = Math.min(1, t.food + C.FRUIT_FOOD); warm(t, p, .15); warm(p, t, .05); return end('طعّم ' + t.name); } break; }
  }
  if (busy) a.speed = 0; return a; }
function drowse(w, p, dt) {
  const D = C.DROWSY; if (p.jolt > 0) p.jolt -= dt; if (p.soldier) { p.asleep = false; return; } if (p.asleep && w.raided[p.clan] > w.t && adult(p) && w.r() < .02) { p.asleep = false; p.jolt = C.JOLT; } // no sleep on a campaign, and shouting wakes a village that is attacked
  if (p.asleep) { p.sleepy = Math.max(0, p.sleepy - dt / (p.inside ? D[2] : D[3])); if (p.bit > 0 || p.water < .15) { p.asleep = false; p.jolt = C.JOLT; } else if (p.sleepy <= 0 && w.dark < .5) p.asleep = false; else if (w.beasts.length && (w.n + p.id) % 10 === 0 && w.live.some(q => q.scared && !q.inside && !q.asleep && q.years < C.ADULT && (q.x - p.x) ** 2 + (q.y - p.y) ** 2 < 100)) { p.asleep = false; p.jolt = C.JOLT; } }
  else { p.sleepy = Math.min(1, p.sleepy + dt / (w.dark > .5 ? D[1] : D[0])); if (!(p.jolt > 0) && p.water > .2 && !(p.mount && p.mount.boat) && p.rd >= C.RIVER_W + .3 && (p.sleepy >= 1 || (p.a.speed < .2 && p.workT <= 0 && p.sleepy > (p.inside ? C.NOD : C.DOZE)))) { p.asleep = true; w.did.slept++; } }
}
/* Crafts. Nobody is given one. Each village lacks something at any time: food, roofs, tools, safety, wood and stone; that calls everyone.
   Who answers depends on the gift they were born with (their parents' and a little chance), on what their hands already do well (learned beside their parents, faded if not used), and on how many answer already. */
const CRAFTS = ['farm', 'fight', 'build', 'gather', 'herd', 'smith', 'fish'];
function needs(w) {
  w.calls = w.home.map((_, c) => { const P = w.live.filter(p => p.alive && p.clan === c), A = P.filter(adult), n = P.length || 1, m = A.length || 1, share = {}; for (const k of CRAFTS) share[k] = 0; for (const p of A) if (p.craft) share[p.craft] += 1 / m;
    const hungry = clamp(1.7 - 2 * P.reduce((t, p) => t + p.food, 0) / n, 0, 1), beds2 = w.houses.reduce((t, h) => { if (C.STEPS ? !whole(h) && h.age > 30 : !whole(h)) return t; let k = -1, m = 1e9; w.home.forEach((o, i) => { const d = (h.x - o.x) ** 2 + (h.y - o.y) ** 2; if (d < m && (i === c || w.count && w.count[i])) { m = d; k = i; } }); return t + (k === c ? beds(h) : 0); }, 0), roof = clamp(1 - beds2 / n, 0, 1), tools = A.filter(p => !(p.spear > 0) || !(p.hoe > 0)).length / m, eaten = w.deaths.filter(d => d.cause === 'beast' && d.clan === c && d.diedAt > w.t - 2 * C.YEAR).length;
    const lack = { farm: C.RULE ? C.BREAD[0] + C.BREAD[1] * hungry : .35 + .5 * hungry, herd: .15 + .4 * hungry, fish: .15 + .4 * hungry, build: roof, smith: tools * .7, gather: .45 * Math.max(roof, tools), fight: clamp(.25 + eaten / n * 6, 0, 1) }; for (const k of CRAFTS) lack[k] /= 1 + 5 * share[k]; return lack; });
}
function choose(w, p) {
  const N = w.calls && w.calls[p.clan]; if (!N) return; let b = null, m = -9; for (const k of CRAFTS) { const strong = k === 'fight' || k === 'build' || k === 'gather' ? p.brawn : 1, v = (.7 * p.skill[k] + .35 * p.gift[k]) * strong + C.CALL * N[k] + (C.RULE && w.chest && w.chest[p.clan] && w.chest[p.clan].focus === k && w.t < w.chest[p.clan].focusT && w.leads[p.clan] && (p.boss === w.leads[p.clan] || p.top === w.leads[p.clan]) ? C.FOCUS : 0) + (C.CROWN && k === 'fight' && w.leads[p.clan] && w.chest && w.chest[p.clan] && w.chest[p.clan].food + w.chest[p.clan].coins > 6 ? C.PAID * w.leads[p.clan].ways.wage : 0) + (p.craft === k ? C.HOLDS : 0); if (v > m) { m = v; b = k; } }
  if (b !== p.craft) { p.craft = b; p.field = p.lot = null; }
}
// where one's own work is to be done now, and what the hands do there: { x, y, at, act }
function workplace(w, p) {
  const H = w.home[p.clan], near = (L, ok) => { let b = null, m = C.FARWORK ** 2; for (const q of L) { const d = (q.x - p.x) ** 2 + (q.y - p.y) ** 2; if (d < m && ok(q)) { m = d; b = q; } } return b; }, go = (q, at, act) => q ? { x: q.x, y: q.y, at: !!at, act } : null, home = () => go(H, (H.x - p.x) ** 2 + (H.y - p.y) ** 2 < 25, 41);
  const wood = () => go(near(w.trees, t => t.up >= 1 && t.wood > 0), p.trunk && p.trunk.wood > 0, 12), stone = () => go(near(w.rocks, t => t.stone > 0), p.rock && p.rock.stone > 0, 12);
  if (ruling(w, p)) { let M; try { M = matter(w, p); } catch (e) { p.matter = null; w.did.slips = (w.did.slips || 0) + 1; w.slip = e.stack; return null; } /* a slip in a ruler's thinking must not stop the whole land; it is counted and the tests look at it */ return { x: M.x, y: M.y, at: M.k === 'sit' && (M.x - p.x) ** 2 + (M.y - p.y) ** 2 < 25, act: 41 }; }
  switch (p.craft) {
    case 'farm': if (p.lot2 !== undefined) { const q = mid2(w, p.lot2), R = C.SQUARE / 2 + .3, own = c => Math.abs(c.x - q.x) < R && Math.abs(c.y - q.y) < R; if (p.carry < C.CARRY) { const c = near(w.crops, c => c.fruit > 0 && own(c)); if (c) return go(c, p.near && p.near.fruit > 0, 3); }
      if (p.seeds > 0) { if (own(p) && p.spot) return { x: p.x, y: p.y, at: true, act: 10 }; if (!p.field || (p.field.x - p.x) ** 2 + (p.field.y - p.y) ** 2 < 1.5) { p.field = null; for (let i = 0; i < 10 && !p.field; i++) { const x = q.x + (w.r() - .5) * C.SQUARE, y = q.y + (w.r() - .5) * C.SQUARE; if (!w.crops.some(c => (c.x - x) ** 2 + (c.y - y) ** 2 < C.SPACE ** 2) && riverDist(w, x, y) > C.RIVER_W + .7) p.field = { x, y }; } } if (p.field) return go(p.field, false, 10); } }
      if (p.seeds <= 0) { const q = near(w.crops, c => c.fruit > 0 && !heldBack(w, p, c)) || near(w.trees, t => t.fruit > 0); return go(q, p.near && p.near.fruit > 0, 3); } if (p.spot && p.wetland > .4) return { x: p.x, y: p.y, at: true, act: 10 };
      if (!p.field || (p.field.x - p.x) ** 2 + (p.field.y - p.y) ** 2 < 2) { p.field = null; for (let i = 0; i < 14 && !p.field; i++) { const a = w.r() * 6.283, d = 3 + w.r() * 17, x = H.x + d * Math.cos(a), y = H.y + d * Math.sin(a), rd = riverDist(w, x, y); if (rd > C.RIVER_W + .9 && rd < C.RIVER_W + 4.5 && !w.crops.some(c => (c.x - x) ** 2 + (c.y - y) ** 2 < C.SPACE ** 2)) p.field = { x, y }; } } return go(p.field, false, 10);
    case 'fight': { if (!(p.spear > 0)) return p.wood && (p.stone || p.iron) ? { x: p.x, y: p.y, at: true, act: 13 } : p.wood ? stone() : wood(); const b = near(w.beasts, b => (b.x - H.x) ** 2 + (b.y - H.y) ** 2 < 900); if (b) return go(b, p.foe, 11); if (C.LANDS) { if (!p.beat || (p.beat.x - p.x) ** 2 + (p.beat.y - p.y) ** 2 < 4 || w.t > p.beatT) { let b2 = null, m = 1e9; for (let i = 0; i < 24; i++) { const a = w.r() * 6.283, d = 4 + w.r() * 24, x = H.x + d * Math.cos(a), y = H.y + d * Math.sin(a), k = sq(w, x, y); if (k < 0 || x * x + y * y > (C.LAND - 3) ** 2 || inDen(w, x, y, 5) || riverDist(w, x, y) < C.RIVER_W + 1) continue; const o = w.own[k], v = (o === p.clan ? w.hold[k] : o < 0 ? .55 : .9) + Math.hypot(x - p.x, y - p.y) * .02 + d * .012; if (v < m) { m = v; b2 = { x, y }; } } { const Z = C.RULE && w.chest && w.chest[p.clan] && w.chest[p.clan].watch; if (Z && w.t < Z.t && w.r() < .5) b2 = { x: Z.x + (w.r() - .5) * 6, y: Z.y + (w.r() - .5) * 6 }; } p.beat = b2; p.beatT = w.t + 25; } if (p.beat) return { x: p.beat.x, y: p.beat.y, at: false, act: 11 }; } const a = p.id * 2.4 + w.t * .12; return { x: H.x + 13 * Math.cos(a), y: H.y + 13 * Math.sin(a), at: false, act: 11 }; } // nothing to fight: walk the rounds
    case 'build': { const Z = roadFor(w, p.clan), way = () => { const q = near(Z, q => paveable(w, q.x, q.y)); return q && { x: q.x, y: q.y, at: false, act: 15, way: true }; }; if (Z && p.stone > 0 && !w.houses.some(h => !whole(h) && (h.x - p.x) ** 2 + (h.y - p.y) ** 2 < 400)) { const q = way(); if (q) return q; } if (Z && !p.stone && !p.wood) return stone() || wood(); if (!p.wood && !p.stone) return (C.STEPS ? p.skill.build < C.TIER.skill[2] : p.id % 2) ? wood() || stone() : stone() || wood(); const h = near(w.houses, h => !whole(h) || h.age > lasts(h) * .3 || canBetter(p, h)); if (h) return go(h, p.site, 15); if ((w.calls && w.calls[p.clan] || {}).build <= 0) return null;
      if (!p.lot || (p.lot.x - p.x) ** 2 + (p.lot.y - p.y) ** 2 < 2) { if (p.lot && room(w, 'house', p)) return { x: p.x, y: p.y, at: true, act: 15 }; p.lot = null; for (let i = 0; i < 14 && !p.lot; i++) { const a = w.r() * 6.283, d = 5 + w.r() * 13, x = H.x + d * Math.cos(a), y = H.y + d * Math.sin(a); if (riverDist(w, x, y) > C.RIVER_W + 2.4 && !crowded(w, 'house', x, y)) p.lot = { x, y }; } } return go(p.lot, false, 15); }
    case 'gather': { const Z = roadFor(w, p.clan); if (Z && (p.stone >= C.LOAD || p.paving && p.stone > 0)) { p.paving = true; const q = near(Z, q => paveable(w, q.x, q.y)); if (q) return { x: q.x, y: q.y, at: false, act: 15, way: true }; } p.paving = false; } return p.stone < C.LOAD ? stone() || wood() : p.wood < C.LOAD ? wood() : home();
    case 'herd': return go(near(w.animals, q => !q.tame && q.hp > 0), p.game, 16);
    case 'smith': if (p.ware.spear >= wares(p) && p.ware.hoe >= wares(p)) return home(); return !p.wood ? wood() : !(p.stone || p.iron) ? stone() : { x: p.x, y: p.y, at: true, act: p.ware.spear <= p.ware.hoe ? 13 : 14 };
    case 'fish': return p.carry >= C.CARRY ? home() : go(near(w.fish, () => true), p.bite, 43);
  }
  return null;
}
// by day, fed, watered and rested, with nothing worse at hand: the pull of one's own work
function senseWork(w, p) {
  p.job = null; if (!adult(p) || !p.gift) return; if (w.t > p.think2) { p.think2 = w.t + C.TERM * (.8 + .4 * w.r()); choose(w, p); }
  if (p.soldier && !p.parched && !p.scared && !(p.workT > 0) && p.water > .2) { const cc = crier(w, p.clan), m = cc < 0 ? null : w.camp[cc], K = m && w.leads[cc], H = w.home[p.clan], f = p.foeman, q = f ? f : !m ? H : m.phase === 'muster' ? w.home[cc] : K === p ? w.home[m.to] : K, d = Math.hypot(q.x - p.x, q.y - p.y), at = !!f, I = p.inp, k = N20.i, a = Math.atan2(q.y - p.y, q.x - p.x) - p.h, n = at || d < 2.5 ? 0 : 3 * Math.min(1, d / 3); p.job = { x: q.x, y: q.y, at, act: 11 }; I[k] = Math.sin(a) * n; I[k + 1] = Math.cos(a) * n; I[k + 2] = at || d < 2.5 ? 1 : 0; I[k + 3] = at || d < 2.5 ? 0 : 1; if (at) I[k + 5] = 4; return; } // a soldier's work: where the army gathers, then behind the ruler, and for the ruler the enemy's village
  if (!p.craft && !ruling(w, p) || w.dark > .5 || p.scared || p.parched || p.homeward || p.called || p.vein || p.mount || p.workT > 0) return; const want = clamp((p.water - .25) * 6, 0, 1) * clamp((p.food - .25) * 6, 0, 1) * clamp((.95 - p.tired) * 4, 0, 1); if (want <= 0) return;
  const T = C.CROWN && w.chest && w.chest[p.clan], B = T && T.call, L = w.leads[p.clan], go = !B && L && L !== p && L.alive && L.crowned && L.matter && p.craft === 'fight' && p.spear > 0 && ((T && T.escort) || []).includes(p), serve = B && B.hp > 0 && p.spear > 0 && !p.baby && !(p.preg > 0) && L && (p === L || p.top === L || p.boss === L || p.serves === L), j = serve ? { x: B.x, y: B.y, at: !!p.foe, act: 11 } : go ? { x: L.x - 1.6 * Math.cos(L.h + (p.id % 3 - 1) * .8), y: L.y - 1.6 * Math.sin(L.h + (p.id % 3 - 1) * .8), at: false, act: 11 } : workplace(w, p); { const Z = w.idle = w.idle || []; Z[p.clan] = (Z[p.clan] || 0) * .999 + (j ? 0 : .001); } if (!j) return; if (go) w.did.escorted = (w.did.escorted || 0) + 1; if (serve && !p.serving) { w.did.answered = (w.did.answered || 0) + 1; } p.serving = serve; const d = Math.hypot(j.x - p.x, j.y - p.y); if (d > (p.baby ? C.NEARWORK : p.crowned || go ? C.AFAR : C.FARWORK)) return; p.job = j; p.jobT = w.t;
  const I = p.inp, k = N20.i, a = Math.atan2(j.y - p.y, j.x - p.x) - p.h, n = j.at ? 0 : C.PULL * want * Math.min(1, d / 3); I[k] = Math.sin(a) * n; I[k + 1] = Math.cos(a) * n; I[k + 2] = j.at ? want : 0; I[k + 3] = j.at ? 0 : want; { const q = JOBS.indexOf(j.act); if (!j.at) {} else if (q >= 0) I[k + 4 + q] = 4 * want; else if (j.act === 3) { I[k + 4] = -4 * want; } else { I[k + 6] = -4 * want; I[k + 7] = j.act === 13 ? -4 * want : 0; } }
}
const JOBS = [10, 11, 15, 12, 16, 43, 41]; // hands: plant, strike, build, take wood or stone, hunt, fish, sell; making tools and picking go without a sign of their own
// drowsy and not under a roof: the way to one's own bed
function senseBed(w, p) {
  p.homeward = false; if (p.sleepy < C.NOD || !p.bed || p.scared || p.parched || (p.mount && p.mount.boat) || w.beasts.some(b => (b.x - p.x) ** 2 + (b.y - p.y) ** 2 < 64)) return; p.homeward = true;
  const I = p.inp, k = N19.i, a = Math.atan2(p.bed.y - p.y, p.bed.x - p.x) - p.h, n = p.inside ? 0 : 3; I[k] = Math.sin(a) * n; I[k + 1] = Math.cos(a) * n; I[k + 2] = p.inside ? 1 : 0; I[k + 3] = p.sleepy;
}
// a frightened child in the open cries out, as a body does. Whoever is grown and has a spear in hand hears where from; what they do about it is theirs to learn
function senseCry(w, p) {
  p.called = null; if (!(p.spear > 0) || !adult(p) || p.baby || p.inside || p.mount || p.parched) return; let m = C.CRY ** 2; for (const q of w.live) if (q.scared && !q.inside && q.years < C.ADULT && q.alive) { const d2 = (q.x - p.x) ** 2 + (q.y - p.y) ** 2; if (d2 < m) { m = d2; p.called = q; } } if (!p.called) return;
  let foe = null, n = 1e9; for (const b of w.beasts) { const d2 = (b.x - p.called.x) ** 2 + (b.y - p.called.y) ** 2; if (d2 < n) { n = d2; foe = b; } } if (!foe) { p.called = null; return; } p.threat = foe;
  const I = p.inp, k = N18.i, a = Math.atan2(foe.y - p.y, foe.x - p.x) - p.h, at = !!p.foe; I[k] = Math.sin(a) * (at ? 1 : 3); I[k + 1] = Math.cos(a) * (at ? 1 : 3); I[k + 2] = at ? 1 : 0; I[k + 3] = 1 - Math.sqrt(m) / C.CRY * .5;
}
// fear: only the young and whoever carries a baby, only with a beast close by: the way to their own roof, and whether they are under it
function senseFear(w, p) {
  p.scared = false; if ((p.years >= C.ADULT && !p.baby) || p.parched || !p.bed || p.mount) return; let m = C.SCARED ** 2; for (const b of w.beasts) m = Math.min(m, (b.x - p.x) ** 2 + (b.y - p.y) ** 2); if (m >= C.SCARED ** 2) return;
  p.scared = true; const I = p.inp, k = N17.i, a = Math.atan2(p.bed.y - p.y, p.bed.x - p.x) - p.h, n = p.inside ? 0 : 3; I[k] = Math.sin(a) * n; I[k + 1] = Math.cos(a) * n; I[k + 2] = p.inside ? 1 : 0; I[k + 3] = 1 - Math.sqrt(m) / C.SCARED * .5;
}
// thirst that wakes one up: nothing at all until the body is nearly dry and the skin is empty, and then until it has drunk its fill: the way to the water last seen, and whether one stands in reach of it
function senseThirst(w, p) {
  const was = p.parched; p.parched = false; if (p.water >= (was ? .7 : C.PARCHED) || (!was && p.skin > .05 && p.water > .12) || p.wx !== p.wx || (p.mount && p.mount.boat)) return; p.parched = true;
  const I = p.inp, k = N16.i, dx = p.wx - p.x, dy = p.wy - p.y, a = Math.atan2(dy, dx) - p.h, wet = p.rd < C.RIVER_W + .7 || !!p.pool || !!p.well, n = wet ? 0 : 3; I[k] = Math.sin(a) * n; I[k + 1] = Math.cos(a) * n; I[k + 2] = wet ? 1 : 0; I[k + 3] = clamp(.4 + 2 * (C.PARCHED - p.water), .2, 1);
}
/* Whoever sees a vein, the whole village knows it. The way there is felt only by a grown one with a use for it (no iron tool yet, or silver and gold for the taking), no baby in the arms and water enough for the way back. */
function senseOre(w, p) {
  const S2 = C.SIGHT * C.SIGHT; p.vein = null; let m = C.ORETELL ** 2; const need = (p.iron < 1 || p.lode && p.lode.kind === 'iron' && p.iron < C.LOAD) && !(p.steel.spear && p.spear > 0 && p.steel.hoe && p.hoe > 0), free = adult(p) && !p.baby && !p.inside && p.wx === p.wx;
  for (const o of w.ore) { if (o.left <= 0) continue; const d2 = (o.x - p.x) ** 2 + (o.y - p.y) ** 2, K = o.known || (o.known = {}); if (d2 < S2) K[p.clan] = 1; if (free && d2 < m && K[p.clan] && (o.kind !== 'iron' || need)) { m = d2; p.vein = o; } }
  if (!p.vein) return; const o = p.vein, want = clamp((p.water - C.SPARE - C.TURNBACK * Math.hypot(p.wx - o.x, p.wy - o.y)) * 5, 0, 1); if (want <= 0) { p.vein = null; return; }
  const I = p.inp, k = N15.i, a = Math.atan2(o.y - p.y, o.x - p.x) - p.h, n = Math.min(1, Math.sqrt(m) / 6) * 3 * want; I[k] = Math.sin(a) * n; I[k + 1] = Math.cos(a) * n; I[k + 2] = p.lode === o ? 1 : 0; I[k + 3] = want;
}
function boating(w, p, a) {
  const b = p.skiff; if (!p.mount && a.ride && b && !b.rider && !(p.steed && p.steed.tame) && adult(p)) { p.mount = b; b.rider = p; p.x = b.x; p.y = b.y; p.h = b.h; p.v = 0; for (const g of HELD) { p[g] += b.hold[g]; b.hold[g] = 0; } if (b.hold.carry) p.last = true; w.did.rowed++; if (!p.rowed) { p.rowed = 1; w.events.push({ k: 'row', a: p }); } }
  else if (!p.mount && a.boat && !b && p.wood >= C.HULL && p.workT <= 0 && p.rd < C.RIVER_W + 1.6 && w.boats.length < C.MAXBOATS && adult(p)) { p.wood -= C.HULL; p.workT = C.BOATTIME * slow(p.skill.build); p.doing = 'make'; learn(p, 'build', 3); p.built++; const at = crossing(w, p.x, p.y); w.boats.push({ boat: true, x: at.x, y: at.y, h: at.h - Math.PI / 2, v: 0, rider: null, by: p, age: 0, hold: { carry: 0, wood: 0, stone: 0, iron: 0 }, id: w.ids4 = (w.ids4 || 0) + 1 }); w.did.boats++; w.events.push({ k: 'boat', a: p }); } }
function senseWater(w, p) { // boats, and sounds
  const I = p.inp, S = C.SIGHT; let k = N14.i; p.skiff = null; let m = 9; for (const b of w.boats) { if (b.rider) continue; const dx = b.x - p.x, dy = b.y - p.y, d2 = dx * dx + dy * dy; if (d2 < S * S) look3(I, k, wrap(Math.atan2(dy, dx) - p.h), 1 - Math.sqrt(d2) / S); if (d2 < m) { m = d2; p.skiff = b; } }
  k += C.EYES; const on = p.mount && p.mount.boat; I[k++] = p.skiff ? 1 : 0; I[k++] = on ? 1 : 0; I[k++] = p.skiff ? Math.min(1, (p.skiff.hold.carry + p.skiff.hold.wood + p.skiff.hold.stone + p.skiff.hold.iron) / 8) : 0; I[k++] = p.wood >= C.HULL && p.rd < C.RIVER_W + 1.6 ? 1 : 0;
  if (!C.SOUNDS) return; let best = null, v = 0; for (const q of w.live) if (q !== p && q.say >= 0 && q.alive) { const d = Math.hypot(q.x - p.x, q.y - p.y); if (d < C.EAR) { const l = 1 - d / C.EAR; if (l > I[k + q.say]) I[k + q.say] = l; if (l > v) { v = l; best = q; } } } if (best) { const a = Math.atan2(best.y - p.y, best.x - p.x) - p.h; I[k + 3] = Math.sin(a); I[k + 4] = Math.cos(a); }
}
function riding(w, p, a) {
  const h = p.steed; if (p.mount && p.mount.boat) { if (!a.ride || !w.boats.includes(p.mount)) ashore(p, w); return; } if (C.BOATS) { boating(w, p, a); if (p.mount && p.mount.boat) return; }
  if (p.mount && (!a.ride || !w.horses.includes(p.mount))) { if (C.LOADS) { const o = spill(p), h2 = p.mount; h2.hold = h2.hold || { carry: 0, wood: 0, stone: 0, iron: 0 }; for (const g of HELD) h2.hold[g] += o[g]; } p.mount.rider = null; p.mount = null; }
  else if (!p.mount && a.ride && h && h.tame && !h.rider && adult(p)) { p.mount = h; h.rider = p; if (h.hold) for (const g of HELD) { p[g] += h.hold[g]; h.hold[g] = 0; } if (!p.rode) { p.rode = 1; w.events.push({ k: 'ride', a: p }); } w.did.rode++; }
  else if (!p.mount && a.tame && h && !h.tame && p.carry > 0 && p.workT <= 0 && p.years >= C.REACHES) { p.carry--; p.workT = .8; p.doing = 'tame'; learn(p, 'herd'); if (++h.trust >= C.TREATS) { h.tame = true; h.friend = p; w.did.broke++; w.events.push({ k: 'horse', a: p }); } }
}
/* Free pieces. The world keeps one number a square metre: how much was piled on it or dug out of it. Nothing has a name; what a shape does follows from the shape:
   a body climbs one piece, not two; a pile two higher than you keeps off the wind from that side; a pile in the river carries you; a hole that touches water fills, and wets the soil and can be drunk from;
   whoever falls two deep has to be let out or climb slowly. */
const cell = (w, x, y) => clamp(Math.round(y) + C.WALL + 1, 0, w.gn - 1) * w.gn + clamp(Math.round(x) + C.WALL + 1, 0, w.gn - 1);
function flood(w, k) { // water runs into a new hole from the river or from a hole that already has it
  const N = w.gn, go = [k]; while (go.length) { const c = go.pop(); if (w.wet[c] || w.lay[c] >= 0) continue; let near = false; for (const d of [1, -1, N, -N]) if (w.wet[c + d] || w.grid[c + d] < C.RIVER_W) near = true; if (!near) continue; w.wet[c] = 1; w.did.canal++; for (const d of [1, -1, N, -N]) go.push(c + d); } }
const barred = (w, x0, y0, x, y) => w.shape && w.lay[cell(w, x, y)] - w.lay[cell(w, x0, y0)] > C.STEPUP;
function slide(w, b, x0, y0) { if (!barred(w, x0, y0, b.x, b.y)) return false; if (!barred(w, x0, y0, b.x, y0)) b.y = y0; else if (!barred(w, x0, y0, x0, b.y)) b.x = x0; else { b.x = x0; b.y = y0; } return true; }
function lee(w, x, y) { const k = cell(w, x, y), h = w.lay[k] + 2; let n = 0; for (const d of [1, -1, w.gn, -w.gn]) for (let i = 1; i <= C.WINDFAR; i++) if (w.lay[k + d * i] >= h) { n++; break; } return n / 4; }
function senseGround(w, p) {
  const I = p.inp; let k = N9.i; const c = cell(w, p.x, p.y), h = w.lay[c], cs = Math.cos(p.h), sn = Math.sin(p.h); p.lee = 0; p.pool = false;
  const at = (f, l) => cell(w, p.x + cs * f - sn * l, p.y + sn * f + cs * l);
  if (w.shape) { for (const q of [[1, 0], [1, 1], [1, -1], [0, 1], [0, -1], [-1, 0], [-1, 1], [-1, -1], [2, 0], [3, 0]]) { const m = at(q[0], q[1]); I[k++] = (w.lay[m] - h) / 3; if (w.wet[m] && q[0] < 2) p.pool = true; } if (w.wet[c]) p.pool = true; p.lee = lee(w, p.x, p.y); } else k += 10;
  I[k++] = p.lee; I[k++] = p.pool ? 1 : 0; I[k++] = p.earth / C.LOAD; I[k++] = p.earth + p.wood + p.stone > 0 ? 1 : 0; I[k++] = h < 0 ? -h / 2 : 0; p.front = at(1.2, 0);
}
function pieces(w, p, a) { // the strongest of the three wishes
  if (p.workT > 0 || p.years < C.REACHES) return; const O = p.out, k = p.front, d = a.dig ? O[31] : 0, l = a.lay ? O[32] : 0, u = a.lift ? O[33] : 0, m = Math.max(d, l, u); if (m <= 0) return;
  const x = k % w.gn - C.WALL - 1, y = (k / w.gn | 0) - C.WALL - 1; if (x * x + y * y > (C.LAND + 1) ** 2 || w.lay[k] === undefined) return;
  if (w.temple && (w.temple.x - x) ** 2 + (w.temple.y - y) ** 2 < 16) return; const t = C.LAY * slow(p.skill.build), river = w.grid[k] < C.RIVER_W;
  if (m === d && !river && w.lay[k] <= 0 && w.lay[k] > C.PIT && p.earth < C.LOAD) { w.lay[k]--; p.earth++; w.did.dug++; w.shape = 1; flood(w, k); p.doing = 'dig'; }
  else if (m === l && w.lay[k] < C.TOP && (p.earth || p.stone || p.wood)) { const g = p.earth ? 1 : p.stone ? 2 : 3; if (g === 1) p.earth--; else if (g === 2) p.stone--; else p.wood--; if (++w.lay[k] >= 0) w.wet[k] = 0; w.kind[k] = g; w.did.laid++; w.shape = 1; if (river) w.did.ford++; p.doing = 'lay'; learn(p, 'build', .3); }
  else if (m === u && w.lay[k] > 0) { const g = w.kind[k] || 1, f = g === 1 ? 'earth' : g === 2 ? 'stone' : 'wood'; if (p[f] >= C.LOAD) return; p[f]++; w.lay[k]--; w.did.lifted++; p.doing = 'lift'; }
  else return; p.workT = t; w.laid++; p.pieces = (p.pieces || 0) + 1;
}
/* What stands there now, told by its shape alone: groups of touching pieces, whether they close a ring, cross the river, or lead water away. For the page and the exam. */
function shapes(w) {
  const N = w.gn, seen = new Uint8Array(N * N), out = []; if (!w.shape) return out; const all = [1, -1, N, -N, N + 1, N - 1, 1 - N, -N - 1];
  for (let k = 0; k < N * N; k++) { if (!w.lay[k] || seen[k]) continue; const up = w.lay[k] > 0, cells = [], go = [k]; seen[k] = 1; while (go.length) { const c = go.pop(); cells.push(c); for (const d of all) { const q = c + d; if (!seen[q] && w.lay[q] && (w.lay[q] > 0) === up) { seen[q] = 1; go.push(q); } } } if (cells.length < 4) continue;
    let x0 = N, x1 = 0, y0 = N, y1 = 0, top = 0, wet = 0, inRiver = 0, hand = 0; for (const c of cells) { const x = c % N, y = c / N | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); top = Math.max(top, Math.abs(w.lay[c])); wet += w.wet[c]; if (w.given && w.given.has(c)) hand++; if (w.grid[c] < C.RIVER_W) inRiver++; }
    const W2 = x1 - x0 + 3, H2 = y1 - y0 + 3, set = new Set(cells), out2 = new Uint8Array(W2 * H2), g2 = [0]; out2[0] = 1; let free = 1; while (g2.length) { const c = g2.pop(), x = c % W2, y = c / W2 | 0; for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = x + i, b = y + j; if (a < 0 || b < 0 || a >= W2 || b >= H2 || out2[b * W2 + a] || set.has((y0 + b - 1) * N + x0 + a - 1)) continue; out2[b * W2 + a] = 1; free++; g2.push(b * W2 + a); } }
    if (hand * 2 < cells.length) out.push({ up, n: cells.length, top, wet, inRiver, inside: W2 * H2 - free - cells.length, long: Math.max(x1 - x0, y1 - y0) + 1, thin: cells.length / ((x1 - x0 + 1) * (y1 - y0 + 1)), x: (x0 + x1) / 2 - C.WALL - 1, y: (y0 + y1) / 2 - C.WALL - 1, id: Math.min(...cells) }); }
  return out;
}
function works(w, p, a, still) { // what hands can do with wood, stone and animals; whether to do it is up to them
  if (C.ROADS && paving(w, p)) return; const noG = leaves(w, p, 'gather'); if (a.gather && !noG && C.TOOLS && p.rock && p.rock.stone > 0 && p.stone < C.LOAD + aboard(p)) { p.stone++; if (--p.rock.stone <= 0) w.rocks = w.rocks.filter(q => q.stone > 0 || q.quarry); p.workT = C.GATHER * slow(p.skill.gather); learn(p, 'gather'); p.doing = 'gather'; }
  else if (a.gather && !noG && C.TOOLS && p.trunk && p.trunk.wood > 0 && p.wood < C.LOAD + aboard(p)) { p.wood++; if (--p.trunk.wood <= 0) { p.trunk.up = 0; p.trunk.fruit = 0; w.felled++; } p.workT = C.GATHER * slow(p.skill.gather); learn(p, 'gather'); p.doing = 'gather'; }
  else if (C.TOOLS && p.wood && (p.iron || p.stone) && !leaves(w, p, 'smith') && ((a.spear && (!p.spear || p.ware.spear < wares(p))) || (a.hoe && (!p.hoe || p.ware.hoe < wares(p))))) { // the second one is to sell or give
    const k = a.spear && !p.spear ? 'spear' : a.hoe && !p.hoe ? 'hoe' : a.spear && p.ware.spear < wares(p) && p.out[13] >= p.out[14] ? 'spear' : p.ware.hoe < wares(p) && a.hoe ? 'hoe' : 'spear', st = p.iron > 0; if (p[k] > 0 && p.ware[k] >= wares(p)) return; p.wood--; if (st) p.iron--; else p.stone--;
    if (p[k] > 0) { p.ware[k]++; p.wareSteel = st; } else { p[k] = 1; p.steel[k] = st; } p.workT = C.MAKE * slow(p.skill.smith) * (1 - .3 * p.skill.build); learn(p, 'smith'); p.doing = 'make'; w.did[k]++; w.events.push({ k: 'made', a: p, what: k }); }
  else if ((!ruling(w, p) || isLed(w, p)) && raise(w, p, a)) return;
  else if (C.HOUSES && a.build && (p.wood || p.stone) && (!leaves(w, p, 'build') || p.duty && !ruling(w, p))) {
    let h = p.site; if (h && !w.houses.includes(h)) h = null;
    if (!h) { if (C.STEPS && w.calls && w.calls[p.clan] && w.calls[p.clan].build <= 0) return; if (p.inside || w.houses.length >= C.MAXH || p.x * p.x + p.y * p.y > (C.LAND - 3) ** 2) return; const at = lane(w, p) || room(w, 'house', p); if (!at) return; h = { x: at.x, y: at.y, parts: 0, age: 0, by: p, h: at.h }; w.houses.push(h);
      const H = w.home[p.clan]; if (w.leads[p.clan] && !w.halls[p.clan] && (at.x - H.x) ** 2 + (at.y - H.y) ** 2 < C.HALLNEAR ** 2) { h.hall = p.clan; w.halls[p.clan] = h; w.events.push({ k: 'hallbegun', a: p, clan: p.clan, b: w.leads[p.clan] }); } } // a village with a leader and no hall: the next house begun near its middle is the leader's, and whoever builds near it adds to it
    if (whole(h) && h.age < lasts(h) * .3 && canBetter(p, h)) { better(w, p, h); p.workT = C.BUILD * slow(p.skill.build); learn(p, 'build'); p.doing = 'build'; p.built++; return; }
    const v = p.stone ? 2 : 1; if (p.stone) p.stone--; else p.wood--; p.workT = C.BUILD * slow(p.skill.build); learn(p, 'build'); p.doing = 'build'; p.built++;
    if (h.hall !== undefined) (h.hands = h.hands || new Set()).add(p.id); if (whole(h)) h.age = Math.max(0, h.age - lasts(h) * v / need(h)); else if ((h.parts += v) >= need(h)) { h.age = 0; w.did.house++; if (h.hall !== undefined) { w.did.halls = (w.did.halls || 0) + 1; w.events.push({ k: 'hall', clan: h.hall, a: p, b: w.leads[h.hall], n: h.hands.size }); } w.events.push({ k: 'house', a: p }); }
  }
  else if (a.tame && p.game && p.carry > 0 && (p.game.x - p.x) ** 2 + (p.game.y - p.y) ** 2 < C.HREACH ** 2) { const g = p.game; p.carry--; g.tame = true; g.keeper = p; g.hx = p.x; g.hy = p.y; p.tamed++; learn(p, 'herd'); w.did.tamed++; p.workT = .8; p.doing = 'tame'; w.events.push({ k: 'tame', a: p }); }
}
/* The beasts are part of the world, so they are programmed. They have a land of their own, they are born and grow there, and from time to time the grown ones go out hunting.
   The land feeds only so many, so births slow down as it fills; if fewer than two are left, another comes out of the ice. */
function beasts(w, dt) {
  if (C.BEASTS) { const n = w.beasts.length, big = w.beasts.filter(b => b.size >= 1 && !b.raid);
    { const many = clamp((w.live.length - 25) / C.MIGHT[0], 0, 1.4), old = clamp(w.t / C.YEAR / C.MIGHT[1], 0, 1); w.might = Math.min(C.MIGHT[2], Math.max(w.taught || 0, 1 + .5 * many + .4 * old * Math.min(1, many * 2))); } if (n < 2 && w.nextCub > w.t + 15) w.nextCub = w.t + 15; if (w.t > w.nextCub) { w.nextCub = w.t + C.LITTER * (.7 + w.r() * .6); if (n < 2) addBeast(w, 1); else if (big.length > 1 && w.r() < 1 - n / C.PACKMAX) { addBeast(w, .4, big[0]); w.did.cubs++; w.events.push({ k: 'cub' }); } }
    if (w.t > w.nextRaid && w.dark > .5) { w.nextRaid = w.t + C.RAID * (.7 + w.r() * .6); const go = big.slice(0, Math.min(Math.ceil(big.length * .7), 1 + Math.floor(w.live.length / C.PACK * w.might))); for (const b of go) { b.raid = true; b.t = b.kills = 0; } if (go.length) { w.raids++; w.events.push({ k: 'beast', n: go.length }); } } }
  for (let i = w.beasts.length; i--;) { const b = w.beasts[i]; b.t += dt; b.bite = false; b.hurt = (b.hurt || 0) - dt; if (b.size < 1) { b.size = Math.min(1, b.size + dt * .6 / C.CUB); b.hp = Math.min(b.hp + dt * .6 / C.CUB, 1); }
    if (b.hp <= 0) { const n = w.r() < C.SILVER ? 10 : C.DROP[0] + (w.r() * C.DROP[1] | 0); w.coins.push({ x: b.x, y: b.y, n }); w.minted += n; w.beasts.splice(i, 1); w.slain++; w.events.push({ k: 'slain', b, by: w.people.filter(p => p.alive && p.hitB === b.id) }); continue; }
    if (b.feast > 0) { b.feast -= dt; b.v = 0; continue; }
    if (b.raid && (b.t > C.STAY || b.kills >= C.KILLS)) b.raid = false;
    const home = inDen(w, b.x, b.y); let tx, ty, slow = 1; b.prey = null; if (home && !b.raid && b.hp < 1) b.hp = Math.min(1, b.hp + .01 * dt);
    if (b.raid || home) { let m = b.raid ? 1e9 : C.GUARDED; for (const p of w.live) if (p.alive && !p.inside && (b.raid || inDen(w, p.x, p.y, 4))) { const d = Math.hypot(p.x - b.x, p.y - b.y) * (p.years < C.ADULT ? .7 : 1) * (1 + C.EASY * Math.min(4, p.guard)) * (p.mount && p.mount.boat ? C.ONWATER : 1) * (C.LANDS && b.raid ? 1 + C.WARY * holdAt(w, p.x, p.y) : 1); if (d < m) { m = d; b.prey = p; } } }
    if (b.prey) { tx = b.prey.x; ty = b.prey.y; } else if (!home) { tx = w.den.x; ty = w.den.y; } else { if ((b.turn -= dt) < 0) { b.turn = 2 + w.r() * 5; const a = w.r() * 6.283, d = Math.sqrt(w.r()) * w.den.r * .8; b.gx = w.den.x + Math.cos(a) * d; b.gy = w.den.y + Math.sin(a) * d; } tx = b.gx ?? w.den.x; ty = b.gy ?? w.den.y; slow = .3; }
    const go = false;
    const want = Math.atan2(ty - b.y, tx - b.x), d = Math.hypot(tx - b.x, ty - b.y); b.h = wrap(b.h + clamp(wrap(want - b.h), -3 * dt, 3 * dt));
    b.v = d < C.BREACH * .7 ? 0 : slow * (.7 + .3 * b.size) * C.BSPEED * (riverDist(w, b.x, b.y) < C.RIVER_W ? .5 : 1) * climb((height(w, b.x + Math.cos(b.h), b.y + Math.sin(b.h)) - height(w, b.x, b.y)));
    let nx = b.x + Math.cos(b.h) * Math.min(b.v * dt, d), ny = b.y + Math.sin(b.h) * Math.min(b.v * dt, d); b.claw = false;
    for (const q of w.builds) if (q.kind === 'wall' && q.parts >= C.PLACES.wall.need) { const ex = nx - q.x, ey = ny - q.y, l = Math.hypot(ex, ey); if (l < 1.5) { q.hp -= dt; b.hp -= C.STAKES * dt / (w.might || 1); b.claw = true; const m = 1.5 / (l || 1), t = .04 * Math.sign(ex * Math.sin(b.h) - ey * Math.cos(b.h)); nx = q.x + (l ? ex : 1) * m; ny = q.y + ey * m; nx += ey * t; ny -= ex * t; } }
    { const x0 = b.x, y0 = b.y; b.x = nx; b.y = ny; if (w.shape && slide(w, b, x0, y0)) { b.jam = (b.jam || 0) + dt; if (b.jam > 2 && !b.trap && w.lay[cell(w, x0, y0)] < 0) { b.trap = true; w.did.trapped++; w.events.push({ k: 'trap', b }); } if (b.jam > C.STUCK) { b.jam = 0; b.trap = false; b.x = nx; b.y = ny; } } else if (b.jam > 0) { b.jam -= dt; if (b.jam <= 0) b.trap = false; } }
    const p = b.prey; if (!go && p && !p.inside && (p.x - b.x) ** 2 + (p.y - b.y) ** 2 < C.BREACH ** 2) { b.bite = true; p.health -= C.BITE * b.size * Math.sqrt(w.might) * dt; p.bit = .5; if (p.health <= 0) { b.kills++; b.feast = C.FEAST; w.eatenBy++; } }
  }
}
function canSow(w, p) {
  if (p.rd < C.RIVER_W + .6 || p.x * p.x + p.y * p.y > (C.LAND - 1) ** 2 || w.crops.length >= C.MAXC) return false;
  const s = C.SPACE * C.SPACE; for (const c of w.crops) if ((c.x - p.x) ** 2 + (c.y - p.y) ** 2 < s) return false;
  if (C.ROADS) { const k = cell(w, p.x, p.y); if (w.pave[k]) return false; } for (const t of w.trees) if ((t.x - p.x) ** 2 + (t.y - p.y) ** 2 < s) return false; return true;
}
const on = new Int32Array(NIN), hook = { act: null }; // while they are taught, the teacher may add a little chance to what they do and note what came of it
function think(p) {
  const W = p.gene.w, I = p.inp, H = p.hid, O = p.out; let k = 0, z = 0; for (let i = 0; i < NIN; i++) if (I[i] !== 0) on[z++] = i;
  for (let h = 0; h < NH; h++) { let s = 0; for (let j = 0; j < z; j++) { const i = on[j]; s += W[k + i] * I[i]; } k += NIN; H[h] = Math.tanh(s); }
  for (let o = 0; o < NOUT; o++) { let s = W[k++]; for (let h = 0; h < NH; h++) s += W[k++] * H[h]; O[o] = s; }
  if (hook.act) hook.act(p, on, z); for (let o = 0; o < NOUT; o++) O[o] = Math.tanh(O[o]);
  p.say = -1; if (C.SOUNDS && p.years >= C.NURSE) { let m = .3; for (let i = 0; i < 3; i++) if (O[46 + i] > m) { m = O[46 + i]; p.say = i; } }
  for (let m = 0; m < NMEM; m++) p.mem[m] = O[5 + m];
  return { turn: O[0], speed: O[1], drink: O[2] > 0, pick: O[3] > 0, eat: O[4] > 0, court: O[8] > 0, give: O[9] > 0, plant: O[10] > 0, hit: O[11] > 0,
    gather: O[12] > 0, spear: O[13] > 0, hoe: O[14] > 0, build: O[15] > 0, hunt: O[16] > 0, tame: O[17] > 0, fill: O[18] > 0, put: O[23] > 0, take: O[24] > 0, back: O[25] > 0, strike: O[26] > 0, deal: O[29] > 0, ride: O[30] > 0, dig: O[31] > 0, lay: O[32] > 0, lift: O[33] > 0, sell: O[41] > 0, net: O[42] > 0, fish: O[43] > 0, book: O[44] > 0, boat: O[45] > 0, attack: O[49] > 0, hand: O[50] > .3, yield: O[51] > 0, call: O[52] > .2, join: O[53] > 0, march: O[54] > 0, flee: O[55] > .2 };
}
/* The only place that moves a body. The real walking body replaces this function:
   it gets the same wish (turn -1..1, speed; <=0 = stand) and must leave x, y, h, v. */
const climb = s => clamp(1 - s * C.CLIMB, .35, 1.2);
function row(w, p, wish, dt) { // the water leads: a boat turns to where the river goes, up or down as its rower faces
  const goal = Math.max(0, wish.speed) * C.VMAX * C.ROW * (1 - C.SLOWED * p.tired); p.v += clamp(goal - p.v, -6 * dt, 4 * dt); const s = p.v * dt; let to = null; for (const t of [0, .2, -.2, .45, -.45, .8, -.8, 1.2, -1.2]) { const x = p.x + Math.cos(p.h + t) * Math.max(s, .5), y = p.y + Math.sin(p.h + t) * Math.max(s, .5); if (inWater(w, x, y)) { to = t; break; } }
  if (to === null) p.v = 0; else { p.h = wrap(p.h + clamp(to, -6 * dt, 6 * dt)); p.x += Math.cos(p.h + (Math.abs(to) > .6 ? to : 0)) * s; p.y += Math.sin(p.h + (Math.abs(to) > .6 ? to : 0)) * s; } p.dryfoot = true; w.did.sailed += to === null ? 0 : s; const b = p.mount; b.x = p.x; b.y = p.y; b.h = p.h; b.v = p.v; }
const mover = { step(w, p, wish, dt) {
  p.h = wrap(p.h + wish.turn * C.TURN * dt);
  if (p.mount && p.mount.boat) return row(w, p, wish, dt);
  let goal = Math.max(0, wish.speed) * C.VMAX * (p.mount ? C.RIDE : 1); if (p.rd < C.RIVER_W && !p.dryfoot) goal *= C.FORD; else goal *= climb(p.slope); goal *= 1 - C.SLOWED * p.tired; if (p.cold) goal *= .7; if (p.preg > 0) goal *= C.HEAVY; if (p.years < C.ADULT) goal *= .55 + .025 * p.years;
  if (C.LOADS) goal *= Math.max(.5, 1 - C.HEAVE * heft(p));
  if (C.ROADS && p.rd > C.RIVER_W) { goal *= quick(w, cell(w, p.x, p.y)); if (p.v > .8 && !p.scared && !isLed(w, p)) { const s = a => worn(w, p.x + 2.2 * Math.cos(p.h + a), p.y + 2.2 * Math.sin(p.h + a)); p.h = wrap(p.h + C.FEET * clamp(s(.5) - s(-.5), -1, 1) * dt); } }
  p.v += clamp(goal - p.v, -8 * dt, 6 * dt);
  const x0 = p.x, y0 = p.y; p.x += Math.cos(p.h) * p.v * dt; p.y += Math.sin(p.h) * p.v * dt; const x1 = p.x, y1 = p.y;
  if (w.shape && slide(w, p, x0, y0)) { p.v *= .5; if ((p.jam = (p.jam || 0) + dt) > C.CLIMBOUT) { p.jam = 0; p.x = x1; p.y = y1; } } else if (p.jam > 0) p.jam -= dt; // a body that keeps pushing pulls itself up over the edge
  if (w.atwar) for (const q of w.walls) { const ex = p.x - q.x, ey = p.y - q.y; if (Math.abs(ex) > C.WALLOFF || Math.abs(ey) > C.WALLOFF || !hostile(w, p.clan, q.clan)) continue; const l = Math.hypot(ex, ey); if (l < C.WALLOFF) { const m = C.WALLOFF / (l || 1); p.x = q.x + (l ? ex : 1) * m; p.y = q.y + ey * m; p.v *= .6; } } // the walls of enemies hold a person off too
  p.dryfoot = false; if (w.shape && w.lay[cell(w, p.x, p.y)] > 0) p.dryfoot = true; else if (riverDist(w, p.x, p.y) < C.RIVER_W + .5) for (const q of w.builds) if (q.kind === 'bridge' && q.parts >= C.PLACES.bridge.need) { const dx = p.x - q.x, dy = p.y - q.y; if (Math.abs(dy * Math.cos(q.h) - dx * Math.sin(q.h)) < 1.5 && dx * dx + dy * dy < 9) p.dryfoot = true; }
  const R = Math.hypot(p.x, p.y), M = C.WALL - 1; if (R > M) { p.x *= M / R; p.y *= M / R; p.v = 0; } if (C.ROADS) treadOn(w, p, dt);
} };
/* Paths. Nobody plans them: where many feet go the grass gives way, the way gets quicker, and so more feet go there. Left alone, the grass takes it back. Stone laid on it stays and is quicker still.
   A ruler who sees the feet of many on one way can pay for paving out of the chest; builders and gatherers of stone who want the coin lay it. */
const quick = (w, k) => w.pave[k] ? 1 + C.PAVED : 1 + C.WALKON * Math.min(1, w.wear[k] / C.TROD);
const worn = (w, x, y) => { const k = cell(w, x, y); return w.pave[k] ? 2 : Math.min(1, w.wear[k] / C.TROD); };
function treadOn(w, p, dt) { if (p.v < .2 || p.rd < C.RIVER_W || p.inside || p.mount && p.mount.boat) return; const k = cell(w, p.x, p.y); if (w.lay[k] || p.x * p.x + p.y * p.y > C.LAND * C.LAND) return; w.wear[k] = Math.min(C.DEEPEST, w.wear[k] + p.v * dt * (p.mount ? 2 : 1)); w.did.trod = (w.did.trod || 0) + p.v * dt; w.did.onway = (w.did.onway || 0) + (w.pave[k] || w.wear[k] >= C.TROD ? p.v * dt : 0); w.did.onstone = (w.did.onstone || 0) + (w.pave[k] ? p.v * dt : 0); }
function ways(w, dt) { const f = C.DEEPEST / C.GRASS * dt; for (let k = 0; k < w.wear.length; k++) if (w.wear[k] > 0) w.wear[k] = Math.max(0, w.wear[k] - f);
  w.road = w.home.map((_, c) => { const L = [], H = w.home[c]; if (!w.count || !w.count[c]) return L; for (let k = 0; k < w.wear.length; k++) if (!w.pave[k] && w.wear[k] >= C.TROD) { const x = k % w.gn - C.WALL - 1, y = (k / w.gn | 0) - C.WALL - 1, s = sq(w, x, y); if (s >= 0 && w.own[s] === c && (x - H.x) ** 2 + (y - H.y) ** 2 < 900 && paveable(w, x, y)) L.push({ x, y, k }); } return L; }); }
const paveable = (w, x, y) => { const k = cell(w, x, y); return !w.pave[k] && !w.lay[k] && w.grid[k] > C.RIVER_W + .3 && x * x + y * y < (C.LAND - 1) ** 2; };
function pave(w, x, y, by) { let n = 0; const c = cell(w, x, y); for (const d of [0, 1, -1, w.gn, -w.gn]) { const k = c + d, X = k % w.gn - C.WALL - 1, Y = (k / w.gn | 0) - C.WALL - 1; if (paveable(w, X, Y) && (!d || !by || w.wear[k] >= C.TROD * .4)) { w.pave[k] = 1; n++; } } w.paved += n; w.did.paved = (w.did.paved || 0) + n; return n; }
const roadFor = (w, c) => { const T = w.chest && w.chest[c]; return T && T.road && w.t < T.road.t && T.coins >= C.ROADPAY && w.road && w.road[c] && w.road[c].length ? w.road[c] : null; };
function paving(w, p) { const j = p.job; if (!j || !j.way || w.t - p.jobT > 1 || p.stone <= 0 || p.workT > 0 || (j.x - p.x) ** 2 + (j.y - p.y) ** 2 > 2.2) return false; const T = w.chest[p.clan]; if (!paveable(w, j.x, j.y) || !T || T.coins < C.ROADPAY) { p.job = null; return false; }
  p.stone--; const n = pave(w, j.x, j.y, p); w.road[p.clan] = w.road[p.clan].filter(q => !w.pave[q.k]); T.coins -= C.ROADPAY; p.coins += C.ROADPAY; T.paid += C.ROADPAY; w.did.roadpay = (w.did.roadpay || 0) + C.ROADPAY; p.lain = (p.lain || 0) + n; learn(p, 'build', .5); p.workT = C.LAY * slow(p.skill.build); p.doing = 'lay'; p.job = null; if (T.road.n === 0) w.events.push({ k: 'paving', a: p, clan: p.clan }); T.road.n += n; return true; }
const bankSide = (w, p) => p.rd < C.RIVER_W + 1 ? bank(w, p.x, p.y) : p.sd;
/* The clock. Day and year run on their own; everything else follows: warmth, light, what grows, how far one sees, when the beasts come. */
function clock(w) {
  const h = w.t / C.DAY % 1, y = w.t / C.YEAR % 1; w.hour = h; w.season = y * 4 | 0; // spring, summer, autumn, winter
  w.hourS = Math.sin(h * 6.283); w.hourC = Math.cos(h * 6.283); w.yearS = Math.sin(y * 6.283); w.yearC = Math.cos(y * 6.283);
  const sun = Math.sin((h * 1.0) * 6.283); w.dark = clamp(.25 - sun * 1.6, 0, 1); // the day starts at sunrise; about four tenths of it are night
  w.warmth = clamp([.1, .75, .1, -.6][w.season] + sun * .4, -1, 1);
}
/* A small child is carried: it goes where its carrier goes and lives from the carrier's food and water. If the carrier dies, the other parent, or any grown person beside it who is willing to give, takes it. */
function carried(w, p, dt) {
  let q = p.carer; if (!q || !q.alive) { q = [p.mom, p.dad].find(z => z && z.alive && !z.baby && (z.x - p.x) ** 2 + (z.y - p.y) ** 2 < 400) || w.live.find(z => z.alive && adult(z) && !z.baby && z.a && z.a.give && (z.x - p.x) ** 2 + (z.y - p.y) ** 2 < 16) || null; if (q && q !== p.mom) w.did.adopted++; p.carer = q; }
  if (!q) return false; q.baby = p; p.x = q.x; p.y = q.y; p.h = q.h; p.v = 0; p.rd = q.rd; p.inside = q.inside; p.act = 'carried'; const f = C.KID_HUNGER * .5 * dt, u = C.THIRST * .5 * dt;
  if (q.food > .02) { q.food -= f; p.food = Math.min(1, p.food + f); } else p.food -= f; if (q.water > .02) { q.water -= u; p.water = Math.min(1, p.water + u); } else p.water -= u; return true;
}
function step(w) { if (w.led && !w.led.p.alive) w.led = null;
  const dt = C.DT; w.t += dt; clock(w); w.live = w.people.filter(p => p.alive); sides(w); w.walls = w.atwar ? w.builds.filter(q => q.kind === 'wall' && q.parts >= C.PLACES.wall.need) : []; for (const p of w.live) p.baby = null; for (const p of w.live) if (p.carer && p.carer.alive && p.years < C.NURSE) p.carer.baby = p;
  for (const q of w.rocks) if (q.quarry && q.stone < C.QUARRYSTONE && (q.seep += dt) >= C.SEEP) { q.seep = 0; q.stone++; }
  if (w.rocks.length < C.ROCKS + C.QUARRY && (w.frost += dt) >= C.NEWROCK) { w.frost = 0; addRock(w, w.r); }
  for (const h of w.houses) h.n = 0; for (const p of w.live) if (p.inside) p.inside.n = (p.inside.n || 0) + 1;
  for (const t of w.trees) if (t.up < 1) { if ((t.up += dt / C.REGROWTREE) >= 1) { t.up = 1; t.wood = C.WOOD; } } else if ((w.season === 1 || w.season === 2) && t.fruit < C.FRUIT && (t.grow += dt) >= C.REGROW) { t.grow = 0; t.fruit++; }
  beasts(w, dt); animals(w, dt); horses(w, dt); fishes(w, dt); for (const o of w.ore) if (o.left <= 0 && w.t > o.back) o.left = C.VEIN.iron; if (w.t > w.nextBook) { w.nextBook = w.t + C.YEAR; w.book = TRADES[w.r() * TRADES.length | 0]; } if (w.n % 5 === 0) attach(w, dt * 5); if (w.n % 5 === 0) { standing(w); if (C.ARMY && w.atwar) wars(w, dt * 5); } for (let c = 0; c < w.wrong.length; c++) { if (w.wrong[c] > 0) w.wrong[c] -= dt; if (w.toll[c] > 0) w.toll[c] -= dt / 60; } if (w.n % 50 === 0) villages(w); if (C.ROADS && w.n % 50 === 25) ways(w, dt * 50); w.n++;
  if (C.STORMS) { if (w.storm > 0) w.storm -= dt; else if (w.t > w.nextS && w.season === 3) { w.storm = C.BLOW; w.nextS = w.t + C.STORM * (.8 + w.r() * .4); w.events.push({ k: 'storm' }); } }
  for (let i = w.builds.length; i--;) { const q = w.builds[i], P = C.PLACES[q.kind]; if (!q.byHand && (q.age += dt) > (q.parts >= P.need ? P.last : 60) || q.hp <= 0) w.builds.splice(i, 1); }
  for (let i = w.boats.length; i--;) { const b = w.boats[i]; if (b.rider && (!b.rider.alive || b.rider.mount !== b)) b.rider = null; if (!b.rider) b.v = 0; if ((b.age += dt) > C.BOATLAST && !b.rider) w.boats.splice(i, 1); }
  if (C.GIFTS && !w.byHand && w.temple && w.t > w.nextG) { w.nextG = w.t + C.GIFTS * (.5 + w.r()); w.temple[['food', 'food', 'wood', 'stone', 'tool'][w.r() * 5 | 0]] += C.GIFT; }
  for (let c = 0; c < w.home.length; c++) if (w.halls[c] && !w.houses.includes(w.halls[c])) w.halls[c] = null;
  for (let i = w.houses.length; i--;) { const h = w.houses[i], done = whole(h); if (done) h.stood = true; h.wear = h.wear || .7 + w.r() * .9; if ((h.keep && h.keep.carry > 0 && (h.rot = (h.rot || 0) + dt * h.keep.carry) > C.ROTS * C.LARDER && (h.rot = 0, h.keep.carry--, 0), h.age += dt) < (h.stood ? lasts(h) * .5 : h.hall !== undefined ? 400 : 60)) continue; // a house that is let go loses a piece at a time and can be mended
    if (!h.stood) { w.houses.splice(i, 1); continue; } h.age = lasts(h) * .5 - 25; if (--h.parts <= 0) w.houses.splice(i, 1); }
  for (let i = w.crops.length; i--;) { const c = w.crops[i]; if (c.ripe) { if (c.fruit <= 0 || (c.age += dt) > C.ROT) w.crops.splice(i, 1); } else if (w.season < 3 && (c.grow += dt * c.rate) >= 1) { c.ripe = true; c.age = 0; c.fruit = c.full; } }
  for (const p of w.live.slice()) {
    if (!p.alive) continue;
    if (p.years < C.NURSE && carried(w, p, dt)) { p.age += dt; p.years += dt / C.YEAR; p.food = clamp(p.food, 0, 1); p.water = clamp(p.water, 0, 1); p.health += (p.food <= 0 || p.water <= 0 ? -.03 : C.HEAL) * dt; if (p.health > 1) p.health = 1; if (p.health > 0) continue; p.alive = false; p.act = 'dead'; p.cause = p.water <= 0 ? 'thirst' : 'hunger'; p.diedAt = w.t; w.deaths.push(p); continue; }
    if (p.carry > 0) { if ((p.rot = (p.rot || 0) + dt) > C.ROTS) { p.rot = 0; p.carry--; w.did.rotted++; } } else p.rot = 0;
    if (C.LOADS) household(w, p, dt);
    p.shade = !!p.inside || !!p.trunk || p.lee > .4;
    if (!p.a || (w.n + p.id) % C.THINK === 0) { sense(w, p); p.a = think(p); } drowse(w, p, dt); const mine = isLed(w, p); if (mine) { p.asleep = false; p.sleepy = Math.min(.95, p.sleepy); } const a = mine ? (p.a = lead(w, p, dt)) : p.asleep ? DREAM : p.a; p.court = a.court; if (C.ARMY) enlist(w, p, a); const weak = p.asleep || p.water < C.FAINT || p.soldier; if (p.water < C.FAINT) p.workT = p.sowT = 0; if (!p.asleep && (p.sowT > 0 || p.workT > 0)) a.speed = 0; mover.step(w, p, a, dt);
    if (C.COPY && !hook.act && p.years < C.ADULT && (w.n + p.id) % 10 === 0) copy(w, p);
    if (!p.book && p.mom && p.years < C.ADULT && (w.n + p.id) % 50 === 0) for (const z of [p.mom, p.dad]) if (z.book && z.book.own) { p.book = { trade: z.book.trade, own: false, from: z }; p.skill[z.book.trade] = Math.max(p.skill[z.book.trade], C.BOOKSKILL * .8); break; } // a book's knowledge goes to the buyer's children and stops there
    p.age += dt; p.years += dt / C.YEAR; if (p.rest > 0) p.rest -= dt; p.act = p.asleep ? 'sleep' : p.v > .3 ? 'walk' : 'stand'; p.pickT -= dt; if (p.sowT > 0) p.sowT -= dt; p.eatT -= dt;
    if (p.bit > 0) p.bit -= dt; p.hitting = false;
    if (C.HIT && a.hit && p.foe && p.years >= C.REACHES) { const g = (p.years < C.ADULT ? .5 : 1) * (p.spear > 0 ? C.SPEARPOW * (p.steel.spear ? C.IRONPOW : 1) : 1); if (p.spear > 0) p.spear = Math.max(0, p.spear - dt / (C.SPEARLIFE * (1 + C.WISE.tools * known(w, p.clan, 'smith')) * (p.steel.spear ? C.IRONLIFE : 1))); p.foe.hp -= C.HITPOW * p.brawn * g * (.7 + 1.4 * p.skill.fight) * (p.spear > 0 ? 1 + C.WISE.arms * known(w, p.clan, 'smith') : 1) * dt / (w.might || 1); learn(p, 'fight', dt); p.foe.hurt = .3; p.hitB = p.foe.id; p.hits = (p.hits || 0) + dt; { const v = p.foe.prey; if (v && v !== p && v.alive) { w.did.stood += dt; if (bond(p, v) > .15) w.did.stoodOwn += dt; } } p.hitting = true; p.food -= .01 * dt; }
    else if (a.hunt && p.years >= C.REACHES) { const g = p.game; if (g && !g.tame && g.hp > 0) { g.hp -= C.HITPOW * p.brawn * (p.spear > 0 ? C.SPEARPOW * (p.steel.spear ? C.IRONPOW : 1) : 1) * (.7 + 1.4 * p.skill.herd) * dt; learn(p, 'herd', dt * .5); p.hitting = true; if (p.spear > 0) p.spear = Math.max(0, p.spear - dt / (C.SPEARLIFE * (p.steel.spear ? C.IRONLIFE : 1))); if (g.hp <= 0) { p.hunted++; if (C.LOADS) p.hide = Math.min(2, (p.hide || 0) + 1); w.did.hunted++; w.events.push({ k: 'hunt', a: p }); } } }
    if (p.brawl > 0) { p.brawl -= dt; p.hitting = true; } if (C.PEOPLE && adult(p)) { dealings(w, p, a, dt); if (w.atwar) fight(w, p, a, dt); }
    const cost = p.asleep ? C.ASLEEP : 1 + C.WORK * (p.mount ? .2 : p.v / C.VMAX) * (1 + 2 * Math.max(0, p.slope));
    p.water -= C.THIRST * cost * (1 + (p.shade ? 0 : Math.max(0, w.warmth - .5) * 1.4)) * dt; p.food -= (p.years < C.REACHES ? C.KID_HUNGER : C.HUNGER * C.EATS[p.sex] * (p.preg > 0 ? 1.4 : 1) * (p.soldier && w.own[sq(w, p.x, p.y)] !== p.clan ? C.MARCHHUNGER : 1)) * cost * dt;
    const still = Math.max(0, 1 - p.v / C.VMAX); riding(w, p, a);
    if (w.storm > 0 && p.lee > 0 && !p.inside) w.did.breeze += p.lee * dt; const wetHere = p.rd < C.RIVER_W + .7 || p.pool || (p.well && w.builds.includes(p.well)); p.act2 = '';
    if (a.fill && wetHere && p.skin < C.SKIN) { const g = Math.min(C.SKIN - p.skin, C.POUR * still * dt); p.skin += g; w.did.filled += g; if (still > .5) p.act = 'drink'; }
    if (a.drink && !wetHere && p.skin > 0 && p.water < .9) { const g = Math.min(p.skin, C.DRINK * dt); p.skin -= g; p.water += g; p.drank += g; p.sipped = (p.sipped || 0) + g; w.did.sipped += g; p.act = 'sip'; }
    if (a.drink && wetHere && p.water < .98) { const g = C.DRINK * still * dt; p.water += g; p.drank += g; if (still > .5) p.act = 'drink'; }
    if (a.pick && p.near && p.near.fruit > 0 && p.carry < C.CARRY + aboard(p) && p.pickT <= 0 && still > .4) { p.near.fruit--; if (p.near.crop) { if (p.near.meat) w.did.meat++; else if (p.near.animal) w.did.milk++; else { w.farmed++; if (C.LAWS && p.near.lot !== undefined) took(w, p, p.near); if (C.CROWN && adult(p)) { const L = w.leads[p.clan]; if (L && L !== p && L.alive && heldBy(w, p.x, p.y) === p.clan) p.due += L.ways.levy * .5; } } } else w.wild = (w.wild || 0) + 1; p.last = p.near.meat || p.near.animal; p.carry++; p.picked++; p.pickT = .8; }
    if (a.eat && p.carry > 0 && p.eatT <= 0) { p.carry--; p.ate++; if (!p.last) p.seeds = Math.min(C.SEEDS, p.seeds + 1); w.eaten++; p.food += C.FRUIT_FOOD; p.eatT = 1; }
    if (p.carry > 0 && p.eatT <= 0 && a.give) { let own = 0, all = 0; for (const q of w.live) if (q !== p && q.alive && q.food < .75 && (q.x - p.x) ** 2 + (q.y - p.y) ** 2 < 25) { all++; if (kin(p, q) || q.spouse === p) own++; } const to = p.kid || (p.face && p.face.food < .5 ? p.face : null); if (to && all) { w.did.hadOwn += own / all; w.did.hadAll++; w.did.gaveAll++; if (kin(p, to) || to.spouse === p) w.did.gaveOwn++; warm(to, p, .15); warm(p, to, .05); if (!p.kid) { p.carry--; to.food = Math.min(1, to.food + C.FRUIT_FOOD); p.gaveUp = (p.gaveUp || 0) + 1; p.eatT = 1; } } }
    if (a.give && p.kid && p.carry > 0 && p.eatT <= 0) { p.carry--; p.kid.food = Math.min(1, p.kid.food + C.FRUIT_FOOD * 1.6); p.kid.fed++; p.gave++; p.eatT = 1; w.events.push({ k: 'fed', a: p, b: p.kid }); }
    if (p.years >= C.REACHES && still > .4) swap(w, p, a);
    if (p.fishing > 0) p.fishing -= dt; if (C.MARKET && !weak && p.years >= C.REACHES && still > .4) market(w, p, a, dt);
    { const up = p.v > .4 || p.workT > 0 || p.sowT > 0 || p.hitting; p.tired = clamp(p.tired + (up ? dt / C.WEARY[0] : -dt / C.WEARY[p.inside ? 1 : 2]), 0, 1); }
    if (C.BLOCKS && !weak && still > .4 && !ruling(w, p)) pieces(w, p, a);
    if (p.workT > 0) p.workT -= dt * (1 - C.SLOWHANDS * p.tired) * (HANDWORK[p.doing] ? 1 : p.brawn); else if (!weak && p.years >= C.REACHES && still > .4) works(w, p, a, still);
    if (a.plant && !weak && p.spot && p.sowT <= 0 && still > .4 && p.years >= C.REACHES) { p.seeds--; if (C.ROADS) w.wear[cell(w, p.x, p.y)] = 0; p.sown++; w.sown++; p.sowT = (p.hoe > 0 ? C.HOESOW : C.SOW) * slow(p.skill.farm); learn(p, 'farm'); if (w.deed) till(w, p); w.crops.push({ crop: true, full: (p.hoe > 0 ? C.HOECROP + (p.steel.hoe ? C.IRONCROP : 0) : C.CROP) + Math.round((C.RULE ? C.GROW : 5) * p.skill.farm - 1), x: p.x, y: p.y, grow: 0, rate: (1 / C.DRYLAND + (1 - 1 / C.DRYLAND) * p.wetland) / C.RIPEN * (1 + tend(w, p)) * (1 + C.WISE.crop * known(w, p.clan, 'farm')) * (w.bio ? C.KEEPS[wildAt(w, p.x, p.y)].soil : 1), fruit: 0, ripe: false, age: 0, by: p, lot: C.LAWS && C.LANDS && w.plot[sq(w, p.x, p.y)] === p ? sq(w, p.x, p.y) : undefined }); if (p.hoe > 0) p.hoe = Math.max(0, p.hoe - 1 / (C.HOELIFE * (1 + C.WISE.tools * known(w, p.clan, 'smith')) * (p.steel.hoe ? C.IRONLIFE : 1))); if (p.sown === 1) w.events.push({ k: 'sow', a: p }); }
    if (p.sex && a.court) court(w, p);
    if (p.preg > 0 && (p.preg -= dt) <= 0) birth(w, p);
    if (p.hitting) p.act = 'hit'; else if (p.workT > 0) p.act = p.doing; else if (p.sowT > 0) p.act = 'sow'; else if (p.pickT > 0) p.act = 'pick'; else if (p.eatT > 0) p.act = p.act2 || (p.act === 'sip' ? 'sip' : 'eat');
    const sd = bankSide(w, p); if (sd !== p.sd) { if (p.sd !== undefined && p.dryfoot) w.did.crossed++; p.sd = sd; }
    p.water = clamp(p.water, 0, 1); p.food = clamp(p.food, 0, 1);
    const chill = w.warmth < -.35 && !p.inside ? C.CHILL * (-w.warmth - .35) / .65 * (1 - p.lee * .8) : 0, dry = p.water <= 0 ? C.DRY : 0, st = p.food <= 0 ? C.STARVE : 0, sn = chill + C.SNOW * p.cold + (w.storm > 0 && !p.inside ? C.FREEZE * (1 + p.up * .08) * (1 - p.lee) : 0), wet = p.rd < C.RIVER_W - C.SHALLOW && !p.dryfoot ? C.DEEP : 0, hurt = dry + st + sn + wet;
    p.pain = hurt + (p.bit > 0 || (p.struck > 0 && w.atwar) ? .06 : 0); p.health += (hurt ? -hurt : p.water > .25 && p.food > .25 ? C.HEAL * (1 - .5 * p.tired) * (p.inside ? C.REST_IN : 1) : 0) * dt;
    if (p.years > p.end) { p.health = 0; p.old = true; }
    if (p.health <= 0) { p.alive = false; p.diedAt = w.t; if (p.mount) ashore(p); p.health = 0; p.act = 'dead'; if (p.spouse) { p.spouse.spouse = null; p.widowOf = p.spouse; }
      p.cause = p.old ? 'age' : p.bit > 0 ? 'beast' : p.struck > 0 ? (p.slayer ? 'enemy' : 'fight') : dry >= st && dry >= sn && dry ? 'thirst' : st >= sn + wet && st ? 'hunger' : wet > sn ? 'river' : 'cold'; w.deaths.push(p);
      if (p.cause === 'enemy') fallen(w, p);
      { if (p.coins > 0 && !p.kids.some(q => q.alive)) { w.sunk += p.coins; p.coins = 0; } const heirs = [...p.kids, p.widowOf].filter(q => q && q.alive && q.years >= C.REACHES).sort((x, y) => bond(p, y) - bond(p, x)), got = {}; // the closest first
        if (p.coins > 0) { const own = p.kids.filter(q => q.alive), n = p.coins; own.forEach((q, i) => q.coins += (n / own.length | 0) + (i < n % own.length ? 1 : 0)); p.coins = 0; if (heirs[0]) got.coins = 1; }
        if (heirs.length) { for (const [k, top] of [['iron', C.LOAD], ['carry', C.CARRY], ['wood', C.LOAD], ['stone', C.LOAD], ['seeds', C.SEEDS]]) for (const h of heirs) while (p[k] > 0 && h[k] < top) { p[k]--; h[k]++; got[k] = 1; }
          for (const b of w.houses) if (b.by === p) { b.by = heirs[0]; got.house = 1; } for (const b of w.builds) if (b.by === p) b.by = heirs[0]; for (const b of w.horses) if (b.friend === p) { b.friend = heirs[0]; got.horse = 1; } for (const b of w.animals) if (b.keeper === p) { b.keeper = heirs[0]; b.hx = heirs[0].x; b.hy = heirs[0].y; got.herd = 1; }
          const list = Object.keys(got); if (list.length) { w.did.left++; heirs[0].from = heirs[0].from || []; heirs[0].from.push({ who: p, what: list }); w.events.push({ k: 'left', a: p, b: heirs[0], what: list }); } } }
      for (const k of ['spear', 'hoe']) if (p[k] > 0) { const h = [p.widowOf, ...p.kids].find(q => q && q.alive && q.years >= C.REACHES && !q[k]); if (h) { h[k] = p[k]; w.events.push({ k: 'heir', a: p, b: h, what: k }); } } }
    else if (p.health > 1) p.health = 1;
  }
}
// both have to want it, both adults, both fed; the rest is up to them
function court(w, p) {
  const m = p.mate; if (!m || !m.alive || (p.spouse && p.spouse !== m) || (m.spouse && m.spouse !== p) || !m.court || p.preg > 0 || p.rest > 0 || p.years > C.FERTILE || p.food < .35 || p.water < .35 || m.food < .35 || m.water < .35) return;
  if (!p.spouse) { p.spouse = m; m.spouse = p; w.weddings++; const from = p.clan; if (from !== m.clan) { w.did.mixed++; anger(w, from, m.clan, -C.WEDDING); anger(w, m.clan, from, -C.WEDDING); p.clan = m.clan; p.boss = null; } w.events.push({ k: 'wed', a: p, b: m, from }); } // a rule of the world: a wife belongs to her husband's village, and so do the children
  if (w.people.reduce((n, q) => n + q.alive, 0) >= C.MAXP) return;
  p.preg = C.CARRYING; p.unborn = m;
}
function birth(w, p) {
  const dad = p.unborn, k = addPerson(w, child(w.r, dad.gene, p.gene, w.r() < .5 ? 0 : 1, C.MUT), p, dad);
  if (w.live) w.live.push(k); k.carer = p; k.coins = C.BIRTHCOIN; w.minted += C.BIRTHCOIN; p.preg = 0; p.rest = C.REST; p.food = Math.max(.05, p.food - .15); p.kids.push(k); dad.kids.push(k); w.births++; w.events.push({ k: 'born', a: k, b: p });
}

/* ---------- evolution: every child has a mother and a father ---------- */
const LOOKS = ['skin', 'hair', 'cloth', 'tall', 'tint', 'span'];
function newGene(r, sex) {
  const w = new Float32Array(NW); for (let i = 0; i < NW; i++) w[i] = r.n() * .35;
  return { sex, w, look: { skin: r(), hair: r(), cloth: r(), tall: r() } };
}
function child(r, dad, mom, sex, mut = 1) {
  if (hook.act) { const o = { sex, w: dad.w, look: { ...mom.look } }; return o; } // everyone learns with one mind while they are taught
  const w = new Float32Array(NW), big = r() < .15 ? .7 : .2, rate = r() < .5 ? .04 : .12;
  for (let h = 0; h < NH; h++) { const s = r() < .5 ? dad.w : mom.w; for (let i = 0; i < NIN; i++) w[h * NIN + i] = s[h * NIN + i]; }
  for (let o = 0; o < NOUT; o++) { const s = r() < .5 ? dad.w : mom.w, k = NIN * NH + o * (NH + 1); for (let i = 0; i <= NH; i++) w[k + i] = s[k + i]; }
  for (let i = 0; i < NW; i++) if (r() < rate * mut) w[i] = clamp(w[i] + r.n() * big * (mut < 1 ? C.DRIFT : 1), -6, 6);
  const look = {}; for (const k in dad.look) look[k] = clamp((r() < .5 ? dad : mom).look[k] + r.n() * .04, 0, 1);
  return { sex, w, look };
}
// an older mind keeps everything it knows and gets blank room for what the new stage adds
function upgrade(g, r) {
  const a = g.w; if (a.length === NW) return g; const F = STAGE.find(n => a.length === n.i * n.h + (n.h + 1) * n.o), w = new Float32Array(NW), O = NIN * NH;
  for (let h = 0; h < NH; h++) for (let i = 0; i < NIN; i++) w[h * NIN + i] = h < F.h ? (i < F.i ? a[h * F.i + i] : r.n() * .05) : r.n() * .35;
  for (let o = 0; o < NOUT; o++) for (let i = 0; i <= NH; i++) w[O + o * (NH + 1) + i] = o < F.o ? (i <= F.h ? a[F.h * F.i + o * (F.h + 1) + i] : 0) : r.n() * .35;
  return { sex: g.sex, w, look: g.look };
}
const score = p => p.age + p.kids.reduce((s, k) => s + .5 * k.age + k.kids.reduce((z, g) => z + .25 * g.age, 0), 0); // years lived by you, your children and grandchildren
/* One by one: quickest from zero, because it tries sixty different minds a lesson. The page uses it for teaching on the viewer's device. */
class Singles {
  constructor(o = {}) { this.V = o.villages || 10; this.K = o.rounds || 3; this.r = rng(o.seed || 1); this.gen = 1; this.hist = [];
    this.pop = []; const s = o.from; for (let i = 0; i < this.V * 10; i++) { const x = i % 2; if (!s) { this.pop.push(newGene(this.r, x)); continue; } const c = s.filter(g => g.sex === x), g = upgrade(c[this.r() * c.length | 0], this.r); this.pop.push(g); } }
  // runs one generation, then replaces it with its children. Returns what happened to it.
  generation() {
    const { r, V, K, pop } = this, S = new Float64Array(pop.length), T = new Float64Array(pop.length); let end = 0, kids = 0, grown = 0, fed = 0, wed = 0, sown = 0, farmed = 0, wild = 0, came = 0, slain = 0, eaten = 0;
    const M = pop.map((g, i) => i).filter(i => !pop[i].sex), F = pop.map((g, i) => i).filter(i => pop[i].sex);
    const shuf = a => { for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } };
    for (let k = 0; k < K; k++) { shuf(M); shuf(F);
      for (let v = 0; v < V; v++) {
        const w = makeWorld(r() * 4294967296), ids = [...M.slice(v * 5, v * 5 + 5), ...F.slice(v * 5, v * 5 + 5)];
        const ps = ids.map(i => addPerson(w, pop[i])); run(w);
        ps.forEach((p, j) => { S[ids[j]] += score(p) / K; T[ids[j]] += p.age / K; });
        end += w.people.filter(p => p.alive).length; wed += w.weddings; sown += w.sown; came += w.came; slain += w.slain; eaten += w.eatenBy; farmed += w.farmed; wild += w.wild || 0; for (const p of w.people) if (p.mom) { kids++; if (p.years >= C.ADULT) grown++; if (p.fed) fed++; }
      } }
    const n = V * K, by = a => a.slice().sort((a, b) => S[b] - S[a]), m = by(M), f = by(F);
    const st = { gen: this.gen, life: T.reduce((a, b) => a + b) / pop.length, end: end / n, wed: wed / n, kids: kids / n, grown: grown / n, fed: fed / n, sown: sown / n, farm: farmed / Math.max(1, farmed + wild), came: came / n, slain: slain / n, eaten: eaten / n };
    const best = [...m.slice(0, 5), ...f.slice(0, 5)].map(i => pop[i]);
    const next = [], half = V * 5, el = Math.max(2, half * .1 | 0), top = Math.max(4, half * .3 | 0), pickOf = a => a[Math.min(r() * top | 0, r() * top | 0)];
    for (const [s, a] of [[0, m], [1, f]]) for (let i = 0; i < half; i++) next.push(i < el ? pop[a[i]] : child(r, pop[pickOf(m)], pop[pickOf(f)], s));
    this.pop = next; this.gen++; this.hist.push(st);
    return { st, best };
  }
}

/* Tribes. Fighting a beast helps everyone but hurts the one who fights, so people judged one by one never learned it.
   Here ten founders share one family mind (each a little different), every tribe gets the same lands,
   and the tribe whose people lived the most years in total has more children tribes. */
/* What a hand from above can put into a running land. */
function drop(w, kind, x, y) { const ok = drop0(w, kind, x, y); if (ok) { if (kind === 'storm') { w.byHand = true; sign(w, kind, undefined, undefined, true); } else sign(w, kind, x, y, true); } return ok; }
function drop0(w, kind, x, y) {
  const d = Math.hypot(x, y); if (kind === 'storm') { w.storm = C.BLOW; w.events.push({ k: 'storm' }); return true; }
  if (kind === 'horse') { if (d > C.LAND - 1 || riverDist(w, x, y) < C.RIVER_W + .5) return false; addHorse(w, x, y); return true; }
  if (kind === 'beast') { if (d > C.WALL - 1) return false; addBeast(w, 1, { x, y }).raid = true; w.events.push({ k: 'beast', n: 1 }); return true; }
  const T = w.temple; if (T && (T.x - x) ** 2 + (T.y - y) ** 2 < 16 && ['food', 'tree', 'rock', 'tool'].includes(kind)) { T[{ food: 'food', tree: 'wood', rock: 'stone', tool: 'tool' }[kind]] += kind === 'tool' ? 1 : C.GIFT; return 'temple'; }
  if (kind === 'tool') return false;
  if (kind === 'bridge') { const c = crossing(w, x, y); if ((c.x - x) ** 2 + (c.y - y) ** 2 > 16 || d > C.LAND || w.builds.some(q => q.kind === 'bridge' && (q.x - c.x) ** 2 + (q.y - c.y) ** 2 < 25)) return false; w.builds.push({ kind, x: c.x, y: c.y, h: c.h, parts: C.PLACES.bridge.need, age: 0, food: 0, hp: C.WALLHP, by: null, clan: 0, byHand: true, id: w.ids2 = (w.ids2 || 0) + 1 }); return true; }
  if (d > C.LAND - 1 || (kind !== 'animal' && riverDist(w, x, y) < C.RIVER_W + .5)) return false;
  if (kind === 'food') w.crops.push({ crop: true, meat: true, gift: true, x, y, ripe: true, age: 0, grow: 1, rate: 0, fruit: C.MEAT, full: C.MEAT });
  if (kind === 'road') { let n = 0; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) n += pave(w, x + i, y + j); if (!n) return false; }
  if (kind === 'house') { if (d > C.LAND - 3 || riverDist(w, x, y) < C.RIVER_W + 1.6 || crowded(w, 'house', x, y) || w.houses.some(q => (q.x - x) ** 2 + (q.y - y) ** 2 < 14)) return false; let b = null, m = 1e9; for (const p of w.live || w.people) if (p.alive && adult(p)) { const v = (p.x - x) ** 2 + (p.y - y) ** 2; if (v < m) { m = v; b = p; } } if (!b) return false; w.houses.push({ x, y, parts: C.STEPS ? C.TIER.need[1] : C.NEED, tier: 1, age: 0, by: b, h: Math.random() * 6.283, byHand: true }); }
  if (kind === 'store' || kind === 'wall') w.builds.push({ kind, x, y, h: Math.atan2(y - (w.home[0] || { y: 0 }).y, x - (w.home[0] || { x: 0 }).x) + Math.PI / 2, parts: C.PLACES[kind].need, age: 0, food: 0, hp: C.WALLHP, by: null, clan: 0, byHand: true, id: w.ids2 = (w.ids2 || 0) + 1 });
  if (kind === 'well') w.builds.push({ kind, x, y, h: 0, parts: C.PLACES.well.need, age: 0, food: 0, hp: C.WALLHP, by: null, byHand: true });
  if (kind === 'iron' || kind === 'silver' || kind === 'gold') w.ore.push({ kind, x, y, left: C.VEIN[kind], id: Math.random() });
  if (kind === 'coin') { w.coins.push({ x, y, n: 10 }); w.minted += 10; }
  if (kind === 'animal') addAnimal(w, x, y);
  if (kind === 'rock') w.rocks.push({ x, y, stone: C.STONE, size: 1 });
  if (kind === 'tree') w.trees.push({ x, y, wood: C.WOOD, up: 1, fruit: C.FRUIT, grow: 0, size: 1 });
  return true;
}
function founders(g, r) { if (!r.n) r = rng(r() * 4294967296); const o = []; for (let i = 0; i < Math.max(20, C.START * C.PEOPLES); i++) o.push(child(r, g, g, i % 2, .2)); return o; }
function start(g, seed, g2 = g) {
  const r = rng(seed), w = makeWorld(r() * 4294967296); const A = founders(g, r), B = founders(g2, r); for (let i = 0; i < A.length; i++) addPerson(w, (clanOf(i) ? B : A)[i]); if (C.MIXED) { let n = 0; for (let c = 0; c < w.home.length; c++) { const P = w.people.filter(p => p.clan === c && !p.mom), M = P.filter(p => !p.sex), F = P.filter(p => p.sex); P.forEach(p => p.years = 20 + r() * 35); for (let i = 0; i < 6; i++) { const m = F[i % F.length], d = M[i % M.length]; if (!m || !d) continue; if (!m.spouse) { m.spouse = d; d.spouse = m; } const k = addPerson(w, child(r, d.gene, m.gene, i % 2, C.MUT), m, d); k.years = Math.min(i < 2 ? r() * 3 : 3 + r() * 11, Math.min(m.years, d.years) - C.ADULT); if (k.years < C.NURSE) k.carer = m; m.kids.push(k); d.kids.push(k); } } }
  w.taught = 1 + r() * .9; // some lands start with strong beasts, so that a wall is worth learning
  return w;
}
function play(g, seed, g2 = g) {
  const w = start(g, seed, g2);
  run(w);
  const st = { years: 0, y0: 0, y1: 0, end: 0, wed: w.weddings, kids: 0, grown: 0, fed: 0, sown: w.sown, farmed: w.farmed, wild: w.wild || 0, came: w.came, slain: w.slain, eaten: w.eatenBy };
  for (const k in w.did) st[k] = w.did[k];
  for (const p of w.people) { st.years += p.age / C.YEAR; { const v = p.age / C.YEAR + (p.alive ? C.ENDWORTH : 0); st.y1 += p.part * v; st.y0 += (1 - p.part) * v; } if (p.alive) st.end++; if (p.mom) { st.kids++; if (p.years >= C.ADULT) st.grown++; if (p.fed) st.fed++; } }
  // Five years are too short to see what a building is worth to those who come after, so the teacher counts it: this is the only thing rewarded besides years lived.
  const give = (by, v) => { const q = by ? by.part : .5; st.y1 += q * v; st.y0 += (1 - q) * v; }; st.good = 0; for (const h of w.houses) if (whole(h)) { const v = h.hall !== undefined ? C.WORTH.hall : C.WORTH.house; give(h.by, v); st.good += v; } let n = 0; for (const q of w.builds) if (q.parts >= C.PLACES[q.kind].need && (q.kind !== 'wall' || ++n <= 60)) { const v = (C.WORTH[q.kind] || 0) + q.food * C.WORTH.food; give(q.by, v); st.good += v; }
  return st;
}
class Evolution {
  constructor(o = {}) { this.N = o.tribes || 24; this.K = o.lands || 6; this.r = rng(o.seed || 1); this.gen = 1; this.hist = []; this.pop = [];
    for (let i = 0; i < this.N; i++) { const g = o.from ? upgrade(o.from[i % o.from.length], this.r) : newGene(this.r, 0); g.sum = g.n = 0; this.pop.push(g); } }
  // two minds share a land, one on each bank, and each is judged by how long its own line lived
  jobs() { const { r, N } = this, J = []; for (let k = 0; k < this.K; k++) { const seed = r() * 4294967296, o = this.pop.map((g, i) => i); for (let i = N - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [o[i], o[j]] = [o[j], o[i]]; } for (let i = 0; i + 1 < N; i += 2) J.push({ i: o[i], j: o[i + 1], seed }); } return J; }
  finish(jobs, res) {
    const { r, pop, N, K } = this, S = new Float64Array(N), st = { gen: this.gen }, land = {};
    jobs.forEach((j, q) => { const l = land[j.seed] = land[j.seed] || [0, 0]; l[0] += res[q].y0 / (N / 2); l[1] += res[q].y1 / (N / 2); for (const k in res[q]) st[k] = (st[k] || 0) + res[q][k] / jobs.length; });
    jobs.forEach((j, q) => { S[j.i] += (res[q].y0 - land[j.seed][0]) / K; S[j.j] += (res[q].y1 - land[j.seed][1]) / K; }); delete st.y0; delete st.y1;
    st.farm = st.farmed / Math.max(1, st.farmed + st.wild); delete st.farmed; delete st.wild;
    pop.forEach((g, i) => { g.sum += S[i]; g.n++; g.fit = g.sum / (g.n + 1); }); // a tribe that did well once must do well again
    const a = pop.slice().sort((x, y) => y.fit - x.fit), el = Math.max(2, N / 4 | 0), top = Math.max(3, N * .4 | 0), one = () => a[Math.min(r() * top | 0, r() * top | 0)], next = a.slice(0, el);
    while (next.length < N) { const c = child(r, one(), one(), 0, [.05, .15, .5][r() * 3 | 0]); c.sum = c.n = 0; next.push(c); }
    this.pop = next; this.gen++; this.hist.push(st); return { st, best: a[0] };
  }
  generation() { const j = this.jobs(); return this.finish(j, j.map(q => play(this.pop[q.i], q.seed, this.pop[q.j]))); }
}
function run(w, T = C.ROUND) { while (w.t < T && w.people.some(p => p.alive)) step(w); return w; }

/* genes <-> text: one signed byte per weight */
function pack(g) { let s = ''; for (const v of g.w) { const q = clamp(Math.round(v * 4000), -32767, 32767) + 32768; s += String.fromCharCode(q >> 8, q & 255); } return { s: g.sex, l: ['skin', 'hair', 'cloth', 'tall'].map(k => +g.look[k].toFixed(2)), w2: btoa(s) }; } // two bytes a weight
function unpack(o) { const b = atob(o.w2 || o.w), two = !!o.w2, w = new Float32Array(two ? b.length / 2 : b.length); for (let i = 0; i < w.length; i++) w[i] = two ? (b.charCodeAt(2 * i) * 256 + b.charCodeAt(2 * i + 1) - 32768) / 4000 : (b.charCodeAt(i) - 128) / 21; return { sex: o.s, w, look: { skin: o.l[0], hair: o.l[1], cloth: o.l[2], tall: o.l[3] } }; }

const api = { C, whole, need, beds, headOf, power, anger, hostile, armed, crier, might, CRAFTS, tier, rank, realmOf, mid2, sq, heldBy, take, free1, order, canBetter, crossing, ruling, known, wildAt, NW, NIN, NH, NOUT, rng, makeWorld, riverDist, aboard, height, bond, shapes, cell, addPerson, step, run, mover, newGene, child, upgrade, adult, WANTS, TRADES, drop, founders, clanOf, play, start, hook, Evolution, Singles, LOOKS, pack, unpack };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Life = api;
})(typeof self !== 'undefined' ? self : this);
