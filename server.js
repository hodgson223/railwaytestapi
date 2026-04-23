const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Railway test API is running");
});

app.get("/api/posts", (req, res) => {
  res.json([
    {
      _id: "1",
      title: "Test post",
      excerpt: "This is test JSON from Railway",
      content: "If you can see this, the API works.",
      category: "Test",
      status: "Published",
      createdAt: new Date().toISOString(),
      image: ""
    }
  ]);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});