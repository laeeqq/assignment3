const fs = require("node:fs");
const path = require("node:path");

const file = "paintings-nested.json";
const jsonPath = path.join(__dirname, "../data", file);

const content = fs.readFileSync(jsonPath, "utf8");
const dataArray = JSON.parse(content);

module.exports = dataArray;