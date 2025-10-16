// Scroll suave al contacto
document.getElementById("contact-btn").addEventListener("click", () => {
  document.querySelector("#contacto").scrollIntoView({ behavior: "smooth" });
});

// Mensaje de envío del formulario
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Gracias por tu mensaje. Nos pondremos en contacto contigo pronto.");
  e.target.reset();
});
