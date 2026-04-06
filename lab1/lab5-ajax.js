(function () {
  "use strict";

  const select = document.getElementById("functionSelect");
  const status = document.getElementById("status");
  const result = document.getElementById("result");

  const fnName = document.getElementById("fnName");
  const fnDescription = document.getElementById("fnDescription");
  const fnSyntax = document.getElementById("fnSyntax");
  const fnParameters = document.getElementById("fnParameters");
  const fnReturns = document.getElementById("fnReturns");
  const fnExample = document.getElementById("fnExample");

  function clearResult() {
    result.classList.remove("active");
    fnName.textContent = "";
    fnDescription.textContent = "";
    fnSyntax.textContent = "";
    fnParameters.textContent = "";
    fnReturns.textContent = "";
    fnExample.textContent = "";
  }

  async function loadFunctionInfo(functionName) {
    status.textContent = "Se încarcă informația...";
    status.classList.remove("error");

    try {
      const response = await fetch(
        `php-function-info.php?fn=${encodeURIComponent(functionName)}`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
        }
      );

      const payload = await response.json();

      if (!response.ok || !payload.success) {
        throw new Error(payload.message || "Cererea a eșuat.");
      }

      const data = payload.data;
      fnName.textContent = `Funcția: ${data.name}`;
      fnDescription.textContent = data.description;
      fnSyntax.textContent = data.syntax;
      fnParameters.textContent = data.parameters;
      fnReturns.textContent = data.returns;
      fnExample.textContent = data.example;

      result.classList.add("active");
      status.textContent = "Informația a fost încărcată cu succes.";
    } catch (error) {
      clearResult();
      status.classList.add("error");
      status.textContent = `Eroare AJAX: ${error.message}`;
    }
  }

  select.addEventListener("change", function () {
    const selected = this.value;

    if (!selected) {
      clearResult();
      status.classList.remove("error");
      status.textContent = "Aștept selecția unei funcții...";
      return;
    }

    loadFunctionInfo(selected);
  });
})();
