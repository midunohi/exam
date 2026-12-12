// 数学A: 数学と人間の活動
const qa_数学A_数学と人間の活動_発展 = [
  ["pを奇素数\naをpと互いに素な整数とする\nx^2\\equiv a\\pmod p\\space \nを満たす整数xが存在するとき\ny^2\\equiv a\\pmod{p^2}\\space\nを満たす整数yが存在する\nことを証明", "x^2=a+pr\ny=x+ps\\space とおく\np\\nmid2x\\spaceより\nr+2xs\\equiv0\\pmod p\\space\nを満たすsが存在し\ny^2 \\equiv x^2 + 2xps\n\\equiv a + p(r+2xs)\n\\equiv a \\pmod{p^2}"],
  ["正の整数nの約数の個数は\n(3で割って1余るもの)\n-\\space(3で割って2余るもの) ≧ 0\nを証明", "\\displaystyle n = 3^c\\prod_{i=1}^rp_i^{a_i}\\prod_{i=1}^sq_i^{b_i} と素因数分解する\nただし\\space p_i ≡ 1, q_i ≡ 2\\space(mod\\space 3)\n\\displaystyle 左辺 = \\prod_{i=1}^r(a_i + 1)\\prod_{i=1}^s (b_i+1\\space mod\\space 2) ≧ 0"],
  ["n\\geqq2\n\\displaystyle \\prod_{k=1}^n(a+k)=m^n\nを満たす\n非負整数a,m,n\nは存在する?", "\\displaystyle a^n<m^n<(a+n)^n\n\\therefore\\space a<m<a+n\n\\therefore\\space m+1\\space は\\space a+1,\\dots,a+n\\space のいずれか\n\\therefore\\space m+1\\mid m^n\n\\therefore\\space m\\spaceと\\space m+1\\spaceは互いに素なので矛盾\n\\therefore\\space 存在しない"],
  ["m\\ge2\\text{ のとき}\n(m-1)!\\text{ が }m\\text{ で割り切れるのは}", "m=ab\\space(2\\le a\\le b)\\text{ とする}\na<b ⇒ a,b\\le m-1 \n\\therefore 割り切れる\na=b\\ge3 ⇒ a,2a\\le m-1\n\\therefore 割り切れる\na=b=2 ⇒ 割り切れない\n\\text{よって } m\\text{ が }4\\text{ 以外の合成数のとき}"],
  ["v_3: 3で割り切れる回数\nm\\geq1\nv_3(4^m-1)=", "4^2 ≡ 7 \\space (mod\\space 9)\n4^3 ≡ 1 \\space (mod\\space 9)\n\nv_3(4^{3m}-1)\n= v_3(4^m-1) + v_3(4^{2m}+4^m+1)\n= v_3(4^m-1) + 1\n\n答え: v_3(m)+1"],
];
