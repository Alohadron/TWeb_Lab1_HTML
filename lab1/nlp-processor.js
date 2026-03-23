// NLP Processor - Procesarea limbajului natural cu JavaScript
// Varianta 4: Sentiment analysis, tokenizare, detectare entități

// Dicționare pentru analiză sentiment (vocabular basic)
const sentimentDictionary = {
  positive: [
    "bun",
    "frumos",
    "excelent",
    "minunat",
    "bună",
    "grozav",
    "fantastic",
    "awesome",
    "super",
    "iubit",
    "mă ador",
    "perfect",
    "fabulos",
    "magnific",
    "glorios",
    "strălucit",
    "senzațional",
    "extraordinar",
    "imens",
    "formidabil",
    "apreciat",
    "nemaipomenit",
    "admirabil",
    "fericit",
    "vesel",
    "încântat",
    "mul",
    "plăcut",
    "curaj",
    "bravo",
  ],
  negative: [
    "rău",
    "urat",
    "groaznic",
    "oribil",
    "teribil",
    "prost",
    "stupid",
    "idiot",
    "neglijent",
    "nenorocit",
    "dificil",
    "dureros",
    "trist",
    "urât",
    "dezobligeant",
    "nepotrivit",
    "execrabyl",
    "detestabil",
    "odios",
    "dezgustător",
    "îngrijorător",
    "frustrant",
    "dezamăgit",
    "dezamăgitor",
    "mânios",
    "furios",
    "supărat",
    "enervant",
    "deranjant",
    "irritant",
  ],
};

// Listă de stop words (cuvinte foarte frecvente care nu aduc informație)
const stopWords = [
  "și",
  "sau",
  "în",
  "pe",
  "de",
  "din",
  "cu",
  "la",
  "este",
  "sunt",
  "fiu",
  "ai",
  "a",
  "o",
  "un",
  "o",
  "că",
  "se",
  "nu",
  "nu",
  "este",
  "pe",
  "pentru",
  "ce",
  "care",
  "acum",
  "el",
  "ea",
  "ei",
  "ele",
  "am",
  "ați",
  "am",
  "ați",
  "și",
  "またはí",
  "dar",
  "dacă",
  "atunci",
  "către",
  "din",
  "după",
  "dintre",
  "deja",
  "doar",
  "dore",
  "dubi",
];

/**
 * Validează textul introdus
 * @param {string} text - Textul de validat
 * @returns {boolean} - True dacă textul e valid, false altfel
 */
function validateInput(text) {
  const trimmedText = text.trim();

  if (trimmedText.length === 0) {
    showError("Vă rugăm introduceți text pentru a efectua analiza!");
    return false;
  }

  if (trimmedText.length < 5) {
    showError("Textul trebuie să aibă cel puțin 5 caractere!");
    return false;
  }

  return true;
}

/**
 * Afișează mesajul de eroare
 * @param {string} message - Mesajul de afișat
 */
function showError(message) {
  const errorDiv = document.getElementById("errorMessage");
  errorDiv.textContent = message;
  errorDiv.classList.add("show");

  // Ascunde eroarea după 5 secunde
  setTimeout(() => {
    errorDiv.classList.remove("show");
  }, 5000);
}

/**
 * Preprocesează textul: lowercase, eliminare punctuație
 * @param {string} text - Textul brut
 * @returns {string} - Textul procesat
 */
function preprocessText(text) {
  // Conversie la minuscule
  text = text.toLowerCase();
  // Înlocuire punctuație cu spații
  text = text.replace(/[.,!?;:—–-]/g, " ");
  return text;
}

/**
 * SARCINA 1: Analizează sentiment-ul textului
 * Returnează: Pozitiv / Negativ / Neutru
 */
function analyzeSentiment() {
  const inputText = document.getElementById("inputText").value;

  if (!validateInput(inputText)) {
    return;
  }

  const processed = preprocessText(inputText);
  const words = processed.split(/\s+/).filter((w) => w.length > 0);

  let positiveCount = 0;
  let negativeCount = 0;

  // Numără cuvinte pozitive și negative
  words.forEach((word) => {
    if (sentimentDictionary.positive.includes(word)) {
      positiveCount++;
    }
    if (sentimentDictionary.negative.includes(word)) {
      negativeCount++;
    }
  });

  // Determină sentiment-ul overall
  let sentiment = "Neutru";
  let sentimentClass = "sentiment-neutral";

  if (positiveCount > negativeCount) {
    sentiment = "Pozitiv";
    sentimentClass = "sentiment-positive";
  } else if (negativeCount > positiveCount) {
    sentiment = "Negativ";
    sentimentClass = "sentiment-negative";
  }

  // Calculează scor sentiment (în %)
  const totalSentiment = positiveCount + negativeCount;
  const scorePercent =
    totalSentiment > 0
      ? Math.round((positiveCount / totalSentiment) * 100)
      : 50;

  // Afișează rezultate
  const resultsDiv = document.getElementById("results");
  const titleDiv = document.getElementById("resultTitle");
  const contentDiv = document.getElementById("resultContent");

  titleDiv.textContent = "Rezultat: Analiză sentiment";
  contentDiv.innerHTML = `
    <p><strong>Sentiment detectat:</strong> <span class="${sentimentClass}">${sentiment}</span></p>
    <p><strong>Cuvinte pozitive trovate:</strong> <span class="highlight">${positiveCount}</span></p>
    <p><strong>Cuvinte negative trovate:</strong> <span class="highlight">${negativeCount}</span></p>
    <p><strong>Scor sentiment:</strong> ${scorePercent}% pozitiv</p>
    <p><strong>Total cuvinte analizate:</strong> ${words.length}</p>
    <p><em>Analiza se bazează pe o listă de cuvinte-cheie. Rezultatele sunt aproximative și depind de contextul textului.</em></p>
  `;

  resultsDiv.classList.add("active");
}

/**
 * SARCINA 2: Tokenizare - separă textul în cuvinte și calculează frecvența
 */
function tokenize() {
  const inputText = document.getElementById("inputText").value;

  if (!validateInput(inputText)) {
    return;
  }

  const processed = preprocessText(inputText);
  const words = processed.split(/\s+/).filter((w) => w.length > 0);

  // Calculează frecvența fiecărui cuvânt
  const frequency = {};
  words.forEach((word) => {
    frequency[word] = (frequency[word] || 0) + 1;
  });

  // Sortează cuvinte după frecvență (descrescător)
  const sortedWords = Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15); // Top 15 cuvinte

  // Construiește HTML cu rezultate
  let resultHTML = `
    <p><strong>Total cuvinte:</strong> ${words.length}</p>
    <p><strong>Cuvinte unice:</strong> ${Object.keys(frequency).length}</p>
    <p><strong>Top 15 cuvinte (după frecvență):</strong></p>
    <table class="mini-table">
      <tr style="background: #edf3fc;">
        <th>Cuvânt</th>
        <th>Frecvență</th>
        <th>Procent</th>
      </tr>
  `;

  sortedWords.forEach(([word, count]) => {
    const percent = ((count / words.length) * 100).toFixed(1);
    resultHTML += `
      <tr>
        <td><strong>${word}</strong></td>
        <td>${count}</td>
        <td>${percent}%</td>
      </tr>
    `;
  });

  resultHTML += "</table>";

  // Afișează rezultate
  const resultsDiv = document.getElementById("results");
  const titleDiv = document.getElementById("resultTitle");
  const contentDiv = document.getElementById("resultContent");

  titleDiv.textContent = "Rezultat: Tokenizare";
  contentDiv.innerHTML = resultHTML;

  resultsDiv.classList.add("active");
}

/**
 * SARCINA 3: Detectează entități (cuvinte-cheie importante)
 * Entități = cuvinte care nu sunt stop words și au lungime > 3
 */
function detectEntities() {
  const inputText = document.getElementById("inputText").value;

  if (!validateInput(inputText)) {
    return;
  }

  const processed = preprocessText(inputText);
  const words = processed.split(/\s+/).filter((w) => w.length > 0);

  // Extrage entități (cuvinte care nu sunt stop words și au lungime > 3)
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

  // Sortează entități după frecvență
  const sortedEntities = Object.entries(entityFrequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20); // Top 20 entități

  // Categorizeaza entități (simplu, pe baza first letter - capitalizare)
  let properNouns = 0;
  sortedEntities.forEach(([entity]) => {
    // Dacă cuvântul apare cu majusculă în textul original
    if (inputText.includes(entity.charAt(0).toUpperCase() + entity.slice(1))) {
      properNouns++;
    }
  });

  // Construiește HTML cu rezultate
  let resultHTML = `
    <p><strong>Entități detectate:</strong> ${entities.length}</p>
    <p><strong>Entități unice (frecvență > 1):</strong> ${sortedEntities.length}</p>
    <p><strong>Entități probabile (cuvinte capitalizate):</strong> ~${properNouns}</p>
    <p><strong>Top 20 entități (după frecvență):</strong></p>
    <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px;">
  `;

  sortedEntities.forEach(([entity, count]) => {
    resultHTML += `
      <span style="background: #d9e9ff; padding: 8px 12px; border-radius: 4px; border-left: 3px solid #1f4f89;">
        <strong>${entity}</strong> <small>(${count}x)</small>
      </span>
    `;
  });

  resultHTML += `
    </div>
    <p style="margin-top: 18px; font-size: 13px; color: #666;">
      <em>Entități sunt cuvinte cu lungime > 3 caractere și care nu sunt cuvinte frecvente (stop words). 
      Acestea se consideră importante pentru informația din text.</em>
    </p>
  `;

  // Afișează rezultate
  const resultsDiv = document.getElementById("results");
  const titleDiv = document.getElementById("resultTitle");
  const contentDiv = document.getElementById("resultContent");

  titleDiv.textContent = "Rezultat: Detectare entități";
  contentDiv.innerHTML = resultHTML;

  resultsDiv.classList.add("active");
}

/**
 * Șterge rezultatele și readă formularul
 */
function clearResults() {
  document.getElementById("inputText").value = "";
  document.getElementById("results").classList.remove("active");
  document.getElementById("errorMessage").classList.remove("show");
}
