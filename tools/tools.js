/* 3D printing tools. Plain JavaScript, no libraries and no build step.
   Print values come from the cheat sheet in this repo. Update both together. */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const num = i => { const v = $("#" + i).value.trim(); return v === "" ? NaN : +v; };
const facts = (box, rows) => box.replaceChildren(...rows.flatMap(([k, v]) => [el("dt", { textContent: k }), el("dd", { textContent: v })]));
const on = (ids, fn) => { ids.forEach(i => $("#" + i).addEventListener("input", fn)); fn(); };
/* Storage can be blocked, for example in a private window, so nothing depends on it. */
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("cs3d-" + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("cs3d-" + k, JSON.stringify(v)); return true; } catch { return false; } },
};

/* Visitor statistics. Counts each name once per page view. Does nothing if GoatCounter is blocked or not on the page. */
const counted = new Set();
function tally(path, title) {
  const s = document.querySelector("script[data-goatcounter]");
  if (!s || counted.has(path)) return;
  counted.add(path);
  const send = () => window.goatcounter?.count?.({ path, title, event: true });
  window.goatcounter?.count ? send() : s.addEventListener("load", send, { once: true });
}

/* ---------- The list of tools ---------- */
const LEVELS = { b: "Beginner", i: "Intermediate", e: "Expert" };
const TOOLS = [
  { id: "check", lv: "b", name: "Before you print", page: "B2FirstPrint", does: "A checklist, and what your first layer is telling you.", words: "bed level first layer z offset nozzle height clean plate" },
  { id: "pick", lv: "b", name: "Which filament?", page: "E3Strength", does: "Say what the part has to do and get a filament for it.", words: "material strong heat outdoor sun flexible choose pla petg abs asa nylon pc tpu" },
  { id: "filament", lv: "b", name: "Filament settings", page: "B2FirstPrint", does: "Temperatures, retraction and drying for each filament.", words: "nozzle bed fan temperature dry pla petg tpu abs asa nylon pc" },
  { id: "fix", lv: "b", name: "Fix a problem", page: "B3Fixes", does: "Pick the picture that matches and work through the fixes.", words: "stringing warping clog spaghetti layer shift elephant foot gaps under extrusion not sticking overhang" },
  { id: "supports", lv: "i", name: "Easy-peel supports", page: "I1Supports", does: "Support settings that snap off cleanly.", words: "tree grid z distance interface overhang removal" },
  { id: "brims", lv: "i", name: "Easy-peel brims", page: "I2Brims", does: "Hold the part down, then snap the brim off by hand.", words: "gap mouse ears raft skirt warping corners adhesion" },
  { id: "ironing", lv: "i", name: "Ironing", page: "I3Ironing", does: "Smooth flat tops, and how much time it adds.", words: "smooth top surface flow spacing" },
  { id: "calibrate", lv: "e", name: "Calibrate", page: "E1Tuning", does: "Turn test prints into the numbers your slicer needs.", words: "flow esteps volumetric speed klipper marlin pressure advance retraction temperature tower shrink" },
  { id: "colour", lv: "e", name: "Colour changes", page: "E2MultiColor", does: "Which layers to change at, and what each change wastes.", words: "color multicolor purge flush ams mmu tower pause swap" },
  { id: "fit", lv: "e", name: "Fits and screws", page: "E3Strength", does: "Hole sizes for pegs, screws, nuts and inserts.", words: "tolerance clearance press fit heat set insert bolt m3 hinge" },
  { id: "cost", lv: "e", name: "Cost and price", page: "", does: "What a print costs, what to charge, and what's left on a spool.", words: "money sell electricity weight filament left profit" },
  { id: "spools", lv: "e", name: "My spools", page: "E1Tuning", does: "Keep the tuned settings and weight of every spool.", words: "calibration log filament inventory backup profile" },
];

/* ---------- Side tabs ---------- */
$$(".sidetabs").forEach(box => {
  let list = box.querySelector(".tabs");
  if (!list) {
    list = el("div", { className: "tabs" });
    list.setAttribute("role", "tablist"); list.setAttribute("aria-orientation", "vertical");
    list.setAttribute("aria-label", TOOLS.find(t => t.id === box.closest(".tool").id).name);
    box.querySelectorAll("[data-label]").forEach(p => {
      const b = el("button", { type: "button", id: "tab-" + p.id.slice(4), textContent: p.dataset.label });
      b.setAttribute("role", "tab"); b.setAttribute("aria-controls", p.id); b.dataset.tab = p.id.slice(4);
      p.setAttribute("aria-labelledby", b.id); list.append(b);
    });
    box.append(list);
  }
  const tabs = [...list.children];
  box.show = (name, focus) => {
    const t = tabs.find(x => x.dataset.tab === name) || tabs[0];
    tabs.forEach(x => { const yes = x === t; x.setAttribute("aria-selected", yes); x.tabIndex = yes ? 0 : -1; const p = document.getElementById(x.getAttribute("aria-controls")); if (!p.dataset.shared) p.hidden = !yes; else if (yes) p.setAttribute("aria-labelledby", x.id); });
    if (focus) t.focus();
    box.dataset.now = t.dataset.tab;
    box.dispatchEvent(new CustomEvent("tab", { detail: t.dataset.tab }));
  };
  const pick = (t, focus) => { box.show(t.dataset.tab, focus); if (box.closest(".tool").id !== "filament") history.replaceState(null, "", `#${box.closest(".tool").id}/${t.dataset.tab}`); };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => pick(t));
    t.addEventListener("keydown", e => {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      const to = e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : step ? (i + step + tabs.length) % tabs.length : -1;
      if (to >= 0) { e.preventDefault(); pick(tabs[to], true); }
    });
  });
  box.show();
});

/* ---------- My setup: chosen once, used by every tool ---------- */
const S = { mat: "PLA", app: "orca", ext: "dd", noz: "0.4" }, saved = store.get("setup", {}), followers = [];
for (const k in S) {
  const box = $("#set-" + k);
  if (saved && [...box.options].some(o => o.value === saved[k])) S[k] = saved[k];
  box.value = S[k];
  box.addEventListener("input", () => setup(k, box.value));
}
function setup(k, v) { S[k] = v; $("#set-" + k).value = v; store.set("setup", S); followers.forEach(f => f()); }
const follow = fn => { followers.push(fn); fn(); };

/* ---------- Filament settings ---------- */
const FIL = {
  PLA: { nozzle: "190 to 220 °C", bed: "50 to 60 °C", fan: "100%", box: "Not needed", dry: "50 to 55 °C for 4 to 6 hours", z: "0.15 to 0.2 mm", brim: "0.1 to 0.15 mm", dd: "0.4 to 1.0 mm", bow: "3 to 6 mm", soft: "about 55 to 60 °C", tip: "The easiest one to start with. Don't leave it in a hot car." },
  PETG: { nozzle: "220 to 250 °C", bed: "70 to 85 °C", fan: "30 to 50%", box: "Not needed", dry: "60 to 65 °C for 6 to 8 hours", z: "0.2 to 0.25 mm", brim: "0.15 to 0.25 mm, or use brim ears", dd: "0.4 to 1.0 mm", bow: "3 to 6 mm", soft: "about 75 to 80 °C", tip: "Raise the first layer by 0.02 to 0.05 mm, because it sticks hard. Use a textured plate or glue stick to protect a smooth one." },
  TPU: { nozzle: "210 to 235 °C", bed: "30 to 60 °C", fan: "50 to 100%", box: "Not needed", dry: "50 to 65 °C for 6 to 8 hours", z: "", brim: "", dd: "0 to 1.0 mm, as little as you can", bow: "Hard to print with a Bowden tube", soft: "varies by brand", tip: "Print slowly, about 20 to 40 mm/s for softer types. Keep it out of a filament changer if the maker says so." },
  "ABS or ASA": { nozzle: "230 to 260 °C", bed: "90 to 110 °C", fan: "0 to 30%", box: "Needed", dry: "65 to 80 °C for 4 to 8 hours", z: "0.15 to 0.2 mm", brim: "Same as PLA, but use a wide brim", dd: "0.4 to 1.0 mm", bow: "3 to 6 mm", soft: "about 95 to 100 °C", tip: "It gives off fumes, so ventilate the room. Let the part cool slowly to avoid warping. ASA lasts longer in the sun." },
  Nylon: { nozzle: "250 to 290 °C", bed: "70 to 100 °C with glue stick", fan: "0 to 30%", box: "Needed", dry: "80 to 90 °C for 8 to 12 hours", z: "", brim: "", dd: "0.4 to 1.0 mm", bow: "3 to 6 mm", soft: "about 100 to 150 °C", tip: "It soaks up water within hours, so print from a dry box. Carbon fibre types need a hardened nozzle. Check that your hotend is rated for this heat." },
  PC: { nozzle: "260 to 300 °C", bed: "100 to 120 °C", fan: "0 to 20%", box: "Needed", dry: "80 °C for 8 hours", z: "", brim: "", dd: "0.4 to 1.0 mm", bow: "3 to 6 mm", soft: "about 110 to 120 °C", tip: "Strong, but it warps. Check that your hotend and bed can reach these temperatures." },
};
follow(() => {
  const f = FIL[S.mat], d = +S.noz, direct = S.ext === "dd", n = v => +v.toFixed(2), box = $("#filament .sidetabs");
  if (box.dataset.now !== S.mat) box.show(S.mat);
  $("#fil-name").textContent = S.mat;
  facts($("#fil-out"), [["Nozzle", f.nozzle], ["Bed", f.bed], ["Part fan", f.fan], ["Enclosure", f.box], ["Layer height", `${n(d * .25)} to ${n(d * .75)} mm, start at ${n(d / 2)}`], ["Line width", `${n(d * 1.05)} to ${n(d * 1.25)} mm`],
    ["Retraction", direct ? f.dd : f.bow], ["Pressure advance", direct ? "0.02 to 0.1" : "0.3 to 1.0"], ...(f.z ? [["Support Z gap", f.z], ["Brim gap", f.brim]] : []), ["Dry it at", f.dry], ["Softens at", f.soft]]);
  $("#fil-tip").textContent = f.tip;
});
$("#filament .sidetabs").addEventListener("tab", e => { if (e.detail !== S.mat) setup("mat", e.detail); });

const mm = v => `${+v.toFixed(2)} mm`;
const SUP = {
  PLA: { z: [0.15, 0.2], xy: [0.4, 0.6], layers: "2", space: "0.2 mm", fuse: 0.1, sag: 0.28 },
  PETG: { z: [0.2, 0.25], xy: [0.6, 0.8], layers: "2 to 3", space: "0.3 to 0.5 mm", fuse: 0.15, sag: 0.32 },
};
const BRIM = {
  PLA: { gap: [0.1, 0.15], width: "3 to 5 mm", type: "Outer only", lift: "Normal", weld: 0.05, loose: 0.25 },
  PETG: { gap: [0.15, 0.25], width: "3 to 5 mm, or use ears", type: "Ears or painted", lift: "Raise it 0.02 to 0.05 mm for the first layer", weld: 0.1, loose: 0.35 },
};
/* The cheat sheet covers PLA and PETG. The rest start from the closest of the two. */
for (const m of ["ABS or ASA", "Nylon", "PC"]) { SUP[m] = { ...SUP.PLA, guess: "PLA" }; BRIM[m] = { ...BRIM.PLA, width: "8 to 10 mm, because it warps", guess: "PLA" }; }
SUP.TPU = { ...SUP.PETG, guess: "PETG" }; BRIM.TPU = { ...BRIM.PETG, guess: "PETG" };
const guess = g => g ? `The cheat sheet has no tested values for ${S.mat}, so these start from ${g}. Print a small test first. ` : "";
const NAMES = {
  orca: { z: "Top Z distance", xy: "Support/object XY distance", layers: "Top interface layers", space: "Top interface spacing", stype: "Support type", gap: "Brim-object gap", width: "Brim width", type: "Brim type", lift: "Z offset" },
  prusa: { z: "Top contact Z distance", xy: "XY separation", layers: "Top interface layers", space: "Interface pattern spacing", stype: "Support style", gap: "Brim separation gap", width: "Brim width", type: "Brim type", lift: "Z offset" },
  cura: { z: "Support Top Distance", xy: "Support X/Y Distance", layers: "Support Roof", space: "Support Roof Line Distance", stype: "Support Structure", gap: "Brim Distance", width: "Brim Width", type: "Brim location", lift: "Z offset, in the printer menu" },
};
const rect = (x, y, w, h, c, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${c}"/>`;
const layers = (x, y, w, h, step = 9) => Array.from({ length: Math.floor((h - 1) / step) }, (_, i) => `<path d="M${x} ${y + h - (i + 1) * step}h${w}" class="lay"/>`).join("");
const word = (x, y, t, a = "start") => `<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const pic = (id, w, h, inner, label) => { $(id).innerHTML = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${inner}</svg>`; };
/* Marks a gap with two arrows */
const gapMark = (x, y1, y2, t) => `<path d="M${x} ${y1 - 20}V${y1 - 1}m-4-6 4 6 4-6M${x} ${y2 + 20}V${y2 + 1}m-4 6 4-6 4 6" class="mark"/>${word(x + 12, (y1 + y2) / 2 + 5, t)}`;

/* ---------- Supports ---------- */
function supPicture() {
  const s = SUP[S.mat], z = +$("#su-try").value, g = z * 110, top = 70, under = top + 44, y = under + g;
  const state = z < s.fuse ? "weld" : z > s.sag ? "sag" : "clean", sag = state === "sag" ? 16 : 0;
  const pillars = [178, 210, 242, 274, 306].map(x => rect(x, y + 20, 9, 230 - y - 20, "sup")).join("");
  const part = `<path class="part" d="M70 ${top}H330V${under}Q245 ${under + sag * 2} 160 ${under}V230H70Z"/>${layers(70, top, 260, 44)}${layers(70, under, 90, 230 - under)}`;
  pic("#su-pic", 460, 262, rect(30, 230, 330, 10, "plate", 3) + `<g class="off">${rect(172, y, 150, 8, "iface")}${rect(172, y + 11, 150, 8, "iface")}${pillars}</g>` + part +
    (state === "weld" ? `<path class="scar" d="M176 ${under + 2}l6 7 8-8 9 9 8-8 10 8 9-9 8 9 10-9 9 9 9-8 9 8 8-9 10 9 9-9 9 8"/>` : "") +
    gapMark(344, under, y, mm(z)) + word(82, top + 28, "Your part") + word(338, 216, "Support"), `Side view of a part over a support with a ${mm(z)} gap`);
  $("#su-pic").className = "pic " + state;
  $("#su-try-out").textContent = mm(z);
  $("#su-say").textContent = state === "weld" ? "Too close. The support sticks to the part and leaves scars." : state === "sag" ? "Too far. It falls off easily, but the underside droops and looks rough." : "Good gap. The support snaps off and the underside stays tidy.";
}
function supports() {
  const m = S.mat, s = SUP[m], n = NAMES[S.app], goal = $("#su-goal").value;
  const at = goal === "easy" ? 1 : goal === "even" ? 0.5 : 0, z = s.z[0] + (s.z[1] - s.z[0]) * at, xy = s.xy[0] + (s.xy[1] - s.xy[0]) * at;
  const supZ = +(Math.round(z * 100) / 100).toFixed(2);
  facts($("#su-out"), [[n.z, mm(supZ)], [n.xy, mm(xy)], [n.layers, S.app === "cura" ? `On, about ${s.layers} layers thick` : s.layers], [n.space, s.space], [n.stype, $("#su-shape").value === "tree" ? "Tree" : S.app === "prusa" ? "Grid or Snug" : "Normal"]]);
  $("#su-note").textContent = guess(s.guess) + (goal === "easy" ? "This gives the easiest peel. The underside will be a little rougher." : goal === "even" ? "A balance of easy removal and a tidy underside." : "This gives the tidiest underside, but it takes more effort to remove.");
  $("#su-try").value = supZ;
  supPicture();
}
["su-goal", "su-shape"].forEach(i => $("#" + i).addEventListener("input", () => supports()));
$("#su-try").addEventListener("input", () => { $("#su-pic").classList.remove("go"); supPicture(); });
follow(() => supports());
function peel(btn, box) {
  $(btn).addEventListener("click", () => {
    const p = $(box);
    p.classList.remove("go"); void p.offsetWidth; p.classList.add("go");
    setTimeout(() => p.classList.remove("go"), 2600);
  });
}
peel("#su-peel", "#su-pic"); peel("#br-peel", "#br-pic");

/* Do I need supports? */
on(["sn-a", "sn-fan"], () => {
  const a = +$("#sn-a").value, cool = $("#sn-fan").value === "good" ? 5 : 0, r = a * Math.PI / 180, x = 130 + Math.sin(r) * 150, y = 220 - Math.cos(r) * 150;
  const verdict = a <= 45 + cool ? "ok" : a <= 60 + cool ? "maybe" : "need";
  $("#sn-a-out").textContent = a;
  pic("#sn-pic", 460, 256, rect(30, 220, 380, 10, "plate", 3) + `<path class="part" d="M70 220L${(x - 60).toFixed(1)} ${y.toFixed(1)}H${x.toFixed(1)}L130 220Z"/><path class="guide" d="M130 220V60"/><path class="mark" d="M130 150A70 70 0 0 1 ${(130 + Math.sin(r) * 70).toFixed(1)} ${(220 - Math.cos(r) * 70).toFixed(1)}"/>` +
    (verdict === "need" ? [0.5, 0.72, 0.94].map(t => { const px = 130 + (x - 130) * t, py = 220 + (y - 220) * t + 8; return rect(px - 4, py, 8, Math.max(0, 220 - py), "sup"); }).join("") : "") + word(330, 90, `${a}° lean`), `A wall leaning ${a} degrees from upright`);
  $("#sn-pic").className = "pic " + verdict;
  $("#sn-say").textContent = verdict === "ok" ? "No supports needed. Each layer still rests on the one below." : verdict === "maybe" ? "You might get away without them. Print a small test, slow down, or turn the part." : "Use supports, or turn the part so this face leans less.";
});

/* Two materials */
on(["s2-mat"], () => {
  const m = $("#s2-mat").value, other = m === "PLA" ? "PETG" : "PLA";
  facts($("#s2-out"), [["Part and support body", m], ["Support interface filament", other], ["Top Z distance", "0 mm. Try 0.1 mm if it still sticks"], ["Top interface spacing", "0 mm, so it's solid"], ["Top interface layers", "2 to 3"], ["Support/object XY distance", "0.35 to 0.5 mm"]]);
  pic("#s2-pic", 460, 214, rect(40, 186, 320, 10, "plate", 3) + rect(80, 40, 240, 50, "part") + layers(80, 40, 240, 50) + rect(90, 90, 220, 16, "other") + [100, 136, 172, 208, 244, 280].map(x => rect(x, 106, 12, 80, "part")).join("") + word(92, 72, `${m} part`) + word(330, 103, other) + word(330, 150, `${m} support`), `${other} layer between a ${m} part and its ${m} support`);
});

/* ---------- Brims ---------- */
function brimPicture() {
  const b = BRIM[S.mat], gap = +$("#br-try").value, g = gap * 130, state = gap < b.weld ? "weld" : gap > b.loose ? "sag" : "clean";
  const L = 150, R = 310, y = 196, lines = (x0, dir) => [0, 1, 2, 3].map(i => rect(dir > 0 ? x0 + i * 20 : x0 - 19 - i * 20, y, 19, 14, "sup", 4)).join("");
  const lifted = state === "sag" ? 'transform="rotate(-4 310 210)"' : "";
  pic("#br-pic", 460, 244, rect(30, 210, 400, 10, "plate", 3) + `<g ${lifted}>${rect(L, 60, R - L, 150, "part") + layers(L, 60, R - L, 150, 14)}</g>` + `<g class="off left">${lines(L - g, -1)}</g><g class="off">${lines(R + g, 1)}</g>` +
    (state === "weld" ? `<path class="scar" d="M${R + 1} 194l6 5-5 5 6 6M${L - 1} 194l-6 5 5 5-6 6"/>` : "") + `<path class="mark" d="M${R + g / 2} 160v28m-4-6 4 6 4-6"/>` + word(R + g / 2 + 10, 170, mm(gap)) + word(230, 140, "Your part", "middle") + word(R + g + 44, 238, "Brim", "middle"), `Side view of a part with a brim ${mm(gap)} away`);
  $("#br-pic").className = "pic " + state;
  $("#br-try-out").textContent = mm(gap);
  $("#br-say").textContent = state === "weld" ? "Too close. The brim melts into the part, so you end up cutting it off." : state === "sag" ? "Too far. The brim no longer holds the part, so corners can lift." : "Good gap. The brim holds the part down and still snaps off by hand.";
}
function brims() {
  const b = BRIM[S.mat], n = NAMES[S.app], easy = $("#br-goal").value === "easy", gap = b.gap[easy ? 1 : 0], tall = $("#br-part").value;
  facts($("#br-out"), [[n.gap, mm(gap)], [n.width, tall === "tall" && !b.guess ? "5 to 8 mm, for a tall or thin part" : b.width], [n.type, tall === "corner" ? "Ears, only on the corners that lift" : tall === "tall" ? "Outer only" : b.type], [n.lift, b.lift]]);
  $("#br-note").textContent = guess(b.guess) + (easy ? "This gives the easiest peel. If the brim comes loose while printing, reduce the gap by 0.05 mm." : "This holds harder. If the brim is tough to remove, increase the gap by 0.05 mm.");
  $("#br-try").value = gap;
  brimPicture();
}
["br-goal", "br-part"].forEach(i => $("#" + i).addEventListener("input", brims));
$("#br-try").addEventListener("input", () => { $("#br-pic").classList.remove("go"); brimPicture(); });
follow(brims);
const top4 = inner => `<rect x="4" y="4" width="192" height="142" rx="8" class="bed"/>${inner}`, box4 = rect(60, 45, 80, 60, "part", 3);
pic("#bt-full", 200, 150, top4([26, 19, 12].map((d, i) => `<rect x="${60 - d}" y="${45 - d}" width="${80 + d * 2}" height="${60 + d * 2}" rx="${d}" class="ring"/>`).join("") + rect(60, 45, 80, 60, "part", 3)), "Full brim seen from above");
pic("#bt-ears", 200, 150, top4([[60, 45], [140, 45], [60, 105], [140, 105]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" class="ear"/>`).join("") + box4), "Round ears on each corner seen from above");
pic("#bt-skirt", 200, 150, top4(`<rect x="28" y="16" width="144" height="118" rx="14" class="ring"/>` + box4), "Skirt around the part without touching it");
pic("#bt-raft", 200, 150, top4(rect(42, 28, 116, 94, "ear", 5) + [50, 64, 78, 92, 106, 120, 134, 148].map(x => `<path d="M${x} 28v94" class="lay"/>`).join("") + box4), "Raft under the whole part");

/* Printer calibration */
const res = (id, ok, big, rows, bad) => { $(`#${id}-big`).textContent = ok ? big : bad; const f = $(`#${id}-f`); f.hidden = !ok; if (ok) facts(f, rows); };
const nums = (...ids) => ids.map(num), fine = (...v) => v.every(x => Number.isFinite(x)), r3 = v => +v.toFixed(3), r4 = v => +v.toFixed(4);
on(["cf-how", "cf-old", "cf-mod", "cf-want", "cf-got"], () => {
  const [old, mod, want, got] = nums("cf-old", "cf-mod", "cf-want", "cf-got"), block = $("#cf-how").value === "block";
  $("#cf-block").hidden = !block; $("#cf-wall").hidden = block;
  const ok = fine(old) && old > 0 && (block ? fine(mod) : fine(want, got) && want > 0 && got > 0), v = block ? old * (100 + mod) / 100 : old * want / got;
  res("cf", ok, `New flow ratio: ${r3(v)}`, [["Change", `${v >= old ? "+" : ""}${((v / old - 1) * 100).toFixed(1)}%`], ["Does it look right?", v < .9 || v > 1.08 ? "It's unusual, so test and measure again" : "Yes, it's in the normal range"]], "Enter a number in each box");
});
on(["ce-old", "ce-ask", "ce-mark", "ce-left", "ce-rot"], () => {
  const [old, ask, mark, left, rot] = nums("ce-old", "ce-ask", "ce-mark", "ce-left", "ce-rot"), out = mark - left, ok = fine(old, ask, out) && old > 0 && ask > 0 && out > 0;
  res("ce", ok, ok ? `New steps: ${(old * ask / out).toFixed(2)} per mm` : "", [["Filament that really went in", `${r3(out)} mm of ${ask} mm`], ["Marlin command", `M92 E${(old * ask / out).toFixed(2)}, then M500 to save`], ...(rot > 0 ? [["Klipper rotation_distance", String(r4(rot * out / ask))]] : [])], "Check the numbers. The part left must be shorter than the mark.");
});
on(["cv-start", "cv-step", "cv-h", "cv-lh", "cv-lw", "cv-safe"], () => {
  const [st, step, h, lh, lw, safe] = nums("cv-start", "cv-step", "cv-h", "cv-lh", "cv-lw", "cv-safe"), ok = fine(st, step, h, lh, lw, safe) && step > 0 && h >= 0 && lh > 0 && lw > 0;
  const max = st + h * step, use = max * (100 - safe) / 100;
  $("#cv-safe-out").textContent = safe;
  res("cv", ok, `Set max flow to ${use.toFixed(1)} mm³/s`, [["Where it started to fail", `${max.toFixed(1)} mm³/s`], ["Fastest speed at that setting", `${Math.floor(use / (lh * lw))} mm/s with ${lh} mm layers and ${lw} mm lines`]], "Enter a number in each box");
});
on(["cp-start", "cp-step", "cp-h"], () => {
  const [st, step, h] = nums("cp-start", "cp-step", "cp-h"), ok = fine(st, step, h) && step > 0 && h >= 0, v = r4(st + h * step);
  res("cp", ok, `Pressure advance: ${v}`, [["Marlin", `M900 K${v}`], ["Klipper", `SET_PRESSURE_ADVANCE ADVANCE=${v}`], ["Slicer", "Save it in the filament profile"]], "Enter a number in each box");
});
on(["cs-want", "cs-got", "cs-hole", "cs-hgot"], () => {
  const [w, g, h, hg] = nums("cs-want", "cs-got", "cs-hole", "cs-hgot"), ok = fine(w, g, h, hg) && w > 0 && g > 0;
  res("cs", ok, `Scale to ${(w / g * 100).toFixed(2)}%`, [["Outside size is off by", `${r3(g - w)} mm`], ["X-Y hole compensation", `${r3((h - hg) / 2)} mm`], ["Worth fixing?", Math.abs(g - w) <= 0.1 ? "No, within 0.1 mm is normal" : "Yes, but check flow first"]], "Enter a number in each box");
});

/* Print cost */
const DENS = { PLA: 1.24, PETG: 1.27, TPU: 1.21, ABS: 1.04, ASA: 1.07, Nylon: 1.14, PC: 1.2 }, AREA = Math.PI * 0.875 ** 2;
["pl-mat", "pg-mat"].forEach(i => $("#" + i).append(...Object.keys(DENS).map(k => el("option", { textContent: k }))));
const cash = v => v.toLocaleString("en-US", { style: "currency", currency: $("#cur").value });
let total = 0;
/* What to charge. The fee comes out of the price, so it's added on top of cost and profit. */
function sell() {
  const [min, rate, extra, fee, up] = nums("sl-min", "sl-rate", "sl-extra", "sl-fee", "sl-up"), ok = fine(total, min, rate, extra, fee) && [min, rate, extra, fee].every(v => v >= 0) && fee < 100;
  const time = min / 60 * rate, base = total + time + extra, profit = base * up / 100, price = (base + profit) / (1 - fee / 100);
  $("#sl-up-out").textContent = up;
  res("sl", ok, `Charge about ${cash(price)}`, [["The print", cash(total)], ["Your time", cash(time)], ["Packing and parts", cash(extra)], ["Profit", cash(profit)], ["Marketplace fee", cash(price * fee / 100)]], "Check the numbers here and on the Print cost tab");
}
["sl-min", "sl-rate", "sl-extra", "sl-fee", "sl-up"].forEach(i => $("#" + i).addEventListener("input", sell));
on(["pc-g", "pc-price", "pc-kg", "pc-h", "pc-w", "pc-kwh", "pc-fail", "pc-wear", "cur"], () => {
  const [g, price, kg, h, w, kwh, fail, wear] = nums("pc-g", "pc-price", "pc-kg", "pc-h", "pc-w", "pc-kwh", "pc-fail", "pc-wear"), ok = fine(g, price, kg, h, w, kwh, fail, wear) && [g, price, h, w, kwh, wear].every(v => v >= 0) && kg > 0;
  $("#pc-fail-out").textContent = fail;
  const m = g * price / kg, p = h * w / 1000 * kwh, r = h * wear, x = (m + p + r) * fail / 100;
  total = ok ? m + p + r + x : NaN;
  res("pc", ok, `About ${cash(total)} for this print`, [["Filament", cash(m)], ["Electricity", cash(p)], ["Printer wear", cash(r)], ["Allowance for failures", cash(x)], ["Prints like this from one spool", g > 0 ? String(Math.floor(kg / g)) : "Any number"]], "Enter a number in each box");
  sell();
});
on(["pl-mat", "pl-all", "pl-empty", "pl-need"], () => {
  const [all, empty, need] = nums("pl-all", "pl-empty", "pl-need"), left = all - empty, d = DENS[$("#pl-mat").value], ok = fine(all, empty, need) && left >= 0, metres = left / d / AREA;
  res("pl", ok, ok ? `${Math.round(left)} g left, about ${Math.round(metres)} m` : "", [["Enough for this print?", need <= left * .97 ? "Yes" : need <= left ? "Only just, so watch it" : `No, you're ${Math.ceil(need - left)} g short`], ["Left afterwards", need <= left ? `${Math.round(left - need)} g` : "None"]], "The full weight must be more than the empty spool");
});
on(["pg-mat", "pg-n", "pg-v", "pg-m", "pg-price", "cur"], () => {
  const [n, v, m, price] = nums("pg-n", "pg-v", "pg-m", "pg-price"), ok = fine(n, v, m, price) && [n, v, m, price].every(x => x >= 0), g = n * v * m / 1000 * DENS[$("#pg-mat").value];
  $("#pg-m-out").textContent = m;
  res("pg", ok, `About ${g < 10 ? g.toFixed(1) : Math.round(g)} g of waste`, [["Cost of the waste", cash(g * price / 1000)], ["Length", `${(g / DENS[$("#pg-mat").value] / AREA).toFixed(1)} m`], ["Saved by flushing into infill", "Up to all of it, on parts with enough infill"]], "Enter a number in each box");
});
/* The material lists follow the filament in My setup */
follow(() => ["pl-mat", "pg-mat"].forEach(i => { $("#" + i).value = S.mat === "ABS or ASA" ? "ABS" : S.mat; $("#" + i).dispatchEvent(new Event("input")); }));

/* ---------- Before you print ---------- */
const CHECKS = [["Level the bed", "Use auto-levelling or the paper test."], ["Clean the plate", "Use dish soap and water, then don't touch it."], ["Dry the filament", "It needs it if it pops, hisses or strings."], ["Pick the right profile", "Match your printer, nozzle and filament."],
  ["Print a small test", "A calibration cube or a flat square will do."], ["Watch the first layer", "Stop early if it doesn't stick."], ["Let the plate cool", "Then flex it to pop the part off."]];
const ticked = new Set([].concat(store.get("ticks", [])));
$("#ck-list").append(...CHECKS.map(([t, d], i) => {
  const b = el("input", { type: "checkbox", checked: ticked.has(i) });
  b.addEventListener("input", () => { b.checked ? ticked.add(i) : ticked.delete(i); ticks(); });
  return el("li", {}, el("label", {}, b, el("span", {}, el("strong", { textContent: t }), " " + d)));
}));
function ticks() {
  store.set("ticks", [...ticked]);
  $("#ck-say").textContent = ticked.size === CHECKS.length ? "All done. Enjoy your print." : `${ticked.size} of ${CHECKS.length} done`;
}
$("#ck-reset").addEventListener("click", () => { ticked.clear(); $$("#ck-list input").forEach(b => { b.checked = false; }); ticks(); });
ticks();

on(["fl-z"], () => {
  const z = +$("#fl-z").value, state = z < -0.03 ? "low" : z > 0.03 ? "high" : "good", h = 30 + z * 110, w = Math.min(62, 52 * 30 / h), y = 150 - h;
  const beads = [0, 1, 2, 3, 4, 5].map(i => rect((64 + i * 52 + (52 - w) / 2).toFixed(1), y.toFixed(1), w.toFixed(1), h.toFixed(1), "part", Math.min(h / 2, state === "high" ? 24 : 12).toFixed(1))).join("");
  const ridges = state === "low" ? [1, 2, 3, 4, 5].map(i => `<path class="part" d="M${64 + i * 52 - 9} ${y + 3}q9-22 18 0z"/>`).join("") : "";
  pic("#fl-pic", 460, 190, rect(40, 150, 360, 12, "plate", 3) + beads + ridges + word(220, 184, state === "low" ? "Ridges, rough to touch" : state === "high" ? "Lines don't touch" : "Flat lines that just touch", "middle"), "Side view of the lines in a first layer");
  $("#fl-pic").className = "pic " + { low: "need", good: "ok", high: "maybe" }[state];
  $("#fl-out").textContent = Math.abs(z) < 0.001 ? "just right" : `${Math.abs(z).toFixed(2)} mm too ${z < 0 ? "low" : "high"}`;
  $("#fl-say").textContent = { low: "Too low. The plastic has nowhere to go, so it's rough or see-through. Raise the nozzle.", high: "Too high. The lines are round and the part can pop off. Lower the nozzle.", good: "Just right. Leave it there and save it." }[state];
});

/* ---------- Which filament? ---------- */
const MATS = [
  { n: "PLA", heat: 55, sun: 0, tough: 0, flex: 0, box: 0, hot: 0, easy: 5, why: "The easiest to print, and stiff. Best for indoor parts." },
  { n: "PETG", heat: 75, sun: 1, tough: 1, flex: 0, box: 0, hot: 0, easy: 4, why: "Tough, and fine outdoors. It strings a little." },
  { n: "ABS or ASA", heat: 95, sun: 1, tough: 1, flex: 0, box: 1, hot: 0, easy: 2, why: "Takes heat. Choose ASA for sun, and ventilate the room." },
  { n: "Nylon", heat: 100, sun: 0, tough: 1, flex: 0, box: 1, hot: 1, easy: 1, why: "Very strong. It must stay dry." },
  { n: "PC", heat: 110, sun: 0, tough: 1, flex: 0, box: 1, hot: 1, easy: 1, why: "Very strong and takes the most heat here, but it warps." },
  { n: "TPU", heat: 60, sun: 1, tough: 1, flex: 1, box: 0, hot: 0, easy: 3, why: "Bends like rubber. Print it slowly, with direct drive if you can." },
];
on(["pk-heat", "pk-type", "pk-sun", "pk-box", "pk-hot", "pk-new"], () => {
  const heat = +$("#pk-heat").value, type = $("#pk-type").value, [sun, box, hot, fresh] = ["sun", "box", "hot", "new"].map(i => $("#pk-" + i).checked);
  const list = MATS.map(m => {
    const no = [];
    if (type === "flex" && !m.flex) no.push("it's stiff");
    if (type !== "flex" && m.flex) no.push("it's flexible");
    if (m.heat < heat) no.push(`it softens near ${m.heat} °C`);
    if (type === "tough" && !m.tough) no.push("it's brittle");
    if (sun && !m.sun) no.push("it doesn't last outside");
    if (m.box && !box) no.push("it needs an enclosure");
    if (m.hot && !hot) no.push("it needs a hotter nozzle");
    return { ...m, no, risky: fresh && m.easy < 3 };
  }).sort((a, b) => a.no.length - b.no.length || a.risky - b.risky || b.easy - a.easy);
  const good = list.filter(m => !m.no.length), show = good.length ? good : list.slice(0, 2);
  $("#pk-out").replaceChildren(el("h3", { textContent: good.length ? "Use " + good[0].n : "Nothing fits all of that" }), ...show.map((m, i) => {
    const b = el("button", { type: "button", className: "button plain", textContent: "See its settings" });
    b.setAttribute("aria-label", `See the settings for ${m.n}`);
    b.addEventListener("click", () => { setup("mat", m.n); location.hash = "filament"; });
    const close = !m.no.length && m.heat - heat < 10 ? ` It softens near ${m.heat} °C, which is close to your limit.` : "";
    return el("div", { className: "rank" + (good.length && !i ? " best" : "") }, el("div", {}, el("strong", { textContent: m.n }), el("p", { textContent: m.no.length ? `The closest, but ${m.no.join(" and ")}.` : m.why + close + (m.risky ? " Hard for a first try." : "") })), b);
  }));
});

/* ---------- Fix a problem ---------- */
const FIXES = [
  ["stick", "Not sticking", "The plate is dirty, the nozzle is too high, or the bed is too cool.", ["Wash the plate with dish soap and water, and don't touch it afterwards.", "Lower the nozzle by 0.02 mm at a time until the lines touch.", "Raise the bed by 5 °C.", "Add a brim."]],
  ["string", "Stringing", "The filament is wet or too hot, or it isn't pulled back far enough.", ["Dry the spool.", "Lower the nozzle temperature by 5 °C.", "Raise retraction a little at a time.", "Turn on wipe."]],
  ["warp", "Warping", "The corners cool and shrink, often because of a draft.", ["Add a brim, or ears on the corners that lift.", "Raise the bed temperature by 5 °C.", "Block drafts from windows and fans.", "Use an enclosure for ABS or ASA."]],
  ["foot", "Elephant foot", "The first layer is squashed, or the bed is too hot.", ["Raise the nozzle by 0.02 mm for the first layer.", "Turn on elephant foot compensation.", "Lower the bed temperature by 5 °C."]],
  ["gaps", "Gaps or weak walls", "Not enough plastic is coming out.", ["Print slower, to see if the hot end can't keep up.", "Check the flow ratio.", "Do a cold pull to clear a partial clog.", "Dry the spool."]],
  ["shift", "Layer shift", "The nozzle hit the part, or a belt is loose.", ["Turn on Z-hop.", "Check and tighten the belts.", "Give overhangs more cooling, so they don't curl up into the nozzle."]],
  ["mess", "Spaghetti mess", "The part came loose while printing.", ["Clean the plate and check the first layer.", "Add a brim.", "Add supports under anything that starts in mid-air."]],
  ["clog", "Nothing comes out", "The nozzle is blocked, or the extruder is grinding the filament.", ["Heat the nozzle and push the filament through by hand.", "Do a cold pull.", "Clean the filament dust off the extruder gear.", "Fit a new nozzle."]],
  ["droop", "Droopy overhangs", "The slope is too steep or too hot, with too little cooling.", ["Use supports for anything over 45°.", "Turn up the part fan, if the filament allows it.", "Print overhangs slower.", "Turn the part so the face leans less."]],
];
$("#fx-list").append(...FIXES.map((f, i) => {
  const b = el("button", { type: "button" }, el("img", { src: `img/fix-${f[0]}.svg`, alt: "" }), f[1]);
  b.addEventListener("click", () => fixing(i, 0));
  return b;
}));
function fixing(i, n) {
  const [img, name, why, steps] = FIXES[i], box = $("#fx-one"), done = n < 0, out = n >= steps.length;
  const btn = (t, fn, plain) => { const b = el("button", { type: "button", className: "button" + (plain ? " plain" : ""), textContent: t }); b.addEventListener("click", fn); return b; };
  const back = () => { box.hidden = true; $("#fx-pick").hidden = false; $("#fx-list").children[i].focus(); };
  const head = el("h3", { textContent: name, tabIndex: -1 });
  box.replaceChildren(head, el("div", { className: "case" }, el("img", { src: `img/fix-${img}.svg`, alt: "" }), el("div", {}, el("p", {}, el("strong", { textContent: "Why it happens: " }), why),
    done ? el("p", { className: "big", textContent: "Fixed. Write down what you changed." })
      : out ? el("p", { className: "big", textContent: "None of those worked. Look at when it fails, on the next tab." })
      : el("div", { className: "try" }, el("span", { textContent: `Try ${n + 1} of ${steps.length}` }), el("p", { textContent: steps[n] })),
    el("p", { className: "row" }, ...(done || out ? [] : [btn("That fixed it", () => fixing(i, -1)), btn("Still happening", () => fixing(i, n + 1), 1)]), btn("All problems", back, 1)))));
  if (n > 0 && !done) box.append(el("h4", { textContent: "Already tried" }), el("ul", { className: "tried" }, ...steps.slice(0, n).map(s => el("li", { textContent: s }))));
  $("#fx-pick").hidden = true; box.hidden = false; head.focus();
}

/* ---------- Ironing ---------- */
const IRON = { PLA: { flow: 12, speed: "15 to 30 mm/s", note: "PLA gives the best results." }, PETG: { flow: 10, speed: "15 mm/s, because it needs to go slower", note: "PETG works, but expect a little stringing. Dry the spool first." }, TPU: { flow: 10, speed: "Skip it", note: "Don't iron TPU. It's too soft to smooth." } };
const IRONAMES = {
  orca: ["Quality, then Ironing", "Ironing type", "Topmost surface", "Ironing flow", "Ironing line spacing", "Ironing speed", "Top shell layers", "Top surface pattern"],
  prusa: ["Infill, then Ironing, in expert mode", "Ironing type", "Topmost surface only", "Flow rate", "Spacing between ironing passes", "Ironing speed", "Solid layers, top", "Top fill pattern"],
  cura: ["Top/Bottom, then Enable Ironing", "Iron Only Highest Layer", "On", "Ironing Flow", "Ironing Line Spacing", "Ironing Speed", "Top Layers", "Monotonic Top/Bottom Order"],
};
function ironPicture() {
  const f = +$("#ir-flow").value, state = f < 9 ? "maybe" : f > 16 ? "need" : "ok";
  const top = Array.from({ length: 10 }, (_, i) => { const x = 80 + i * 28; return state === "maybe" ? `Q${x + 14} ${70 - (9 - f) * 3 - 4} ${x + 28} 70` : state === "need" ? `Q${x + 14} ${70 - (f - 14) * 2 * (i % 3 ? 1 : 1.8)} ${x + 28} 70` : `H${x + 28}`; }).join("");
  pic("#ir-pic", 460, 180, rect(50, 150, 340, 10, "plate", 3) + `<path class="part" d="M80 70${top}V150H80Z"/>` + layers(80, 74, 280, 76, 14) + (state === "ok" ? `<path class="shine" d="M110 82H330"/>` : ""), "Side view of an ironed top");
  $("#ir-pic").className = "pic " + state;
  $("#ir-flow-out").textContent = f;
  $("#ir-say").textContent = { maybe: "Too little. The grooves between lines stay visible.", need: "Too much. Extra plastic builds up into waves and lumpy edges.", ok: "Good flow. It fills the small gaps and leaves an even sheen." }[state];
}
follow(() => {
  const m = IRON[S.mat] || { ...IRON.PLA, note: guess("PLA").trim() }, n = IRONAMES[S.app], skip = S.mat === "TPU";
  facts($("#ir-out"), skip ? [["Ironing", "Off"]] : [["Where to find it", n[0]], [n[1], n[2]], [n[3], `10 to 15%, start at ${m.flow}%`], [n[4], "0.1 mm"], [n[5], m.speed], [n[6], "5 or more"], [n[7], S.app === "cura" ? "On" : "Monotonic"]]);
  $("#ir-note").textContent = m.note;
  $("#ir-flow").value = m.flow; ironPicture();
});
$("#ir-flow").addEventListener("input", ironPicture);
const span = s => { const m = Math.max(1, Math.round(s / 60)); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`; };
on(["it-w", "it-l", "it-s", "it-g"], () => {
  const [w, l, s, g] = nums("it-w", "it-l", "it-s", "it-g"), ok = fine(w, l, s, g) && [w, l, s, g].every(v => v > 0);
  res("it", ok, ok ? `At least ${span(w * l / g / s)} more` : "", [["Area to iron", `${r3(w * l / 100)} cm²`], ["Distance the nozzle travels", `${Math.round(w * l / g / 1000)} m`]], "Enter a number above zero in each box");
});

/* ---------- More calibration ---------- */
on(["ct-start", "ct-step", "ct-n"], () => {
  const [a, d, n] = nums("ct-start", "ct-step", "ct-n"), ok = fine(a, d, n) && n >= 1 && Number.isInteger(n) && d > 0, v = a - (n - 1) * d;
  res("ct", ok, `Print at ${r3(v)} °C`, [["Slicer", "Set it as the nozzle temperature in the filament profile"], ["Need stronger parts?", `Try ${r3(v + 5)} to ${r3(v + 10)} °C`]], "Enter a whole block number, starting at 1");
});
on(["cr-start", "cr-step", "cr-n"], () => {
  const [a, d, n] = nums("cr-start", "cr-step", "cr-n"), ok = fine(a, d, n) && n >= 0 && d > 0 && a >= 0, v = r3(a + n * d);
  res("cr", ok, `Retraction: ${v} mm`, [["Usual for direct drive", "0.4 to 1.0 mm, at 25 to 45 mm/s"], ["Usual for a Bowden tube", "3 to 6 mm, at 30 to 60 mm/s"]], "Enter a number in each box");
});
on(["sc-v", "sc-max", "sc-lh", "sc-lw"], () => {
  const [v, max, h, w] = nums("sc-v", "sc-max", "sc-lh", "sc-lw"), ok = fine(v, max, h, w) && [v, max, h, w].every(x => x > 0), q = v * h * w;
  res("sc", ok, q <= max * 0.9 ? "Yes, it can keep up" : q <= max ? "Only just, so slow down a little" : "No, it's too fast", [["Flow it needs", `${q.toFixed(1)} mm³/s`], ["Fastest speed at these settings", `${Math.floor(max / (h * w))} mm/s`], ["Share of the limit", `${Math.round(q / max * 100)}%`]], "Enter a number above zero in each box");
});

/* ---------- Colour change heights ---------- */
const INK = ["#6FAEFA", "#FCD34D", "#F87171", "#4ADE80", "#A78BFA", "#F97316", "#E4E4E7", "#334155"];
on(["ch-first", "ch-lh", "ch-list"], () => {
  const [first, h] = nums("ch-first", "ch-lh"), parts = $("#ch-list").value.split(/[,;\s]+/).filter(Boolean).map(Number);
  const ok = fine(first, h) && first > 0 && h > 0 && parts.length > 1 && parts.length <= 8 && parts.every(x => x > 0);
  let sum = 0, from = 1, z = 0; const rows = [];
  if (ok) parts.forEach((t, i) => {
    sum += t;
    const last = Math.max(from, Math.round((sum - first) / h) + 1), top = first + (last - 1) * h;
    rows.push({ i, from, last, z, top }); from = last + 1; z = top;
  });
  res("ch", ok, `Change at layer ${rows.slice(1).map(r => r.from).join(", then ")}`, rows.map(r => [`Colour ${r.i + 1}`, `Layers ${r.from} to ${r.last}, from ${r3(r.z)} to ${r3(r.top)} mm`]), "Enter 2 to 8 thicknesses, such as 1.6, 0.6, 0.4");
  $("#ch-pic").hidden = !ok;
  if (!ok) return;
  let y = 190; const k = 160 / z, band = rows.map(r => { const t = (r.top - r.z) * k; y -= t; return `<rect x="90" y="${y.toFixed(1)}" width="150" height="${t.toFixed(1)}" fill="${INK[r.i]}" stroke="#27272A" stroke-width="1.4"/>` + (r.i ? `<path class="mark" d="M246 ${(y + t).toFixed(1)}h26"/>` + word(280, y + t + 5, `Layer ${r.from}`) : ""); }).join("");
  pic("#ch-pic", 460, 212, rect(60, 190, 210, 10, "plate", 3) + band, "The colours stacked from the bottom, with the layer where each one starts");
});

/* ---------- Fits, screws and inserts ---------- */
on(["ff-type", "ff-peg", "ff-shrink"], () => {
  const t = $("#ff-type").value, pip = t === "pip", gap = pip ? 0.8 : +t, [peg, sh] = nums("ff-peg", "ff-shrink"), ok = fine(peg, sh) && peg > 0;
  res("ff", ok, `Draw the hole ${r3(peg + gap + sh)} mm wide`, [["Gap", pip ? "0.4 mm on every side" : `${gap} mm in total, so ${r3(gap / 2)} mm on each side`], ["Added for shrinking", `${sh} mm`], ["Good for", { "0.3": "Lids, hinge pins and drawers", "0.2": "Parts that push together by hand", "0.1": "Parts that should stay put", pip: "Hinges and chains that move straight off the plate" }[t]]], "Enter a peg size above zero");
  const g = { "0.1": 5, "0.2": 10, "0.3": 15, pip: 21 }[t];
  pic("#ff-pic", 460, 190, rect(110, 15, 240, 160, "part", 8) + `<circle cx="230" cy="95" r="${44 + g}" fill="#F8FAFC" stroke="#27272A" stroke-width="1.4"/><circle cx="230" cy="95" r="44" class="sup"/>` + word(230, 100, "Peg", "middle"), "A peg in a hole, seen from above");
});
/* Clearance holes: ISO 273 medium. Nuts: ISO 4032. Heads: ISO 4762. Inserts: common brass sizes. */
const SCREWS = { M2: [2.4, 4, 1.6, 3.8, 2, 3.2], "M2.5": [2.9, 5, 2, 4.5, 2.5, 0], M3: [3.4, 5.5, 2.4, 5.5, 3, 4], M4: [4.5, 7, 3.2, 7, 4, 5.6], M5: [5.5, 8, 4.7, 8.5, 5, 6.4], M6: [6.6, 10, 5.2, 10, 6, 8], M8: [9, 13, 6.8, 13, 8, 0] };
on(["fs-m"], () => {
  const [hole, nut, thick, head, deep, ins] = SCREWS[$("#fs-m").value];
  facts($("#fs-f"), [["Hole the screw passes through", `${hole} mm`], ["Heat-set insert hole", ins ? `${ins} mm, and 1 mm deeper than the insert` : "Check the insert's own page"], ["Nut pocket", `${r3(nut + 0.2)} mm across the flats, ${r3(thick + 0.2)} mm deep`], ["Space for a socket head", `${r3(head + 0.5)} mm wide, ${r3(deep + 0.2)} mm deep`]]);
});

/* ---------- My spools ---------- */
const FIELDS = [["nozzle", "Nozzle", " °C"], ["flow", "Flow ratio", ""], ["pa", "Pressure advance", ""], ["retract", "Retraction", " mm"], ["maxflow", "Max flow", " mm³/s"]];
const clean = s => {
  if (!s || typeof s !== "object" || typeof s.name !== "string" || !s.name.trim()) return null;
  const o = { id: String(s.id || crypto.randomUUID?.() || Date.now() + Math.random()), name: s.name.trim().slice(0, 60), type: FIL[s.type] ? s.type : "PLA", note: String(s.note || "").slice(0, 200), date: /^\d{4}-\d\d-\d\d$/.test(s.date) ? s.date : "" };
  [...FIELDS.map(f => f[0]), "left"].forEach(k => { if (s[k] !== "" && s[k] != null && Number.isFinite(+s[k]) && +s[k] >= 0) o[k] = +s[k]; });
  return o;
};
let spools = [].concat(store.get("spools", [])).map(clean).filter(Boolean), editing = null;
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const tell = t => { $("#sp-msg").replaceChildren(t); };
function keep() { const ok = store.set("spools", spools); drawSpools(); if (!ok) tell("This browser won't let the page save. Save a backup before you close it."); return ok; }
function drawSpools() {
  const small = (t, label, fn) => { const b = el("button", { type: "button", className: "button plain", textContent: t }); b.setAttribute("aria-label", label); b.addEventListener("click", fn); return b; };
  $("#sp-list").replaceChildren(...(spools.length ? spools.map(s => {
    const list = el("dl", { className: "facts" }), rows = FIELDS.filter(f => s[f[0]] != null).map(([k, n, u]) => [n, s[k] + u]);
    if (s.left != null) rows.push(["Filament left", `${s.left} g`]);
    if (s.date) rows.push(["Updated", s.date]);
    facts(list, rows);
    const used = el("input", { type: "number", min: 0, step: "any", placeholder: "g" }); used.setAttribute("aria-label", `Grams used from ${s.name}`);
    const log = el("form", { className: "used" }, used, el("button", { className: "button plain", textContent: "Take off" }));
    log.addEventListener("submit", e => { e.preventDefault(); const g = +used.value; if (!(g > 0)) { tell("Enter how many grams the print used."); return; } const was = s.left; s.left = Math.max(0, r3(s.left - g)); s.date = today(); if (keep()) tell(g > was ? `${s.name} only had ${was} g, so it's now empty.` : `${s.name} has ${s.left} g left.`); });
    return el("article", { className: "spool" }, el("h3", {}, s.name, el("small", { textContent: s.type })), ...(rows.length ? [list] : []), ...(s.note ? [el("p", { textContent: s.note })] : []), ...(s.left != null ? [el("p", { className: "msg", textContent: "Used some? Take it off the total." }), log] : []),
      el("p", { className: "row" }, small("Edit", `Edit ${s.name}`, () => edit(s)), small("Delete", `Delete ${s.name}`, () => { const at = spools.indexOf(s); spools.splice(at, 1); keep(); const undo = small("Undo", `Bring back ${s.name}`, () => { spools.splice(at, 0, s); keep(); tell(`${s.name} is back.`); }); $("#sp-msg").replaceChildren(`${s.name} deleted. `, undo); undo.focus(); })));
  }) : [el("p", { className: "big", textContent: "No spools yet" }), el("p", { textContent: "Add one here, or save a result to it from Calibrate." })]));
  $("#cal-to").replaceChildren(...spools.map(s => el("option", { value: s.id, textContent: s.name })), el("option", { value: "", textContent: "A new spool" }));
}
const SPF = ["name", "type", "note", "left", ...FIELDS.map(f => f[0])];
function edit(s, start = {}) {
  editing = s; const v = s || { type: S.mat, ...start };
  SPF.forEach(k => { $("#sp-" + k).value = v[k] ?? ""; });
  $("#sp-title").textContent = s ? `Edit ${s.name}` : "Add a spool";
  $("#sp-form").hidden = false; $("#sp-name").focus();
}
$("#sp-add").addEventListener("click", () => edit(null));
$("#sp-cancel").addEventListener("click", () => { $("#sp-form").hidden = true; $("#sp-add").focus(); });
$("#sp-form").addEventListener("submit", e => {
  e.preventDefault();
  const s = clean({ id: editing?.id, date: today(), ...Object.fromEntries(SPF.map(k => [k, $("#sp-" + k).value])) });
  if (!s) { tell("Give the spool a name."); return; }
  const at = editing ? spools.findIndex(x => x.id === editing.id) : -1;
  if (at >= 0) spools[at] = s; else spools.push(s);
  $("#sp-form").hidden = true;
  if (keep()) tell(`${s.name} saved.`);
  $("#sp-add").focus();
});
$("#sp-out").addEventListener("click", () => {
  if (!spools.length) { tell("There's nothing to back up yet."); return; }
  const a = el("a", { href: URL.createObjectURL(new Blob([JSON.stringify({ spools }, null, 2)], { type: "application/json" })), download: `my-spools-${today()}.json` });
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); tell("Backup saved to your downloads.");
});
$("#sp-in").addEventListener("click", () => $("#sp-file").click());
$("#sp-file").addEventListener("change", async e => {
  const file = e.target.files[0]; if (!file) return;
  try {
    const got = JSON.parse(await file.text()).spools.map(clean).filter(Boolean);
    if (!got.length) throw 0;
    got.forEach(s => { const at = spools.findIndex(x => x.id === s.id); if (at >= 0) spools[at] = s; else spools.push(s); });
    if (keep()) tell(`${got.length} ${got.length === 1 ? "spool" : "spools"} loaded.`);
  } catch { tell("That file isn't a spool backup. Choose the .json file you saved here."); }
  e.target.value = "";
});
/* Calibration results that can go on a spool */
const SAVES = {
  ct: ["nozzle", () => num("ct-start") - (num("ct-n") - 1) * num("ct-step")], cf: ["flow", () => $("#cf-how").value === "block" ? num("cf-old") * (100 + num("cf-mod")) / 100 : num("cf-old") * num("cf-want") / num("cf-got")],
  cp: ["pa", () => num("cp-start") + num("cp-h") * num("cp-step")], cr: ["retract", () => num("cr-start") + num("cr-n") * num("cr-step")], cv: ["maxflow", () => +((num("cv-start") + num("cv-h") * num("cv-step")) * (100 - num("cv-safe")) / 100).toFixed(1)],
};
const calNow = () => $("#calibrate .sidetabs").dataset.now;
const showSaver = () => { $("#cal-save").hidden = !SAVES[calNow()]; $("#cal-msg").textContent = ""; };
$("#calibrate .sidetabs").addEventListener("tab", showSaver); showSaver();
$("#cal-save").addEventListener("submit", e => {
  e.preventDefault();
  const [k, fn] = SAVES[calNow()], v = r4(fn()), msg = $("#cal-msg"), id = $("#cal-to").value, name = FIELDS.find(f => f[0] === k)[1].toLowerCase();
  if ($(`#${calNow()}-f`).hidden || !Number.isFinite(v) || v < 0) { msg.textContent = "Fix the numbers above first."; return; }
  if (!id) { location.hash = "spools"; setTimeout(() => edit(null, { [k]: v }), 60); return; }
  const s = spools.find(x => x.id === id); s[k] = v; s.date = today();
  const ok = keep(); $("#cal-to").value = id;
  msg.textContent = ok ? `Saved ${name} ${v} to ${s.name}.` : "This browser won't let the page save.";
});
drawSpools();

/* ---------- Copy buttons ---------- */
$$("[data-copy]").forEach(d => {
  const b = el("button", { type: "button", className: "button plain copy", textContent: "Copy settings" });
  b.addEventListener("click", async () => {
    const k = [...d.querySelectorAll("dt")], v = [...d.querySelectorAll("dd")];
    const own = ["fil-out", "su-out", "br-out", "ir-out"].includes(d.id) ? `, ${S.mat}` : "";
    try { await navigator.clipboard.writeText([d.dataset.copy + own, ...k.map((x, i) => `${x.textContent}: ${v[i].textContent}`)].join("\n")); b.textContent = "Copied"; }
    catch { b.textContent = "Couldn't copy"; }
    setTimeout(() => { b.textContent = "Copy settings"; }, 1800);
  });
  d.after(b);
});

/* ---------- Navigator, home page and links ---------- */
const nav = $("#nav"), groups = {};
for (const lv in LEVELS) {
  const mine = TOOLS.filter(t => t.lv === lv), b = el("button", { type: "button" }, el("span", { textContent: LEVELS[lv] }), el("small", { textContent: mine.length }));
  b.insertAdjacentHTML("beforeend", '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 5l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>');
  const ul = el("ul", { id: "group-" + lv }, ...mine.map(t => el("li", {}, el("a", { href: "#" + t.id, textContent: t.name }))));
  const g = groups[lv] = el("div", { className: `group ${lv} shut` }, el("h2", {}, b), el("div", { className: "fold" }, ul));
  b.setAttribute("aria-controls", ul.id); b.setAttribute("aria-expanded", "false");
  b.addEventListener("click", () => open(g.classList.contains("shut") ? lv : null));
  nav.append(g);
  $("#home").append(el("h2", { className: lv, textContent: LEVELS[lv] }), el("div", { className: "cards" }, ...mine.map(t => el("a", { href: "#" + t.id, className: "card " + lv }, el("img", { src: `img/${t.id}.svg`, alt: "" }), el("strong", { textContent: t.name }), el("span", { textContent: t.does })))));
}
$("#home").prepend(el("h1", { textContent: "3D printing tools" }), el("p", { className: "lead", textContent: "Settings, calculators and fixes for any FDM printer. Choose your setup once and every tool follows it." }));
$("#home .lead").after(el("a", { className: "to-guide", href: "../html/" }, el("strong", { textContent: "Read the cheat sheet" }), el("span", { textContent: "10 illustrated guides, from your first layer to strong parts" })));
$("#jump").append(el("option", { value: "", textContent: "All tools" }), ...Object.keys(LEVELS).map(lv => { const g = el("optgroup", { label: LEVELS[lv] }); g.append(...TOOLS.filter(t => t.lv === lv).map(t => el("option", { value: t.id, textContent: t.name }))); return g; }));
$("#jump").addEventListener("input", e => { location.hash = e.target.value; });
/* One level open at a time */
function open(lv) { for (const k in groups) { groups[k].classList.toggle("shut", k !== lv); groups[k].querySelector("button").setAttribute("aria-expanded", k === lv); } }
let first = true;
function route() {
  const [id, tab] = location.hash.slice(1).split("/"), t = TOOLS.find(x => x.id === id);
  $("#find").value = ""; search();
  $$(".tool").forEach(s => { s.hidden = s.id !== t?.id; });
  $("#home").hidden = !!t; $("#head").hidden = !t; $("#jump").value = t?.id || "";
  $$("#nav a").forEach(a => a.getAttribute("href") === "#" + t?.id ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  document.title = t ? `${t.name} | 3D printing tools` : "3D printing tools: settings, calculators and fixes";
  open(t?.lv || "b");
  if (t) {
    tally("3dtools-" + t.id, `3D tool: ${t.name}`);
    $("#head").className = t.lv; $("#head-img").src = `img/${t.id}.svg`; $("#head-name").textContent = t.name; $("#head-does").textContent = t.does; $("#head-level").textContent = LEVELS[t.lv];
    $("#head-page").hidden = !t.page; $("#head-page").href = "../html/#" + t.page; $("#head-page").textContent = `Open page ${{ B2FirstPrint: "B2", B3Fixes: "B3", I1Supports: "I1", I2Brims: "I2", I3Ironing: "I3", E1Tuning: "E1", E2MultiColor: "E2", E3Strength: "E3" }[t.page] || ""} of the cheat sheet`;
    if (tab && t.id !== "filament") $(`#${t.id} .sidetabs`)?.show(tab);
    if (!first) $("#head-name").focus({ preventScroll: true });
  }
  if (!first || t) scrollTo(0, 0);
  first = false;
}
function search() {
  const words = $("#find").value.toLowerCase().split(/\s+/).filter(Boolean); let any = false;
  nav.classList.toggle("finding", !!words.length);
  TOOLS.forEach(t => { const hit = words.every(w => `${t.name} ${t.does} ${t.words}`.toLowerCase().includes(w)); any ||= hit; nav.querySelector(`[href="#${t.id}"]`).parentNode.hidden = !hit; });
  for (const lv in groups) groups[lv].hidden = !groups[lv].querySelector("li:not([hidden])");
  $("#none").hidden = any;
}
$("#find").addEventListener("input", search);
$("#find").addEventListener("keydown", e => { if (e.key === "Enter") { const a = $("#nav .group:not([hidden]) li:not([hidden]) a"); if (a && $("#find").value) location.hash = a.getAttribute("href"); } });
addEventListener("hashchange", route); route();
requestAnimationFrame(() => document.body.classList.add("ready"));

/* ---------- Light and dark ---------- */
const dark = () => document.documentElement.dataset.theme ? document.documentElement.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
const themeName = () => { $("#theme").textContent = dark() ? "Light mode" : "Dark mode"; };
$("#theme").addEventListener("click", () => { const t = dark() ? "light" : "dark"; document.documentElement.dataset.theme = t; try { localStorage.setItem("cs3d-theme", t); } catch { } themeName(); });
themeName();
