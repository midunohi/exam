(() => {
  const { weights, normalize, draw } = ExamSchedule;
  const vocabularyOnly = document.body.dataset.mode === 'vocabulary';
  const sources = vocabularyOnly ? ExamSchedule.sources.filter(({ id }) => id === 'rpg_vocabulary') : ExamSchedule.sources;
  const title = document.title;
  const storageKey = vocabularyOnly ? 'game-vocabulary-rates-v1' : 'exam-mixed-rates-v1';
  const get = (id) => document.getElementById(id);
  const questions = get('questions');
  const characterPanel = get('characterPanel');
  const questionsButton = get('questionsButton');
  const characterButton = get('characterButton');
  const rateButton = get('rateButton');
  const ratePanel = get('ratePanel');
  const rateBackdrop = get('rateBackdrop');
  // 起動時に一度だけ選び、英単語4択を除く出題画面で共用する。
  const backgrounds = [
    'ダンジョン_洞窟_祭壇.png',
    'ダンジョン_洞窟.png',
    'フィールド_草原_夜.png',
    '廃墟_遺跡_川.png',
  ];
  const background = backgrounds[Math.floor(Math.random() * backgrounds.length)];
  const backgroundUrl = ExamAssets.url('背景画像/png/' + background);
  const statusBackgrounds = ['初期村_広場_昼_ステータス.png', '街_農場_夜.png'];
  const statusBackground = statusBackgrounds[Math.floor(Math.random() * statusBackgrounds.length)];
  const statusBackgroundUrl = ExamAssets.url('背景画像/png/' + statusBackground);
  const battleBackgroundUrl = ExamAssets.url('背景画像/png/戦闘_森の小道_夜.png');
  const frames = new Map();
  const base = new URL('開発/', document.baseURI).href;
  const escapeAttribute = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
  const frameAssets = '<base href="' + escapeAttribute(base) + '">'
    + (ExamAssets.version ? '<meta name="exam-asset-version" content="' + escapeAttribute(ExamAssets.version) + '">' : '')
    + '<script src="' + escapeAttribute(ExamAssets.url('exam-assets.js', base)) + '"><\/script>';
  let saved;
  try { saved = JSON.parse(localStorage.getItem(storageKey)); } catch {}
  const rates = normalize(saved, vocabularyOnly);
  if (vocabularyOnly) for (const id of Object.keys(rates)) {
    if (id !== 'rpg_vocabulary') rates[id] = 0;
  }
  let current = draw(rates);
  let characterOpen = false;

  function notify(frame, visible) {
    frame.contentWindow.postMessage({ type: 'exam-visibility', visible: visible && ratePanel.hidden }, '*');
  }

  function mount(id, label, container) {
    const frame = document.createElement('iframe');
    frame.title = label;
    frame.hidden = true;
    frame.addEventListener('load', () => {
      notify(frame, !frame.hidden);
      if (id === 'rpg_status' && vocabularyOnly) {
        frame.contentWindow.postMessage({ type: 'exam-rate-options', sources, weights, rates, canReset: !vocabularyOnly }, '*');
      }
    });
    frame.srcdoc = ExamViews[id]
      .replace(/\b(src|href)="([^":#]+)"/g, (attribute, name, value) =>
        name + '="' + escapeAttribute(ExamAssets.url(value, base)) + '"')
      .replace('<head>', () => '<head>' + frameAssets);
    const imageUrl = id === 'rpg_status' ? statusBackgroundUrl
      : id === 'rpg_vocabulary' ? battleBackgroundUrl : backgroundUrl;
    const imageFit = id === 'rpg_vocabulary' ? 'contain' : 'cover';
    // iframe の透過に依存せず、起動時に選んだ画像を直接指定する。
    frame.srcdoc = frame.srcdoc.replace('</head>', () =>
      `<style>html{background:#101d30!important}body{background:#101d30 url("${imageUrl}") center/${imageFit} no-repeat fixed!important}</style></head>`);
    if (id === 'rpg_status' && !vocabularyOnly) {
      frame.srcdoc = frame.srcdoc.replace('</head>', '<style>.statusTabs{display:none}</style></head>');
    }
    frames.set(id, frame);
    container.append(frame);
  }

  function render() {
    const source = sources.find(({ id }) => id === current);
    if (source && !frames.has(current)) mount(current, source.label, questions);
    if (characterOpen && !frames.has('rpg_status')) {
      mount('rpg_status', 'キャラ画面', characterPanel);
    }

    document.body.style.backgroundImage = `url("${characterOpen ? statusBackgroundUrl : current === 'rpg_vocabulary' ? battleBackgroundUrl : backgroundUrl}")`;
    document.body.style.backgroundSize = !characterOpen && current === 'rpg_vocabulary' ? 'contain' : 'cover';
    questions.hidden = characterOpen;
    characterPanel.hidden = !characterOpen;
    characterButton.setAttribute('aria-expanded', String(characterOpen));
    get('heading').textContent = characterOpen ? (vocabularyOnly ? 'ステータス·設定' : 'ステータス') : title;
    get('empty').hidden = current !== null;

    const active = characterOpen ? 'rpg_status' : current;
    for (const [id, frame] of frames) {
      const visible = id === active;
      if (frame.hidden === visible) {
        frame.hidden = !visible;
        notify(frame, visible);
      }
    }
  }

  function setRatePanel(open) {
    if (ratePanel.hidden === !open) return;
    ratePanel.hidden = rateBackdrop.hidden = !open;
    rateButton.setAttribute('aria-expanded', String(open));
    const frame = frames.get(characterOpen ? 'rpg_status' : current);
    if (frame) notify(frame, true);
  }

  function closeRates() {
    setRatePanel(false);
    rateButton.focus();
  }

  function saveRate(id, level) {
    rates[id] = level;
    try { localStorage.setItem(storageKey, JSON.stringify(rates)); } catch {}
    if (!vocabularyOnly && current === null) {
      current = draw(rates);
      render();
    }
  }

  if (!vocabularyOnly) {
    const fields = sources.map(({ id, label }, index) => RateMenu.create({
      label, index, weights, level: rates[id],
      onOpen() {
        characterOpen = false;
        current = id;
        render();
      },
      onChange: level => saveRate(id, level),
    }));
    get('examRates').append(...fields.map(({ item }) => item));
    rateButton.addEventListener('click', () => setRatePanel(ratePanel.hidden));
    rateBackdrop.addEventListener('click', closeRates);
    get('resetExamRates').addEventListener('click', () => {
      Object.assign(rates, normalize());
      try { localStorage.removeItem(storageKey); } catch {}
      fields.forEach(({ update }, index) => update(rates[sources[index].id]));
      if (current === null) {
        current = draw(rates);
        render();
      }
    });
  }

  function showQuestions() {
    setRatePanel(false);
    characterOpen = false;
    if (current === null) current = draw(rates);
    render();
  }

  function closeCharacter() {
    if (!characterOpen) return;
    showQuestions();
    characterButton.focus();
  }

  questionsButton.addEventListener('click', showQuestions);
  characterButton.addEventListener('click', () => {
    setRatePanel(false);
    if (characterOpen) closeCharacter();
    else {
      characterOpen = true;
      render();
    }
  });
  window.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (ratePanel.hidden) closeCharacter();
    else closeRates();
  });
  window.addEventListener('message', (event) => {
    if (event.source === frames.get('rpg_status')?.contentWindow) {
      const data = event.data;
      if (data?.type === 'exam-escape') closeCharacter();
      if (vocabularyOnly && data?.type === 'exam-rate-change' && data.id === 'rpg_vocabulary'
          && Number.isInteger(data.level) && data.level >= 0 && data.level < weights.length) {
        saveRate(data.id, data.level);
      }
      return;
    }
    if (event.data?.type !== 'exam-complete' || event.source !== frames.get(current)?.contentWindow) return;
    current = draw(rates);
    render();
  });
  render();
})();
