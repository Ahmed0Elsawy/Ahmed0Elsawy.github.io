const toggle = document.querySelector("#toggle");
const nav = document.querySelector("nav");
const compact = matchMedia("(max-width:820px)");
function menu(open = false) {
  toggle.hidden = !compact.matches;
  nav.hidden = compact.matches && !open;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "Close" : "Menu";
}
menu();
compact.addEventListener("change", () => menu());
toggle.addEventListener("click", () => menu(nav.hidden));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && compact.matches && !nav.hidden) {
    menu();
    toggle.focus();
  }
});
const form = document.querySelector("form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  const subject = encodeURIComponent(
    "Portfolio enquiry from " + fields.get("name").replace(/[\r\n]/g, " "),
  );
  const body = encodeURIComponent(
    fields.get("message") +
      "\n\n" +
      fields.get("name") +
      " · " +
      fields.get("email"),
  );
  location.href =
    document.querySelector("#email").href +
    "?subject=" +
    subject +
    "&body=" +
    body;
});
form.hidden = false;

// Keep the keyboard focus at the destination when the compact menu closes.
nav.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || !compact.matches) return;
  menu();
  const section = document.querySelector(link.hash);
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
});

// Both denominators come from the saved PHARAOH-Guard test evaluation.
const switcher = document.querySelector(".switch");
const chart = document.querySelector("#chart");
const recall = chart.cloneNode(true);
const precision = chart.cloneNode(true);
precision.querySelector("strong").textContent = "77.94%";
precision.querySelector(".reading span").textContent =
  "Critical-class precision";
precision.querySelector("p").textContent =
  "Of 68 simulated Critical alerts, 53 were correct. The other 15 were false alarms that an operator would have to review.";
precision.querySelector(".legend span").lastChild.data = "53 correct";
precision.querySelector(".legend span:last-child").lastChild.data =
  "15 false alarms";
const grid = precision.querySelector(".cells");
grid.style.gridTemplateColumns = "repeat(17, minmax(0,1fr))";
for (let i = 0; i < 14; i++) grid.append(grid.lastElementChild.cloneNode(true));
function activate(group, choose) {
  const buttons = [...group.querySelectorAll("button")];
  function select(index) {
    buttons.forEach((button, i) =>
      button.setAttribute("aria-pressed", String(index === i)),
    );
    choose(index);
  }
  buttons.forEach((button, i) =>
    button.addEventListener("click", () => select(i)),
  );
  select(0);
  group.hidden = false;
}
activate(switcher, (i) =>
  chart.replaceChildren(...(i ? precision : recall).cloneNode(true).children),
);
document.querySelectorAll(".choices").forEach((group) => {
  const views = group.closest(".gallery,.blueprint").querySelectorAll(".view");
  activate(group, (index) =>
    views.forEach((view, i) => (view.hidden = index !== i)),
  );
});

const viewer = document.createElement("dialog");
viewer.setAttribute("aria-label", "Application screenshot");
const closeButton = document.createElement("button");
closeButton.textContent = "Close ×";
const image = new Image();
viewer.append(closeButton, image);
document.body.append(viewer);
closeButton.addEventListener("click", () => viewer.close());
viewer.addEventListener("click", (e) => {
  if (e.target === viewer) viewer.close();
});
document.querySelectorAll(".screen a").forEach((link) =>
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || !viewer.showModal)
      return;
    event.preventDefault();
    image.src = link.href;
    image.alt = link.closest("figure").querySelector("img").alt;
    viewer.showModal();
  }),
);

// Threshold sweep from the frozen test predictions. Each pair is [TP, FP].
const threshold = document.querySelector("#threshold");
const counts = JSON.parse(document.querySelector(".experiment").dataset.counts);
function updateCurve() {
  const index = threshold.valueAsNumber / 5 - 1;
  const [tp, fp] = counts[index];
  const r = tp / 54,
    p = tp / (tp + fp),
    x = 10 + 36 * index;
  document.querySelector("#false").textContent = fp;
  document.querySelector("#miss").textContent = 54 - tp;
  document.querySelector("#recall").textContent =
    "Recall " + (100 * r).toFixed(2) + "%";
  document.querySelector("#precision").textContent =
    "Precision " + (100 * p).toFixed(2) + "%";
  const value = (threshold.valueAsNumber / 100).toFixed(2);
  document.querySelector("output").textContent = value;
  threshold.setAttribute("aria-valuetext", value);
  document
    .querySelector("#cursor")
    .setAttribute("transform", "translate(" + x + ")");
  for (const [id, v] of [
    ["rc", r],
    ["pc", p],
  ]) {
    const dot = document.getElementById(id);
    dot.setAttribute("cx", x);
    dot.setAttribute("cy", 156 - 288 * (v - 0.5));
  }
}
threshold.hidden = false;
threshold.labels[0].hidden = false;
threshold.addEventListener("input", updateCurve);
updateCurve();
