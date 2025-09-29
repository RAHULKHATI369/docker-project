const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send(`
    <form action="/submit" method="POST">
      <input type="text" name="itemName" placeholder="Item Name" required />
      <input type="text" name="itemDescription" placeholder="Item Description" required />
      <button type="submit">Submit</button>
    </form>
  `);
});

app.post("/submit", async (req, res) => {
  const { itemName, itemDescription } = req.body;
  try {
    const response = await axios.post("http://backend:5000/submittodoitem", {
      itemName,
      itemDescription,
    });
    res.send(`Submitted successfully: ${JSON.stringify(response.data)}`);
  } catch (error) {
    res.send("Error: " + error.message);
  }
});

app.listen(3000, () => console.log("Frontend running on http://localhost:3000"));
