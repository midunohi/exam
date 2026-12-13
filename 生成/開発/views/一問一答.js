    (() => {
      "use strict";

      const fallbackProblems = [
        ["\\(x^2\\) の微分は？", "\\(2x\\)"],
        ["\\(\\int_0^1 x\\,dx\\) は？", "\\(\\frac{1}{2}\\)"],
        ["\\(\\sin^2 x + \\cos^2 x\\) は？", "\\(1\\)"],
      ];
      const question = document.getElementById("problemQuestion");
      const answer = document.getElementById("problemAnswer");

      function normalizeNewlines(value) {
        return String(value ?? "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
      }

      function hasDelimitedMath(value) {
        const source = normalizeNewlines(value);
        return [
          /\\\([\s\S]*?\\\)/,
          /\\\[[\s\S]*?\\\]/,
          /\$\$[\s\S]*?\$\$/,
          /(^|[^\\$])\$(?!\$)(?:\\.|[^$\n])+\$(?!\$)/
        ].some((pattern) => pattern.test(source));
      }

      function toMathJaxSource(value, implicitMath) {
        const source = normalizeNewlines(value);
        if (!source.trim()) return "\\(\\vphantom{x}\\)";
        return !implicitMath || hasDelimitedMath(source) ? source : `\\(${source}\\)`;
      }

      function setMathJaxContent(element, value, implicitMath) {
        element.replaceChildren();
        normalizeNewlines(value).split("\n").forEach((sourceLine) => {
          const line = document.createElement("div");
          line.className = "tex-card-line";
          line.textContent = sourceLine
            ? toMathJaxSource(sourceLine, implicitMath)
            : "\\(\\vphantom{x}\\)";
          element.append(line);
        });
      }

      function setCardText(questionValue, answerValue, typesetMath = false, implicitMath = true) {
        if (window.MathJax?.typesetClear) {
          window.MathJax.typesetClear([question, answer]);
        }
        if (typesetMath) {
          setMathJaxContent(question, questionValue, implicitMath);
          setMathJaxContent(answer, answerValue, implicitMath);
          return;
        }
        question.textContent = normalizeNewlines(questionValue);
        answer.textContent = normalizeNewlines(answerValue);
      }

      const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

      async function waitForMathJax(maxMs = 5000) {
        const startedAt = performance.now();
        while (performance.now() - startedAt < maxMs) {
          if (window.MathJax?.typesetPromise && window.MathJax?.startup?.promise) {
            await window.MathJax.startup.promise;
            return window.MathJax;
          }
          await delay(25);
        }
        return null;
      }

      async function typeset(elements) {
        const mathJax = await waitForMathJax();
        if (!mathJax) return;
        await mathJax.typesetPromise(elements);
      }

      const source = document.body.dataset.source;
      const entries = JSON.parse(document.getElementById('question-rates').textContent);
      const categories = new Map(entries.map(entry => [entry.name, entry.items]));
      let questionLayoutKey;
      FlashcardCore.create({
        onComplete: ExamView.complete,
        rewardIcon: "📖",
        reward: window.RPGStudyRewards?.config.reward,
        drawWithReplacement: true,
        getFiles() { return entries; },
        async loadCategory(name) {
          const items = categories.get(name);
          if (!items?.length) throw new Error(source + '/' + name + ' にカードがありません');
          return { category: name, items };
        },
        getFallback(error) {
          console.warn(error);
          return { category: "stub", items: fallbackProblems };
        },
        getRevealTotal: () => 1,
        renderLoading() {
          setCardText("loading…", "");
          answer.classList.add("is-hidden");
        },
        renderEmpty() {
          setCardText("…", "");
          answer.classList.add("is-hidden");
        },
        async renderItem({ item, revealStep, state }) {
          // 英文は通常の文章として扱い、区切りのある数式だけを描画する。
          setCardText(item?.[0], item?.[1], true, !String(state.category).startsWith("英語/"));
          answer.classList.toggle("is-hidden", revealStep < 1);
          await typeset([question, answer]);
          if (revealStep === 0) questionLayoutKey = {};
          ExamView.fitQuestion(document.getElementById("flashcard"), questionLayoutKey, ".tex-card-content");
        },
      });
    })();
