/**
 * JS for blog post section exercise
 */

"use strict";
(function () {
  window.addEventListener("load", init);

  /**
   * sets up necessary functionality when page loads
   */
  function init() {
    qs("button").addEventListener("click", addEntry);
  }

  /**
   * TODO
   * adds a blog entry to the blog post page
   */
  function addEntry() {
    const posts = document.getElementById("posts");
    const article = gen("article");
    const date = id("date");
    const entry = id("entry");
    article.classList.add("post");
    const h3 = gen("h3");
    h3.textContent = "Date:  " + date.value;
    const p = gen("p");
    p.textContent = "Entry: " + entry.value;
    article.appendChild(h3);
    article.appendChild(p);
    posts.appendChild(article);
    article.addEventListener("dbclick", () => {
      article.remove();
      qs("button").disabled = false;
    });
    date.value = "";
    entry.value = "";
    if (qsa(".post").length >= 3) {
      qs("button").disabled = true;
    }
  }

  /**
   * Returns the element that has the ID attribute with the specified value.
   * @param {string} name - element ID.
   * @returns {object} - DOM object associated with id.
   */
  function id(id) {
    return document.getElementById(id);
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
   * Returns a DOM object from the given tag name.
   * @param {string} tagName - the name of the element to be created.
   * @returns {object} a DOM object of the specified tag.
   */
  function gen(tagName) {
    return document.createElement(tagName);
  }
})();
