/* =====================================================================
   >>> UPDATE HERE (edit this block on GitHub, then commit) <<<

   1. TARGET     = number of registrations needed to WIN.
   2. volunteers = the 7 coordinators.
        name          -> change the name.
        registrations -> increase this number by 1 for every new
                         registration. The graph bar rises automatically.
   ===================================================================== */
const TARGET = 100;

const volunteers = [
  { name: "Ashwin", registrations: 1 },
  { name: "Devika Krishnan RS", registrations: 0 },
  { name: "Jomol JS", registrations: 29 },
  { name: "Ayona Rajan", registrations: 0 },
  { name: "Aayisha Noushad", registrations: 0 },
  { name: "Niranjan", registrations: 0 },
  { name: "Sneha Ann Shaji ", registrations: 0 }
];
/* ================= END OF EDIT AREA ================================== */


const chart = document.getElementById("chart");
const namesEl = document.getElementById("names");
const listEl = document.getElementById("list");

const sorted = [...volunteers].sort((a, b) => b.registrations - a.registrations);
// position = place by registrations (highest = #1). Equal registrations share the same position.
const rankOf = v => sorted.findIndex(s => s.registrations === v.registrations) + 1;
const total = volunteers.reduce((s, v) => s + v.registrations, 0);
const winners = sorted.filter(v => v.registrations >= TARGET);

// stats
document.getElementById("total").textContent = total;
document.getElementById("target").textContent = TARGET;
document.getElementById("leader").textContent = sorted[0].registrations > 0 ? sorted[0].name : "-";
document.getElementById("tlabel").textContent = "WIN: " + TARGET;

// graph (bar height = registrations / TARGET, capped at 100%)
const bars = [];
sorted.forEach(v => {
  const col = document.createElement("div");
  col.className = "col" + (v.registrations >= TARGET ? " win" : "");
  col.innerHTML = `<div class="bar-val">${v.registrations >= TARGET ? "🏆 " : ""}${v.registrations}</div><div class="bar"></div>`;
  chart.appendChild(col);

  const r = rankOf(v);
  const n = document.createElement("div");
  n.innerHTML = `<span class="pos${r <= 3 ? " r" + r : ""}">${r}</span>`;
  n.appendChild(document.createTextNode(v.name));
  namesEl.appendChild(n);

  bars.push({ el: col.querySelector(".bar"), pct: Math.min(v.registrations / TARGET, 1) });
});

// size the bars to the chart height (re-runs on rotate / resize so it fits every phone)
function sizeBars() {
  const barArea = chart.clientHeight - 24 - 22;           // leave room for the value label
  bars.forEach(b => { b.el.style.height = b.pct * barArea + "px"; });
}
setTimeout(sizeBars, 150);
let resizeTimer;
addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(sizeBars, 100);
});

// leaderboard
sorted.forEach((v, i) => {
  const won = v.registrations >= TARGET;
  const pct = Math.min(v.registrations / TARGET, 1) * 100;
  const li = document.createElement("li");
  const r = rankOf(v);
  li.className = "row" + (won ? " win" : "") + (r <= 3 ? " r" + r : "");
  li.style.animationDelay = i * 0.08 + "s";
  li.innerHTML = `
    <div class="rank">${r}</div>
    <div><div class="who">${v.name}</div><div class="mini"><i style="width:${pct}%"></i></div></div>
    <div class="score">${v.registrations}${won ? '<span class="badge">🏆 WINNER</span>' : ""}</div>`;
  listEl.appendChild(li);
});

// winner banner + confetti
if (winners.length) {
  const b = document.getElementById("banner");
  b.style.display = "block";
  b.textContent = "🎉 " + winners.map(w => w.name).join(", ") + (winners.length > 1 ? " have" : " has") + " reached the target and WON! 🎉";
  launchConfetti();
}

function launchConfetti() {
  const c = document.getElementById("confetti"), ctx = c.getContext("2d");
  c.width = innerWidth; c.height = innerHeight;
  const colors = ["#16a34a", "#4ade80", "#c8ff8a", "#bfd8c6", "#ffffff"];
  const bits = Array.from({ length: 140 }, () => ({
    x: Math.random() * c.width, y: -Math.random() * c.height,
    s: 5 + Math.random() * 6, v: 2 + Math.random() * 3,
    d: Math.random() * Math.PI * 2, col: colors[Math.floor(Math.random() * colors.length)]
  }));
  let frames = 0;
  (function tick() {
    ctx.clearRect(0, 0, c.width, c.height);
    bits.forEach(p => {
      p.y += p.v; p.x += Math.sin(p.d += 0.05) * 1.5;
      ctx.fillStyle = p.col; ctx.fillRect(p.x, p.y, p.s, p.s * 0.6);
    });
    if (++frames < 300) requestAnimationFrame(tick); else ctx.clearRect(0, 0, c.width, c.height);
  })();
}