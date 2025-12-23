import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(cors());
app.use(express.json());

// chemins
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// servir le HTML
app.use(express.static(path.join(__dirname, "public")));

// =======================
// API IA — ANALYSE VOL
// =======================
app.post("/flight-info", (req, res) => {
  const { flightNumber, finalDestination, passengerType } = req.body;

  const minutesToBoarding = Math.floor(Math.random() * 30) + 1;
  const hasStopover = passengerType === "transit";

  let risk = "Situation normale";
  let instruction = "Entrez calmement dans l’aéroport et dirigez-vous vers l’enregistrement.";

  if (minutesToBoarding <= 10) {
    risk = "Risque élevé";
    instruction = "Dirigez-vous immédiatement vers la porte d’embarquement.";
  }

  res.json({
    flightNumber,
    finalDestination,
    minutesToBoarding,
    hasStopover,
    risk,
    instruction
  });
});

// =======================
// PAGE PRINCIPALE
// =======================
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// =======================
app.listen(3000, "0.0.0.0", () => {
  console.log("🚀 IA Aéroport active sur le réseau");
  console.log("➡️ PC : http://localhost:3000");
  console.log("➡️ Téléphone : http://172.20.10.7:3000");
});
