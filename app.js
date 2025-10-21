
const express = require('express');
const morgan = require('morgan');
require('dotenv').config();
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(morgan('dev'));
app.get('/', (req, res) => {
  res.send('work');
});
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
