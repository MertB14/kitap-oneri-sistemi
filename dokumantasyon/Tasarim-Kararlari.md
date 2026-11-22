# Tasarım Kararları

Bu belge arayüzün görsel sistemini, bileşenlerini ve kararların nedenlerini açıklar. Kaynak olarak proje isteği, kullanıcı görüşmeleri (K1, K2) ve kullanılabilirlik testi belirtilmiştir. ISO 9241 eşleştirmesi [Gereksinimler](Gereksinimler.md) belgesinin 4. bölümündedir.

Kod karşılıkları `css/style.css` dosyasının başındaki renk değişkenlerinde ve bileşen sınıflarındadır.

## 1. Tasarım ilkeleri

| İlke | Uygulama | Kaynak |
|------|----------|--------|
| Göz yormamak | Saf beyaz ve saf siyah kullanılmaz; doygunluğu düşük renkler | Proje isteği, K1 |
| Sade olmak | Kartta yalnızca karar için gereken bilgi, ayrıntı pencerede | K1, K2 |
| Durumu görünür kılmak | Durum, renkle birlikte metinle de verilir | Checklist Kriter 7 ve 15 |
| Geri dönülebilir olmak | Yanlışlık riski olan işlemlerde "Geri al" | Checklist Kriter 10 ve 14 |

## 2. Görsel sistem

### Renkler

| Rol | Değişken | Açık tema | Koyu tema |
|-----|----------|-----------|-----------|
| Zemin | `--zemin` | `#f4f5f2` | `#15181b` |
| Yüzey | `--yuzey` | `#fafbf8` | `#1c2024` |
| Ana metin | `--metin` | `#2c3135` | `#d3d7da` |
| Soluk metin | `--metin-3` | `#646b71` | `#8b939a` |
| Çizgi | `--cizgi` | `#e0e3dc` | `#2c3237` |
| Vurgu | `--vurgu` | `#38705f` | `#7cb5a7` |
| Rafta | `--yesil` | `#36704a` | `#86c19a` |
| Ödünçte | `--amber` | `#86590f` | `#d6b06c` |
| Favori | `--kalp` | `#b04458` | `#df8796` |

Tüm metin renkleri WCAG AA sınırını (4,5:1) geçer; en düşük değer açık temada 4,71, koyu temada 4,77'dir. Ölçümler: [Test Raporu](Test-Raporu.md), bölüm 4.

### Tipografi

| Kullanım | Yazı tipi | Masaüstü | Telefon |
|----------|-----------|----------|---------|
| Logo ve kitap adı (pencere) | Lora, serif | 19 / 25 piksel | 19 / 19 piksel |
| Gövde metni | Inter, sans-serif | 15 piksel | 14,5 piksel |
| Kart başlığı | Inter, kalın | 14,5 piksel | 15 piksel |
| Kart yazarı | Inter | 13 piksel | 14 piksel |
| Durum etiketi | Inter | 12,5 piksel | 13 piksel |
| Özet | Inter, satır yüksekliği 1,7 | 15,5 piksel | 15 piksel |

Telefonda kart yazıları masaüstünden büyüktür, çünkü K1 küçük yazıdan yorulduğunu söylemiştir ve telefon görüşmelerde ana cihaz olarak çıkmıştır.

### Düzen

| Genişlik | Yerleşim |
|----------|----------|
| 901 piksel ve üstü | Solda filtre paneli, sağda kart ızgarası |
| 641–900 piksel | Filtreler düğmeyle açılır |
| 640 piksel ve altı | Telefon düzeni: iki sütun, sabit sekmeler, pencere alttan açılır, Keşif düğmeleri altta sabit |

## 3. Bileşen kararları

### Kitap kartı

![Telefonda açık ve koyu tema katalog, ayrıca detay penceresi](gorseller/telefon-katalog-koyu-detay.png)

| Karar | Neden |
|-------|-------|
| Kapak görseli kaldırıldı, düz yüzey ve ince çerçeve kullanıldı | Eski kartlar koyu renkli kapak, gölge ve iki kez yazan başlık içeriyordu; K2 sade arayüz istedi |
| Kategori yalnızca soldaki yumuşak renkli şeritle gösterilir | Kategoriler ayırt edilirken renk kalabalığı oluşmaz; bilgi renge bağlı değildir, kategori pencerede yazar |
| Tüm kart tıklanabilir, kalp düğmesi ayrı kalır | Hedef büyür; klavyede kart başına 2 durak korunur |
| Ödünç durumu kartta görünür | Kullanıcı kitabı açmadan alınabilirliği öğrenir |
| Sayfa sayısı kartta gösterilmez | Kart sade kalsın diye; K1 sayfa sayısıyla karar verdiği için sıralama olarak eklenmesi planlanıyor (İG-19) |

### Detay penceresi

| Karar | Neden |
|-------|-------|
| Ayrı sayfa yerine açılır pencere | Kullanıcı listedeki yerini kaybetmez; proje isteği |
| Bilgiler kapağın yanında | Proje isteği |
| Telefonda alttan açılır | Kapatma ve eylemler başparmağa yakın kalır (varsayım; telefonda test edilmedi) |
| Kapak başlığı açık tonlu zeminde | Koyu kapaklar sade görünümle uyuşmuyordu; kontrast en az 7,03 |

### Filtreler

![Dar ekranda vurgulu Filtreler düğmesi ve açık panel](gorseller/filtre-duzeltmesi.png)

| Karar | Neden |
|-------|-------|
| Düğme vurgulu renkte ve sonuç sayısının solunda | **Kullanılabilirlik testi:** K1 filtreleri ilk bakışta göremedi |
| Geniş ekranda panele "Filtreler" başlığı | Aynı bulgu |
| "Sadece rafta olanlar" panelin en üstünde | Uzun kategori listesinin altında ekran dışında kalabiliyordu |
| "Filtreleri temizle" arama metnini silmez | Kullanıcının yazdığı metin kaybolmaz |

Bu değişiklikler kullanıcıyla yeniden test edilmemiştir.

### Keşif Kuyruğu

![Keşif Kuyruğu: açık tema, koyu tema ve bitiş sayfası](gorseller/kesif-kuyrugu.png)

| Karar | Neden |
|-------|-------|
| Tek seferde tek kitap | Proje isteği; seçim yükünü azaltır. K2: "Ne okuyacağımı bilmediğimde okumuyorum." |
| Öneri nedeni görünür | Kullanıcı önerinin nereden geldiğini anlar (H5 henüz doğrulanamadı) |
| "1 / 10" ve ilerleme çubuğu | Kullanıcı nerede olduğunu ve ne kadar kaldığını görür (Kriter 5, 7) |
| "İlgilenmiyorum" sonraki kitaba geçer, "Geri al" sunar | K2 istemediği öneriden rahatsız olur; bu kitapta yapılacak başka iş kalmaz |
| "Favorilere ekle" aynı kitapta kalır | Kullanıcı sonucu görür ve vazgeçebilir. Testte gözlenmesi gereken bir fark olarak kayıtlıdır |
| 10. kitapta düğme "Bitir" olur | Sonraki adımda ne olacağı önceden anlaşılır |
| Telefonda düğmeler altta sabit | Özet uzun olsa da düğmeler yer değiştirmez (telefonda test edilmedi) |
| Yeni kuyruk görülen kitapları tekrar etmez | Aynı kitapların dönmesi keşfi anlamsız kılar |

### Açık/koyu tema

| Karar | Neden |
|-------|-------|
| Tek düğmeyle geçiş, tercih saklanır | Proje isteği |
| Kayıtlı tercih yoksa sistem teması uygulanır | Kullanıcıyı bir ayar yapmaya zorlamaz |
| Sayfa çizilmeden tema uygulanır | Açılışta ekran yanıp sönmez |

## 4. Geri bildirim ve hata durumları

| Durum | Davranış |
|-------|----------|
| Favori, ödünç, iade | Bildirim ve görsel değişim; pencere açıkken bildirim pencerenin üstünde görünür |
| Favoriden çıkarma, iade, ilgilenmiyorum, geçmiş temizleme | 6 saniye "Geri al" |
| Sonuçsuz arama | "Bunu mu demek istediniz?" veya "Tüm kitapları göster" |
| Boş favoriler | Açıklama ve "Tüm kitaplara göz at" |
| Tüm kopyalar ödünçte | "Ödünç al" pasif; tahmini iade tarihi ve kalan gün |
| Kayıt başarısız | Kullanıcı bir kez uyarılır |

## 5. Erişilebilirlik kararları

| Karar | Durum |
|-------|-------|
| Kontrast en az 4,5:1 | Ölçüldü |
| Klavye kullanımı, "İçeriğe atla" bağlantısı, görünür odak halkası | Odak davranışı otomatik sınandı |
| Durum bilgisi metin + renk | Uygulandı |
| Dokunmatik ekranda en az 44 piksel hedef | CSS ile tanımlı; gerçek cihazda denenmedi |
| Azaltılmış hareket tercihine uyum | CSS ile tanımlı |
| Ekran okuyucu etiketleri ve canlı bölgeler | Tanımlı; **ekran okuyucuyla denenmedi** |

## 6. Değişen kararlar

| Önceki karar | Yeni karar | Neden değişti |
|--------------|------------|---------------|
| Koyu renkli kapaklı küçük kartlar; telefonda 11–12,5 piksel yazı | Sade yüzeyli kartlar; telefonda 13–15 piksel yazı | K1 küçük yazıdan ve karmaşıklıktan yorulduğunu söyledi, K2 sadelik istedi. Bedeli: telefonda satır başına kart sayısı azaldı |
| Yazım önerisi önemli öncelikte | Daha düşük öncelikte | İki katılımcı da kitap adını bildiğini söyledi |
| Filtre düğmesi sonuç sayısının sağında, düz görünümde | Vurgulu ve solda | Kullanılabilirlik testi |
| "Sadece rafta olanlar" panelin altında | Panelin üstünde | Kullanılabilirlik testi |

Eski arayüzün ekran görüntüsü saklanmadığı için önceki durum metinle anlatılmıştır.
