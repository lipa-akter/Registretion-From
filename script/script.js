function togglePassword(selector, btn) {
  const input = document.querySelector(selector);
  input.type = input.type === "password" ? "text" : "password";
  btn.textContent = btn.textContent === "Hide" ? "Show" : "Hide";
}

function handleSubmit(event) {
  event.preventDefault(); 
  alert("Registration Successful!");
}