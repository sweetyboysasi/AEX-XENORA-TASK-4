const $ = (id) => document.getElementById(id);
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

$("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = $("email").value.trim();
  const password = $("password").value;
  let valid = true;

  // Clear old errors
  $("emailErr").textContent = "";
  $("passErr").textContent = "";
  $("formErr").textContent = "";
  $("email").classList.remove("invalid");
  $("password").classList.remove("invalid");

  // Validate email: empty + format
  if (email === "") {
    $("emailErr").textContent = "Email is required.";
    $("email").classList.add("invalid");
    valid = false;
  } else if (!emailRegex.test(email)) {
    $("emailErr").textContent = "Enter a valid email like name@institute.edu.";
    $("email").classList.add("invalid");
    valid = false;
  }

  // Validate password: empty
  if (password === "") {
    $("passErr").textContent = "Password is required.";
    $("password").classList.add("invalid");
    valid = false;
  }

  if (!valid) return;

  // Check mock data
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    $("formErr").textContent = "Email or password is incorrect.";
    return;
  }

  // Remember the logged-in user for the next page
  sessionStorage.setItem("user", JSON.stringify(user));

  // Redirect by role
  if (user.role === "Student") {
    window.location.href = "student.html";
  } else if (user.role === "Mentor") {
    window.location.href = "mentor.html";
  }
});