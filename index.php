<!doctype html>
<html lang="nl">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Workshop Inschrijving</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Cabin:wght@400;600;700&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <main class="page">
      <section class="card form-card" id="form-panel">
        <header class="card-header">
          <h1>Schrijf je in voor een workshop</h1>
          <p>Kies een workshop, niveau en extra optie. Je ziet direct de totaalprijs.</p>
        </header>

        <nav class="steps" aria-label="Stappen">
          <span class="step is-active">1 Workshop</span>
          <span class="step">2 Niveau</span>
          <span class="step">3 Extra</span>
        </nav>

        <section class="step-block">
          <h2>1. Workshop</h2>
          <div class="options-grid" id="workshop-options"></div>
        </section>

        <section class="step-block">
          <h2>2. Niveau</h2>
          <div class="radio-group" id="level-options"></div>
        </section>

        <section class="step-block">
          <h2>3. Extra</h2>
          <div class="radio-group" id="extra-options"></div>
        </section>
      </section>

      <section class="card summary-card" id="summary-panel">
        <div class="summary-top is-hidden" id="success-message">
          <div class="checkmark" aria-hidden="true">
            <span class="checkmark-icon">&#10003;</span>
          </div>
          <h2>Bedankt voor je inschrijving!</h2>
          <p>We hebben je inschrijving ontvangen. Je kunt nu nog een workshop kiezen.</p>
        </div>

        <div class="summary" id="summary-content">
          <h3>Jouw inschrijving</h3>
          <dl class="summary-list">
            <div>
              <dt>Workshop</dt>
              <dd id="summary-workshop">-</dd>
            </div>
            <div>
              <dt>Niveau</dt>
              <dd id="summary-level">-</dd>
            </div>
            <div>
              <dt>Extra</dt>
              <dd id="summary-extra">-</dd>
            </div>
          </dl>

          <div class="summary-total">
            <span>Totaalprijs</span>
            <strong id="summary-total">-</strong>
          </div>
          <p class="summary-note">Inclusief eventuele toeslagen</p>
          <button class="primary-btn" id="submit-btn" type="button">Inschrijven</button>
          <button class="secondary-btn" id="reset-btn" type="button">Nieuwe inschrijving</button>
          <p class="error" id="error-message" role="alert"></p>
        </div>
      </section>
    </main>

    <script src="app.js" defer></script>
  </body>
</html>
