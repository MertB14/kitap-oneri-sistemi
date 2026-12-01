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

### Marka

Ürünün adı **Rafine**: *raf* (kitap rafı) ile *rafine* (arıtılmış, özenli) kelimelerinin birleşimi. Ad, kalabalık bir katalogdan okura uygun olanı süzme fikrini taşır. Slogan: *Kitabını bul, sıradakini keşfet.*

Logo, mürekkep mavisi bir karo içinde bir raf ve üzerinde üç kitap sırtından oluşur. Üçüncü kitap öne eğilmiştir; bu, raftan çekilen kitabı anlatır. Sağ üstteki amber kıvılcım akıllı öneriyi temsil eder. Logonun ve tüm görsel sistemin ayrıntıları [DESIGN.md](../DESIGN.md) dosyasındadır.

### Renkler

| Rol | Değişken | Açık tema | Koyu tema |
|-----|----------|-----------|-----------|
| Zemin | `--zemin` | `#F5F1E8` | `#171512` |
| Yüzey | `--yuzey` | `#FBF8F2` | `#1F1C18` |
| Ana metin | `--metin` | `#2A2622` | `#E9E3D8` |
| Soluk metin | `--metin-3` | `#6B6359` | `#9A9184` |
| Çizgi | `--cizgi` | `#E3DCCD` | `#332E27` |
| Vurgu | `--vurgu` | `#2E4F8A` | `#9DB7E8` |
| Rafta | `--yesil` | `#2F6B45` | `#8CC49E` |
| Ödünçte | `--amber` | `#8A5A0B` | `#DDB36A` |
| Favori | `--kalp` | `#B03A52` | `#E68C9E` |

Tüm metin renkleri WCAG AA sınırını (4,5:1) geçer; en düşük metin kontrastı açık temada 4,88 (ödünçte etiketi kendi zemininde) ve koyu temada 5,02'dir. Ölçümler [DESIGN.md](../DESIGN.md) bölüm 3'tedir.

### Tipografi

| Kullanım | Yazı tipi | Masaüstü | Telefon |
|----------|-----------|----------|---------|
| Logo ve kitap adı (pencere) | Fraunces, serif | 28 piksel | 21 piksel |
| Gövde metni | Inter, sans-serif | 15 piksel | 14,5 piksel |
| Kart başlığı | Inter, kalın | 15 piksel | 15 piksel |
| Kart yazarı | Inter | 13 piksel | 14 piksel |
| Durum etiketi | Inter | 12,5 piksel | 13 piksel |
| Özet | Inter, satır yüksekliği 1,7 | 16 piksel | 15 piksel |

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
| Kapak başlığı açık tonlu zeminde | Kapak bir kitap gibi görünsün diye koyu sırt şeridi ve yazar adı eklendi; kontrast en az 4,5:1 |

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
| Yeşil vurgu, Lora, düz renkli kapak, "Kütüphane" adı | Rafine adı ve logosu; mürekkep mavisi vurgu, sıcak kâğıt zemin, Fraunces; kitap görünümlü kapak | Ürüne ayırt edici bir kimlik kazandırmak; göz yormama ilkesi korunarak renkler yeniden ölçüldü. Kullanıcıyla yeniden test edilmedi |

Eski arayüzün ekran görüntüsü saklanmadığı için önceki durum metinle anlatılmıştır.
