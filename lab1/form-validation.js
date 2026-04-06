(function () {
  "use strict";

  const form = document.getElementById("cgiForm");
  const errorDiv = document.getElementById("errorMessage");

  function showError(message) {
    errorDiv.textContent = message;
    errorDiv.classList.add("show");
  }

  function clearError() {
    errorDiv.textContent = "";
    errorDiv.classList.remove("show");
  }

  function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    return emailPattern.test(email);
  }

  form.addEventListener("submit", function (event) {
    clearError();

    const studentName = document.getElementById("studentName").value.trim();
    const email = document.getElementById("email").value.trim();
    const analysisType = document.getElementById("analysisType").value;
    const inputText = document.getElementById("inputText").value.trim();

    if (studentName.length < 3) {
      event.preventDefault();
      showError("Numele trebuie să conțină cel puțin 3 caractere.");
      return;
    }

    if (!isValidEmail(email)) {
      event.preventDefault();
      showError("Introduceți o adresă de email validă.");
      return;
    }

    if (!analysisType) {
      event.preventDefault();
      showError("Selectați tipul de analiză.");
      return;
    }

    if (inputText.length < 10 || inputText.length > 5000) {
      event.preventDefault();
      showError("Textul trebuie să aibă între 10 și 5000 de caractere.");
      return;
    }
  });

  form.addEventListener("reset", function () {
    clearError();
  });
})();
