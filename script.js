// PureSpace website interactions
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
      const wasActive = item.classList.contains("active");
      faqItems.forEach((faq) => {
        faq.classList.remove("active");
        const button = faq.querySelector(".faq-question");
        button.setAttribute("aria-expanded", "false");
        button.querySelector("span").textContent = "+";
      });
      if (!wasActive) {
        item.classList.add("active");
        question.setAttribute("aria-expanded", "true");
        question.querySelector("span").textContent = "−";
      }
    });
  });

  const yearElement = document.getElementById("year");
  if (yearElement) yearElement.textContent = new Date().getFullYear();

  // Front-end demo only: this form does not send or store submissions.
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }
      formStatus.textContent = "Thanks for your interest! This is a demo form. Connect a form service to receive real enquiries.";
      contactForm.reset();
    });
  }
});
