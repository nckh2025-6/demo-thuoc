const express = require('express');
const fs = require('fs');
const csv = require('csv-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());

// Phục vụ file HTML frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'drug-interaction-checker.html'));
});

// API trả danh sách tương tác
app.get('/interactions', (req, res) => {
  const results = [];
fs.createReadStream(path.join(__dirname, 'data', 'drug_interactions.csv'))
  .pipe(csv({ separator: ';' }))  // <-- thêm cái này
  .on('data', (data) => results.push(data))
  .on('end', () => {
    res.json(results);
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
