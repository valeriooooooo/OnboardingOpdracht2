const API_URL = "http://localhost/OnboardingOpdracht2/submit.php";

const state = {
  data: null,
  selection: {
    workshopId: null,
    levelId: null,
    extraId: null,
  },
  status: "idle",
  error: "",
};

const workshopOptions = document.getElementById("workshop-options");
const levelOptions = document.getElementById("level-options");
const extraOptions = document.getElementById("extra-options");

const summaryWorkshop = document.getElementById("summary-workshop");
const summaryLevel = document.getElementById("summary-level");
const summaryExtra = document.getElementById("summary-extra");
const summaryTotal = document.getElementById("summary-total");
const successMessage = document.getElementById("success-message");

const submitBtn = document.getElementById("submit-btn");
const resetBtn = document.getElementById("reset-btn");
const errorMessage = document.getElementById("error-message");
const formPanel = document.getElementById("form-panel");

function formatPrice(value) {
  return new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
  }).format(value);
}

function getSelected(list, id) {
  if (!list || !id) {
    return null;
  }
  return list.find((item) => item.id === id) || null;
}

function calculateTotal() {
  const workshop = getSelected(state.data.workshops, state.selection.workshopId);
  const level = getSelected(state.data.levels, state.selection.levelId);
  const extra = getSelected(state.data.extras, state.selection.extraId);

  return [workshop?.price || 0, level?.surcharge || 0, extra?.surcharge || 0].reduce(
    (sum, value) => sum + value,
    0
  );
}

function updateSummary() {
  const workshop = getSelected(state.data.workshops, state.selection.workshopId);
  const level = getSelected(state.data.levels, state.selection.levelId);
  const extra = getSelected(state.data.extras, state.selection.extraId);

  summaryWorkshop.textContent = workshop ? workshop.title : "-";
  summaryLevel.textContent = level ? level.title : "-";
  summaryExtra.textContent = extra ? extra.title : "-";
  summaryTotal.textContent = formatPrice(calculateTotal());
}

function renderWorkshops() {
  const markup = state.data.workshops
    .map((workshop) => {
      const isSelected = workshop.id === state.selection.workshopId;
      const classes = isSelected ? "option-card is-selected" : "option-card";

      return `
        <button class="${classes}" data-workshop="${workshop.id}" type="button">
          <span>${workshop.title}</span>
          <small>${workshop.duration} - ${formatPrice(workshop.price)}</small>
        </button>
      `;
    })
    .join("");

  workshopOptions.innerHTML = markup;
}

function renderLevels() {
  const markup = state.data.levels
    .map((level) => {
      const isSelected = level.id === state.selection.levelId;
      const classes = isSelected ? "radio-option is-selected" : "radio-option";
      const surchargeLabel = level.surcharge ? `+ ${formatPrice(level.surcharge)}` : "";

      return `
        <label class="${classes}">
          <input type="radio" name="level" value="${level.id}" ${
            isSelected ? "checked" : ""
          } />
          <span>${level.title} ${surchargeLabel}</span>
        </label>
      `;
    })
    .join("");

  levelOptions.innerHTML = markup;
}

function renderExtras() {
  const markup = state.data.extras
    .map((extra) => {
      const isSelected = extra.id === state.selection.extraId;
      const classes = isSelected ? "radio-option is-selected" : "radio-option";
      const surchargeLabel = extra.surcharge ? `+ ${formatPrice(extra.surcharge)}` : "";

      return `
        <label class="${classes}">
          <input type="radio" name="extra" value="${extra.id}" ${
            isSelected ? "checked" : ""
          } />
          <span>${extra.title} ${surchargeLabel}</span>
        </label>
      `;
    })
    .join("");

  extraOptions.innerHTML = markup;
}

function renderState() {
  if (!state.data) {
    summaryWorkshop.textContent = "-";
    summaryLevel.textContent = "-";
    summaryExtra.textContent = "-";
    summaryTotal.textContent = "-";
    errorMessage.textContent = state.error;
    submitBtn.disabled = true;
    return;
  }

  renderWorkshops();
  renderLevels();
  renderExtras();
  updateSummary();
  errorMessage.textContent = state.error;

  submitBtn.disabled = state.status === "submitting";
  submitBtn.textContent = state.status === "submitting" ? "Bezig..." : "Inschrijven";

  if (state.status === "success") {
    formPanel.classList.add("is-hidden");
    submitBtn.classList.add("is-hidden");
    resetBtn.style.display = "block";
    successMessage.classList.remove("is-hidden");
  } else {
    formPanel.classList.remove("is-hidden");
    submitBtn.classList.remove("is-hidden");
    resetBtn.style.display = "none";
    successMessage.classList.add("is-hidden");
  }
}

function setDefaultSelection() {
  state.selection.workshopId = state.data.workshops[0]?.id || null;
  state.selection.levelId = state.data.levels[0]?.id || null;
  state.selection.extraId = state.data.extras[0]?.id || null;
}

function updateSelection(key, value) {
  state.selection[key] = value;
  state.error = "";
  renderState();
}

async function submitEnrollment() {
  state.status = "submitting";
  state.error = "";
  renderState();

  const payload = {
    workshopId: state.selection.workshopId,
    levelId: state.selection.levelId,
    extraId: state.selection.extraId,
    school: "",
  };

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Response not OK");
    }

    state.status = "success";
    renderState();
  } catch (error) {
    state.status = "idle";
    state.error = "Er is iets misgegaan. Probeer het opnieuw.";
    renderState();
  }
}

function resetForm() {
  state.status = "idle";
  state.error = "";
  setDefaultSelection();
  renderState();
}

function attachListeners() {
  workshopOptions.addEventListener("click", (event) => {
    const target = event.target.closest("[data-workshop]");
    if (!target) {
      return;
    }
    updateSelection("workshopId", target.dataset.workshop);
  });

  levelOptions.addEventListener("change", (event) => {
    if (event.target.name === "level") {
      updateSelection("levelId", event.target.value);
    }
  });

  extraOptions.addEventListener("change", (event) => {
    if (event.target.name === "extra") {
      updateSelection("extraId", event.target.value);
    }
  });

  submitBtn.addEventListener("click", submitEnrollment);
  resetBtn.addEventListener("click", resetForm);
}

async function loadData() {
  try {
    const response = await fetch("data.json");
    if (!response.ok) {
      throw new Error("Data not found");
    }
    state.data = await response.json();
    setDefaultSelection();
    renderState();
  } catch (error) {
    state.error = "Kan de data niet laden. Controleer data.json.";
    renderState();
  }
}

attachListeners();
loadData();
