const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());
app.use(express.static("public"));

app.get("/appointments", (req, res) => {
  const data = fs.readFileSync("appointments.json");
  res.json(JSON.parse(data));
});

app.post("/book", (req, res) => {
  const appointments = JSON.parse(fs.readFileSync("appointments.json"));

  const newAppointment = {
    id: appointments.length + 1,
    name: req.body.name,
    problem: req.body.problem,
    status: "Waiting"
  };

  appointments.push(newAppointment);
  fs.writeFileSync("appointments.json", JSON.stringify(appointments, null, 2));

  res.send("Appointment Booked");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
