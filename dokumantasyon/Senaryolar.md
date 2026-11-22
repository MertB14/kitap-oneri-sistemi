# Senaryolar

Senaryolar, [Personalar](Personalar.md) belgesindeki kurgusal kullanıcıların sistemi nasıl kullanacağını anlatır ve uygulamanın mevcut davranışıyla uyumludur. Görev numaraları [Görev Analizi](Gorev-Analizi.md) belgesine aittir.

## Senaryoların dayanağı

| Senaryo | Dayanak |
|---------|---------|
| S1, S3, S8, S9, S10 | [Kullanıcı Görüşmeleri](Kullanici-Gorusmeleri.md) (K1, K2): ad ile arama, iade zamanı, konuya göre bakma, sayfa sayısıyla karar, istenmeyen öneri |
| S2 | Varsayım: yazım hatası görüşmelerde sorulmadı |
| S4, S5, S6, S7 | Varsayım ve proje tanımı |

"Raf arası" bağlamı da görüşmelerde doğrudan söylenmedi; K1 kütüphanede kütüphanenin bilgisayarını kullandığını, telefondan ise "her yerde" baktığını belirtti.

## S1 – Adını bildiği kitabı bulmak

**Persona:** Deniz | **Bağlam:** Kütüphanede raf arasında, telefon, tek el | **Görevler:** G1, G3, G4

Deniz'in dersinde "Çalıkuşu" okunması isteniyor. Raf arasında telefondan siteyi açar ve Türkçe karakter kullanmadan arama kutusuna `calikusu` yazar. Sonuç yazarken gelir, kitabın adındaki eşleşme vurgulanır. Kartta "Rafta" yazısını görür, ayrıntı için kitaba dokunur. Alttan açılan pencerede kaç kopya bulunduğunu ve raf kodunu okur. Pencereyi kapatıp rafa yönelir.

**Başarı:** Kitap ve raf kodu bir dakikadan kısa sürede bulunur.

## S2 – Yazım hatasından kurtulmak

**Persona:** Deniz | **Bağlam:** Hızlı yazım, telefon | **Görev:** G1 (hata yolu)

Deniz `frankenstien` yazar. Sonuç çıkmaz ama ekranda boş bir sayfa yerine "Sonuç bulunamadı" mesajı ve "Bunu mu demek istediniz: frankenstein?" önerisi görünür. Öneriye dokunur, kitap listelenir.

**Başarı:** Yeniden yazmaya gerek kalmadan doğru sonuca tek dokunuşla ulaşılır.

## S3 – Kitap ödünçteyse

**Persona:** Deniz | **Bağlam:** Ödev öncesi, telefon | **Görevler:** G2, G4

Deniz, "Tarih ve Toplum" kategorisini seçer. Kartlardan birinde "Ödünçte" yazar. O kartı açar: "Tüm kopyalar ödünçte" ve tahmini iade tarihi görünür, "Ödünç al" düğmesi pasiftir. Başka seçenek aramak için "Sadece rafta olanlar" anahtarını açar; liste yalnızca alınabilir kitaplara iner.

**Başarı:** Kullanıcı kitabı alamayacağını rafa gitmeden öğrenir ve alternatif bulur.

## S4 – Sevdiği yazarın kitaplarını saklamak

**Persona:** Umut | **Bağlam:** Akşam evde, masaüstü, klavye ve fare | **Görevler:** G2, G3, G5, G6, G8

Umut ekranı yorucu bulur ve sağ üstteki tuşla koyu moda geçer. Yazar listesinden "Stephen King"i seçer ve iki kitap listelenir. Birini açar, özeti okur, "Favorilere ekle"ye basar; "favorilere eklendi" bildirimi çıkar. Sonraki gün Favoriler sekmesinden listesine bakar, yanlışlıkla bir kitabın kalbine basar. "Favorilerden çıkarıldı" bildirimindeki "Geri al" ile kitabı geri getirir.

**Başarı:** Tema tercihi ve favoriler sonraki ziyarette korunur; hata tek tıklamayla geri alınır.

## S5 – Ne okuyacağını bilmeden keşfetmek

**Persona:** Ekin | **Bağlam:** Evde, telefon, koyu tema | **Görevler:** G3, G5, G7

Ekin aklına bir kitap adı gelmediği için Öneriler sekmesini açar. Geçmişi olmadığından en yüksek puanlı kitaplar listelenir. "Harry Potter ve Felsefe Taşı"nı favorilere ekler. Öneriler artık değişir; "Narnia Günlükleri" kartının altında *"Harry Potter ve Felsefe Taşı" favorilerinizde olduğu için · ortak tema: büyü, macera* yazar. Ekin kitabı açıp özeti okur, `#macera` etiketine dokunarak benzer kitapları listeler.

**Başarı:** Kullanıcı arama yapmadan ilgisini çeken bir kitap bulur ve önerinin nedenini anlar.

## S6 – Boş favorilerden kataloğa dönmek

**Persona:** Ekin | **Bağlam:** İlk ziyaret, telefon | **Görevler:** G6

Ekin ilk ziyaretinde Favoriler sekmesini açar. Listede kitap yoktur; ekranda favorilerin nasıl ekleneceği anlatılır ve "Tüm kitaplara göz at" düğmesi görünür. Düğmeye dokununca filtresiz kataloğa geçer.

**Başarı:** Kullanıcı boş ekranda çıkmaza girmez, ne yapacağını anlar.

## S7 – Ödünç alma ve iade

**Persona:** Deniz | **Bağlam:** Prototip benzetimi, telefon | **Görev:** G9

Deniz rafta görünen bir kitabı açıp "Ödünç al"a basar. Kutunun içeriği "Bu kitap sizde" olarak değişir ve 15 gün sonrasının tarihi yazar. Kitabı iade ettiğinde "İade et" düğmesine basar; yanlışlıkla bastıysa bildirimdeki "Geri al" ile önceki duruma döner.

**Başarı:** Sistem durumu her adımda açıkça görülür ve işlem geri alınabilir.

> Bu senaryo prototip benzetimidir. Gerçek sistemde ödünç işlemi kütüphane otomasyonuna bağlanmalıdır.

## S8 – Merak ettiği konuda kitap bulmak

**Persona:** Can | **Bağlam:** Evde boş vaktinde, telefon | **Görevler:** G1, G3, G5

Can distopya türünü merak eder ama belirli bir kitap düşünmüyor. Arama kutusuna `distopya` yazar; dört kitap listelenir. "Beni Asla Bırakma"yı açıp özetini okur, konu tam istediği gibi değildir. Penceredeki benzer kitaplardan birine geçer. Bunu beğenince not defterine yazmak yerine "Favorilere ekle"ye basar.

**Başarı:** Kullanıcı kitap adı bilmeden, konusuna göre okuyacak bir kitap bulur ve saklar.

## S9 – İki kitap arasında karar vermek

**Persona:** Deniz | **Bağlam:** Telefon, kısa süreli | **Görevler:** G1, G3

Deniz "Körlük" ile "Beni Asla Bırakma" arasında kalmıştır ve kısa olanı okumak ister. İlk kitabı açıp 336 sayfa olduğunu görür, pencereyi kapatır. İkinci kitabı açıp 320 sayfa olduğunu görür ve onu seçer.

**Başarı:** Kullanıcı iki kitabın sayfa sayısını doğru karşılaştırır.

> Bilinen sınır: Sayfa sayısı kartta görünmez ve bu ölçüte göre sıralama yoktur; karşılaştırma iki ayrı pencere gerektirir (İG-19).

## S10 – Keşif kuyruğuyla ne okuyacağına karar vermek

**Persona:** Can | **Bağlam:** Evde boş vaktinde, telefon | **Görevler:** G5, G10

Can daha önce `distopya` aramıştır ama bu akşam ne okuyacağını bilmiyor. Keşif sekmesini açar; ekranda tek kitap ve "1 / 10" görünür. "“distopya” aramanızla eşleşiyor" yazısını ve özeti okur, "Favorilere ekle"ye basar, sonra "Sonraki"ye geçer. Sonraki kitap ilgisini çekmez, "İlgilenmiyorum"a basar; kitap bir daha önerilmeyecektir ve sıradaki kitap açılır. Bir önceki kitabı yeniden görmek için "Önceki"ye döner. 10. kitapta "Bitir"e basınca "Keşif kuyruğu bitti" sayfasında kaç kitabı favorilediğini görür ve "Yeni kuyruk başlat" ile farklı kitaplara geçer.

**Başarı:** Kullanıcı arama yazmadan okuyacak kitap bulur, istemediği kitapları eler ve nerede olduğunu her an görür.

## Senaryo – görev eşleşmesi

| | G1 | G2 | G3 | G4 | G5 | G6 | G7 | G8 | G9 |
|---|---|---|---|---|---|---|---|---|---|
| S1 | ● | | ● | ● | | | | | |
| S2 | ● | | | | | | | | |
| S3 | | ● | | ● | | | | | |
| S4 | | ● | ● | | ● | ● | | ● | |
| S5 | | | ● | | ● | | ● | | |
| S6 | | | | | | ● | | | |
| S7 | | | | | | | | | ● |
| S8 | ● | | ● | | ● | | | | |
| S9 | ● | | ● | | | | | | |
| S10 | | | | | ● | | | | |

S10 ayrıca G10'u kapsar.
