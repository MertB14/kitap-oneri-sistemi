# Test Raporu

Bu rapor uygulamanın kullanılabilirlik testini ve otomatik kontrollerini özetler. Test planı ve görev adımları [Görev Analizi](Gorev-Analizi.md) belgesindedir.

## 1. Özet

| Ölçüt | Hedef | Sonuç | Durum |
|-------|-------|-------|-------|
| Yardımsız tamamlanma | En az %90 | %91 (10 / 11 yönerge) | Tuttu |
| Hedef sürede tamamlanma | Tüm yönergeler | 8 / 11 | Kısmen |
| SUS | En az 75 | 97,5 | Tuttu |

**Bu sonuçlar tek katılımcıya aittir ve genellenemez.** Test, hedeflerin kanıtlanması için değil, sorun bulmak için değerlendirilmelidir. Testte 1 tasarım sorunu düzeltilmiş, süre hedefini aşan 2 görevin nedeni ise kaydedilmediği için açık kalmıştır.

## 2. Kullanılabilirlik testi

### Yöntem

| | |
|---|---|
| **Yöntem** | Görev temelli kullanılabilirlik testi; görev sonrası zorluk puanı (1 çok kolay, 7 çok zor) ve oturum sonunda SUS |
| **Katılımcı** | 1 kişi (K1): öğrenci, 18–24 yaş; ayda 1 kitap okuyor, görüşmeye de katıldı |
| **Cihaz** | Bilgisayar |
| **İzin** | Testi yapan kişinin beyanına göre alındı |
| **Plandan sapmalar** | Hedef 5 katılımcıydı, 1 kişiye ulaşıldı; telefonda test yapılmadı |

### Görev sonuçları

| Yönerge | Görev | Tamamlanma | Süre | Hedef | Hata | Zorluk |
|---------|-------|------------|------|-------|------|--------|
| 1. Kitap bulma | G1 | Evet | 3 sn | 30 sn | 0 | 1 |
| 2. Korku kategorisinde rafta olanları listeleme | G2 | **Yardımla** | **1 dk** | 30 sn | 1 | 2 |
| 3. Sayfa sayısını söyleme | G3 | Evet | 3 sn | 15 sn | 0 | 1 |
| 4. Ödünçteki kitabın dönüş zamanını söyleme | G4 | Evet | **44 sn** | 20 sn | 0 | 1 |
| 5. Favori ekleme, çıkarma, geri getirme | G5 | Evet | **20 sn** | 10 sn* | 1 | 2 |
| 6. Favorileri görüntüleme | G6 | Evet | 1 sn | 10 sn | 0 | 1 |
| 7. Önerinin nedenini açıklama | G7 | Evet | 5 sn | 30 sn | 0 | 1 |
| 8. Koyu moda geçme | G8 | Evet | 3 sn | 10 sn | 0 | 1 |
| 9. Ödünç alma ve iade | G9 | Evet | 10 sn | 20 sn | 0 | 1 |
| 10. İki kitabın uzunluğunu karşılaştırma | G3 | Evet | 12 sn | 15 sn | 0 | 1 |
| 11. Keşif Kuyruğu'nu tamamlama | G10 | Evet | 30 sn** | 3 dk | 0 | 1 |

\* Hedef tek işlem içindi; yönerge üç işlem içerdiğinden karşılaştırma kesin değildir.

\** Bu süre, kuyruktaki kitapların ayrıntılı okunmadan geçildiğini düşündürür.

**Toplam:** 2 hata, ortalama zorluk 1,2 / 7.

### SUS

| Madde | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|-------|---|---|---|---|---|---|---|---|---|----|
| Cevap | 4 | 1 | 5 | 1 | 5 | 1 | 5 | 1 | 5 | 1 |

Tek numaralı maddeler (cevap − 1) toplamı 19, çift numaralı maddeler (5 − cevap) toplamı 20. **(19 + 20) × 2,5 = 97,5**

## 3. Bulgular

Önem ölçeği: 1 küçük, 2 yavaşlatıyor, 3 yardım gerektiriyor, 4 görevi engelliyor.

| No | Bulgu | Görev | Önem | Durum |
|----|-------|-------|------|-------|
| 1 | K1 filtreler bölümünü ilk bakışta göremedi; 2. görevdeki hata bundan kaynaklandı ve görev yardımla tamamlandı | G2 | 3 | **Düzeltildi** |
| 2 | Ödünçteki kitabın dönüş zamanını bulmak 44 sn sürdü. Neden kaydedilmedi | G4 | 2 | Açık |
| 3 | Favori görevinde 1 hata oluştu. Hatanın ne olduğu kaydedilmedi | G5 | 2 | Açık |

K1 birinci bulguyu kendi hatası olarak nitelendirdi. Katılımcılar sıklıkla sorunu kendilerine bağladığı için bu durum tasarım sorunu olarak ele alınmıştır.

### Yapılan iyileştirme

| Durum | Düzeltme |
|-------|----------|
| Geniş ekran | Filtre paneline "Filtreler" başlığı eklendi |
| Dar ekran | "Filtreler" düğmesi vurgulu renge geçti ve sonuç sayısının soluna alındı |
| Her ikisi | "Sadece rafta olanlar" anahtarı panelin en üstüne taşındı; 650 piksel yükseklikte de ekranda kalıyor |

![Dar ekranda Filtreler düğmesi ve açık panel](gorseller/filtre-duzeltmesi.png)

**Yeniden test:** Düzeltme otomatik kontrollerle sınanmıştır. Kullanıcıyla yeniden test kaydı yoktur.

## 4. Otomatik kontroller

Son sürümde Microsoft Edge (başsız kip) ile çalıştırılmıştır (02/11/2026). Bu kontroller kod ve arayüz davranışını sınar; kullanıcı testi yerine geçmez.

### İşlev kontrolleri: 35 kontrol, 0 başarısız

| Alan | Sınanan davranış |
|------|------------------|
| Kalan gün | Ödünçteki kitapta tahmini süre, ödünç alınan kitapta 15 gün, "bugün" ve "gecikti" durumları |
| Arama geçmişi | Yarım yazılan aramalar tek kayıt olur; sonuçsuz arama kaydedilmez |
| Keşif Kuyruğu | 10 kitap, tek kart, konum bilgisi, önceki/sonraki, favori, ilgilenmiyorum, geri al, kalıcılık |
| Kuyruk sonu | Bitiş sayfası ve özet, son kitaba dönüş, yeni kuyrukta tekrar olmaması, katalog bitince baştan dolaşma |
| Boş durumlar | Önerilecek kitap kalmadığında sıfırlama; arama ve favori yokken en beğenilenler |
| Odak | Düğme kaybolunca veya pencere kapanınca klavye odağının korunması |
| Kart | Tüm kart tıklanabilir; kalp düğmesi çakışmaz |

### Filtre kontrolleri

320, 800 ve 1366 piksel genişlikte: "Sadece rafta olanlar" kitap sayısını 112'den 102'ye, Korku kategorisiyle birlikte 7'ye indirir; etkin filtre sayacı 2 gösterir.

### Duyarlı yerleşim

| Genişlik (piksel) | Sütun | Yatay taşma | Başlık / yazar / durum (piksel) | Keşif düğmeleri |
|-------------------|-------|-------------|---------------------------------|-----------------|
| 320 | 2 | Yok | 15 / 14 / 13 | Sabit, taşma yok |
| 360 | 2 | Yok | 15 / 14 / 13 | Sabit, taşma yok |
| 390 | 2 | Yok | 15 / 14 / 13 | Sabit, taşma yok |
| 768 | 3 | Yok | 14,5 / 13 / 12,5 | Normal akış, taşma yok |
| 1366 | 5 | Yok | 14,5 / 13 / 12,5 | Normal akış, taşma yok |

Tüm sekmeler 320, 360 ve 390 piksel genişlikte kaydırma olmadan sığar.

### Kontrast (WCAG AA sınırı 4,5:1)

> Bu tablo 02/11/2026'daki eski renk paletine aittir. Rafine paletinin ölçümleri [DESIGN.md](../DESIGN.md) bölüm 3'tedir.

| Öğe | Açık tema | Koyu tema |
|-----|-----------|-----------|
| Kart başlığı | 12,65 | 11,32 |
| Kart yazarı | 5,21 | 5,26 |
| Rafta / Ödünçte etiketi | 5,66 / 5,86 | 7,89 / 8,03 |
| Öneri nedeni | 5,54 | 7,04 |
| Kapak başlığı (tüm kitaplarda en düşük) | 8,99 | 7,03 |
| Durum kutusu başlığı | 4,96 | 7,13 |
| Bilgi etiketi (en düşük) | **4,71** | **4,77** |
| Filtreler düğmesi | 4,79 | 6,02 |

## 5. Sınanmayanlar ve sınırlılıklar

- Gerçek telefonda test yapılmadı; dar ekranlar tarayıcıda benzetildi.
- Dokunmatik hedeflerin 44 piksel olması CSS ile tanımlı, gerçek cihazda denenmedi.
- Ekran okuyucuyla ve engelli kullanıcılarla deneme yapılmadı.
- Süreler tek ölçüm olup bazıları yaklaşık olabilir.
- K1 görüşmeye de katıldığı için konuya önceden aşinaydı; SUS puanı bundan etkilenmiş olabilir.
- Sonraki adımlar: [Yol Haritası](Yol-Haritasi.md), bölüm 2.
