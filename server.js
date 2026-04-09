const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = 5000;

let experiments = [
  { id: 1, name: "Latency Test" },
  { id: 2, name: "CPU Stress" }
];

// Get experiments
app.get("/experiments", (req, res) => {
  res.json(experiments);
});

// Run experiment
app.get("/run/:id", (req, res) => {
  const id = req.params.id;
  res.json({ message: `Experiment ${id} executed!` });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});