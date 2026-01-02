/**
 * JS for dynamic form validation exercise
 */

"use strict";
(function () {
  window.addEventListener("load", init);

  /**
   * Sets up necessary functionality when page loads
   */
  function init() {
    // Add event listener to form submit button
    // Add event listeners to input fields for real-time validation
    const form = qs("form");
    form.addEventListener("submit", validateForm);
    id("name").addEventListener("input", validateName);
    id("email").addEventListener("input", validateEmail);
    id("password").addEventListener("input", validatePassword);
    id("confirmPassword").addEventListener("input", validateConfirmPassword);
  }

  /**
   * Validates the entire form on submit
   * @param {Event} event - the event that triggered this function
   */
  function validateForm(event) {
    // Prevent form from submitting if there are validation errors
    event.preventDefault();
    let isValid =
      validateName() &&
      validateEmail() &&
      validatePassword() &&
      validateConfirmPassword();
    // After successful validation, display a 3-second countdown and then show a success message.
    if (isValid) {
      startCountdown();
    }
  }
  /**
   * Starts a 3-second countdown and displays a success message
   */
  function startCountdown() {
    let seconds = 3;
    const countdownDiv = id("countdown");
    countdownDiv.style.display = "block";
    countdownDiv.textContent = `Success! Redirecting in ${seconds} seconds...`;
    const interval = setInterval(() => {
      seconds--;
      if (seconds > 0) {
        countdownDiv.textContent = `Success! Redirecting in ${seconds} seconds...`;
      } else {
        clearInterval(interval);
        countdownDiv.textContent = "Form submitted successfully";
      }
    }, 1000);
  }

  /**
   * Validates the name field
   * @returns {boolean} - true if valid, false otherwise
   */
  function validateName() {
    const name = id("name").value.trim();
    const nameerror = id("nameError");
    if (name.length < 3) {
      nameerror.textContent = "Name must be at least 3 characters.";
      return false;
    } else {
      nameerror.textContent = "";
      return true;
    }
  }

  /**
   * Validates the email field
   * @returns {boolean} - true if valid, false otherwise
   */
  function validateEmail() {
    const email = id("email").value.trim();
    const emailerror = id("emailError");
    const patern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!patern.test(email)) {
      emailerror.textContent = "Please enter a valid email address";
      return false;
    } else {
      emailerror.textContent = "";
      return true;
    }
  }

  /**
   * Validates the password field
   * @returns {boolean} - true if valid, false otherwise
   */
  function validatePassword() {
    const password = id("password").value;
    const errorpassword = id("passwordError");
    const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!pattern.test(password)) {
      errorpassword.textContent =
        "Password must contain at least 8 characters and include uppercase, lowercase, and a number.";
      return false;
    } else {
      errorpassword.textContent = "";
      return true;
    }
  }

  /**
   * Validates the confirm password field
   * @returns {boolean} - true if valid, false otherwise
   */
  function validateConfirmPassword() {
    const password = id("password").value;
    const confirmpass = id("confirmPassword").value;
    const confirmpassworderror = id("confirmPasswordError");
    if (confirmpass !== password) {
      confirmpassworderror.textContent = "Passwords do not match.";
      return false;
    } else {
      confirmpassworderror.textContent = "";
      return true;
    }
  }

  /**
   * Returns the element that has the ID attribute with the specified value.
   * @param {string} id - element ID.
   * @returns {object} - DOM object associated with id.
   */
  function id(id) {
    return document.getElementById(id);
  }

  /**
   * Returns first element matching selector.
   * @param {string} selector - CSS query selector.
   * @returns {object} - DOM object associated with selector.
   */
  function qs(selector) {
    return document.querySelector(selector);
  }

  /**
   * Returns a DOM object from the given tag name.
   * @param {string} tagName - the name of the element to be created.
   * @returns {object} - DOM object of the specified tag.
   */
  function gen(tagName) {
    return document.createElement(tagName);
  }
})();
