const mainImage = document.getElementById("main-image");
const thumbnails = document.querySelectorAll(".thumbnails img");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const dotsContainer = document.getElementById("dots");

const images = [
  "assets/thumb-1.png",
  "assets/thumb-2.png",
  "assets/thumb-3.png",
  "assets/thumb-4.png",
  "assets/thumb-5.png",
  "assets/thumb-6.png",
  "assets/thumb-7.png",
  "assets/thumb-8.png",
];

let currentIndex = 0;

// Create dots
images.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.classList.add("dot");
  if (index === 0) dot.classList.add("active");
  dot.addEventListener("click", () => showImage(index));
  dotsContainer.appendChild(dot);
});

function showImage(index) {
  mainImage.src = images[index];
  currentIndex = index;
  // Update dots
  document.querySelectorAll(".dot").forEach((d, i) => {
    d.classList.toggle("active", i === index);
  });
}

thumbnails.forEach((thumb, index) => {
  thumb.addEventListener("click", () => showImage(index));
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
});
