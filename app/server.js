const express = require('express');
const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
  res.json({
    project: "Docker CI/CD with GitHub Actions",
    author: "Vivek Patel",
    role: "Junior DevOps Engineer",
    message: "This image was built through an automated GitHub Actions workflow."
  });
});

app.get('/health', (req, res) => {
  res.json({ status: "healthy" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});