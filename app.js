/* Squishy Break — core play, squishy data, flavour visuals and the diamond economy. */
(function () {
  "use strict";

  var SQUISHES_PER_BURST = 10;
  var MEGA_SPLAT_CHANCE = 0.25;
  var BURSTS_PER_DIAMOND = 5;
  var INITIAL_NOTE = "Tap, click, or press Enter on the jelly.";
  var SAVE_KEY = "squishyBreak.save.v3";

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

  var PALETTES = {};
  FLAVORS.forEach(function (flavor) {
    PALETTES[flavor.id] = flavor;
  });
  PALETTES.rainbow = {
    id: "rainbow",
    label: "Rainbow jelly",
    ring: "#ffe08a",
    colors: ["#ffd3e1", "#c38bff", "#7cb6ff", "#72ca70", "#ffe56b", "#fff7ef"]
  };

  var PALETTE_NAMES = {
    strawberry: "草莓",
    peach: "蜜桃",
    matcha: "抹茶",
    chocolate: "巧克力",
    blueberry: "蓝莓",
    lemon: "柠檬",
    grape: "葡萄",
    rainbow: "彩虹"
  };

  var SPECIES = {
    jelly: { emoji: "🍮", label: "Jelly 果冻" },
    cat: { emoji: "🐱", label: "Kitty 猫猫" },
    bunny: { emoji: "🐰", label: "Bunny 兔兔" },
    dino: { emoji: "🦕", label: "Dino 小恐龙" },
    ghost: { emoji: "👻", label: "Ghost 幽灵" },
    alien: { emoji: "👽", label: "Alien 外星仔" },
    slime: { emoji: "💧", label: "Slime 史莱姆" }
  };

  var SIZES = {
    small: { label: "Pocket", zh: "迷你", scale: 0.78 },
    medium: { label: "Classic", zh: "标准", scale: 1 },
    large: { label: "Jumbo", zh: "超大", scale: 1.28 }
  };

  var PERSONALITIES = {
    chill: {
      label: "Chill",
      zh: "佛系",
      emoji: "😌",
      description: "软乎乎，慢慢回弹，不慌不忙。",
      threshold: 10,
      meter: "Jiggle meter",
      initial: "Tap, click, or press Enter on the jelly.",
      prompts: [
        "Wobble...",
        "Nice and squishy.",
        "Calm jiggle.",
        "Boing, softly.",
        "So cozy.",
        "Wobble wobble.",
        "Jiggle, jiggle.",
        "Softly squished.",
        "One more calm wobble."
      ],
      burstPrompt: "Pop! The jelly burst into droplets and bounced right back."
    },
    giggly: {
      label: "Giggly",
      zh: "爱笑",
      emoji: "😆",
      description: "一戳就笑，咯咯笑到自己爆开。",
      threshold: 8,
      meter: "Giggle meter",
      initial: "Poke me — I love a good giggle!",
      prompts: [
        "Hehe! That tickles!",
        "Giggle giggle!",
        "Hee hee, again!",
        "My tummy is giggling!",
        "I'm giggling so much!",
        "Can't stop laughing!",
        "One more giggle and I'll pop!"
      ],
      burstPrompt: "HAHA! I giggled so hard I popped!"
    },
    shy: {
      label: "Shy",
      zh: "害羞",
      emoji: "😳",
      description: "越戳越脸红、越躲闪，害羞到极点就爆开。",
      threshold: 5,
      meter: "Shyness",
      initial: "Eep... p-please be gentle with me.",
      prompts: [
        "Eep! A little poke...",
        "Oh no, you're looking at me...",
        "My cheeks are getting so warm!",
        "I-I can't take any more shyness!"
      ],
      burstPrompt: "KYAAA! Too shy — I burst into a cloud of blush!"
    },
    grumpy: {
      label: "Grumpy",
      zh: "臭脸",
      emoji: "😤",
      description: "眉头越皱越紧，气鼓鼓地憋到炸毛。",
      threshold: 8,
      meter: "Grump meter",
      initial: "Hmph. Go ahead, poke me. I dare you.",
      prompts: [
        "Hmph! Don't poke me.",
        "Hey! That's annoying!",
        "Grr... my eyebrows are twitching!",
        "I'm getting really grumpy now!",
        "One more poke and I'll blow!",
        "You're asking for trouble!",
        "Hmph! Last warning!"
      ],
      burstPrompt: "GRRR! That's it — I blew my top!"
    }
  };

  var RARITY_ORDER = ["common", "rare", "epic", "legendary"];
  var RARITIES = {
    common: { label: "Common", zh: "普通", rate: 0.55 },
    rare: { label: "Rare", zh: "稀有", rate: 0.3 },
    epic: { label: "Epic", zh: "史诗", rate: 0.12 },
    legendary: { label: "Legendary", zh: "传说", rate: 0.03 }
  };

  var GACHA_POOL = [
    { id: "berry-jelly", name: "Berry Jelly", species: "jelly", palette: "strawberry", personality: "chill", size: "medium", rarity: "common" },
    { id: "bubble-slime", name: "Bubble Slime", species: "slime", palette: "blueberry", personality: "giggly", size: "small", rarity: "common" },
    { id: "cotton-bun", name: "Cotton Bun", species: "bunny", palette: "strawberry", personality: "shy", size: "small", rarity: "common" },
    { id: "mochi-cat", name: "Mochi Cat", species: "cat", palette: "peach", personality: "chill", size: "medium", rarity: "common" },
    { id: "sprout-dino", name: "Sprout Dino", species: "dino", palette: "matcha", personality: "giggly", size: "small", rarity: "common" },
    { id: "cocoa-cat", name: "Cocoa Cat", species: "cat", palette: "chocolate", personality: "grumpy", size: "large", rarity: "rare" },
    { id: "lavender-bun", name: "Lavender Bun", species: "bunny", palette: "grape", personality: "shy", size: "medium", rarity: "rare" },
    { id: "marshmallow-boo", name: "Marshmallow Boo", species: "ghost", palette: "blueberry", personality: "shy", size: "medium", rarity: "rare" },
    { id: "taro-alien", name: "Taro Alien", species: "alien", palette: "grape", personality: "giggly", size: "small", rarity: "rare" },
    { id: "galaxy-cat", name: "Galaxy Cat", species: "cat", palette: "grape", personality: "chill", size: "large", rarity: "epic" },
    { id: "aurora-boo", name: "Aurora Boo", species: "ghost", palette: "matcha", personality: "giggly", size: "large", rarity: "epic" },
    { id: "sunny-pudding", name: "Sunny Pudding", species: "jelly", palette: "lemon", personality: "giggly", size: "large", rarity: "epic" },
    { id: "starlight-boo", name: "Starlight Boo", species: "ghost", palette: "rainbow", personality: "shy", size: "large", rarity: "legendary" },
    { id: "prism-pudding", name: "Prism Pudding", species: "jelly", palette: "rainbow", personality: "giggly", size: "large", rarity: "legendary" }
  ];

  var GACHA_BY_ID = {};
  GACHA_POOL.forEach(function (pet) {
    GACHA_BY_ID[pet.id] = pet;
  });

  var CLASSIC_PET = {
    id: "classic",
    name: "Classic Jelly",
    species: "jelly",
    palette: "strawberry",
    personality: "chill",
    size: "medium",
    rarity: "classic",
    isClassic: true
  };

  function freshSave() {
    return {
      diamonds: 0,
      burstProgress: 0,
      totalBursts: 0,
      owned: {},
      drawnTotal: 0,
      custom: []
    };
  }

  function cleanInt(value, fallback, maximum) {
    var number = Number(value);
    if (!Number.isFinite(number) || number < 0) {
      return fallback;
    }
    number = Math.floor(number);
    if (typeof maximum === "number") {
      number = Math.min(number, maximum);
    }
    return number;
  }

  function sanitizePet(raw) {
    if (!raw || typeof raw !== "object") {
      return null;
    }
    var species = Object.prototype.hasOwnProperty.call(SPECIES, raw.species) ? raw.species : "jelly";
    var palette = Object.prototype.hasOwnProperty.call(PALETTES, raw.palette) ? raw.palette : "strawberry";
    var personality = Object.prototype.hasOwnProperty.call(PERSONALITIES, raw.personality) ? raw.personality : "chill";
    var size = Object.prototype.hasOwnProperty.call(SIZES, raw.size) ? raw.size : "medium";
    var name = String(raw.name || "My Squishy").replace(/\s+/g, " ").trim().slice(0, 16) || "My Squishy";
    return {
      id: String(raw.id || ""),
      name: name,
      species: species,
      palette: palette,
      personality: personality,
      size: size,
      rarity: "diy",
      createdAt: cleanInt(raw.createdAt, 0)
    };
  }

  function loadSave() {
    var base = freshSave();
    try {
      var raw = window.localStorage.getItem(SAVE_KEY);
      if (!raw) {
        return base;
      }
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") {
        return base;
      }
      base.diamonds = cleanInt(parsed.diamonds, 0);
      base.burstProgress = cleanInt(parsed.burstProgress, 0, BURSTS_PER_DIAMOND - 1);
      base.totalBursts = cleanInt(parsed.totalBursts, 0);
      base.drawnTotal = cleanInt(parsed.drawnTotal, 0);
      if (parsed.owned && typeof parsed.owned === "object") {
        Object.keys(parsed.owned).forEach(function (id) {
          if (GACHA_BY_ID[id]) {
            var count = cleanInt(parsed.owned[id], 0, 9999);
            if (count > 0) {
              base.owned[id] = count;
            }
          }
        });
      }
      if (Array.isArray(parsed.custom)) {
        base.custom = parsed.custom
          .slice(0, 12)
          .map(sanitizePet)
          .filter(function (pet) { return pet && pet.id; });
      }
      return base;
    } catch (error) {
      return base;
    }
  }

  var save = loadSave();

  function persistSave() {
    try {
      window.localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    } catch (error) {
      /* Private browsing or blocked storage: the page still works in memory. */
    }
  }

  function getPetById(id) {
    if (id === "classic") {
      return CLASSIC_PET;
    }
    if (GACHA_BY_ID[id]) {
      return GACHA_BY_ID[id];
    }
    for (var i = 0; i < save.custom.length; i += 1) {
      if (save.custom[i].id === id) {
        return save.custom[i];
      }
    }
    return null;
  }

  function petInnerHTML() {
    return [
      '<span class="critter-extras" aria-hidden="true">',
      '<span class="cat-ear cat-ear-left"></span>',
      '<span class="cat-ear cat-ear-right"></span>',
      '<span class="bunny-ear bunny-ear-left"></span>',
      '<span class="bunny-ear bunny-ear-right"></span>',
      '<span class="dino-plate dino-plate-1"></span>',
      '<span class="dino-plate dino-plate-2"></span>',
      '<span class="dino-plate dino-plate-3"></span>',
      '<span class="dino-tail"></span>',
      '<span class="ghost-arm ghost-arm-left"></span>',
      '<span class="ghost-arm ghost-arm-right"></span>',
      '<span class="alien-antenna alien-antenna-left"></span>',
      '<span class="alien-antenna alien-antenna-right"></span>',
      '<span class="slime-bubble slime-bubble-1"></span>',
      '<span class="slime-bubble slime-bubble-2"></span>',
      '</span>',
      '<span class="topping" aria-hidden="true">',
      '<span class="cream"></span>',
      '<span class="cherry"></span>',
      '</span>',
      '<span class="shine shine-large" aria-hidden="true"></span>',
      '<span class="shine shine-small" aria-hidden="true"></span>',
      '<span class="face" aria-hidden="true">',
      '<span class="brow brow-left"></span>',
      '<span class="brow brow-right"></span>',
      '<span class="eye eye-left"></span>',
      '<span class="eye eye-right"></span>',
      '<span class="cheek cheek-left"></span>',
      '<span class="cheek cheek-right"></span>',
      '<span class="mouth"></span>',
      '</span>'
    ].join("");
  }

  function sizeScale(pet) {
    var entry = SIZES[pet && pet.size];
    return entry ? entry.scale : 1;
  }

  function safeAttr(value, map, fallback) {
    var text = String(value || "");
    return Object.prototype.hasOwnProperty.call(map, text) ? text : fallback;
  }

  function avatarHTML(pet, factor) {
    var species = safeAttr(pet && pet.species, SPECIES, "jelly");
    var palette = safeAttr(pet && pet.palette, PALETTES, "strawberry");
    var personality = safeAttr(pet && pet.personality, PERSONALITIES, "chill");
    var rarity = pet && pet.rarity ? String(pet.rarity) : "diy";
    if (!/^[a-z]+$/.test(rarity)) {
      rarity = "diy";
    }
    var scale = sizeScale(pet) * (typeof factor === "number" ? factor : 1);
    var boxWidth = Math.round(222 * scale);
    var boxHeight = Math.round(190 * scale);
    return '<span class="pet-avatar rarity-' + rarity + '" aria-hidden="true" style="--avatar-w:' + boxWidth + 'px;--avatar-h:' + boxHeight + 'px">' +
      '<span class="jelly pet-static" data-species="' + species + '" data-flavor="' + palette +
      '" data-personality="' + personality + '" data-rarity="' + rarity +
      '" style="--pet-scale:' + scale.toFixed(3) + '">' + petInnerHTML() + "</span></span>";
  }

  var jelly = document.getElementById("jelly");
  var shadow = document.getElementById("jelly-shadow");
  var countEl = document.getElementById("squish-count");
  var noteEl = document.getElementById("jelly-note");
  var flavorLabel = document.getElementById("flavor-label");
  var meterLabel = document.getElementById("meter-label");
  var resetButton = document.getElementById("reset-button");
  var meter = document.getElementById("jiggle-meter");
  var meterFill = document.getElementById("meter-fill");
  var meterPercent = document.getElementById("meter-percent");
  var burstLayer = document.getElementById("burst-layer");
  var megaSplat = document.getElementById("mega-splat");
  var splatLayer = document.getElementById("splat-canvas");
  var wipeButton = document.getElementById("wipe-button");
  var appMain = document.querySelector(".app");
  var petPicker = document.getElementById("pet-picker");
  var toast = document.getElementById("toast");

  var totalSquishes = 0;
  var charge = 0;
  var flavorIndex = 0;
  var activePet = CLASSIC_PET;
  var activeAnimation = null;
  var shadowAnimation = null;
  var reducedTimer = null;
  var burstTimers = [];
  var splatEntry = null;
  var splatExit = null;
  var splatClosing = false;
  var toastTimer = null;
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

  function showToast(message) {
    if (!toast) {
      return;
    }
    toast.textContent = message;
    toast.classList.remove("show");
    void toast.offsetWidth;
    toast.classList.add("show");
    if (toastTimer !== null) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("show");
      toastTimer = null;
    }, 2800);
  }

  function updateEconomyUI() {
    var counters = document.querySelectorAll("[data-diamond-count]");
    for (var i = 0; i < counters.length; i += 1) {
      counters[i].textContent = String(save.diamonds);
    }
    var progress = document.getElementById("burst-progress-text");
    if (progress) {
      progress.textContent = save.burstProgress + "/" + BURSTS_PER_DIAMOND;
    }
  }

  function awardBurstProgress() {
    save.burstProgress += 1;
    save.totalBursts += 1;
    var earned = false;
    if (save.burstProgress >= BURSTS_PER_DIAMOND) {
      save.burstProgress = 0;
      save.diamonds += 1;
      earned = true;
    }
    persistSave();
    updateEconomyUI();
    if (earned) {
      showToast("💎 +1 diamond! You popped 5 squishies. Time for the gacha!");
    }
  }

  function activePersonality() {
    if (activePet.isClassic) {
      return PERSONALITIES.chill;
    }
    return PERSONALITIES[activePet.personality] || PERSONALITIES.chill;
  }

  function activeThreshold() {
    return activePet.isClassic ? SQUISHES_PER_BURST : activePersonality().threshold;
  }

  function initialNote() {
    return activePet.isClassic ? INITIAL_NOTE : activePersonality().initial;
  }

  function activePalette() {
    if (activePet.isClassic) {
      return FLAVORS[flavorIndex];
    }
    return PALETTES[activePet.palette] || PALETTES.strawberry;
  }

  function applyFlavor(index) {
    flavorIndex = ((index % FLAVORS.length) + FLAVORS.length) % FLAVORS.length;
    if (activePet.isClassic) {
      var flavor = FLAVORS[flavorIndex];
      jelly.setAttribute("data-flavor", flavor.id);
      flavorLabel.textContent = flavor.label;
    }
  }

  function advanceFlavor() {
    if (activePet.isClassic) {
      applyFlavor(flavorIndex + 1);
    }
  }

  function paintActivePet() {
    if (activePet.isClassic) {
      jelly.setAttribute("data-species", "jelly");
      jelly.setAttribute("data-personality", "chill");
      jelly.setAttribute("data-rarity", "classic");
      jelly.style.setProperty("--pet-scale", String(SIZES.medium.scale));
      meterLabel.textContent = "Jiggle meter";
      flavorLabel.textContent = FLAVORS[flavorIndex].label;
      jelly.setAttribute("data-flavor", FLAVORS[flavorIndex].id);
      jelly.setAttribute("aria-label", "Squish the jelly");
    } else {
      var species = safeAttr(activePet.species, SPECIES, "jelly");
      var palette = safeAttr(activePet.palette, PALETTES, "strawberry");
      var personality = safeAttr(activePet.personality, PERSONALITIES, "chill");
      jelly.setAttribute("data-species", species);
      jelly.setAttribute("data-flavor", palette);
      jelly.setAttribute("data-personality", personality);
      jelly.setAttribute("data-rarity", activePet.rarity || "diy");
      jelly.style.setProperty("--pet-scale", String(sizeScale(activePet)));
      flavorLabel.textContent = activePet.name;
      meterLabel.textContent = PERSONALITIES[personality].meter;
      jelly.setAttribute("aria-label", "Squish " + activePet.name);
    }
  }

  function updateShyVisual(override) {
    var level = 0;
    if (!activePet.isClassic && activePet.personality === "shy") {
      if (typeof override === "number") {
        level = override;
      } else {
        level = charge / activePersonality().threshold;
      }
    }
    jelly.style.setProperty("--shy", Math.max(0, Math.min(1, level)).toFixed(3));
  }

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
    var threshold = activeThreshold();
    var percent = Math.round((charge / threshold) * 100);
    meterFill.style.width = percent + "%";
    meterPercent.textContent = percent + "%";
    meter.setAttribute("aria-valuenow", String(percent));
    meter.setAttribute("aria-valuetext", charge + " of " + threshold + " squishes");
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
        if (!activePet.isClassic && activePet.personality === "shy") {
          updateShyVisual();
        }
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
        if (!activePet.isClassic && activePet.personality === "shy") {
          updateShyVisual();
        }
      }
    }).catch(function () {
      /* Cancelled by a newer interaction, a pet switch or Reset. */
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

  function pokePrompt() {
    if (activePet.isClassic) {
      return "Squish! The jelly wobbled back into shape.";
    }
    var personality = activePersonality();
    var index = Math.max(0, Math.min(charge - 1, personality.prompts.length - 1));
    return personality.prompts[index];
  }

  function burstPrompt(isMega) {
    if (isMega) {
      return "MEGA SPLAT! That one went everywhere — wipe the screen to meet your new squishy.";
    }
    if (activePet.isClassic) {
      return "Pop! The jelly burst into droplets and bounced right back.";
    }
    return activePersonality().burstPrompt;
  }

  function handleSquish() {
    var threshold = activeThreshold();
    totalSquishes += 1;
    charge += 1;

    var willBurst = charge >= threshold;
    if (willBurst) {
      charge = 0;
    }

    countEl.textContent = String(totalSquishes);
    updateMeter();
    updateShyVisual(willBurst && !activePet.isClassic && activePet.personality === "shy" ? 1 : undefined);
    popCounter();

    if (willBurst) {
      var burstFlavor = activePalette();
      var isMega = Math.random() < MEGA_SPLAT_CHANCE;
      noteEl.textContent = burstPrompt(isMega);
      awardBurstProgress();
      playBurst(burstFlavor, isMega);
    } else {
      noteEl.textContent = pokePrompt();
      playSquish();
    }
  }

  function updatePetPicker() {
    if (!petPicker) {
      return;
    }
    petPicker.replaceChildren();
    var pets = [CLASSIC_PET];
    GACHA_POOL.forEach(function (item) {
      if (save.owned[item.id] > 0) {
        pets.push(item);
      }
    });
    save.custom.forEach(function (item) {
      pets.push(item);
    });
    pets.forEach(function (pet) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "pet-chip rarity-" + (pet.rarity || "diy");
      if (activePet && activePet.id === pet.id) {
        chip.classList.add("is-active");
      }
      chip.setAttribute("aria-pressed", activePet && activePet.id === pet.id ? "true" : "false");
      chip.setAttribute("data-pet-id", pet.id);
      var emoji = document.createElement("span");
      emoji.className = "chip-emoji";
      emoji.setAttribute("aria-hidden", "true");
      emoji.textContent = pet.isClassic ? "🍓" : ((SPECIES[pet.species] && SPECIES[pet.species].emoji) || "✨");
      var label = document.createElement("span");
      label.className = "chip-label";
      label.textContent = pet.isClassic ? "Classic Jelly" : pet.name;
      chip.appendChild(emoji);
      chip.appendChild(label);
      chip.addEventListener("click", function () {
        loadPet(pet);
      });
      petPicker.appendChild(chip);
    });
  }

  function loadPet(pet) {
    stopCurrentAnimations();
    jelly.classList.remove("is-squished");
    clearBursts();
    hideMegaSplat(true);
    activePet = pet || CLASSIC_PET;
    if (activePet.isClassic) {
      flavorIndex = 0;
    }
    totalSquishes = 0;
    charge = 0;
    countEl.textContent = "0";
    paintActivePet();
    updateMeter();
    updateShyVisual();
    noteEl.textContent = initialNote();
    updatePetPicker();
  }

  function resetEverything() {
    loadPet(activePet);
  }

  function animatePreviewPet(el, isBurst) {
    if (!el || typeof el.animate !== "function" || reducedMotion.matches) {
      if (el) {
        el.classList.add("is-squished");
        window.setTimeout(function () { el.classList.remove("is-squished"); }, isBurst ? 220 : 180);
      }
      return;
    }
    if (el.__previewAnimation) {
      el.__previewAnimation.cancel();
      el.__previewAnimation = null;
    }
    el.classList.add("is-squished");
    var animation = el.animate(isBurst ? burstKeyframes : squishKeyframes, {
      duration: isBurst ? 840 : 620,
      easing: isBurst ? "ease-in-out" : "cubic-bezier(0.25, 0.8, 0.35, 1)"
    });
    el.__previewAnimation = animation;
    animation.finished.then(function () {
      if (el.__previewAnimation === animation) {
        el.__previewAnimation = null;
        el.classList.remove("is-squished");
      }
    }).catch(function () {});
  }

  jelly.innerHTML = petInnerHTML();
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

  updateEconomyUI();
  loadPet(CLASSIC_PET);

  window.SquishyBreak = {
    data: {
      FLAVORS: FLAVORS,
      PALETTES: PALETTES,
      PALETTE_NAMES: PALETTE_NAMES,
      SPECIES: SPECIES,
      SIZES: SIZES,
      PERSONALITIES: PERSONALITIES,
      RARITIES: RARITIES,
      RARITY_ORDER: RARITY_ORDER,
      GACHA_POOL: GACHA_POOL,
      CLASSIC_PET: CLASSIC_PET,
      BURSTS_PER_DIAMOND: BURSTS_PER_DIAMOND,
      MEGA_SPLAT_CHANCE: MEGA_SPLAT_CHANCE,
      SAVE_KEY: SAVE_KEY
    },
    getSave: function () { return save; },
    persistSave: persistSave,
    updateEconomyUI: updateEconomyUI,
    getPetById: getPetById,
    getActivePet: function () { return activePet; },
    loadPet: loadPet,
    refreshPetPicker: updatePetPicker,
    avatarHTML: avatarHTML,
    petInnerHTML: petInnerHTML,
    showToast: showToast,
    animatePreviewPet: animatePreviewPet
  };
})();
