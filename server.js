import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// 📁 Dossier public
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "public")));

// =====================
// API ANALYSE DE VOL
// =====================
app.post("/flight-info", async (req, res) => {
  const { flightNumber, finalDestination } = req.body;

  if (!flightNumber) {
    return res.status(400).json({ error: "Numéro de vol manquant" });
  }

  // 🔁 MODE SIMULATION (pour tests publics)
  const minutesToBoarding = Math.floor(Math.random() * 30) + 1;
  const hasStopover = flightNumber.startsWith("TK");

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

// =====================
// PAGE PRINCIPALE
// =====================
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// =====================
// LANCEMENT SERVEUR
// =====================
const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 IA Aéroport active sur le port ${PORT}`);
});
