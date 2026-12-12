// 数学C: ベクトル
const qa_数学C_ベクトル_標準 = [
  ["平行四辺形ABCD\nAC^2+BD^2 =", "|\\overrightarrow{AB}+\\overrightarrow{AD}|^2+|-\\overrightarrow{AB}+\\overrightarrow{AD}|^2\n=2AB^2+2AD^2"],
  ["△ABC,BCの中点M\nAB^2+AC^2 =", "|\\overrightarrow{AM}+\\overrightarrow{MB}|^2+|\\overrightarrow{AM}-\\overrightarrow{MB}|^2\n=2AM^2+2BM^2"],
  ["平面上で\nOA=OB=OC=1\\space\nのとき\nAB^2+BC^2+CA^2\\leqq9\\space\nを証明", "|\\vec A+\\vec B+\\vec C|^2 \n= 3 + 2(\\vec A·\\vec B + \\vec B·\\vec C + \\vec C·\\vec A)\nより\n|\\vec A-\\vec B|^2+|\\vec B-\\vec C|^2+|\\vec C-\\vec A|^2\n= 9-|\\vec A+\\vec B+\\vec C|^2\\leqq9\n"],
  ["点 \\(P(2,0)\\) から直線 \\(\\boldsymbol{x}=(1,0)+t(1,1)\\) に下ろした垂線の\n足と距離を求めよ。", "足を \\(Q=(1+t,t)\\) とすると \\((P-Q)\\cdot(1,1)=1-2t=0\\) より \\(t=\\dfrac12\\)。\nしたがって \\(Q=(\\dfrac32,\\dfrac12)\\)、距離は \\(\\dfrac1{\\sqrt2}\\)"],
  ["\\(\\vec a=(2,1),\\vec b=(-1,3)\\) を2辺とする三角形の面積を求めよ。", "平行四辺形の符号付き面積は \\(2\\cdot3-1\\cdot(-1)=7\\)。\nよって三角形の面積は \\(\\dfrac72\\)"],
  ["O(0,0,0), A(1,2,0),\nB(2,0,1), C(0,1,2)\n四面体 OABC の体積は", "\\frac16 |(\\overrightarrow{OA}\\times\\overrightarrow{OB})\\cdot\\overrightarrow{OC}|\n=\\frac16 |(2,-1,-4)\\cdot(0,1,2)| = \\frac32"],
  ["原点O,\nA(1,0,t), B(0,1,t), C(1,1,t+1)\nが同一平面上にあるとき\\space t=", "(\\overrightarrow{OA}\\times\\overrightarrow{OB})·\\overrightarrow{OC}\n=(-t,-t,1)\\cdot(1,1,t+1)\n=-t+1=0\n答え\\space 1"],
  ["位置ベクトルが \\(\\vec p=\\dfrac{\\vec a+2\\vec b}3\\) である点 \\(P\\) は\n線分 \\(AB\\) をどの比に内分するか。", "\\(\\vec p=\\dfrac13\\vec a+\\dfrac23\\vec b\\) なので、\\(A\\) から \\(B\\) へ \\(2/3\\) 進んだ点である。\nよって \\(AP:PB=2:1\\)"],
  ["三角形ABCの内心をIとする\n\\overrightarrow{OI}=", " AB,BC,CA の長さを c,a,b とおく\n\\displaystyle \\frac{a\\overrightarrow{OA}+b\\overrightarrow{OB}+c\\overrightarrow{OC}}{a+b+c}"],
  ["x^2+y^2+z^2+2x-2z=0\nの原点における接平面は", "球の中心は\\space(-1,0,1)\n接平面の法線ベクトルは\\space(1,0,-1)\n\\therefore x-z=0"],
];
