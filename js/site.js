// justinbons.com: phone menu + title search. No dependencies.
(function () {
  var burger = document.querySelector(".burger");
  if (burger) {
    burger.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.querySelectorAll(".bar__links a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("menu-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // <input data-search> filters every [data-item] on the page by its [data-title] text
  var input = document.querySelector("[data-search]");
  if (!input) return;
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-item]"));
  var groups = Array.prototype.slice.call(document.querySelectorAll("[data-group]"));
  var empty = document.querySelector("[data-empty]");
  input.addEventListener("input", function () {
    var q = input.value.trim().toLowerCase(), shown = 0;
    items.forEach(function (el) {
      var t = (el.querySelector("[data-title]") || el).textContent.toLowerCase();
      var hit = !q || t.indexOf(q) !== -1;
      el.hidden = !hit;
      if (hit) shown++;
    });
    groups.forEach(function (g) { g.hidden = !g.querySelector("[data-item]:not([hidden])"); });
    if (empty) empty.hidden = shown !== 0;
  });
})();
