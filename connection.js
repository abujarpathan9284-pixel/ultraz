const mysql = require("mysql2");
const util = require("util");

const conn = mysql.createConnection({
    host: "bnzyemaewpmb0gelxvbe-mysql.services.clever-cloud.com",
    user :"u2egkuwbmhtcpoow",
    password :"VJ1oxTbLkLKtoxb7DTUj",
    database :"bnzyemaewpmb0gelxvbe"
});


const exe = util.promisify(conn.query).bind(conn);

module.exports = exe;