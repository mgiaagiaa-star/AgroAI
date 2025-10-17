const baseURL = "https://agroaiproject-default-rtdb.europe-west1.firebasedatabase.app/";

async function loadSensor() {
  try {
    const res = await fetch(`${baseURL}/esp32_readings.json`);
    const data = await res.json();
    if (data) {
      document.getElementById("temp").textContent = data.temperature ?? "--";
      document.getElementById("hum").textContent = data.humidity ?? "--";
      document.getElementById("soil").textContent = data.soil_moisture ?? "--";
      document.getElementById("sensorTime").textContent = new Date(data.timestamp).toLocaleString();
    }
  } catch (err) {
    console.error("Error loading ESP32 data:", err);
  }
}

async function loadImages() {
  try {
    const res = await fetch(`${baseURL}/drone_data.json`);
    const data = await res.json();
    const container = document.getElementById('content');
    container.innerHTML = "";

    if (!data) {
      container.innerHTML = "<p>No data found in Firebase.</p>";
      return;
    }

    for (let key in data) {
      const item = data[key];
      const imageUrl = item.file_url || "";
      const timestamp = item.timestamp ? new Date(item.timestamp).toLocaleString() : "Unknown";

      container.innerHTML += `
        <div class="card">
          <img src="${imageUrl}" alt="Drone Image">
          <p><b>Timestamp:</b> ${timestamp}</p>
        </div>
      `;
    }
  } catch (err) {
    console.error("Error loading drone data:", err);
  }
}

// Load both every 10 seconds
function refreshAll() {
  loadSensor();
  loadImages();
}

refreshAll();
setInterval(refreshAll, 10000);
