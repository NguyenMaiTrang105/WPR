const imgPaths = ["4H.png", "4S.png", "5C.png", "5D.png", "5H.png"];
const container = document.getElementById("container");
imgPaths.forEach(function (imgPath) {
  const newImg = document.createElement("img");
  newImg.src = imgPath;
  newImg.classList.add("card");
  newImg.addEventListener("click", () => {
    const allImg = document.querySelectorAll(".card");
    allImg.forEach(function (eachImg) {
      eachImg.classList.remove("selected");
    });
    newImg.classList.add("selected");
  });
  container.appendChild(newImg);
});
