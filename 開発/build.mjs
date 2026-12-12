import {fileURLToPath} from 'node:url';
import fs from 'node:fs';
import path from 'node:path';
import learning_sites from '../../../life/ライブラリ/共通ビルド/learning-sites.cjs';
import question_rates from '../../../life/ライブラリ/出題ライブラリ/question-rates.cjs';
import vm from 'node:vm';
import write_changed from '../../../life/ライブラリ/共通ビルド/write-changed.cjs';
import card_sources from '../../../life/ライブラリ/出題ライブラリ/card-sources.cjs';
import {addGame,addBackgrounds} from '../../../game/アプリ/学習ゲーム/開発/build.mjs';
import exam_settings from './exam-settings.cjs';
import mentalSource from '../../../study/問題集_数学/フラッシュ暗算/アプリ/開発/mental-source.cjs';

const { add, addTree, publish, versionEntry } = learning_sites;
const { readQuestionRates } = question_rates;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const drive = path.resolve(__dirname, '../../..');
const study = path.join(drive, 'study');
const library = path.join(drive, 'life/ライブラリ/出題ライブラリ/画面');
const appFolders = ['アプリ'];
const {writeChanged} = write_changed;
const {listCardSources,readCardSource} = card_sources;
const {readExamSettings} = exam_settings;
const examples = path.join(study, '問題集_各科目/英語_単語例文');
const speedReading = path.join(study, '問題集_各科目/英語_速読4択');
const mentalMathRoot = path.join(study, '問題集_数学/フラッシュ暗算');
const game = path.join(drive, 'game/アプリ/学習ゲーム');
const exam = path.join(drive, 'output/exam');
const examViews = [
  [examples, '英単語例文'],
  [speedReading, '英語速読4択'],
  [mentalMathRoot, 'フラッシュ暗算'],
];

function buildExam({ checkOnly = false } = {}) {
  const files = new Map();
  const questionRates = {};
  const gameSettings = addGame(files, questionRates);
  const {backgrounds,rewards,messages} = readExamSettings(exam);
  const settings = {...gameSettings, backgrounds:{...gameSettings.backgrounds,...backgrounds}, rewards,messages};
  addBackgrounds(files,settings.backgrounds);
  const formats = JSON.parse(fs.readFileSync(path.join(exam,'出題形式.json'),'utf8'));
  const extraViews = ['一問一答', ...examViews.map(([,name])=>name)]
    .map(name=>'  <script defer src="開発/views/'+name+'.view.js"></script>\n').join('');
  const entryTemplate = fs.readFileSync(path.join(game, '開発/index.html'), 'utf8');
  const anchor = '  <script defer src="開発/views/英語_単語4択.view.js"';
  if (!entryTemplate.includes(anchor)) throw Error('学習ゲームの英語_単語4択の読込位置を確認してください');
  const html = entryTemplate.replace(anchor, () => extraViews + anchor)
    .replaceAll('学習ゲーム', '大学受験 問題集').replace('<body data-mode="vocabulary">', '<body>');
  files.set('index.html', Buffer.from(html));
  add(files, path.join(__dirname,'favicon.png'), 'favicon.png');
  addTree(files, __dirname, '開発', ['.css', '.js']);
  addTree(files, library, '開発/lib', ['.css', '.js']);
  for (const [root, name] of examViews) {
    for (const suffix of ['.js', '.view.js']) {
      const file = name + suffix;
      add(files, path.join(root, 'アプリ/開発/views', file), '開発/views/' + file);
    }
  }
  addTree(files, examples, '英単語例文', ['.js'], appFolders);
  addTree(files, speedReading, '英語速読4択', ['.js'], appFolders);
  questionRates['英単語例文'] = readQuestionRates(path.join(examples, '出題量.json'));
  questionRates['英語速読4択'] = readQuestionRates(path.join(speedReading, '出題量.json'));
  for (const folder of ['一問一答_数学', '一問一答_各科目']) {
    const sources = listCardSources(path.join(study, folder), { splitWeights: true });
    const entries = sources.map(source => {
      const count = readCardSource(source).pairs.length;
      add(files, source.absolute, folder + '/' + source.relative + '.js');
      return { name: source.relative, weight: source.weight, count };
    });
    questionRates[folder] = entries;
  }


  // 例文と一問一答で単独版と同じ抽選処理を使う。
  const flash = '開発/lib/flashcard_core.js';
  files.set(flash, Buffer.concat([fs.readFileSync(path.join(library,'../rotation.js')), files.get(flash)]));
  const mentalMath = 'フラッシュ暗算/フラッシュ暗算.js';
  const source = path.join(mentalMathRoot, 'フラッシュ暗算.js');
  files.set(mentalMath, Buffer.from(mentalSource(mentalMathRoot)));
  const program = new vm.Script(files.get(mentalMath).toString('utf8') + '\nFlashMentalMath', { filename: source });
  const rules = program.runInNewContext({}, { timeout: 1000 });
  if (typeof rules.settingsForDifficulty !== 'function' || typeof rules.createQuestion !== 'function') {
    throw new Error('フラッシュ暗算の出題関数がありません。');
  }
  versionEntry(files, path.join(exam, '出題量.json'), ['一問一答_数学', '一問一答_各科目', '英単語例文', '英語速読4択', 'フラッシュ暗算', '英単語4択'], questionRates, formats, settings);
  publish(path.join(exam, '生成'), files, checkOnly);
  const entry = files.get('index.html').toString('utf8')
    .replace('<head>', '<head>\n  <base href="生成/">');
  const target = path.join(exam, 'index.html');
  if (!checkOnly) writeChanged(target, Buffer.from(entry));
  if (fs.readFileSync(target, 'utf8') !== entry) throw Error('生成不一致: ' + target);
}

export { buildExam };
