# Wireframe ve Prototip

> **Kaynak:** Bu wireframe'ler kod yazıldıktan sonra, mevcut arayüzden türetilmiştir. Tasarım öncesi bir aşamanın çıktısı değildir; ekran yapısını renk ve görsel ayrıntıdan arındırılmış olarak göstermek için hazırlanmıştır.

**Çalışan prototip:** Proje kökündeki `index.html` dosyası. Kurulum gerekmez; ayrıntı: [README](../README.md). Son hâlin ekran görüntüleri: [Tasarım Kararları](Tasarim-Kararlari.md).

## 1. Ekran akışı

| Başlangıç | Eylem | Sonuç |
|-----------|-------|-------|
| Herhangi bir sekme | Sekmeye dokunma | Katalog, Favoriler, Öneriler veya Keşif Kuyruğu |
| Herhangi bir sekme | Arama kutusuna yazma | Katalog, sonuçlar yazarken güncellenir |
| Kart | Karta dokunma | Detay penceresi; kapatınca aynı karta dönülür |
| Detay penceresi | Etikete veya yazara dokunma | Pencere kapanır, Katalog ilgili sonuçlarla açılır |
| Keşif Kuyruğu | 10. kitapta "Bitir" | Kuyruk sonu sayfası |
| Kuyruk sonu | "Yeni kuyruk başlat" | Görülmemiş kitaplarla yeni kuyruk |
| Boş Favoriler | "Tüm kitaplara göz at" | Filtresiz Katalog |

## 2. Telefon

![Telefon wireframe'leri: katalog, detay penceresi, Keşif Kuyruğu ve kuyruk sonu](gorseller/wireframe-telefon.svg)

| No | Öğe | Amaç |
|----|-----|------|
| 1 | Arama kutusu | Ad, yazar veya konu ile arama; ana görev en üstte |
| 2 | Sekmeler | Dört ana bölüm; liste kaydırılırken ekranda kalır |
| 3 | Filtreler düğmesi | Paneli açar; kullanılabilirlik testinden sonra vurgulu ve solda |
| 4 | Sade kart | Ad, yazar, ödünç durumu, favori |
| 5 | Kapak ve bilgiler | Bilgiler kapağın yanında: yıl, sayfa, puan, raf |
| 6 | Durum kutusu | Ödünç durumu, kalan gün ve iki ana eylem |
| 7 | Özet | En fazla 6 cümle |
| 8 | Benzer kitaplar | Aramadan keşif; telefonda yatay kayar |
| 9 | Konum ve ilerleme | Kuyrukta nerede olunduğu |
| 10 | Öneri nedeni | Kitabın neden geldiği |
| 11 | Kuyruk düğmeleri | İlgilenmiyorum, favori, önceki, sonraki; altta sabit |
| 12 | Yeni kuyruk | Ana eylem; yanında favorilere ve son kitaba dönüş |
| 13 | Veri denetimi | Arama geçmişini ve ilgilenilmeyenleri temizleme; yalnızca varsa görünür |

## 3. Masaüstü

![Masaüstü wireframe'i: filtre paneli ve kart ızgarası](gorseller/wireframe-masaustu.svg)

| No | Öğe | Amaç |
|----|-----|------|
| 1 | Arama kutusu | Üst bölümün ortasında, her sekmeden erişilebilir |
| 2 | Sekmeler | Dar ekranda "Keşif", geniş ekranda "Keşif Kuyruğu" |
| 3 | Filtre paneli | Her zaman açık; "Filtreler" başlığı ve üstte rafta anahtarı testten sonra eklendi |
| 4 | Kart ızgarası | Sütun sayısı ekran genişliğine göre değişir |
| 5 | Sonuç sayısı | Filtrelerin etkisi anında görülür |

Favoriler ve Öneriler sekmeleri aynı kart ızgarasını kullanır, filtre paneli gösterilmez. Öneri kartlarında neden metni de bulunur. Detay penceresi masaüstünde ortada açılır.
