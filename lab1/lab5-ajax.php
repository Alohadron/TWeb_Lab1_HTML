<?php
$phpFunctions = [
  "strlen" => "strlen",
  "str_word_count" => "str_word_count",
  "strtoupper" => "strtoupper",
  "strtolower" => "strtolower",
  "substr" => "substr",
  "strpos" => "strpos",
  "trim" => "trim",
  "explode" => "explode",
  "implode" => "implode",
  "array_unique" => "array_unique",
  "array_merge" => "array_merge",
  "count" => "count",
];
?>
<!doctype html>
<html lang="ro">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Lucrarea 5 - AJAX si PHP</title>
    <link rel="stylesheet" href="style.css" />
    <style>
      .ajax-box {
        background: #f8fbff;
        border: 1px solid #dbe3ef;
        border-radius: 8px;
        padding: 20px;
        margin: 20px 0;
      }

      .form-group {
        margin-bottom: 16px;
      }

      label {
        display: block;
        margin-bottom: 8px;
        font-weight: bold;
        color: #1f4f89;
      }

      select {
        width: 100%;
        max-width: 360px;
        padding: 10px 12px;
        border: 1px solid #cfd9eb;
        border-radius: 6px;
        font-size: 14px;
        background: #fff;
      }

      select:focus {
        outline: none;
        border-color: #1f4f89;
        box-shadow: 0 0 8px rgba(31, 79, 137, 0.2);
      }

      .status {
        margin: 12px 0;
        color: #4a6078;
        font-style: italic;
      }

      .result {
        display: none;
        background: #fff;
        border: 2px solid #dbe3ef;
        border-radius: 8px;
        padding: 16px;
      }

      .result.active {
        display: block;
      }

      .result h3 {
        margin: 0 0 12px;
      }

      .meta {
        width: 100%;
        border-collapse: collapse;
      }

      .meta td,
      .meta th {
        border: 1px solid #cfd9eb;
        padding: 8px;
        text-align: left;
      }

      .meta th {
        background: #edf3fc;
        width: 210px;
      }

      .error {
        color: #c41e3a;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="page">
      <div class="header">
        <h1>Lucrarea de laborator nr. 5 - AJAX</h1>
        <p>Vizualizare dinamică informații despre funcții PHP</p>
      </div>

      <div class="nav">
        <ul class="nav-list">
          <li><a href="index.html">Acasă</a></li>
          <li><a href="istorie-si-concepte.html">Istorie și concepte</a></li>
          <li><a href="tehnici.html">Tehnici NLP</a></li>
          <li><a href="aplicatii.html">Aplicații</a></li>
          <li><a href="resurse.html">Resurse și MAP</a></li>
          <li><a href="lab3-formular.html">Lab 4 CGI</a></li>
          <li><a href="lab5-ajax.php">Lab 5 AJAX</a></li>
        </ul>
      </div>

      <div class="main">
        <div class="content">
          <h2>Varianta 4</h2>
          <p>
            Selectați o funcție PHP din listă. Informația despre funcție este
            preluată asincron (AJAX) de pe server, fără reîncărcarea paginii.
          </p>

          <div class="ajax-box">
            <div class="form-group">
              <label for="functionSelect">Funcția PHP:</label>
              <select id="functionSelect">
                <option value="">-- Alegeți o funcție --</option>
                <?php foreach ($phpFunctions as $value => $label): ?>
                <option value="<?php echo htmlspecialchars($value, ENT_QUOTES, 'UTF-8'); ?>">
                  <?php echo htmlspecialchars($label, ENT_QUOTES, 'UTF-8'); ?>
                </option>
                <?php endforeach; ?>
              </select>
            </div>

            <div id="status" class="status">Aștept selecția unei funcții...</div>

            <div id="result" class="result" aria-live="polite">
              <h3 id="fnName"></h3>
              <table class="meta">
                <tr>
                  <th>Descriere</th>
                  <td id="fnDescription"></td>
                </tr>
                <tr>
                  <th>Sintaxă</th>
                  <td><code id="fnSyntax"></code></td>
                </tr>
                <tr>
                  <th>Parametri</th>
                  <td id="fnParameters"></td>
                </tr>
                <tr>
                  <th>Returnează</th>
                  <td id="fnReturns"></td>
                </tr>
                <tr>
                  <th>Exemplu</th>
                  <td><code id="fnExample"></code></td>
                </tr>
              </table>
            </div>
          </div>
        </div>

        <div class="aside aside-narrow">
          <h3>Cuprins</h3>
          <div class="toc">
            <ul class="toc-list">
              <li><a href="index.html">Introducere</a></li>
              <li><a href="istorie-si-concepte.html">Istorie și concepte</a></li>
              <li><a href="tehnici.html">Tehnici NLP</a></li>
              <li><a href="aplicatii.html">Aplicații NLP</a></li>
              <li><a href="resurse.html">Resurse și MAP</a></li>
              <li><a href="lab3-formular.html">Lab 4 CGI</a></li>
              <li><a href="lab5-ajax.php">Lab 5 AJAX</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div class="footer">Student: ____________________ | Grupa: ____________</div>
    </div>

    <script src="lab5-ajax.js"></script>
  </body>
</html>
