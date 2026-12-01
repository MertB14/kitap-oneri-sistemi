# Problem ve Kullanım Bağlamı

**Proje:** Rafine – Kütüphane Akıllı Arama ve Kitap Öneri Sistemi
**Ders:** BM 433 – İnsan-Bilgisayar Etkileşimi

> **Kanıt durumu:** Problem tanımı ilk olarak varsayımlarla yazılmış, ardından 2 kullanıcı görüşmesine göre düzeltilmiştir ([Kullanıcı Görüşmeleri](Kullanici-Gorusmeleri.md)). İki katılımcı da 18–24 yaşındadır; bulgular genellenemez. Belgeler, uygulamanın ilk sürümleri yazıldıktan sonra hazırlanmıştır.

## 1. Problem tanımı

Kütüphane kullanıcıları katalogda bir kitabı bulmak, kitabın kendilerine uygun olup olmadığına karar vermek ve kitap başkasındaysa ne zaman döneceğini öğrenmek ister. Görüşülen iki katılımcı da kitabı adıyla aramaktadır, ama sonuç çıkmadığında sistemden ayrılıp görevliye sormakta veya internette araştırmaktadır. Karar için gereken yazar, özet, yorum ve sayfa sayısı gibi bilgiler ile okunaklı, sade bir arayüz önem taşımaktadır: K1 küçük yazıdan ve karmaşık arayüzden yorulduğunu, K2 sade arayüz istediğini belirtmiştir. Ne okuyacağını bilmeyen kullanıcı ise kütüphaneden hiç yararlanmayabilir: *"Ne okuyacağımı bilmediğimde okumuyorum."* (K2)

**Problem cümlesi:** Kütüphane kullanıcılarının, çoğunlukla telefondan, aradıkları kitabı adı veya konusuyla hızla bulmaya, karar için gereken bilgileri sade ve okunaklı biçimde görmeye, kitabın ne zaman döneceğini öğrenmeye ve ne okuyacaklarını bilmediklerinde ilgi alanlarına uygun öneriler almaya ihtiyacı vardır.

**Görüşmeyle değişen nokta:** İlk problem cümlesinde "tam adını bilmedikleri kitaplar" vurgusu vardı. İki katılımcı da böyle bir sorun yaşamadığını söylediği için bu vurgu çıkarıldı.

## 2. Varsayımlar ve görüşme sonuçları

| No | İlk varsayım | Sınanan tasarım kararı | Sonuç (2 katılımcı) |
|----|--------------|------------------------|---------------------|
| H1 | Kullanıcılar kitabın tam adını veya yazımını her zaman bilmez; Türkçe karakter ve yazım hataları aramayı sonuçsuz bırakır. | Karakter duyarsız arama, "Bunu mu demek istediniz?" | **Değişti:** iki katılımcı da adı bildiğini söyledi; yazım hatası sorulmadı |
| H2 | Kullanıcılar kitabı adıyla olduğu kadar konu ve türe göre de arar. | Etiket ve özet içinde arama, kategori ve yazar filtresi | **Değişti:** ad 2/2, konu 1/2 |
| H3 | Kullanıcı rafa gitmeden önce kitabın alınabilir olup olmadığını öğrenmek ister. | Kartta durum bilgisi, pencerede kopya sayısı ve tahmini iade tarihi | **Kısmen doğrulandı:** iade bilgisi 2/2 isteniyor; "rafa gitmeden" doğrudan söylenmedi |
| H4 | Karar vermek için kısa bir özet ve temel bilgiler yeterlidir; ayrı bir sayfaya gitmek gerekmez. | En fazla 6 cümlelik özet içeren açılır pencere | **Değişti:** özet gerekli ama K1 yorum ve sayfa sayısına da bakıyor |
| H5 | Kullanıcı bir öneriye nedenini gördüğünde daha çok güvenir. | Öneri kartındaki neden metni | **Doğrulanamadı:** neden metninden söz edilmedi; K2 istemediği öneriden rahatsız olur |
| H6 | Kullanıcılar kataloğa telefondan da erişmek ister ve uzun okumada göz yorgunluğu yaşar. | Mobil uyumlu yerleşim, koyu mod, düşük parlaklıklı renkler | **Değişti:** telefon 2/2; dile getirilen sorun parlaklık değil, yazı boyutu ve karmaşıklık |

## 3. Kapsam

**Kapsam içinde:** Anahtar kelime araması, kategori/yazar filtresi, kitap detay penceresi, ödünç durumunu görme, favoriler, öneriler, Keşif Kuyruğu, açık/koyu tema.

**Kapsam dışında:** Kullanıcı hesabı ve giriş, gerçek kütüphane otomasyonuna bağlantı, personel işlemleri (kitap ekleme, stok yönetimi), ceza ve rezervasyon işlemleri.

**Prototip sınırları:**

- Katalog, 14 kategoride 112 kitaplık örnek veridir. Kopya sayıları ve raf kodları temsilîdir, puanlar ve sayfa sayıları da örnek değerlerdir.
- "Ödünç al" düğmesi bir benzetimdir; yalnızca kullanıcının kendi tarayıcısındaki kaydı değiştirir.
- Veriler `localStorage` içinde tutulur, başka cihaza taşınmaz.
- Ödünç alınan kitapların toplu listesi yoktur; iade tarihi kitabın kendi penceresinden görülür.

## 4. Kullanım bağlamı (ISO 9241-11)

| Boyut | Açıklama |
|-------|----------|
| **Kullanıcılar** | Halk veya üniversite kütüphanesini kullanan okurlar; dijital beceri düzeyi ve yaş aralığı geniş. Ayrıntı: [Personalar](Personalar.md) |
| **Hedefler** | Belirli bir kitabı bulmak, konuya göre kitap keşfetmek, alınabilirliği öğrenmek, sonra okunacakları saklamak |
| **Görevler** | G1–G9, ayrıntı: [Görev Analizi](Gorev-Analizi.md) |
| **Donanım** | Öncelikle telefon (görüşmelerde 2/2; dokunmatik, 320 piksel genişliğe kadar); kütüphane bilgisayarı (K1); tablet, klavye ve fare ile masaüstü |
| **Yazılım** | Güncel bir web tarayıcısı; kurulum gerekmez |
| **Fiziksel ortam** | Görüşmelerden: evde boş vakitte (K2), "her yerde ve her koşulda" (K1), kütüphanede (K1). Varsayım: raf arasında ayakta (tek el, kısa süreli), düşük ışıkta akşam kullanımı |
| **Sosyal ortam** | Genellikle tek başına kullanım; kütüphanede sessiz ortam, ses geri bildirimi uygun değil |
| **Zaman baskısı** | Raf arasında birkaç dakikalık hızlı kontrol veya evde rahat keşif |

## 5. Bağlamın tasarıma etkisi

| Bağlam özelliği | Tasarım sonucu |
|-----------------|----------------|
| Raf arasında tek elle telefon kullanımı | Sekmeler kaydırırken ekranda kalır, detay penceresi ekranın altından açılır, dokunmatik ekranda hedefler en az 44 piksel |
| Akşam ve düşük ışıkta okuma | Tek dokunuşla koyu mod; saf beyaz ve saf siyah kullanılmaz |
| Sessiz ortam | Tüm geri bildirim görsel ve metinseldir |
| Kısa süreli kullanım | Yazarken otomatik sonuç; ödünç durumu kartta, ek tıklama gerektirmeden görünür |
| Farklı dijital beceri düzeyleri | Dört sekmeli sade yapı, kayıt veya giriş zorunluluğu yok |
| Telefonda küçük yazıdan yorulma ve sadelik isteği (K1, K2) | Düz yüzeyli kartlar; telefonda başlık 15, yazar 14, etiket 13 piksel |
| Ne okuyacağını bilmeme (K2) | Keşif Kuyruğu: tek seferde tek öneri, 10 kitaplık kısa tur |

## 6. Başarı ölçütleri (ISO 9241-11)

Sonuçlar 1 katılımcıyla (K1, bilgisayar) ölçülmüştür ve genellenemez. Ayrıntı: [Görev Analizi](Gorev-Analizi.md), bölüm 4.

| Boyut | Ölçüt | Hedef | Sonuç |
|-------|-------|-------|-------|
| Etkinlik | Görevlerin yardımsız tamamlanma oranı | En az %90 | %91 (10 / 11) |
| Verimlilik | Görev başına süre ve hata sayısı | Görev Analizi'ndeki hedef süreler | 8 / 11 hedef içinde, 2 hata |
| Memnuniyet | Sistem Kullanılabilirlik Ölçeği (SUS) puanı | En az 75 | 97,5 |
