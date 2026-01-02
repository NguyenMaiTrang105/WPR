function solveQuadratic() {
  let a = parseInt(document.querySelector(".a").value);
  let b = parseInt(document.querySelector(".b").value);
  let c = parseInt(document.querySelector(".c").value);
  let x1 = 0;
  let x2 = 0;
  const delta = Math.pow(b, 2) - 4 * a * c;
  if (delta < 0) {
    x1 = x2 = "No solution";
  }
  if (delta === 0) {
    x1 = x2 = (-b / 2) * a;
  } else {
    x1 = ((-b - Math.sqrt(delta)) / 2) * a;
    x2 = ((-b + Math.sqrt(delta)) / 2) * a;
  }
  document.querySelector(".x1").textContent = x1;
  document.querySelector(".x2").textContent = x2;
}
