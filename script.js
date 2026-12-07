document.addEventListener("DOMContentLoaded", function () {
  /* Highlight the current page in the main navigation */
  var path = window.location.pathname.split("/").pop();
  var currentPage = path === "" ? "index.html" : path;
  if (currentPage.indexOf(".") === -1) currentPage += ".html"; /* extensionless URLs */

  document.querySelectorAll("nav a").forEach(function (link) {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  /* Footer copyright year */
  document.querySelectorAll(".current-year").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* Mobile menu */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* Contact form: opens the visitor's email app with the message filled in,
     so no enquiry is lost while no form backend is connected. */
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (form.elements["website"] && form.elements["website"].value) return; /* honeypot */

      var f = form.elements;
      var body =
        "Name: " + f["name"].value + "\n" +
        "Email: " + f["email"].value + "\n" +
        "Phone: " + (f["phone"].value || "-") + "\n" +
        "Enquiry type: " + f["subject"].value + "\n\n" +
        f["message"].value;

      var status = document.getElementById("formMessage");
      status.textContent =
        "Opening your email app. If nothing opens, please write to contact@intellisoftinfra.com.";

      window.location.href =
        "mailto:contact@intellisoftinfra.com" +
        "?subject=" + encodeURIComponent(f["subject"].value + " - Website Enquiry") +
        "&body=" + encodeURIComponent(body);
    });
  }
});
