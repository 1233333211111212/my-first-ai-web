/* Squishy Break — Milestone 2: squish, jiggle meter, burst and reset. */
(function () {
  "use strict";

  var SQUISHES_PER_BURST = 10;
  var INITIAL_NOTE = "Tap, click, or press Enter on the jelly.";
  var FLAVORS = [
    { id: "strawberry", label: "Strawberry jelly" },
    { id: "peach", label: "Peach jelly" },
    { id: "matcha", label: "Matcha jelly" }
  ];

  var jelly = document.getElementById("jelly");
  var shadow = document.getElementById("jelly-shadow");
  var countEl = document.getElementById("squish-count");
  var noteEl = document.getElementById("jelly-note");
  var flavorLabel = document.getElementById("flavor-label");
  var resetButton = document.getElementById("reset-button");
  var meter = document.getElementById("jiggle-meter");
  var meterFill = document.getElementById("meter-fill");
  var meterPercent = document.getElementById("meter-percent");
  var burstLayer = document.getElementById("burst-layer");

  var totalSquishes = 0;
  var charge = 0;
  var flavorIndex = 0;
  var activeAnimation = null;
  var shadowAnimation = null;
  var reducedTimer = null;
  var burstTimers = [];
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  var PARTICLE_COLORS = ["#ff6f9f", "#ff8fb5", "#ffb3c9", "#ffd166", "#ffe08a", "#fff7ef", "#ff9db8"];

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

  var burstKeyframes = [
    { transform: "translateY(0) scale(1, 1)", opacity: 1 },
    { transform: "translateY(5px) scale(1.28, 0.72)", opacity: 1, offset: 0.18 },
    { transform: "translateY(0) scale(0.18, 0.18)", opacity: 0, offset: 0.36 },
    { transform: "translateY(0) scale(0.3, 0.3)", opacity: 0, offset: 0.5 },
    { transform: "translateY(0) scale(1.12, 0.9)", opacity: 1, offset: 0.76 },
    { transform: "translateY(0) scale(1, 1)", opacity: 1 }
  ];

  var burstShadowKeyframes = [
    { transform: "translateX(-50%) scaleX(1)", opacity: 0.62 },
    { transform: "translateX(-50%) scaleX(1.24)", opacity: 0.85, offset: 0.18 },
    { transform: "translateX(-50%) scaleX(0.35)", opacity: 0.2, offset: 0.4 },
    { transform: "translateX(-50%) scaleX(1.05)", opacity: 0.68, offset: 0.78 },
    { transform: "translateX(-50%) scaleX(1)", opacity: 0.62 }
  ];

  function stopCurrentAnimations() {
    if (activeAnimation) {
      activeAnimation.cancel();
      activeAnimation = null;
    }
    if (shadowAnimation) {
      shadowAnimation.cancel();
      shadowAnimation = null;
    }
    if (reducedTimer !== null) {
      window.clearTimeout(reducedTimer);
      reducedTimer = null;
    }
  }

  function updateMeter() {
    var percent = Math.round((charge / SQUISHES_PER_BURST) * 100);
    meterFill.style.width = percent + "%";
    meterPercent.textContent = percent + "%";
    meter.setAttribute("aria-valuenow", String(percent));
    meter.setAttribute("aria-valuetext", charge + " of " + SQUISHES_PER_BURST + " squishes");
  }

  function applyFlavor(index) {
    flavorIndex = index;
    var flavor = FLAVORS[flavorIndex];
    jelly.setAttribute("data-flavor", flavor.id);
    if (flavorLabel) {
      flavorLabel.textContent = flavor.label;
    }
  }

  function advanceFlavor() {
    applyFlavor((flavorIndex + 1) % FLAVORS.length);
  }

  function popCounter() {
    if (reducedMotion.matches || typeof countEl.animate !== "function") {
      return;
    }
    countEl.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.28)", offset: 0.45 },
        { transform: "scale(1)" }
      ],
      { duration: 260, easing: "ease-out" }
    );
  }

  function playSquish() {
    stopCurrentAnimations();
    jelly.classList.add("is-squished");

    if (reducedMotion.matches) {
      reducedTimer = window.setTimeout(function () {
        reducedTimer = null;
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
      shadowAnimation = shadow.animate(shadowKeyframes, {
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
      /* Cancelled by a newer interaction or by Reset. */
    });
  }

  function playBurst() {
    stopCurrentAnimations();
    jelly.classList.add("is-squished");

    if (reducedMotion.matches || typeof jelly.animate !== "function") {
      advanceFlavor();
      reducedTimer = window.setTimeout(function () {
        reducedTimer = null;
        jelly.classList.remove("is-squished");
      }, 220);
      return;
    }

    var animation = jelly.animate(burstKeyframes, {
      duration: 840,
      easing: "ease-in-out"
    });
    activeAnimation = animation;

    if (shadow && typeof shadow.animate === "function") {
      shadowAnimation = shadow.animate(burstShadowKeyframes, {
        duration: 840,
        easing: "ease-in-out"
      });
    }

    animation.finished.then(function () {
      if (activeAnimation === animation) {
        activeAnimation = null;
        jelly.classList.remove("is-squished");
      }
    }).catch(function () {
      /* Cancelled by a newer interaction or by Reset. */
    });

    var timer = window.setTimeout(function () {
      burstTimers = burstTimers.filter(function (item) { return item !== timer; });
      spawnBurst();
    }, 230);
    burstTimers.push(timer);
  }

  function spawnBurst() {
    if (!burstLayer) {
      return;
    }

    advanceFlavor();

    var centerX = jelly.offsetLeft + jelly.offsetWidth / 2;
    var centerY = jelly.offsetTop + jelly.offsetHeight * 0.52;

    var ring = document.createElement("span");
    ring.className = "burst-ring";
    ring.style.left = centerX + "px";
    ring.style.top = centerY + "px";
    ring.style.width = "110px";
    ring.style.height = "110px";
    ring.style.marginLeft = "-55px";
    ring.style.marginTop = "-55px";
    burstLayer.appendChild(ring);
    var ringAnimation = ring.animate(
      [
        { transform: "scale(0.35)", opacity: 0.8 },
        { transform: "scale(1.8)", opacity: 0 }
      ],
      { duration: 560, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)" }
    );
    ringAnimation.onfinish = function () { ring.remove(); };
    ringAnimation.oncancel = function () { ring.remove(); };

    for (let i = 0; i < 18; i += 1) {
      let drop = document.createElement("span");
      drop.className = "droplet";

      var size = 8 + Math.random() * 15;
      var color = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
      var shape = Math.random();
      var radius = shape < 0.45 ? "50%" : (shape < 0.8 ? "50% 50% 50% 18%" : "34%");
      drop.style.left = centerX + "px";
      drop.style.top = centerY + "px";
      drop.style.width = size + "px";
      drop.style.height = (shape >= 0.45 && shape < 0.8 ? size * 1.18 : size) + "px";
      drop.style.background = color;
      drop.style.borderRadius = radius;
      burstLayer.appendChild(drop);

      var angle = -Math.PI * (0.1 + Math.random() * 0.8);
      var distance = 75 + Math.random() * 170;
      var peakX = Math.cos(angle) * distance * 0.62;
      var peakY = Math.sin(angle) * distance * 0.9;
      var endX = Math.cos(angle) * distance;
      var endY = 110 + Math.random() * 125;
      var rotation = (Math.random() - 0.5) * 440;
      var duration = 680 + Math.random() * 300;

      var dropped = drop.animate(
        [
          {
            transform: "translate(-50%, -50%) translate(0px, 0px) scale(0.35) rotate(0deg)",
            opacity: 1,
            offset: 0
          },
          {
            transform: "translate(-50%, -50%) translate(" + peakX.toFixed(1) + "px, " + peakY.toFixed(1) + "px) scale(1.05) rotate(" + (rotation * 0.45).toFixed(1) + "deg)",
            opacity: 1,
            offset: 0.42
          },
          {
            transform: "translate(-50%, -50%) translate(" + endX.toFixed(1) + "px, " + endY.toFixed(1) + "px) scale(0.66) rotate(" + rotation.toFixed(1) + "deg)",
            opacity: 0,
            offset: 1
          }
        ],
        { duration: duration, easing: "cubic-bezier(0.18, 0.72, 0.3, 1)" }
      );
      dropped.onfinish = function () { drop.remove(); };
      dropped.oncancel = function () { drop.remove(); };
    }
  }

  function clearBursts() {
    burstTimers.forEach(function (timer) {
      window.clearTimeout(timer);
    });
    burstTimers = [];
    if (burstLayer) {
      burstLayer.replaceChildren();
    }
  }

  function handleSquish() {
    totalSquishes += 1;
    charge += 1;

    var willBurst = charge >= SQUISHES_PER_BURST;
    if (willBurst) {
      charge = 0;
    }

    countEl.textContent = String(totalSquishes);
    updateMeter();
    popCounter();

    if (willBurst) {
      noteEl.textContent = "Pop! The jelly burst into droplets and bounced right back.";
      playBurst();
    } else {
      noteEl.textContent = "Squish! The jelly wobbled back into shape.";
      playSquish();
    }
  }

  function resetEverything() {
    stopCurrentAnimations();
    jelly.classList.remove("is-squished");
    clearBursts();
    totalSquishes = 0;
    charge = 0;
    countEl.textContent = "0";
    updateMeter();
    applyFlavor(0);
    noteEl.textContent = INITIAL_NOTE;
  }

  jelly.addEventListener("click", handleSquish);
  resetButton.addEventListener("click", resetEverything);

  updateMeter();
  applyFlavor(0);
})();
