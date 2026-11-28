const { analyser, decouperEnPhrases, retirerGuillemets } = require("./charger_moteur.js");

const attendus = [
  ["« Un cocktail 100 % éco-responsable »", "R1", "ROUGE"],
  ["« Une maison neutre en carbone grâce à nos projets de compensation »", "R2", "ROUGE"],
  ["« Flacon en verre recyclable »", "R4", "ORANGE"],
  ["« Notre label maison Green Spirit garantit des pratiques durables »", "R3", "ROUGE"],
  ["« Savoir-faire français depuis 1912 »", "R4", "ORANGE"],
  ["« Un parfum sans CFC »", "R6", "ROUGE"],
  ["« Biodégradable en quelques semaines »", "R7", "ROUGE"],
  ["« D'ici 2030, nous visons une énergie 100 % renouvelable »", "R5", "ORANGE"],
  ["« Une gamme inspirée par la nature »", "R8", "ORANGE"],
  ["« Notre usine est conforme aux normes en vigueur »", "R6", "ROUGE"],
  ["« Nos bobines mesurent 12 cm de large »", "R9", "VERT"],
  ["« Livré avec un livret d'utilisation »", "R9", "VERT"]
];

let echecs = 0;
for (const [texte, regle, verdict] of attendus) {
  const r = analyser(texte, false)[0];
  const ok = r && r.regle === regle && r.verdict === verdict;
  if (!ok) {
    echecs++;
    console.log(`ÉCHEC: "${texte}" -> obtenu ${r ? r.regle + "/" + r.verdict : "undefined"}, attendu ${regle}/${verdict}`);
  }
}

const bloc = "Phrase une. Phrase deux ! Et phrase trois ?";
const decoupe = decouperEnPhrases(bloc);
if (decoupe.length !== 3) { echecs++; console.log("ÉCHEC découpage:", decoupe); }

if (retirerGuillemets("« Flacon en verre recyclable »") !== "Flacon en verre recyclable") {
  echecs++; console.log("ÉCHEC guillemets");
}
if (retirerGuillemets('"Sans sucre"') !== "Sans sucre") { echecs++; console.log("ÉCHEC guillemets droits"); }

if (echecs === 0) {
  console.log("OK: " + attendus.length + " cas de classification + découpage + guillemets passent.");
} else {
  console.log(echecs + " échec(s).");
  process.exit(1);
}
