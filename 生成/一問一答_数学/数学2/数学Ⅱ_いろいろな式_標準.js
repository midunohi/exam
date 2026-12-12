const qa_数学Ⅱ_いろいろな式_標準 = [
  ["x^4+x^2+1 = 0", "\\therefore (x^2+1)^2-x^2=0\n\\therefore (x^2+x+1)(x^2-x+1)=0\n\\therefore x=\\dfrac{\\pm1\\pm\\sqrt{3}i}2"],
  ["P(x)=x^4+2x^3-x+3 を\nx^2-1 で割った余りは?", "x^2\\equiv1\\pmod{x^2-1}\nP(x)\\equiv1+2x-x+3=x+4"],
  ["x^3-6x^2+11x-6=0", "x=1 が解なので\n因数定理より (x-1)(x^2-5x+6)=0\n\\therefore (x-1)(x-2)(x-3)=0\n\\therefore x=1,2,3"],
  ["x^3-2x^2-5x+6=0 の3解を \\alpha,\\beta,\\gamma とする\n\\alpha^2+\\beta^2+\\gamma^2=", "解と係数の関係より\n\\alpha+\\beta+\\gamma=2\n\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=-5\n答え 2^2-2(-5)=14"],
  ["実数係数のn次方程式が\n複素数解\\space z\\space をもつとき\n\\bar z\\space も解であることを証明", "a_nz^n+\\cdots+a_1z+a_0=0\n両辺の共役をとると\na_n\\bar z^n+\\cdots+a_1\\bar z+a_0=0\n\\therefore\\space \\bar z\\space も解"],
  ["(1+i)^8 =", "1+i=\\sqrt2(\\cos\\dfrac\\pi4+i\\sin\\dfrac\\pi4)\n答え(\\sqrt2)^8(\\cos2\\pi+i\\sin2\\pi)=16"],
];
