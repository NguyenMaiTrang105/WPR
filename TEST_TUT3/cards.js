const imagePaths = ["2C.png", "3C.png", "3H.png", "3S.png", "4D.png"];
const container = document.getElementById("container");
imagePaths.forEach(function (imagePath) {
  const newImg = document.createElement("img");
  newImg.src = imagePath;
  newImg.classList.add("card");
  newImg.addEventListener("click", function () {
    const allimg = document.querySelectorAll(".card");
    allimg.forEach(function (img) {
      img.classList.remove("selected");
    });
    newImg.classList.add("selected");
  });
  container.appendChild(newImg);
});
