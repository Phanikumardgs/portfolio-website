const roles = ["Frontend Developer", "Web Developer"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.getElementById("typing-text");

// FIX: reserve space so layout never shifts
typingElement.style.display = "inline-block";
typingElement.style.minHeight = "34px";

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    typingElement.textContent = currentRole.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentRole.length) {
      setTimeout(() => isDeleting = true, 1200);
    }
  } else {
    typingElement.textContent = currentRole.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 70 : 120);
}

typeEffect();
(function () {
  emailjs.init("Z09Gzj5_Z2St0Nq9A"); // from EmailJS dashboard
})();

document.querySelector(".contact-form").addEventListener("submit", function (e) {
  e.preventDefault();

  emailjs.send("service_1718", "template_ase2y5h", {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value,
  })
  .then(() => {
    alert("Message sent successfully!");
    this.reset();
  })
  .catch((error) => {
    alert("Failed to send message");
    console.error(error);
  });
});
