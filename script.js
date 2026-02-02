(function () {
  "use strict";

  document.querySelectorAll(".offer").forEach(function (offer) {
    const btn = offer.querySelector(".offer-cta");
    const url = offer.getAttribute("data-url");
    if (btn && url) {
      btn.addEventListener("click", function () {
        window.location.href = url;
      });
    }
  });
})();
