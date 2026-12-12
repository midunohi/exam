const fs = require('node:fs');
const path = require('node:path');

function readExamSettings(root) {
  const load = name => {
    const file = path.join(root,name+'.json');
    try { return JSON.parse(fs.readFileSync(file,'utf8')); }
    catch (error) { throw Error(file+' / '+error.message); }
  };
  const backgrounds = load('背景画像');
  for (const key of ['問題集']) {
    const names = backgrounds[key];
    if (!Array.isArray(names) || !names.length || new Set(names).size !== names.length ||
        names.some(n => typeof n !== 'string' || !n.trim() || /[\\/:"?#<>|*]/.test(n) || n.endsWith('.png'))) {
      throw Error('背景画像.json: ' + key + ' は拡張子なしの画像名で指定してください');
    }
  }
  const positive = n => Number.isSafeInteger(n) && n > 0;
  const nonnegative = n => Number.isFinite(n) && n >= 0;
  const data = load('学習報酬');
  const messages = data.報酬メッセージ;
  if (!Array.isArray(messages) || !messages.length || messages.some(m => typeof m !== 'string' || !m.trim()))
    throw Error('学習報酬.json: 報酬メッセージ');
  if (!positive(data.武器獲得周期)) throw Error('学習報酬.json: 武器獲得周期');
  const rewards = {};
  for (const id of ['一問一答_数学','一問一答_各科目','英語_単語例文']) {
    const r = data[id];
    if (!positive(r?.経験値) || !(r.武器抽選分母 === 0 || positive(r.武器抽選分母))) throw Error('学習報酬.json: '+id);
    rewards[id] = {exp:r.経験値, dropChance:r.武器抽選分母 ? 1/r.武器抽選分母 : null, dropEvery:data.武器獲得周期, rankWeights:[1]};
  }
  for (const [id,maxRank] of [['英語_速読4択',4],['フラッシュ暗算',5]]) {
    const pair = (key,valid) => {
      const a = data[id]?.[key];
      if (!Array.isArray(a) || a.length !== 2 || !a.every(valid)) throw Error('学習報酬.json: '+id+' / '+key);
      return a;
    };
    const [minExp,maxExp] = pair('経験値',positive);
    const [minDropChance,maxDropChance] = pair('武器獲得確率',v => nonnegative(v) && v<=1);
    const reward = {minExp,maxExp,minDropChance,maxDropChance};
    for (let i=2;i<=maxRank;i++) reward['rank'+i+'Weight'] = pair('ランク'+i,nonnegative);
    rewards[id] = reward;
  }
  return {backgrounds,rewards,messages};
}
module.exports = {readExamSettings};
