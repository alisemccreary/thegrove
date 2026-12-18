/* The Grove — shared app logic (no build step, no dependencies beyond Leaflet CDN) */

/* ---------------- Landmarks & geometry ----------------
   Outlines, landmarks and footpaths are traced from OpenStreetMap (© OpenStreetMap contributors, ODbL),
   pulled 2026-09-23. The Grove is OSM way "The Grove" (leisure=park, 45 nodes); the Circle likewise. */
const GROVE_CENTER = [34.36587, -89.53296];
const GROVE_BOUNDS = [
  [34.36490, -89.53470],
  [34.36661, -89.53092],
];
const GROVE_OUTLINE = [
  [34.36661, -89.53361], [34.36660, -89.53349], [34.36660, -89.53335], [34.36660, -89.53321],
  [34.36660, -89.53306], [34.36653, -89.53254], [34.36647, -89.53230], [34.36642, -89.53210],
  [34.36637, -89.53193], [34.36629, -89.53170], [34.36629, -89.53168], [34.36613, -89.53145],
  [34.36600, -89.53130], [34.36588, -89.53116], [34.36571, -89.53101], [34.36559, -89.53096],
  [34.36523, -89.53092], [34.36515, -89.53092], [34.36499, -89.53094], [34.36490, -89.53094],
  [34.36491, -89.53108], [34.36500, -89.53188], [34.36506, -89.53238], [34.36510, -89.53278],
  [34.36515, -89.53317], [34.36516, -89.53326], [34.36517, -89.53340], [34.36522, -89.53377],
  [34.36524, -89.53391], [34.36566, -89.53437], [34.36579, -89.53453], [34.36584, -89.53459],
  [34.36589, -89.53470], [34.36598, -89.53465], [34.36602, -89.53461], [34.36604, -89.53460],
  [34.36612, -89.53453], [34.36614, -89.53450], [34.36616, -89.53445], [34.36617, -89.53442],
  [34.36625, -89.53424], [34.36633, -89.53410], [34.36641, -89.53397], [34.36656, -89.53370],
];
/* The Circle (Lyceum–The Circle Historic District, NHL 2008) — also opens for tailgating Friday 7:30 PM */
const CIRCLE_OUTLINE = [
  [34.36596, -89.53499], [34.36594, -89.53481], [34.36589, -89.53470], [34.36584, -89.53459],
  [34.36579, -89.53453], [34.36566, -89.53437], [34.36524, -89.53391], [34.36514, -89.53404],
  [34.36482, -89.53469], [34.36475, -89.53488], [34.36473, -89.53516], [34.36475, -89.53523],
  [34.36476, -89.53526], [34.36480, -89.53537], [34.36491, -89.53558], [34.36503, -89.53571],
  [34.36510, -89.53576], [34.36517, -89.53578], [34.36529, -89.53581], [34.36542, -89.53580],
  [34.36546, -89.53580], [34.36560, -89.53575], [34.36567, -89.53571], [34.36574, -89.53563],
  [34.36581, -89.53551], [34.36591, -89.53534], [34.36596, -89.53515],
];
/* Paved footpaths crossing the Grove and the Circle — the Olmsted plan's "crisscrossed pedestrian pathways" */
const GROVE_PATHS = [[[34.36574,-89.53563],[34.36578,-89.53574],[34.36579,-89.53582],[34.36584,-89.53633],[34.36591,-89.53649],[34.36592,-89.53651],[34.36603,-89.53668],[34.36604,-89.53672],[34.36616,-89.53702],[34.36618,-89.53712],[34.36619,-89.53718],[34.36624,-89.53776],[34.36627,-89.53783],[34.36631,-89.53786],[34.36633,-89.53786],[34.3664,-89.53788]],[[34.36598,-89.53465],[34.366,-89.53469],[34.36601,-89.53474],[34.36602,-89.53477],[34.36606,-89.53497],[34.36606,-89.53501],[34.36611,-89.5354],[34.36612,-89.53547],[34.36607,-89.53556],[34.36602,-89.53565],[34.36593,-89.53581],[34.36586,-89.53581],[34.36579,-89.53582],[34.36572,-89.53583],[34.36543,-89.53587],[34.36519,-89.53591]],[[34.365,-89.5328],[34.36506,-89.53279],[34.3651,-89.53278],[34.36517,-89.53277]],[[34.36617,-89.53442],[34.36609,-89.53435],[34.36607,-89.53433],[34.36599,-89.53424],[34.36596,-89.53416],[34.36593,-89.53407],[34.36593,-89.53399],[34.36594,-89.53385]],[[34.36571,-89.53394],[34.36577,-89.53401],[34.36599,-89.53424]],[[34.36612,-89.53547],[34.36617,-89.53541],[34.36625,-89.53532],[34.3663,-89.53526],[34.36637,-89.53519],[34.36639,-89.53516],[34.36644,-89.53508],[34.36649,-89.53493],[34.36652,-89.53477],[34.36648,-89.53457],[34.36647,-89.53452],[34.36645,-89.53449],[34.36642,-89.53446],[34.3664,-89.53444],[34.3664,-89.53441],[34.3664,-89.53437],[34.36625,-89.53424]],[[34.3664,-89.53444],[34.36614,-89.5345]],[[34.36654,-89.53495],[34.36649,-89.53493],[34.36642,-89.53482],[34.36633,-89.53474],[34.36626,-89.53467],[34.36612,-89.53453]],[[34.36517,-89.53525],[34.36519,-89.53529],[34.36522,-89.53531],[34.36526,-89.53533],[34.36529,-89.53535],[34.36531,-89.53536],[34.36534,-89.53536],[34.36536,-89.53536],[34.36538,-89.53536],[34.3654,-89.53535],[34.36542,-89.53535],[34.36544,-89.53534],[34.36545,-89.53533],[34.36547,-89.53532],[34.3655,-89.5353],[34.36553,-89.53527],[34.36555,-89.53523],[34.36557,-89.53519],[34.36558,-89.53515],[34.36559,-89.53512],[34.36559,-89.53508],[34.36559,-89.53503],[34.36558,-89.535],[34.36558,-89.53497],[34.36556,-89.53494],[34.36555,-89.53491],[34.36553,-89.53488],[34.36551,-89.53485],[34.36549,-89.53483],[34.36547,-89.53482],[34.36543,-89.5348],[34.36539,-89.53479],[34.36536,-89.53478],[34.36532,-89.53478],[34.36528,-89.53479],[34.36525,-89.53481],[34.36522,-89.53483],[34.36519,-89.53486],[34.36516,-89.5349],[34.36514,-89.53493],[34.36514,-89.53494],[34.36512,-89.53499],[34.36512,-89.53502],[34.36512,-89.53509],[34.36512,-89.53513],[34.36514,-89.53519],[34.36516,-89.53523],[34.36517,-89.53525]],[[34.36486,-89.53566],[34.36491,-89.53558],[34.36497,-89.5355]],[[34.36529,-89.53501],[34.36528,-89.53503],[34.36527,-89.53505],[34.36527,-89.53507],[34.36528,-89.5351],[34.36529,-89.53512],[34.3653,-89.53514],[34.36533,-89.53516],[34.36534,-89.53516],[34.36536,-89.53516],[34.36538,-89.53516],[34.36539,-89.53515],[34.36541,-89.53513],[34.36542,-89.53511],[34.36543,-89.53508],[34.36543,-89.53506],[34.36543,-89.53504],[34.36542,-89.53502],[34.36541,-89.535],[34.3654,-89.53499],[34.36537,-89.53498],[34.36535,-89.53497],[34.36532,-89.53498],[34.3653,-89.53499],[34.36529,-89.53501]],[[34.36527,-89.53507],[34.36512,-89.53509],[34.36479,-89.53514]],[[34.36528,-89.53503],[34.36514,-89.53493],[34.36486,-89.53473]],[[34.3653,-89.53499],[34.36519,-89.53486],[34.36508,-89.53471],[34.36496,-89.53453]],[[34.36486,-89.53473],[34.36508,-89.53471],[34.3653,-89.53469],[34.36553,-89.53467],[34.36578,-89.53464]],[[34.3654,-89.53499],[34.36547,-89.53482],[34.36553,-89.53467],[34.36563,-89.53443]],[[34.36497,-89.5355],[34.36516,-89.53523],[34.36527,-89.53507]],[[34.36547,-89.5327],[34.36548,-89.53278],[34.36547,-89.53288],[34.36543,-89.53298],[34.36541,-89.53305],[34.36541,-89.5331],[34.36541,-89.53314],[34.36543,-89.53317],[34.36547,-89.53319]],[[34.36559,-89.53313],[34.36547,-89.53319],[34.36533,-89.53324],[34.36523,-89.53326]],[[34.36535,-89.53497],[34.36532,-89.53478],[34.36531,-89.53472],[34.3653,-89.53469],[34.36519,-89.53408]],[[34.36508,-89.5319],[34.36538,-89.53182],[34.36561,-89.53181],[34.36572,-89.53182],[34.36584,-89.53183],[34.366,-89.53181],[34.36629,-89.5317]],[[34.36529,-89.53376],[34.36527,-89.53366],[34.36524,-89.5334]],[[34.36508,-89.5319],[34.36499,-89.53108]],[[34.36513,-89.53237],[34.36506,-89.53238],[34.36501,-89.53239],[34.36496,-89.5324]],[[34.36524,-89.5334],[34.36542,-89.53347],[34.36569,-89.53365],[34.36594,-89.53385],[34.36617,-89.53404]],[[34.36524,-89.5334],[34.36523,-89.53326]],[[34.36523,-89.53326],[34.36522,-89.53316],[34.36522,-89.53315],[34.36517,-89.53277]],[[34.36592,-89.53456],[34.3659,-89.53452],[34.36569,-89.5343],[34.36566,-89.53427],[34.36562,-89.53423]],[[34.36587,-89.53455],[34.36584,-89.53459],[34.3658,-89.53463]],[[34.366,-89.5313],[34.36572,-89.53182],[34.36549,-89.53256]],[[34.36499,-89.53108],[34.36499,-89.53094],[34.36499,-89.53082]],[[34.36499,-89.53108],[34.36491,-89.53108],[34.36485,-89.53107]],[[34.36522,-89.53315],[34.36515,-89.53317],[34.3651,-89.53318],[34.36503,-89.5332]],[[34.36529,-89.53376],[34.3653,-89.53384],[34.36532,-89.53387],[34.36553,-89.53391],[34.36571,-89.53394],[34.36584,-89.53397],[34.36593,-89.53399],[34.36609,-89.53403],[34.36617,-89.53404],[34.36628,-89.53406],[34.36633,-89.5341]],[[34.36515,-89.53379],[34.36522,-89.53377],[34.36529,-89.53376]],[[34.36519,-89.53408],[34.36514,-89.53404],[34.36509,-89.53401]],[[34.36496,-89.53453],[34.36492,-89.53447],[34.36489,-89.53443]],[[34.36486,-89.53473],[34.36482,-89.53469],[34.36478,-89.53466]],[[34.36517,-89.53277],[34.36513,-89.53237],[34.36511,-89.53211]],[[34.36517,-89.53277],[34.36547,-89.5327],[34.36559,-89.53268],[34.36616,-89.53259],[34.36647,-89.53255]],[[34.36508,-89.5319],[34.365,-89.53188],[34.36496,-89.53188],[34.3649,-89.53188]],[[34.36533,-89.53324],[34.36538,-89.53315],[34.36539,-89.53312],[34.36541,-89.53305]],[[34.36532,-89.53387],[34.36536,-89.53377],[34.36536,-89.53373],[34.36536,-89.53371],[34.36533,-89.53368],[34.36527,-89.53366]],[[34.36479,-89.53514],[34.36473,-89.53516],[34.36469,-89.53516]],[[34.36522,-89.53569],[34.36523,-89.53564],[34.36529,-89.53535],[34.36533,-89.53516]],[[34.36542,-89.53575],[34.36538,-89.53536],[34.36536,-89.53516]],[[34.36561,-89.5356],[34.36547,-89.53532],[34.36539,-89.53515]],[[34.36571,-89.53579],[34.36567,-89.53571],[34.36561,-89.5356]],[[34.36598,-89.53536],[34.36591,-89.53534],[34.36584,-89.53531]],[[34.36584,-89.53531],[34.36557,-89.53519],[34.36542,-89.53511]],[[34.36602,-89.53498],[34.36596,-89.53499],[34.36592,-89.53499]],[[34.36592,-89.53499],[34.36559,-89.53503],[34.36543,-89.53506]],[[34.36598,-89.53465],[34.36602,-89.53461],[34.36604,-89.5346],[34.36612,-89.53453],[34.36614,-89.5345],[34.36616,-89.53445],[34.36617,-89.53442],[34.36625,-89.53424],[34.36633,-89.5341],[34.36641,-89.53397],[34.36659,-89.53368]],[[34.36578,-89.53468],[34.36555,-89.5349],[34.36555,-89.53491],[34.36542,-89.53502]],[[34.36563,-89.53443],[34.36566,-89.53437],[34.36569,-89.5343]],[[34.36562,-89.53423],[34.36577,-89.53401]],[[34.36562,-89.53423],[34.36559,-89.53419],[34.36541,-89.53399],[34.36532,-89.53387]],[[34.3666,-89.53366],[34.36659,-89.53368],[34.36653,-89.53363],[34.3665,-89.53355],[34.36612,-89.53322],[34.36575,-89.53287],[34.36559,-89.53268],[34.36549,-89.53256],[34.36529,-89.5323],[34.36511,-89.53211],[34.36508,-89.5319]],[[34.36647,-89.53255],[34.36653,-89.53254],[34.36658,-89.53252]],[[34.36657,-89.5341],[34.36641,-89.53397]],[[34.36602,-89.53477],[34.36604,-89.53473],[34.36604,-89.53469],[34.36605,-89.53466],[34.36604,-89.53461],[34.36604,-89.5346]],[[34.36598,-89.53465],[34.36592,-89.53456]],[[34.36587,-89.53455],[34.3659,-89.53452]],[[34.36592,-89.53456],[34.36594,-89.53455],[34.36595,-89.53454],[34.36598,-89.5345],[34.36603,-89.53442],[34.36609,-89.53435]],[[34.36578,-89.53468],[34.36579,-89.53467],[34.36579,-89.53466],[34.36579,-89.53465],[34.36578,-89.53464]],[[34.36578,-89.53464],[34.3658,-89.53463]],[[34.36479,-89.53514],[34.36476,-89.53526],[34.36473,-89.53538]]];
const LANDMARKS = [
  // Arch: sources say "east side of the Grove, at the entrance near the Student Union" (erected fall 1998).
  // Not tagged in OSM. Placed on the Grove's north-east boundary vertex — CONFIRM ON SITE and adjust if needed.
  { name: "Walk of Champions Arch (east entrance)", pos: [34.36642, -89.53210], icon: "🏛️" },
  // Stage: approximate — not mapped in OSM. Confirm on site and adjust.
  { name: "Grove Stage (approx.)", pos: [34.36565, -89.53270], icon: "🎤" },
  { name: "The Lyceum", pos: [34.36545, -89.53609], icon: "🎓" },
  { name: "Vaught-Hemingway Stadium", pos: [34.36197, -89.53438], icon: "🏟️" },
];

/* ---------------- 2026 home schedule ----------------
   Source: Ole Miss Athletics 2026 schedule (via en.wikipedia.org/wiki/2026_Ole_Miss_Rebels_football_team), checked 2026-09-23.
   kickoff: null = not yet announced by the SEC (announced ~6–12 days out). Offsets: CDT −05:00 through Oct 31, CST −06:00 from Nov 1. */
const GAMES = [
  { id: "g1", label: "vs. Charlotte",                      date: "2026-09-12", kickoff: "2026-09-12T18:45:00-05:00", tv: "ESPN2", result: "W 41–9" },
  { id: "g2", label: "vs. LSU (Magnolia Bowl)",            date: "2026-09-19", kickoff: "2026-09-19T18:30:00-05:00", tv: "ABC",   result: "W 32–24" },
  { id: "g3", label: "vs. Missouri",                       date: "2026-10-17", kickoff: null },
  { id: "g4", label: "vs. Auburn",                         date: "2026-10-31", kickoff: null },
  { id: "g5", label: "vs. Georgia",                        date: "2026-11-07", kickoff: null },
  { id: "g6", label: "vs. Wofford",                        date: "2026-11-21", kickoff: "2026-11-21T11:00:00-06:00", tv: "SECN+" },
  { id: "g7", label: "vs. Mississippi State (Egg Bowl)",   date: "2026-11-27", kickoff: "2026-11-27T11:00:00-06:00", tv: "ABC" },
];
function gameStart(g) { return new Date(g.kickoff || (g.date + (g.date >= "2026-11-01" ? "T11:00:00-06:00" : "T11:00:00-05:00"))); }
function gameEnd(g)   { return new Date(g.date + (g.date >= "2026-11-01" ? "T23:59:59-06:00" : "T23:59:59-05:00")); }
function kickoffText(g) {
  return g.kickoff
    ? gameStart(g).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/Chicago" }) + " CT" + (g.tv ? " · " + g.tv : "")
    : "kickoff TBA";
}
function nextGame() {
  const now = Date.now();
  return GAMES.find((g) => gameEnd(g).getTime() > now) || GAMES[GAMES.length - 1];
}

/* ---------------- Seed tents (demo) ---------------- */
const SEED_TENTS = [
  ["The Hotty Toddy Tent", "Derrick Freeman", "Jackson, MS", "prime", "100 strong every Saturday. Fried catfish, sweet tea, and the best stories in the Grove.", 34.36625, -89.53220],
  ["Chandelier Camp", "The Landrum Family", "Oxford, MS", "prime", "Three generations under one canopy since 1989. Chandeliers and all.", 34.36634, -89.53185],
  ["Magnolia & Vine", "Anna Claire Whitfield", "Madison, MS", "featured", "Fresh flowers, monogrammed napkins, and a serious charcuterie table.", 34.36610, -89.53270],
  ["The Tailgate Titans", "Marcus & Deb Colston", "Tupelo, MS", "featured", "Two smokers, one satellite dish, zero strangers. Come hungry.", 34.36600, -89.53200],
  ["Baldwin Tent", "Jenny Baldwin", "Columbus, MS", "featured", "Look for the blue-and-white stripes. Friends of friends always welcome.", 34.36588, -89.53315],
  ["Rebel Roost", "The Pattersons", "Batesville, MS", "free", "Wings, cornhole, and a TV for the early games.", 34.36581, -89.53180],
  ["Sweet Caroline's", "Caroline Hardy", "Grenada, MS", "free", "Named after Grandma Caroline. Her caramel cake shows up on rivalry weeks.", 34.36574, -89.53290],
  ["The Front Porch", "Jim & Nancy Ellis", "Memphis, TN", "featured", "Rocking chairs, box fans, and cold drinks — porch hospitality, Grove edition.", 34.36569, -89.53220],
  ["Delta Boys", "Wade Turnage", "Cleveland, MS", "free", "Tamales and duck-camp stories from the Mississippi Delta.", 34.36564, -89.53335],
  ["Vaught's Vantage", "The Kirkland Crew", "Oxford, MS", "prime", "Prime spot on the Walk of Champions. High-fives guaranteed at the walk-through.", 34.36633, -89.53191],
  ["Lucky Lyceum", "Beth & Tom Aldridge", "Natchez, MS", "free", "Small tent, big luck. Undefeated when Beth wears the lucky scarf.", 34.36556, -89.53200],
  ["The Juke Joint", "Reggie Malone", "Clarksdale, MS", "featured", "Blues on the speaker, ribs on the grill.", 34.36550, -89.53270],
  ["Camp Chancellor", "The Nguyens", "Southaven, MS", "free", "Pho on cold November Saturdays. You read that right.", 34.36544, -89.53315],
  ["Squad Squared", "Ole Miss Class of '09", "Everywhere", "free", "Reunion tent for the class of 2009. Find your old roommate here.", 34.36538, -89.53230],
  ["The Grove Office", "Hank Boone", "Jackson, MS", "featured", '"Working remote" every home Saturday. Spreadsheets not included.', 34.36533, -89.53180],
  ["Pearl Street Pavilion", "The Warrens", "Pearl, MS", "free", "Kid-friendly with a face painter on big weekends.", 34.36527, -89.53290],
  ["Bulldog-Free Zone", "Sara Beth Cummins", "Starkville, MS", "free", "She defected. We don't ask questions. Great queso.", 34.36521, -89.53335],
  ["Anchors & Oaks", "Cmdr. Roy Sanders (Ret.)", "Gulfport, MS", "featured", "Coast seafood boil under the oldest oak on the row.", 34.36518, -89.53200],
  ["The Levee", "Beau & Katie Trahan", "Vicksburg, MS", "free", "If the food runs out, the party doesn't.", 34.36511, -89.53260],
  ["Ten Bears Tent", "The Herrington Family", "Philadelphia, MS", "featured", "Neshoba County Fair veterans — we know how to camp in style.", 34.36605, -89.53150],
  ["Gameday Gals", "Missy, Prissy & Chrissy", "Ridgeland, MS", "free", "Matching outfits every week. Yes, we planned it.", 34.36592, -89.53140],
  ["The Tortoise & The Player", "Prof. Alan Weems", "Oxford, MS", "free", "Faculty tent. Extra credit for bringing deviled eggs.", 34.36557, -89.53140],
  ["Red Cup Society", "Trip Vandevender IV", "New Orleans, LA", "prime", "Silver trays, red cups, string quartet at noon. Tradition matters.", 34.36619, -89.53305],
  ["The Fumble", "Chad & the Boys", "Hernando, MS", "free", "We dropped the tent twice setting it up. It's part of the charm now.", 34.36531, -89.53140],
  ["Sixty-Acre Smokehouse", "The Buford Family", "Como, MS", "featured", "Whole-hog barbecue. Follow your nose.", 34.36546, -89.53155],
  ["Queens of the Canopy", "Tri-Delt Alumnae", "Oxford, MS", "featured", "Alumnae tent — sisters, legacies, and lemonade.", 34.36577, -89.53255],
  ["The Egg Basket", "Dot & Earl Simmons", "Water Valley, MS", "free", "Deviled eggs 31 ways. We counted.", 34.36622, -89.53163],
  ["Bell Tower Brunch", "The McAllisters", "Germantown, TN", "prime", "Biscuit bar and bloody marys from 8 a.m. sharp.", 34.36640, -89.53250],
  ["Coach's Corner", "Ray 'Coach' Haney", "Amory, MS", "free", "Play-by-play analysis you didn't ask for, free of charge.", 34.36584, -89.53165],
  ["The Last Tent", "Walker & June Pruitt", "Corinth, MS", "free", "Farthest from the stage, closest to the parking. Strategy.", 34.36504, -89.53160],
].map(([name, host, hometown, tier, desc, lat, lng], i) => ({
  // demo tents: every coordinate sits inside the OSM Grove outline (nudged toward the centre where the old draft spilled over the edge)
  id: "seed-" + i, slug: slugify(name), name, host, hometown, tier, desc, lat, lng, seed: true,
}));

/* ---------------- Store: seed + Supabase cache + this device ----------------
   allTents() stays synchronous so every page renders instantly (even offline).
   refreshTents() pulls the live list when online and fires "grove:tents" so pages re-render. */
function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function lsGet(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }
function lsSet(k, v) { localStorage.setItem(k, JSON.stringify(v)); }

function localTents()          { return lsGet("grove_tents", []); }          // claimed on this device, not yet synced
function saveLocalTents(list)  { lsSet("grove_tents", list); }
function remoteTents()         { return lsGet("grove_remote_tents", []); }   // last live list from Supabase
function myTokens()            { return lsGet("grove_my_tents", {}); }       // slug -> edit token (this device owns it)
function allTents() {
  const seen = new Set(); const out = [];
  for (const t of [...remoteTents(), ...localTents(), ...SEED_TENTS]) {
    if (!seen.has(t.slug)) { seen.add(t.slug); out.push(t); }
  }
  return out;
}
function myTents() {
  const tok = myTokens();
  return [...localTents(), ...remoteTents().filter((t) => tok[t.slug])];
}
function findTent(slug) { return allTents().find((t) => t.slug === slug); }
function currentUser() { return lsGet("grove_user", null); }
function saveUser(u) { lsSet("grove_user", u); }

function upsertTent(tent) {
  const list = localTents();
  const i = list.findIndex((t) => t.slug === tent.slug);
  if (i >= 0) list[i] = tent; else list.push(tent);
  saveLocalTents(list);
  const token = myTokens()[tent.slug];
  enqueue(token ? { op: "update", slug: tent.slug, token, tent } : { op: "claim", slug: tent.slug, tent });
}
function deleteTent(slug) {
  saveLocalTents(localTents().filter((t) => t.slug !== slug));
  lsSet("grove_remote_tents", remoteTents().filter((t) => t.slug !== slug));
  const token = myTokens()[slug];
  if (token) enqueue({ op: "delete", slug, token });
  else dequeueSlug(slug);
}

/* ---------------- Shared chrome ---------------- */
const PAGE = document.body.dataset.page || "";
function renderChrome() {
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="inner">
      <a class="brand" href="index.html">
        <span class="mark">The <em>Grove</em></span><span class="dot-com">.com</span>
      </a>
      <nav class="nav-links">
        <a href="map.html" ${PAGE === "map" ? 'class="active"' : ""}>Map</a>
        <a href="tents.html" ${PAGE === "tents" ? 'class="active"' : ""}>Tents</a>
        <a href="scholarship.html" ${PAGE === "scholarship" ? 'class="active"' : ""}>Scholarship</a>
        <a href="about.html" ${PAGE === "about" ? 'class="active"' : ""}>About</a>
        <a class="cta" href="claim.html">Claim Your Tent</a>
      </nav>
    </div>`;
  document.body.prepend(header);

  const nav = document.createElement("nav");
  nav.className = "bottom-nav";
  nav.innerHTML = `
    <div class="row">
      <a href="index.html" ${PAGE === "home" ? 'class="active"' : ""}><span class="ic">🏠</span>Home</a>
      <a href="map.html" ${PAGE === "map" ? 'class="active"' : ""}><span class="ic">🗺️</span>Map</a>
      <a href="tents.html" ${PAGE === "tents" ? 'class="active"' : ""}><span class="ic">⛺</span>Tents</a>
      <a href="dashboard.html" ${PAGE === "dashboard" ? 'class="active"' : ""}><span class="ic">📍</span>My Tent</a>
    </div>`;
  document.body.appendChild(nav);
  document.body.classList.add("has-bottom-nav");

  if (PAGE !== "map") {
    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="inner">
        <div>
          <div class="brand-line">The <em>Grove</em>.com</div>
          <p style="max-width:300px;font-size:.9rem;">Find any tailgate tent in the Grove at Oxford — and walk right to it.</p>
        </div>
        <div class="cols">
          <div class="col">
            <h4>Explore</h4>
            <a href="map.html">Grove Map</a><a href="tents.html">Tent Directory</a><a href="claim.html">Claim Your Tent</a>
          </div>
          <div class="col">
            <h4>More</h4>
            <a href="scholarship.html">Scholarship Fund</a><a href="about.html">About</a><a href="dashboard.html">My Tent</a>
          </div>
        </div>
      </div>
      <div class="disclaimer">
        TheGrove.com is an independent fan-built service and is not affiliated with, endorsed by, or sponsored by the
        University of Mississippi. Sample tents are shown until real claims come in. Schedule per Ole Miss Athletics; kickoff times appear as the SEC announces them. Map outlines &amp; paths &copy; OpenStreetMap contributors.
      </div>`;
    document.body.appendChild(footer);
  }
}
renderChrome();

/* ---------------- Map helpers ---------------- */
function tentIcon(t) {
  const emoji = t.tier === "prime" ? "🏆" : "⛺";
  return L.divIcon({
    className: "tent-marker " + (t.tier || "free"),
    html: `<div class="pin">${emoji}</div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 30],
    popupAnchor: [0, -26],
  });
}
function baseMap(elId, opts = {}) {
  const aerial = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    { maxNativeZoom: 19, maxZoom: 20, attribution: "Imagery &copy; Esri &amp; contributors" }
  );
  const street = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 20,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  });
  const map = L.map(elId, { zoomControl: !opts.noZoom, layers: [aerial] })
    .setView(opts.center || GROVE_CENTER, opts.zoom || 17);
  L.control.layers({ "🚁 Overhead": aerial, "🗺️ Street map": street }, null, { position: "bottomleft" }).addTo(map);
  // When a licensed drone photo of the Grove is available, drop it in as
  // assets/grove-aerial.jpg and it becomes the overhead view automatically.
  const droneShot = new Image();
  droneShot.onload = () =>
    L.imageOverlay("assets/grove-aerial.jpg", L.latLngBounds(GROVE_OUTLINE)).addTo(map);
  droneShot.src = "assets/grove-aerial.jpg";
  L.polygon(CIRCLE_OUTLINE, { color: "#f2e6c0", weight: 1.5, dashArray: "4 6", fillColor: "#c9a227", fillOpacity: 0.03, interactive: false }).addTo(map)
    .bindTooltip("The Circle", { permanent: false });
  GROVE_PATHS.forEach((p) => L.polyline(p, { color: "#fff8e6", weight: 2, opacity: 0.55, interactive: false }).addTo(map));
  L.polygon(GROVE_OUTLINE, { color: "#c9a227", weight: 2.5, dashArray: "6 6", fillColor: "#c9a227", fillOpacity: 0.05 }).addTo(map);
  map.attributionControl.addAttribution("Outlines &amp; paths &copy; <a href=\"https://www.openstreetmap.org/copyright\">OpenStreetMap</a> contributors");
  LANDMARKS.forEach((lm) => {
    L.marker(lm.pos, {
      icon: L.divIcon({ className: "tent-marker", html: `<div class="pin">${lm.icon}</div>`, iconSize: [30, 30], iconAnchor: [15, 28] }),
    }).addTo(map).bindTooltip(lm.name);
  });
  // Container can change size after init (pane resizes, fonts, mobile chrome) — keep tiles filling it
  setTimeout(() => map.invalidateSize(), 300);
  window.addEventListener("resize", () => map.invalidateSize());
  return map;
}
/* White canopy footprint (~10x7 ft) so tents read like a drone shot on the aerial view */
function tentFootprint(t) {
  const dLat = 0.00003, dLng = 0.000042;
  const edge = { prime: "#c9a227", featured: "#b31942", free: "#0e2244" };
  return L.rectangle(
    [[t.lat - dLat, t.lng - dLng], [t.lat + dLat, t.lng + dLng]],
    { color: edge[t.tier] || edge.free, weight: 2, fillColor: "#ffffff", fillOpacity: 0.85 }
  );
}
function tierBadge(t) {
  const cls = t.tier || "free";
  const label = cls === "prime" ? "Prime" : cls === "featured" ? "Featured" : "Free";
  return `<span class="badge ${cls}">${label}</span>`;
}

/* ---------------- Geometry for directions ---------------- */
function distanceFt(a, b) {
  const R = 20925525; // earth radius in feet
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(b[0] - a[0]);
  const dLng = toRad(b[1] - a[1]);
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}
function bearingText(a, b) {
  const toRad = (d) => (d * Math.PI) / 180;
  const y = Math.sin(toRad(b[1] - a[1])) * Math.cos(toRad(b[0]));
  const x =
    Math.cos(toRad(a[0])) * Math.sin(toRad(b[0])) -
    Math.sin(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.cos(toRad(b[1] - a[1]));
  const deg = (Math.atan2(y, x) * 180) / Math.PI;
  const dirs = ["north", "northeast", "east", "southeast", "south", "southwest", "west", "northwest"];
  return dirs[Math.round((((deg % 360) + 360) % 360) / 45) % 8];
}
function gmapsWalkLink(t) {
  return `https://www.google.com/maps/dir/?api=1&destination=${t.lat},${t.lng}&travelmode=walking`;
}

/* ---------------- Small utils ---------------- */
function esc(s) {
  return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function qs(name) { return new URLSearchParams(location.search).get(name); }
function tentCardHTML(t) {
  return `
    <article class="tent-card">
      <div class="swatch ${t.tier === "prime" ? "prime" : ""}"><span class="flag">${t.tier === "prime" ? "🏆" : "⛺"}</span></div>
      <div class="body">
        <h3>${esc(t.name)}</h3>
        <div class="meta">Hosted by ${esc(t.host)} · ${esc(t.hometown)}</div>
        <p class="desc">${esc(t.desc)}</p>
        <div class="foot">
          ${tierBadge(t)}
          <a class="btn btn-navy btn-sm" href="tent.html?t=${encodeURIComponent(t.slug)}">View tent</a>
        </div>
      </div>
    </article>`;
}
function startCountdown(el, dateStr) {
  function tick() {
    let ms = new Date(dateStr).getTime() - Date.now();
    if (ms < 0) ms = 0;
    const d = Math.floor(ms / 864e5);
    const h = Math.floor((ms % 864e5) / 36e5);
    const m = Math.floor((ms % 36e5) / 6e4);
    const s = Math.floor((ms % 6e4) / 1e3);
    el.innerHTML = [
      [d, "Days"], [h, "Hours"], [m, "Min"], [s, "Sec"],
    ].map(([n, l]) => `<div class="unit"><div class="num">${n}</div><div class="lbl">${l}</div></div>`).join("");
  }
  tick();
  setInterval(tick, 1000);
}


/* ================= Supabase sync (plain fetch — no SDK, no build step) ================= */
const CFG = window.GROVE_CONFIG || {};
const SB = CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY ? { url: CFG.SUPABASE_URL.replace(/\/$/, ""), key: CFG.SUPABASE_ANON_KEY } : null;
function sbHeaders() { return { apikey: SB.key, Authorization: "Bearer " + SB.key, "Content-Type": "application/json" }; }
function rowToTent(r) {
  return { id: r.id, slug: r.slug, name: r.name, host: r.host, hometown: r.hometown,
           desc: r.description || "Come say hello on game day!", tier: r.tier || "free", lat: r.lat, lng: r.lng, remote: true };
}
async function refreshTents() {
  if (!SB || !navigator.onLine) return;
  try {
    const r = await fetch(`${SB.url}/rest/v1/tents_public?select=*&order=created_at.desc&limit=5000`, { headers: sbHeaders() });
    if (!r.ok) return;
    const rows = await r.json();
    lsSet("grove_remote_tents", rows.map(rowToTent));
    window.dispatchEvent(new CustomEvent("grove:tents"));
  } catch {}
}
async function rpc(fn, body) {
  const r = await fetch(`${SB.url}/rest/v1/rpc/${fn}`, { method: "POST", headers: sbHeaders(), body: JSON.stringify(body) });
  if (!r.ok) throw new Error(fn + " " + r.status + " " + (await r.text()));
  return r.json();
}

/* Outbox: claims/edits made offline wait here and post when the signal comes back */
function outbox() { return lsGet("grove_outbox", []); }
function enqueue(job) {
  if (!SB) return;                                                 // demo mode: nowhere to post, keep it on-device
  const q = outbox().filter((j) => j.slug !== job.slug);          // latest op per slug wins
  q.push({ ...job, at: Date.now() }); lsSet("grove_outbox", q);
  flushOutbox();
}
function dequeueSlug(slug) { lsSet("grove_outbox", outbox().filter((j) => j.slug !== slug)); }
let flushing = false;
async function flushOutbox() {
  if (!SB || !navigator.onLine || flushing) return;
  const q = outbox(); if (!q.length) return;
  flushing = true;
  for (const job of q) {
    try {
      const t = job.tent;
      if (job.op === "claim") {
        const token = await rpc("claim_tent", {
          p_slug: t.slug, p_name: t.name, p_host: t.host, p_hometown: t.hometown, p_description: t.desc,
          p_tier: t.tier, p_lat: t.lat, p_lng: t.lng, p_email: t.ownerEmail, p_consented: !!t.consented,
        });
        const tok = myTokens(); tok[t.slug] = token; lsSet("grove_my_tents", tok);
        saveLocalTents(localTents().filter((x) => x.slug !== t.slug));   // now lives in the live list
      } else if (job.op === "update") {
        await rpc("update_tent", { p_token: job.token, p_name: t.name, p_host: t.host, p_hometown: t.hometown,
                                   p_description: t.desc, p_tier: t.tier, p_lat: t.lat, p_lng: t.lng });
        saveLocalTents(localTents().filter((x) => x.slug !== t.slug));
      } else if (job.op === "delete") {
        await rpc("delete_tent", { p_token: job.token });
        const tok = myTokens(); delete tok[job.slug]; lsSet("grove_my_tents", tok);
      }
      dequeueSlug(job.slug);
    } catch (err) {
      console.warn("[grove] sync failed, will retry:", err.message);
      if (/4\d\d/.test(err.message)) dequeueSlug(job.slug);   // rejected by server — don't retry forever
    }
  }
  flushing = false;
  await refreshTents();
}
window.addEventListener("online", flushOutbox);

/* ================= Offline: service worker + Grove tile prefetch ================= */
const GROVE_PAD = [[34.3640, -89.5366], [34.3677, -89.5292]]; // Grove + Circle + Lyceum + a walkable margin
function tileUrlsFor(bounds, zooms) {
  const urls = [];
  const [[s, w], [n, e]] = bounds;
  const lat2y = (lat, z) => Math.floor(((1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2) * 2 ** z);
  const lng2x = (lng, z) => Math.floor(((lng + 180) / 360) * 2 ** z);
  for (const z of zooms) {
    for (let x = lng2x(w, z); x <= lng2x(e, z); x++)
      for (let y = lat2y(n, z); y <= lat2y(s, z); y++)
        urls.push(`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`);
  }
  return urls;
}
function saveGroveOffline(onProgress) {
  return new Promise((resolve) => {
    if (!("serviceWorker" in navigator) || !navigator.onLine) return resolve({ skipped: true });
    navigator.serviceWorker.ready.then((reg) => {
      const urls = tileUrlsFor(GROVE_PAD, [16, 17, 18, 19]);
      const onMsg = (e) => {
        if (e.data?.type === "PREFETCH_PROGRESS") onProgress?.(e.data);
        if (e.data?.type === "PREFETCH_DONE") {
          navigator.serviceWorker.removeEventListener("message", onMsg);
          lsSet("grove_offline_saved", { at: Date.now(), tiles: e.data.total, failed: e.data.failed, v: CFG.APP_VERSION });
          resolve(e.data);
        }
      };
      navigator.serviceWorker.addEventListener("message", onMsg);
      reg.active?.postMessage({ type: "PREFETCH_TILES", urls });
    });
  });
}
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register("sw.js");
      const saved = lsGet("grove_offline_saved", null);
      if (!saved || saved.v !== CFG.APP_VERSION) saveGroveOffline();   // first visit: quietly save the Grove
    } catch (e) { console.warn("[grove] sw:", e.message); }
  });
}

/* Connection pill (bottom of screen) — tells people the site still works */
(function netPill() {
  const el = document.createElement("div");
  el.className = "net-pill"; document.body.appendChild(el);
  const draw = () => {
    const q = outbox().length;
    if (navigator.onLine && !q) { el.className = "net-pill"; return; }
    el.className = "net-pill show";
    el.textContent = !navigator.onLine
      ? "📡 No signal — map and tents still work" + (q ? ` · ${q} change${q > 1 ? "s" : ""} will post when you're back online` : "")
      : `⏳ Posting ${q} change${q > 1 ? "s" : ""}…`;
  };
  ["online", "offline", "grove:tents", "storage"].forEach((ev) => window.addEventListener(ev, draw));
  draw(); setInterval(draw, 4000);
})();

/* Kick off: live list first paint, then flush anything queued */
refreshTents().then(flushOutbox);
