// Skaldic Codex — Savaş künyeleri ve tarihsel değerlendirmeler
window.SC = window.SC || {};

SC.units = {
  huskarl: { l: "Húskarl", on: "húskarl", atk: 1.45, def: 1.5, fat: 0.8, d: "Bir lordun yeminli, zırhlı ev muhafızı. Zincir zırh (brynja), miğfer, Dan baltası. Pahalı ve sınırlı sayıda." },
  bondi: { l: "Bóndi", on: "bóndi", atk: 1.0, def: 1.0, fat: 1.0, d: "Özgür çiftçi-savaşçı; leiðangr deniz seferberliğiyle çağrılır. Kalkan, mızrak ve balta; zırhı nadirdir." },
  berserkr: { l: "Berserkr", on: "berserkr", atk: 2.0, def: 0.6, fat: 1.7, d: "‘Ayı gömlekli’ öfke savaşçısı. Haraldskvæði'de Harald'ın gemilerinde uluyan berserkir ve úlfheðnar (kurt postlular) anılır. Şok etkisi büyük, çabuk tükenir." },
  bow: { l: "Okçular", on: "bogmenn", atk: 0.8, def: 0.7, fat: 0.7, d: "Yay (bogi) ve ok; açılış atışı düşman moralini sarsar, yakın dövüşte zayıftır. Svolder'de Einarr þambarskelfir'in yayı efsanedir." }
};

SC.formations = {
  skjaldborg: { l: "Skjaldborg", tr: "Kalkan Duvarı", atk: 0.9, def: 1.4, fat: 0.85, d: "Üst üste binen yuvarlak kalkanlarla kurulan sıkı hat. Savunmada çok güçlü, ilerleme yavaş. Skaldik şiirde ‘skjaldborg’ ve ‘skjaldagarðr’ olarak geçer." },
  svinfylking: { l: "Svínfylking", tr: "Domuz Burnu Kaması", atk: 1.35, def: 0.85, fat: 1.15, d: "Önde iki, sonra üç, beş kişiyle genişleyen kama; Saxo ve Snorri'ye göre Odin'in öğrettiği formasyon. Düşman hattını yarmak için; kanatları açık kalır. Berserkir uçtayken etkisi artar." },
  strandhogg: { l: "Strandhǫgg", tr: "Kıyı Baskını (Dağınık)", atk: 1.05, def: 0.7, fat: 0.9, d: "Gemiden inip hızlı dağılan yağma grupları. Hazırlıksız hedeflere karşı ölümcül ve ganimet toplamakta hızlı; düzenli orduya karşı tehlikeli." }
};

SC.battles = [
  {
    id: "lindisfarne793", title: "Lindisfarne Baskını", on: "Lindisfarnæ", year: 793, date: "8 Haziran 793",
    place: "Lindisfarne (Kutsal Ada), Northumbria", map: "lindisfarne", leaders: [], kind: "raid",
    intro: "Üç gemi kuzeydoğudan, muhtemelen Hordaland'dan geliyor. Hedef, Aziz Cuthbert'in mezarını barındıran ve yarı günlük gelgitle anakaraya bağlanan zengin manastır. Savunma yok denecek kadar az: keşişler, birkaç rahip ve çevre köylüler. Asıl tehlike, kraliyet merkezi Bamburgh'dan (Bebbanburh) gelebilecek atlı birlik.",
    cap: 120, max: { huskarl: 25, berserkr: 10, bow: 40 }, coastal: true,
    enemy: { name: "Keşişler ve köylüler", men: 70, q: 0.25, morale: 35, prep: 0 },
    phases: [
      { name: "Yaklaşma", d: "Gemiler Kuzey Denizi'nden gelgitle adaya yaklaşıyor.", opts: [
        { l: "Şafakta doğrudan kumsala çık", d: "Hız ve sürpriz; drakkar'lar sığ suya kadar girebilir.", e: { sur: 0.4, fat: 5 } },
        { l: "Gece demir at, sessizce kuşat", d: "Kaçışları önler, ama gelgit penceresi daralır.", e: { sur: 0.25, emor: 10, fat: 10 } },
        { l: "Önce gözcü gönder", d: "Bamburgh yolunu gözetler; geri çekilmede avantaj.", e: { sur: 0.1, def: 0.15, intel: 1 } }
      ]},
      { name: "Manastıra giriş", d: "Kilise ve hazine odası önünde.", opts: [
        { l: "Kiliseye doğrudan saldır", d: "Kutsal emanetler ve altın kaplı kitaplar.", e: { atk: 0.2, loot: 1.4, emor: 15 } },
        { l: "Fidye için esir al", d: "Genç keşişler ve rahipler köle pazarında değerli.", e: { loot: 1.1, slaves: 1 } },
        { l: "Ek binaları yak, kaçanları kovala", d: "Terör yayar, ganimet dağılır.", e: { emor: 25, loot: 0.8, fat: 8 } }
      ]},
      { name: "Çekilme", d: "Gelgit dönüyor. Bamburgh'dan atlılar haber almış olabilir.", enemyAdd: { men: 60, q: 0.7, morale: 60, if: "stay" }, opts: [
        { l: "Gelgit kapanmadan gemilere dön", d: "Ganimeti güvenceye al.", e: { end: true, def: 0.2 } },
        { l: "Kalıp emanet ara (Aziz Cuthbert)", d: "Daha fazla ganimet, atlı birlikle çarpışma riski.", e: { loot: 1.0, stay: true } }
      ]}
    ],
    hist: {
      outcome: "Viking zaferi — manastır yağmalandı",
      result: "win",
      text: "Anglo-Sakson Kroniği'ne göre 'kâfirlerin akını Lindisfarne'deki Tanrı kilisesini yağma ve katliamla sefilce yok etti'. Bazı keşişler öldürüldü, bazıları denizde boğuldu, bazıları köle olarak götürüldü. Saray bilgini Alcuin, Charlemagne'ın sarayından Northumbria kralı Æthelred'e yazdığı mektupta Britanya'da daha önce böyle bir dehşetin görülmediğini yazdı. Kronik'in D ve E nüshalarında tarih '6 Ides Ocak' olarak geçer; çoğu tarihçi bunu deniz koşulları nedeniyle 8 Haziran'a düzeltir.",
      factors: ["Tam sürpriz: savunmasız kutsal mekân hiç beklenmiyordu", "Drakkar'ın sığ suya inme yeteneği", "Kısa süreli baskın, uzun çarpışmadan kaçınma"]
    }
  },
  {
    id: "paris845", title: "Paris Kuşatması", on: "Parísarborg", year: 845, date: "Mart 845 (Paskalya, 28 Mart)",
    place: "Seine Nehri ve Paris, Batı Frankya", map: "paris", leaders: ["ragnar"], kind: "raid",
    intro: "Frank kroniklerinde 'Reginherus' diye geçen reis 120 gemiyle Seine'den yukarı çıkıyor; Rouen geride yağmalanmış. Kel Charles ordusunu nehrin iki yakasına bölmüş durumda. Hedef: Paris ve çevresindeki zengin manastırlar, özellikle Saint-Germain-des-Prés.",
    cap: 5000, max: { huskarl: 800, berserkr: 300, bow: 1000 }, coastal: true,
    enemy: { name: "Kel Charles'ın Frank ordusu", men: 6000, q: 0.75, morale: 60, prep: 0.5 },
    phases: [
      { name: "Seine'de ilerleme", d: "Frank ordusu iki yakaya bölünmüş; birbirine destek veremiyor.", opts: [
        { l: "Zayıf yakadaki birliğe yüklen", d: "Bölünmüş orduyu parça parça yen.", e: { atk: 0.25, emenFrac: 0.5 } },
        { l: "İki birliği de atlayıp hızla Paris'e akın et", d: "Çatışmadan kaçın, ama düşman arkanda kalır.", e: { sur: 0.2, emor: -5, def: -0.1 } },
        { l: "Esirlerle gözdağı ver", d: "Kroniklere göre Vikingler 111 esiri karşı kıyıdaki ordunun önünde astı. Düşman moralini çökertir.", e: { emor: 30, terror: 1 } }
      ]},
      { name: "Paris'e giriş", d: "Paskalya Pazarı; şehir halkı ve keşişler kaçıyor.", opts: [
        { l: "Paskalya günü şehre gir", d: "Kutsal günde direnç en düşük düzeyde.", e: { sur: 0.3, loot: 1.3 } },
        { l: "Saint-Germain manastırını yağmala", d: "Zengin ama keşişler hazineyi kaçırmış olabilir.", e: { loot: 1.0, atk: 0.1 } },
        { l: "Şehri kuşat, kıtlığı bekle", d: "Zaman kaybı; kamplarda hastalık riski.", e: { fat: 20, loot: 0.6, disease: 1 } }
      ]},
      { name: "Kral'ın teklifi", d: "Charles, çekilmeniz karşılığında gümüş öneriyor. Kampta salgın (kroniklere göre dizanteri) başladı.", opts: [
        { l: "7.000 livre gümüşü kabul et", d: "Tarihsel karar: Danegeld ile çekilme.", e: { ransom: 7000, end: true } },
        { l: "Reddet, yağmaya devam et", d: "Ganimet artar, ama hastalık ve Frank takviyesi.", e: { loot: 0.9, fat: 20, disease: 1, emor: -10 }, enemyAdd: { men: 2500, q: 0.7, morale: 60 } }
      ]}
    ],
    hist: {
      outcome: "Fidye ile çekilme — 7.000 livre gümüş",
      result: "ransom",
      text: "Annales Bertiniani ve Translatio Sancti Germani'ye göre Vikingler Frank ordusunun bir yarısını yendi ve 111 esiri öbür yarının gözü önünde astı. 28 Mart'ta Paris'e girdiler. Kel Charles, Saint-Denis manastırında güvende beklerken çekilmeleri karşılığında 7.000 livre (yaklaşık 2.570 kg) gümüş ödedi. Bu, Frankya'daki büyük haraç ödemelerinin ilkiydi ve gelecekteki saldırıları teşvik etti. Dönüş yolunda ordunun salgınla kırıldığı ve Reginherus'un da öldüğü yazılır.",
      factors: ["Frank ordusunun ikiye bölünmesi", "Nehir yoluyla hareketlilik", "Psikolojik savaş (esirlerin idamı)", "Kralın savaş yerine ödemeyi seçmesi"]
    }
  },
  {
    id: "york866", title: "Büyük Kafir Ordusu: York", on: "Jórvík", year: 866, date: "1 Kasım 866 – 21 Mart 867",
    place: "Eoforwic / Jórvík, Northumbria", map: "york", leaders: ["ivar", "halfdan_r", "guthrum"], kind: "battle",
    intro: "865 sonbaharında Doğu Anglia'ya çıkan 'Micel hæþen here' kışı orada geçirdi ve atlarını yerel halktan aldı. Northumbria iç savaş içinde: tahttan indirilen Osberht ile yeni kral Ælla birbirine düşman. İvar ve Halfdan York üzerine yürüyor.",
    cap: 3000, max: { huskarl: 600, berserkr: 150, bow: 400 }, coastal: false,
    enemy: { name: "Northumbria (Osberht & Ælla)", men: 3500, q: 0.9, morale: 65, prep: 0.25 },
    phases: [
      { name: "Doğu Anglia'dan çıkış", d: "Atlar hazır; yol, eski Roma yolu Ermine Street üzerinden kuzeye.", opts: [
        { l: "Atlı hızlı yürüyüş", d: "Doğu Anglia atları ordunun kara hareketliliğini sağlar.", e: { sur: 0.2, fat: 5 } },
        { l: "Humber'dan gemiyle Ouse'a gir", d: "Nehirden yaklaşma; ganimet taşıma kolaylığı.", e: { sur: 0.15, def: 0.1 } }
      ]},
      { name: "York'un ele geçirilmesi", d: "1 Kasım, Azizler Günü. Şehir bayram kutlamasında.", opts: [
        { l: "Bayram günü ani baskın", d: "Tarihsel tarih: kilise bayramı sırasında savunma zayıf.", e: { sur: 0.35, emor: 15 } },
        { l: "Düzenli kuşatma", d: "Roma surları onarımsız ama yine de engel.", e: { fat: 15, atk: 0.05 } }
      ]},
      { name: "Northumbria karşı saldırısı", d: "21 Mart 867: Osberht ve Ælla barışıp ortak orduyla York'a saldırıyor. Surların bir bölümü yıkık.", ally: true, opts: [
        { l: "Düşmanı surlardan içeri al, sokaklarda sıkıştır", d: "Tarihsel taktik: içeri giren Northumbrialılar dar sokaklarda kuşatıldı.", e: { def: 0.35, atk: 0.2, emor: 10 } },
        { l: "Surları savun", d: "Yıkık Roma surları uzun bir savunmaya izin vermez.", e: { def: 0.25 } },
        { l: "Şehirden çıkıp açık arazide karşıla", d: "Kalkan duvarına karşı kalkan duvarı.", e: { atk: 0.1, def: -0.1 } }
      ]}
    ],
    hist: {
      outcome: "Viking zaferi — iki Northumbria kralı öldü",
      result: "win",
      text: "Anglo-Sakson Kroniği'ne göre Northumbrialılar şehre girdi; 'bazıları içeride, bazıları dışarıda' büyük bir kırım yaşandı ve her iki kral da öldü. Vikingler Ecgberht'i kukla kral olarak bıraktı. York, Jórvík adıyla bir İskandinav krallığının merkezi oldu (954'e kadar). Ælla'nın 'kan kartalı' ile idam edildiği anlatısı yalnızca geç sagalarda ve skaldik bir kıtanın tartışmalı yorumunda yer alır; çağdaş kaynaklarda yoktur.",
      factors: ["Northumbria iç savaşı", "Kilise bayramında baskın", "Kara hareketliliği (atlar)", "Kentsel savunmanın akıllıca kullanımı"]
    }
  },
  {
    id: "hafrsfjord872", title: "Hafrsfjord Deniz Savaşı", on: "Hafrsfjǫrðr", year: 872, date: "y. 872 (tartışmalı: 870'ler–890'lar)",
    place: "Hafrsfjord, Rogaland (Stavanger yakınları)", map: "hafrsfjord", leaders: ["harald_ha"], kind: "naval",
    intro: "Güzel Saçlı Harald'ın filosu, Hordaland kralı Eiríkr, Rogaland kralı Súlki, Agder'den Zengin Kjǫtvi ve oğlu Þórir haklang'ın birleşik filosuyla karşı karşıya. Deniz savaşları çoğu kez gemilerin yan yana bağlanmasıyla yüzen bir savaş alanına dönüşür.",
    cap: 3500, max: { huskarl: 700, berserkr: 250, bow: 600 }, coastal: true,
    enemy: { name: "Batı Norveç koalisyonu", men: 3800, q: 0.85, morale: 70, prep: 0.6 },
    phases: [
      { name: "Fiyorda giriş", d: "Koalisyon filosu fiyordun ağzında bekliyor.", opts: [
        { l: "Gemileri merkezde birbirine bağla", d: "Kralın gemisi ortada; kalkan duvarı güvertede kurulur.", e: { def: 0.3, fat: -5 } },
        { l: "Gevşek düzen, manevra", d: "Kuşatma riski ama esneklik.", e: { atk: 0.15, def: -0.1 } },
        { l: "Sahte çekilme", d: "Düşmanı dar suya çek.", e: { sur: 0.15, emor: -5, fat: 5 } }
      ]},
      { name: "Borda savaşı", d: "Gemiler çarpıştı; pruva savaşçıları (stafnbúar) ileri.", opts: [
        { l: "Berserkir pruvada", d: "‘Grenjuðu berserkir’ — Haraldskvæði'deki sahne.", e: { atk: 0.3, emor: 15, fat: 10 } },
        { l: "Önce ok ve taş yağmuru", d: "Düşman güvertelerini temizle.", e: { emor: 12, atk: 0.1 } },
        { l: "Düşman kralının gemisine kanca at", d: "Komutayı hedefle: Þórir haklang'ın gemisi.", e: { atk: 0.2, emor: 20, def: -0.1 } }
      ]},
      { name: "Son hamle", d: "Koalisyon gemileri dağılmaya başladı.", opts: [
        { l: "Kaçanları takip et", d: "Kjǫtvi bir adaya kaçıyor.", e: { atk: 0.15, fat: 12 } },
        { l: "Kazanılanı tut, gemileri ele geçir", d: "Teslim olanları affet; sadakat kazan.", e: { def: 0.2, emor: 10 } }
      ]}
    ],
    hist: {
      outcome: "Harald'ın zaferi — Batı Norveç'in birleşmesi",
      result: "win",
      text: "Haraldskvæði (Hrafnsmál), doğudan gelen kralın gemileriyle savaştığını, berserkirin uluduğunu, kurt postluların (úlfheðnar) homurdandığını ve yenilenlerin kalkanlarını sırtlarına alıp kaçtığını anlatır. Snorri'ye göre Þórir haklang düştü, Kjǫtvi bir adacığa kaçtı. Zafer Harald'ın batı kıyısında üstünlük kurmasını sağladı ve saga geleneğinde Norveç'in birleşmesinin dönüm noktası oldu. Savaşın tarihi tartışmalıdır: geleneksel tarih 872'dir, ancak birçok tarihçi 880'ler–890'ları önerir.",
      factors: ["Kraliyet hirð'inin kalitesi", "Berserkir ve úlfheðnar şok birlikleri", "Koalisyonun birlikten yoksunluğu"]
    }
  },
  {
    id: "stamford1066", title: "Stamford Köprüsü Savaşı", on: "Staðfurðubryggja", year: 1066, date: "25 Eylül 1066",
    place: "Derwent Nehri, York'un doğusu", map: "stamford", leaders: ["harald_hr"], kind: "battle",
    intro: "Harald Hardrada ve sürgündeki Tostig Godwinson, 20 Eylül'de Fulford'da kuzey kontlarını yendi. Sıcak bir günde rehineleri almak için Stamford Köprüsü'ne geldiler; ordunun üçte biri Eysteinn orri komutasında Riccall'daki gemilerin başında kaldı ve çoğu adam zincir zırhını gemilerde bıraktı. Ufukta parıldayan kalkanlar beliriyor: Kral Harold Godwinson, Londra'dan dört günlük zorlu bir yürüyüşle gelmiş.",
    cap: 6000, max: { huskarl: 1500, berserkr: 100, bow: 500 }, coastal: false, noArmor: true,
    enemy: { name: "Harold Godwinson'ın İngiliz ordusu", men: 6800, q: 0.85, morale: 75, prep: 0.7 },
    phases: [
      { name: "Derwent kıyısında sürpriz", d: "İngilizler batı kıyısında; Norveçliler iki yakaya dağılmış.", opts: [
        { l: "Köprüyü tek savaşçıyla tut, doğu yakada kalkan halkası kur", d: "Anglo-Sakson Kroniği'nin C nüshasına eklenen anlatı: tek bir Norveçli köprüyü uzun süre tuttu.", e: { def: 0.3, emor: 8, timeGain: 1 } },
        { l: "Hemen Riccall'a haberci gönder: zırhlar ve Orri gelsin", d: "Zırhlar ikinci evrede yetişebilir; köprü savunmasız kalır.", e: { reinforce: 1, def: 0.05, emor: -5 } },
        { l: "Köprüden karşı yakaya saldır", d: "Zırhsız adamlarla ani karşı hücum.", e: { atk: 0.2, def: -0.2 } }
      ]},
      { name: "Kalkan halkası", d: "İngiliz huscarl'ları ve fyrd kalkan duvarına yükleniyor.", opts: [
        { l: "Halkayı ne olursa olsun koru", d: "Disiplin: hattı bozma.", e: { def: 0.35, atk: -0.1 } },
        { l: "İngilizler geri çekilince kovala", d: "Tarihte Norveçliler bu hataya düştü ve düzen bozuldu.", e: { atk: 0.3, def: -0.35, emor: 5 } },
        { l: "Kral öne çıksın, ‘Hjálmr Haralds’", d: "Harald'ın kendisi saldırıya önderlik eder: büyük moral, büyük risk.", e: { atk: 0.25, mor: 15, kingRisk: 1 } }
      ]},
      { name: "Orri'nin Fırtınası (Orrahríð)", d: "Riccall'dan koşarak gelen takviye yorgunluktan bitkin.", opts: [
        { l: "Son bir genel saldırı", d: "Her şeyi ortaya koy.", e: { atk: 0.3, fat: 15 } },
        { l: "Kalanları gemilere geri çek", d: "Prens Óláfr ve filo kurtarılır.", e: { end: true, retreat: 1 } }
      ]}
    ],
    hist: {
      outcome: "Norveç yenilgisi — Harald Hardrada öldü",
      result: "loss",
      text: "Heimskringla'ya göre Harold Godwinson, kardeşi Tostig'e Northumbria'yı teklif etti; Harald Hardrada'ya ise 'yedi ayak toprak, ya da diğer insanlardan ne kadar uzunsa o kadar fazlası' önerdi. Norveçliler zırhsızdı; kalkan halkası İngilizlerin sahte çekilişiyle bozuldu. Harald boğazına isabet eden bir okla öldü; Tostig de düştü. Eysteinn orri'nin takviyesi (Orrahríð) bitkin geldi ve yok edildi. Yaklaşık 300 gemiyle gelen ordudan sağ kalanları taşımak için 24 gemi yetti. Üç gün sonra Normandiyalı William Pevensey'e çıktı ve 14 Ekim'de Hastings'te Harold'ı yendi.",
      factors: ["Stratejik sürpriz: İngilizlerin 4–5 günlük zorunlu yürüyüşü", "Zırhların gemilerde bırakılması", "Ordunun bölünmesi (Riccall)", "Kalkan halkasının disiplinsiz kovalamayla bozulması"]
    }
  }
];
