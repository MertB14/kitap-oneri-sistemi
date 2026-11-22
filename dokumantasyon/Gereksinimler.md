# Gereksinimler

Bu belge kullanıcı gereksinimlerini, bunların tasarıma yansımasını, ISO 9241 ilişkisini ve BM 433 checklist durumunu içerir.

> **Kanıt durumu:** Gereksinimlerin kaynağı proje tanımı, [Problem ve Kullanım Bağlamı](Problem-ve-Kullanim-Baglami.md) belgesindeki varsayımlar ve 2 [kullanıcı görüşmesidir](Kullanici-Gorusmeleri.md) (K1, K2). Görüşme kaynaklı gereksinimler tek veya iki kişiye dayanır; kesin kullanıcı talebi olarak genellenemez.

## Gereksinim özeti

**Kullanıcı:** Kitap arayan veya ne okuyacağına karar vermek isteyen kütüphane okurları; görüşmelerde ana cihaz telefon.

**Toplam:** 23 işlevsel gereksinimden 20'si uygulandı. Eksikler: "Ödünçlerim" listesi (İG-17), sayfa sayısına göre sıralama (İG-19), okur yorumları (İG-20).

| Kullanıcı ihtiyacı | Karşılayan özellik | Dayanak |
|--------------------|--------------------|---------|
| Kitabı hızla bulmak | Çok alanlı, Türkçe karakter duyarsız arama; kategori ve yazar filtresi | Proje tanımı, K1, K2 |
| Karar vermek | Detay penceresi, en fazla 6 cümlelik özet, sayfa ve puan bilgisi, benzer kitaplar | Proje tanımı, K1 |
| Alınabilirliği öğrenmek | Kartta ödünç durumu, kopya sayısı, iade tarihi ve kalan gün | Proje tanımı, K1, K2 |
| Sonra okumak için saklamak | Favoriler ve geri alma | Proje tanımı, K1 |
| Ne okuyacağını bulmak | Gerekçeli öneriler, Keşif Kuyruğu, "İlgilenmiyorum" | Proje tanımı, K2 |
| Rahat okumak | Sade kartlar, telefonda büyük yazı, açık/koyu tema, en az 4,5:1 kontrast | Proje tanımı, K1, K2 |
| Her cihazdan kullanmak | Telefon ve masaüstü uyumlu yerleşim; kurulum ve giriş yok | Proje tanımı, K1, K2 |

## 1. İşlevsel gereksinimler

| No | Gereksinim | Öncelik | Kaynak | Görev | Uygulama durumu |
|----|------------|---------|--------|-------|-----------------|
| İG-1 | Başlık, yazar, etiket, kategori ve özette anahtar kelime araması | Zorunlu | Proje tanımı, K1, K2 (ad), K2 (konu) | G1 | Var |
| İG-2 | Türkçe karakter ve büyük/küçük harf duyarsız arama | Önemli | H1 (görüşmede sorulmadı) | G1 | Var |
| İG-3 | Yazım hatasında düzeltme önerisi | İstenen (önceden Önemli; adı bilmeme sorunu görüşmelerde çıkmadı) | H1 (görüşmede sorulmadı) | G1 | Var |
| İG-4 | Kategori ve yazar filtresi | Zorunlu | Proje tanımı | G2 | Var |
| İG-5 | Rafta olanlar filtresi ve sıralama | Önemli | H3 | G2 | Var |
| İG-6 | Kitap detayını açılır pencerede gösterme; kapağın yanında bilgiler | Zorunlu | Proje tanımı, K1 | G3 | Var |
| İG-7 | En fazla 6 cümlelik özet | Zorunlu | Proje tanımı, K1 | G3 | Var |
| İG-8 | Ödünç durumu, kopya sayısı, tahmini iade tarihi | Zorunlu | Proje tanımı, K1, K2 | G4 | Var |
| İG-9 | Favorilere ekleme, çıkarma ve geri alma | Zorunlu | Proje tanımı, K1 | G5 | Var |
| İG-10 | Favoriler sekmesi; boşken tüm kitaplara geçiş düğmesi | Zorunlu | Proje tanımı | G6 | Var |
| İG-11 | Favori, ödünç ve inceleme geçmişine dayalı öneri; geçmiş yoksa en beğenilenler | Zorunlu | Proje tanımı, K1, K2 | G7 | Var |
| İG-12 | Her önerinin nedenini gösterme | Önemli | H5 (görüşmede doğrulanamadı) | G7 | Var |
| İG-13 | Benzer kitaplar | Önemli | H4, K2 | G3 | Var |
| İG-14 | Tek dokunuşla açık / koyu mod, tercihin saklanması | Zorunlu | Proje tanımı, H6 | G8 | Var |
| İG-15 | En az 100 kitap, çeşitli kategoriler | Zorunlu | Proje tanımı | – | Var (112 kitap, 14 kategori) |
| İG-16 | Ödünç alma ve iade benzetimi | Ek | H3 | G9 | Var |
| İG-17 | Ödünç alınan kitapların toplu listesi | İstenen | Görev analizi | G9 | **Yok** – sonraki sürüm |
| İG-18 | İade tarihinin yanında kalan gün sayısı | Önemli | K1, K2 | G4 | Var |
| İG-19 | Sayfa sayısına göre sıralama | Önemli | K1 | G2, G3 | **Yok** – sonraki sürüm |
| İG-20 | Kitap hakkında okur yorumları | İstenen | K1 | G3 | **Yok:** gerçek veri gerektirir; prototipte yalnızca örnek puan var |
| İG-21 | Bir öneriyi "ilgilenmiyorum" diyerek eleme; seçim Keşif Kuyruğu ve Öneriler'de geçerli, geri alınabilir ve sıfırlanabilir | Önemli | K2 | G10 | Var |
| İG-22 | Keşif Kuyruğu: arama geçmişi ve favorilere göre tek seferde 1 öneri; favorilere ekle, ilgilenmiyorum, önceki, sonraki; 10 kitaptan sonra bitiş sayfası ve yeni kuyruk | Önemli | K2 ("Ne okuyacağımı bilmediğimde okumuyorum"), proje ekibi | G10 | Var |
| İG-23 | Arama geçmişini saklama ve temizleme | Önemli | İG-22 | G1, G10 | Var; yalnızca tarayıcıda saklanır |

İG-18–23 görüşmelerden sonra eklenmiştir. İG-19 ve İG-20 henüz uygulanmamıştır.

**Öneri yöntemi:** Kitaplar arası benzerlik aynı yazar (0,40), aynı kategori (0,35) ve ortak etiket oranından (en fazla 0,50) hesaplanır. Kullanıcı profilinde favoriler 3, ödünç alınanlar 2, incelenen kitaplar 1 ağırlıklıdır.

**Keşif Kuyruğu yöntemi:** Yalnızca favoriler ve arama geçmişi kullanılır. Puan; favorilere benzerlikten (ağırlık 3), arama sonucuyla doğrudan eşleşmeden (en fazla 2) ve aramanın ilk 3 sonucuna benzerlikten (ağırlık 1) oluşur; son aramalar daha ağırlıklıdır. Veri yoksa en yüksek puanlı kitaplar gelir. Bir kuyrukta aynı yazardan en fazla 2, aynı kategoriden en fazla 4 kitap bulunur; aday yetmezse bu sınır gevşer. Favoriler, ödünç alınanlar, "ilgilenmiyorum" denenler ve önceki kuyruklarda görülenler dışarıda kalır; görülmemiş kitap kalmazsa katalog baştan dolaşılır.

## 2. İşlevsel olmayan gereksinimler

| No | Gereksinim | Ölçüt | Doğrulama durumu |
|----|------------|-------|------------------|
| İOG-1 | Okunabilirlik | Metin kontrastı en az 4,5:1 (WCAG AA) | Doğrulandı: en düşük 4,71 (açık), 4,77 (koyu) |
| İOG-2 | Duyarlı tasarım | 320 piksel genişlikte yatay taşma yok | Doğrulandı: Edge'de 320 ve 390 piksel genişlikte taşma yok; gerçek telefonda denenmedi |
| İOG-3 | Klavye erişimi | Tüm işlevler klavyeyle kullanılabilir, odak kaybolmaz | Kısmen: odak davranışı komut dosyasıyla sınandı; elle tam tur ve ekran okuyucu testi yapılmadı |
| İOG-4 | Dokunma hedefi | Dokunmatik ekranda en az 44 piksel | CSS ile tanımlı; gerçek cihazda denenmedi |
| İOG-5 | Hareket hassasiyeti | Azaltılmış hareket tercihine uyum | CSS ile tanımlı |
| İOG-6 | Yanıt süresi | Yazmayı bıraktıktan yaklaşık 150 ms sonra sonuç | Bekleme süresi kodda tanımlı |
| İOG-7 | Kalıcılık | Favori, ödünç, geçmiş ve tema yeniden açılışta korunur; kayıt olmazsa kullanıcı uyarılır | Kayıt hatası uyarısı sınandı |
| İOG-8 | Kolay erişim | Kurulum ve giriş gerektirmez | Var |
| İOG-9 | Telefonda okunabilir yazı boyutu (K1) | Kart başlığı ve yazar en az 14 piksel, durum etiketi en az 13 piksel | Doğrulandı: 320, 360 ve 390 piksel genişlikte başlık 15, yazar 14, etiket 13 piksel; gerçek telefonda denenmedi |
| İOG-10 | Sade arayüz (K1, K2) | Görevlerde karmaşıklık şikâyeti olmaması; test sonrası sorulur | Ölçülmedi: kullanıcı testi yapılmadı |

## 3. Kullanılabilirlik hedefleri

Hedefler [Problem ve Kullanım Bağlamı](Problem-ve-Kullanim-Baglami.md) ile [Görev Analizi](Gorev-Analizi.md) belgelerindedir. **1 katılımcıyla (K1, bilgisayar) ölçülen sonuçlar:** %91 yardımsız tamamlanma (hedef en az %90), 11 yönergeden 8'i hedef sürede, SUS 97,5 (hedef en az 75). Tek kişilik sonuçlar genellenemez.

## 4. ISO 9241 ile ilişkilendirme

Tasarım kararlarının bir bölümü ISO 9241 ilkeleriyle sonradan eşleştirilmiştir. Tablo, standardın kavramlarıyla gerekçelendirme amacıyla hazırlanmıştır; resmî bir uygunluk değerlendirmesi değildir.

### ISO 9241-210: İnsan merkezli tasarım süreci

| Etkinlik | Projedeki durum |
|----------|-----------------|
| Kullanım bağlamını anlama | Yapıldı; 2 görüşmeyle kısmen doğrulandı ve düzeltildi |
| Kullanıcı gereksinimlerini belirleme | Yapıldı; görüşmelerden İG-18–21, İOG-9 ve İOG-10 çıkarıldı. İG-18, İG-21 ve İOG-9 uygulandı |
| Tasarım çözümleri üretme | Yapıldı; uygulama çalışır durumda |
| Tasarımı değerlendirme | Yapay zekâ destekli checklist denetimi, otomatik testler ve 1 katılımcıyla görev temelli kullanılabilirlik testi yapıldı; bulunan sorun düzeltildi, yeniden test edilmedi |

### ISO 9241-110: Etkileşim ilkeleri

| İlke | Tasarım kararı |
|------|----------------|
| Kullanıcı görevlerine uygunluk | Ödünç durumu kartta görünür; yazarken otomatik sonuç; ana görevler 1–2 etkileşim |
| Kendini açıklama | Sonuç sayısı, etkin filtreler, durum metinleri, önerinin nedeni |
| Beklentilere uygunluk | Kalp = favori, Esc = kapat, ay/güneş = tema; tüm metinlerde "siz" hitabı |
| Öğrenilebilirlik | Dört sekmeli yapı, boş ekranlarda yol gösterme |
| Kontrol edilebilirlik | Geri al, filtre temizleme, pencereyi üç yolla kapatma, tema seçimi, kuyrukta önceki/sonraki, "ilgilenmiyorum" |
| Kullanım hatalarına dayanıklılık | Pasif "Ödünç al", yazım önerisi, sonuçsuz aramada çıkış, kayıt hatası uyarısı |
| Kullanıcı katılımı | Gerekçeli öneriler, etiketlerle keşif, benzer kitaplar |

### Diğer bölümler

| Bölüm | Tasarım kararı |
|-------|----------------|
| ISO 9241-11 (kullanılabilirlik) | Bağlam tanımı; etkinlik, verimlilik ve memnuniyet hedefleri |
| ISO 9241-112 (bilgi sunumu) | Durum metin + renkle verilir; kartta yalnızca karar için gereken bilgi, ayrıntı pencerede |
| ISO 9241-125 (görsel sunum) | Kontrast, tipografi hiyerarşisi, boşluk düzeni |
| ISO 9241-171 (erişilebilirlik) | Klavye kullanımı, odak yönetimi, ARIA etiketleri, tema ve azaltılmış hareket desteği |

## 5. Checklist denetiminde bulunup düzeltilen sorunlar

Bu sorunlar checklist'e göre, yapay zekâ destekli olarak yapılan kod ve arayüz denetiminde bulunmuştur. **Kullanıcı testi veya uzman incelemesi sonucu değildir;** bu nedenle Kriter 18 ve 19'un kanıtı olarak kullanılmamalıdır.

| Sorun | Düzeltme | Sonuç |
|-------|----------|-------|
| Soluk metin kontrastı 3,11:1 | Renk koyulaştırıldı | En düşük metin kontrastı 4,71 |
| Kapak başlığı kontrastı 2,35:1 | Kapak tonları koyulaştırıldı | 4,71 (açık), 4,92 (koyu) |
| Pop-up açıkken bildirim perdenin altında kalıyordu | Bildirim pencere içine taşınıyor | Sınandı |
| Favori veya filtre tıklamasından sonra klavye odağı kayboluyordu | Odak aynı öğeye geri veriliyor | Sınandı |
| Pencere kapanınca odak kayboluyordu | Odak açan karta dönüyor | Sınandı |
| Kart başına 3 Tab durağı (toplam 336) | Kapak Tab sırasından çıkarıldı, kart başına 2 durak | Sınandı |
| Sayfada `h1` yoktu; sekme rolleri yanlış kullanılıyordu | `h1` eklendi, gezinme `aria-current` ile işaretlendi | Sınandı |
| Favori çıkarma, iade ve geçmiş silme geri alınamıyordu | "Geri al" eklendi | Sınandı |
| Kayıt başarısız olursa kullanıcı bunu bilmiyordu | Uyarı eklendi | Sınandı |
| "Sana Özel" sekmesi ile "siz" hitabı tutarsızdı | Sekme "Öneriler" oldu | Sınandı |
| Telefonda uzun listede sekmelere ulaşmak için başa dönmek gerekiyordu | Sekmeler ekranda sabit kalıyor | Sınandı |
| "Filtreleri temizle" arama metnini de siliyordu | Yalnızca filtreler temizleniyor | Sınandı |
| Etiket araması önceki filtrelerle daralıyordu | Etikete basınca kategori ve yazar sıfırlanıyor | Sınandı |
| Alttan açılan pencerede işlevsiz sürükleme çizgisi vardı | Kaldırıldı | Görsel olarak kontrol edildi |

### Görüşmelerden sonra yapılan değişiklikler

Bu değişiklikler kullanıcı görüşmelerine ve proje ekibinin isteğine dayanır. **Kullanılabilirlik testi sonucu değildir;** Kriter 19'un kanıtı olarak kullanılmamalıdır.

| Değişiklik | Kaynak | Sonuç |
|------------|--------|-------|
| Kartlar sadeleştirildi: kapak görseli, gölge ve koyu renkler kaldırıldı; düz yüzey ve yumuşak kategori şeridi kullanıldı. Pencerelerdeki kapaklar açık tonlara geçti | K1, K2 (sadelik) | Kart yazılarında en düşük kontrast 5,21; kapaklarda 8,99 (açık), 7,03 (koyu) |
| Telefonda kart yazıları büyütüldü | K1 | Başlık 12,5→15, yazar 11,5→14, etiket 11→13 piksel; telefonda 2 sütun |
| İade tarihinin yanına kalan gün eklendi | K1, K2 | Otomatik test geçti |
| Keşif Kuyruğu sekmesi eklendi | K2, proje ekibi | Otomatik test geçti (35 kontrol) |
| "İlgilenmiyorum" seçeneği eklendi | K2 | Otomatik test geçti |

### Kullanılabilirlik testinden sonra yapılan iyileştirme

Kriter 19'un kanıtı budur. Ayrıntı: [Görev Analizi](Gorev-Analizi.md), bölüm 4.

| Testte görülen sorun | Düzeltme | Sonuç |
|----------------------|----------|-------|
| K1 filtreleri ilk bakışta fark edemedi; 2. görev yardımla, 1 hatayla ve 1 dakikada tamamlandı | Geniş ekranda panele "Filtreler" başlığı; dar ekranda vurgulu ve solda duran düğme; "Sadece rafta olanlar" panelin üstünde | Otomatik kontrol geçti; **kullanıcıyla yeniden test edilmedi** |

## 6. BM 433 checklist durumu

Puanlar öz değerlendirme için **öneridir;** son kararı öğrenci verir. Ölçek: 0 = Yok/Yetersiz, 1 = Kısmen, 2 = Başarılı.

| No | Kriter | Önerilen puan | Kanıt / eksik |
|----|--------|---------------|---------------|
| 1 | Hedef kullanıcı | 2 | [Personalar](Personalar.md); P1 ve P4 görüşmelere dayanır |
| 2 | Gerçek kullanıcı problemi | 2 | Problem açık ve 2 görüşmeyle düzeltildi. Örneklem küçük: 2 kişi, aynı yaş aralığı |
| 3 | Kullanıcı gereksinimleri | 2 | Görüşme bulguları tasarıma yansıdı (İG-18, İG-21, İOG-9). Kalan: sayfa sayısına göre sıralama ve okur yorumları |
| 4 | Kullanıcı görevleri | 2 | [Görev Analizi](Gorev-Analizi.md): adımlar, etkileşim sayısı ve hedef süreler |
| 5 | Navigasyon | 2 | Dört sekme, etkin sekme işareti, telefonda sabit sekmeler, kuyrukta konum (ör. 3 / 10) |
| 6 | Tutarlılık | 2 | Ortak renk değişkenleri ve bileşenler, tek hitap biçimi: [Tasarım Kararları](Tasarim-Kararlari.md) |
| 7 | Sistem durumu | 2 | Sonuç sayısı, ödünç durumu, kayıt hatası uyarısı. Yükleme durumu yok; veri yerel olduğu için gerekmiyor |
| 8 | Geri bildirim | 2 | Her işlemde bildirim ve görsel değişim |
| 9 | Hata önleme | 2 | Pasif düğme, karakter duyarsız arama |
| 10 | Hatalardan kurtarma | 2 | Yazım önerisi, sonuçsuz aramada çıkış düğmesi, geri al |
| 11 | Bilgi mimarisi | 2 | Katalog, Favoriler, Öneriler, Keşif Kuyruğu; kartta özet, pencerede ayrıntı |
| 12 | Okunabilirlik | 2 | En düşük kontrast 4,71; K1'in küçük yazı şikâyetinden sonra telefonda kart yazıları 13–15 piksele çıkarıldı. Kullanıcıyla sınanmadı. Ölçümler: [Test Raporu](Test-Raporu.md) |
| 13 | Etkileşim yükü | 2 | Ana görevler 1–2 etkileşim |
| 14 | Kullanıcı kontrolü | 2 | Geri al, filtre temizleme, Esc, tema seçimi |
| 15 | Erişilebilirlik | 1 | Klavye, kontrast, dokunmatik var; ekran okuyucuyla ve engelli kullanıcılarla denenmedi |
| 16 | Arama / filtreleme | 2 | Çok alanlı arama, filtreler. Arama 3 sn'de tamamlandı; testte filtre sorunu bulundu ve düzeltildi |
| 17 | Duyarlı tasarım | 2 | 320, 360, 390, 768 ve 1366 piksel denendi; gerçek telefonda denenmeli |
| 18 | Kullanılabilirlik testi | 1 | Görev temelli test yapıldı, ama yalnızca 1 katılımcıyla ve bilgisayarda; SUS 97,5: [Test Raporu](Test-Raporu.md) |
| 19 | Testten sonra iyileştirme | 2 | Testte bulunan filtre sorunu düzeltildi. Yeniden test yapılmadı; süre aşımı görülen 2 görevin nedeni kaydedilmediği için onlara dokunulmadı |
| 20 | ISO 9241 ilişkilendirmesi | 2 | Bölüm 4 |
| | **Toplam** | **38 / 40** | |

Kalan 2 puan Kriter 15 ve 18'dedir. Telefonda ve daha fazla katılımcıyla test Kriter 18'i, ekran okuyucu denemesi Kriter 15'i yükseltebilir.

### Öz değerlendirme özeti için öneri

| Alan | Öneri |
|------|-------|
| Toplam puan | 38 / 40 (2 görüşme ve 1 katılımcılı kullanılabilirlik testi sonrası) |
| En güçlü yön | Ad ve konuyla arama, ödünç durumunun kartta görünmesi, geri alınabilir işlemler, Keşif Kuyruğu |
| En önemli kullanılabilirlik sorunu | Testte filtrelerin ilk bakışta fark edilmemesi (K1; 2. görev yardımla tamamlandı) |
| Yapılan iyileştirme | Testten sonra filtreler görünür hâle getirildi; görüşmelerden sonra sade kartlar, telefonda büyük yazı, kalan gün, "ilgilenmiyorum", Keşif Kuyruğu eklendi |
| Bir sonraki sürüm için hedef | Telefonda ve daha fazla katılımcıyla test, filtre düzeltmesinin yeniden testi, sayfa sayısına göre sıralama, "Ödünçlerim" listesi, ekran okuyucu denemesi. Ayrıntı: [Yol Haritası](Yol-Haritasi.md) |
