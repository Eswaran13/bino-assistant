const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Bino Smart Keyword Assistant is Live");
});

app.post("/search", (req, res) => {
  const keyword = req.body.message?.toLowerCase();

  const data = {
    "bike service": ["Local bike service", "Emergency roadside help"],
    "electrician": ["Home electrician", "24/7 electrical support"]
  };

  res.json({
    result: data[keyword] || ["No results found"]
  });
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server running");
});
