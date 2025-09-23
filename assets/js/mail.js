// booking-form.js

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("booking-form");
  const successMessage = document.getElementById("form-success");
  const errorMessage = document.getElementById("form-error");

  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs
      .sendForm("service_dwjk9zd", "template_6xzjojs", form)
      .then(() => {
        // Show success message
        successMessage.classList.remove("hidden");
        errorMessage.classList.add("hidden");

        // Reset form
        form.reset();

        // Hide after 6 sec
        setTimeout(() => {
          successMessage.classList.add("hidden");
        }, 6000);
      })
      .catch((err) => {
        console.error("FAILED...", err);
        errorMessage.classList.remove("hidden");

        setTimeout(() => {
          errorMessage.classList.add("hidden");
        }, 6000);
      });
  });
});
