# Takilan Otomotiv — Araç Kiralama Web Projesi

**Öğrenci:** Mustafa Şen  
**Öğrenci No:** 251030075  
**Ders:** Web Programlama — Final Projesi

Canlı Site : https://senmustafa5353-cell.github.io/Takilan-otomotiv/

## Proje hakkında
Takilan Otomotiv; araçları listeleme, arama, sınıfa göre filtreleme, günlük fiyata göre sıralama ve seçilen araçlar için rezervasyon talebi önizlemesi hazırlama özelliklerine sahip, mobil uyumlu çok sayfalı bir araç kiralama web sitesidir.

## Sayfalar
- `index.html` — ana sayfa, öne çıkan araçlar ve hızlı tarih seçimi
- `vehicles.html` — araç kataloğu, arama, sınıf filtresi ve fiyat sıralaması
- `booking.html` — rezervasyon sepeti, alış/iade tarihleri ve otomatik fiyat hesabı
- `about.html` — işletme tanıtımı
- `contact.html` — e-posta biçimi dahil HTML form doğrulaması

## Teknolojiler
- HTML5 ve semantik sayfa yapısı
- CSS3, Flexbox, CSS Grid ve responsive media query
- JavaScript, DOM, olay dinleyicileri, diziler ve nesneler
- `localStorage` ile seçilen araçların sepet içinde saklanması
- `sessionStorage` ile ana sayfadan seçilen tarihlerin rezervasyon sayfasına aktarılması
- WebP araç ve logo görselleri

## Çalıştırma
1. ZIP dosyasını klasöre çıkarın.
2. Klasörü Visual Studio Code ile açın.
3. `index.html` dosyasını Live Server ile çalıştırın. Alternatif olarak `index.html` dosyasını tarayıcıda açabilirsiniz.

## Rezervasyon ve fiyat hesabı
Araçların günlük ücretleri araç kartlarında gösterilir. Rezervasyon sayfasında seçilen araçların günlük toplamı, alış ve iade tarihleri arasındaki gün sayısıyla çarpılarak genel toplam hesaplanır. Örneğin 10 gün için Renault Clio: 1.250 × 10 = 12.500 TL; Volkswagen Passat: 2.600 × 10 = 26.000 TL. İade tarihi alış tarihinden sonraysa gün sayısı otomatik güncellenir. E-posta alanları `type="email"` ve zorunlu alan doğrulamasıyla kontrol edilir.

**Önemli:** Bu proje eğitim amaçlı bir ön yüz prototipidir. Rezervasyon/iletişim formları işletmeye internet üzerinden gönderim yapmaz; rezervasyon özeti yalnızca tarayıcıda oluşturulur. Gerçek rezervasyon, müsaitlik kontrolü ve ödeme için sunucu/API entegrasyonu gerekir. Kart bilgisi alınmaz.

## GitHub Pages ile yayınlama
1. GitHub'da yeni bir depo oluşturun.
2. ZIP içeriğini (ZIP dosyasının kendisini değil, içindeki proje dosyalarını) deponun ana dizinine yükleyin. `index.html`, `css`, `js` ve `images` aynı seviyede bulunmalıdır.
3. Depoda **Settings → Pages** bölümüne girin.
4. **Deploy from a branch** seçin; branch olarak `main`, klasör olarak `/(root)` seçip **Save** düğmesine basın.
5. Birkaç dakika sonra aynı ekranda oluşan site bağlantısını açın. Ana sayfa `index.html` üzerinden yayınlanır.

## Kontrol listesi
- [x] Beş HTML sayfası ve sayfalar arası ortak navigasyon
- [x] Mobil menü ve 375 px genişliğe uygun responsive düzen
- [x] Araç arama, sınıf filtresi ve fiyat sıralaması
- [x] Araç görselleri ve günlük fiyatlar
- [x] Sepete araç ekleme ve kaldırma
- [x] Tarih aralığına göre otomatik toplam fiyat
- [x] E-posta ve zorunlu alan doğrulaması
- [x] Kullanıcıya işlem geri bildirimi
- [x] GitHub Pages yayınlama yönergesi

## Harita notu
Sayfalardaki Kadıköy/Bağdat Caddesi haritası örnek konumdur; gerçek işletme adresi olarak değerlendirilmemelidir.
