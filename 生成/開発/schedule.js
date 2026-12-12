const ExamViews = Object.create(null);

const ExamSchedule = (() => {
  const settings = JSON.parse(document.getElementById('exam-settings').textContent);
  const weights = Object.freeze(settings.scales);
  const defaults = new Map(settings.defaults.map(({ name, weight }) => [name, weight]));
  const sources = Object.freeze(settings.sources);
  // 旧形式で保存した出題量を初回変更までそのまま利用する。
  const legacy = {一問一答_数学:'fc_tex',一問一答_各科目:'fc_subjects',英語_単語例文:'fc_enExamples',
    英語_速読4択:'speed_reading',フラッシュ暗算:'flash_mental_math',英語_単語4択:'rpg_vocabulary'};

  function normalize(saved) {
    return Object.fromEntries(sources.map(({ id, label }) => {
      const rate = saved?.[id] ?? saved?.[legacy[id]];
      return [id, Number.isInteger(rate) && rate >= 0 && rate < weights.length ? rate : weights.indexOf(defaults.get(label) ?? 0)];
    }));
  }

  function draw(rates, random = Math.random) {
    const total = sources.reduce((sum, { id }) => sum + weights[rates[id]], 0);
    if (!total) return null;
    let point = random() * total;
    for (const { id } of sources) {
      point -= weights[rates[id]];
      if (point < 0) return id;
    }
    return null;
  }

  return { gameSettings:settings.gameSettings, sources, weights, normalize, draw, questionRates: settings.questionRates };
})();
