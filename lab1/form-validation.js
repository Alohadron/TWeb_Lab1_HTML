(function () {
  "use strict";

  const form = document.getElementById("cgiForm");
  const errorDiv = document.getElementById("errorMessage");
  const responseDiv = document.getElementById("serverResponse");
  const nlpResultsDiv = document.getElementById("nlpResults");
  const nlpResultsContent = document.getElementById("nlpResultsContent");
  const submitButton = form.querySelector("button[type='submit']");

  if (!form || !errorDiv || !responseDiv || !submitButton) {
    return;
  }

  function showError(message) {
    errorDiv.textContent = message;
    errorDiv.classList.add("show");
  }

  function clearError() {
    errorDiv.textContent = "";
    errorDiv.classList.remove("show");
  }

  function showNLPResults(analysisType, results) {
    let html = "";
    
    if (analysisType === "sentiment") {
      html = `
        <p><strong>📍 Sentiment detectat:</strong> <span style="color: ${results.sentiment === "Pozitiv" ? "#27ae60" : results.sentiment === "Negativ" ? "#c41e3a" : "#f39c12"}; font-weight: bold;">${results.sentiment}</span></p>
        <p><strong>✓ Cuvinte pozitive:</strong> ${results.positiveCount}</p>
        <p><strong>✗ Cuvinte negative:</strong> ${results.negativeCount}</p>
        <p><strong>📊 Scor sentiment:</strong> ${results.scorePercent}% pozitiv</p>
        <p><strong>📝 Total cuvinte analizate:</strong> ${results.totalWords}</p>
      `;
    } else if (analysisType === "tokenizare") {
      html = `
        <p><strong>📊 Statistici tokenizare:</strong></p>
        <p><strong>📝 Total cuvinte:</strong> ${results.totalWords}</p>
        <p><strong>🔤 Cuvinte unice:</strong> ${results.uniqueWords}</p>
        <p><strong>📈 Cuvintele mai frecvente:</strong> ${results.topTokens.slice(0, 5).join(", ")}</p>
      `;
    } else if (analysisType === "entitati") {
      html = `
        <p><strong>🎯 Entități detectate:</strong></p>
        <p><strong>📌 Total entități:</strong> ${results.totalEntities}</p>
        <p><strong>🔍 Entități principale:</strong> ${results.topEntities.slice(0, 5).join(", ")}</p>
        <p style="font-size: 12px; color: #666;"><em>Entitățile sunt cuvinte importante cu lungime > 3 caractere care nu sunt cuvinte frecvente.</em></p>
      `;
    }

    nlpResultsContent.innerHTML = html;
    nlpResultsDiv.style.display = "block";
  }

  function clearNLPResults() {
    nlpResultsDiv.style.display = "none";
    nlpResultsContent.innerHTML = "";
  }

  function showServerResponse(message, type) {
    responseDiv.textContent = message;
    responseDiv.classList.remove("success", "error");
    responseDiv.classList.add("show", type);
  }

  function clearServerResponse() {
    responseDiv.textContent = "";
    responseDiv.classList.remove("show", "success", "error");
  }

  function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    return emailPattern.test(email);
  }

  /**
   * Efectuează analiza NLP pe text
   * Returnează obiect cu rezultatele analizei
   */
  function performNLPAnalysis(text, analysisType) {
    const processed = text.toLowerCase().replace(/[.,!?;:—–-]/g, " ");
    const words = processed.split(/\s+/).filter((w) => w.length > 0);

    if (analysisType === "sentiment") {
      let positiveCount = 0;
      let negativeCount = 0;

      words.forEach((word) => {
        if (sentimentDictionary.positive.includes(word)) positiveCount++;
        if (sentimentDictionary.negative.includes(word)) negativeCount++;
      });

      const totalSentiment = positiveCount + negativeCount;
      const sentiment =
        positiveCount > negativeCount
          ? "Pozitiv"
          : negativeCount > positiveCount
            ? "Negativ"
            : "Neutru";
      const scorePercent =
        totalSentiment > 0 ? Math.round((positiveCount / totalSentiment) * 100) : 50;

      return {
        sentiment,
        positiveCount,
        negativeCount,
        scorePercent,
        totalWords: words.length,
      };
    } else if (analysisType === "tokenizare") {
      const frequency = {};
      words.forEach((word) => {
        frequency[word] = (frequency[word] || 0) + 1;
      });

      const sortedWords = Object.entries(frequency)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);

      return {
        totalWords: words.length,
        uniqueWords: Object.keys(frequency).length,
        topTokens: sortedWords.map(([w]) => w),
      };
    } else if (analysisType === "entitati") {
      const entities = [];
      const entityFrequency = {};

      words.forEach((word) => {
        if (word.length > 3 && !stopWords.includes(word)) {
          if (!entityFrequency[word]) {
            entities.push(word);
            entityFrequency[word] = 1;
          } else {
            entityFrequency[word]++;
          }
        }
      });

      const sortedEntities = Object.entries(entityFrequency)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);

      return {
        totalEntities: entities.length,
        topEntities: sortedEntities.map(([e]) => e),
      };
    }

    return null;
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    clearError();
    clearServerResponse();
    clearNLPResults();

    const studentName = document.getElementById("studentName").value.trim();
    const email = document.getElementById("email").value.trim();
    const analysisType = document.getElementById("analysisType").value;
    const inputText = document.getElementById("inputText").value.trim();

    if (studentName.length < 3) {
      showError("Numele trebuie să conțină cel puțin 3 caractere.");
      return;
    }

    if (!isValidEmail(email)) {
      showError("Introduceți o adresă de email validă.");
      return;
    }

    if (!analysisType) {
      showError("Selectați tipul de analiză.");
      return;
    }

    if (inputText.length < 10 || inputText.length > 5000) {
      showError("Textul trebuie să aibă între 10 și 5000 de caractere.");
      return;
    }

    // ========== INTEGRARE AJAX + NLP ==========
    // 1. Efectuează analiza NLP CLIENT-SIDE
    const nlpResults = performNLPAnalysis(inputText, analysisType);
    if (!nlpResults) {
      showError("Analiza NLP a eșuat.");
      return;
    }

    // 2. Afișează rezultatele NLP utilizatorului
    showNLPResults(analysisType, nlpResults);

    try {
      submitButton.disabled = true;
      submitButton.textContent = "Se trimite...";

      // 3. Trimite datele pe server prin AJAX
      const formData = new FormData(form);
      // Adaugă rezultatele NLP în FormData
      formData.append("nlp_results", JSON.stringify(nlpResults));

      const endpoint = form.dataset.ajaxEndpoint || "api/save_submission.php";

      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      const payload = await response.json();

      if (!response.ok || payload.status !== "success") {
        showServerResponse(
          payload.message || "Eroare la trimiterea datelor către server.",
          "error"
        );
        return;
      }

      showServerResponse(payload.message, "success");
      form.reset();
      clearNLPResults();
    } catch (_error) {
      showServerResponse(
        "Serverul nu a putut fi contactat. Verificați că endpoint-ul PHP rulează.",
        "error"
      );
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Trimite fără reload (AJAX + PHP)";
    }
  });

  form.addEventListener("reset", function () {
    clearError();
    clearServerResponse();
    clearNLPResults();
  });
})();
