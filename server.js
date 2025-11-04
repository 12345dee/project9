const express = require('express');
const app = express();
const port = 80;

app.get('/', (req, res) => {
  res.send('<h1>Hello Deepak! 🚀 Jenkins CI/CD pipeline is working!</h1>');
});

app.listen(port, () => {
  console.log(`App running on http://localhost:${port}`);
});
