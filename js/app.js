document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("registrationModal");
  const form = document.getElementById("registrationForm");
  const phoneInput = document.getElementById("phone");
  const phoneError = document.getElementById("phoneError");
  const submitButton = document.getElementById("submitBtn");
  const formatter = window.phoneFormatter;
  let scrollPosition = 0;

  function openModal(event) {
    event.preventDefault();
    scrollPosition = window.scrollY;
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
    phoneError.style.display = "none";
  }

  function closeModal() {
    if (modal.style.display === "none") return;
    modal.style.display = "none";
    document.body.style.overflow = "";
    window.scrollTo(0, scrollPosition);
  }

  document.querySelectorAll(".registerBtn, .cta, .btn--gold").forEach((button) => {
    button.addEventListener("click", openModal);
  });
  document.getElementById("closeModalBtn").addEventListener("click", closeModal);
  document.querySelector(".homeModalOverlay").addEventListener("click", closeModal);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  window.addEventListener("pageshow", () => {
    submitButton.disabled = false;
    submitButton.textContent = "YUBORISH";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (submitButton.disabled) return;
    const phone = phoneInput.value.trim();
    const validPhone = formatter?.validate(phone);
    phoneError.style.display = validPhone ? "none" : "block";
    if (!validPhone) return;

    submitButton.disabled = true;
    if (!window.saveRegistration(`${formatter.getCurrentCode()} ${phone}`)) {
      submitButton.disabled = false;
      return;
    }
    // Lead faqat to'g'ri raqam yuborilganda, bir marta; Pixel ulgurishi uchun o'tishni biroz kutamiz.
    let leadSent = false;
    try {
      if (typeof window.fbq === "function") {
        window.fbq("track", "Lead");
        leadSent = true;
      }
    } catch {}
    setTimeout(() => {
      window.location.href = "/thankYou.html";
    }, leadSent ? 500 : 0);
  });
});
