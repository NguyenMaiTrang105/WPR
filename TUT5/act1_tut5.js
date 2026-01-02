"use strict";
(function () {
  window.addEventListener("load", init);

  async function init() {
    const res1 = await m1("Step1:");
    console.log(res1);

    const res2 = await m2("Step 2:");
    console.log(res2);

    const res3 = await m3();
    console.log(res3);
  }

  function m1(value) {
    return value + " lemon squeezy!";
  }

  function m2(value) {
    return new Promise(function (resolve) {
      setTimeout(function () {
        resolve(value + " I'm getting the hang of it now");
      }, 2000);
    });
  }

  function m3() {
    return new Promise(function (resolve) {
      setTimeout(function () {
        resolve("easy peasy");
      }, 1000);
    });
  }
})();
