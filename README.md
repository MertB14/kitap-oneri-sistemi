<img src="assets/logo-yatay.svg" alt="Rafine" height="48">

# Rafine

Kütüphane Akıllı Arama ve Kitap Öneri Sistemi

*Kitabını bul, sıradakini keşfet.*

BM 433 İnsan-Bilgisayar Etkileşimi dersi için geliştirilen bir web prototipi. Okurlar kitap arar, filtreler, kitabın özetini ve ödünç durumunu görür, favorilerini saklar ve kendilerine uygun öneriler alır.

![Katalog ekranı](dokumantasyon/gorseller/katalog-masaustu.png)

## Çalıştırma

Kurulum gerekmez. `index.html` dosyasını güncel bir tarayıcıda açmanız yeterlidir.

VS Code kullanıyorsanız `.vscode/launch.json` içindeki **Open index.html** yapılandırmasını da çalıştırabilirsiniz.

İnternet yalnızca yazı tiplerini yüklemek için kullanılır; bağlantı yoksa uygulama sistem yazı tipleriyle çalışır.

## Özellikler

| Sekme | İşlev |
|-------|-------|
| **Katalog** | Başlık, yazar, etiket, kategori ve özette arama; Türkçe karakter duyarsız eşleşme; yazım önerisi; kategori ve yazar filtresi; sıralama |
| **Favoriler** | Kaydedilen kitaplar; liste boşken tüm kitaplara geçiş |
| **Öneriler** | Favori, ödünç ve inceleme geçmişine göre gerekçeli öneriler |
| **Keşif Kuyruğu** | Arama geçmişi ve favorilere göre tek seferde bir öneri; favorilere ekle, ilgilenmiyorum, önceki, sonraki; 10 kitapta bir bitiş sayfası ve yeni kuyruk |

Kitaba tıklanınca açılan pencerede kapak, temel bilgiler, ödünç durumu, kalan gün, en fazla 6 cümlelik özet ve benzer kitaplar görünür. Açık/koyu tema tek düğmeyle değişir. Telefon ve masaüstü desteklenir.

## Prototip sınırları

- Katalog 14 kategoride 112 kitaplık örnek veridir. Kopya sayıları, raf kodları, puanlar ve sayfa sayıları temsilîdir.
- "Ödünç al" bir benzetimdir; gerçek bir kütüphane sistemine bağlı değildir.
- Hesap yoktur. Favoriler, ödünçler, geçmiş ve tema yalnızca o tarayıcıda (`localStorage`) tutulur, başka cihaza taşınmaz. Tarayıcının site verileri silinirse kaybolur.

## Tasarım sistemi

Tasarım token'ları ve kuralları [DESIGN.md](DESIGN.md) dosyasındadır; awesome-design-md yapısını izler.

## Klasör yapısı

```
index.html         Sayfa yapısı
css/style.css      Tasarım: renk değişkenleri, bileşenler, duyarlı yerleşim
js/data.js         Kitap verisi
js/app.js          Arama, filtre, öneri, keşif kuyruğu ve arayüz davranışı
assets/            Logo ve favicon dosyaları
DESIGN.md          Tasarım sistemi: renk, yazı ve bileşen kuralları
dokumantasyon/     Proje belgeleri ve ekran görüntüleri
```

## Belgeler

| Belge | İçerik |
|-------|--------|
| [Problem ve Kullanım Bağlamı](dokumantasyon/Problem-ve-Kullanim-Baglami.md) | Problem tanımı, varsayımlar, kullanım bağlamı, başarı ölçütleri |
| [Kullanıcı Görüşmeleri](dokumantasyon/Kullanici-Gorusmeleri.md) | 2 görüşmenin cevapları, bulguları ve tasarıma etkisi |
| [Personalar](dokumantasyon/Personalar.md) | Görüşmelere dayanan ve varsayıma dayalı kullanıcı profilleri |
| [Senaryolar](dokumantasyon/Senaryolar.md) | Sistemin kullanım senaryoları |
| [Gereksinimler](dokumantasyon/Gereksinimler.md) | Gereksinimler, ISO 9241 ilişkisi, checklist puanları |
| [Görev Analizi](dokumantasyon/Gorev-Analizi.md) | Görevler, adımlar, test planı ve sonuç tabloları |
| [Wireframe ve Prototip](dokumantasyon/Wireframe.md) | Ekran akışı, telefon ve masaüstü wireframe'leri |
| [Test Raporu](dokumantasyon/Test-Raporu.md) | Kullanılabilirlik testi ve otomatik kontrollerin özeti |
| [Değerlendirme Raporu](dokumantasyon/Degerlendirme-Raporu.md) | Projenin kısa değerlendirmesi: bulgular, puan, eksikler |
| [Tasarım Kararları](dokumantasyon/Tasarim-Kararlari.md) | Görsel sistem, bileşenler ve seçilme nedenleri |
| [Yol Haritası](dokumantasyon/Yol-Haritasi.md) | Tamamlanan ve sonraki işler |

## Mevcut durum

Kullanılabilirlik testi 1 katılımcıyla, bilgisayarda yapıldı: %91 yardımsız tamamlanma, SUS 97,5. Tek kişilik sonuçlar genellenemez. Gerçek telefonda ve ekran okuyucuyla deneme henüz yapılmadı.
