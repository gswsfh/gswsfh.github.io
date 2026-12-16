// Publication filters, year dividers, and abstract toggles.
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
    var abs = btn.closest(".pub").querySelector(".abstract");
    btn.addEventListener("click", function () {
      var open = abs.hidden;
      abs.hidden = !open;
      btn.setAttribute("aria-expanded", open);
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
