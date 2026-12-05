// フラッシュ暗算の出題原本。難易度、数字列と4択を生成する。
const FlashMentalMath = (() => {
  const difficultyConfig = Object.freeze({
    minLevel: 0,
    levelsPerDigit: 20,
    maxDigits: 6,
    defaultLevel: 10,
    startCount: 3,
    countUpEvery: 5,
    intervalStepMs: 25,
    // 桁が上がるたびに個数を戻し、表示時間も長くして急な難化を防ぐ。
    baseIntervalMsByDigits: Object.freeze([1000, 1100, 1200, 1300, 1400, 1500]),
  });

  const maxDifficultyLevel = difficultyConfig.levelsPerDigit * difficultyConfig.maxDigits - 1;
  const clamp = (value,min,max) => Math.max(min,Math.min(max,value));
  function settingsForDifficulty(level){
    const safeLevel=Math.round(clamp(Number(level)||0,difficultyConfig.minLevel,maxDifficultyLevel));
    const digits=Math.floor(safeLevel/difficultyConfig.levelsPerDigit)+1;
    const phase=safeLevel%difficultyConfig.levelsPerDigit;
    const count=difficultyConfig.startCount+Math.floor(phase/difficultyConfig.countUpEvery);
    const speedPhase=phase%difficultyConfig.countUpEvery;
    const intervalMs=difficultyConfig.baseIntervalMsByDigits[digits-1]
      - speedPhase*difficultyConfig.intervalStepMs;
    return {level:safeLevel,count,digits,intervalMs};
  }


  const rangeForDigits=(d)=>{
    d=Math.max(1,Math.min(difficultyConfig.maxDigits,Number(d)||1));
    return d===1 ? [1,9] : [10**(d-1), 10**d-1];
  };


  function makeChoices(correct, randomInt, shuffle){
    const deltas=[-5,-4,-3,-2,-1,1,2,3,4,5];
    const picks=new Set([correct]);
    while(picks.size<4){
      const delta=deltas[randomInt(0,deltas.length-1)];
      const candidate=correct+delta;
      if(candidate>=0) picks.add(candidate);
    }
    return shuffle(Array.from(picks));
  }


  function createQuestion(level, {randomInt, shuffle}) {
    const {count:k,digits}=settingsForDifficulty(level);
    const [lo,hi]=rangeForDigits(digits);
    const seq=[];
    for(let idx=0; idx<k; idx++){
      let next = randomInt(lo, hi);
      while(seq.length>0 && next===seq[seq.length-1]){
        next = randomInt(lo, hi);
      }
      seq.push(next);
    }
    const sum=seq.reduce((a,b)=>a+b,0);
    return {seq,sum,choices:makeChoices(sum,randomInt,shuffle)};
  }
  return Object.freeze({difficultyConfig,maxDifficultyLevel,settingsForDifficulty,createQuestion});
})();
