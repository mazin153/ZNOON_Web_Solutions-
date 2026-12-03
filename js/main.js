(function () {
  const config = window.ZNOON_CONFIG || {};
  const email = config.email || "hello@znoonweb.com";
  const emailLink = document.getElementById("emailLink");
  if (emailLink) {
    emailLink.textContent = email;
    emailLink.href = "mailto:" + email;
  }

  document.getElementById("year").textContent = new Date().getFullYear();

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  let language = "en";
  const languageSwitch = document.getElementById("languageSwitch");
  function setLanguage(next) {
    language = next;
    document.documentElement.lang = next;
    document.body.classList.toggle("ar", next === "ar");
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-en][data-ar]").forEach(el => {
      const value = el.getAttribute("data-" + next);
      if (value !== null) el.innerHTML = value;
    });
    languageSwitch.textContent = next === "en" ? "عربي" : "English";
    document.querySelectorAll(".contact-form option[data-en][data-ar]").forEach(option => {
      option.textContent = option.getAttribute("data-" + next);
    });
  }
  languageSwitch.addEventListener("click", () => setLanguage(language === "en" ? "ar" : "en"));

  document.querySelectorAll("[data-plan]").forEach(link => {
    link.addEventListener("click", () => {
      const select = document.querySelector('select[name="service"]');
      if (select) select.value = link.dataset.plan === "Custom" ? "Web application" : "Business website";
    });
  });

  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent("Website project enquiry — " + data.get("name"));
    const body = encodeURIComponent(
      "Name: " + data.get("name") + "\n" +
      "Email: " + data.get("email") + "\n" +
      "Service: " + data.get("service") + "\n\n" +
      "Project details:\n" + data.get("message")
    );
    status.textContent = language === "ar"
      ? "يتم فتح تطبيق البريد لإرسال طلبك..."
      : "Opening your email app with the enquiry...";
    window.location.href = "mailto:" + email + "?subject=" + subject + "&body=" + body;
  });
})();