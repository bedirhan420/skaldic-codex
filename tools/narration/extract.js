// Skaldic Codex — seslendirme metinlerini veri dosyalarından çıkarır.
// Kullanım: node tools/narration/extract.js > tools/narration/scripts.json
// Her sahne için: { film, i, text (ekrandaki metin), say (seslendirilecek, okunuşu düzeltilmiş metin), id (içerik özeti) }
const fs = require("fs"), vm = require("vm"), path = require("path"), crypto = require("crypto");
const root = path.resolve(__dirname, "../..");
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
for (const f of ["js/data-myth.js", "js/data-battles.js", "js/data-films.js", "js/data-myth-stage.js"]) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
const SC = ctx.SC;

// İskandinav ve yabancı adların Türkçe okunuşu (seslendirme için)
const PRON = {
  "Þórr'u": "Tor'u", "Þórr'un": "Tor'un", "Þórr": "Tor", "Óðinn": "Odin", "Ásgarðr'ın": "Asgard'ın", "Ásgarðr'a": "Asgard'a", "Ásgarðr'da": "Asgard'da", "Ásgarðr": "Asgard", "Miðgarðr'ın": "Midgard'ın", "Miðgarðr": "Midgard",
  "Jǫtunheimr'a": "Yotunheym'e", "Jǫtunheimr": "Yotunheym", "Niflheimr'daki": "Niflheym'deki", "Niflheimr": "Niflheym", "Niflhel'e": "Niflhel'e", "Múspellsheimr'dan": "Muspelsheym'den", "Múspellsheimr": "Muspelsheym", "Vanaheimr'a": "Vanaheym'e", "Vanaheimr'dır": "Vanaheym'dir", "Vanaheimr": "Vanaheym",
  "Yggdrasill": "İgdrasil", "Hǫðr'ün": "Höd'ün", "Hǫðr": "Höd", "Hœnir": "Hönir", "Lóðurr": "Lodur", "Njǫrðr": "Niyord", "Jǫrmungandr'ı": "Yörmungand'ı", "Jǫrmungandr": "Yörmungand", "Týr'ın": "Tür'ün", "Týr": "Tür",
  "Heimdallr": "Heymdal", "Völuspá'ya": "Völuspa'ya", "Völuspá": "Völuspa", "Gjallarhorn'u": "Gyallarhorn'u", "Gjallarbrú": "Gyallarbru", "Skǫll": "Sköl", "Hróðvitnisson": "Hrodvitnisson", "Víðarr": "Vidar", "Váli": "Vali", "Móði": "Modi", "Gimlé": "Gimle",
  "Níðhǫggr": "Nidhög", "Niðafjǫll'den": "Nidafyöl'den", "Lífþrasir": "Liftrasir", "Líf": "Lif", "Hoddmímir": "Hodmimir", "Iðavǫllr'de": "İdavöl'de", "Iðavǫllr": "İdavöl", "Hermóðr": "Hermod", "Sleipnir'e": "Sleypnir'e", "Sleipnir": "Sleypnir", "Svaðilfari'nin": "Svadilfari'nin", "Svaðilfari": "Svadilfari",
  "Gullveig'i": "Gulveyg'i", "Gullveig": "Gulveyg", "Suttungr'un": "Suttung'un", "Suttungr": "Suttung", "Gunnlǫð'ü": "Günlöd'ü", "Gunnlǫð": "Günlöd", "Bǫlverkr": "Bölverk", "Óðrerir": "Odrerir", "Boðn": "Bodn", "Són": "Son", "Hnitbjǫrg": "Hnitbyörg",
  "Fjalarr": "Fyalar", "Galarr": "Galar", "Gillingr'i": "Gilling'i", "Lœðingr'i": "Löding'i", "Lœðingr'den": "Löding'den", "Drómi'yi": "Dromi'yi", "Skírnir'i": "Skirnir'i", "Skírnir'e": "Skirnir'e", "Gjǫll": "Gyöl", "Þviti": "Tviti", "Ván": "Van", "Angrboða'dan": "Angrboda'dan",
  "Ægir'in": "Egir'in", "Fimafengr'i": "Fimafeng'i", "Lokasenna": "Lokasena", "Fránangr": "Franang", "Skaði": "Skadi", "Hliðskjálf'ten": "Hlidskyalf'ten", "Þǫkk": "Tök", "Ymir'in": "İmir'in", "Ymir'i": "İmir'i", "Ymir": "İmir", "Auðumbla": "Audumbla", "Búri'nin": "Buri'nin", "Búri": "Buri", "Vé": "Ve",
  "Élivágar": "Elivagar", "Norðri": "Nordri", "Suðri": "Sudri", "ǫnd": "önd", "óðr": "odr", "Hár'ın": "Har'ın", "Mjǫllnir'i": "Myölnir'i", "Mjǫllnir": "Myölnir", "Mímir'in": "Mimir'in", "Mímir": "Mimir", "Hrymr": "Hrimr", "Surtr'un": "Surt'un", "Surtr'a": "Surt'a", "Surtr": "Surt", "Garmr": "Garm",
  "Vígríðr": "Vigrid", "einherjar'ı": "eynheryar'ı", "Valhǫll'ün": "Valhal'ın", "Bifrǫst'ün": "Bifröst'ün", "Bifrǫst": "Bifröst", "Gylfaginning'e": "Gülfaginning'e", "Fimbulvetr": "Fimbulvetr", "Baldr'ı": "Baldur'u", "Baldr'ın": "Baldur'un", "Baldr": "Baldur", "Freyja": "Freya", "Freyr": "Frey",
  "Kvasir'in": "Kvasir'in", "lúðr": "ludr", "lá ok litu góða": "la ok litu goda", "Fólkvíg fyrst í heimi": "folkvig fürst i heymi", "mistilteinn": "mistilteyn", "skáldfífla hlutr": "skaldfifla hlutr", "gullnar tǫflur'u": "gulnar töflur'u", "Jǫrð ór ægi iðjagrœna": "yörd or egi idyagröna",
  "Þjazi'yi": "Tyatsi'yi", "Þjazi'nin": "Tyatsi'nin", "Þjazi": "Tyatsi", "Þrymheimr'da": "Trimheym'de", "Þrymheimr": "Trimheym", "Nóatún'da": "Noatun'da", "Njǫrðr'ün": "Niyord'un", "Skaði'yi": "Skadi'yi", "Skaði'nin": "Skadi'nin", "Skaði": "Skadi", "öndurdís": "öndurdis",
  "Ívaldi'nin": "İvaldi'nin", "Skíðblaðnir'i": "Skidbladnir'i", "Skíðblaðnir": "Skidbladnir", "Gungnir'i": "Gungnir'i", "Brokkr'a": "Brok'a", "Brokkr'u": "Brok'u", "Brokkr": "Brok", "Eitri": "Eytri", "Gullinbursti'yi": "Gulinbursti'yi", "Gullinbursti": "Gulinbursti", "Draupnir'i": "Draupnir'i", "Mjǫllnir'dir": "Myölnir'dir",
  "Útgarða-Loki": "Utgarda Loki", "Útgarðr'a": "Utgard'a", "Útgarðr": "Utgard", "Skrýmir'i": "Skrimir'i", "Skrýmir'in": "Skrimir'in", "Skrýmir": "Skrimir", "Þjálfi": "Tyalfi", "Röskva'yı": "Röskva'yı",
  "Þrymr'ı": "Trim'i", "Þrymr": "Trim", "Brísingamen": "Brisingamen", "Vingþórr": "Vingtor", "Jǫrð'ün": "Yörd'ün", "Freyja'yı": "Freya'yı", "Freyja'dan": "Freya'dan", "Freyja'nın": "Freya'nın", "Heimdallr'ın": "Heymdal'ın",
  // tarihî savaşlar
  "Eoforwic": "Eoforviç", "Jórvík": "Yorvik", "Ecgberht'i": "Ekbert'i", "Ælla": "Ella", "Osberht": "Osbert", "Ouse": "Uz", "Hafrsfjord": "Hafrsfyord", "Eiríkr": "Eirik", "Súlki": "Sulki", "Kjǫtvi": "Kyötvi", "Þórir": "Torir", "Haraldskvæði'ye": "Haraldskvedi'ye",
  "úlfheðnar'ın": "ulfhednar'ın", "Rǫgnvaldr": "Rögnvald", "Jæren'e": "Yeren'e", "Jæren": "Yeren", "Eysteinn": "Eysteyn", "Orrahríð": "Orrahrid", "Landeyðan": "Landeydan", "Pevensey'e": "Pevenzi'ye", "Shetland": "Şetland", "Scarborough'yu": "Skarboro'yu", "Charlemagne'ın": "Şarlman'ın",
  "Charles": "Şarl", "Saint-Germain-des-Prés'nin": "Sen Jermen de Pre'nin", "Saint-Denis": "Sen Deni", "Seine": "Sen", "Rouen'u": "Ruan'ı", "Bamburgh'dan": "Bamburg'dan", "Alcuin": "Alkuin", "Hordaland": "Hordaland", "Snorri'ye": "Snorri'ye", "Hardrada": "Hardrada", "Tostig": "Tostig", "William": "Vilyım", "Hastings'te": "Heystings'te",
  "Derwent": "Dervent", "Riccall'daki": "Rikal'daki", "Riccall'dan": "Rikal'dan", "Riccall'a": "Rikal'a", "Tadcaster'a": "Tadkaster'a", "Fulford'da": "Fulford'da", "Morcar'ı": "Morkar'ı", "Lindisfarne": "Lindisfarn", "Northumbria": "Nortambriya", "Cuthbert'i": "Katbert'i"
};
const CHARMAP = { þ: "t", Þ: "T", ð: "d", Ð: "D", ǫ: "ö", Ǫ: "Ö", æ: "e", Æ: "E", œ: "ö", ø: "ö", á: "a", Á: "A", é: "e", í: "i", Í: "İ", ó: "o", Ó: "O", ú: "u", Ú: "U", ý: "i", ǽ: "e" };
const keys = Object.keys(PRON).sort((a, b) => b.length - a.length);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const pron = (s) => {
  let o = s.replace(/·/g, ",").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/…/g, ".").replace(/(\d)'(ler|lar)\s*[–—]\s*(\d)/g, "$1'$2 ile $3").replace(/\s*[–—]\s*/g, ", ");
  for (const k of keys) o = o.replace(new RegExp("(^|[^\\p{L}])" + esc(k) + "(?![\\p{L}])", "gu"), (m, p) => p + PRON[k]);
  o = o.replace(/[þÞðÐǫǪæÆœøáÁéíÍóÓúÚýǽ]/g, (c) => CHARMAP[c] || c);
  return o.replace(/\s+/g, " ").trim();
};

const out = [];
const add = (film, title, sub, scenes) => scenes.forEach((sc, i) => {
  const pre = i === 0 ? title + ". " + (sub ? String(sub).replace(/·/g, ",") + ". " : "") : "";
  const text = pre + sc.text;
  const say = pron(text);
  const id = crypto.createHash("sha1").update(say).digest("hex").slice(0, 10);
  out.push({ film, i, text, say, id });
});
(SC.films || []).forEach((f) => { const b = (SC.battles || []).find((x) => x.id === f.battle); add(f.id, f.title, b ? b.date + " · " + b.place : f.year, f.scenes); });
(SC.mythFilms || []).forEach((f) => add(f.id, f.title, f.sub, f.scenes));
process.stdout.write(JSON.stringify(out, null, 1));
