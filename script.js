const fields = [
  "Density","Age","Weight","Height","Neck","Chest","Abdomen","Hip",
  "Thigh","Knee","Ankle","Biceps","Forearm","Wrist"
];

const resultDiv = document.getElementById('result');

const showMessage = (msg, type = "info") => {
  resultDiv.className = `msg ${type}`;
  resultDiv.textContent = msg;
};

document.getElementById('predictBtn').addEventListener('click', async () => {
  const data = {};
  let missingField = false;

  // Validate + collect
  fields.forEach(f => {
    const val = document.getElementById(f).value.trim();
    if (!val) missingField = true;
    data[f] = Number(val);
  });

  if (missingField) {
    showMessage("Please fill all input fields.", "error");
    return;
  }

  showMessage("Predicting...", "loading");

  try {
    const resp = await fetch('/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const json = await resp.json();

    if (resp.ok) {
      showMessage(`Predicted Body Fat %: ${json.predicted_body_fat}`, "success");
    } else {
      showMessage(`Error: ${json.error || JSON.stringify(json)}`, "error");
    }
  } catch (err) {
    showMessage(`Request failed: ${err.message}`, "error");
  }
});

// Example filler
document.getElementById('fillExample').addEventListener('click', () => {
  const ex = {
    Density: 1.0708, Age: 23, Weight: 154.25, Height: 67.75, Neck: 36.2,
    Chest: 93.1, Abdomen: 85.2, Hip: 94.5, Thigh: 59.0, Knee: 37.3,
    Ankle: 21.9, Biceps: 32.0, Forearm: 27.4, Wrist: 17.1
  };
  Object.entries(ex).forEach(([k, v]) => {
    document.getElementById(k).value = v;
  });
  showMessage("Example values filled ✓", "success");
});
