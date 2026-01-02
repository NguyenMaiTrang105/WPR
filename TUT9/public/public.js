document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("gameForm");
  const genreSelect = document.getElementById("genre");
  const resultDiv = document.getElementById("result");
  games();
  async function games() {
    try {
      const response = await fetch("http://localhost:3000/games/genres");
      const data = await response.json();
      data.forEach((d) => {
        const option = document.createElement("option");
        option.value = d.value;
        option.textContent = d.genre_name;
        genreSelect.appendChild(option);
      });
    } catch (err) {
      console.log(err);
    }
  }
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const genreid = genreSelect.value;
    const year = document.getElementById("year").value.trim();
    if (!genreid) {
      return alert("Please select a genre");
    }
    if (!year) {
      return alert("Please enter a valid year");
    }
    specific_genre(genreid, year);
  });
  async function specific_genre(genreid, year) {
    try {
      const response = await fetch(
        `http://localhost:3000/games/list/${genreid}/${year}`
      );
      const data = await response.json();
      resultDiv.innerHTML = "";
      if (data.length === 0) {
        resultDiv.innerHTML = "No games found for this genre and year";
        return;
      }
      const ol = document.createElement("ol");
      data.forEach((game) => {
        const li = document.createElement("li");
        li.textContent = `${game.name} - ${game.platform} - ${game.publisher}`;
        ol.appendChild(li);
      });
      resultDiv.appendChild(ol);
    } catch (err) {
      console.log(err);
    }
  }
});
