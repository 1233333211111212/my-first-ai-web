/* Squishy Break — Milestone 1: the core squish interaction and counter. */
(function () {
  "use strict";

  var jelly = document.getElementById("jelly");
  var shadow = document.getElementById("jelly-shadow");
  var countEl = document.getElementById("squish-count");
  var noteEl = document.getElementById("jelly-note");

  var totalSquishes = 0;
  var activeAnimation = null;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  var squishKeyframes = [
    { transform: "translateY(0) scale(1, 1) rotate(0deg)" },
    { transform: "translateY(10px) scale(1.16, 0.8) rotate(-1.2deg)", offset: 0.2 },
    { transform: "translateY(-6px) scale(0.93, 1.08) rotate(1deg)", offset: 0.44 },
    { transform: "translateY(2px) scale(1.05, 0.95) rotate(-0.5deg)", offset: 0.64 },
    { transform: "translateY(-1px) scale(0.985, 1.02) rotate(0.2deg)", offset: 0.82 },
    { transform: "translateY(0) scale(1, 1) rotate(0deg)" }
  ];

  var shadowKeyframes = [
    { transform: "translateX(-50%) scaleX(1)", opacity: 0.62 },
    { transform: "translateX(-50%) scaleX(1.24)", opacity: 0.9, offset: 0.2 },
    { transform: "translateX(-50%) scaleX(0.9)", opacity: 0.48, offset: 0.46 },
    { transform: "translateX(-50%) scaleX(1.06)", opacity: 0.68, offset: 0.7 },
    { transform: "translateX(-50%) scaleX(1)", opacity: 0.62 }
  ];

  function playSquish() {
    if (activeAnimation) {
      activeAnimation.cancel();
      activeAnimation = null;
    }

    jelly.classList.add("is-squished");

    if (reducedMotion.matches) {
      window.setTimeout(function () {
        jelly.classList.remove("is-squished");
      }, 180);
      return;
    }

    var animation = jelly.animate(squishKeyframes, {
      duration: 620,
      easing: "cubic-bezier(0.25, 0.8, 0.35, 1)"
    });
    activeAnimation = animation;

    if (shadow && typeof shadow.animate === "function") {
      shadow.animate(shadowKeyframes, {
        duration: 620,
        easing: "cubic-bezier(0.25, 0.8, 0.35, 1)"
      });
    }

    animation.finished.then(function () {
      if (activeAnimation === animation) {
        activeAnimation = null;
        jelly.classList.remove("is-squished");
      }
    }).catch(function () {
      /* The animation was cancelled by a newer squish. */
    });
  }

  jelly.addEventListener("click", function () {
    totalSquishes += 1;
    countEl.textContent = String(totalSquishes);
    noteEl.textContent = "Squish! The jelly wobbled back into shape.";
    playSquish();
  });
})();
