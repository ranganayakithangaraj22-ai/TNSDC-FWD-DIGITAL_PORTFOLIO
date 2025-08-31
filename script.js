// Contact form submission
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  
  document.getElementById("form-status").innerText = "✅ Thank you! Your message has been sent.";
  
  this.reset();
});