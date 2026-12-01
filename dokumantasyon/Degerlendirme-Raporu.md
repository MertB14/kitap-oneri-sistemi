# Kısa Değerlendirme Raporu

**Proje:** Rafine – Kütüphane Akıllı Arama ve Kitap Öneri Sistemi
**Ders:** BM 433 – İnsan-Bilgisayar Etkileşimi

## 1. Sonuç

Çalışan bir web prototipi geliştirilmiş, 2 kullanıcı görüşmesi ve 1 katılımcılı kullanılabilirlik testi yapılmıştır. Katılımcı 11 görevden 10'unu yardımsız tamamlamış, SUS puanı 97,5 olmuştur. Testte bulunan filtre sorunu düzeltilmiştir. Öz değerlendirme önerisi **38 / 40**'tır.

Sonuçlar olumludur, ancak **tek katılımcıya dayandığı için genellenemez.** Ürünün telefonda ve farklı kullanıcı gruplarıyla sınanması gerekir.

## 2. Problem ve çözüm

Görüşülen kullanıcılar kitabı çoğunlukla adıyla aramakta, telefon kullanmakta, kitap başkasındaysa ne zaman döneceğini öğrenmek istemekte ve sade, okunaklı bir arayüz beklemektedir. Bir katılımcı ne okuyacağını bilmediğinde hiç okumadığını belirtmiştir.

Sistem bu ihtiyaçlara arama, filtreler, kartta ödünç durumu, iade için kalan gün, en fazla 6 cümlelik özet, favoriler, gerekçeli öneriler ve Keşif Kuyruğu ile yanıt verir. Ayrıntı: [Problem ve Kullanım Bağlamı](Problem-ve-Kullanim-Baglami.md), [Gereksinimler](Gereksinimler.md).

## 3. Yöntem

| Çalışma | Kapsam | Sınır |
|---------|--------|-------|
| [Kullanıcı görüşmeleri](Kullanici-Gorusmeleri.md) | 2 katılımcı (K1, K2), 17 soru | İkisi de 18–24 yaşında; ileri yaş ve lise grubu yok |
| [Kullanılabilirlik testi](Test-Raporu.md) | K1, 11 görev, SUS | 1 katılımcı; bilgisayarda, telefonda değil |
| Checklist denetimi | 20 kriter üzerinden kod ve arayüz incelemesi | Yapay zekâ destekli; kullanıcı testi yerine geçmez |
| Otomatik kontroller | 35 işlev kontrolü, kontrast, 5 ekran genişliği | Gerçek cihazda ve ekran okuyucuyla değil |

## 4. Temel bulgular

| Bulgu | Kaynak | Tasarıma etkisi |
|-------|--------|-----------------|
| Kitap adını bilmeme sorunu çıkmadı | K1, K2 | Problem tanımı değişti; yazım önerisinin önceliği düştü |
| İade zamanı isteniyor | K1, K2 | Tarihin yanına kalan gün eklendi |
| Küçük yazı ve karmaşıklık yoruyor; sadelik isteniyor | K1, K2 | Kartlar sadeleşti; telefonda yazılar 13–15 piksele çıktı |
| İstenmeyen öneri rahatsız ediyor | K2 | "İlgilenmiyorum" seçeneği eklendi |
| Ne okuyacağını bilmeyince okumama | K2 | Keşif Kuyruğu eklendi |
| Filtreler ilk bakışta görülmedi | Test (K1) | Filtreler daha görünür hâle getirildi |

## 5. Test sonuçları

| Ölçüt | Hedef | Sonuç |
|-------|-------|-------|
| Yardımsız tamamlanma | En az %90 | %91 (10 / 11) |
| Hedef sürede tamamlanma | Tüm görevler | 8 / 11 |
| Hata | – | 2 |
| Ortalama zorluk | – | 1,2 / 7 |
| SUS | En az 75 | 97,5 |

Süre hedefini aşan görevler: filtreleme (1 dk), ödünçteki kitabın dönüş zamanı (44 sn), favori işlemleri (20 sn). Filtre sorunu düzeltildi; diğer ikisinin nedeni kaydedilmediği için açık kaldı.

## 6. Güçlü ve zayıf yönler

**Güçlü yönler**
- Ad ve konuyla hızlı arama; testte kitap 3 saniyede bulundu
- Ödünç durumunun kitabı açmadan görülmesi
- Geri alınabilir işlemler ve boş ekranlarda yol gösterme
- Ölçülen tüm metinlerde WCAG AA kontrastı (en düşük 4,71)

**Zayıf yönler ve eksikler**
- Tek katılımcılı test; telefonda test yok
- Filtre düzeltmesi kullanıcıyla yeniden test edilmedi
- Ekran okuyucu denemesi yok
- Sayfa sayısına göre sıralama, okur yorumları ve "Ödünçlerim" listesi yok
- Katalog ve ödünç verileri temsilî; gerçek kütüphane sistemine bağlı değil

## 7. Checklist özeti

| Puan | Kriter |
|------|--------|
| 2 (Başarılı) | 1–14, 16, 17, 19, 20 |
| 1 (Kısmen) | 15 Erişilebilirlik, 18 Kullanılabilirlik testi |
| 0 (Yok) | – |
| **Toplam** | **38 / 40** (öneri) |

Kriter gerekçeleri: [Gereksinimler](Gereksinimler.md), bölüm 6.

## 8. Sonraki adımlar

1. Düzeltilen filtreyi kullanıcıyla yeniden test etmek
2. Testi telefonda ve daha fazla katılımcıyla tekrarlamak
3. Sayfa sayısına göre sıralama ve "Ödünçlerim" listesini eklemek
4. Ekran okuyucuyla denemek

Ayrıntı: [Yol Haritası](Yol-Haritasi.md).
