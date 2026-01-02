/*
 * Pokeball Exercise
 *
 * Implements the functionality of the Pokeball webpage to show a mystery
 * Pokemon when a button is clicked.
 */
"use strict";
(function () {
  window.addEventListener("load", init);

  /**
   * init - setup the demo button to change the image on click.
   */
  function init() {
    const demobtn = document.getElementById("demo-btn");
    demobtn.addEventListener("click", () => {
      const poke = document.getElementById("pokeball");
      poke.src = "mystery.gif";
    });
  }
})();
