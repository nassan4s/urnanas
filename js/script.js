document.addEventListener("DOMContentLoaded", function () {
  var topLink = document.getElementById("top-link");
  if (topLink) {
    topLink.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});