// 数学A: 場合の数と確率
const qa_数学A_場合の数と確率_基礎 = [
  ["異なる \\(n\\) 個から \\(r\\) 個を選んで順に並べる方法は何通り?", "{}_nP_r=\\dfrac{n!}{(n-r)!}"],
  ["全部で \\(n\\) 個あり、同じものが \\(p,q,\\ldots\\) 個ずつあるとき、すべてを並べる方法は何通り?\nただし \\(p+q+\\cdots=n\\)", "\\dfrac{n!}{p!q!\\cdots}"],
  ["\\(m\\) 種類のものを、隣りが相異なるように \\(n\\) 個並べる方法は何通り?", "m(m-1)^{n-1}"],
  ["異なる \\(n\\) 人が円卓に座る方法は何通り?", "(n-1)!"],
  ["異なる \\(n\\) 個から、順序を考えずに \\(r\\) 個を選ぶ方法は何通り?", "{}_nC_r=\\dfrac{n!}{r!(n-r)!}"],
  ["{}_nS_k:n元集合のk分割の個数\n{}_{n+1}S_k =", "\n最後の1元が\n既存のk組へ + 単独で1組に\n= k{}_nS_k+{}_nS_{k-1}"],
  ["n枚の平面で\n空間を分割できる最大数は", "1 + 平面 + 2平面の交線 + 3平面の交点\n= \\displaystyle \\sum_{k=0}^3 {}_nC_k"],
  ["\\(n\\ge2,\\ 0\\le r\\le n\\) とする。\n円形に並んだ \\(n\\) 個のボールから、隣り合わない \\(r\\) 個を選ぶ方法は何通り？", "\\displaystyle\\begin{cases}\\dfrac n{n-r}\\binom{n-r}r & \\left(0\\le r\\le\\left\\lfloor\\dfrac n2\\right\\rfloor\\right)\\\\0 & \\left(r>\\left\\lfloor\\dfrac n2\\right\\rfloor\\right)\\end{cases}"],
  ["1\\le r\\le\\left\\lfloor\\dfrac n2\\right\\rfloor\\text{ とする}\n\\text{円形に並んだ }n\\text{ 個のものから}\n\\text{隣合わない }r\\text{ 個を選ぶ方法は}", "1番目を選ばない方法は \\space _{n-r}C_r\n全体は\\space\\dfrac{n}{n-r}·_{n-r}C_r"],
  ["方程式 \\(x_1+x_2+\\cdots+x_k=n\\) の非負整数解は何個?", "{}_{n+k-1}C_{k-1}"],
  ["事象 \\(A\\) が起こらない確率は?", "1-P(A)"],
  ["事象 \\(A\\) または \\(B\\) が起こる確率は?", "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)"],
  ["1回の試行で成功する確率が \\(p\\) の独立な試行を \\(n\\) 回行う\nちょうど \\(r\\) 回成功する確率は?", "{}_nC_r p^r(1-p)^{n-r}"],
  ["r\\le\\left\\lfloor\\dfrac{n+1}{2}\\right\\rfloor\\text{ とする}\n\\text{コインを }n\\text{ 回投げ }\n\\text{表が }r\\text{ 回、連続せずに出る確率は}", "\\dfrac{表が1回の後、裏表がr-1回}{全て}\n= \\dfrac{_{n-r+1}C_r}{2^n}"],
  ["\\(P(B)>0\\) のとき、条件付き確率 \\(P(A\\mid B)\\) は?", "P(A\\mid B)=\\dfrac{P(A\\cap B)}{P(B)}"],
];
