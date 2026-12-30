/* Squishy Break — DIY studio, gacha machine and the squishy dex. */
(function () {
  "use strict";

  var SB = window.SquishyBreak;
  if (!SB) {
    return;
  }
  var D = SB.data;
  var save = SB.getSave();

  /* ------------------------------------------------------------------ *
   * Tabs
   * ------------------------------------------------------------------ */
  var tabButtons = Array.prototype.slice.call(document.querySelectorAll("[data-tab]"));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".panel"));

  function switchTab(name) {
    tabButtons.forEach(function (button) {
      var active = button.getAttribute("data-tab") === name;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", active ? "true" : "false");
      button.tabIndex = active ? 0 : -1;
    });
    panels.forEach(function (panel) {
      var active = panel.getAttribute("data-panel") === name;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });
    if (name === "gacha") {
      updateGachaState();
    }
    if (name === "collection") {
      renderCollection();
    }
  }

  tabButtons.forEach(function (button, index) {
    button.addEventListener("click", function () {
      switchTab(button.getAttribute("data-tab"));
    });
    button.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
        return;
      }
      event.preventDefault();
      var direction = event.key === "ArrowRight" ? 1 : -1;
      var next = tabButtons[(index + direction + tabButtons.length) % tabButtons.length];
      next.focus();
      switchTab(next.getAttribute("data-tab"));
    });
  });

  function playPet(pet) {
    SB.loadPet(pet);
    switchTab("play");
  }

  function speciesLabel(species) {
    return (D.SPECIES[species] && D.SPECIES[species].label) || species;
  }

  function personalityLabel(key) {
    var p = D.PERSONALITIES[key] || D.PERSONALITIES.chill;
    return p.zh + " " + p.label;
  }

  function sizeLabel(key) {
    var s = D.SIZES[key] || D.SIZES.medium;
    return s.zh + " · " + s.label;
  }

  /* ------------------------------------------------------------------ *
   * DIY studio
   * ------------------------------------------------------------------ */
  var draft = { species: "cat", palette: "peach", personality: "shy", size: "medium" };
  var previewEl = document.getElementById("diy-preview-pet");
  var previewNote = document.getElementById("diy-preview-note");
  var previewTitle = document.getElementById("diy-preview-title");
  var nameInput = document.getElementById("diy-name");
  var savedList = document.getElementById("diy-saved-list");
  var savedCount = document.getElementById("saved-count");
  var saveDiyButton = document.getElementById("save-diy-btn");
  var previewState = { total: 0, charge: 0 };
  var previewResetTimer = null;

  var speciesOptions = document.getElementById("diy-species-options");
  var paletteOptions = document.getElementById("diy-palette-options");
  var personalityOptions = document.getElementById("diy-personality-options");
  var sizeOptions = document.getElementById("diy-size-options");

  previewEl.innerHTML = SB.petInnerHTML();

  function autoDiyName() {
    var speciesWord = speciesLabel(draft.species).split(" ").pop();
    return D.PALETTE_NAMES[draft.palette] + speciesWord;
  }

  function currentDiyName() {
    var typed = nameInput.value.replace(/\s+/g, " ").trim().slice(0, 16);
    return typed || autoDiyName();
  }

  function setPressed(container, attribute, value) {
    var buttons = container.querySelectorAll("button[data-" + attribute + "]");
    Array.prototype.forEach.call(buttons, function (button) {
      var active = button.getAttribute("data-" + attribute) === value;
      button.classList.toggle("is-selected", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function resetPreviewState() {
    if (previewResetTimer !== null) {
      window.clearTimeout(previewResetTimer);
      previewResetTimer = null;
    }
    if (previewEl.__previewAnimation) {
      previewEl.__previewAnimation.cancel();
      previewEl.__previewAnimation = null;
    }
    previewEl.classList.remove("is-squished");
    previewState.total = 0;
    previewState.charge = 0;
  }

  function renderDiyPreview(reset) {
    if (reset) {
      resetPreviewState();
    }
    previewEl.setAttribute("data-species", draft.species);
    previewEl.setAttribute("data-flavor", draft.palette);
    previewEl.setAttribute("data-personality", draft.personality);
    previewEl.setAttribute("data-rarity", "diy");
    previewEl.style.setProperty("--pet-scale", String(D.SIZES[draft.size].scale));
    if (reset || draft.personality !== "shy") {
      previewEl.style.setProperty("--shy", "0");
    }
    previewEl.setAttribute("aria-label", "Poke your preview " + currentDiyName());
    previewTitle.textContent = currentDiyName();
    if (reset) {
      previewNote.textContent = D.PERSONALITIES[draft.personality].initial;
    }
    setPressed(speciesOptions, "species", draft.species);
    setPressed(paletteOptions, "palette", draft.palette);
    setPressed(personalityOptions, "personality", draft.personality);
    setPressed(sizeOptions, "size", draft.size);
  }

  Object.keys(D.SPECIES).forEach(function (id) {
    var info = D.SPECIES[id];
    var button = document.createElement("button");
    button.type = "button";
    button.className = "opt-btn species-option";
    button.setAttribute("data-species", id);
    button.setAttribute("aria-pressed", "false");
    var emoji = document.createElement("span");
    emoji.className = "opt-emoji";
    emoji.setAttribute("aria-hidden", "true");
    emoji.textContent = info.emoji;
    var text = document.createElement("span");
    text.className = "opt-text";
    text.textContent = info.label;
    button.appendChild(emoji);
    button.appendChild(text);
    button.addEventListener("click", function () {
      draft.species = id;
      renderDiyPreview(true);
    });
    speciesOptions.appendChild(button);
  });

  ["strawberry", "peach", "matcha", "chocolate", "blueberry", "lemon", "grape"].forEach(function (id) {
    var info = D.PALETTES[id];
    var button = document.createElement("button");
    button.type = "button";
    button.className = "opt-btn palette-option";
    button.setAttribute("data-palette", id);
    button.setAttribute("aria-pressed", "false");
    var swatch = document.createElement("span");
    swatch.className = "swatch";
    swatch.setAttribute("aria-hidden", "true");
    swatch.style.background = "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.75), rgba(255,255,255,0) 35%), linear-gradient(145deg, " + info.colors[1] + ", " + info.colors[2] + ")";
    var text = document.createElement("span");
    text.className = "opt-text";
    text.textContent = D.PALETTE_NAMES[id];
    button.appendChild(swatch);
    button.appendChild(text);
    button.addEventListener("click", function () {
      draft.palette = id;
      renderDiyPreview(true);
    });
    paletteOptions.appendChild(button);
  });

  Object.keys(D.PERSONALITIES).forEach(function (id) {
    var info = D.PERSONALITIES[id];
    var button = document.createElement("button");
    button.type = "button";
    button.className = "opt-btn personality-option";
    button.setAttribute("data-personality", id);
    button.setAttribute("aria-pressed", "false");
    button.title = info.description;
    var emoji = document.createElement("span");
    emoji.className = "opt-emoji";
    emoji.setAttribute("aria-hidden", "true");
    emoji.textContent = info.emoji;
    var text = document.createElement("span");
    text.className = "opt-text";
    text.textContent = info.zh + " " + info.label;
    button.appendChild(emoji);
    button.appendChild(text);
    button.addEventListener("click", function () {
      draft.personality = id;
      renderDiyPreview(true);
    });
    personalityOptions.appendChild(button);
  });

  Object.keys(D.SIZES).forEach(function (id) {
    var info = D.SIZES[id];
    var button = document.createElement("button");
    button.type = "button";
    button.className = "opt-btn size-option";
    button.setAttribute("data-size", id);
    button.setAttribute("aria-pressed", "false");
    var dot = document.createElement("span");
    dot.className = "size-dot size-dot-" + id;
    dot.setAttribute("aria-hidden", "true");
    var text = document.createElement("span");
    text.className = "opt-text";
    text.textContent = info.zh + " " + info.label;
    button.appendChild(dot);
    button.appendChild(text);
    button.addEventListener("click", function () {
      draft.size = id;
      renderDiyPreview(true);
    });
    sizeOptions.appendChild(button);
  });

  nameInput.addEventListener("input", function () {
    previewTitle.textContent = currentDiyName();
    previewEl.setAttribute("aria-label", "Poke your preview " + currentDiyName());
  });

  previewEl.addEventListener("click", function () {
    var personality = D.PERSONALITIES[draft.personality];
    if (previewResetTimer !== null) {
      window.clearTimeout(previewResetTimer);
      previewResetTimer = null;
    }
    previewState.total += 1;
    previewState.charge += 1;
    var willBurst = previewState.charge >= personality.threshold;
    var shyLevel = 0;
    if (draft.personality === "shy") {
      shyLevel = willBurst ? 1 : previewState.charge / personality.threshold;
    }
    previewEl.style.setProperty("--shy", shyLevel.toFixed(3));

    if (willBurst) {
      previewState.charge = 0;
      previewNote.textContent = personality.burstPrompt + " ✨（预览免费）";
      SB.animatePreviewPet(previewEl, true);
      previewResetTimer = window.setTimeout(function () {
        previewResetTimer = null;
        previewEl.style.setProperty("--shy", "0");
      }, 900);
    } else {
      previewNote.textContent = personality.prompts[Math.min(previewState.charge - 1, personality.prompts.length - 1)];
      SB.animatePreviewPet(previewEl, false);
    }
  });

  saveDiyButton.addEventListener("click", function () {
    if (save.custom.length >= 12) {
      SB.showToast("DIY 收藏柜满啦（最多 12 只），先删除一只再保存吧。");
      return;
    }
    var name = currentDiyName();
    var unique = false;
    var id = "";
    while (!unique) {
      id = "diy-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 1e6).toString(36);
      unique = !save.custom.some(function (item) { return item.id === id; });
    }
    var pet = {
      id: id,
      name: name,
      species: draft.species,
      palette: draft.palette,
      personality: draft.personality,
      size: draft.size,
      rarity: "diy",
      createdAt: Date.now()
    };
    save.custom.push(pet);
    SB.persistSave();
    nameInput.value = "";
    previewTitle.textContent = currentDiyName();
    SB.refreshPetPicker();
    renderSaved();
    SB.showToast("✨ 已保存「" + name + "」到我的捏捏！去捏它试试吧。");
  });

  function renderSaved() {
    savedList.replaceChildren();
    savedCount.textContent = save.custom.length + " / 12";
    if (!save.custom.length) {
      var empty = document.createElement("p");
      empty.className = "saved-empty";
      empty.textContent = "还没有 DIY 捏捏。上面选好外形、性格和大小，点「保存我的捏捏」把它带回家吧！";
      savedList.appendChild(empty);
      return;
    }
    save.custom.forEach(function (pet) {
      var card = document.createElement("article");
      card.className = "saved-card rarity-diy";
      card.setAttribute("data-diy-id", pet.id);

      var avatar = document.createElement("div");
      avatar.className = "saved-avatar";
      avatar.innerHTML = SB.avatarHTML(pet, 0.4);

      var info = document.createElement("div");
      info.className = "saved-info";
      var tag = document.createElement("span");
      tag.className = "saved-tag";
      tag.textContent = "DIY · " + speciesLabel(pet.species);
      var title = document.createElement("h4");
      title.className = "saved-name";
      title.textContent = pet.name;
      var traits = document.createElement("p");
      traits.className = "saved-traits";
      traits.textContent = personalityLabel(pet.personality) + " · " + sizeLabel(pet.size);
      var actions = document.createElement("div");
      actions.className = "saved-actions";
      var play = document.createElement("button");
      play.type = "button";
      play.className = "mini-play-btn saved-play-btn";
      play.textContent = "去捏它";
      play.addEventListener("click", function () {
        playPet(pet);
      });
      var remove = document.createElement("button");
      remove.type = "button";
      remove.className = "mini-remove-btn saved-delete-btn";
      remove.textContent = "删除";
      remove.addEventListener("click", function () {
        if (SB.getActivePet().id === pet.id) {
          SB.loadPet(D.CLASSIC_PET);
        }
        save.custom = save.custom.filter(function (item) { return item.id !== pet.id; });
        SB.persistSave();
        SB.refreshPetPicker();
        renderSaved();
        SB.showToast("已删除「" + pet.name + "」。");
      });
      actions.appendChild(play);
      actions.appendChild(remove);
      info.appendChild(tag);
      info.appendChild(title);
      info.appendChild(traits);
      info.appendChild(actions);
      card.appendChild(avatar);
      card.appendChild(info);
      savedList.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------ *
   * Gacha
   * ------------------------------------------------------------------ */
  var drawButton = document.getElementById("gacha-draw-btn");
  var gachaMachine = document.getElementById("gacha-machine");
  var gachaResult = document.getElementById("gacha-result");
  var gachaEmpty = document.getElementById("gacha-empty");
  var gachaMessage = document.getElementById("gacha-message");
  var oddsBox = document.getElementById("gacha-odds");
  var machineTimer = null;

  function updateGachaState() {
    var broke = save.diamonds < 1;
    drawButton.classList.toggle("is-broke", broke);
    drawButton.setAttribute("aria-disabled", broke ? "true" : "false");
  }

  function renderOdds() {
    oddsBox.replaceChildren();
    D.RARITY_ORDER.forEach(function (key) {
      var info = D.RARITIES[key];
      var count = D.GACHA_POOL.filter(function (item) { return item.rarity === key; }).length;
      var chip = document.createElement("span");
      chip.className = "odds-chip rarity-" + key;
      var strong = document.createElement("strong");
      strong.textContent = info.zh + " " + info.label;
      var rate = document.createElement("span");
      rate.textContent = Math.round(info.rate * 100) + "% · " + count + " 只";
      chip.appendChild(strong);
      chip.appendChild(rate);
      oddsBox.appendChild(chip);
    });
  }

  function rollRarity() {
    var roll = Math.random();
    var cumulative = 0;
    for (var i = 0; i < D.RARITY_ORDER.length; i += 1) {
      var key = D.RARITY_ORDER[i];
      cumulative += D.RARITIES[key].rate;
      if (roll < cumulative) {
        return key;
      }
    }
    return "legendary";
  }

  function renderGachaResult(item, isNew, count) {
    var rarity = D.RARITIES[item.rarity];
    gachaEmpty.hidden = true;
    gachaResult.hidden = false;
    gachaResult.className = "gacha-result rarity-" + item.rarity + (isNew ? " is-new" : " is-duplicate");

    var burst = document.createElement("div");
    burst.className = "result-burst";
    burst.setAttribute("aria-hidden", "true");

    var rarityBadge = document.createElement("p");
    rarityBadge.className = "result-rarity";
    rarityBadge.textContent = rarity.zh + " · " + rarity.label.toUpperCase();

    var avatar = document.createElement("div");
    avatar.className = "result-avatar";
    avatar.innerHTML = SB.avatarHTML(item, 0.52);

    var name = document.createElement("h3");
    name.className = "result-name";
    name.textContent = item.name;

    var traits = document.createElement("p");
    traits.className = "result-traits";
    traits.textContent = speciesLabel(item.species) + " · " + personalityLabel(item.personality) + " · " + sizeLabel(item.size);

    var status = document.createElement("p");
    status.className = "result-status";
    status.textContent = isNew ? "NEW! 新图鉴已收录 ✨" : "重复获得 · 图鉴拥有 ×" + count + "，闪亮度 +1";

    gachaResult.replaceChildren(burst, rarityBadge, avatar, name, traits, status);
  }

  drawButton.addEventListener("click", function () {
    if (save.diamonds < 1) {
      var shortfall = D.BURSTS_PER_DIAMOND - save.burstProgress;
      gachaMessage.textContent = "💎 不够啦！去「捏捏」主界面再捏爆 " + shortfall + " 次，就能换到 1 颗钻石。";
      SB.showToast("💎 还差 " + shortfall + " 次爆开就能换 1 颗钻石啦！");
      return;
    }

    save.diamonds -= 1;
    save.drawnTotal += 1;

    var rarityKey = rollRarity();
    var pool = D.GACHA_POOL.filter(function (item) { return item.rarity === rarityKey; });
    var item = pool[Math.min(pool.length - 1, Math.floor(Math.random() * pool.length))];
    var count = (save.owned[item.id] || 0) + 1;
    var isNew = count === 1;
    save.owned[item.id] = count;

    SB.persistSave();
    SB.updateEconomyUI();
    SB.refreshPetPicker();
    updateGachaState();
    renderGachaResult(item, isNew, count);
    renderCollection();
    gachaMessage.textContent = isNew
      ? "🎉 抽到了 " + D.RARITIES[item.rarity].zh + " 级「" + item.name + "」！已花 1 💎，新图鉴已点亮。"
      : "🎉 抽到了 " + D.RARITIES[item.rarity].zh + " 级「" + item.name + "」！已花 1 💎，重复获得已累计为 ×" + count + "。";

    gachaMachine.classList.remove("is-shaking");
    void gachaMachine.offsetWidth;
    gachaMachine.classList.add("is-shaking");
    if (machineTimer !== null) {
      window.clearTimeout(machineTimer);
    }
    machineTimer = window.setTimeout(function () {
      gachaMachine.classList.remove("is-shaking");
      machineTimer = null;
    }, 760);
  });

  /* ------------------------------------------------------------------ *
   * Collection / dex
   * ------------------------------------------------------------------ */
  var collectionGrid = document.getElementById("collection-grid");
  var collectionCount = document.getElementById("collection-count");
  var collectionTotal = document.getElementById("collection-total");
  var collectionBadge = document.getElementById("collection-badge");
  var collectionRarities = document.getElementById("collection-rarities");

  function renderCollection() {
    collectionGrid.replaceChildren();
    var unlocked = 0;
    var tierOwned = {};
    var tierTotal = {};
    D.RARITY_ORDER.forEach(function (key) {
      tierOwned[key] = 0;
      tierTotal[key] = 0;
    });

    D.GACHA_POOL.forEach(function (item) {
      var count = save.owned[item.id] || 0;
      var isOwned = count > 0;
      if (isOwned) {
        unlocked += 1;
        tierOwned[item.rarity] += 1;
      }
      tierTotal[item.rarity] += 1;
      var rarity = D.RARITIES[item.rarity];

      var card = document.createElement("article");
      card.className = "dex-card rarity-" + item.rarity + (isOwned ? " is-owned" : " is-locked");
      card.setAttribute("data-dex-id", item.id);

      var top = document.createElement("div");
      top.className = "dex-top";
      var badge = document.createElement("span");
      badge.className = "rarity-badge rarity-" + item.rarity;
      badge.textContent = rarity.zh + " · " + rarity.label;
      var countTag = document.createElement("span");
      countTag.className = "dex-count";
      countTag.textContent = isOwned ? "×" + count : "未解锁";
      top.appendChild(badge);
      top.appendChild(countTag);

      var avatar = document.createElement("div");
      avatar.className = "dex-avatar";
      avatar.innerHTML = SB.avatarHTML(item, 0.36);
      if (!isOwned) {
        var qmark = document.createElement("span");
        qmark.className = "dex-qmark";
        qmark.setAttribute("aria-hidden", "true");
        qmark.textContent = "?";
        avatar.appendChild(qmark);
      }

      var name = document.createElement("h3");
      name.className = "dex-name";
      name.textContent = isOwned ? item.name : "???";
      var traits = document.createElement("p");
      traits.className = "dex-traits";
      traits.textContent = isOwned
        ? speciesLabel(item.species) + " · " + personalityLabel(item.personality)
        : "扭蛋解锁神秘身形";
      var foot = document.createElement("div");
      foot.className = "dex-foot";

      if (isOwned) {
        var sizeTag = document.createElement("span");
        sizeTag.className = "dex-size";
        sizeTag.textContent = sizeLabel(item.size);
        var play = document.createElement("button");
        play.type = "button";
        play.className = "mini-play-btn dex-play-btn";
        play.textContent = "去捏它";
        play.addEventListener("click", function () {
          playPet(item);
        });
        foot.appendChild(sizeTag);
        foot.appendChild(play);
      } else {
        var locked = document.createElement("span");
        locked.className = "dex-locked-label";
        locked.textContent = "🔒 Gacha draw to unlock";
        foot.appendChild(locked);
      }

      card.appendChild(top);
      card.appendChild(avatar);
      card.appendChild(name);
      card.appendChild(traits);
      card.appendChild(foot);
      collectionGrid.appendChild(card);
    });

    collectionCount.textContent = String(unlocked);
    collectionTotal.textContent = String(D.GACHA_POOL.length);
    collectionBadge.textContent = unlocked + "/" + D.GACHA_POOL.length;

    collectionRarities.replaceChildren();
    D.RARITY_ORDER.forEach(function (key) {
      var info = D.RARITIES[key];
      var chip = document.createElement("span");
      chip.className = "summary-rarity rarity-" + key;
      chip.textContent = info.zh + " " + info.label + " " + tierOwned[key] + "/" + tierTotal[key];
      collectionRarities.appendChild(chip);
    });
  }

  /* ------------------------------------------------------------------ *
   * Initial paint
   * ------------------------------------------------------------------ */
  renderDiyPreview(true);
  renderSaved();
  renderOdds();
  renderCollection();
  updateGachaState();
  switchTab("play");
})();
