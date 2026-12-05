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
  // 起動時に一度だけ選び、英単語4択を除く出題画面で共用する。
  const backgrounds = [
    'ダンジョン_洞窟_祭壇.png',
    'ダンジョン_洞窟.png',
    'フィールド_草原_夜.png',
    '廃墟_遺跡_川.png',
  ];
  const background = backgrounds[Math.floor(Math.random() * backgrounds.length)];
  const backgroundUrl = new URL(`img/フラッシュカード背景/${background}`, document.baseURI).href;
  const statusBackgrounds = ['初期村_広場_昼.png', '街_農場_夜.png'];
  const statusBackground = statusBackgrounds[Math.floor(Math.random() * statusBackgrounds.length)];
  const statusBackgroundUrl = new URL(`img/ステータス·設定背景/${statusBackground}`, document.baseURI).href;
  const battleBackgroundUrl = new URL('img/RPG戦闘背景/bg_rpg_field.png', document.baseURI).href;
  const frames = new Map();
  const base = new URL('開発/', document.baseURI).href.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
  let saved;
  try { saved = JSON.parse(localStorage.getItem(storageKey)); } catch {}
  const rates = normalize(saved, vocabularyOnly);
  if (vocabularyOnly) for (const id of Object.keys(rates)) {
    if (id !== 'rpg_vocabulary') rates[id] = 0;
  }
  let current = draw(rates);
  let characterOpen = false;

  function notify(frame, visible) {
    frame.contentWindow.postMessage({ type: 'exam-visibility', visible }, '*');
  }

  function mount(id, label, container) {
    const frame = document.createElement('iframe');
    frame.title = label;
    frame.hidden = true;
    frame.addEventListener('load', () => {
      notify(frame, !frame.hidden);
      if (id === 'rpg_status') {
        frame.contentWindow.postMessage({ type: 'exam-rate-options', sources, weights, rates, canReset: !vocabularyOnly }, '*');
      }
    });
    frame.srcdoc = ExamViews[id].replace('<head>', () => '<head><base href="' + base + '">');
    const imageUrl = id === 'rpg_status' ? statusBackgroundUrl
      : id === 'rpg_vocabulary' ? battleBackgroundUrl : backgroundUrl;
    // iframe の透過に依存せず、起動時に選んだ画像を直接指定する。
    frame.srcdoc = frame.srcdoc.replace('</head>', () =>
      `<style>html{background:#101d30!important}body{background:#101d30 url("${imageUrl}") center/cover no-repeat fixed!important}</style></head>`);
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
    questions.hidden = characterOpen;
    characterPanel.hidden = !characterOpen;
    characterButton.setAttribute('aria-expanded', String(characterOpen));
    get('heading').textContent = characterOpen ? 'ステータス·設定' : title;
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

  function showQuestions() {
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
    if (characterOpen) closeCharacter();
    else {
      characterOpen = true;
      render();
    }
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeCharacter();
  });
  window.addEventListener('message', (event) => {
    if (event.source === frames.get('rpg_status')?.contentWindow) {
      const data = event.data;
      if (data?.type === 'exam-rate-reset' && !vocabularyOnly) {
        Object.assign(rates, normalize());
        try { localStorage.removeItem(storageKey); } catch {}
        event.source.postMessage({ type: 'exam-rate-options', sources, weights, rates, canReset: true }, '*');
      }
      if (data?.type === 'exam-escape') closeCharacter();
      if (data?.type === 'exam-rate-change' && Object.hasOwn(rates, data.id)
          && Number.isInteger(data.level) && data.level >= 0 && data.level < weights.length) {
        rates[data.id] = data.level;
        try { localStorage.setItem(storageKey, JSON.stringify(rates)); } catch {}
      }
      return;
    }
    if (event.data?.type !== 'exam-complete' || event.source !== frames.get(current)?.contentWindow) return;
    current = draw(rates);
    render();
  });
  render();
})();
