(function () {
  var sections = document.querySelectorAll("main section[id]");
  var links = document.querySelectorAll(".nav a[data-section]");

  function setActive() {
    var mid = window.scrollY + window.innerHeight * 0.28;
    var current = null;
    sections.forEach(function (sec) {
      var top = sec.offsetTop;
      var bottom = top + sec.offsetHeight;
      if (mid >= top && mid < bottom) {
        current = sec.id;
      }
    });
    links.forEach(function (a) {
      var id = a.getAttribute("data-section");
      a.classList.toggle("is-active", id === current);
    });
  }

  window.addEventListener("scroll", setActive, { passive: true });
  window.addEventListener("resize", setActive);
  setActive();

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { root: null, threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  document.querySelectorAll(".reveal").forEach(function (el) {
    var rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      el.classList.add("is-visible");
    }
    observer.observe(el);
  });
})();
