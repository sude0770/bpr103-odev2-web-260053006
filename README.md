# BPR 103 Ödev 2 – Kafe Sipariş Sistemi

- Ders Kodu: BPR 103
- Ders Adı: Web Tasarımı ve Kodlama
- Dönem: 2026-2027 Güz
- Öğretim Elemanı: Öğr. Gör. Hüseyin Umut Yüksel
- Ödev No: 2
- Ödev Adı: Kafe Sipariş Sistemi
- Öğrenci Adı Soyadı: Sude Etyemez
- Öğrenci No: 260053006
- Program: Bilgisayar Programcılığı
- GitHub Kullanıcı Adı: sude0770
- GitHub Repo Linki: https://github.com/sude0770/bpr103-odev2-api-260053006, https://github.com/sude0770/bpr103-odev2-web-260053006
- Yayın Adresi (Ön Yüz): https://sude0770.github.io/bpr103-odev2-web-260053006/
- API Adresi: http://localhost:3000 (yerel)

## Golden Hour • Geliştirme sürümü

Node.js 24 ile iki depoda ayrı terminallerde `npm ci` ve `npm run dev` çalıştırın.
İlk çalışmada API ve tarayıcıda menü inceleme hazırlanmıştır. Sipariş ve yönetim çalışmaları sürüyor.
Yayın adresleri hedeftir. Ödev 1 menüsü ve tasarımı temel alınarak dönüşüm, kodlama ve testlerde ChatGPT kullanıldı.

Golden Hour'un dört sayfası Vite ile derlenir. Ürün fotoğrafları temsilidir. Tema, sepet ve rezervasyon örnekleri bu tarayıcıda saklanır.
Frankfurter v2 belgeleri https://frankfurter.dev/ ve adresi https://api.frankfurter.dev/v2/rates?base=TRY&quotes=EUR,USD
Yerel API ile tüm filtreler kullanılabilir. Render hazır olduğunda VITE_API_URL değişkenine API adresini atayıp `npm run build` çalıştırın. GitHub Pages kaynağı main /docs.
API tanımlanmadan yapılan derleme, sunucuda önceden hesaplanan menü sonuçlarını kullanır. Serbest arama canlı API gerektirir.
