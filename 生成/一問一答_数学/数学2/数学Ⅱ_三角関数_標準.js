// 数学Ⅱ: 三角関数
const qa_数学Ⅱ_三角関数_標準 = [
  ["1+\\tan^2 x =", "\\frac{\\cos^2 x+\\sin^2 x}{\\cos^2 x}=\\frac1{\\cos^2 x}"],
  ["\\tan(\\alpha+\\beta)=", "\\dfrac{\\sin\\alpha\\cos\\beta+\\cos\\alpha\\sin\\beta}{\\cos\\alpha\\cos\\beta-\\sin\\alpha\\sin\\beta}=\\dfrac{\\tan\\alpha+\\tan\\beta}{1-\\tan\\alpha\\tan\\beta}"],
  ["\\displaystyle\\tan^2\\dfrac\\theta2", "\\displaystyle=\\dfrac{\\sin^2\\frac\\theta2}{\\cos^2\\frac\\theta2}=\\dfrac{\\frac{1-\\cos\\theta}2}{\\frac{1+\\cos\\theta}2}=\\dfrac{1-\\cos\\theta}{1+\\cos\\theta}"],
  ["\\(\\displaystyle\\sin\\frac{\\pi}{12}\\) を求めよ。", "\\displaystyle\\sin\\left(\\frac\\pi4-\\frac\\pi6\\right)=\\frac{\\sqrt2}2\\frac{\\sqrt3}2-\\frac{\\sqrt2}2\\frac12=\\frac{\\sqrt6-\\sqrt2}{4}"],
  ["\\displaystyle\\tan\\frac{\\pi}{12}=", "\\displaystyle\\tan\\left(\\frac\\pi4-\\frac\\pi6\\right)=\\frac{1-1/\\sqrt3}{1+1/\\sqrt3}=2-\\sqrt3\nまたは\n\\sqrt{\\frac{1-\\cos\\frac{\\pi}{6}}{1+\\cos\\frac{\\pi}{6}}}=\\sqrt{\\frac{2-\\sqrt3}{2+\\sqrt3}}=2-\\sqrt3"],
  ["\\tan\\dfrac{\\pi}{12} =", "\\sqrt{\\frac{1-\\cos\\frac{\\pi}{6}}{1+\\cos\\frac{\\pi}{6}}}=\\sqrt{\\frac{2-\\sqrt3}{2+\\sqrt3}}=2-\\sqrt3"],
  ["\\(\\displaystyle\\sin\\frac{\\pi}{8}\\) を求めよ。", "\\(\\displaystyle\\cos\\frac\\pi4=1-2\\sin^2\\frac\\pi8\\) より\n\\displaystyle\\sin\\frac\\pi8=\\sqrt{\\frac{1-1/\\sqrt2}{2}}=\\frac{\\sqrt{2-\\sqrt2}}2"],
  ["\\displaystyle\\cos\\frac{\\pi}{8}=", "\\displaystyle\\sqrt{\\frac{1+\\cos(\\pi/4)}2}=\\frac{\\sqrt{2+\\sqrt2}}2"],
  ["0\\le x<2\\pi\n\\sin x\\cos x=\\dfrac14\nx=", "\\sin2x=\\dfrac12\n\\therefore 2x≡\\dfrac\\pi6,\\dfrac{5\\pi}6\\pmod{2\\pi}\n答え:\\dfrac\\pi{12},\\dfrac{5\\pi}{12},\\dfrac{13\\pi}{12},\\dfrac{17\\pi}{12}"],
  ["0\\le x<2\\pi\n\\cos2x=\\sin x", "1-2\\sin^2x=\\sin x\n\\therefore (2\\sin x-1)(\\sin x+1)=0\n答え:x=\\dfrac\\pi6,\\dfrac{5\\pi}6,\\dfrac{3\\pi}2"],
  ["4x^3-3x=\\dfrac12", "x=\\cos\\theta とおくと\n\\cos3\\theta=\\dfrac12\n\\therefore x=\\cos\\dfrac{\\pi}{9},\\cos\\dfrac{5\\pi}{9},\\cos\\dfrac{7\\pi}{9}"],
  ["\\(0\\le x\\le\\dfrac\\pi2\\) における \\(\\sin x+\\cos x\\) の最大値と最小値を求めよ。", "\\(\\sin x+\\cos x=\\sqrt2\\sin(x+\\pi/4)\\)。\n区間内で最大値は \\(x=\\pi/4\\) の \\(\\sqrt2\\)、最小値は両端で \\(1\\)"],
  ["三角形の角をA,B,Cとする\n\\cos A+\\cos B+\\cos C>0\n\\text{を証明}", "A,B<\\dfrac{\\pi}{2}\\space で一般性を失わない\n\\cos A+\\cos B >\\cos(A+B)\n\\qquad\\qquad\\qquad= -\\cos C"],
];
