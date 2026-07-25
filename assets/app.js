/* The Grove — shared app logic (no build step, no dependencies beyond Leaflet CDN) */

/* ---------------- Landmarks & geometry ---------------- */
/* The Grove sits at ~34.3653, -89.5339 (per OSM); all demo coords are anchored there */
const GROVE_CENTER = [34.36573, -89.53260];
const GROVE_BOUNDS = [
  [34.36500, -89.53390],
  [34.36650, -89.53120],
];
const GROVE_OUTLINE = [
  [34.36642, -89.53380], [34.36648, -89.53150], [34.36581, -89.53126],
  [34.36505, -89.53142], [34.36500, -89.53360], [34.36565, -89.53388],
];
const LANDMARKS = [
  { name: "Walk of Champions Arch", pos: [34.36652, -89.53210], icon: "🏛️" },
  { name: "Grove Stage", pos: [34.36565, -89.53270], icon: "🎤" },
];

/* ---------------- 2026 home schedule (kickoff times TBA — placeholder 11am CT) ---------------- */
const GAMES = [
  { id: "g1", label: "vs. Charlotte", date: "2026-09-12T11:00:00-05:00" },
  { id: "g2", label: "vs. LSU", date: "2026-09-19T11:00:00-05:00" },
  { id: "g3", label: "vs. Missouri", date: "2026-10-17T11:00:00-05:00" },
  { id: "g4", label: "vs. Auburn", date: "2026-10-31T11:00:00-05:00" },
  { id: "g5", label: "vs. Georgia", date: "2026-11-07T11:00:00-06:00" },
  { id: "g6", label: "vs. Wofford", date: "2026-11-21T11:00:00-06:00" },
  { id: "g7", label: "vs. Mississippi State (Egg Bowl)", date: "2026-11-28T11:00:00-06:00" },
];
function nextGame() {
  const now = Date.now();
  return GAMES.find((g) => new Date(g.date).getTime() > now) || GAMES[GAMES.length - 1];
}

/* ---------------- Seed tents (demo) ---------------- */
const SEED_TENTS = [
  ["The Hotty Toddy Tent", "Derrick Freeman", "Jackson, MS", "prime", "100 strong every Saturday. Fried catfish, sweet tea, and the best stories in the Grove.", 34.36625, -89.53660],
  ["Chandelier Camp", "The Landrum Family", "Oxford, MS", "prime", "Three generations under one canopy since 1989. Chandeliers and all.", 34.36634, -89.53625],
  ["Magnolia & Vine", "Anna Claire Whitfield", "Madison, MS", "featured", "Fresh flowers, monogrammed napkins, and a serious charcuterie table.", 34.36610, -89.53710],
  ["The Tailgate Titans", "Marcus & Deb Colston", "Tupelo, MS", "featured", "Two smokers, one satellite dish, zero strangers. Come hungry.", 34.36600, -89.53640],
  ["Baldwin Tent", "Jenny Baldwin", "Columbus, MS", "featured", "Look for the blue-and-white stripes. Friends of friends always welcome.", 34.36588, -89.53755],
  ["Rebel Roost", "The Pattersons", "Batesville, MS", "free", "Wings, cornhole, and a TV for the early games.", 34.36581, -89.53620],
  ["Sweet Caroline's", "Caroline Hardy", "Grenada, MS", "free", "Named after Grandma Caroline. Her caramel cake shows up on rivalry weeks.", 34.36574, -89.53730],
  ["The Front Porch", "Jim & Nancy Ellis", "Memphis, TN", "featured", "Rocking chairs, box fans, and cold drinks — porch hospitality, Grove edition.", 34.36569, -89.53660],
  ["Delta Boys", "Wade Turnage", "Cleveland, MS", "free", "Tamales and duck-camp stories from the Mississippi Delta.", 34.36564, -89.53775],
  ["Vaught's Vantage", "The Kirkland Crew", "Oxford, MS", "prime", "Prime spot on the Walk of Champions. High-fives guaranteed at the walk-through.", 34.36646, -89.53600],
  ["Lucky Lyceum", "Beth & Tom Aldridge", "Natchez, MS", "free", "Small tent, big luck. Undefeated when Beth wears the lucky scarf.", 34.36556, -89.53640],
  ["The Juke Joint", "Reggie Malone", "Clarksdale, MS", "featured", "Blues on the speaker, ribs on the grill.", 34.36550, -89.53710],
  ["Camp Chancellor", "The Nguyens", "Southaven, MS", "free", "Pho on cold November Saturdays. You read that right.", 34.36544, -89.53755],
  ["Squad Squared", "Ole Miss Class of '09", "Everywhere", "free", "Reunion tent for the class of 2009. Find your old roommate here.", 34.36538, -89.53670],
  ["The Grove Office", "Hank Boone", "Jackson, MS", "featured", '"Working remote" every home Saturday. Spreadsheets not included.', 34.36533, -89.53620],
  ["Pearl Street Pavilion", "The Warrens", "Pearl, MS", "free", "Kid-friendly with a face painter on big weekends.", 34.36527, -89.53730],
  ["Bulldog-Free Zone", "Sara Beth Cummins", "Starkville, MS", "free", "She defected. We don't ask questions. Great queso.", 34.36521, -89.53775],
  ["Anchors & Oaks", "Cmdr. Roy Sanders (Ret.)", "Gulfport, MS", "featured", "Coast seafood boil under the oldest oak on the row.", 34.36518, -89.53640],
  ["The Levee", "Beau & Katie Trahan", "Vicksburg, MS", "free", "If the food runs out, the party doesn't.", 34.36511, -89.53700],
  ["Ten Bears Tent", "The Herrington Family", "Philadelphia, MS", "featured", "Neshoba County Fair veterans — we know how to camp in style.", 34.36605, -89.53590],
  ["Gameday Gals", "Missy, Prissy & Chrissy", "Ridgeland, MS", "free", "Matching outfits every week. Yes, we planned it.", 34.36592, -89.53580],
  ["The Tortoise & The Player", "Prof. Alan Weems", "Oxford, MS", "free", "Faculty tent. Extra credit for bringing deviled eggs.", 34.36557, -89.53580],
  ["Red Cup Society", "Trip Vandevender IV", "New Orleans, LA", "prime", "Silver trays, red cups, string quartet at noon. Tradition matters.", 34.36619, -89.53745],
  ["The Fumble", "Chad & the Boys", "Hernando, MS", "free", "We dropped the tent twice setting it up. It's part of the charm now.", 34.36531, -89.53580],
  ["Sixty-Acre Smokehouse", "The Buford Family", "Como, MS", "featured", "Whole-hog barbecue. Follow your nose.", 34.36546, -89.53595],
  ["Queens of the Canopy", "Tri-Delt Alumnae", "Oxford, MS", "featured", "Alumnae tent — sisters, legacies, and lemonade.", 34.36577, -89.53695],
  ["The Egg Basket", "Dot & Earl Simmons", "Water Valley, MS", "free", "Deviled eggs 31 ways. We counted.", 34.36627, -89.53585],
  ["Bell Tower Brunch", "The McAllisters", "Germantown, TN", "prime", "Biscuit bar and bloody marys from 8 a.m. sharp.", 34.36640, -89.53690],
  ["Coach's Corner", "Ray 'Coach' Haney", "Amory, MS", "free", "Play-by-play analysis you didn't ask for, free of charge.", 34.36584, -89.53605],
  ["The Last Tent", "Walker & June Pruitt", "Corinth, MS", "free", "Farthest from the stage, closest to the parking. Strategy.", 34.36504, -89.53600],
].map(([name, host, hometown, tier, desc, lat, lng], i) => ({
  // seed coords were drafted 0.0044° west of the Grove; shift onto the real greenspace
  id: "seed-" + i, slug: slugify(name), name, host, hometown, tier, desc, lat, lng: lng + 0.0044, seed: true,
}));

/* ---------------- Store (seed + localStorage) ---------------- */
function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function localTents() {
  try { return JSON.parse(localStorage.getItem("grove_tents") || "[]"); } catch { return []; }
}
function saveLocalTents(list) { localStorage.setItem("grove_tents", JSON.stringify(list)); }
function allTents() { return [...SEED_TENTS, ...localTents()]; }
function findTent(slug) { return allTents().find((t) => t.slug === slug); }
function currentUser() {
  try { return JSON.parse(localStorage.getItem("grove_user") || "null"); } catch { return null; }
}
function saveUser(u) { localStorage.setItem("grove_user", JSON.stringify(u)); }
function upsertTent(tent) {
  const list = localTents();
  const i = list.findIndex((t) => t.slug === tent.slug);
  if (i >= 0) list[i] = tent; else list.push(tent);
  saveLocalTents(list);
}
function deleteTent(slug) {
  saveLocalTents(localTents().filter((t) => t.slug !== slug));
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
        University of Mississippi. Demo build — sample schedule and tent data shown for preview purposes.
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
  L.polygon(GROVE_OUTLINE, { color: "#c9a227", weight: 2.5, dashArray: "6 6", fillColor: "#c9a227", fillOpacity: 0.05 }).addTo(map);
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
