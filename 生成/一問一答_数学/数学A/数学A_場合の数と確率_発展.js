// 数学A: 場合の数と確率
const qa_数学A_場合の数と確率_発展 = [
  ["まず札1を\n場所2,\\dots,Nに無作為に置き\n札k(=2,\\dots,N)から順番に\n場所kが空いていれば場所kに\nそうでなければ\n場所1,\\dots,Nのうち\n空いている場所に無作為に置く\n札kを置くとき\n場所kが埋まっている確率P_kは", "P_2=\\dfrac1{N-1}\nP_k = P(札k-1で) + P(先に)\n=\\dfrac1{N-k+2}P_{k-1}+P_{k-1}\n=\\left(\\frac{N-k+3}{N-k+2}\\cdots\\frac N{N-1}\\right)\\frac1{N-1}\n=\\dfrac{N}{(N-1)(N-k+2)}"],
];
