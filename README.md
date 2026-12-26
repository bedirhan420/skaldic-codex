# Skaldic Codex

İskandinav mitolojisi, Viking tarihi, harita üzerinde animasyonlu savaş anlatımları, tarihsel ve kozmolojik haritalar, runik taşlar, el yazmaları, Şiirsel Edda ve saga kütüphanesi ile Eski Norsça akademisini bir araya getiren Türkçe, interaktif bir web uygulaması.

## Çalıştırma

Statik bir sitedir; derleme gerekmez. Kütüphane metinleri `library/*.json` dosyalarından `fetch` ile yüklendiği için bir HTTP sunucusu üzerinden açılmalıdır:

```
python -m http.server 8000
```

GitHub Pages'te depo kökünden (main dalı, `/`) yayınlanır.

## Stil dosyasını yeniden derlemek

`app.css`, Tailwind CSS 3 ile `src/input.css` dosyasından derlenmiştir:

```
npx tailwindcss@3.4.17 -c tailwind.config.js -i src/input.css -o app.css --minify
```

## Metin kaynakları ve lisanslar

- **Şiirsel Edda** (Eski Norsça metin, İngilizce çeviri ve notlar): Edward Pettit, *The Poetic Edda: A Dual-Language Edition*, Open Book Publishers, 2023. https://doi.org/10.11647/OBP.0308 — CC BY-NC 4.0. Bu içerik yalnızca ticari olmayan amaçlarla, atıf korunarak kullanılabilir.
- **Egils saga** — W. C. Green (1893), kamu malı.
- **Grettis saga** — William Morris & Eiríkr Magnússon (1900), kamu malı.
- **Laxdæla saga** — Muriel A. C. Press (1880/1899), kamu malı.
- **Njáls saga** — George Webbe Dasent (1861), Norrœna baskısı, kamu malı (OCR ile çıkarılmıştır).
- **Heimskringla** (16 kral sagasının tamamı) — Samuel Laing (1844), Project Gutenberg dijital baskısı (#598), kamu malı.
- **Vǫlsunga saga** — William Morris & Eiríkr Magnússon (1888), Norrœna baskısı (1905), kamu malı.
- **Hervarar saga ok Heiðreks, Hrómundar saga, Nornagests þáttr, Sǫrla þáttr** — Nora Kershaw, *Stories and Ballads of the Far Past* (Cambridge, 1921). 1929 öncesi yayımlandığı için ABD'de kamu malıdır; çevirmen 1972'de öldüğünden Birleşik Krallık ve AB'de 2042 sonuna kadar telif koruması altındadır.
- Türkçe çeviriler ve diğer tüm içerik Skaldic Codex için hazırlanmıştır.
