const navToggle = document.querySelector("[data-nav-toggle]");
const siteNav = document.querySelector("[data-site-nav]");
const form = document.querySelector("[data-booking-form]");
const formResponse = document.querySelector("[data-form-response]");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = new Date().getFullYear();
});

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const draft = Object.fromEntries(data.entries());

    localStorage.setItem("vetAppointmentDraft", JSON.stringify(draft));

    if (formResponse) {
      formResponse.classList.add("is-visible");
      formResponse.textContent =
        "Your appointment details were saved on this device. You can finish the secure request on the booking page.";
    }

    const bookingUrl = form.getAttribute("action");

    if (bookingUrl) {
      window.open(bookingUrl, "_blank", "noopener,noreferrer");
    }
  });
}
