document
  .getElementById("registerForm")
  ?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const errorDiv = document.getElementById("error");
    const successDiv = document.getElementById("success");

    errorDiv.innerText = "";
    successDiv.innerText = "";

    try {
      const res = await fetch(`${API}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Registration failed");
      }

      successDiv.innerText = "Registration successful! Redirecting...";

      setTimeout(() => {
        window.location.href = "login.html";
      }, 1500);
    } catch (err) {
      errorDiv.innerText = err.message;
    }
  });
