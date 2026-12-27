// Skaldic Codex — Karakter Kodeksi verisi
// group: "myth" | "hist" ; real: 0 (saf mitoloji) .. 100 (belgelenmiş tarih)
window.SC = window.SC || {};

SC.characters = [
  // ───────────── MİTOLOJİK FİGÜRLER ─────────────
  {
    id: "odin", group: "myth", name: "Odin", on: "Óðinn", cat: "Æsir", status: "Tanrı",
    period: "Mitolojik zaman", dynasty: "Borr soyu (Æsir)", real: 0,
    titles: ["Alfǫðr (Her Şeyin Babası)", "Valfǫðr (Düşenlerin Babası)", "Hangatýr (Asılmışların Tanrısı)", "Grímnir (Maskeli)"],
    kennings: [
      { on: "Hrafnáss", tr: "Kuzgun Tanrısı — Huginn ve Muninn'e atıf" },
      { on: "Gauta týr", tr: "Gautların tanrısı" },
      { on: "Friggjar faðmbyggvir", tr: "Frigg'in kucağında yaşayan" },
      { on: "Mímis vinr", tr: "Mímir'in dostu" }
    ],
    sources: ["Völuspá", "Hávamál", "Grímnismál", "Gylfaginning", "Ynglinga saga"],
    bio: "Borr ile jötunn kadın Bestla'nın oğlu; kardeşleri Vili ve Vé ile birlikte ilk varlık Ymir'i öldürüp dünyayı onun bedeninden kurar. Bilgelik uğruna bir gözünü Mímisbrunnr'a rehin bırakır, rünleri elde etmek için kendi mızrağıyla yaralanıp Yggdrasil'de dokuz gece asılı kalır (Hávamál 138–139). Valhǫll'de einherjar'ı toplar ve Ragnarök'te Fenrir tarafından yutulur.",
    analysis: "Odin, Kıta Germenlerinin *Wōdanaz* (Anglo-Sakson Woden, Eski Yüksek Almanca Wuotan) figürünün İskandinav biçimidir. Tacitus'un 'Mercurius' diye andığı tanrı muhtemelen odur. Snorri'nin Ynglinga saga'sında Odin'i Asya'dan gelmiş tarihsel bir kral gibi anlatması, Hristiyan dönem yazarlarına özgü euhemerist bir yorumdur; tarihsel bir kişiye işaret etmez.",
    links: [{ t: "lib", id: "heimskringla", sec: "ynglinga-2" }, { t: "lib", id: "edda", sec: "havamal" }, { t: "tree", id: "cosmo", node: "odin" }, { t: "event", id: "creation" }, { t: "event", id: "ragnarok" }, { t: "text", id: "havamal" }, { t: "realm", id: "asgard" }]
  },
  {
    id: "thor", group: "myth", name: "Thor", on: "Þórr", cat: "Æsir", status: "Tanrı",
    period: "Mitolojik zaman", dynasty: "Borr soyu (Æsir)", real: 0,
    titles: ["Ásaþórr", "Ǫku-Þórr (Arabalı Thor)", "Hlórriði", "Véurr (Kutsal Alanın Koruyucusu)"],
    kennings: [
      { on: "Sifjar verr", tr: "Sif'in kocası" },
      { on: "Miðgarðsorms bani", tr: "Midgard Yılanı'nın katili" },
      { on: "jǫtna dólgr", tr: "Devlerin düşmanı" },
      { on: "Jarðar burr", tr: "Jörð'ün (Toprak'ın) oğlu" }
    ],
    sources: ["Þrymskviða", "Hymiskviða", "Hárbarðsljóð", "Gylfaginning", "Skáldskaparmál"],
    bio: "Odin ile dev kadın Jörð'ün oğlu; çekici Mjǫllnir, güç kuşağı Megingjǫrð ve demir eldivenleri Járngreipr ile Midgard'ı jötnar'a karşı korur. Keçileri Tanngnjóstr ve Tanngrisnir'in çektiği arabasıyla gök gürültüsünü yaratır. Hymir ile balığa çıkıp Jörmungandr'ı oltaya takar; Ragnarök'te yılanı öldürür, ardından dokuz adım atıp zehrinden ölür.",
    analysis: "Viking Çağı'nda en yaygın tapınılan tanrıdır: İzlanda'daki kişi adlarının önemli kısmı Þór- ile başlar (Þórsteinn, Þórgerðr), Mjǫllnir kolyeleri Danimarka'dan Rusya'ya kadar mezarlarda bulunur. Hristiyanlığa geçiş döneminde haç kolyelerine rakip bir kimlik simgesi olarak taşındığı düşünülür.",
    links: [{ t: "event", id: "thrym" }, { t: "event", id: "utgard" }, { t: "event", id: "sif" }, { t: "lib", id: "edda", sec: "thrymskvida" }, { t: "tree", id: "cosmo", node: "thor" }, { t: "event", id: "ragnarok" }, { t: "realm", id: "asgard" }]
  },
  {
    id: "loki", group: "myth", name: "Loki", on: "Loki / Loptr", cat: "Jötnar", status: "Jötunn kökenli Áss",
    period: "Mitolojik zaman", dynasty: "Fárbauti soyu", real: 0,
    titles: ["Loptr (Havadaki)", "Hveðrungr", "Laufeyjarsonr (Laufey'in oğlu)"],
    kennings: [
      { on: "rógberi ása", tr: "Æsir'in iftiracısı" },
      { on: "faðir Fenrisúlfs", tr: "Fenrir kurdunun babası" },
      { on: "Sigynjar farmr", tr: "Sigyn'in yükü" },
      { on: "Heimdallar dólgr", tr: "Heimdall'ın hasmı" }
    ],
    sources: ["Lokasenna", "Þrymskviða", "Baldrs draumar", "Gylfaginning", "Skáldskaparmál"],
    bio: "Jötunn Fárbauti ile Laufey'in oğlu; Odin'le kan kardeşliği sayesinde Æsir arasında yaşar. Tanrılara hazinelerini (Mjǫllnir, Draupnir, Skíðblaðnir) kazandıran da, Baldr'ın ölümüne yol açan da odur. Angrboða'dan Fenrir, Jörmungandr ve Hel doğar; kısrak kılığında Sleipnir'i doğurur. Baldr cinayetinden sonra oğlu Narfi'nin bağırsaklarıyla bir kayaya bağlanır, Skaði başının üstüne zehir damlatan bir yılan asar.",
    analysis: "Loki'ye adanmış bir kült, yer adı ya da kişi adı neredeyse hiç bulunmaz; bu, onun tapınılan bir tanrıdan çok anlatı içi bir 'düzenbaz' (trickster) olduğunu düşündürür. Snorri'nin Loki tasvirinde Hristiyan Şeytan figürünün etkisi tartışılır, ancak Lokasenna gibi eski şiirler de onun yıkıcı rolünü zaten içerir.",
    links: [{ t: "event", id: "sif" }, { t: "event", id: "thrym" }, { t: "event", id: "utgard" }, { t: "lib", id: "edda", sec: "lokasenna" }, { t: "tree", id: "cosmo", node: "loki" }, { t: "event", id: "baldr" }, { t: "event", id: "loki_bound" }]
  },
  {
    id: "freyja", group: "myth", name: "Freyja", on: "Freyja", cat: "Vanir", status: "Tanrıça",
    period: "Mitolojik zaman", dynasty: "Njörðr soyu (Vanir)", real: 0,
    titles: ["Vanadís (Vanir'in Dís'i)", "Mardǫll", "Hǫrn", "Gefn", "Sýr"],
    kennings: [
      { on: "Óðs mær", tr: "Óðr'un eşi" },
      { on: "eigandi valfalls", tr: "Savaşta düşenlerin sahibi" },
      { on: "Freys systir", tr: "Freyr'in kız kardeşi" },
      { on: "Freyju tár", tr: "Freyja'nın gözyaşları → ALTIN (kenning içinde)" }
    ],
    sources: ["Grímnismál 14", "Þrymskviða", "Hyndluljóð", "Gylfaginning", "Ynglinga saga"],
    bio: "Njörðr'ün kızı, Freyr'in ikiz kardeşi. Savaşta ölenlerin yarısını Fólkvangr'daki salonu Sessrúmnir'e alır; diğer yarısı Odin'e gider (Grímnismál 14). Kedilerin çektiği arabası, Brísingamen gerdanlığı ve şahin tüyü pelerini vardır. Kaybolan kocası Óðr'u ararken döktüğü gözyaşları altına dönüşür. Ynglinga saga'ya göre Æsir'e seiðr büyüsünü o öğretmiştir.",
    analysis: "Adı basitçe 'Hanım' anlamına gelir (Freyr = 'Efendi'); bu yüzden asıl adını gizleyen bir unvan olabileceği öne sürülür. Frigg ile ortak bir Germen tanrıçasının iki ayrı dala ayrılmış biçimleri olup olmadıkları akademide hâlâ tartışılıyor.",
    links: [{ t: "event", id: "thrym" }, { t: "lib", id: "edda", sec: "baldrs" }, { t: "tree", id: "cosmo", node: "freyja" }, { t: "event", id: "vanir_war" }, { t: "realm", id: "vanaheim" }]
  },
  {
    id: "freyr", group: "myth", name: "Freyr", on: "Freyr / Yngvi", cat: "Vanir", status: "Tanrı",
    period: "Mitolojik zaman", dynasty: "Njörðr soyu (Vanir)", real: 0,
    titles: ["Yngvi-Freyr", "Árguð (Bereket Tanrısı)", "Fólkvaldi goða"],
    kennings: [
      { on: "Belja dólgr", tr: "Beli'nin hasmı (onu geyik boynuzuyla öldürdü)" },
      { on: "Gerðar verr", tr: "Gerðr'in kocası" },
      { on: "Njarðar sonr", tr: "Njörðr'ün oğlu" }
    ],
    sources: ["Skírnismál", "Lokasenna", "Gylfaginning", "Ynglinga saga"],
    bio: "Güneş, yağmur ve bereketin efendisi. Hlíðskjálf'tan dev kızı Gerðr'i görüp âşık olur; uşağı Skírnir onu ikna etsin diye kendi kendine savaşan kılıcını verir. Bu yüzden Ragnarök'te Surtr'un karşısına silahsız çıkar ve düşer. Cüceler ona katlanabilen gemi Skíðblaðnir'i ve altın kıllı yaban domuzu Gullinborsti'yi yapmıştır.",
    analysis: "Bremenli Adam (1070'ler), Uppsala tapınağındaki üç heykelden birinin büyük fallusuyla Fricco (Freyr) olduğunu yazar. İsveç'in Yngling hanedanı soyunu Yngvi-Freyr'e bağlar; bu, kraliyet meşruiyetinin bir tanrıdan türetilmesinin tipik bir örneğidir.",
    links: [{ t: "lib", id: "heimskringla", sec: "ynglinga-12" }, { t: "lib", id: "edda", sec: "skirnismal" }, { t: "tree", id: "cosmo", node: "freyr" }, { t: "event", id: "ragnarok" }]
  },
  {
    id: "njordr", group: "myth", name: "Njörðr", on: "Njǫrðr", cat: "Vanir", status: "Tanrı",
    period: "Mitolojik zaman", dynasty: "Vanir", real: 0,
    titles: ["Vana guð", "Nóatún'un efendisi"],
    kennings: [
      { on: "Vana niðr", tr: "Vanir'in soyundan" },
      { on: "Freys faðir", tr: "Freyr'in babası" },
      { on: "vagna guð", tr: "Arabaların tanrısı" }
    ],
    sources: ["Vafþrúðnismál 38–39", "Grímnismál 16", "Gylfaginning 23", "Ynglinga saga"],
    bio: "Rüzgârı, denizi ve balıkçılığı yönetir; Nóatún ('Gemiler Avlusu') adlı salonda yaşar. Æsir-Vanir Savaşı'nın sonunda çocuklarıyla birlikte rehine olarak Asgard'a gönderilir. Thjazi'nin kızı Skaði tanrılardan tazminat olarak bir koca seçerken yalnızca ayaklarına bakar ve Njörðr'ü seçer; evlilik dağ ile deniz arasında bölünüp yürümez.",
    analysis: "Tacitus'un Germania'sında (40) anlattığı tanrıça Nerthus ile dilbilimsel olarak aynı köke (*Nerþuz) gider. Cinsiyet farkı, kökende bir kardeş-çift tanrı ya da zamanla dönüşen bir kült olasılığını akla getirir.",
    links: [{ t: "event", id: "skadi" }, { t: "tree", id: "cosmo", node: "njordr" }, { t: "event", id: "vanir_war" }]
  },
  {
    id: "frigg", group: "myth", name: "Frigg", on: "Frigg", cat: "Æsir", status: "Tanrıça",
    period: "Mitolojik zaman", dynasty: "Æsir", real: 0,
    titles: ["Fensalir'in Hanımı", "Æsir'in Kraliçesi"],
    kennings: [
      { on: "Fjǫrgyns dóttir", tr: "Fjörgynn'in kızı" },
      { on: "Baldrs móðir", tr: "Baldr'ın annesi" },
      { on: "Óðins kona", tr: "Odin'in karısı" }
    ],
    sources: ["Vafþrúðnismál", "Lokasenna 29", "Völuspá 33", "Gylfaginning 49"],
    bio: "Odin'in eşi; herkesin kaderini bilir ama söylemez (Lokasenna 29). Oğlu Baldr'ın ölüm rüyaları üzerine ateşten, sudan, demirden, taştan ve tüm canlılardan ona zarar vermeyeceklerine dair yemin alır; yalnızca çok genç bulduğu ökseotunu (mistilteinn) atlar. Bu tek boşluk Baldr'ın ölümüne yol açar.",
    analysis: "Adı, haftanın 'Cuma' gününe (Friday, Freitag — Frīg's day) isim veren Batı Germen Frīg/Frija ile aynıdır. Langobard kökenli bir hikâyede (Origo Gentis Langobardorum) Frea, Godan'ı (Odin'i) kurnazlıkla yönlendirir.",
    links: [{ t: "tree", id: "cosmo", node: "frigg" }, { t: "event", id: "baldr" }]
  },
  {
    id: "baldr", group: "myth", name: "Baldr", on: "Baldr", cat: "Æsir", status: "Tanrı",
    period: "Mitolojik zaman", dynasty: "Borr soyu (Æsir)", real: 0,
    titles: ["Inn góði (İyi Olan)", "Breiðablik'in efendisi"],
    kennings: [
      { on: "Óðins sonr", tr: "Odin'in oğlu" },
      { on: "Nǫnnu verr", tr: "Nanna'nın kocası" },
      { on: "harmdauði", tr: "Ölümü yas getiren" }
    ],
    sources: ["Baldrs draumar", "Völuspá 31–33", "Gylfaginning 49", "Saxo Grammaticus, Gesta Danorum III"],
    bio: "Odin ile Frigg'in oğlu, tanrıların en parlak ve sevileni. Frigg'in yeminlerinden sonra tanrılar ona eğlencesine silah fırlatır. Loki, kör kardeşi Höðr'ün eline ökseotundan bir dal tutuşturur ve Baldr ölür. Hel, tüm varlıklar onun için ağlarsa onu bırakacağını söyler; yalnızca Þǫkk adlı dev kadın (büyük olasılıkla Loki) ağlamaz.",
    analysis: "Saxo'nun Danca anlatısında Balderus, Hotherus ile bir kadın uğruna savaşan yarı-tanrısal bir savaşçıdır; ökseotu yoktur. İki anlatı arasındaki fark, Snorri'nin kaynaklarını ne ölçüde sistemleştirdiğini gösteren temel örneklerden biridir. Ragnarök sonrası Baldr'ın dönüşü, yeniden doğuşu simgeler.",
    links: [{ t: "tree", id: "cosmo", node: "baldr" }, { t: "event", id: "baldr" }, { t: "event", id: "rebirth" }]
  },
  {
    id: "tyr", group: "myth", name: "Tyr", on: "Týr", cat: "Æsir", status: "Tanrı",
    period: "Mitolojik zaman", dynasty: "Æsir (soyu tartışmalı)", real: 0,
    titles: ["Einhendr áss (Tek Elli Áss)", "Vígaguð (Savaş Tanrısı)"],
    kennings: [
      { on: "úlfs leifar", tr: "Kurdun artığı (elini Fenrir'e kaptırdığı için)" },
      { on: "einhendi áss", tr: "Tek elli Áss" },
      { on: "vígs guð", tr: "Dövüşün tanrısı" }
    ],
    sources: ["Hymiskviða 5", "Lokasenna 38–40", "Gylfaginning 25, 34", "Sigrdrífumál 6"],
    bio: "Tanrılar Fenrir'i büyülü zincir Gleipnir ile bağlamak istediğinde, kurt bir hile olmadığına dair rehin olarak bir tanrının elini ağzında ister. Yalnızca Tyr elini uzatır ve zincir sıkılaşınca onu kaybeder. Ragnarök'te Hel'in kapısının bekçisi köpek Garmr ile karşılıklı ölür. Snorri onu Odin'in oğlu sayar; Hymiskviða ise dev Hymir'in oğlu der.",
    analysis: "Adı Proto-Germen *Tīwaz'dan gelir ve Hint-Avrupa gök tanrısı *Dyēus (Zeus, Jüpiter, Sanskritçe Dyaus) ile akrabadır; bu da onun bir zamanlar baş tanrı olabileceğini düşündürür. Salı gününün adı (Tuesday, Tīwesdæg) ondan gelir. Rün alfabesindeki ᛏ harfi onun adını taşır.",
    links: [{ t: "tree", id: "cosmo", node: "tyr" }, { t: "event", id: "fenrir_bound" }, { t: "rune", id: "t" }]
  },
  {
    id: "heimdallr", group: "myth", name: "Heimdall", on: "Heimdallr", cat: "Æsir", status: "Tanrı",
    period: "Mitolojik zaman", dynasty: "Æsir (dokuz annenin oğlu)", real: 0,
    titles: ["Hvíti áss (Ak Áss)", "Gullintanni (Altın Dişli)", "Hallinskíði", "Vindlér"],
    kennings: [
      { on: "vǫrðr goða", tr: "Tanrıların bekçisi" },
      { on: "níu mæðra mǫgr", tr: "Dokuz annenin oğlu" },
      { on: "Loka dólgr", tr: "Loki'nin hasmı" },
      { on: "Heimdallar sverð", tr: "Heimdall'ın kılıcı → BAŞ (kenning içinde)" }
    ],
    sources: ["Völuspá 1, 46", "Rígsþula", "Hyndluljóð 35–38", "Gylfaginning 27", "Skáldskaparmál 8"],
    bio: "Bifröst köprüsünün başındaki Himinbjǫrg'de oturur; kuştan az uyur, yüz mil öteyi gece gündüz görür, çimenin ve koyun yününün büyüyüşünü duyar. Ragnarök'ü haber vermek için Gjallarhorn'u öttürür ve son savaşta Loki ile birbirlerini öldürürler. Rígsþula'da 'Rígr' adıyla dolaşıp kölelerin, özgür köylülerin ve soyluların atası olur.",
    analysis: "Völuspá'nın açılışında insanlara 'Heimdall'ın büyük ve küçük oğulları' (meiri ok minni mǫgu Heimdallar) diye seslenilir; bu, Rígsþula'daki toplumsal sınıfların kökeni anlatısıyla örtüşür. Adının anlamı kesin değildir ('dünyayı aydınlatan' önerilerden biridir).",
    links: [{ t: "lib", id: "edda", sec: "rigsthula" }, { t: "tree", id: "cosmo", node: "heimdallr" }, { t: "event", id: "ragnarok" }, { t: "text", id: "voluspa" }, { t: "realm", id: "asgard" }]
  },
  {
    id: "hel", group: "myth", name: "Hel", on: "Hel", cat: "Jötnar", status: "Ölüler diyarının hükümdarı",
    period: "Mitolojik zaman", dynasty: "Loki & Angrboða soyu", real: 0,
    titles: ["Helheim'ın Hanımı", "Éljúðnir salonunun sahibi"],
    kennings: [
      { on: "Loka dóttir", tr: "Loki'nin kızı" },
      { on: "Fenris systir", tr: "Fenrir'in kız kardeşi" },
      { on: "gýgr in gráðuga", tr: "Açgözlü dev kadın" }
    ],
    sources: ["Gylfaginning 34, 49", "Baldrs draumar", "Völuspá 43"],
    bio: "Loki ile Angrboða'nın kızı; yarısı canlı ten rengi, yarısı ölü mavisidir. Odin onu Niflheim'a atıp hastalık ve yaşlılıktan ölenlerin üzerine hükümdar yapar. Salonunun adı Éljúðnir (Sulu Kar), tabağı Hungr (Açlık), bıçağı Sultr (Kıtlık)tır. Baldr'ı geri vermeyi, tüm varlıkların onun için ağlaması koşuluna bağlar.",
    analysis: "Eski şiirlerde 'hel' çoğunlukla bir kişiden çok bir yer ya da ölüm durumunu anlatır (fara til heljar, 'Hel'e gitmek'). Tam kişileştirilmiş bir tanrıça olarak Hel'in ayrıntılı portresi büyük ölçüde Snorri'ye aittir. Kelime İngilizce 'hell' ile akrabadır.",
    links: [{ t: "tree", id: "cosmo", node: "hel" }, { t: "event", id: "baldr" }, { t: "realm", id: "helheim" }]
  },
  {
    id: "fenrir", group: "myth", name: "Fenrir", on: "Fenrisúlfr", cat: "Canavar", status: "Dev kurt",
    period: "Mitolojik zaman", dynasty: "Loki & Angrboða soyu", real: 0,
    titles: ["Hróðvitnir (Ünlü Kurt)", "Vánargandr (Ván Nehri'nin Canavarı)"],
    kennings: [
      { on: "Loka mǫgr", tr: "Loki'nin oğlu" },
      { on: "Óðins bani", tr: "Odin'in katili" },
      { on: "Týs bǫlvi", tr: "Tyr'in belası" }
    ],
    sources: ["Völuspá 53", "Vafþrúðnismál 46–47", "Lokasenna 39", "Gylfaginning 34, 51"],
    bio: "Tanrılar onu Asgard'da büyütür ama çok hızlı büyüdüğü için korkarlar. Læðingr ve Drómi adlı zincirleri kırar; cücelerin kedi ayak sesinden, kadın sakalından, dağ köklerinden, ayı sinirinden, balık nefesinden ve kuş tükürüğünden yaptığı ince Gleipnir'i kıramaz. Ağzına dikilen kılıçtan akan salyası Ván nehrini oluşturur. Ragnarök'te zincirini kırıp Odin'i yutar; Víðarr çenesini yırtarak intikam alır.",
    analysis: "İngiltere'deki 10. yüzyıl Thorwald Haçı (Isle of Man) bir kurdun ayağının dibinde, omzunda kuzgun taşıyan bir figürü gösterir; çoğu araştırmacı bunu Odin-Fenrir sahnesi olarak okur. Bu, Snorri'den iki yüzyıl önce bu anlatının bilindiğini kanıtlar.",
    links: [{ t: "tree", id: "cosmo", node: "fenrir" }, { t: "event", id: "fenrir_bound" }, { t: "event", id: "ragnarok" }]
  },
  {
    id: "jormungandr", group: "myth", name: "Jörmungandr", on: "Jǫrmungandr / Miðgarðsormr", cat: "Canavar", status: "Dünya yılanı",
    period: "Mitolojik zaman", dynasty: "Loki & Angrboða soyu", real: 0,
    titles: ["Miðgarðsormr (Midgard Yılanı)", "Jǫrmungandr (Kudretli Asa)"],
    kennings: [
      { on: "umgjǫrð allra landa", tr: "Bütün toprakların kuşağı" },
      { on: "jarðar reistr", tr: "Toprağın kıvrımı" },
      { on: "Þórs bani", tr: "Thor'un katili" }
    ],
    sources: ["Hymiskviða 21–24", "Völuspá 55–56", "Ragnarsdrápa (Bragi)", "Húsdrápa", "Gylfaginning 34, 48"],
    bio: "Odin onu denize fırlatır; o kadar büyür ki Midgard'ı çevreleyip kendi kuyruğunu ısırır. Thor, dev Hymir ile balığa çıktığında yemi olarak bir öküz başı kullanıp yılanı yakalar; Hymir korkuyla ipi keser. Ragnarök'te denizden çıkıp zehrini havaya püskürtür; Thor onu öldürür ama dokuz adım sonra yere düşer.",
    analysis: "Thor'un balık avı sahnesi taşlara oyulmuş en eski mitolojik sahnelerden biridir: Altuna Taşı (İsveç, U 1161), Gosforth Taşı (İngiltere) ve Hørdum Taşı (Danimarka). Ayrıca 9. yüzyıl skaldı Bragi'nin Ragnarsdrápa'sı onu tasvir eder; anlatı Viking Çağı'nda yaygındı.",
    links: [{ t: "tree", id: "cosmo", node: "jormungandr" }, { t: "event", id: "ragnarok" }, { t: "realm", id: "midgard" }]
  },
  {
    id: "ymir", group: "myth", name: "Ymir", on: "Ymir / Aurgelmir", cat: "Jötnar", status: "İlk varlık",
    period: "Yaratılış öncesi", dynasty: "Jötnar'ın atası", real: 0,
    titles: ["Aurgelmir (Çakıl-Bağıran)"],
    kennings: [
      { on: "Ymis hauss", tr: "Ymir'in kafatası → GÖKYÜZÜ" },
      { on: "Ymis blóð", tr: "Ymir'in kanı → DENİZ" },
      { on: "Ymis hold", tr: "Ymir'in eti → TOPRAK" }
    ],
    sources: ["Völuspá 3", "Vafþrúðnismál 21, 29–33", "Grímnismál 40–41", "Gylfaginning 5–8"],
    bio: "Muspelheim'ın sıcağı Niflheim'ın buzuyla Ginnungagap'ta buluşunca damlayan erimiş buzdan doğar. İnek Auðumbla'nın sütüyle beslenir; ter içinde uyurken sol kolunun altından bir erkek ve bir kadın, ayaklarından altı başlı bir oğul türer. Odin, Vili ve Vé onu öldürür: etinden toprak, kanından deniz, kemiklerinden dağlar, saçından ağaçlar, kafatasından gök, beyninden bulutlar yapılır.",
    analysis: "İlk varlığın parçalanmasıyla evrenin kurulması, Hint-Avrupa kökenli bir mittir: Vedik Puruṣa Sūkta'da (Ṛgveda X.90) evren ilk insan Puruṣa'nın kurban edilen bedeninden doğar. Adının 'ikiz' anlamındaki Sanskritçe Yama ile akraba olduğu öne sürülür.",
    links: [{ t: "lib", id: "edda", sec: "voluspa" }, { t: "tree", id: "cosmo", node: "ymir" }, { t: "event", id: "creation" }, { t: "text", id: "voluspa" }]
  },
  {
    id: "skadi", group: "myth", name: "Skaði", on: "Skaði", cat: "Jötnar", status: "Dev kadın, kayak tanrıçası",
    period: "Mitolojik zaman", dynasty: "Thjazi soyu", real: 0,
    titles: ["Ǫndurdís (Kayak Dís'i)", "Ǫndurgoð"],
    kennings: [
      { on: "Þjaza dóttir", tr: "Thjazi'nin kızı" },
      { on: "Njarðar brúðr", tr: "Njörðr'ün gelini" }
    ],
    sources: ["Grímnismál 11", "Lokasenna 49–52", "Skáldskaparmál 1", "Gylfaginning 23"],
    bio: "Babası Thjazi tanrılar tarafından öldürülünce zırhını giyip Asgard'a intikam almaya gelir. Tanrılar ona tazminat olarak bir koca seçme hakkı ve onu güldürme sözü verir; Loki, bir keçiyle kendi cinsel organını bağlayıp çekişerek onu güldürür. Njörðr'ü seçer ama ne dağ Þrymheimr'de ne deniz Nóatún'da birlikte yaşayabilirler. Loki'nin cezasında zehirli yılanı o asar.",
    analysis: "İskandinavya'nın adı (Scandinavia < *Skaðin-awjō) ile ilişkilendirilmiştir; bu etimoloji tartışmalıdır. Yay ve kayakla avcılığı, Sámi kültürüyle temasın izleri olarak yorumlanır.",
    links: [{ t: "event", id: "skadi" }, { t: "tree", id: "cosmo", node: "skadi" }, { t: "event", id: "loki_bound" }, { t: "realm", id: "jotunheim" }]
  },
  {
    id: "surtr", group: "myth", name: "Surtr", on: "Surtr", cat: "Jötnar", status: "Ateş devi",
    period: "Mitolojik zaman", dynasty: "Muspell'in oğulları", real: 0,
    titles: ["Muspelheim'ın Bekçisi"],
    kennings: [
      { on: "Surta sefi", tr: "Surtr'un akrabası → ateş" },
      { on: "svigi lævis", tr: "Dalların belası (ateş)" }
    ],
    sources: ["Völuspá 52, 53", "Vafþrúðnismál 17–18, 50–51", "Fáfnismál 14", "Gylfaginning 4, 51"],
    bio: "Dünyanın başlangıcından beri Muspelheim'ın sınırında alevden bir kılıçla bekler. Ragnarök'te Muspell'in oğullarıyla güneyden gelir; Bifröst onların ağırlığı altında kırılır. Freyr'i öldürür ve dünyayı ateşe verir: 'Surtr fer sunnan með sviga lævi' — Surtr güneyden dalların belası (ateş) ile gelir (Völuspá 52).",
    analysis: "İzlanda'daki Surtshellir lav mağarasına adı verilmiştir; 1963'te yükselen volkanik ada Surtsey de ondan adını alır. Bazı araştırmacılar Ragnarök'ün ateşli sonunda İzlanda volkanizmasının etkisini görür.",
    links: [{ t: "event", id: "ragnarok" }, { t: "realm", id: "muspelheim" }]
  },
  {
    id: "brokkr", group: "myth", name: "Brokkr ve Eitri (Sindri)", on: "Brokkr ok Eitri", cat: "Dvergar", status: "Cüce demirciler",
    period: "Mitolojik zaman", dynasty: "Dvergar (cüceler)", real: 0,
    titles: ["Ívaldi'nin oğullarının rakipleri"],
    kennings: [
      { on: "Mjǫllnis smiðr", tr: "Mjǫllnir'in yapıcısı" },
      { on: "dvergr hagr", tr: "Usta cüce" }
    ],
    sources: ["Skáldskaparmál 35 (Snorri)"],
    bio: "Loki, Sif'in saçını kestikten sonra Ívaldi'nin oğullarına altın saç, Skíðblaðnir ve mızrak Gungnir'i yaptırır; ardından başına bahse girerek Brokkr ile Eitri'ye daha iyisini yapamayacaklarını söyler. Kardeşler Gullinborsti'yi, her dokuzuncu gece sekiz eşini damlatan Draupnir yüzüğünü ve Mjǫllnir'i yapar. Loki sinek kılığında Brokkr'u sokar; bu yüzden çekicin sapı kısa kalır. Bahsi kazanan Brokkr, Loki'nin dudaklarını diker.",
    analysis: "Cüce demircilik anlatıları, metal işçiliğinin toplumdaki büyülü statüsünü yansıtır. Eitri yerine 'Sindri' adı yalnızca bazı el yazmalarında geçer; Snorri'nin Codex Regius ve Codex Upsaliensis nüshaları farklılık gösterir.",
    links: [{ t: "event", id: "sif" }, { t: "realm", id: "svartalfheim" }]
  },
  {
    id: "andvari", group: "myth", name: "Andvari", on: "Andvari", cat: "Dvergar", status: "Cüce",
    period: "Mitolojik / Efsanevi zaman", dynasty: "Dvergar", real: 0,
    titles: ["Andvarafors şelalesinin turna balığı"],
    kennings: [
      { on: "Andvaranautr", tr: "Andvari'nin armağanı (lanetli yüzük)" }
    ],
    sources: ["Reginsmál", "Skáldskaparmál 39–40", "Vǫlsunga saga 14"],
    bio: "Turna balığı kılığında bir şelalede yaşayan cüce. Loki, Ótr'un ölümü için ödenecek kan bedeli uğruna onu yakalar ve tüm altınını alır; Andvari son yüzüğünü de vermek zorunda kalınca, yüzüğe sahip olacak herkese ölüm lanetini okur. Bu lanet Fáfnir, Reginn, Sigurðr ve Völsung-Niflung soyunu yok eder.",
    analysis: "Völsung döngüsü mitoloji ile kahramanlık efsanesi arasında köprüdür ve Alman Nibelungenlied ile ortak bir kökten gelir. Lanetli altın motifi, Wagner'in Der Ring des Nibelungen'ine ve Tolkien'e uzanan bir mirastır.",
    links: [{ t: "lib", id: "volsunga", sec: "14" }, { t: "text", id: "egils" }]
  },

  // ───────────── TARİHSEL & EFSANEVİ KRALLAR ─────────────
  {
    id: "ragnar", group: "hist", name: "Ragnar Lodbrok", on: "Ragnarr loðbrók", cat: "Efsanevi kral", status: "Deniz kralı",
    period: "9. yüzyıl (efsanevi)", dynasty: "Ragnarssynir (Ragnar'ın oğulları)", real: 30,
    titles: ["Loðbrók (Tüylü Pantolon)", "Danimarka ve İsveç kralı (sagaya göre)"],
    kennings: [
      { on: "Áslaugar verr", tr: "Áslaug'un kocası" },
      { on: "ormbani", tr: "Yılan katili (Þóra'nın yılanını öldürdüğü için)" }
    ],
    sources: ["Ragnars saga loðbrókar", "Ragnarssona þáttr", "Krákumál", "Saxo, Gesta Danorum IX", "Annales Bertiniani (845, 'Reginherus')"],
    bio: "Efsaneye göre Gautland'da Þóra'yı korumak için zifte batırılmış tüylü pantolon giyip ejderhayı öldürür ve lakabını kazanır; daha sonra Sigurðr ile Brynhildr'in kızı Áslaug'la (Kráka) evlenir. Northumbria kralı Ælla onu yakalayıp yılan çukuruna atar. Krákumál'a göre ölürken 'Hlæjandi skal ek deyja' — gülerek öleceğim — der; oğulları intikam için İngiltere'yi istila eder.",
    analysis: "845'te Paris'i yağmalayan 'Reginherus' adlı Viking reisi Frank kroniklerinde geçer ve çoğu zaman Ragnar ile özdeşleştirilir. Ancak Ragnar'ın saga portresi, birden fazla gerçek kişinin (Reginherus, belki bir Danimarka kralı Horik dönemindeki reisler) birleşiminden oluşmuş bir edebi yapıdır. Oğulları olduğu söylenen Ívarr, Hálfdan ve Ubba'nın varlığı ise Anglo-Sakson Kroniği ile güçlü biçimde doğrulanır.",
    links: [{ t: "tree", id: "royal", node: "ragnar" }, { t: "battle", id: "paris845" }, { t: "map", id: "paris" }]
  },
  {
    id: "ivar", group: "hist", name: "İvar Kemiksiz", on: "Ívarr inn beinlausi", cat: "Tarihsel lider", status: "Ordu komutanı",
    period: "ö. y. 873", dynasty: "Ragnarssynir", real: 75,
    titles: ["Inwær (Anglo-Sakson Kroniği)", "Ímar (İrlanda yıllıkları, olası özdeşlik)", "rex Nordmannorum totius Hiberniae et Britanniae"],
    kennings: [
      { on: "Ragnars sonr", tr: "Ragnar'ın oğlu" }
    ],
    sources: ["Anglo-Sakson Kroniği (878 kaydı)", "Æthelweard, Chronicon", "Annals of Ulster (873)", "Ragnarssona þáttr", "Abbo of Fleury, Passio Sancti Eadmundi"],
    bio: "Kardeşleriyle birlikte 865'te Doğu Anglia'ya çıkan Büyük Kafir Ordusu'nun (Micel hæþen here) önderlerindendir. 866'da York'u ele geçirir, 869'da Doğu Anglia kralı Edmund'u öldürür (Abbo bunu bir şehitlik olarak anlatır). Ardından sahneden çekilir; birçok tarihçi onu 873'te Dublin'de ölen ve 'tüm İrlanda ve Britanya'nın kuzeylilerinin kralı' diye anılan Ímar ile aynı kişi sayar.",
    analysis: "'Kemiksiz' lakabının anlamı tartışmalıdır: kalıtsal bir kemik hastalığı (osteogenesis imperfecta), cinsel iktidarsızlık ya da yılan gibi esneklik önerilmiştir. 1686'da Repton'da bulunan ve bir dev olarak tanımlanan iskeletin İvar olduğu iddiası, kesin olmasa da popüler bir tartışmadır.",
    links: [{ t: "tree", id: "royal", node: "ivarr" }, { t: "battle", id: "york866" }, { t: "map", id: "york" }]
  },
  {
    id: "halfdan_r", group: "hist", name: "Halfdan Ragnarsson", on: "Hálfdan Ragnarsson / Hvítserkr (?)", cat: "Tarihsel lider", status: "Northumbria kralı",
    period: "ö. 877", dynasty: "Ragnarssynir", real: 80,
    titles: ["Healfdene (Anglo-Sakson Kroniği)", "Albann (İrlanda yıllıkları)"],
    kennings: [{ on: "Ívars bróðir", tr: "İvar'ın kardeşi" }],
    sources: ["Anglo-Sakson Kroniği 871–876", "Annals of Ulster 877", "Historia de Sancto Cuthberto"],
    bio: "İvar'ın çekilmesinden sonra Büyük Ordu'nun başına geçer; 871'de Wessex'e karşı savaşır, 874'te Mercia'yı ele geçirir. 876'da Anglo-Sakson Kroniği'nin kaydıyla 'Northumbria topraklarını paylaştırdı; onlar toprağı sürüp geçimlerini sağladılar' — bu, Danelaw'daki Viking yerleşiminin başlangıcıdır. 877'de Strangford Lough'da Dublin Norsları ile savaşırken öldüğü kaydedilir.",
    analysis: "Kroniğin 'Ragnar'ın oğulları' ifadesi yerine onu İvar ve Ubba'nın kardeşi olarak anması, aile bağını sagalardan bağımsız olarak doğrular. Bazı tarihçiler sagalardaki Hvítserkr'i onunla özdeşleştirir.",
    links: [{ t: "tree", id: "royal", node: "halfdanr" }, { t: "battle", id: "york866" }]
  },
  {
    id: "bjorn", group: "hist", name: "Björn Demirböğür", on: "Bjǫrn járnsíða", cat: "Efsanevi kral", status: "Deniz kralı, İsveç kralı (sagaya göre)",
    period: "9. yüzyıl ortası", dynasty: "Munsö hanedanı (kurucu)", real: 50,
    titles: ["Járnsíða (Demir Böğür)", "Berno (Frank kaynakları)"],
    kennings: [{ on: "Ragnars sonr", tr: "Ragnar'ın oğlu" }],
    sources: ["Ragnars saga loðbrókar", "Hervarar saga", "Jumièges'li William, Gesta Normannorum Ducum", "Annales Bertiniani 858"],
    bio: "Sagaya göre Ragnar ile Áslaug'un oğludur ve İsveç'te hüküm sürer; mezarının Uppsala yakınlarındaki Munsö adasındaki höyük olduğu söylenir (Björn Järnsidas hög). Jumièges'li William, Björn'ün Hastein ile birlikte 859–861'de Akdeniz'e sefer düzenleyip İtalya'daki Luna şehrini Roma sanarak yağmaladığını anlatır.",
    analysis: "858'de Seine'de faaliyet gösteren 'Berno' adlı Viking reisi Annales Bertiniani'de belgelenmiştir. Akdeniz seferi İber ve Arap kaynaklarıyla (Endülüs'e 859 saldırısı) kısmen doğrulanır; ancak Luna hilesi gibi ayrıntılar edebi süslemedir. Munsö hanedanı adı modern bir uzlaşımdır.",
    links: [{ t: "tree", id: "royal", node: "bjorn" }, { t: "map", id: "luna" }]
  },
  {
    id: "sigurd_snake", group: "hist", name: "Sigurd Yılangözlü", on: "Sigurðr ormr-í-auga", cat: "Efsanevi kral", status: "Danimarka kralı (sagaya göre)",
    period: "9. yüzyıl (efsanevi)", dynasty: "Ragnarssynir → Knýtlingar", real: 25,
    titles: ["Ormr-í-auga (Gözünde Yılan)"],
    kennings: [{ on: "Áslaugar mǫgr", tr: "Áslaug'un oğlu" }],
    sources: ["Ragnarssona þáttr", "Ragnars saga loðbrókar", "Saxo, Gesta Danorum IX"],
    bio: "Gözündeki yılan biçimli işaretle doğduğu, bunun Áslaug'un Sigurðr Fáfnisbani soyundan geldiğinin kanıtı olduğu anlatılır. Ragnarssona þáttr'a göre oğlu Hǫrða-Knútr aracılığıyla Gorm'un, kızı Ragnhildr aracılığıyla da Güzel Saçlı Harald'ın atasıdır; böylece Danimarka ve Norveç kraliyet hanedanları tek bir efsanevi soyda birleşir.",
    analysis: "Bu soy bağları 12.–13. yüzyıl İzlanda yazarlarının hanedan meşruiyeti inşası olarak görülür. Heimskringla, Harald'ın annesi Ragnhildr'i Sigurðr hjǫrtr'un kızı diye verir; iki kaynak arasındaki çelişki soyağacında kesik çizgiyle gösterilmiştir.",
    links: [{ t: "tree", id: "royal", node: "sigurdr" }]
  },
  {
    id: "gorm", group: "hist", name: "Yaşlı Gorm", on: "Gormr inn gamli", cat: "Tarihsel kral", status: "Danimarka kralı",
    period: "ö. y. 958", dynasty: "Knýtlingar (Jelling hanedanı)", real: 95,
    titles: ["Gormr konungr", "Inn gamli (Yaşlı)"],
    kennings: [{ on: "Þyri verr", tr: "Thyra'nın kocası" }],
    sources: ["Jelling Taşı 1 (DR 41)", "Jelling Taşı 2 (DR 42)", "Adam of Bremen, Gesta IV", "Knýtlinga saga"],
    bio: "Danimarka'nın tarihsel olarak belgelenmiş ilk krallarındandır. Karısı Thyra'nın anısına küçük Jelling Taşı'nı diktirir ve ona 'Danmarkar bót' — Danimarka'nın süsü / kurtuluşu — der. Jelling'deki kuzey höyüğüne gömülür; oğlu Harald Hristiyanlığa geçtikten sonra kalıntılarını kilisenin altına taşıtmış olabilir.",
    analysis: "Jelling Taşı 1, 'Danimarka' (tanmarkaR) adının ülke içinde geçtiği en eski kayıtlardandır. 1978–79 kazılarında kilise altında bulunan bir erkek iskeletinin Gorm olduğu düşünülür; dendrokronoloji kuzey höyüğündeki mezar odasını 958–959'a tarihlendirir.",
    links: [{ t: "tree", id: "royal", node: "gorm" }, { t: "stone", id: "jelling1" }, { t: "map", id: "jelling" }]
  },
  {
    id: "harald_bt", group: "hist", name: "Mavi Diş Harald", on: "Haraldr blátǫnn Gormsson", cat: "Tarihsel kral", status: "Danimarka ve Norveç kralı",
    period: "y. 958 – y. 986", dynasty: "Knýtlingar (Jelling hanedanı)", real: 100,
    titles: ["Blátǫnn (Mavi Diş)", "Haraldr konungr"],
    kennings: [{ on: "Gorms arfi", tr: "Gorm'un mirasçısı" }],
    sources: ["Jelling Taşı 2 (DR 42)", "Widukind of Corvey, Res gestae Saxonicae III.65", "Adam of Bremen", "Heimskringla, Óláfs saga Tryggvasonar"],
    bio: "Büyük Jelling Taşı'nda kendini 'Danimarka'nın tamamını ve Norveç'i kazanan ve Danları Hristiyan yapan Harald' olarak tanıtır. Widukind'e göre rahip Poppo'nun kızgın demir sınavını geçmesinden etkilenerek y. 965'te vaftiz olur. Trelleborg tipi halka kaleleri ve Ravning köprüsü onun dönemine aittir. Oğlu Sveinn'in isyanıyla yaralanır ve sürgünde ölür.",
    analysis: "Danimarka'nın 'vaftiz belgesi' olarak anılan Jelling Taşı 2, devlet propagandasının taş üzerindeki ilk büyük örneğidir. Trelleborg kalelerinin dendrokronolojik tarihi (980–981) güçlü bir merkezi otoriteyi gösterir. Bluetooth kablosuz teknolojisi adını ondan alır; logosu ᚼ ve ᛒ rünlerinin birleşimidir.",
    links: [{ t: "tree", id: "royal", node: "haraldbt" }, { t: "stone", id: "jelling2" }, { t: "map", id: "jelling" }]
  },
  {
    id: "sweyn", group: "hist", name: "Çatal Sakal Sveinn", on: "Sveinn tjúguskegg", cat: "Tarihsel kral", status: "Danimarka, Norveç ve İngiltere kralı",
    period: "y. 986 – 1014", dynasty: "Knýtlingar", real: 100,
    titles: ["Tjúguskegg (Çatal Sakal)", "Swegen (Anglo-Sakson Kroniği)"],
    kennings: [{ on: "Haralds sonr", tr: "Harald'ın oğlu" }],
    sources: ["Anglo-Sakson Kroniği 994–1014", "Thietmar of Merseburg", "Adam of Bremen", "Encomium Emmae Reginae"],
    bio: "Babasını devirip tahta çıkar. 1000'de Svolder Deniz Savaşı'nda Olaf Tryggvason'u yener. 1002'deki St. Brice Günü katliamında İngiltere'deki Danlar öldürülünce intikam seferleri düzenler; 1013'te İngiltere'yi fethedip Æthelred'i Normandiya'ya kaçırır. Kral ilan edilişinden yalnızca beş hafta sonra, 3 Şubat 1014'te Gainsborough'da ölür.",
    analysis: "İngiltere'yi tamamen fetheden ilk İskandinav kralıdır. Danegeld ödemelerinin (991'den itibaren 10.000 pound, 1012'de 48.000 pound) İskandinavya'ya akışı, İsveç ve Danimarka'daki binlerce Anglo-Sakson gümüş sikkesiyle arkeolojik olarak doğrulanır.",
    links: [{ t: "tree", id: "royal", node: "sveinn" }]
  },
  {
    id: "cnut", group: "hist", name: "Büyük Knut", on: "Knútr inn ríki", cat: "Tarihsel kral", status: "Kuzey Denizi İmparatoru",
    period: "1016 – 1035", dynasty: "Knýtlingar", real: 100,
    titles: ["Inn ríki (Kudretli)", "Rex totius Angliae et Denemarchiae et Norregiae et partis Suavorum"],
    kennings: [
      { on: "Jóta gramr", tr: "Jutların hükümdarı" },
      { on: "Engla dróttinn", tr: "İngilizlerin efendisi" }
    ],
    sources: ["Anglo-Sakson Kroniği 1015–1035", "Encomium Emmae Reginae", "Knútsdrápa (Óttarr svarti, Sigvatr Þórðarson)", "Knýtlinga saga", "Cnut'un 1027 Mektubu"],
    bio: "Sveinn'in oğlu. 1016'da Assandun'da Edmund Ironside'ı yenip İngiltere kralı olur; Æthelred'in dul eşi Normandiyalı Emma ile evlenir. 1018'de Danimarka, 1028'de Norveç tahtına geçer. 1027'de Roma'da İmparator II. Konrad'ın taç giyme törenine katılır ve hacılar için vergi indirimleri kazanır. Winchester'da gömülüdür.",
    analysis: "Henry of Huntingdon'ın anlattığı, Knut'un dalgalara geri çekilmelerini emrettiği hikâye, aslında kralın Tanrı karşısındaki acizliğini göstermek için kurgulanmış ahlaki bir anekdottur; kibirli bir kralı değil, dindar bir kralı anlatır. Skaldik övgü şiirleri (Knútsdrápur) onun İskandinav sarayında Eski Norsça şiirin hâlâ prestijli olduğunu gösterir.",
    links: [{ t: "tree", id: "royal", node: "knutr" }, { t: "map", id: "london" }]
  },
  {
    id: "halfdan_svarti", group: "hist", name: "Kara Halfdan", on: "Hálfdan svarti", cat: "Efsanevi kral", status: "Vestfold kralı",
    period: "9. yüzyıl", dynasty: "Ynglingar", real: 40,
    titles: ["Svarti (Kara)"],
    kennings: [{ on: "Haralds faðir", tr: "Harald'ın babası" }],
    sources: ["Heimskringla, Hálfdanar saga svarta", "Ynglingatal", "Ágrip", "Fagrskinna"],
    bio: "Guðrøðr veiðikonungr'un oğlu; Vestfold'dan başlayarak Doğu Norveç'te krallığını genişletir. Snorri'ye göre karısı Ragnhildr, kökleri tüm Norveç'i kaplayan dev bir ağaç rüyası görür — oğulları Harald'ın Norveç'i birleştireceğinin kehaneti. Buzu kırılan Randsfjord'da boğulur; bedeni dört parçaya bölünüp bereket getirsin diye dört bölgede gömülür.",
    analysis: "Bedenin bereket için bölünerek gömülmesi, kralın kutsal (sakral krallık) rolüne dair eski bir inancın kalıntısı olabilir. Halfdan'ın varlığı muhtemel, ancak hayat hikâyesinin ayrıntıları büyük ölçüde 13. yüzyıl edebi yapısıdır.",
    links: [{ t: "lib", id: "heimskringla", sec: "halfdan-1" }, { t: "tree", id: "royal", node: "halfdans" }]
  },
  {
    id: "harald_ha", group: "hist", name: "Güzel Saçlı Harald", on: "Haraldr hárfagri", cat: "Tarihsel / yarı-efsanevi kral", status: "Norveç'in ilk kralı",
    period: "y. 850 – y. 932", dynasty: "Ynglingar (Hárfagri soyu)", real: 60,
    titles: ["Hárfagri (Güzel Saçlı)", "Lúfa (Dağınık Saçlı)"],
    kennings: [
      { on: "Hǫrða dróttinn", tr: "Hordaland halkının efendisi" },
      { on: "Gyðu biðill", tr: "Gyða'nın talibi" }
    ],
    sources: ["Heimskringla, Haralds saga ins hárfagra", "Haraldskvæði / Hrafnsmál (Þorbjǫrn hornklofi)", "Ágrip", "Egils saga", "Landnámabók"],
    bio: "Snorri'ye göre Hordalandlı Gyða, tüm Norveç'e sahip olmayan bir kralla evlenmeyeceğini söyleyince Harald, ülkenin tamamını ele geçirene kadar saçını kesmeyip taramayacağına yemin eder. On yıllık savaşların doruğu Hafrsfjord Deniz Savaşı'dır. Zaferden sonra Rǫgnvaldr Mœrajarl saçını keser ve lakabı Lúfa'dan Hárfagri'ye döner. Pek çok oğlu arasında Eiríkr blóðøx ve Hákon góði vardır.",
    analysis: "Harald'ın varlığı kabul edilir; ancak tüm Norveç'i birleştirdiği fikri, sonraki Norveç krallarının meşruiyet ihtiyacından doğmuş olabilir. Gerçek gücü büyük olasılıkla batı kıyısıyla sınırlıydı. Sagalara göre ondan kaçan soylular İzlanda'nın iskânını (874–930) hızlandırmıştır; bu anlatı da İzlandalıların bağımsızlık kimliğini besleyen bir kurucu efsanedir.",
    links: [{ t: "lib", id: "heimskringla", sec: "harald-19" }, { t: "lib", id: "heimskringla", sec: "harald-4" }, { t: "lib", id: "egils" }, { t: "tree", id: "royal", node: "haraldh" }, { t: "battle", id: "hafrsfjord872" }, { t: "text", id: "heimskringla" }, { t: "map", id: "hafrsfjord" }]
  },
  {
    id: "eirik_bl", group: "hist", name: "Kanlı Balta Erik", on: "Eiríkr blóðøx", cat: "Tarihsel kral", status: "Norveç ve Northumbria kralı",
    period: "y. 930 – 954", dynasty: "Hárfagri soyu", real: 80,
    titles: ["Blóðøx (Kanlı Balta)", "Bróðurbani (Kardeş Katili)"],
    kennings: [{ on: "Gunnhildar verr", tr: "Gunnhildr'in kocası" }],
    sources: ["Heimskringla", "Egils saga", "Anglo-Sakson Kroniği (D, E)", "Eiríksmál", "Historia Regum"],
    bio: "Harald'ın en sevdiği oğlu; tahtı sağlamak için kardeşlerini öldürdüğü için lakabını alır. Kardeşi Hákon góði tarafından Norveç'ten sürülür, Northumbria'da Jórvík kralı olur. 954'te Stainmore'da öldürülür; dul eşi Gunnhildr'in yaptırdığı Eiríksmál şiirinde Odin onu Valhǫll'e kabul eder. Egils saga'da Egill Skalla-Grímsson'un baş düşmanıdır.",
    analysis: "York'ta 'Eric' adına basılmış sikkeler bulunur. Ancak Northumbria kralı Eric'in Kanlı Balta Erik olduğu varsayımı, son yıllarda Clare Downham gibi tarihçilerce sorgulanmıştır — iki farklı kişi olabilirler.",
    links: [{ t: "lib", id: "egils" }, { t: "tree", id: "royal", node: "eirikb" }, { t: "text", id: "egils" }, { t: "map", id: "york" }]
  },
  {
    id: "olaf_tr", group: "hist", name: "Olaf Tryggvason", on: "Óláfr Tryggvason", cat: "Tarihsel kral", status: "Norveç kralı",
    period: "995 – 1000", dynasty: "Hárfagri soyu", real: 90,
    titles: ["Ánlaf (Anglo-Sakson Kroniği)"],
    kennings: [{ on: "Orms langa stýrir", tr: "Uzun Yılan'ın (gemisinin) dümencisi" }],
    sources: ["Heimskringla, Óláfs saga Tryggvasonar", "Anglo-Sakson Kroniği 991–994", "Oddr Snorrason", "Adam of Bremen"],
    bio: "Güzel Saçlı Harald'ın torununun oğlu. Çocukluğu Novgorod'da Vladimir'in sarayında geçer. 991'de Maldon Savaşı'nı kazanan Viking ordusunun önderlerindendir; 994'te Andover'da vaftiz edilir. Norveç'e dönüp kral olur ve ülkeyi zorla Hristiyanlaştırır; İzlanda'yı da 1000 yılında Hristiyanlığı kabule zorlar. Svolder'de Sveinn ile İsveç kralı Óláfr'a yenilince gemisi Ormr inn langi'den denize atlar.",
    analysis: "Sonraki rahip yazarlar onu Norveç'in havarisi olarak yüceltir; ancak hayatının Rusya ve Wendland dönemleri büyük ölçüde hagiografik ve masalsıdır. Maldon şiirinde Olaf adı geçmez, ancak Kronik'in A nüshası onu 991 ordusuyla ilişkilendirir.",
    links: [{ t: "lib", id: "heimskringla", sec: "olaft3-120" }, { t: "tree", id: "royal", node: "olaft" }, { t: "map", id: "novgorod" }]
  },
  {
    id: "harald_hr", group: "hist", name: "Harald Hardrada", on: "Haraldr harðráði Sigurðarson", cat: "Tarihsel kral", status: "Norveç kralı, Vareg Muhafızı",
    period: "1046 – 1066", dynasty: "Hárfagri soyu", real: 100,
    titles: ["Harðráði (Sert Hükümdar)", "Araltes (Bizans kaynakları)", "Son Viking"],
    kennings: [
      { on: "Miklagarðs hǫrðr", tr: "Miklagarðr'ın sert savaşçısı" },
      { on: "Ellisifjar verr", tr: "Elisif'in (Kievli Elizabeth) kocası" }
    ],
    sources: ["Heimskringla, Haralds saga Sigurðarsonar", "Kekaumenos, Strategikon", "Anglo-Sakson Kroniği 1066", "Morkinskinna", "Adam of Bremen"],
    bio: "15 yaşında Stiklestad'da (1030) üvey kardeşi Aziz Olaf'ın yanında savaşır, yaralı kaçar. Kiev'de Yaroslav'ın hizmetine, ardından Konstantinopolis'te Vareg Muhafızı'na girer; Sicilya'da, Bulgaristan'da ve Kudüs'te savaşır, servet biriktirir. 1046'da Norveç tahtını paylaşır, 1047'de tek kral olur. 1066'da İngiliz tahtını talep ederek Northumbria'ya çıkar; 25 Eylül'de Stamford Köprüsü'nde boğazına isabet eden okla ölür.",
    analysis: "Bizans generali Kekaumenos, 'Araltes' adlı bir Varangyalının imparatora sadakatle hizmet ettiğini ve 'spatharokandidatos' unvanı aldığını yazar — bir İskandinav kralına dair nadir bağımsız dış kaynak. Onun ölümü genellikle Viking Çağı'nın sembolik sonu kabul edilir.",
    links: [{ t: "lib", id: "heimskringla", sec: "hardrada2-94" }, { t: "lib", id: "heimskringla", sec: "hardrada1-2" }, { t: "tree", id: "royal", node: "haraldhr" }, { t: "battle", id: "stamford1066" }, { t: "map", id: "miklagardr" }, { t: "text", id: "stamford_text" }, { t: "stone", id: "halfdan" }]
  },
  {
    id: "guthrum", group: "hist", name: "Guthrum", on: "Guðormr / Æthelstan", cat: "Tarihsel kral", status: "Doğu Anglia kralı",
    period: "ö. 890", dynasty: "Büyük Yaz Ordusu", real: 95,
    titles: ["Æthelstan (vaftiz adı)", "Guthrum (Anglo-Sakson Kroniği)"],
    kennings: [{ on: "Elfráðs andskoti", tr: "Alfred'in hasmı" }],
    sources: ["Anglo-Sakson Kroniği 875–890", "Asser, Vita Ælfredi", "Alfred-Guthrum Antlaşması"],
    bio: "871'de gelen 'Büyük Yaz Ordusu'nun önderi. Ocak 878'de Chippenham'a ani bir kış saldırısıyla Alfred'i bataklıklara kaçırır, ancak Mayıs 878'de Edington'da yenilir. Vaftiz edilip Æthelstan adını alır; Alfred onun vaftiz babası olur. Alfred-Guthrum Antlaşması ile Danelaw sınırı Thames, Lea, Ouse nehirleri ve Watling Caddesi boyunca çizilir.",
    analysis: "Antlaşma metni günümüze ulaşmıştır ve Viking ile Anglo-Sakson tebaa için kan bedelini (wergild) eşitleyen nadir bir hukuki belgedir. Doğu Anglia'da onun vaftiz adıyla basılmış sikkeler bulunur.",
    links: [{ t: "battle", id: "york866" }, { t: "map", id: "danelaw" }]
  },
  {
    id: "erik_red", group: "hist", name: "Kızıl Erik", on: "Eiríkr inn rauði Þorvaldsson", cat: "Kâşif", status: "Grönland'ın kurucusu",
    period: "y. 950 – y. 1003", dynasty: "Jæren kökenli İzlandalı aile", real: 90,
    titles: ["Inn rauði (Kızıl)"],
    kennings: [{ on: "Grœnlands byggir", tr: "Grönland'ı yurt edinen" }],
    sources: ["Eiríks saga rauða", "Grœnlendinga saga", "Íslendingabók (Ari Þorgilsson)", "Landnámabók"],
    bio: "Babası cinayet nedeniyle Norveç'ten sürülür; Erik de İzlanda'da adam öldürdüğü için üç yıl sürgüne mahkûm edilir. Bu sürede batıdaki karayı keşfeder ve insanları çekmek için ona 'Grœnland' (Yeşil Ülke) adını verir (Íslendingabók). 985 ya da 986'da 25 gemiyle yola çıkar, 14'ü ulaşır. Eystribyggð'deki Brattahlíð'de yaşar; karısı Þjóðhildr Hristiyan olup kilise yaptırırken o eski inançta kalır.",
    analysis: "Brattahlíð (bugünkü Qassiarsuk) kazılarında küçük bir kilise ve mezarlık bulunmuştur; 'Þjóðhildr'in kilisesi' olarak tanımlanır. Grönland yerleşimi y. 1450'ye kadar sürer; iklimin soğuması ve ticaret kopukluğu çöküşü açıklayan başlıca etkenlerdir.",
    links: [{ t: "map", id: "brattahlid" }, { t: "text", id: "egils" }]
  },
  {
    id: "leif", group: "hist", name: "Leif Erikson", on: "Leifr inn heppni Eiríksson", cat: "Kâşif", status: "Vinland'ın kâşifi",
    period: "y. 970 – y. 1020", dynasty: "Kızıl Erik'in ailesi", real: 90,
    titles: ["Inn heppni (Talihli)"],
    kennings: [{ on: "Vínlands finnandi", tr: "Vinland'ı bulan" }],
    sources: ["Grœnlendinga saga", "Eiríks saga rauða", "Adam of Bremen, Gesta IV.39 (Vinland adı)"],
    bio: "Kızıl Erik'in oğlu. Grœnlendinga saga'ya göre Bjarni Herjólfsson'un gördüğü kıyıları keşfetmek için y. 1000'de yola çıkar: kayalık Helluland'ı, ormanlık Markland'ı ve üzüm bulunan Vínland'ı adlandırır. Orada bir kış geçirir (Leifsbúðir). Eiríks saga'ya göre ise Norveç'ten dönerken rotadan sapıp bu toprakları tesadüfen bulur ve Grönland'a Hristiyanlığı getirir; 'Talihli' lakabı batık gemicileri kurtarmasından gelir.",
    analysis: "Helge ve Anne Stine Ingstad'ın 1960'ta Newfoundland'deki L'Anse aux Meadows'ta bulduğu İskandinav yerleşimi saga anlatılarını arkeolojik olarak doğrular. 2021'de yayımlanan bir çalışma, 993'teki bir güneş fırtınası izinden yararlanarak buradaki ahşapların 1021'de kesildiğini kesin olarak tarihlendirmiştir.",
    links: [{ t: "lib", id: "heimskringla", sec: "olaft3-93" }, { t: "map", id: "vinland" }]
  }
];
