document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registerForm");
  const message = document.getElementById("message");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // stop page reload

    const name = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const gender = document.getElementById("gender").value;
    const agree = document.getElementById("agree").checked;

    if (!name || !email || !password || !gender || !agree) {
      message.style.color = "red";
      message.textContent = "⚠ Please fill all fields correctly!";
      return;
    }

    // ✅ Success message
    message.style.color = "lightgreen";
    message.textContent = ✅ Thank you ${name}, you are registered!;

    // Reset form after success
    form.reset();
  });
});