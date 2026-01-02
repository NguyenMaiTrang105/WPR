/*
 * Sending POST request with fetch
 */
"use strict";
(function () {
  const API_URL = "http://103.159.50.237/wpr/api/login.php";

  window.addEventListener("load", init);

  /**
   * TODO - setup the sign-in button on initial page load
   */
  function init() {
    // TODO
    const form = document.querySelector("form");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      signIn();
    });
  }

  /**
   * TODO
   * signIn - Signs the user in based on username and password inputs
   */
  async function signIn() {
    let username = id("username").value;
    let password = id("password").value;
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `user=${encodeURIComponent(
          username
        )}&password=${encodeURIComponent(password)}`,
      });
      await statusCheck(response);
      const data = await response.text();
      id("response").textContent = data;
    } catch (err) {
      id("response").textContent = "Error:" + err;
    }
  }
  /* ------------------------------ Helper Functions  ------------------------------ */

  /**
   * Helper function to return the response's result text if successful, otherwise
   * returns the rejected Promise result with an error status and corresponding text
   * @param {object} res - response to check for success/error
   * @return {object} - valid response if response was successful, otherwise rejected
   *                    Promise result
   */
  async function statusCheck(res) {
    if (!res.ok) {
      throw new Error(await res.text());
    }
    return res;
  }

  /**
   * Returns the element that has the ID attribute with the specified value.
   * @param {string} id - element ID
   * @return {object} DOM object associated with id.
   */
  function id(id) {
    return document.getElementById(id);
  }

  /**
   * Returns the element that has the matches the selector passed.
   * @param {string} selector - selector for element
   * @return {object} DOM object associated with selector.
   */
  function qs(selector) {
    return document.querySelector(selector);
  }
})();
