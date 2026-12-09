const VocabularyQuiz = {
  create(groups, random = Math.random) {
    const questions = [];
    const meanings = new Map();
    for (const { weight, entries } of groups) {
      if (!Number.isFinite(weight) || weight <= 0 || !Array.isArray(entries)) continue;
      for (const entry of entries) {
        if (!Array.isArray(entry) || typeof entry[0] !== 'string' || typeof entry[1] !== 'string') continue;
        const [word, meaning] = entry;
        questions.push({ word, meaning, weight });
        meanings.set(word, meaning);
      }
    }

    const words = [...meanings.keys()];
    let remaining = [];
    let totalWeight = 0;
    return {
      next() {
        if (!questions.length) return null;
        if (!remaining.length) {
          remaining = [...questions];
          totalWeight = remaining.reduce((total, entry) => total + entry.weight, 0);
        }

        let draw = random() * totalWeight;
        let index = 0;
        while (index < remaining.length - 1 && draw >= remaining[index].weight) {
          draw -= remaining[index].weight;
          index++;
        }
        const { word, meaning, weight } = remaining[index];
        remaining[index] = remaining.at(-1);
        remaining.pop();
        totalWeight -= weight;

        const distractors = words.filter(candidate => candidate !== word);
        const choices = [word];
        while (choices.length < 4 && distractors.length) {
          const pick = Math.floor(random() * distractors.length);
          choices.push(distractors[pick]);
          distractors[pick] = distractors.at(-1);
          distractors.pop();
        }
        for (let i = choices.length - 1; i > 0; i--) {
          const j = Math.floor(random() * (i + 1));
          [choices[i], choices[j]] = [choices[j], choices[i]];
        }
        return { ja: meaning, ans: word, ch: choices, meanings };
      },
    };
  },
};
