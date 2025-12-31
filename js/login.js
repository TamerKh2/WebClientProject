document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value;
  const message = document.getElementById("loginMessage");

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(u => u.username === username && u.password === password);

  if (!user) {
    message.textContent = "Wrong username or password.";
    return;
  }

  sessionStorage.setItem("currentUser", username);

  message.textContent = "Login successful! Redirecting...";
  setTimeout(() => window.location.href = "search.html", 800);
});
