const menuButton = document.querySelector("[data-menu-button]");
const menu = document.querySelector("[data-menu]");

if (menuButton && menu) {
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    menu.removeAttribute("data-open");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menu.toggleAttribute("data-open", !isOpen);
  });

  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = Math.max(2027, new Date().getFullYear());
});

(function () {
  const gate = document.getElementById("age-gate");
  const form = document.getElementById("age-gate-form");
  const trailer = document.getElementById("gated-trailer");
  if (!gate || !form || !trailer) return;
  const monthSel = document.getElementById("ag-month");
  const daySel = document.getElementById("ag-day");
  const yearSel = document.getElementById("ag-year");
  const msg = document.getElementById("age-gate-msg");
  ["January","February","March","April","May","June","July","August","September","October","November","December"].forEach((m, i) => { const o = document.createElement("option"); o.value = i + 1; o.textContent = m; monthSel.appendChild(o); });
  for (let d = 1; d <= 31; d++) { const o = document.createElement("option"); o.value = d; o.textContent = d; daySel.appendChild(o); }
  const yr = new Date().getFullYear();
  for (let y = yr; y >= yr - 100; y--) { const o = document.createElement("option"); o.value = y; o.textContent = y; yearSel.appendChild(o); }
  function reveal() { gate.style.display = "none"; trailer.style.display = ""; const f = document.getElementById("gated-iframe"); if (f && f.dataset.src) f.src = f.dataset.src; }
  if (sessionStorage.getItem("esrb_age_verified") === "true") reveal();
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const m = parseInt(monthSel.value), d = parseInt(daySel.value), y = parseInt(yearSel.value);
    if (!m || !d || !y) { msg.textContent = "Please fill in all fields."; return; }
    const dob = new Date(y, m - 1, d), today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const md = today.getMonth() - dob.getMonth();
    if (md < 0 || (md === 0 && today.getDate() < dob.getDate())) age--;
    if (age >= 17) { sessionStorage.setItem("esrb_age_verified", "true"); reveal(); }
    else { msg.textContent = "You must be at least 17 years old to view this content."; msg.style.color = "#c00"; }
  });
})();

