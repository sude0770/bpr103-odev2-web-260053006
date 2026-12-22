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
- API Adresi: https://bpr103-odev2-api-260053006.onrender.com

## Golden Hour • Canlı yayın

Node.js 24 ile iki depoda ayrı terminallerde `npm ci` ve `npm run dev` çalıştırın.
Menü filtreleri, sepet, sipariş onayı ve takip ekranı hazırdır. Yönetim ekranı ve Render API bağlantısı etkin.
Ödev 1 menüsü ve tasarımı temel alınarak dönüşüm, kodlama ve testlerde ChatGPT kullanıldı.

Golden Hour'un dört sayfası Vite ile derlenir. Ürün fotoğrafları temsilidir. Tema, sepet ve rezervasyon örnekleri bu tarayıcıda saklanır.
Frankfurter v2 belgeleri https://frankfurter.dev/ ve adresi https://api.frankfurter.dev/v2/rates?base=TRY&quotes=EUR,USD
Yerel API ile tüm filtreler kullanılabilir. Üretim derlemesi varsayılan olarak Render API adresini kullanır. Başka bir API için VITE_API_URL değişkenini ayarlayın ve `npm run build` çalıştırın. GitHub Pages kaynağı main /docs.
İsteğe bağlı VITE_PREVIEW=true derlemesi, kayıtlı menü sonuçlarını gösterir.

## Masadan sipariş

Menüdeki ürünleri sepete ekleyip masa numarası girin. Sepet yalnızca ürün numarası ve adedi gönderir. Sunucu güncel fiyatları hesaplar ve sipariş numarası verir. Hata mesajları listelenir; hata olursa sepet silinmez. Başarılı siparişte kullanılan `canvas-confetti` paketi küçük bir kutlama animasyonu gösterir. Son sipariş numarası yerel depoda tutulur.

Yerelde API çalışırken 375px ve 1366px genişliklerinde geçersiz masa numarası, sipariş onayı, takip numarasının saklanması ve bulunamayan sipariş test edildi. GitHub Pages üzerinden siparişler Render API'ye gönderilir.

## Golden Hour servis paneli

- Müşteri menüsü 13 kategoride 98 ürünle başlar. Kategori, stok ve fiyat seçimleri bir arada kullanılabilir.
- Yönetim sekmesinin ilk bölümü masaları durumlarına göre gösterir. Hazırlanan sipariş iptal edilebilir. Hazır sipariş teslim edilebilir.
- Menü özeti stok değişikliklerini gösterir. Form aynı ürünü düzenlemek, yeni ürün eklemek veya işlemi geri almak için kullanılır.
- Son açık sekme, tema, sepet ve takip numarası Golden Hour önekli anahtarlarla kaydedilir.

[Müşteri görünümü](ekran-goruntuleri/menu.jpg) ve [Yönetim görünümü](ekran-goruntuleri/yonetim.jpg) yerel API ile alınmıştır.

## Kurulum ve sınırlar

Node.js 24.2 veya üzeri ile önce API, sonra ön yüz dizininde npm install ve npm run dev çalıştırın. http://localhost:5173/menu.html sayfasını açın. Vanilla JavaScript ve Vite kullanılır. Projede oturum ve yetki denetimi yoktur. Gerçek müşteri verisi girmeyin.

Render ücretsiz servisi boşta kalınca uyuyabilir. İlk istek bu yüzden sürebilir. Geçici diskteki JSON değişiklikleri yeniden dağıtımda kaybolabilir. Kalıcı kayıt için veritabanı gerekir. 
