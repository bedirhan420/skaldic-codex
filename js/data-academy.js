// Skaldic Codex — Eski Norsça Akademisi (4 seviye) ve Kenning Atölyesi
window.SC = window.SC || {};

SC.levels = [
  {
    id: 1, title: "Fonoloji ve Alfabe", on: "Hljóðfræði ok stafróf",
    intro: "Eski Norsça, Latin alfabesine 12. yüzyılda uyarlanmış, birkaç özel harfle zenginleşmiş bir yazıyla kayda geçti. Modern ders kitaplarının kullandığı ‘normalize’ yazım, 13. yüzyıl İzlandacasına dayanır. Bu derste harfleri, ünlü uzunluğunu ve ses değişimlerinin mantığını öğreneceksin.",
    sections: [
      { h: "Özel harfler", table: { head: ["Harf", "Adı", "Ses (IPA)", "Türkçe yaklaşık", "Örnek"], rows: [
        ["Þ þ", "Thorn (þorn)", "/θ/", "Peltek ‘s’; dil dişler arasında (İng. think)", "Þórr — Thor"],
        ["Ð ð", "Eth (eð)", "/ð/", "Ötümlü peltek ‘z’ (İng. this); kelime başında görülmez", "Óðinn — Odin"],
        ["Æ æ", "Ash (æsc)", "/ɛː/", "Uzun, açık ‘e’ (Türkçe ‘eee’ gibi, daha açık)", "Æsir — tanrılar"],
        ["Ø ø", "Ö", "/ø/", "Türkçe ‘ö’ — tanıdık bir ses!", "døkkr — karanlık"],
        ["Œ œ", "Uzun ö", "/øː/", "Uzun ‘ö’", "dœma — yargılamak"],
        ["Ǫ ǫ", "O-ogonek", "/ɔ/", "Açık ‘o’ (ağzı daha açık), a'nın u-umlautı", "lǫgr — su; Ragnarǫk"],
        ["R (son ses -r)", "Yalın hal eki", "/r/", "Hafif çarpmalı ‘r’; Proto-Norsça *-z'den", "úlfr — kurt"]
      ]}},
      { h: "Uzun ve kısa ünlüler", p: "Akut aksan (´) ünlünün uzun olduğunu gösterir ve anlamı değiştirebilir. Uzunluk vurgudan bağımsızdır: Eski Norsçada vurgu her zaman kelimenin ilk hecesindedir.", table: { head: ["Kısa", "Uzun", "Fark örneği"], rows: [
        ["a /a/", "á /aː/", "far ‘yolculuk’ — fár ‘tehlike’"],
        ["e /e/", "é /eː/", "verr ‘koca’ — vér ‘biz’"],
        ["i /i/", "í /iː/", "litr ‘renk’ — lítr ‘bakar’ (líta)"],
        ["o /o/", "ó /oː/", "hof ‘tapınak’ — hóf ‘ölçülülük’"],
        ["u /u/", "ú /uː/", "full ‘dolu’ — fúll ‘pis kokulu’"],
        ["y /y/", "ý /yː/", "y = Türkçe ‘ü’; ý = uzun ‘ü’ (Týr)"]
      ]}},
      { h: "i-umlaut: ses değişiminin mantığı", p: "Proto-Norsçada bir sonraki hecede bulunan -i- ya da -j- sesi, önündeki ünlüyü ‘öne’ çekti; ardından bu -i- çoğunlukla düştü ama izini bıraktı. Türkçedeki ünlü uyumuna benzer bir asimilasyon düşün — ama tersine, sonraki ses öncekini etkiler. Bu yüzden çekimlerde ünlüler değişir.", table: { head: ["Ünlü", "i-umlaut sonrası", "Örnek"], rows: [
        ["a", "e", "maðr ‘adam’ → menn ‘adamlar’ (< *manniz)"],
        ["á", "æ", "hár ‘uzun boylu’ → hæri ‘daha uzun’"],
        ["o", "ø", "koma ‘gelmek’ → kømr ‘gelir’"],
        ["ó", "œ", "dómr ‘hüküm’ → dœma ‘yargılamak’"],
        ["u", "y", "fullr ‘dolu’ → fylla ‘doldurmak’"],
        ["ú", "ý", "mús ‘fare’ → mýss ‘fareler’"],
        ["au", "ey", "lauss ‘serbest’ → leysa ‘serbest bırakmak’"]
      ]}},
      { h: "u-umlaut", p: "Benzer biçimde sonraki hecedeki -u- sesi, önceki a'yı yuvarlaklaştırıp ǫ yaptı: barn ‘çocuk’ → bǫrn ‘çocuklar’ (< *barnu), saga → sǫgu (belirtme), land → lǫndum (datif çoğul). Ragnarǫk kelimesindeki ǫ da buradan gelir." }
    ],
    quiz: [
      { q: "‘Þórr’ kelimesindeki Þ harfi hangi sese karşılık gelir?", type: "mc", o: ["İngilizce ‘think’teki peltek ses /θ/", "Türkçe ‘t’ /t/", "İngilizce ‘this’teki ses /ð/", "Türkçe ‘ş’ /ʃ/"], a: 0 },
      { q: "Ø harfinin Türkçedeki karşılığı hangi ünlüdür?", type: "fill", a: ["ö"], hint: "Tek harf yaz." },
      { q: "maðr ‘adam’ kelimesinin çoğulu menn'dir. Bu değişime ne ad verilir?", type: "mc", o: ["i-umlaut", "u-umlaut", "Ablaut", "Ünlü düşmesi"], a: 0 },
      { q: "fullr ‘dolu’ sıfatından türeyen ‘doldurmak’ fiili hangisidir? (i-umlaut: u → y)", type: "fill", a: ["fylla"] },
      { q: "Eski Norsçada vurgu genellikle hangi hecededir?", type: "mc", o: ["Son hecede", "İlk hecede", "Uzun ünlü içeren hecede", "Sondan bir önceki hecede"], a: 1 }
    ]
  },
  {
    id: 2, title: "İsim Çekimleri ve Haller", on: "Fallbeyging",
    intro: "Eski Norsça bükünlü bir dildir: ismin cümledeki görevi, sonuna eklenen hal ekleriyle gösterilir. Bu yüzden söz dizimi esnektir. Türkçede de haller vardır (yalın, -i, -e, -in), bu da sana büyük bir avantaj sağlar.",
    sections: [
      { h: "Dört hal", table: { head: ["Hal", "Eski Norsça adı", "Görev", "Türkçe karşılığı"], rows: [
        ["Nominative (Yalın)", "nefnifall", "Özne", "kurt (gelir)"],
        ["Accusative (Belirtme)", "þolfall", "Doğrudan nesne", "kurdu (gördüm)"],
        ["Dative (Yönelme/Datif)", "þágufall", "Dolaylı nesne; birçok edattan sonra", "kurda (verdim)"],
        ["Genitive (İyelik)", "eignarfall", "Aitlik", "kurdun (dişi)"]
      ]}},
      { h: "Üç cinsiyet", p: "Her ismin dilbilgisel cinsiyeti vardır: eril (karlkyn), dişil (kvenkyn), nötr (hvorugkyn). Cinsiyet çoğunlukla gerçek cinsiyetle ilgisizdir: skip ‘gemi’ nötr, rún ‘rün’ dişil, úlfr ‘kurt’ eril. Sıfatlar ve zamirler ismin cinsiyetine, sayısına ve haline uyar." },
      { h: "Eril güçlü a-çekimi: úlfr ‘kurt’", table: { head: ["Hal", "Tekil", "Tekil + tanımlık", "Çoğul", "Çoğul + tanımlık"], rows: [
        ["Yalın", "úlfr", "úlfrinn", "úlfar", "úlfarnir"],
        ["Belirtme", "úlf", "úlfinn", "úlfa", "úlfana"],
        ["Datif", "úlfi", "úlfinum", "úlfum", "úlfunum"],
        ["İyelik", "úlfs", "úlfsins", "úlfa", "úlfanna"]
      ]}},
      { h: "Dişil: rún ‘rün, sır’", table: { head: ["Hal", "Tekil", "Tekil + tanımlık", "Çoğul", "Çoğul + tanımlık"], rows: [
        ["Yalın", "rún", "rúnin", "rúnar", "rúnarnar"],
        ["Belirtme", "rún", "rúnina", "rúnar", "rúnarnar"],
        ["Datif", "rún", "rúninni", "rúnum", "rúnunum"],
        ["İyelik", "rúnar", "rúnarinnar", "rúna", "rúnanna"]
      ]}},
      { h: "Nötr: skip ‘gemi’", table: { head: ["Hal", "Tekil", "Tekil + tanımlık", "Çoğul", "Çoğul + tanımlık"], rows: [
        ["Yalın", "skip", "skipit", "skip", "skipin"],
        ["Belirtme", "skip", "skipit", "skip", "skipin"],
        ["Datif", "skipi", "skipinu", "skipum", "skipunum"],
        ["İyelik", "skips", "skipsins", "skipa", "skipanna"]
      ]}},
      { h: "Sonekli belirli tanımlık", p: "Eski Norsçada ‘the’ anlamı kelimenin sonuna eklenen -inn (eril), -in (dişil), -it (nötr) ile verilir. Bu ek aslında bağımsız işaret sözcüğü hinn ‘o, öteki’nin kaynaşmış biçimidir ve kendisi de hal ekleri alır: úlfr → úlfrinn ‘kurt (belirli)’, rún → rúnin, skip → skipit. Modern İskandinav dillerindeki -en/-et (ulven, skibet) buradan gelir. Uzun ünlü veya -r ile biten kelimelerde tanımlığın i'si düşebilir: dagr → dagrinn, ama ‘á → ána’ (nehir)." }
    ],
    quiz: [
      { q: "‘Kurdun’ (iyelik, tekil) Eski Norsça karşılığı nedir?", type: "fill", a: ["úlfs", "ulfs"] },
      { q: "‘úlfrinn’ kelimesindeki -inn eki neyi gösterir?", type: "mc", o: ["Belirli tanımlık (‘the’)", "Çoğul", "Datif hal", "Küçültme eki"], a: 0 },
      { q: "skip ‘gemi’ kelimesinin cinsiyeti nedir?", type: "mc", o: ["Eril", "Dişil", "Nötr", "Cinsiyetsiz"], a: 2 },
      { q: "‘Gemilerde’ (datif çoğul, tanımlıksız) nasıl söylenir? Harald'ın kıtasında geçer: ‘at ___ niðri’.", type: "fill", a: ["skipum"] },
      { q: "Doğrudan nesneyi gösteren hal hangisidir?", type: "mc", o: ["nefnifall", "þolfall", "þágufall", "eignarfall"], a: 1 }
    ]
  },
  {
    id: 3, title: "Fiil Zamanları ve Cümle Yapısı", on: "Sagnbeyging ok orðaskipan",
    intro: "Eski Norsça fiiller iki büyük gruba ayrılır: kök ünlüsünü değiştirerek geçmiş zaman yapan güçlü fiiller (Türkçede olmayan bir sistem; İngilizcedeki sing–sang–sung gibi) ve dişsil ek (-ð-, -d-, -t-) alan zayıf fiiller.",
    sections: [
      { h: "Güçlü fiiller: ablaut sınıfları", p: "Dört temel biçim ezberlenir: mastar – 3. tekil geçmiş – 3. çoğul geçmiş – geçmiş ortaç.", table: { head: ["Sınıf", "Mastar", "Geçmiş (tekil)", "Geçmiş (çoğul)", "Ortaç", "Anlam"], rows: [
        ["I", "bíta", "beit", "bitu", "bitinn", "ısırmak"],
        ["II", "bjóða", "bauð", "buðu", "boðinn", "sunmak"],
        ["III", "verða", "varð", "urðu", "orðinn", "olmak"],
        ["IV", "bera", "bar", "báru", "borinn", "taşımak"],
        ["V", "gefa", "gaf", "gáfu", "gefinn", "vermek"],
        ["VI", "fara", "fór", "fóru", "farinn", "gitmek"],
        ["VII", "falla", "fell", "fellu", "fallinn", "düşmek"]
      ]}},
      { h: "Zayıf fiil: kalla ‘çağırmak’", table: { head: ["Şahıs", "Şimdiki", "Geçmiş"], rows: [
        ["ek (ben)", "kalla", "kallaða"],
        ["þú (sen)", "kallar", "kallaðir"],
        ["hann/hon (o)", "kallar", "kallaði"],
        ["vér (biz)", "kǫllum", "kǫlluðum"],
        ["þér (siz)", "kallið", "kǫlluðuð"],
        ["þeir (onlar)", "kalla", "kǫlluðu"]
      ]}},
      { h: "Güçlü fiil şimdiki zaman: fara ‘gitmek’", p: "Güçlü fiillerin tekil şimdiki zamanında i-umlaut görülür: ek fer, þú ferr, hann ferr — ama çoğulda kök korunur: vér fǫrum, þér farið, þeir fara. Bu, Seviye 1'deki i-umlaut kuralının fiillerdeki yansımasıdır." },
      { h: "V2 kuralı: fiil ikinci sırada", p: "Türkçede fiil sondadır (Kral şaire altın verdi). Eski Norsçada ise çekimli fiil, ana cümlede neredeyse her zaman ikinci öğedir. Cümle başına ne gelirse gelsin — özne, nesne, zarf — fiil hemen arkasından gelir. Hal ekleri sayesinde anlam bozulmaz.", table: { head: ["1. öğe", "Fiil (2.)", "Geri kalan", "Vurgu"], rows: [
        ["Konungr", "gaf", "skáldinu gull.", "Kral (özne) vurgulu"],
        ["Gull", "gaf", "konungr skáldinu.", "Altın (nesne) vurgulu"],
        ["Þá", "mælti", "konungr.", "‘Bunun üzerine’ — Heimskringla'daki yapı"],
        ["Nú", "liggr", "skrúð várt at skipum niðri.", "Harald Hardrada'nın kıtası"]
      ]}},
      { h: "Dilek kipi (viðtengingarháttr)", p: "Dilek, olasılık ve dolaylı anlatım için kullanılır; Hávamál 1'deki ‘áðr gangi fram’ (ileri yürümeden önce) ve ‘um skoðask skyli’ (bakınılmalı) bu kiptir. Tekil 3. şahısta genellikle -i ile biter." }
    ],
    quiz: [
      { q: "‘gefa’ (vermek) fiilinin 3. tekil geçmiş zamanı nedir?", type: "fill", a: ["gaf"] },
      { q: "V2 kuralına göre doğru cümle hangisidir? (‘Dün Harald York'a gitti’)", type: "mc", o: ["Í gær fór Haraldr til Jórvíkr.", "Í gær Haraldr fór til Jórvíkr.", "Haraldr til Jórvíkr í gær fór.", "Fór í gær Haraldr til Jórvíkr."], a: 0 },
      { q: "Geçmiş zamanı kök ünlüsü değişimiyle yapan fiillere ne denir?", type: "mc", o: ["Zayıf fiiller", "Güçlü fiiller", "Mediopasif fiiller", "Yardımcı fiiller"], a: 1 },
      { q: "kalla fiilinin ‘biz’ şimdiki zaman biçimi nedir? (u-umlaut'a dikkat)", type: "fill", a: ["kǫllum", "köllum", "kollum"] },
      { q: "‘fara’ fiilinin geçmiş ortacı hangisidir?", type: "mc", o: ["farinn", "fórinn", "ferinn", "faraðr"], a: 0 }
    ]
  },
  {
    id: 4, title: "Skaldik Şiir ve Kenning", on: "Dróttkvætt ok kenningar",
    intro: "Skaldlar, Viking Çağı saraylarının profesyonel şairleriydi. Kralları övmek, zaferleri kaydetmek ve hakaret etmek için yoğun, sanki bulmaca gibi bir şiir dili kullandılar. Snorri Sturluson'un Skáldskaparmál'ı bu dilin kurallarını açıklayan bir el kitabıdır.",
    sections: [
      { h: "Heiti ve kenning", p: "Heiti, bir kavram için kullanılan şiirsel eş anlamlı tek sözcüktür: deniz için ‘marr’, ‘sær’ yerine; at için ‘jór’. Kenning ise en az iki öğeden oluşan bir eğretilemedir: bir temel sözcük (baş isim) ve onu belirleyen, genitif halindeki bir belirleyici. ‘hafs hestr’ (denizin atı) = GEMİ. Temel sözcük tek başına yanlıştır (gemi at değildir); belirleyici anlamı doğru alana çeker." },
      { h: "Kenning türleri", table: { head: ["Tür", "Yapı", "Örnek", "Çözüm"], rows: [
        ["Basit (tvíkent)", "2 öğe", "Ymis hauss (Ymir'in kafatası)", "gökyüzü"],
        ["Mitolojik", "tanrı/olay göndermesi", "Freyju tár (Freyja'nın gözyaşı)", "altın"],
        ["Genişletilmiş (rekit)", "3+ öğe, iç içe", "Þrúðar dolga draugr (savaş-tanrıçasının ağacı)", "savaşçı"],
        ["İç içe zincir", "kenning içinde kenning", "sverða sveiti → kan; benja sjór → kan", "yara-denizi"]
      ]}},
      { h: "Dróttkvætt ölçüsü", p: "‘Saray ölçüsü’: 8 satırlık kıta, her satırda 6 hece ve 3 vurgu, satır sonu trokaik (vurgulu-vurgusuz). Tek satırlar çiftler hâlinde aliterasyonla bağlanır: tek satırda iki ‘stuðlar’, çift satırın ilk vurgulu hecesinde ‘hǫfuðstafr’. İç uyak: tek satırlarda yarım uyak (skothending: aynı ünsüz, farklı ünlü), çift satırlarda tam uyak (aðalhending: aynı ünsüz ve ünlü). Karlevi Taşı'ndaki kıta bunun eksiksiz bir örneğidir." },
      { h: "Örnek çözümleme: Karlevi", p: "‘dolga Þrúðar draugr’ → draugr ‘ağaç gövdesi’ (temel) + dolga Þrúðr ‘savaşların Þrúðr'u’ (belirleyici; Þrúðr = bir valkür/tanrıça adı, savaş tanrıçası = valkür). ‘Valkürün ağacı’ = SAVAŞÇI. Savaşçılar sıklıkla ağaç sözcükleriyle (viðr, draugr, lundr) adlandırılır; çünkü dik dururlar ve ‘silahlarla süslenirler’." }
    ],
    quiz: [
      { q: "‘hafs hestr’ (denizin atı) kenningi neyi anlatır?", type: "mc", o: ["Gemi", "Balina", "Dalga", "Savaşçı"], a: 0 },
      { q: "‘Ymis hauss’ (Ymir'in kafatası) neyi anlatır?", type: "fill", a: ["gökyüzü", "gök", "gokyuzu", "gok"] },
      { q: "Tek sözcükten oluşan şiirsel eş anlamlıya ne ad verilir?", type: "mc", o: ["Kenning", "Heiti", "Dróttkvætt", "Senna"], a: 1 },
      { q: "Dróttkvætt satırı kaç hecedir?", type: "fill", a: ["6", "altı", "alti"] },
      { q: "Snorri'ye göre ‘Freyju tár’ (Freyja'nın gözyaşları) neyin kenningidir?", type: "mc", o: ["Yağmur", "Altın", "Kehribar", "Şiir"], a: 1 }
    ]
  }
];

// Kenning atölyesi: belirleyiciler (genitif) + temel sözcükler
SC.kenParts = {
  det: [
    { id: "haf", on: "haf", gen: "hafs", tr: "deniz" },
    { id: "hval", on: "hvalr", gen: "hvala", tr: "balinalar" },
    { id: "sverd", on: "sverð", gen: "sverða", tr: "kılıçlar" },
    { id: "odinn", on: "Óðinn", gen: "Óðins", tr: "Odin" },
    { id: "freyja", on: "Freyja", gen: "Freyju", tr: "Freyja" },
    { id: "ymir", on: "Ymir", gen: "Ymis", tr: "Ymir" },
    { id: "sif", on: "Sif", gen: "Sifjar", tr: "Sif" },
    { id: "heimdallr", on: "Heimdallr", gen: "Heimdallar", tr: "Heimdall" },
    { id: "hrafn", on: "hrafn", gen: "hrafna", tr: "kuzgunlar" },
    { id: "ben", on: "ben", gen: "benja", tr: "yaralar" }
  ],
  base: [
    { id: "hestr", on: "hestr", tr: "at" },
    { id: "vegr", on: "vegr", tr: "yol" },
    { id: "gnyr", on: "gnýr", tr: "gürültü, gümbürtü" },
    { id: "mjodr", on: "mjǫðr", tr: "mey (bal şarabı)" },
    { id: "tar", on: "tár", tr: "gözyaşı" },
    { id: "hauss", on: "hauss", tr: "kafatası" },
    { id: "blod", on: "blóð", tr: "kan" },
    { id: "haddr", on: "haddr", tr: "saç" },
    { id: "sverd", on: "sverð", tr: "kılıç" },
    { id: "verdr", on: "verðr", tr: "yemek, öğün" },
    { id: "sjor", on: "sjór", tr: "deniz" },
    { id: "vidr", on: "viðr", tr: "ağaç" },
    { id: "sveiti", on: "sveiti", tr: "ter" },
    { id: "vedr", on: "veðr", tr: "fırtına" }
  ],
  known: {
    "haf+hestr": { r: "GEMİ", att: true, n: "Deniz atı: geminin dalgalar üstünde ‘dörtnala’ gidişi. Benzer: sævar hestr, unnar hestr." },
    "hval+vegr": { r: "DENİZ", att: true, n: "Balinaların yolu. Eski İngilizcedeki hronrād ‘balina-yolu’ ile aynı imge." },
    "sverd+gnyr": { r: "SAVAŞ", att: true, n: "Kılıçların gümbürtüsü. Savaş, sıklıkla silahların sesi veya ‘fırtınası’ olarak anlatılır." },
    "odinn+mjodr": { r: "ŞİİR", att: true, n: "Odin'in Suttungr'dan çaldığı şiir meyi. Benzer: Kvasis dreyri, Viðurs þýfi (Sonatorrek)." },
    "odinn+vedr": { r: "SAVAŞ", att: true, n: "Odin'in fırtınası: savaş tanrısının kudreti. Benzer: Hǫgna él." },
    "freyja+tar": { r: "ALTIN", att: true, n: "Freyja kaybolan kocası Óðr'u ararken kırmızı altından gözyaşları döktü (Skáldskaparmál)." },
    "ymir+hauss": { r: "GÖKYÜZÜ", att: true, n: "Tanrılar Ymir'in kafatasından göğü yaptı; dört köşesini dört cüce (Norðri, Suðri, Austri, Vestri) taşır." },
    "ymir+blod": { r: "DENİZ", att: true, n: "Ymir'in kanından deniz ve göller yaratıldı (Gylfaginning 8)." },
    "sif+haddr": { r: "ALTIN", att: true, n: "Loki Sif'in saçını kesince Ívaldi'nin oğulları ona altından saç yaptı." },
    "heimdallr+sverd": { r: "BAŞ (KAFA)", att: true, n: "Snorri: Heimdall bir başla delinmiştir; bu yüzden kafaya ‘Heimdall'ın kılıcı’ denir — mitin kendisi kayıptır." },
    "hrafn+verdr": { r: "CESET", att: false, n: "Kuzgunların öğünü: savaş alanındaki ölüler. ‘Kuzgunu beslemek’ (hrafn seðja) skaldlarda çok yaygın bir savaşçı övgüsüdür." },
    "ben+sjor": { r: "KAN", att: false, n: "Yaraların denizi. Kan için ‘sıvı + yara/kılıç’ kalıbı çok üretkendir (benja sjór, sára gjálfr)." },
    "sverd+sveiti": { r: "KAN", att: false, n: "Kılıçların teri: savaşta kılıçtan akan kan. Kalıp: ‘silahın sıvısı’." },
    "sverd+vidr": { r: "SAVAŞÇI", att: false, n: "Kılıçların ağacı. Savaşçı = ağaç + silah/savaş kalıbı (Karlevi'deki ‘dolga Þrúðar draugr’ gibi)." },
    "hval+hestr": { r: "GEMİ (?)", att: false, n: "Balinaların atı: kalıba uygun ama sıra dışı; okuyucu ‘balinaların bulunduğu yerin atı’ diye çözmeli." },
    "haf+vegr": { r: "DENİZ YOLU / ROTA", att: false, n: "‘Denizin yolu’ kenning değil, düz bir betimlemedir: temel sözcük ile belirleyici aynı alandadır." }
  },
  categories: {
    hestr: "‘At’ temelli kenningler genellikle GEMİ anlatır (belirleyici deniz alanından gelmeli).",
    vegr: "‘Yol’ temelli kenningler genellikle DENİZ ya da GÖKYÜZÜ anlatır (balinaların/kuşların/güneşin yolu).",
    gnyr: "‘Gürültü’ temelli kenningler genellikle SAVAŞ anlatır (belirleyici silah olmalı).",
    vedr: "‘Fırtına’ temelli kenningler genellikle SAVAŞ anlatır (Odin ya da silah ile).",
    mjodr: "‘Mey’ temelli kenningler genellikle ŞİİR anlatır (Odin, Kvasir, cüceler ya da devlerle).",
    tar: "‘Gözyaşı’ temelli kenningler ALTIN ya da KEHRİBAR anlatabilir.",
    hauss: "‘Kafatası’ kenningleri Ymir ile GÖKYÜZÜ'dür.",
    blod: "‘Kan’ temelli kenningler (Ymir ile) DENİZ anlatır; aksi halde düz anlamlıdır.",
    haddr: "‘Saç’ kenningleri Sif ile ALTIN'dır; toprak (Jǫrð) ile ORMAN/OT olur.",
    sverd: "‘Kılıç’ kenningleri bağlama göre BAŞ (Heimdall), DİL (ağzın kılıcı) ya da ATEŞ olabilir.",
    verdr: "‘Öğün’ kenningleri leş yiyicilerle CESET anlatır.",
    sjor: "‘Deniz/sıvı’ temelli kenningler yara veya silahla KAN; cücelerle ŞİİR anlatır.",
    vidr: "‘Ağaç’ temelli kenningler silah veya savaş belirleyicisiyle SAVAŞÇI anlatır; kadın için ise süs (gull) belirleyicisiyle KADIN.",
    sveiti: "‘Ter’ temelli kenningler silahla KAN anlatır."
  }
};
