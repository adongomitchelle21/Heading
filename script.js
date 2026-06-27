const button = document.getElementById("colorBtn");
const heading = document.getElementById("myHeading");

const colors = ["red", "blue", "green", "purple", "orange"];

button.addEventListener("click", function () {
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  heading.style.color = randomColor;
});