const fragranceGroup = document.getElementById("fragrance-group");
const purchaseGroup = document.getElementById("purchase-group");
const addToCart = document.getElementById("add-to-cart");
const singleSub = document.getElementById("single-subscription");
const doubleSub = document.getElementById("double-subscription");
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

function updateCartLink() {
  const fragrance = document.querySelector(
    'input[name="fragrance"]:checked',
  )?.value;
  const purchase = document.querySelector(
    'input[name="purchase"]:checked',
  )?.value;

  if (fragrance && purchase) {
    addToCart.href = `https://dummy.com/cart/${fragrance}-${purchase}`;
  }

  singleSub.classList.remove("active");
  doubleSub.classList.remove("active");

  if (purchase === "subscription-single") {
    singleSub.classList.add("active");
  } else if (purchase === "subscription-double") {
    doubleSub.classList.add("active");
  }
}

// Add event listeners to radio buttons
document.querySelectorAll('input[name="fragrance"]').forEach((radio) => {
  radio.addEventListener("change", updateCartLink);
});

document.querySelectorAll('input[name="purchase"]').forEach((radio) => {
  radio.addEventListener("change", updateCartLink);
});
