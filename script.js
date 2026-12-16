// TODO: set this to the inbox that should receive consultation requests.
// Until it is set, the form tells visitors it is not connected yet.
const CONTACT_EMAIL = "";

const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("nav");

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("consult-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let firstInvalid = null;
  for (const field of form.querySelectorAll("input, textarea")) {
    const bad = !field.checkValidity();
    field.classList.toggle("invalid", bad);
    if (bad && !firstInvalid) firstInvalid = field;
  }
  if (firstInvalid) {
    status.textContent = "Please add your name and a valid email.";
    firstInvalid.focus();
    return;
  }

  if (!CONTACT_EMAIL) {
    status.textContent = "Online requests are not connected yet. Please check back soon.";
    return;
  }

  const data = new FormData(form);
  const subject = `Consultation request: ${data.get("org") || data.get("name")}`;
  const body = [
    `Name: ${data.get("name")}`,
    `Email: ${data.get("email")}`,
    `Organization: ${data.get("org") || "(not given)"}`,
    `Type: ${data.get("type")}`,
    "",
    data.get("message"),
  ].join("\n");

  window.location.href =
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  status.textContent = "Your email app should open with the request ready to send.";
});
