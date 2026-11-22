# Görev Analizi

Bu belge kullanıcı görevlerini adım adım ve ölçülebilir biçimde tanımlar.

- **En az etkileşim sayısı** uygulamadaki gerçek akıştan sayılmıştır. Yazma işlemi tek etkileşim kabul edilir.
- **Hedef süreler test öncesi belirlenmiştir.** 1 katılımcıyla ölçülen değerler bölüm 4'tedir.

## 1. Görev özeti

| No | Görev | En az etkileşim | Hedef süre | Başarı ölçütü |
|----|-------|-----------------|------------|---------------|
| G1 | Anahtar kelimeyle kitap bulma | 2 (kutuya gel, yaz) | 30 sn | Aranan kitap sonuçlarda görünür |
| G2 | Kategori ve yazarla daraltma | Kategori 1; yazar 2; telefonda +1 | 30 sn | Liste yalnızca seçime uyan kitapları içerir |
| G3 | Kitabın özetini ve bilgilerini inceleme | 1 | 15 sn | Pencere açılır, istenen bilgi söylenebilir |
| G4 | Ödünç durumunu öğrenme | Durum 0; tarih veya kopya 1 | 20 sn | Doğru durum veya iade tarihi söylenir |
| G5 | Favoriye ekleme / çıkarma / geri alma | 1 | 10 sn | Kalp simgesi ve sayaç değişir |
| G6 | Favorileri görüntüleme | 1 | 10 sn | Favori listesi açılır |
| G7 | Öneri alma ve nedenini anlama | 1 | 30 sn | Öneri açılır, nedeni açıklanabilir |
| G8 | Açık / koyu tema değiştirme | 1 | 10 sn | Tema değişir ve yeniden açılınca korunur |
| G9 | Ödünç alma ve iade (benzetim) | Ödünç 2; iade 2 | 20 sn | Durum "Bu kitap sizde" olur veya önceki hâline döner |
| G10 | Keşif kuyruğunu tamamlama | Sekme 1; kitap başına 1; bitiş 1 | 3 dk | 10 kitap incelenir, bitiş sayfası görülür, yeni kuyruk başlatılır |

## 2. Hiyerarşik görev analizi

### G1 – Anahtar kelimeyle kitap bulma
```
0. Kitabı bul
   1. Arama kutusuna gel (tıkla / dokun ya da "/" tuşu)
   2. Kitap adı, yazar veya konu yaz
      → Sonuçlar yazarken güncellenir, sonuç sayısı görünür
   3. Listeyi tara, vurgulanan eşleşmeyi bul
   Hata yolu: 3a. Sonuç yoksa "Bunu mu demek istediniz?" önerisine dokun
              3b. Öneri yoksa "Tüm kitapları göster"e dokun
Plan: 1-2-3 sırayla; sonuç yoksa 3a veya 3b.
```

### G2 – Filtreyle daraltma
```
0. Listeyi daralt
   1. (Telefonda) "Filtreler"e dokun
   2. Kategori seç → yazar listesi o kategoriye göre daralır
   3. (İsteğe bağlı) Yazar seç
   4. (İsteğe bağlı) "Sadece rafta olanlar"ı aç veya sıralamayı değiştir
   5. Sonuç sayısını ve etkin filtreleri bilgi satırından kontrol et
   Geri dönüş: "Filtreleri temizle" (arama metni korunur)
Plan: 2-5 herhangi bir sırada, tekrarlanabilir.
```

### G3 – İnceleme
```
0. Kitabı incele
   1. Karta veya kitap adına dokun → pencere açılır
   2. Kapağın yanındaki bilgileri oku: kategori, ad, yazar, yıl, sayfa, puan, raf
   3. Özeti oku (en fazla 6 cümle)
   4. (İsteğe bağlı) Etikete, yazara veya benzer kitaba git
   5. Kapat: ✕ düğmesi, Esc veya pencere dışına dokunma
```

### G4 – Ödünç durumunu öğrenme
```
0. Durumu öğren
   1. Karttaki durumu oku: Rafta / Ödünçte / Sizde
   2. (Ayrıntı için) Kitabı aç
   3. Durum kutusunu oku: kopya sayısı, tahmini iade veya iade tarihi
```

### G5 – Favori işlemleri
```
0. Favoriyi yönet
   1. Karttaki kalbe veya penceredeki "Favorilere ekle"ye bas
   2. Bildirimi ve kalp simgesini doğrula
   3. (Çıkarırken yanlışlık varsa) 6 saniye içinde "Geri al"a bas
```

### G6, G7 ve G8
```
G6. "Favoriler" sekmesine geç → listeyi gör
    Liste boşsa → "Tüm kitaplara göz at"a dokun
G7. "Öneriler" sekmesine geç → kartı ve neden metnini oku → kitabı aç
    Geçmiş yoksa → en yüksek puanlı kitaplar gösterilir
G8. Üst bölümdeki ay / güneş düğmesine bas
```

### G9 – Ödünç alma ve iade
```
0. Ödünç işlemi
   1. Kitabı aç
   2. "Ödünç al"a bas → durum "Bu kitap sizde", iade tarihi 15 gün sonrası
   3. İade için "İade et"e bas → yanlışlıkla olduysa "Geri al"
   Engel: Kopya yoksa düğme pasiftir, tahmini iade tarihi ve kalan gün gösterilir.
```

### G10 – Keşif kuyruğunu tamamlama
```
0. Kuyruğu tamamla
   1. "Keşif" sekmesine geç → ilk kitap ve konum (1 / 10) görünür
   2. Kitabı, önerilme nedenini ve özeti oku
   3. Karar ver:
      3a. "Favorilere ekle" → kitap favorilere girer, aynı kitapta kalınır
      3b. "İlgilenmiyorum" → kitap bir daha önerilmez, sonraki kitaba geçilir ("Geri al" 6 saniye)
      3c. "Sonraki" → karar vermeden geçilir
      3d. "Önceki" → bir önceki kitaba dönülür
   4. 10. kitapta "Bitir" → "Keşif kuyruğu bitti" sayfası ve özet
   5. "Yeni kuyruk başlat" → görülmemiş kitaplarla yeni kuyruk
Plan: 2-3, 10 kitap için yinelenir; sonra 4-5. Yarıda bırakılırsa kaldığı yerden sürer.
```

## 3. Bilişsel yük ve zorluk noktaları

| Görev | Olası zorluk | Azaltan tasarım |
|-------|--------------|-----------------|
| G1 | Yazım hatası yapılabilir (görüşmelerde sorulmadı; iki katılımcı da kitap adını bildiğini söyledi) | Karakter duyarsız kısmi eşleşme, yazım önerisi |
| G1 | Telefonda küçük kart yazısı sonuç taramayı zorlaştırabilir (K1) | Sade kart; başlık 15, yazar 14, etiket 13 piksel (İOG-9) |
| G2 | Filtreler fark edilmeyebilir; testte K1 ilk bakışta fark edemedi | Düğme vurgulandı ve sola alındı, panele başlık eklendi, "Sadece rafta olanlar" üste taşındı; düğmede sayaç, bilgi satırında etkin filtreler. Yeniden test edilmedi |
| G3 | Sayfa sayısıyla karşılaştırma iki pencere gerektirir (K1) | **Çözülmedi:** İG-19 |
| G3 | Karar için okur yorumu aranır (K1) | **Çözülmedi:** İG-20; yalnızca örnek puan gösterilir |
| G4 | Durum yalnızca renkle anlaşılmaz | Renge ek olarak metin etiketi |
| G4 | İadeye kalan süre tarihten hesaplanmak zorunda (K1) | Tarihin yanında kalan gün (İG-18) |
| G5 | Yanlışlıkla çıkarma | Geri al |
| G7 | Önerinin nedeni belirsiz olabilir | Her öneride neden metni |
| G7, G10 | İstenmeyen öneri rahatsız eder (K2) | "İlgilenmiyorum" Keşif Kuyruğu'nda; kitap Öneriler'den de çıkar (İG-21) |
| G10 | "Favorilere ekle"den sonra kitabın değişmemesi, "İlgilenmiyorum"dan sonra değişmesi şaşırtabilir | Düğme "Favorilerde" olur, bildirim çıkar. Testte gözlenmeli |
| G9 | Ödünç listesi toplu görülemez | **Çözülmedi:** sonraki sürüm hedefi |

## 4. Görev temelli kullanılabilirlik testi planı

> **Durum: Test 1 katılımcıyla (K1) bilgisayarda yapılmıştır.** Hedeflenen 5 kişiye ulaşılamadı ve telefonda test yapılmadı. Sonuçlar genellenemez; yalnızca sorun bulmak için kullanılabilir.

- **Katılımcı (plan):** Hedef 5 kişi (personalara yakın). **Gerçekleşen:** 1 kişi; K1, öğrenci, 18–24 yaş. K1 daha önce görüşmeye de katılmıştı. Testi yapan kişinin beyanına göre test için izin alınmıştır.
- **Cihaz (plan):** Görüşmelerdeki iki katılımcı da telefon kullandığı için öncelik telefondadır. **Gerçekleşen:** bilgisayar
- **Yöntem:** Sesli düşünme; moderatör yardım etmez, yalnızca takılınca not alır
- **Görev yönergeleri (kitap adları örnek):**
  1. "Çalıkuşu" kitabını bulun (G1).
  2. Korku kategorisinde, yalnızca rafta olan kitapları listeleyin (G2).
  3. Bulduğunuz bir kitabın kaç sayfa olduğunu söyleyin (G3).
  4. Tüm kopyaları ödünçte olan bir kitabın ne zaman döneceğini söyleyin (G4).
  5. Bir kitabı favorilere ekleyin, sonra çıkarın, sonra geri getirin (G5).
  6. Favorilerinizi görüntüleyin (G6).
  7. Size önerilen bir kitabın neden önerildiğini açıklayın (G7).
  8. Ekranı koyu moda alın (G8).
  9. Bir kitabı ödünç alın, sonra iade edin (G9).
  10. "Körlük" ve "Beni Asla Bırakma" kitaplarından hangisinin daha kısa olduğunu söyleyin (G3; K1'in görüşmede anlattığı karar).
  11. Keşif Kuyruğu'nda bir kitabı favorilere ekleyin, birine "ilgilenmiyorum" deyin, bir önceki kitaba dönün ve kuyruğu bitirip yenisini başlatın (G10).
- **Ölçümler:** Tamamlanma (evet / yardımla / hayır), süre, hata sayısı, görev sonrası zorluk (1–7), oturum sonunda SUS
- **Hedefler:** En az %90 yardımsız tamamlanma, bölüm 1'deki hedef süreler, SUS en az 75

### Sonuç kaydı

Katılımcı: K1 (tek kişi). Zorluk ölçeği: 1 çok kolay, 7 çok zor. Özet ve otomatik kontroller: [Test Raporu](Test-Raporu.md).

| Yönerge | Görev | Tamamlanma | Süre | Hata | Zorluk | Hedef süre | Hedef tuttu mu? |
|---------|-------|------------|------|------|--------|------------|-----------------|
| 1 | G1 | Evet | 3 sn | 0 | 1 | 30 sn | Evet |
| 2 | G2 | **Yardımla** | 1 dk | 1 | 2 | 30 sn | **Hayır** |
| 3 | G3 | Evet | 3 sn | 0 | 1 | 15 sn | Evet |
| 4 | G4 | Evet | 44 sn | 0 | 1 | 20 sn | **Hayır** |
| 5 | G5 | Evet | 20 sn | 1 | 2 | 10 sn | **Hayır*** |
| 6 | G6 | Evet | 1 sn | 0 | 1 | 10 sn | Evet |
| 7 | G7 | Evet | 5 sn | 0 | 1 | 30 sn | Evet |
| 8 | G8 | Evet | 3 sn | 0 | 1 | 10 sn | Evet |
| 9 | G9 | Evet | 10 sn | 0 | 1 | 20 sn | Evet |
| 10 | G3 | Evet | 12 sn | 0 | 1 | 15 sn | Evet |
| 11 | G10 | Evet | 30 sn | 0 | 1 | 3 dk | Evet** |

\* 5. yönerge ekleme, çıkarma ve geri getirme olmak üzere üç işlemdir; 10 sn hedefi tek işlem içindir, karşılaştırma bu nedenle kesin değildir.

\** 30 sn, kuyruktaki 10 kitabın ayrıntılı okunmadan geçildiğini düşündürür. Bu sonuç kitap seçme kararının kalitesini göstermez.

### Özet ve hedeflerle karşılaştırma

| Ölçüt | Hedef | Sonuç (1 katılımcı) | Durum |
|-------|-------|---------------------|-------|
| Yardımsız tamamlanma | En az %90 | 10 / 11 yönerge, %91 | Tuttu |
| Görev süreleri | Bölüm 1 | 8 / 11 yönerge hedef içinde | Kısmen |
| Toplam hata | – | 2 | – |
| Ortalama zorluk | – | 1,2 / 7 | – |
| SUS | En az 75 | **97,5** | Tuttu |

**SUS cevapları (madde 1–10):** 4, 1, 5, 1, 5, 1, 5, 1, 5, 1. **Hesap:** tek numaralı maddeler 19, çift numaralı maddeler 20; (19 + 20) × 2,5 = 97,5.

**Yorum sınırları:** Tek katılımcının puanı ortalama yerine geçmez. K1'in görüşmeye de katılmış olması ve katılımcının sonuçları iyi gösterme eğilimi puanı yükseltmiş olabilir. Görevlerde 2. yönerge dışında takılma, SUS'ta da olumsuz puan yoktur; bu, uygulamada başka sorun olmadığını kanıtlamaz.

### Bulunan sorunlar ve iyileştirmeler

Önem ölçeği: 1 küçük, 2 yavaşlatıyor, 3 yardım gerektiriyor, 4 görevi engelliyor.

| No | Sorun | Görev | Kaç katılımcı | Önem (1–4) | Yapılan düzeltme | Yeniden test |
|----|-------|-------|---------------|------------|------------------|--------------|
| 1 | K1 filtreler bölümünü ilk bakışta göremedi; 2. görevdeki 1 hata bundan kaynaklandı ve görev yardımla tamamlandı. K1 bunu kendi hatası olarak nitelendirdi, ancak tasarım sorunu olarak ele alındı | G2 | 1 | 3 | Geniş ekranda panele "Filtreler" başlığı eklendi; dar ekranda düğme vurgulu renge geçti ve sola alındı; "Sadece rafta olanlar" panelin üstüne taşındı | **Kullanıcıyla yapılmadı.** Otomatik kontrol: filtreler çalışıyor, anahtar 650 piksel yükseklikte de ekranda, düğme kontrastı 4,79 / 6,02 |
| 2 | Ödünçte olan kitabın iade zamanını bulmak hedefin iki katından uzun sürdü (44 sn). Neden kaydedilmedi | G4 | 1 | 2 | Yapılmadı; neden bilinmiyor | – |
| 3 | Favori görevinde 1 hata oluştu ve süre 20 sn oldu. Hatanın ne olduğu kaydedilmedi | G5 | 1 | 2 | Yapılmadı; neden bilinmiyor | – |
