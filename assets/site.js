const toggle = document.querySelector("#toggle");
const nav = document.querySelector("nav");
const compact = matchMedia("(max-width:900px)");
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
