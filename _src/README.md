# fiveinio

Ana sayfa Türkçe olarak `/` adresinde, İngilizce olarak `/en/` adresinde yayınlanır.
GitHub Pages doğrudan kök dizini sunar.

- `_src/templates/home.html` ortak sayfa şablonunu ve iki dilde ana sayfa metinlerini içerir. Çeviri biçimi `[[Türkçe|English]]`.
- `_src/content/tr.mjs` ve `_src/content/en.mjs` hizmetleri, rehberleri, gizlilik bilgisini ve SSS yanıtlarını tutar. Dil eşleştirmesi için kayıtların sırası iki dosyada da aynı olmalı.
- `assets/` altında CSS, JavaScript, görseller ve yazı tipleri yer alır.
- `tr/`, `en/`, `index.html`, `404.html` ve `sitemap.xml` üretim çıktılarıdır. İçerik değişikliklerini kaynak dosyalarda yapın ve çıktıları aynı commit'e ekleyin.

Depo kökünden Node.js ile çalıştırın. Ek paket gerekmez.

```sh
node _src/build.mjs
node _src/tests/check.mjs
```

Yerel önizleme için `python -m http.server 8000 --bind 127.0.0.1` komutuyla kök dizini sunup http://127.0.0.1:8000/ adresini açın. Tarayıcıda dosyaya çift tıklamak kökten başlayan bağlantıları çözmez.

Teklif aracı metni yerelde hazırlar. İletişim formunun gönderim düğmesi gerçek Web3Forms isteği yapar. Otomatik tarayıcı testlerinde bu isteği taklit edin.
