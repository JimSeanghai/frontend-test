async function loadProfile() {
  const token = localStorage.getItem("token");

  if (!token) {
    alert("Please login first");
    window.location.href = "login.html";
    return;
  }

  const result = await apiRequest("/profile", "GET", null, token);

  if (!result.success) {
    alert("Unauthorized");
    logout();
    return;
  }

  document.getElementById("user").innerText =
    result.name + " (" + result.email + ")";
}

loadProfile();