const express = require("express");
const cors = require("cors");

const app = express();

// enable CORS
app.use(cors());

// root test route
app.get("/", (req, res) => {
  res.send("Timestamp Microservice is running");
});

// API endpoint
app.get("/api/:date?", (req, res) => {
  let dateParam = req.params.date;

  let date;

  // If no date is provided → current time
  if (!dateParam) {
    date = new Date();
  } 
  // If only numbers → treat as Unix timestamp (milliseconds)
  else if (/^\d+$/.test(dateParam)) {
    date = new Date(parseInt(dateParam));
  } 
  // Otherwise treat as date string
  else {
    date = new Date(dateParam);
  }

  // Invalid date check
  if (date.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

// start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});