const form = document.getElementById("contact-form");
const msg = document.getElementById("form-msg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    msg.textContent = "All fields are required.";
    msg.style.color = "red";
    return;
  }

  // Simulate form submission
  msg.textContent = "Sending message...";
  msg.style.color = "#2193b0";

  setTimeout(() => {
    msg.textContent = "Message sent successfully!";
    msg.style.color = "green";
    form.reset();
  }, 1000);
});
