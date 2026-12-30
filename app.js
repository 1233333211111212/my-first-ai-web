/* Squishy Break — Milestone 2: squish, jiggle meter, burst and reset. */
(function () {
  "use strict";

  var SQUISHES_PER_BURST = 10;
  var MEGA_SPLAT_CHANCE = 0.25;
  var INITIAL_NOTE = "Tap, click, or press Enter on the jelly.";
  var FLAVORS = [
    {
      id: "strawberry",
      label: "Strawberry jelly",
      ring: "#ff9dbb",
      colors: ["#ffd3e1", "#ffb3c9", "#ff6f9f", "#e83d82", "#ffd166", "#fff7ef"]
    },
    {
      id: "peach",
      label: "Peach jelly",
      ring: "#ffc56d",
      colors: ["#ffe8c2", "#ffc56d", "#ff9d4f", "#ef7a35", "#ffe08a", "#fff7ef"]
    },
    {
      id: "matcha",
      label: "Matcha jelly",
      ring: "#9fe07b",
      colors: ["#e7f9c9", "#abe37c", "#72ca70", "#3fa06b", "#fff7ef", "#d8f5b9"]
    },
    {
      id: "chocolate",
      label: "Chocolate jelly",
      ring: "#d7a27a",
      colors: ["#d7a27a", "#b97552", "#8b4f37", "#5c2b1d", "#fff1e2", "#e8c3a0"]
    },
    {
      id: "blueberry",
      label: "Blueberry jelly",
      ring: "#8ec5ff",
      colors: ["#d9ecff", "#8ec5ff", "#5a9bf8", "#3b5fd0", "#eef6ff", "#a8d4ff"]
    },
    {
      id: "lemon",
      label: "Lemon jelly",
      ring: "#ffe56b",
      colors: ["#fffbd8", "#ffe56b", "#ffd23f", "#f2b21c", "#fff7ef", "#fff0a0"]
    },
    {
      id: "grape",
      label: "Grape jelly",
      ring: "#c38bff",
      colors: ["#f0ddff", "#c38bff", "#9a5cf0", "#7136c8", "#f6ebff", "#d4b0ff"]
    }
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
  var megaSplat = document.getElementById("mega-splat");
  var splatLayer = document.getElementById("splat-canvas");
  var wipeButton = document.getElementById("wipe-button");
  var appMain = document.querySelector(".app");

  var totalSquishes = 0;
  var charge = 0;
  var flavorIndex = 0;
  var activeAnimation = null;
  var shadowAnimation = null;
  var reducedTimer = null;
  var burstTimers = [];
  var splatEntry = null;
  var splatExit = null;
  var splatClosing = false;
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

  function showMegaSplat(flavor) {
    if (!megaSplat || !splatLayer) {
      return;
    }

    if (splatExit) {
      splatExit.cancel();
      splatExit = null;
    }
    splatClosing = false;

    var colors = flavor.colors;
    megaSplat.style.setProperty("--goo-a", colors[0]);
    megaSplat.style.setProperty("--goo-b", colors[1]);
    megaSplat.style.setProperty("--goo-c", colors[2]);
    megaSplat.style.setProperty("--goo-d", colors[3]);

    splatLayer.replaceChildren();
    megaSplat.hidden = false;
    document.documentElement.classList.add("splat-active");
    if (appMain) {
      appMain.inert = true;
    }

    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var shapes = [
      "58% 42% 55% 45% / 48% 55% 45% 52%",
      "45% 55% 62% 38% / 52% 44% 56% 48%",
      "64% 36% 48% 52% / 42% 60% 40% 58%",
      "50% 50% 42% 58% / 56% 46% 54% 44%"
    ];
    var quiet = reducedMotion.matches;

    for (let i = 0; i < 30; i += 1) {
      let blob = document.createElement("span");
      blob.className = "goo-blob";
      let cols = 6;
      let rows = 5;
      let col = i % cols;
      let row = Math.floor(i / cols);
      let x = ((col + 0.5) / cols) * vw + (Math.random() - 0.5) * vw * 0.16;
      let y = ((row + 0.5) / rows) * vh + (Math.random() - 0.5) * vh * 0.16;
      let size = Math.max(vw, vh) * (0.18 + Math.random() * 0.19);
      let color = colors[Math.floor(Math.random() * colors.length)];
      let rotation = (Math.random() - 0.5) * 180;
      blob.style.left = x + "px";
      blob.style.top = y + "px";
      blob.style.width = size + "px";
      blob.style.height = (size * (0.72 + Math.random() * 0.42)) + "px";
      blob.style.background = "radial-gradient(circle at 32% 26%, rgba(255,255,255,0.5), rgba(255,255,255,0) 38%), " + color;
      blob.style.borderRadius = shapes[Math.floor(Math.random() * shapes.length)];
      blob.style.transform = "translate(-50%, -50%) rotate(" + rotation.toFixed(1) + "deg)";
      splatLayer.appendChild(blob);

      if (!quiet && typeof blob.animate === "function") {
        blob.animate(
          [
            {
              transform: "translate(-50%, -50%) translate(" + (vw * 0.5 - x).toFixed(1) + "px, " + (vh * 0.55 - y).toFixed(1) + "px) scale(0.05) rotate(0deg)",
              opacity: 0.9
            },
            {
              transform: "translate(-50%, -50%) translate(0px, 0px) scale(1.06) rotate(" + rotation.toFixed(1) + "deg)",
              opacity: 1,
              offset: 0.82
            },
            {
              transform: "translate(-50%, -50%) translate(0px, 0px) scale(1) rotate(" + rotation.toFixed(1) + "deg)",
              opacity: 1
            }
          ],
          { duration: 520 + Math.random() * 420, easing: "cubic-bezier(0.16, 0.8, 0.28, 1)" }
        );
      }
    }

    for (let j = 0; j < 16; j += 1) {
      let drip = document.createElement("span");
      drip.className = "goo-drip";
      let width = 30 + Math.random() * 70;
      let height = vh * (0.16 + Math.random() * 0.42);
      let x = Math.random() * (vw + 80) - 40;
      let color = colors[Math.floor(Math.random() * colors.length)];
      let colorDeep = colors[Math.floor(Math.random() * 3)];
      drip.style.left = x + "px";
      drip.style.top = "-12px";
      drip.style.width = width + "px";
      drip.style.height = height + "px";
      drip.style.background = "linear-gradient(180deg, " + color + ", " + colorDeep + ")";
      splatLayer.appendChild(drip);

      if (!quiet && typeof drip.animate === "function") {
        drip.animate(
          [
            { transform: "scaleY(0.05)", opacity: 0.2 },
            { transform: "scaleY(1.04)", opacity: 1, offset: 0.85 },
            { transform: "scaleY(1)", opacity: 1 }
          ],
          { duration: 650 + Math.random() * 500, easing: "cubic-bezier(0.2, 0.8, 0.3, 1)" }
        );
      }
    }

    if (!quiet && typeof megaSplat.animate === "function") {
      if (splatEntry) {
        splatEntry.cancel();
      }
      splatEntry = megaSplat.animate(
        [
          { clipPath: "circle(0% at 50% 55%)" },
          { clipPath: "circle(150% at 50% 55%)" }
        ],
        { duration: 520, easing: "cubic-bezier(0.2, 0.8, 0.3, 1)" }
      );
    }

    if (wipeButton) {
      wipeButton.focus({ preventScroll: true });
    }
  }

  function hideMegaSplat(immediate) {
    if (!megaSplat || megaSplat.hidden) {
      return;
    }
    if (splatClosing && !immediate) {
      return;
    }

    if (splatEntry) {
      splatEntry.cancel();
      splatEntry = null;
    }
    if (splatExit) {
      splatExit.onfinish = null;
      splatExit.cancel();
      splatExit = null;
    }
    splatClosing = true;

    function finish() {
      megaSplat.hidden = true;
      splatLayer.replaceChildren();
      splatClosing = false;
      document.documentElement.classList.remove("splat-active");
      if (appMain) {
        appMain.inert = false;
      }
      if (wipeButton && document.activeElement === wipeButton) {
        wipeButton.blur();
      }
    }

    if (immediate || reducedMotion.matches || typeof megaSplat.animate !== "function") {
      finish();
      return;
    }

    splatExit = megaSplat.animate(
      [
        { opacity: 1, transform: "scale(1)" },
        { opacity: 0, transform: "scale(1.04)" }
      ],
      { duration: 300, easing: "ease-out", fill: "forwards" }
    );
    splatExit.onfinish = finish;
    splatExit.oncancel = function () {
      splatClosing = false;
    };
  }

  function playBurst(burstFlavor, isMega) {
    stopCurrentAnimations();
    jelly.classList.add("is-squished");

    if (reducedMotion.matches || typeof jelly.animate !== "function") {
      advanceFlavor();
      reducedTimer = window.setTimeout(function () {
        reducedTimer = null;
        jelly.classList.remove("is-squished");
        if (isMega) {
          showMegaSplat(burstFlavor);
        }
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
      spawnBurst(burstFlavor, isMega);
    }, 230);
    burstTimers.push(timer);
  }

  function spawnBurst(burstFlavor, isMega) {
    if (!burstLayer) {
      return;
    }

    advanceFlavor();
    if (isMega) {
      showMegaSplat(burstFlavor);
    }

    var centerX = jelly.offsetLeft + jelly.offsetWidth / 2;
    var centerY = jelly.offsetTop + jelly.offsetHeight * 0.52;
    var colors = burstFlavor.colors;

    var ring = document.createElement("span");
    ring.className = "burst-ring";
    ring.style.left = centerX + "px";
    ring.style.top = centerY + "px";
    ring.style.width = "110px";
    ring.style.height = "110px";
    ring.style.marginLeft = "-55px";
    ring.style.marginTop = "-55px";
    ring.style.borderColor = burstFlavor.ring;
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
      var color = colors[Math.floor(Math.random() * colors.length)];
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
      var burstFlavor = FLAVORS[flavorIndex];
      var isMega = Math.random() < MEGA_SPLAT_CHANCE;
      noteEl.textContent = isMega
        ? "MEGA SPLAT! That one went everywhere — wipe the screen to meet your new jelly."
        : "Pop! The jelly burst into droplets and bounced right back.";
      playBurst(burstFlavor, isMega);
    } else {
      noteEl.textContent = "Squish! The jelly wobbled back into shape.";
      playSquish();
    }
  }

  function resetEverything() {
    stopCurrentAnimations();
    jelly.classList.remove("is-squished");
    clearBursts();
    hideMegaSplat(true);
    totalSquishes = 0;
    charge = 0;
    countEl.textContent = "0";
    updateMeter();
    applyFlavor(0);
    noteEl.textContent = INITIAL_NOTE;
  }

  jelly.addEventListener("click", handleSquish);
  resetButton.addEventListener("click", resetEverything);
  if (megaSplat) {
    megaSplat.addEventListener("click", function () {
      hideMegaSplat(false);
    });
  }
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && megaSplat && !megaSplat.hidden) {
      hideMegaSplat(false);
    }
  });

  updateMeter();
  applyFlavor(0);
})();
