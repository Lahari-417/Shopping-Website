// Product Filter
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let errorMsg = document.getElementById("errorMsg");

  // Demo credentials
  if(email === "lahari@gmail.com" && password === "12345") {
    // Redirect to shopping site
    window.location.href = "index.html";  // <--- shopping website link
  } else {
    errorMsg.textContent = "Invalid Email or Password!";
  }
});