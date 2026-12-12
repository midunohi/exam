// 同倍率は最少回数から無作為に選び、倍率間は枚数×倍率に応じて進める。
function createCardRotation(key, random = Math.random, storage) {
  let state = {};
  try {
    storage ??= localStorage;
    state = JSON.parse(storage.getItem(key)) || {};
  } catch {}
  const counts = new Map(Array.isArray(state.counts) ? state.counts.filter(
    row => Array.isArray(row) && Number.isSafeInteger(row[1]) && row[1] >= 0
  ) : []);
  let signature = state.signature, turns = state.turns || {};
  let previous, groups;
  return function draw(pool, commit = true) {
    if (previous !== pool) {
      previous = pool;
      const buckets = new Map();
      for (const card of pool) {
        if (!(card.weight > 0 && Number.isFinite(card.weight))) continue;
        if (!buckets.has(card.weight)) buckets.set(card.weight, []);
        buckets.get(card.weight).push(card);
      }
      groups = [...buckets].map(([weight, items]) => ({weight, items, mass:weight * items.length}));
    }
    if (!groups.length) return null;
    const config = groups.map(g => g.weight + ':' + g.items.length).join(',');
    const current = config === signature ? turns : {};
    let chosen, earliest = Infinity;
    for (const group of groups) {
      const n = current[group.weight];
      const due = ((Number.isSafeInteger(n) && n >= 0 ? n : 0) + random()) / group.mass;
      if (due < earliest) { earliest = due; chosen = group; }
    }
    let min = Infinity, ties = 0, card;
    for (const item of chosen.items) {
      const value = counts.get(item.id) || 0;
      if (value < min) { min = value; ties = 0; }
      if (value === min && random() * ++ties < 1) card = item;
    }
    function record() {
      signature = config;
      turns = current;
      turns[chosen.weight] = (Number.isSafeInteger(turns[chosen.weight]) ? turns[chosen.weight] : 0) + 1;
      counts.set(card.id, min + 1);
      try { storage.setItem(key, JSON.stringify({signature, turns, counts:[...counts]})); } catch {}
    }
    if (typeof commit === 'function') commit(record);
    else if (commit) record();
    return card;
  };
}
(function (global) {
  "use strict";

  const loadedScripts = new Map();

  function resolveElement(target) {
    if (typeof target === "string") return global.document.querySelector(target);
    return target && target.nodeType === 1 ? target : null;
  }

  function normalizeFileEntries(files) {
    if (!Array.isArray(files)) return [];
    return files.map((entry) => {
      if (entry && typeof entry === "object") {
        const name = String(entry.name ?? entry[0] ?? "").trim();
        const weight = Number(entry.weight ?? entry[1]);
        return {
          name, count: entry.count,
          weight: Number.isFinite(weight) && weight > 0 ? weight : 0,
        };
      }
      return { name: String(entry ?? "").trim(), weight: 1 };
    }).filter((file) => file.name && file.weight > 0);
  }

  function injectScript(src) {
    if (loadedScripts.has(src)) return loadedScripts.get(src);
    const request = new Promise((resolve, reject) => {
      const script = global.document.createElement("script");
      script.src = typeof ExamAssets === 'undefined' ? src : ExamAssets.url(src);
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => {
        loadedScripts.delete(src);
        reject(new Error(`load failed: ${src}`));
      };
      global.document.head.appendChild(script);
    });
    loadedScripts.set(src, request);
    return request;
  }

  function readGlobal(name) {
    try {
      return (0, eval)(name);
    } catch (_error) {
      return undefined;
    }
  }

  function toVariableSuffix(value) {
    return String(value).replace(/[^A-Za-z0-9_$]/g, "_");
  }

  function create(options) {
    const config = options || {};
    const elements = Object.freeze({
      card: resolveElement(config.card || "#flashcard"),
      categoryLabel: resolveElement(config.categoryLabel || "#categoryLabel"),
      totalCount: resolveElement(config.totalCount || "#totalCount"),
    });

    if (!elements.card || !elements.categoryLabel) {
      throw new Error("FlashcardCore: required card controls are missing");
    }
    if (typeof config.getFiles !== "function" || typeof config.loadCategory !== "function"
        || typeof config.renderItem !== "function") {
      throw new Error("FlashcardCore: getFiles, loadCategory and renderItem are required");
    }

    const rewardSettings = config.reward || {};
    const rewards = global.RPGStudyRewards && typeof global.RPGStudyRewards.create === "function"
      ? global.RPGStudyRewards.create({
          slot: config.rewardSlot || "#rewardSlot",
          icon: config.rewardIcon || "📖",
          exp: Number(rewardSettings.exp) || 1,
          dropChance: rewardSettings.dropChance === null ? null : Number.isFinite(Number(rewardSettings.dropChance))
            ? Number(rewardSettings.dropChance)
            : 1 / 3,
          rankWeights: Array.isArray(rewardSettings.rankWeights)
            ? rewardSettings.rankWeights
            : [1],
          dropEvery: rewardSettings.dropEvery ?? 0,
        })
      : { award() {}, hide() {} };

    const state = {
      items: [],
      category: "--",
      currentFileIndex: -1,
      categoryPool: [],
      itemIndex: -1,
      revealStep: 0,
      rewarded: false,
      busy: false,
    };

    const helpers = Object.freeze({
      injectScript,
      normalizeFileEntries,
      readGlobal,
      toVariableSuffix,
    });

    function revealTotal(item) {
      const total = typeof config.getRevealTotal === "function"
        ? Number(config.getRevealTotal(item))
        : 1;
      return Number.isFinite(total) && total > 0 ? Math.floor(total) : 0;
    }

    function pickWeightedFileIndex(files, exceptIndex) {
      if (config.drawWithReplacement) {
        let remaining = Math.random() * files.reduce((sum, file) => sum + file.weight, 0);
        const index = files.findIndex(file => (remaining -= file.weight) < 0);
        return index === -1 ? files.length - 1 : index;
      }
      const poolIsInvalid = !state.categoryPool.length
        || state.categoryPool.some((index) => index < 0 || index >= files.length);
      if (poolIsInvalid) state.categoryPool = files.map((_file, index) => index);

      let candidates = state.categoryPool.map((index) => ({ file: files[index], index }));
      if (candidates.length > 1) {
        const withoutCurrent = candidates.filter(({ index }) => index !== exceptIndex);
        if (withoutCurrent.length) candidates = withoutCurrent;
      }

      const totalWeight = candidates.reduce((sum, item) => sum + item.file.weight, 0);
      let chosen = candidates[candidates.length - 1];
      if (totalWeight > 0) {
        let cursor = Math.random() * totalWeight;
        for (const candidate of candidates) {
          cursor -= candidate.file.weight;
          if (cursor < 0) {
            chosen = candidate;
            break;
          }
        }
      }
      state.categoryPool = state.categoryPool.filter((index) => index !== chosen.index);
      return chosen.index;
    }

    function setBusy(nextBusy) {
      state.busy = Boolean(nextBusy);
      elements.card.setAttribute("aria-busy", String(state.busy));
    }

    function updateMeta() {
      elements.categoryLabel.textContent = state.category;
      if (elements.totalCount) elements.totalCount.textContent = `全${state.items.length}問`;
    }

    async function renderCurrent() {
      const item = state.items[state.itemIndex];
      if (!item) {
        if (typeof config.renderEmpty === "function") config.renderEmpty({ elements, state });
        updateMeta();
        return;
      }
      await config.renderItem({
        elements,
        item,
        itemIndex: state.itemIndex,
        revealStep: state.revealStep,
        revealTotal: revealTotal(item),
        state,
      });
      updateMeta();
    }

    function normalizeCategoryResult(result, fallbackName) {
      if (Array.isArray(result)) return { category: fallbackName, items: result };
      return {
        category: String(result?.category || fallbackName || "--"),
        items: Array.isArray(result?.items) ? result.items : [],
      };
    }

    async function resolveCategory(name) {
      try {
        const result = normalizeCategoryResult(await config.loadCategory(name, helpers), name);
        if (!result.items.length) throw new Error(`${name} にカードがありません`);
        return result;
      } catch (error) {
        if (typeof config.getFallback !== "function") throw error;
        const fallback = normalizeCategoryResult(
          await config.getFallback(error, { name, helpers }),
          "stub"
        );
        if (!fallback.items.length) throw error;
        return fallback;
      }
    }

    const deck = document.body.dataset.source || 'examples';
    const prefix = typeof MIX_ID === 'undefined' ? 'exam' : (parent === window ? 'single' : 'mixed');
    const rotate = createCardRotation(prefix + '-' + deck + '-rotation-v1');
    let allCards, observer;
    // 非表示フレームの先読みでは回数を増やさない。
    function whenShown(record) {
      observer?.disconnect();
      if (parent === window) return record();
      const watch = new IntersectionObserver(entries => {
        if (observer !== watch || !entries.some(e => e.isIntersecting)) return;
        watch.disconnect();
        record();
      });
      observer = watch;
      watch.observe(elements.card);
    }

    async function loadRandomCategory(exceptIndex = state.currentFileIndex) {
      rewards.hide();
      if (typeof config.renderLoading === "function") config.renderLoading({ elements, state });

      const files = normalizeFileEntries(await config.getFiles(helpers));
      let selected, saveDraw;
      if (files.length && files.every(file => Number.isInteger(file.count) && file.count > 0)) {
        allCards ??= files.flatMap((file, fileIndex) => Array.from({length:file.count}, (_,index) => ({
          id:file.name + ':' + index, weight:file.weight / file.count, fileIndex, index
        })));
        selected = rotate(allCards, record => { saveDraw = record; });
      }
      const selectedIndex = selected ? selected.fileIndex : files.length ? pickWeightedFileIndex(files, exceptIndex) : -1;
      const selectedName = selectedIndex >= 0 ? files[selectedIndex].name : "stub";
      const result = await resolveCategory(selectedName);

      state.items = result.items;
      state.category = result.category;
      state.currentFileIndex = selectedIndex;
      state.revealStep = 0;
      state.rewarded = false;
      if (selected && state.items.length === files[selectedIndex].count) {
        state.itemIndex = selected.index;
      } else {
        const choices = state.items.map((_,index) => ({id:selectedName + ':' + index, weight:1, index}));
        state.itemIndex = rotate(choices, record => { saveDraw = record; }).index;
      }
      await renderCurrent();
      whenShown(saveDraw);
    }

    async function finishCard() {
      await loadRandomCategory();
      config.onComplete?.();
    }

    async function advance() {
      const item = state.items[state.itemIndex];
      if (!item) return;
      const total = revealTotal(item);

      if (total === 0) {
        if (!state.rewarded) {
          rewards.award();
          state.rewarded = true;
          updateMeta();
          return;
        }
        await finishCard();
        return;
      }

      if (state.revealStep < total) {
        state.revealStep += 1;
        await renderCurrent();
        if (state.revealStep >= total && !state.rewarded) {
          rewards.award();
          state.rewarded = true;
        }
        return;
      }

      await finishCard();
    }

    async function runBusy(action) {
      if (state.busy) return;
      setBusy(true);
      try {
        await action();
      } catch (error) {
        console.error(error);
      } finally {
        setBusy(false);
      }
    }

    global.document.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)
          || event.target.closest("button, a, input, select, textarea, summary, [contenteditable]")) return;
      runBusy(advance);
    });
    global.addEventListener("keydown", (event) => {
      if (event.code !== "Space" && event.code !== "Enter") return;
      if (event.target instanceof Element
          && event.target.closest("button, a, input, select, textarea, [contenteditable='true']")) return;
      event.preventDefault();
      runBusy(advance);
    }, { passive: false });

    const controller = Object.freeze({
      start: () => runBusy(() => loadRandomCategory(-1)),
      advance: () => runBusy(advance),
      getState: () => ({ ...state, items: state.items.slice() }),
    });

    if (config.autoStart !== false) controller.start();
    return controller;
  }

  global.FlashcardCore = Object.freeze({
    create,
    injectScript,
    normalizeFileEntries,
    readGlobal,
    toVariableSuffix,
  });
})(window);
