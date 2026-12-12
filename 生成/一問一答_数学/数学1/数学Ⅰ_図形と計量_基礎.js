// 数学Ⅰ: 図形と計量
const qa_数学Ⅰ_図形と計量_基礎 = [
  // 三角比
  ["\\sin(90^\\circ-\\theta)=\n\\cos(90^\\circ-\\theta)=", "\\cos\\theta\n\\sin\\theta"],
  ["\\sin(180^\\circ-\\theta)=\n\\cos(180^\\circ-\\theta)=", "\\sin\\theta\n-\\cos\\theta"],
  // 正弦定理と余弦定理
  ["正弦定理は？", "\\displaystyle\\frac a{\\sin A}=\\frac b{\\sin B}=\\frac c{\\sin C}=2R\nただし \\(R\\) は外接円の半径"],
  ["三角形 \\(ABC\\) で \\(A=30^\\circ,\\ a=4\\) のとき、\n外接円の半径 \\(R\\) を求めよ。", "正弦定理より \\(2R=\\dfrac a{\\sin A}=\\dfrac4{1/2}=8\\)。したがって \\(R=4\\)"],
  ["余弦定理: \\(a^2 =\\)", "b^2+c^2-2bc\\cos A"],
  ["余弦定理: \\(\\cos A =\\)", "\\displaystyle\\frac{b^2+c^2-a^2}{2bc}"],
  // 三角形の面積
  ["2辺 \\(a,b\\) とその間の角 \\(C\\)\n三角形の面積 \\(S=\\)", "\\frac{ab\\sin C}2"],
  ["三角形の3辺の長さ \\(a,b,c\\) 外接円の半径 \\(R\\)\n面積\\(S=\\)", "\\displaystyle\\frac{abc}{4R}"],
  ["三角形の3辺の長さ a,b,c\n外接円の半径 R\n面積 S=", "\n\\dfrac12 ab \\sin C = \\dfrac{abc}{4R}"],
  ["三角形の内接円の半径 \\(r\\) 半周長 \\(s\\)\n面積 \\(S=\\)", "rs"],
  ["三角形の3辺の長さ \\(a,b,c\\) 半周長 \\(s\\)\n面積 \\(S=\\)", "\\sqrt{s(s-a)(s-b)(s-c)}"],
  ["三角形ABC\n辺の長さc,a,b, 半周長s\n\\displaystyle \\sin\\frac A2=", "\\displaystyle \\sin^2\\frac A2=\\frac{1-\\cos A}{2}\n=\\dfrac{2bc-b^2-c^2+a^2}{4bc}\n=\\dfrac{(a+b-c)(a-b+c)}{4bc}\n=\\dfrac{(s-c)(s-b)}{bc}"],
];
