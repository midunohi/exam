// 数学C: 平面上の曲線と複素数平面
const qa_数学C_平面上の曲線と複素数平面_標準 = [
  // 二次曲線
  ["放物線 \\(y^2=8x\\) 上の点を \\(P(2t^2,4t)\\) と表すとき、\n\\(P\\) における接線の方程式を求めよ。", "\\(y^2=4px\\) の接線 \\(yy_1=2p(x+x_1)\\) に \\(p=2\\) を代入すると \\(4ty=4(x+2t^2)\\)。\nよって \\(ty=x+2t^2\\)"],
  ["(-4,0)からの距離\nA =\\sqrt{(x+4)^2+y^2}と\n(4,0) からの距離\nB =\\sqrt{(x-4)^2+y^2}\nの和が10である点の軌跡は","A-B = \\dfrac{A^2-B^2}{A+B} = \\dfrac{8x}5\n\\therefore A = 5 + \\dfrac{4x}5\n\\therefore (x+4)^2+y^2  = 25 + 8x + \\dfrac{16x^2}{25}\n\\therefore\\ \\dfrac{x^2}{25}+\\dfrac{y^2}{9}=1"],
  ["楕円 \\(\\dfrac{x^2}9+\\dfrac{y^2}4=1\\) 上の点 \\((3\\cos\\theta,2\\sin\\theta)\\) における\n接線を求めよ。", "楕円の接線公式より \\(\\dfrac{x(3\\cos\\theta)}9+\\dfrac{y(2\\sin\\theta)}4=1\\)。\nすなわち \\(\\dfrac{x\\cos\\theta}3+\\dfrac{y\\sin\\theta}2=1\\)"],
  // 極座標と極方程式
  ["極方程式\\space \\displaystyle r=\\frac{1}{1-\\sin\\theta}\n\\text{を }x,y\\text{ で表すと}","r-r\\sin\\theta=1\\quad \\therefore r=y+1\n\\therefore x^2+y^2=(y+1)^2\\quad\\therefore y=\\dfrac{x^2-1}2"],
  ["極方程式 \\(r=2a(1+\\cos\\theta)\\ (a>0)\\) について、\n原点を通るときの \\(\\theta\\) と、\\(r\\) の最大値を求めよ。", "\\(r=0\\) は \\(1+\\cos\\theta=0\\) より \\(\\theta=\\pi\\)。\nまた \\(\\cos\\theta\\le1\\) より最大値は \\(\\theta=0\\) のとき \\(4a\\)"],
  // 複素数の極形式と方程式
  ["複素数の方程式 \\(z^4=-16\\) の解を極形式で求めよ。", "絶対値は \\(2\\)、偏角は \\(\\dfrac{\\pi+2k\\pi}4\\) だから、\nz=2\\left\\{\\cos\\left(\\dfrac\\pi4+\\dfrac{k\\pi}2\\right)+i\\sin\\left(\\dfrac\\pi4+\\dfrac{k\\pi}2\\right)\\right\\}\\ (k=0,1,2,3)"],
  // 複素数平面上の軌跡
  ["複素数 \\(z=x+iy\\) が \\(|z-1|=2|z+1|\\) を満たすとき、\nその軌跡を求めよ。", "2乗して \\((x-1)^2+y^2=4\\{(x+1)^2+y^2\\}\\)。\n整理すると \\(\\left(x+\\dfrac53\\right)^2+y^2=\\left(\\dfrac43\\right)^2\\)"],
  // 複素数平面上の変換と図形
  ["複素数平面上にO(0),\\ A(\\alpha),\\ B(\\beta)\\text{ があるとき}\n\\overrightarrow{OA}\\cdot\\overrightarrow{OB} =\n\\triangle OAB\\text{ の面積}=","\n\\operatorname{Re}(\\alpha\\overline{\\beta})\n\\dfrac12\\left|\\operatorname{Im}(\\alpha\\overline{\\beta})\\right|"],
  ["相異なる複素数 \\(\\alpha,\\beta,\\gamma\\) が正三角形の頂点を表すことと、\n\\(\\alpha^2+\\beta^2+\\gamma^2=\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha\\) が\n同値であることを示せ。", "相似変換で \\(\\alpha=-1,\\beta=1\\) としてよい。\n条件式は \\(2+\\gamma^2=-1\\) となるから\n\\(\\gamma=\\pm\\sqrt3i\\)。これは辺長2の正三角形の第3頂点であり、\n逆も同じ計算で成り立つ。"],
  ["相異なる複素数α,β,γが\n正三角形をなす \n⇔ α^2 + β^2 + γ^2 = αβ + βγ + γα\nを証明", "α=-1, β=1 となるように\n相似変換\\space z → uz + v (u \\neq 0)\nしたとき、元の条件は保存される\n2 + γ^2 = -1 ∴ γ = ±√3 i"],
];
