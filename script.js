


function filterProducts(category) {
  let products = document.querySelectorAll(".product-card");
  products.forEach(product => {
    if (category === "all") {
      product.style.display = "block";
    } else {
      if (product.classList.contains(category)) {
        product.style.display = "block";
      } else {
        product.style.display = "none";
      }
    }
  });
}

// Cart Functionality
let cart = [];
let cartCount = 0;
let totalPrice = 0;

function addToCart(name, price) {
  cart.push({name, price});
  cartCount++;
  totalPrice += price;
  document.getElementById("cart-count").innerText = cartCount;
  updateCartList();
}

function toggleCart() {
  let cartBox = document.getElementById("cart-items");
  cartBox.style.display = (cartBox.style.display === "none" || cartBox.style.display === "") ? "block" : "none";
}

function updateCartList() {
  let cartList = document.getElementById("cart-list");
  cartList.innerHTML = "";
  cart.forEach(item => {
    let li = document.createElement("li");
    li.textContent = item.name + " - $" + item.price;
    cartList.appendChild(li);
  });
  document.getElementById("cart-total").innerText = "Total: $" + totalPrice;
}

// Checkout button
document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
  } else {
    alert("Thank you for your purchase of $" + totalPrice);
    cart = [];
    cartCount = 0;
    totalPrice = 0;
    document.getElementById("cart-count").innerText = cartCount;
    updateCartList();
  }
});
