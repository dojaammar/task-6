
const fs = require('fs');
const path = require('path');

function writeJSONFile(filename, data) {
  const filePath = path.join(__dirname, '../../', filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  return filePath;
}
module.exports = { writeJSONFile };
