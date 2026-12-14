(function() {
  try {
    var t = localStorage.getItem("kft.theme");
    if (t === "dark" || t === "light") document.documentElement.dataset.theme = t;
  } catch (e) {
  }
})();
