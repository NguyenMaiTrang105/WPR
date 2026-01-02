/*
 * Whack a Bug Exercise
 * Handles whacking bugs.
 */

"use strict";
(function () {
  window.addEventListener("load", init);

  /**
   * Sets up event listeners for the start button and the bugs.
   */
  function init() {
    let bugs = qsa("#bug-container img");
    for (let i = 0; i < bugs.length; i++) {
      bugs[i].addEventListener("click", whackBug);
    }
  }

  /**
   * TODO
   * whacks the clicked bug and increments the score. The bug cannot be whacked again afterwards.
   */
  let count = 0;
  function whackBug(event) {
    const bug = event.target;
    if (!bug.classList.contains("whacked")) {
      bug.src = "bug-whacked.png";
      bug.classList.add("whacked");
      count++;
    }
    const score = id("score");
    score.textContent = `${count}`;
    if (count === 24) {
      const pTag = document.querySelector("#game p");
      pTag.textContent = "All bugs have been whacked";
    }
  }

  /* --- HELPER FUNCTIONS --- */

  /**
   * Returns the element that has the ID attribute with the specified value.
   * @param {string} name - element ID.
   * @returns {object} - DOM object associated with id.
   */
  function id(name) {
    return document.getElementById(name);
  }

  /**
   * Returns first element matching selector.
   * @param {string} selector - CSS query selector.
   * @returns {object} - DOM object associated selector.
   */
  function qs(selector) {
    return document.querySelector(selector);
  }

  /**
   * Returns an array of elements matching the given query.
   * @param {string} query - CSS query selector.
   * @returns {array} - Array of DOM objects matching the given query.
   */
  function qsa(query) {
    return document.querySelectorAll(query);
  }
})();
