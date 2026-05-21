(() => {
  "use strict";

  const forms = document.querySelectorAll(".needs-validation");

  Array.from(forms).forEach((form) => {

    // ===== Form Submit =====
    form.addEventListener(
      "submit",
      (event) => {

        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();

          // ===== Shake Effect on Invalid Form =====
          form.classList.add("shake");

          setTimeout(() => {
            form.classList.remove("shake");
          }, 500);

        } else {

          // ===== Loading Button Effect =====
          const submitBtn = form.querySelector(
            'button[type="submit"]'
          );

          if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
              <span class="spinner-border spinner-border-sm me-2"></span>
              Processing...
            `;
          }
        }

        form.classList.add("was-validated");
      },
      false
    );
  });

})();