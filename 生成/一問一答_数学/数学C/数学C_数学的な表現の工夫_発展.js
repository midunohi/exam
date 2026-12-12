const qa_数学C_数学的な表現の工夫_発展 = [
  // 行列による変換と応用
  ["a_1 = 1\n\\displaystyle a_{n+1}=\\frac{\\sqrt3a_n-1}{a_n+\\sqrt3}\n{a_n}の最小周期は", "\\displaystyle a_n=\\frac{x_n}{y_n}\\text{ とおくと}\n\\begin{pmatrix}x_{n+1}\\\\y_{n+1}\\end{pmatrix}=2\\begin{pmatrix}\\cos\\frac{\\pi}{6}&-\\sin\\frac{\\pi}{6}\\\\\\sin\\frac{\\pi}{6}&\\cos\\frac{\\pi}{6}\\end{pmatrix}\\begin{pmatrix}x_n\\\\y_n\\end{pmatrix}\ny_n\\ne0\n答え\\space6"],
  ["列の和がすべて \\(1\\) である行列 \\(P\\) と列ベクトル \\(x\\) に対し、\\(y=Px\\) とする。\n\\(y\\) の成分の和が \\(x\\) の成分の和に等しいことを示せ。", "全成分が1の行ベクトルを \\(\\boldsymbol{1}^{\\mathsf T}\\) とすると、列和の条件は \\(\\boldsymbol{1}^{\\mathsf T}P=\\boldsymbol{1}^{\\mathsf T}\\)。\nしたがって \\(\\boldsymbol{1}^{\\mathsf T}y=\\boldsymbol{1}^{\\mathsf T}Px=\\boldsymbol{1}^{\\mathsf T}x\\)"],
  ["\\(u_{n+1}=u_n+v_n,\\ v_{n+1}=u_n\\), \\((u_0,v_0)=(1,0)\\) とする。\n行列で表して \\((u_5,v_5)\\) を求めよ。", "\\(\\begin{pmatrix}u_{n+1}\\\\v_{n+1}\\end{pmatrix}=\\begin{pmatrix}1&1\\\\1&0\\end{pmatrix}\\begin{pmatrix}u_n\\\\v_n\\end{pmatrix}\\)。\n\\((1,0)\\to(1,1)\\to(2,1)\\to(3,2)\\to(5,3)\\to(8,5)\\) より \\((u_5,v_5)=(8,5)\\)"],
  // データの表現と解釈
  ["腎結石の治療Aは、小結石で \\(81/87\\)、大結石で \\(192/263\\) が成功した。\n治療Bは、小結石で \\(234/270\\)、大結石で \\(55/80\\) が成功した。\n結石の大きさ別と全体の成功率を比較せよ。", "小結石では \\(81/87\\approx93.1\\%>234/270\\approx86.7\\%\\)、大結石でも \\(192/263\\approx73.0\\%>55/80=68.75\\%\\)。\nしかし全体ではAが \\(273/350=78.0\\%\\)、Bが \\(289/350\\approx82.6\\%\\) で逆転する。\n群の構成比が異なるためである。"],
];
