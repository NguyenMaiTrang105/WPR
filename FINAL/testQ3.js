window.addEventListener("load", init);
const result = document.getElementById("result");
function init() {
  document.getElementById("greetButton").addEventListener("click", function () {
    const name = document.getElementById("nameInput").value;
    fetch(`http://localhost:8080/greet?name=${name}`)
      .then((response) => {
        return response.text();
      })
      .then((data) => {
        document.getElementById("greetResult").textContent = data;
      })
      .catch((error) => {
        console.error("Error fetching greeting:" + error);
      });
  });
  document
    .getElementById("squareButton")
    .addEventListener("click", function () {
      const number = document.getElementById("numberInput").value;
      const numValue = parseFloat(number);
      if (isNaN(numValue)) {
        document.getElementById("squareResult").textContent =
          "Please enter a valid number.";
        return;
      }
      fetch(`http://localhost:8080/square/${number}`)
        .then((response) => {
          return response.json();
        })
        .then((data) => {
          document.getElementById("squareResult").textContent = data;
        })
        .catch((error) => {
          console.error("Error fetching square: ", error);
        });
    });
}
