document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;
  const email = document.getElementById("email").value.trim();
  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const message = document.getElementById("message");

  if (password !== confirm) {
    message.textContent = "Passwords do not match.";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.find(u => u.username === username)) {
    message.textContent = "Username already exists.";
    return;
  }

  users.push({
    username,
    password,
    email,
    firstName,
    lastName
  });

  localStorage.setItem("users", JSON.stringify(users));

  message.textContent = "Registration successful! Redirecting...";
  setTimeout(() => window.location.href = "login.html", 800);
});
