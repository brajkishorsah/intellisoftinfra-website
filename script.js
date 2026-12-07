document.addEventListener("DOMContentLoaded", function () {
  const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll("nav a").forEach(function (link) {
    const targetPage = link.getAttribute("href");

    if (targetPage === currentPage) {
      link.classList.add("active");
    }
  });
});

