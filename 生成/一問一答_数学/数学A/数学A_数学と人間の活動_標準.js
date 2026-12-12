// 数学A: 数学と人間の活動
const qa_数学A_数学と人間の活動_標準 = [
  ["整数a,b,q,r が\na = bq + r を満たすとき\ngcd(a,b) = gcd(b,r) を証明", "a = bq + r より\nd | b, r ⇒ d | a ⇒ d | a, b\nr = a - bq より\nd | a, b ⇒ d | r ⇒ d | b, r\n∴ d | a, b ⇔ d | b, r\n\n"],
  ["ユークリッドの互除法を用いて \\(252\\) と \\(198\\) の最大公約数を求めよ。", "\\(252=198+54,\\ 198=3\\cdot54+36,\\ 54=36+18\\) より、最大公約数は \\(18\\)"],
  ["一次不定方程式 \\(35x+22y=1\\) の整数解を1組求めよ。", "互除法を逆にたどると \\(1=8\\cdot22-5\\cdot35\\)。\nしたがって \\((x,y)=(-5,8)\\)"],
  ["\\(x\\equiv2\\pmod3,\\ x\\equiv3\\pmod5\\) を同時に満たす整数 \\(x\\) を求めよ。", "\\(x=2+3k\\) とおくと \\(3k\\equiv1\\pmod5\\) より \\(k\\equiv2\\pmod5\\)。\nしたがって \\(x\\equiv8\\pmod{15}\\)"],
  ["\\(n\\ge1\\) とする。\nオイラーのトーシェント関数 \\(\\varphi(n)\\) は？", "\\displaystyle\\left|\\left\\{k\\in\\mathbb Z\\mid 1\\le k\\le n,\\ \\gcd(k,n)=1\\right\\}\\right|"],
  ["a\\geqq2,\\quad r\\geqq1,\\quad 0<n<a^r \\text{ のとき}\na^r-n \\text{ と } n \\text{ が }\na \\text{ で割り切れる回数が等しいことの証明}", "n=a^s m\\quad(a\\nmid m)\\text{ とおくと}\na^r-n=a^s\\left(a^{r-s}-m\\right),\na\\nmid\\left(a^{r-s}-m\\right)"],
];
