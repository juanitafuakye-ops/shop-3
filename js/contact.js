// contact.js - contact form validation
document.getElementById("contact-form").addEventListener("submit", function(e){
  e.preventDefault();
  const err = document.getElementById("m-error");
  const name = document.getElementById("m-name").value.trim();
  const email = document.getElementById("m-email").value.trim();
  const msg = document.getElementById("m-msg").value.trim();
  if(!name || !email || !msg){ err.textContent = "Please fill in your name, email and message."; return; }
  if(!/^\S+@\S+\.\S+$/.test(email)){ err.textContent = "Enter a valid email address."; return; }
  err.textContent = "";
  this.reset(); this.classList.add("hidden");
  document.getElementById("m-success").classList.remove("hidden");
});