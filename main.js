// 1.
function f1(arr) {
  return arr.filter(i => i.price > 500);
}
// =========================
// 2.
function f2(arr) {
  return arr.filter(i => i.rating > 4);
}
// ==========================
// 3.
function f3(arr) {
  return arr.length;
}
// ==============
// 4.
function f4(arr) {
  return arr.map(i => {
    if (i.price > 500) i.price *= 0.9;
    else i.price *= 1.1;
    return i;
  });
}
// ===========================
// 5.
function f5(arr) {
  return arr.filter(i => i.category !== "Clothing");
}
// ====================================