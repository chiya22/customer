const path = require("path");
const log4js = require("log4js");

log4js.configure(path.join(__dirname, "../config/log4js-config.json"));

module.exports = log4js.getLogger();
