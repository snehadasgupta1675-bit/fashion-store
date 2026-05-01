function buyNow() {
  alert("Proceeding to buy 🛍");
}

let cartCount = 0;

function addToCart() {
  cartCount++;
  document.querySelector(".cart").innerText = `🛒 Cart (${cartCount})`;
}

function toggleWishlist(btn) {
  btn.classList.toggle("active");

  if (btn.classList.contains("active")) {
    btn.innerText = "❤️ Added";
  } else {
    btn.innerText = "♡ Wishlist";
  }
}
function login() {
  let username = document.querySelector(".login-box input[type='text']").value;
  let password = document.querySelector(".login-box input[type='password']").value;

  if (username === "" || password === "") {
    alert("Please fill all fields ❗");
  } else {
    alert("Login Successful 🎉");

    // go back to main shopping page
    window.location.href = "index.html";
  }
}