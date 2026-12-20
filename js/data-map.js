// Skaldic Codex — Midgard kartografyası (lon, lat). Basitleştirilmiş kıyı çizgileri.
window.SC = window.SC || {};

SC.geo = {
  view: { lon0: -62, lon1: 60, latTop: 74, latBot: 28, s: 10 },
  land: [
    // Avrasya (Baltık iç deniz olarak dışarıda bırakıldı)
    [[5.5,58.5],[5.0,59.3],[5.0,60.5],[4.9,61.2],[5.2,62.0],[6.5,62.6],[8.0,63.3],[10.0,64.0],[11.5,65.0],[12.5,66.0],[14.0,67.5],[15.5,68.5],[18.0,69.6],[20.5,70.2],[23.5,70.8],[26.0,71.0],[28.5,70.8],[31.0,70.3],[33.0,69.4],[36.0,69.0],[41.0,67.5],[44,68.5],[50,68.5],[60,69],[64,70],[64,76],[70,76],[70,24],[34.6,24],[34.6,28],[34.3,31.3],[35.0,32.8],[35.6,34.5],[35.9,35.8],[36.2,36.6],[34.6,36.8],[32.8,36.1],[30.6,36.7],[29.0,36.6],[27.4,37.0],[26.3,38.2],[26.7,39.4],[26.2,40.0],[26.0,40.6],[24.0,40.8],[23.0,40.3],[23.8,39.0],[22.8,38.2],[23.2,37.4],[22.5,36.4],[21.7,36.8],[21.2,37.8],[20.7,38.8],[19.4,40.4],[19.4,41.8],[18.5,42.5],[16.5,43.5],[15.2,44.3],[14.0,44.9],[13.6,45.6],[12.3,45.4],[12.4,44.2],[13.6,43.5],[14.7,42.1],[16.1,41.4],[18.5,40.1],[17.2,40.4],[16.6,39.0],[17.1,38.9],[16.0,38.0],[15.6,38.3],[15.8,39.6],[14.9,40.2],[14.0,40.8],[12.5,41.6],[11.2,42.4],[10.5,43.0],[10.2,43.9],[8.8,44.4],[7.5,43.8],[6.0,43.1],[4.6,43.4],[3.1,43.1],[3.2,41.9],[2.2,41.3],[0.8,41.0],[-0.3,39.5],[0.2,38.7],[-0.7,37.6],[-2.1,36.7],[-4.4,36.7],[-5.6,36.0],[-6.3,36.8],[-7.4,37.2],[-8.9,37.0],[-8.8,38.7],[-9.5,38.8],[-8.9,40.2],[-8.7,42.0],[-9.3,43.0],[-8.0,43.7],[-5.8,43.6],[-3.8,43.4],[-1.8,43.4],[-1.3,44.5],[-1.2,46.2],[-2.2,47.1],[-4.5,47.9],[-4.7,48.6],[-3.0,48.8],[-1.6,48.6],[-1.6,49.7],[-1.2,49.4],[0.2,49.5],[1.5,50.2],[1.6,50.9],[2.5,51.1],[3.6,51.4],[4.2,52.0],[4.7,53.0],[5.6,53.4],[7.0,53.6],[8.5,53.6],[8.7,54.0],[8.6,55.4],[8.1,56.6],[8.6,57.1],[10.6,57.7],[10.3,56.6],[10.9,56.4],[9.9,55.5],[9.8,54.9],[10.9,54.4],[11.0,54.0],[12.5,54.4],[14.2,53.9],[16.0,54.3],[18.5,54.8],[19.6,54.4],[21.2,55.2],[21.0,56.5],[21.6,57.5],[22.6,57.7],[23.4,57.0],[24.2,57.2],[24.4,58.3],[23.5,58.8],[24.0,59.3],[28.0,59.5],[30.2,59.9],[29.0,60.2],[27.0,60.5],[25.0,60.3],[23.0,59.9],[21.5,60.6],[21.4,61.5],[21.5,62.8],[24.6,64.4],[25.4,65.0],[24.5,65.8],[22.5,65.8],[21.5,65.4],[21.3,64.4],[19.5,63.6],[17.6,62.5],[17.2,61.7],[17.3,60.6],[18.8,59.8],[18.0,59.0],[16.6,58.4],[16.5,57.2],[16.0,56.2],[14.5,56.1],[14.2,55.4],[12.9,55.4],[12.5,56.5],[11.8,58.0],[11.2,58.9],[10.5,59.2],[8.5,58.3],[7.0,58.0]],
    // Afrika (kuzey)
    [[-20,24],[-17,28],[-13,28],[-10,29.5],[-9.7,30.6],[-9.8,31.5],[-8.5,33.3],[-6.8,34.0],[-5.9,35.8],[-5.3,35.9],[-2.2,35.1],[0,35.8],[3,36.8],[7,37.0],[9.8,37.3],[11.1,37.0],[10.4,36.0],[11.1,35.2],[10.0,34.2],[11.5,33.1],[13.2,32.9],[15.4,32.3],[15.7,31.4],[18.7,30.4],[20.0,31.0],[20.0,32.2],[21.7,32.9],[23.2,32.3],[25.2,31.6],[29.0,30.9],[31.0,31.6],[32.3,31.3],[34.3,31.3],[34.6,28],[34.6,24]],
    // Britanya
    [[-5.7,50.0],[-4.2,50.4],[-3,50.7],[-1.0,50.8],[1.4,51.2],[1.7,52.6],[0.3,53.4],[-0.1,54.1],[-1.3,54.9],[-1.6,55.6],[-2.1,56.0],[-2.6,56.3],[-1.8,57.5],[-3.0,57.7],[-4.0,57.6],[-3.1,58.6],[-5.0,58.6],[-5.7,57.8],[-5.6,56.5],[-6.2,56.3],[-5.5,55.3],[-4.9,54.8],[-3.4,54.9],[-3.2,54.2],[-3.0,53.4],[-4.6,53.3],[-4.2,52.9],[-4.1,52.2],[-5.3,51.8],[-3.1,51.4],[-4.2,51.2]],
    // İrlanda
    [[-6.2,53.3],[-6.0,54.0],[-5.5,54.6],[-6.2,55.2],[-7.3,55.4],[-8.4,55.2],[-8.5,54.3],[-10.0,54.2],[-9.9,53.5],[-9.3,53.0],[-9.9,52.1],[-10.3,51.8],[-9.6,51.5],[-8.2,51.8],[-6.4,52.2]],
    // İzlanda
    [[-22.0,63.8],[-24.0,64.9],[-22.5,65.2],[-24.4,65.5],[-22.5,66.4],[-18.5,66.1],[-16.0,66.5],[-14.6,66.2],[-13.6,65.3],[-14.5,64.4],[-16.5,63.8],[-18.7,63.4],[-21.0,63.9]],
    // Grönland
    [[-43.5,59.8],[-48.5,61.0],[-51,63.5],[-53,66.0],[-53.5,68.5],[-51,70],[-54.5,71],[-56,72.5],[-58,76],[-18,76],[-20,72],[-22,70.5],[-26,68.5],[-32,68],[-38,65.8],[-40,64.5],[-42,62]],
    // Kuzey Amerika (Labrador ve Kanada kıyısı)
    [[-75,62],[-66,60],[-64,60],[-61.5,56],[-59,55],[-57,53.5],[-55.7,52.2],[-57,51.4],[-60,50.2],[-64,50.2],[-66,49.5],[-64.5,48.8],[-65,47.8],[-64.6,46.2],[-61.2,45.6],[-63.5,44.6],[-66,43.8],[-70,41.5],[-75,40]],
    // Newfoundland
    [[-59.3,47.6],[-58.6,49.0],[-57.8,50.6],[-55.6,51.6],[-55.4,50.0],[-53.6,49.4],[-52.7,47.6],[-53.2,46.7],[-54.2,47.0],[-55.8,46.9],[-56.0,47.6]],
    // Adalar
    [[10.9,55.7],[11.6,55.95],[12.6,56.0],[12.4,55.3],[11.9,55.0],[11.2,55.2]],
    [[9.7,55.5],[10.5,55.6],[10.8,55.3],[10.6,55.0],[9.9,55.1]],
    [[18.1,57.3],[18.7,57.9],[19.2,57.8],[18.9,57.2],[18.2,56.9]],
    [[12.4,37.8],[13.4,38.2],[15.6,38.3],[15.1,36.7],[14.3,37.0],[12.5,37.6]],
    [[8.4,39],[8.4,40.9],[9.6,41.1],[9.8,39.1],[9.0,39.0]],
    [[8.6,41.4],[8.6,42.6],[9.4,43.0],[9.6,42.2],[9.2,41.4]],
    [[23.5,35.3],[26.3,35.3],[26.2,35.0],[24.6,35.0]],
    [[32.3,34.7],[34.6,35.6],[34.0,34.9],[33.0,34.6]],
    [[-3.4,58.8],[-2.6,59.3],[-2.4,58.9],[-3.0,58.7]],
    [[-1.4,59.9],[-1.0,60.7],[-0.8,60.4],[-1.1,59.9]],
    [[-7.4,62.0],[-6.6,62.3],[-6.4,61.9],[-7.0,61.6]]
  ],
  water: [
    // Karadeniz
    [[29.1,41.2],[28.0,41.6],[27.9,42.7],[28.6,43.5],[28.8,44.5],[29.7,45.2],[30.8,46.5],[31.8,46.6],[33.6,46.1],[32.5,45.4],[33.5,44.5],[35.0,44.8],[36.6,45.2],[37.6,47.1],[39.2,47.2],[38.5,46.0],[37.5,45.3],[37.0,44.7],[38.8,44.3],[40.0,43.4],[41.6,41.6],[41.5,41.0],[39.5,41.0],[37.5,41.1],[35.2,42.0],[33.4,42.0],[31.3,41.1]],
    // Hazar
    [[47.5,45.5],[49.0,46.5],[51.5,47.0],[53.0,46.0],[51.0,44.5],[52.5,42.5],[53.0,40.5],[54.0,38.5],[53.9,37.2],[51.0,36.7],[49.5,37.5],[49.0,38.5],[49.6,40.3],[48.6,41.8],[47.5,43.0]],
    // Ladoga
    [[30.0,61.0],[32.5,61.2],[32.8,60.6],[31.0,59.9],[30.4,60.3]],
    // Marmara
    [[26.7,40.4],[28.0,40.9],[29.0,41.0],[29.4,40.7],[28.0,40.3],[27.0,40.3]],
    // Fırat-Dicle yok; Kızıldeniz başı
    [[32.5,30.0],[33.2,28.0],[34.4,28.0],[33.0,29.9]]
  ],
  rivers: [
    { n: "Dinyeper (Danpr)", p: [[32.0,55.8],[31.9,54.8],[30.8,52.0],[30.52,50.45],[32.0,49.4],[34.5,48.5],[35.1,47.9],[34.0,47.0],[32.6,46.7],[31.8,46.6]] },
    { n: "Volga (Itil)", p: [[33.0,57.0],[36.0,57.2],[39.9,57.6],[44.0,56.3],[48.0,55.8],[49.1,54.97],[50.0,53.2],[46.0,51.5],[44.5,48.7],[46.5,47.0],[47.9,46.3],[48.4,45.9]] },
    { n: "Volhov", p: [[31.27,58.52],[31.8,59.4],[32.3,60.0],[32.4,60.6]] },
    { n: "Lovat", p: [[31.27,58.52],[31.4,57.5],[31.0,56.4],[31.9,55.6]] },
    { n: "Seine (Signa)", p: [[0.2,49.45],[1.1,49.4],[1.7,49.1],[2.35,48.85],[3.5,48.5],[4.5,48.0]] },
    { n: "Loire", p: [[-2.2,47.25],[-1.55,47.2],[0.7,47.4],[1.9,47.9],[3.0,47.0],[4.0,45.5]] },
    { n: "Ren", p: [[4.2,51.9],[6.0,51.85],[6.95,50.94],[7.6,50.3],[8.3,49.0],[7.6,47.6]] },
    { n: "Thames", p: [[0.9,51.5],[-0.1,51.5],[-1.0,51.5],[-1.9,51.7]] },
    { n: "Ouse/Humber", p: [[0.1,53.6],[-0.7,53.7],[-1.08,53.96],[-1.5,54.2]] },
    { n: "Guadalquivir", p: [[-6.3,36.8],[-5.98,37.39],[-4.8,37.9],[-3.8,38.0]] },
    { n: "Duna (Düna)", p: [[24.0,57.0],[26.5,55.9],[28.8,55.3],[30.2,55.2],[31.5,55.8]] }
  ],
  layers: {
    raid: { l: "Yağma ve Fetih Rotaları", c: "#8A2B2B" },
    trade: { l: "Vareg Ticaret Yolları", c: "#C59B27" },
    atl: { l: "Kuzey Atlantik Keşifleri", c: "#5A9BB0" }
  },
  routes: [
    { L: "raid", n: "Lindisfarne 793", p: [[5.3,60.4],[2.0,58.5],[-1.8,55.67]] },
    { L: "raid", n: "Büyük Ordu 865–867", p: [[8.8,55.6],[4.0,54.5],[1.6,52.6],[0.5,52.6],[-0.5,53.2],[-1.08,53.96]] },
    { L: "raid", n: "Dublin & İrlanda Denizi", p: [[5.3,60.4],[-1.2,60.3],[-3.0,59.0],[-6.0,58.4],[-7.5,56.5],[-6.0,54.6],[-6.26,53.35]] },
    { L: "raid", n: "Seine & Paris 845", p: [[8.6,56.0],[5.0,53.8],[2.0,51.3],[0.2,49.7],[0.2,49.45],[1.1,49.4],[1.7,49.1],[2.35,48.85]] },
    { L: "raid", n: "Nantes 843, İberya 844, Akdeniz 859–861", p: [[1.6,50.9],[-3.5,48.9],[-2.6,47.2],[-1.55,47.2],[-2.6,47.0],[-8.0,44.4],[-9.8,40.0],[-9.3,37.0],[-6.3,36.8],[-5.98,37.39],[-6.3,36.8],[-5.6,35.9],[-2.0,36.3],[3.5,38.5],[7.5,42.0],[9.8,43.9],[10.0,44.07]] },
    { L: "trade", n: "Austrvegr: Birka → Hólmgarðr → Kænugarðr → Miklagarðr", p: [[17.54,59.33],[18.8,57.6],[22.0,59.2],[28.0,59.7],[30.2,59.95],[32.3,60.0],[31.8,59.4],[31.27,58.52],[31.4,57.5],[31.0,56.4],[31.9,54.8],[30.8,52.0],[30.52,50.45],[32.0,49.4],[34.5,48.5],[35.1,47.9],[34.0,47.0],[32.6,46.7],[31.4,46.6],[30.7,45.3],[29.0,43.2],[28.4,42.0],[28.97,41.01]] },
    { L: "trade", n: "Volga yolu → Bulgar → Itil → Serkland", p: [[32.3,60.0],[33.0,59.0],[36.0,57.2],[39.9,57.6],[44.0,56.3],[48.0,55.8],[49.1,54.97],[50.0,53.2],[46.0,51.5],[44.5,48.7],[46.5,47.0],[47.9,46.3],[49.5,44.0],[50.5,40.0],[51.5,37.2],[48.5,35.0],[44.4,33.3]] },
    { L: "trade", n: "Heiðabýr – Birka Baltık hattı", p: [[9.57,54.49],[11.5,54.6],[14.5,55.0],[16.5,55.8],[17.2,57.0],[18.8,57.6],[18.6,58.6],[17.54,59.33]] },
    { L: "atl", n: "Norveç → Shetland → Faroe → İzlanda", p: [[5.3,60.4],[-1.2,60.3],[-6.9,62.0],[-14.0,63.6],[-21.9,64.15]] },
    { L: "atl", n: "İzlanda → Grönland (985–986)", p: [[-22.5,64.9],[-30.0,64.5],[-38.0,62.5],[-43.0,60.2],[-45.5,61.15]] },
    { L: "atl", n: "Grönland → Helluland → Markland → Vínland (y. 1000)", p: [[-45.5,61.15],[-51.0,64.2],[-56.0,64.5],[-61.5,62.5],[-63.0,60.0],[-61.0,56.5],[-58.0,54.0],[-55.53,51.6]] }
  ],
  danelaw: [[0.9,51.5],[-0.1,51.5],[-0.0,51.8],[-0.47,52.13],[-1.0,52.4],[-1.9,52.6],[-2.9,53.2],[-3.1,53.35]],
  markers: [
    { id: "lindisfarne", L: "raid", ll: [-1.8,55.67], n: "Lindisfarne", on: "Lindisfarnæ (Eski İngilizce: Lindisfarena)", d: "Aziz Cuthbert'in manastırı. 8 Haziran 793 baskını, Viking Çağı'nın geleneksel başlangıcı kabul edilir.", ev: { t: "battle", id: "lindisfarne793" }, dx: -76, dy: -2 },
    { id: "york", L: "raid", ll: [-1.08,53.96], n: "York", on: "Jórvík", d: "1 Kasım 866'da Büyük Ordu tarafından alındı; 954'e kadar İskandinav krallığının başkenti. Coppergate kazıları zengin bir Viking kenti ortaya çıkardı.", ev: { t: "battle", id: "york866" }, dx: -44, dy: 4 },
    { id: "stamford", L: "raid", ll: [-0.91,53.99], n: "Stamford Köprüsü", on: "Staðfurðubryggja", d: "25 Eylül 1066: Harald Hardrada'nın ölümü; Viking Çağı'nın sembolik sonu.", ev: { t: "battle", id: "stamford1066" }, dx: 8, dy: -4 },
    { id: "london", L: "raid", ll: [-0.1,51.5], n: "Londra", on: "Lundúnir / Lundúnaborg", d: "Büyük Knut'un İngiltere'sinin merkezi. 1014'te Óláfr Haraldsson'un London Köprüsü'nü yıktığı skaldik şiirlerde anlatılır.", ev: { t: "char", id: "cnut" }, dx: 8, dy: 6 },
    { id: "danelaw", L: "raid", ll: [-0.6,52.9], n: "Danelaw", on: "Danalǫg", d: "Alfred-Guthrum Antlaşması (y. 878–890) ile sınırlanan, Dan hukukunun geçerli olduğu bölge. Yer adlarındaki -by (köy) ve -thorpe ekleri İskandinav yerleşiminin izidir: Derby, Grimsby, Scunthorpe.", ev: { t: "char", id: "guthrum" }, dx: 8, dy: 14 },
    { id: "dublin", L: "raid", ll: [-6.26,53.35], n: "Dublin", on: "Dyflinn", d: "841'de longphort olarak kuruldu; İrlanda Denizi köle ve gümüş ticaretinin merkezi. 873'te ölen Ímar'ın üssü.", ev: { t: "char", id: "ivar" }, dx: -50, dy: 4 },
    { id: "paris", L: "raid", ll: [2.35,48.85], n: "Paris", on: "París / Parísarborg", d: "845'te Reginherus tarafından yağmalandı, 7.000 livre gümüş fidye ödendi. 885–886'da büyük bir kuşatmaya direndi.", ev: { t: "battle", id: "paris845" }, dx: 6, dy: 12 },
    { id: "rouen", L: "raid", ll: [1.1,49.4], n: "Rouen", on: "Rúða", d: "841'de yağmalandı. 911'de Saint-Clair-sur-Epte Antlaşması ile Rollo'ya (Hrólfr) verildi: Normandiya Dükalığı'nın doğuşu.", ev: null, dx: -36, dy: -6 },
    { id: "nantes", L: "raid", ll: [-1.55,47.2], n: "Nantes", on: "Naunt", d: "843'te Aziz Yahya Bayramı'nda saldırıya uğradı; piskopos katedralde öldürüldü.", ev: null },
    { id: "sevilla", L: "raid", ll: [-5.98,37.39], n: "Sevilla", on: "Ishbiliya (Arapça)", d: "844'te Endülüs Emevileri'ne ait şehir haftalarca yağmalandı; Emir II. Abdurrahman Tablada'da Vikingleri yendi. Arap kaynakları onlara 'al-Majus' der.", ev: null },
    { id: "luna", L: "raid", ll: [10.0,44.07], n: "Luna", on: "Lúna", d: "859–861 Akdeniz seferinde Hastein ve Björn'ün Roma sanarak yağmaladığı söylenen şehir (Jumièges'li William).", ev: { t: "char", id: "bjorn" } },
    { id: "hafrsfjord", L: "raid", ll: [5.6,58.92], n: "Hafrsfjord", on: "Hafrsfjǫrðr", d: "Güzel Saçlı Harald'ın deniz zaferi (y. 872). Fiyord kıyısında 1983'te dikilen üç dev kılıç anıtı (Sverd i fjell) bu savaşı anar.", ev: { t: "battle", id: "hafrsfjord872" }, dx: -60, dy: 16 },
    { id: "jelling", L: "raid", ll: [9.42,55.76], n: "Jelling", on: "Jalangr", d: "Gorm ve Harald'ın kraliyet merkezi: iki höyük, iki runik taş ve dev bir gemi biçimli taş dizilimi. UNESCO Dünya Mirası.", ev: { t: "stone", id: "jelling2" }, dx: -52, dy: -2 },
    { id: "hedeby", L: "trade", ll: [9.57,54.49], n: "Hedeby", on: "Heiðabýr", d: "Danimarka'nın güneyindeki büyük ticaret limanı; Danevirke surlarıyla korunuyordu. Arap gezgin at-Tartuşi 10. yüzyılda burayı ziyaret etti.", ev: null, dx: -56, dy: 12 },
    { id: "birka", L: "trade", ll: [17.54,59.33], n: "Birka", on: "Bjǫrkø", d: "Mälaren gölündeki ticaret kenti. Bulunan Abbasi dirhemleri ve ipek, Doğu ile bağlantının kanıtıdır. 829'da Ansgar burada Hristiyanlığı vaaz etti.", ev: null, dx: -46, dy: -10 },
    { id: "uppsala", L: "trade", ll: [17.63,59.86], n: "Uppsala", on: "Uppsalir", d: "Bremenli Adam'ın Thor, Odin ve Freyr heykellerinin bulunduğu tapınağı anlattığı kült merkezi. Üç kraliyet höyüğü buradadır.", ev: { t: "char", id: "freyr" }, dx: 8, dy: -8 },
    { id: "kaupang", L: "trade", ll: [10.0,59.0], n: "Kaupang", on: "Skíringssalr", d: "Norveç'in en eski kenti; Ohthere (Óttarr) Kral Alfred'e bu limandan söz etmişti.", ev: null, dx: 6, dy: 12 },
    { id: "nidaros", L: "trade", ll: [10.4,63.43], n: "Trondheim", on: "Niðaróss", d: "997'de Olaf Tryggvason tarafından kuruldu; Aziz Olaf'ın türbesiyle Kuzey'in en önemli hac merkezi oldu.", ev: { t: "char", id: "olaf_tr" } },
    { id: "ladoga", L: "trade", ll: [32.3,60.0], n: "Staraya Ladoga", on: "Aldeigjuborg", d: "750'lerde kurulan, Doğu'ya açılan ilk İskandinav ticaret karakolu.", ev: null, dx: 8, dy: -6 },
    { id: "novgorod", L: "trade", ll: [31.27,58.52], n: "Novgorod", on: "Hólmgarðr", d: "Rus Birincil Kroniği'ne göre 862'de Rurik (Hrœrekr) burada hüküm sürmeye çağrıldı. Olaf Tryggvason ve Harald Hardrada burada sığındılar.", ev: { t: "char", id: "olaf_tr" } },
    { id: "kiev", L: "trade", ll: [30.52,50.45], n: "Kiev", on: "Kænugarðr", d: "Oleg (Helgi) 882'de ele geçirdi. Yaroslav'ın kızı Elisif (Elizabeth) Harald Hardrada ile evlendi.", ev: { t: "char", id: "harald_hr" } },
    { id: "rapids", L: "trade", ll: [35.1,47.9], n: "Dinyeper Çağlayanları", on: "Aifor / Gelandri", d: "Konstantinos Porfirogennetos'un De Administrando Imperio'sunda Rusça ve 'Rus' (İskandinav) adlarıyla sayılan yedi çağlayan. Tekneler kıyıdan taşınırdı; Peçenek pususu en büyük tehlikeydi.", ev: null, dx: 8, dy: 4 },
    { id: "miklagardr", L: "trade", ll: [28.97,41.01], n: "Konstantinopolis / İstanbul", on: "Miklagarðr", d: "'Büyük Şehir'. Vareg Muhafızları (Væringjar) imparatora hizmet etti. Ayasofya'nın güney galerisindeki korkuluğa kazınmış 'Halfdan' yazıtı onların izidir.", ev: { t: "stone", id: "halfdan" }, dx: 8, dy: 14 },
    { id: "bulgar", L: "trade", ll: [49.1,54.97], n: "Volga Bulgar", on: "Bulgar", d: "922'de Abbasi elçisi İbn Fadlan burada 'Rusiyya' tüccarlarını ve bir şefin gemi yakma cenazesini ayrıntılı biçimde anlattı.", ev: null },
    { id: "itil", L: "trade", ll: [47.9,46.3], n: "Itil", on: "Itil (Hazar başkenti)", d: "Hazar Kağanlığı'nın başkenti; Volga'nın Hazar Denizi'ne döküldüğü yerde vergi ve ticaret merkezi.", ev: null },
    { id: "baghdad", L: "trade", ll: [44.4,33.3], n: "Bağdat", on: "Serkland", d: "İskandinavların 'Serkland' (ipek/Sarazen ülkesi) dediği bölgenin merkezi. İbn Hurdazbih, Rus tüccarlarının develerle Bağdat'a vardığını yazar. Ingvar Seferi taşları (y. 1041) Serkland'a gidenleri anar.", ev: null },
    { id: "orkney", L: "atl", ll: [-3.0,59.0], n: "Orkney", on: "Orkneyjar", d: "Orkneyinga saga'nın jarllığı; 1468'e kadar Norveç/Danimarka tacına bağlı kaldı.", ev: null, dx: -52, dy: 8 },
    { id: "faroe", L: "atl", ll: [-6.9,62.0], n: "Faroe Adaları", on: "Færeyjar", d: "'Koyun Adaları'. Færeyinga saga'ya göre Grímr kamban ilk yerleşimci; Norveç-İzlanda yolunun durağı.", ev: null },
    { id: "reykjavik", L: "atl", ll: [-21.9,64.15], n: "Reykjavík", on: "Reykjavík", d: "Landnámabók'a göre İngólfr Arnarson 874'te yüksek sezonu sütunlarını denize atıp karaya vurdukları yere yerleşti. 930'da Þingvellir'de Alþingi kuruldu.", ev: { t: "char", id: "harald_ha" } },
    { id: "brattahlid", L: "atl", ll: [-45.5,61.15], n: "Brattahlíð", on: "Brattahlíð (Eystribyggð)", d: "Kızıl Erik'in çiftliği; Doğu Yerleşimi'nin merkezi. Þjóðhildr'in kilisesi burada bulundu.", ev: { t: "char", id: "erik_red" } },
    { id: "vestribyggd", L: "atl", ll: [-51.0,64.2], n: "Batı Yerleşimi", on: "Vestribyggð", d: "Bugünkü Nuuk yakınlarında; y. 1350'de terk edildi (Ívarr Bárðarson'un raporu).", ev: null },
    { id: "markland", L: "atl", ll: [-60.0,54.5], n: "Markland", on: "Markland", d: "'Orman Ülkesi', muhtemelen Labrador. 1347'ye kadar Grönlandlıların kereste için gittiği kaydedilir.", ev: null },
    { id: "vinland", L: "atl", ll: [-55.53,51.6], n: "L'Anse aux Meadows", on: "Vínland / Leifsbúðir", d: "Avrupalıların Amerika'daki bilinen en eski yerleşimi. Ahşap kesim tarihi 1021 olarak kesinleştirildi. UNESCO Dünya Mirası.", ev: { t: "char", id: "leif" } }
  ]
};
