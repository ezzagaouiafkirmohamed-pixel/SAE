const fs = require("fs");
const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const code = html.match(/<script id="moteur">([\s\S]*?)<\/script>/)[1];
eval(code + "\nmodule.exports = { analyser, decouperEnPhrases, retirerGuillemets };");
