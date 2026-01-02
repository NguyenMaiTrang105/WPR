"use strict ";

function solveQuadraticEquation() {
  const a = Number(document.getElementById("a").value);
  const b = Number(document.getElementById("b").value);
  const c = Number(document.getElementById("c").value);
  const result = document.getElementById("result");
  if (isNaN(a) || isNaN(b) || isNaN(c)) {
    result.textContent = "Please enter a valid input";
    return;
  }
  if (a === 0) {
    if (b === 0) {
      if (c === 0) {
        result.textContent = "Equation has multiple value";
      } else {
        result.textContent = "Equation has no solution";
      }
    } else {
      const x = -c / b;
      result.textContent = `Equation has one solution ${x} `;
    }
    return;
  }
  const delta = b * b - 4 * a * c;
  if (delta < 0) {
    result.textContent = "Equation has no solution";
    return;
  }
  if (delta === 0) {
    const x = -b / (2 * a);
    result.textContent = `Equation has one solution ${x}`;
    return;
  } else {
    const x1 = (-b - Math.sqrt(delta)) / (2 * a);
    const x2 = (-b + Math.sqrt(delta)) / (2 * a);
    result.textContent = `Equation has two solution ${x1} and ${x2}`;
  }
}
