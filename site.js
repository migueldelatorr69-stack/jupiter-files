// Put the link to the game's zip file between the quotes when it is online.
const DOWNLOAD_LINK = "https://github.com/migueldelatorr69-stack/jupiter-files/releases/latest/download/The-Jupiter-Files.zip";

const PICS = [
  ["station", "Jupiter Station, 2011"], ["car", "The space car"], ["inside", "It got inside"], ["chase", "Drive for your life"],
  ["hub", "The main hall"], ["storm", "Running home in a dust storm"], ["toolate", "Too late"], ["landing", "Landing on Jupiter"]
];
const $ = (s) => document.querySelector(s), strip = $("#strip"), view = $("#view"), film = $("#film"), fv = film.querySelector("video");
let at = 0;

PICS.forEach(([f, t], i) => {
  const b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", "Open picture: " + t);
  b.innerHTML = `<img src="img/${f}-s.jpg" width="560" height="315" alt="">`; b.onclick = () => open(i); strip.append(b);
});
function mark(i) { at = (i + PICS.length) % PICS.length; [...strip.children].forEach((b, n) => b.classList.toggle("now", n === at)); }
function open(i) { mark(i); view.querySelector("img").src = `img/${PICS[at][0]}.jpg`; view.querySelector("img").alt = PICS[at][1]; view.querySelector("p").textContent = PICS[at][1]; if (!view.open) view.showModal(); }
document.querySelectorAll(".arrow").forEach((b) => b.onclick = () => {
  mark(at + +b.dataset.dir); const c = strip.children[at]; strip.scrollTo({ left: c.offsetLeft - strip.offsetLeft - 5, behavior: "smooth" });
});
view.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") open(at + 1); if (e.key === "ArrowLeft") open(at - 1); });
document.querySelector("[data-trailer]").onclick = () => { film.showModal(); fv.play().catch(() => {}); };
film.addEventListener("close", () => fv.pause());
[view, film].forEach((d) => { d.querySelector(".close").onclick = () => d.close(); d.addEventListener("click", (e) => { if (e.target === d) d.close(); }); });

document.querySelectorAll("[data-download]").forEach((a) => {
  if (DOWNLOAD_LINK) { a.href = DOWNLOAD_LINK; return; }
  a.querySelector("span").textContent = "Download coming soon"; $("[data-soon]").hidden = false;
});

const links = [...document.querySelectorAll(".bar nav a")];
const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((l) => l.classList.toggle("on", l.hash === "#" + e.target.id)); }), { rootMargin: "-30% 0px -60% 0px" });
["top", "trailer", "play", "support"].forEach((i) => seen.observe(document.getElementById(i)));
mark(0);
