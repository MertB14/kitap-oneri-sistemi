# Yol Haritası

Bu belge projenin mevcut durumunu ve bundan sonra yapılabilecek işleri öncelik sırasıyla gösterir. Aşamalar iş sırasını belirtir; takvim veya taahhüt değildir.

**Dayanaklar:** [Kullanıcı Görüşmeleri](Kullanici-Gorusmeleri.md) (K1, K2), [Görev Analizi](Gorev-Analizi.md) bölüm 4'teki kullanılabilirlik testi (K1), [Gereksinimler](Gereksinimler.md) ve BM 433 checklist'i. Görüşmeler 2, test 1 katılımcıyla yapıldığı için öncelikler yeni veriyle değişebilir.

## 1. Tamamlananlar

| Alan | Yapılan | Kaynak |
|------|---------|--------|
| Temel işlevler | Arama, kategori ve yazar filtresi, detay penceresi, favoriler, öneriler, ödünç durumu | Proje tanımı |
| Görünüm | Açık/koyu mod, mobil uyumlu yerleşim, 112 kitap | Proje tanımı |
| Okunabilirlik | Sade kartlar, telefonda büyütülmüş kart yazıları | K1, K2 |
| Karar desteği | İade tarihinin yanında kalan gün | K1, K2 |
| Keşif | Keşif Kuyruğu, "İlgilenmiyorum" seçeneği, arama geçmişi | K2, proje ekibi |
| Testten sonra iyileştirme | Filtrelerin daha görünür hâle getirilmesi | Kullanılabilirlik testi (K1) |

## 2. Kısa vade: Doğrulama

Yeni özellik eklemeden önce mevcut tasarımın sınanmasıdır.

| No | İş | Neden | Tamamlanma ölçütü | Checklist |
|----|-----|-------|-------------------|-----------|
| K-1 | Filtre düzeltmesini kullanıcıyla yeniden test etmek | Düzeltme yalnızca otomatik kontrolle sınandı | Bir katılımcı 2. görevi yardımsız tamamlar | Kriter 19'u güçlendirir |
| K-2 | Testi gerçek telefonda yapmak | Görüşmelerde iki katılımcı da telefon kullandığını söyledi, test ise bilgisayarda yapıldı | En az 1 katılımcı 11 görevi telefonda tamamlar; dokunma hedefleri ve sabit düğmeler gözlenir | Kriter 17, 18 |
| K-3 | Testi daha fazla katılımcıyla yapmak | Test tek kişiyle yapıldı; hedef 5 kişiydi | Katılımcı sayısı 5'e çıkar, sonuçlar tabloya işlenir | Kriter 18 |
| K-4 | 4. ve 5. görevlerdeki gecikmenin nedenini bulmak | Süreler hedefi aştı, neden kaydedilmedi | Sonraki testte neden not edilir, gerekirse düzeltilir | Kriter 18, 19 |
| K-5 | Ekran okuyucuyla denemek | Klavye ve odak davranışı yalnızca komut dosyasıyla sınandı | Ana görevler ekran okuyucuyla tamamlanır, sorunlar kaydedilir | Kriter 15 |

## 3. Orta vade: Eksik özellikler

Görüşmelerde veya görev analizinde görülen, henüz uygulanmamış işlerdir.

| No | İş | Dayanak | Tamamlanma ölçütü |
|----|-----|---------|-------------------|
| O-1 | Sayfa sayısına göre sıralama (İG-19) | K1 iki kitap arasında sayfa sayısı az olanı seçti | Sıralama listesine eklenir; 10. test görevi tek ekranda çözülür |
| O-2 | "Ödünçlerim" listesi (İG-17) | Görev analizi: iade tarihi yalnızca kitabın kendi penceresinden görülüyor | Ödünç alınan kitaplar ve kalan günler tek listede görünür |
| O-3 | Öneri nedenlerinin etkisini sınamak | H5 görüşmelerde doğrulanamadı | Testte katılımcılara önerinin nedeni sorulur; karar belgelenir |
| O-4 | Görüşmeleri genişletmek | İleri yaş ve lise grubundan görüşme yapılamadı; K2 okuma nedeninin sorulmadığını belirtti | Umut ve Ekin personaları gerçek veriyle güncellenir veya kaldırılır; "Neden kitap okuyorsunuz?" sorusu eklenir |

## 4. Uzun vade: Gerçek sisteme geçiş

Prototip sınırlarını aşan, bu dersin kapsamı dışındaki işlerdir. Bir kütüphaneyle iş birliği ve ayrı bir kullanıcı araştırması gerektirir.

| No | İş | Dayanak | Ön koşul |
|----|-----|---------|----------|
| U-1 | Okur yorumları (İG-20) | K1 karar verirken yorumlara bakıyor | Gerçek yorum verisi ve içerik denetimi |
| U-2 | Gerçek kütüphane otomasyonuna bağlantı | Kopya sayıları, raf kodları ve ödünç işlemleri şu an temsilî | Kütüphane sistemine erişim |
| U-3 | Kullanıcı hesabı ve cihazlar arası eşitleme | Veriler yalnızca tarayıcıda tutuluyor | U-2; kişisel veri koruma düzenlemesi |
| U-4 | Rezervasyon | Fikir aşamasında: iki katılımcı iade zamanını öğrenmek istedi, ancak rezervasyon istemedi | U-2, U-3 ve kullanıcılarla doğrulama |

## 5. Bu aşamada yapılmayacaklar

| Konu | Neden |
|------|-------|
| Personel işlemleri (kitap ekleme, stok, üyelik) | Hedef kullanıcı okurlardır; proje kapsamı dışındadır |
| Ceza işlemleri | Gerçek ödünç sistemi olmadan anlamlı değildir |
| "İstediğim kitabın anında elimde olması" (K2) | Kütüphanenin fiziksel sınırı nedeniyle bu sistemle çözülemez |

## 6. Öncelik belirleme yöntemi

1. **Önce kanıt:** Yeni özellik eklemeden önce mevcut tasarım hedef cihazda ve gerçek kullanıcıyla sınanır.
2. **Sonra kullanıcı ihtiyacı:** Görüşme veya testten gelen işler, kanıtı olmayan fikirlerin önüne geçer.
3. **En son bağımlı işler:** Dış sisteme veya gerçek veriye bağlı işler en sona bırakılır.

Her test veya görüşmeden sonra bu belge gözden geçirilir; tamamlanan işler 1. bölüme taşınır.
