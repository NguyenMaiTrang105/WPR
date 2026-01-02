async function countWord() {
  const response = await fetch("http://localhost:8000/wordcount");
  const data = await response.json();
}
const index = document.getElementById("index").value;
async function getWord() {
  const response = await fetch(`http://localhost:8000/getword/:${index}`);
  const data = await response.json();
}
