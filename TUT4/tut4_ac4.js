/**
 * JS for working with JSON exercise
 */

"use strict";
(function () {
  window.addEventListener("load", init);

  /**
   * Sets up event listeners for the page elements
   */
  function init() {
    id("loadDataButton").addEventListener("click", loadData);
  }

  const divData = document.getElementById("dataContainer");

  /**
   * Displays the JSON data in the data container
   */
  function displayData(data) {
    divData.innerHTML = "";
    data.items.forEach((item) => {
      const itemDiv = gen("div");
      itemDiv.classList.add("data-item");
      itemDiv.textContent = `${item.name} - Age: ${item.age} - Country: ${item.country}`;
      divData.appendChild(itemDiv);
    });
  }

  /** JSON data */
  const data = {
    items: [
      { name: "Alice", age: 30, country: "USA" },
      { name: "Bob", age: 25, country: "UK" },
      { name: "Charlie", age: 35, country: "Canada" },
    ],
  };

  /**
   * Handles loading (with countdown) then displaying data
   */
  function loadData() {
    let count = 3;
    const intervalID = setInterval(() => {
      if (count > 0) {
        divData.textContent = `Loading data in ${count} seconds...`;
        count--;
      } else {
        clearInterval(intervalID);
        displayData(data);
      }
    }, 1000);
  }

  /**
   * Retrieves the DOM element with the specified ID
   */
  function id(id) {
    return document.getElementById(id);
  }

  /**
   * Creates a new DOM element of the specified type
   */
  function gen(tagName) {
    return document.createElement(tagName);
  }
})();
