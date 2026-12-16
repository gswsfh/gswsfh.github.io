// Publication filters, year dividers, and the active section in the top bar.
(function () {
  var list = document.querySelector(".pubs");
  var pubs = Array.prototype.slice.call(document.querySelectorAll(".pub"));
  var buttons = document.querySelectorAll(".filters button");

  function render(filter) {
    list.querySelectorAll(".year-label").forEach(function (el) { el.remove(); });
    var lastYear = null;
    pubs.forEach(function (li) {
      var show = filter === "all" ||
        (filter === "first" ? li.hasAttribute("data-first") : li.dataset.type === filter);
      li.hidden = !show;
      if (show && li.dataset.year !== lastYear) {
        lastYear = li.dataset.year;
        var label = document.createElement("li");
        label.className = "year-label";
        label.setAttribute("aria-hidden", "true");
        label.textContent = lastYear;
        list.insertBefore(label, li);
      }
    });
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) { b.classList.toggle("on", b === btn); b.setAttribute("aria-pressed", b === btn); });
      render(btn.dataset.filter);
    });
  });
  render("all");

  // Abstract toggles.
  document.querySelectorAll(".abs-toggle").forEach(function (btn) {
    var abs = btn.closest(".pub-body").querySelector(".abstract");
    btn.addEventListener("click", function () {
      var open = abs.hidden;
      abs.hidden = !open;
      btn.setAttribute("aria-expanded", open);
    });
  });

  // Highlight the section currently in view.
  var navLinks = document.querySelectorAll(".topbar nav a");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { io.observe(s); });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
