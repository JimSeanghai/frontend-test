async function register() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const result = await apiRequest("/register", "POST", {
    name,
    email,
    password
  });

  if (result.success) {
    localStorage.setItem("token", result.token);
    alert("Register success");
    window.location.href = "profile.html";
  } else {
    alert(result.message);
  }
}

async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const result = await apiRequest("/login", "POST", {
    email,
    password
  });

  if (result.success) {
    localStorage.setItem("token", result.token);
    alert("Login success");
    window.location.href = "profile.html";
  } else {
    alert(result.message);
  }
}

function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}