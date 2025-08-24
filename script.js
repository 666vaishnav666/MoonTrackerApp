/* ============================
   CONFIG: Your image filenames
   ============================

   ⚠️ IMPORTANT: Use RELATIVE paths like "images/..."
   so it works when opening index.html directly.
   (Leading slash "/images/..." expects a server root.)
*/
const moonImages = {
  "New Moon": "images/NewMoon.jpg",
  "Waxing Crescent": "images/WaxingCrescent.jpg",
  "First Quarter": "images/FirstQuarter.jpg",
  "Waxing Gibbous": "images/WaxingGibbous.jpg",
  "Full Moon": "images/FullMoon.jpg",
  "Waning Gibbous": "images/WaningGibbous.jpg",
  "Last Quarter": "images/LastQuarter.jpg",
  "Waning Crescent": "images/WaningCrescent.jpg" // fixed spelling
};

/* =====================================================
   Accurate moon phase calculation (Julian Date method)
   Returns one of the 8 phase names above
   ===================================================== */
function getMoonPhaseName(date) {
  // Convert to Julian Day (UTC)
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth() + 1; // 1..12
  const d = date.getUTCDate() + date.getUTCHours() / 24 + date.getUTCMinutes() / 1440 + date.getUTCSeconds() / 86400;

  let yy = y;
  let mm = m;
  if (mm <= 2) { yy -= 1; mm += 12; }

  const A = Math.floor(yy / 100);
  const B = 2 - A + Math.floor(A / 4);

  const JD =
    Math.floor(365.25 * (yy + 4716)) +
    Math.floor(30.6001 * (mm + 1)) +
    d + B - 1524.5;

  // Days since known new moon (Jan 6, 2000 18:14 UT; JD ≈ 2451550.1)
  const daysSinceNew = JD - 2451550.1;
  const synodicMonth = 29.53058867;
  const lunarAge = (daysSinceNew % synodicMonth + synodicMonth) % synodicMonth; // 0..29.53

  // Map lunar age to phase names
  if (lunarAge < 1.84566) return "New Moon";
  if (lunarAge < 5.53699) return "Waxing Crescent";
  if (lunarAge < 9.22831) return "First Quarter";
  if (lunarAge < 12.91963) return "Waxing Gibbous";
  if (lunarAge < 16.61096) return "Full Moon";
  if (lunarAge < 20.30228) return "Waning Gibbous";
  if (lunarAge < 23.99361) return "Last Quarter";
  if (lunarAge < 27.68493) return "Waning Crescent";
  return "New Moon";
}

/* ============================
   Render: Today (on page load)
   ============================ */
function renderToday() {
  const now = new Date();

  // Date & Time
  const dateEl = document.getElementById("today-date");
  const timeEl = document.getElementById("today-time");
  dateEl.textContent = now.toDateString();
  timeEl.textContent = now.toLocaleTimeString();

  // Phase
  const phaseName = getMoonPhaseName(now);
  const imgEl = document.getElementById("today-img");
  const labelEl = document.getElementById("today-label");

  imgEl.src = moonImages[phaseName];
  imgEl.alt = phaseName;
  labelEl.textContent = phaseName;

  // Optional: fallback if an image is missing
  imgEl.onerror = () => {
    imgEl.style.display = "none";
    labelEl.textContent = `${phaseName} (image missing)`;
  };
}

/* =====================================
   Render: Next 7 days (on button click)
   ===================================== */
function renderNext7Days() {
  const container = document.getElementById("next-days");
  container.innerHTML = ""; // refresh

  const today = new Date();
  for (let i = 1; i <= 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);

    const phaseName = getMoonPhaseName(d);
    const card = document.createElement("div");
    card.className = "day-card";

    const dateP = document.createElement("p");
    dateP.className = "date";
    dateP.textContent = d.toDateString();

    const img = document.createElement("img");
    img.src = moonImages[phaseName];
    img.alt = phaseName;
    img.onerror = () => {
      img.style.display = "none";
      phaseP.textContent = `${phaseName} (image missing)`;
    };

    const phaseP = document.createElement("p");
    phaseP.className = "phase";
    phaseP.textContent = phaseName;

    card.append(dateP, img, phaseP);
    container.appendChild(card);
  }
}

/* ===================
   Initialize the app
   =================== */
document.addEventListener("DOMContentLoaded", () => {
  // Show today's info
  renderToday();

  // Live clock (optional, nice UX)
  setInterval(() => {
    const t = new Date();
    document.getElementById("today-time").textContent = t.toLocaleTimeString();
  }, 1000);

  // Button handler
  document.getElementById("nextBtn").addEventListener("click", renderNext7Days);
});
