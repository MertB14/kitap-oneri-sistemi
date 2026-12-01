"use strict";

/* ================= Kalıcı depolama ================= */

const ANAHTAR = {
  favoriler: "kutuphane.v2.favoriler",
  odunc: "kutuphane.v2.odunc",     // { kitapId: iadeTarihiISO }
  gecmis: "kutuphane.v2.gecmis",   // son incelenen kitap id'leri (en yeni başta)
  aramalar: "kutuphane.v2.aramalar", // son arama metinleri (en yeni başta)
  ilgisiz: "kutuphane.v2.ilgisiz", // "İlgilenmiyorum" denen kitap id'leri
  kesif: "kutuphane.v2.kesif",     // { kuyruk: [{ id, neden }], konum, bitti, goruldu: [id] }
  tema: "kutuphane.tema",          // "light" | "dark" (düz metin; index.html'deki erken betik de okur)
};

function oku(anahtar, varsayilan) {
  try {
    const deger = localStorage.getItem(anahtar);
    return deger ? JSON.parse(deger) : varsayilan;
  } catch {
    return varsayilan;
  }
}

let kayitUyarisiVerildi = false;
function yaz(anahtar, deger) {
  try {
    localStorage.setItem(anahtar, JSON.stringify(deger));
  } catch {
    // Depolama kapalı ya da dolu: kullanıcıya bir kez söyle, uygulama bellekte çalışmaya devam eder
    if (!kayitUyarisiVerildi) {
      kayitUyarisiVerildi = true;
      bildir("Tarayıcı kayda izin vermiyor: değişiklikler sayfa kapanınca kaybolur");
    }
  }
}

/* ================= Uygulama durumu ================= */

const kitapHaritasi = new Map(KITAPLAR.map(k => [k.id, k]));
const gecerliId = id => kitapHaritasi.has(id);

const durum = {
  sekme: "katalog",
  sorgu: "",
  kategori: "",
  yazar: "",
  sadeceRafta: false,
  siralama: "alaka",
  favoriler: new Set(oku(ANAHTAR.favoriler, []).filter(gecerliId)),
  odunc: Object.fromEntries(Object.entries(oku(ANAHTAR.odunc, {})).filter(([id]) => gecerliId(Number(id)))),
  gecmis: oku(ANAHTAR.gecmis, []).filter(gecerliId),
  aramalar: oku(ANAHTAR.aramalar, []),
  ilgisiz: new Set(oku(ANAHTAR.ilgisiz, []).filter(gecerliId)),
  kesif: kesifYukle(),
};

const ODUNC_SURESI_GUN = 15;
const GECMIS_LIMITI = 20;
const ARAMA_LIMITI = 20;
const KUYRUK_BOYUTU = 10;

function kesifYukle() {
  const kayit = oku(ANAHTAR.kesif, null);
  if (!kayit || !Array.isArray(kayit.kuyruk)) return null;
  const kuyruk = kayit.kuyruk.filter(o => gecerliId(o.id));
  if (!kuyruk.length) return null;
  return {
    kuyruk,
    konum: Math.min(Math.max(Number(kayit.konum) || 0, 0), kuyruk.length - 1),
    bitti: Boolean(kayit.bitti),
    goruldu: (kayit.goruldu || []).filter(gecerliId),
  };
}

/* ================= Simgeler ================= */

const IKON = {
  kalp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.2-4.4-9-8.9C1.8 8 3.8 4.6 7.2 4.6c1.9 0 3.5 1 4.8 2.6 1.3-1.6 2.9-2.6 4.8-2.6 3.4 0 5.4 3.4 4.2 6.5-1.8 4.5-9 8.9-9 8.9z"/></svg>',
  arama: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  yildiz: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>',
  tamam: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
};

/* ================= Metin yardımcıları ================= */

// Türkçe karakterlere ve aksanlara duyarsız karşılaştırma için normalleştirme:
// "Çalıkuşu" ~ "calikusu", "Brontë" ~ "bronte", "İNALCIK" ~ "inalcik"
function normallestir(metin) {
  return String(metin)
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

function kac(metin) {
  return String(metin).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Normalleştirilmiş arama terimlerini orijinal metin üzerinde <mark> ile vurgular.
function vurgula(metin, terimler) {
  if (!terimler.length) return kac(metin);
  const karakterler = [...metin];
  let norm = "";
  const konum = []; // norm içindeki her karakterin orijinal karakter indeksi
  karakterler.forEach((c, i) => {
    for (const n of normallestir(c)) { norm += n; konum.push(i); }
  });
  const isaretli = new Array(karakterler.length).fill(false);
  for (const t of terimler) {
    let bas = norm.indexOf(t);
    while (bas !== -1) {
      for (let j = bas; j < bas + t.length; j++) isaretli[konum[j]] = true;
      bas = norm.indexOf(t, bas + t.length);
    }
  }
  let sonuc = "";
  let acik = false;
  karakterler.forEach((c, i) => {
    if (isaretli[i] && !acik) { sonuc += "<mark>"; acik = true; }
    if (!isaretli[i] && acik) { sonuc += "</mark>"; acik = false; }
    sonuc += kac(c);
  });
  return acik ? sonuc + "</mark>" : sonuc;
}

function levenshtein(a, b) {
  const onceki = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let solUst = onceki[0];
    onceki[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const gecici = onceki[j];
      onceki[j] = Math.min(onceki[j] + 1, onceki[j - 1] + 1, solUst + (a[i - 1] === b[j - 1] ? 0 : 1));
      solUst = gecici;
    }
  }
  return onceki[b.length];
}

function tarihYaz(tarih) {
  return tarih.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
}

function gunSonra(gun) {
  const t = new Date();
  t.setHours(0, 0, 0, 0);
  t.setDate(t.getDate() + gun);
  return t;
}

function kalanGunYaz(tarih) {
  const hedef = new Date(tarih);
  hedef.setHours(0, 0, 0, 0);
  const kalan = Math.round((hedef - gunSonra(0)) / 86400000);
  if (kalan === 0) return "bugün";
  return kalan > 0 ? `${kalan} gün kaldı` : `${-kalan} gün gecikti`;
}

function yilYaz(yil) {
  if (yil < 0) return `MÖ ${-yil}`;
  return yil < 1000 ? `MS ${yil}` : String(yil);
}

/* ================= Arama dizini ================= */

for (const k of KITAPLAR) {
  k._ara = {
    baslik: normallestir(k.baslik),
    yazar: normallestir(k.yazar),
    kategori: normallestir(k.kategori),
    etiketler: k.etiketler.map(normallestir).join(" | "),
    ozet: normallestir(k.ozet),
  };
}

// "Bunu mu demek istediniz?" önerisi için başlık, yazar ve etiketlerdeki kelimeler
const SOZLUK = new Map(); // normalleştirilmiş kelime -> orijinal yazım
for (const k of KITAPLAR) {
  for (const kaynak of [k.baslik, k.yazar, ...k.etiketler]) {
    for (const kelime of kaynak.split(/[\s:,.!?'’()–-]+/)) {
      if (kelime.length >= 3) SOZLUK.set(normallestir(kelime), kelime.toLocaleLowerCase("tr"));
    }
  }
}

function terimlereAyir(sorgu) {
  return normallestir(sorgu).split(/\s+/).filter(Boolean);
}

// Her terim kitabın bir alanında geçmeli (VE araması). Alan önemine göre puanlanır.
function aramaPuani(kitap, terimler) {
  const a = kitap._ara;
  let toplam = 0;
  for (const t of terimler) {
    let p = 0;
    if (a.baslik.includes(t)) p = (" " + a.baslik).includes(" " + t) ? 10 : 7;
    else if (a.yazar.includes(t)) p = 6;
    else if (a.etiketler.includes(t)) p = 4;
    else if (a.kategori.includes(t)) p = 3;
    else if (a.ozet.includes(t)) p = 1;
    if (p === 0) return 0;
    toplam += p;
  }
  return toplam;
}

function yazimOnerisi(terimler) {
  let degisti = false;
  const duzeltilmis = terimler.map(t => {
    if (KITAPLAR.some(k => Object.values(k._ara).some(alan => alan.includes(t)))) return t;
    const esik = t.length < 5 ? 1 : 2;
    let enIyi = null, enIyiMesafe = Infinity;
    for (const [norm, orijinal] of SOZLUK) {
      const m = levenshtein(t, norm);
      if (m < enIyiMesafe) { enIyiMesafe = m; enIyi = orijinal; }
    }
    if (enIyi && enIyiMesafe <= esik) { degisti = true; return enIyi; }
    return t;
  });
  return degisti ? duzeltilmis.join(" ") : null;
}

/* ================= Ödünç durumu ================= */

function bendeMi(kitap) {
  return Boolean(durum.odunc[kitap.id]);
}

function mevcutKopya(kitap) {
  return kitap.mevcutKopya - (bendeMi(kitap) ? 1 : 0);
}

function oduncBilgisi(kitap) {
  if (bendeMi(kitap)) {
    return { sinif: "bende", kisa: "Sizde", baslik: "Bu kitap sizde",
             alt: `İade tarihi: ${tarihYaz(new Date(durum.odunc[kitap.id]))} · ${kalanGunYaz(durum.odunc[kitap.id])}` };
  }
  const mevcut = mevcutKopya(kitap);
  if (mevcut > 0) {
    return { sinif: "rafta", kisa: "Rafta", baslik: "Rafta, ödünç alınabilir",
             alt: `${kitap.toplamKopya} kopyadan ${mevcut} tanesi mevcut` };
  }
  const iade = gunSonra(kitap.iadeGun || 7);
  return { sinif: "oduncte", kisa: "Ödünçte", baslik: "Tüm kopyalar ödünçte",
           alt: `Tahmini iade: ${tarihYaz(iade)} · ${kalanGunYaz(iade)}` };
}

/* ================= Öneri motoru ================= */

// İki kitap arasındaki içerik benzerliği (0 ile ~1.25 arası)
function benzerlik(a, b) {
  let puan = 0;
  if (a.yazar === b.yazar) puan += 0.4;
  if (a.kategori === b.kategori) puan += 0.35;
  const ortak = a.etiketler.filter(e => b.etiketler.includes(e)).length;
  const birlesim = new Set([...a.etiketler, ...b.etiketler]).size;
  puan += 0.5 * (ortak / birlesim);
  return puan;
}

function benzerKitaplar(kitap, limit = 5) {
  return KITAPLAR
    .filter(k => k.id !== kitap.id)
    .map(k => ({ kitap: k, puan: benzerlik(kitap, k) }))
    .filter(o => o.puan > 0)
    .sort((x, y) => y.puan - x.puan || y.kitap.puan - x.kitap.puan)
    .slice(0, limit)
    .map(o => o.kitap);
}

// Kullanıcı profili: favoriler (3), ödünç alınanlar (2) ve son incelenenler (1) ağırlıklı.
function kullaniciProfili() {
  const profil = new Map();
  const ekle = (id, agirlik, kaynak) => {
    const mevcut = profil.get(id);
    if (!mevcut || mevcut.agirlik < agirlik) profil.set(id, { agirlik, kaynak });
  };
  durum.gecmis.forEach(id => ekle(id, 1, "inceleme"));
  Object.keys(durum.odunc).forEach(id => ekle(Number(id), 2, "odunc"));
  durum.favoriler.forEach(id => ekle(id, 3, "favori"));
  return profil;
}

function nedenMetni(kaynakKitap, kaynak, hedef) {
  if (kaynakKitap.yazar === hedef.yazar) return `${kaynakKitap.yazar} kitaplarıyla ilgilendiğiniz için`;
  const ortak = kaynakKitap.etiketler.filter(e => hedef.etiketler.includes(e));
  const fiil = { favori: "favorilerinizde olduğu", odunc: "ödünç aldığınız", inceleme: "incelediğiniz" }[kaynak];
  const tema = ortak.length ? ` · ortak tema: ${ortak.slice(0, 2).join(", ")}` : "";
  return `“${kaynakKitap.baslik}” ${fiil} için${tema}`;
}

function oneriler(limit = 18) {
  const profil = kullaniciProfili();
  if (profil.size === 0) {
    return {
      kisisel: false,
      liste: KITAPLAR.filter(k => !durum.ilgisiz.has(k.id)).sort((a, b) => b.puan - a.puan).slice(0, limit)
        .map(k => ({ kitap: k, neden: `Okuyucu puanı ${k.puan.toFixed(1)}` })),
    };
  }

  const haric = new Set([...durum.favoriler, ...durum.ilgisiz, ...Object.keys(durum.odunc).map(Number)]);
  const liste = [];
  for (const aday of KITAPLAR) {
    if (haric.has(aday.id)) continue;
    let puan = 0, enIyi = null, enIyiKatki = 0;
    for (const [id, { agirlik, kaynak }] of profil) {
      if (id === aday.id) continue;
      const katki = agirlik * benzerlik(kitapHaritasi.get(id), aday);
      puan += katki;
      if (katki > enIyiKatki) { enIyiKatki = katki; enIyi = { kitap: kitapHaritasi.get(id), kaynak }; }
    }
    if (!enIyi) continue;
    // Yüksek puanlı ve rafta olan kitaplara küçük bir öncelik
    puan += aday.puan * 0.05 + (mevcutKopya(aday) > 0 ? 0.05 : 0);
    liste.push({ kitap: aday, puan, neden: nedenMetni(enIyi.kitap, enIyi.kaynak, aday) });
  }
  liste.sort((x, y) => y.puan - x.puan);
  return { kisisel: true, liste: liste.slice(0, limit) };
}

/* ================= Keşif kuyruğu ================= */

// Yarım yazılan aramalar ("cal", "cali") geçmişi doldurmasın: önek olanın yerine son hâli kalır
function aramaKaydet(metin) {
  const sorgu = metin.trim();
  if (sorgu.length < 3) return;
  const terimler = terimlereAyir(sorgu);
  if (!KITAPLAR.some(k => aramaPuani(k, terimler) > 0)) return;
  const norm = normallestir(sorgu);
  const kalan = durum.aramalar.filter((a, i) => {
    const eski = normallestir(a);
    return eski !== norm && !(i === 0 && (norm.startsWith(eski) || eski.startsWith(norm)));
  });
  durum.aramalar = [sorgu, ...kalan].slice(0, ARAMA_LIMITI);
  yaz(ANAHTAR.aramalar, durum.aramalar);
}

// Adayları favorilere (3) ve arama geçmişine göre puanlar. Son aramalar daha ağırlıklıdır.
function kesifAdaylari(haric) {
  const favoriler = [...durum.favoriler].map(id => kitapHaritasi.get(id));
  const aramalar = durum.aramalar.map((sorgu, sira) => {
    const terimler = terimlereAyir(sorgu);
    const bulunan = KITAPLAR
      .map(k => ({ kitap: k, puan: aramaPuani(k, terimler) }))
      .filter(o => o.puan > 0)
      .sort((x, y) => y.puan - x.puan)
      .slice(0, 3)
      .map(o => o.kitap);
    return { sorgu, terimler, bulunan, agirlik: 1 / (1 + sira * 0.15) };
  });
  const kisisel = favoriler.length > 0 || aramalar.length > 0;

  return KITAPLAR.filter(k => !haric.has(k.id)).map(aday => {
    let puan = 0, enIyiKatki = 0, neden = null;
    const katkiEkle = (katki, metin) => {
      puan += katki;
      if (katki > enIyiKatki) { enIyiKatki = katki; neden = metin; }
    };

    for (const fav of favoriler) {
      katkiEkle(3 * benzerlik(fav, aday), () => nedenMetni(fav, "favori", aday));
    }
    for (const { sorgu, terimler, bulunan, agirlik } of aramalar) {
      const eslesme = aramaPuani(aday, terimler);
      if (eslesme > 0) {
        katkiEkle(2 * agirlik * Math.min(eslesme / (terimler.length * 10), 1), () => `“${sorgu}” aramanızla eşleşiyor`);
      }
      for (const kitap of bulunan) {
        if (kitap.id === aday.id) continue;
        const ortak = kitap.etiketler.filter(e => aday.etiketler.includes(e));
        const tema = ortak.length ? ` · ortak tema: ${ortak.slice(0, 2).join(", ")}` : "";
        katkiEkle(agirlik * benzerlik(kitap, aday), () => `“${sorgu}” aramanıza benzer${tema}`);
      }
    }

    return {
      kitap: aday,
      puan: puan + aday.puan * 0.05 + (mevcutKopya(aday) > 0 ? 0.05 : 0),
      neden: neden ? neden()
        : kisisel ? `Okuyucu puanı ${aday.puan.toFixed(1)}`
        : "Henüz arama veya favoriniz yok; en beğenilenlerden",
    };
  }).sort((x, y) => y.puan - x.puan);
}

// Tek yazar veya kategori kuyruğu doldurmasın; adaylar yetmezse sınırsız tamamlanır
function kuyrukSec(adaylar) {
  const secilen = [], yazarSayisi = {}, kategoriSayisi = {};
  for (const a of adaylar) {
    if (secilen.length === KUYRUK_BOYUTU) break;
    const { yazar, kategori } = a.kitap;
    if ((yazarSayisi[yazar] || 0) >= 2 || (kategoriSayisi[kategori] || 0) >= 4) continue;
    yazarSayisi[yazar] = (yazarSayisi[yazar] || 0) + 1;
    kategoriSayisi[kategori] = (kategoriSayisi[kategori] || 0) + 1;
    secilen.push(a);
  }
  for (const a of adaylar) {
    if (secilen.length === KUYRUK_BOYUTU) break;
    if (!secilen.includes(a)) secilen.push(a);
  }
  return secilen;
}

function kesifKaydet() {
  yaz(ANAHTAR.kesif, durum.kesif);
}

function kuyrukOlustur(goruldu) {
  const sabitHaric = [...durum.favoriler, ...durum.ilgisiz, ...Object.keys(durum.odunc).map(Number)];
  let haric = new Set([...sabitHaric, ...goruldu]);
  // Görülmemiş kitap kalmadıysa katalog baştan dolaşılır
  if (KITAPLAR.length - haric.size < KUYRUK_BOYUTU) {
    goruldu = [];
    haric = new Set(sabitHaric);
  }
  durum.kesif = {
    kuyruk: kuyrukSec(kesifAdaylari(haric)).map(o => ({ id: o.kitap.id, neden: o.neden })),
    konum: 0,
    bitti: false,
    goruldu,
  };
  kesifKaydet();
}

// Başlanmamış kuyruk sekmeye her girişte en güncel arama ve favorilerle yeniden kurulur
function kesifHazirla() {
  const k = durum.kesif;
  if (!k) kuyrukOlustur([]);
  else if (k.konum === 0 && !k.bitti) kuyrukOlustur(k.goruldu);
}

function yeniKuyruk() {
  const { kuyruk, goruldu } = durum.kesif;
  kuyrukOlustur([...new Set([...goruldu, ...kuyruk.map(o => o.id)])]);
  window.scrollTo({ top: 0 });
}

function kesifIlerle() {
  const k = durum.kesif;
  if (k.konum < k.kuyruk.length - 1) k.konum++;
  else k.bitti = true;
  kesifKaydet();
  window.scrollTo({ top: 0 });
}

function kesifGeri() {
  const k = durum.kesif;
  if (k.bitti) k.bitti = false;
  else if (k.konum > 0) k.konum--;
  kesifKaydet();
  window.scrollTo({ top: 0 });
}

function ilgisizDegistir() {
  const k = durum.kesif;
  const id = k.kuyruk[k.konum].id;
  const kitap = kitapHaritasi.get(id);
  if (durum.ilgisiz.has(id)) {
    durum.ilgisiz.delete(id);
    yaz(ANAHTAR.ilgisiz, [...durum.ilgisiz]);
    bildir(`“${kitap.baslik}” yeniden önerilebilir`);
    return;
  }
  const favoriydi = durum.favoriler.delete(id);
  const { konum, bitti } = k;
  durum.ilgisiz.add(id);
  yaz(ANAHTAR.ilgisiz, [...durum.ilgisiz]);
  yaz(ANAHTAR.favoriler, [...durum.favoriler]);
  bildir(`“${kitap.baslik}” size önerilmeyecek`, () => {
    durum.ilgisiz.delete(id);
    if (favoriydi) durum.favoriler.add(id);
    Object.assign(k, { konum, bitti });
    yaz(ANAHTAR.ilgisiz, [...durum.ilgisiz]);
    yaz(ANAHTAR.favoriler, [...durum.favoriler]);
    kesifKaydet();
  });
  kesifIlerle();
}

/* ================= Filtreleme ================= */

function filtrelenmisKitaplar() {
  const terimler = terimlereAyir(durum.sorgu);
  let liste = KITAPLAR.map(k => ({ kitap: k, alaka: terimler.length ? aramaPuani(k, terimler) : 0 }));

  if (terimler.length) liste = liste.filter(o => o.alaka > 0);
  if (durum.kategori) liste = liste.filter(o => o.kitap.kategori === durum.kategori);
  if (durum.yazar) liste = liste.filter(o => o.kitap.yazar === durum.yazar);
  if (durum.sadeceRafta) liste = liste.filter(o => mevcutKopya(o.kitap) > 0);

  const sirala = {
    alaka: (x, y) => y.alaka - x.alaka || y.kitap.puan - x.kitap.puan,
    puan: (x, y) => y.kitap.puan - x.kitap.puan,
    ad: (x, y) => x.kitap.baslik.localeCompare(y.kitap.baslik, "tr"),
    yeni: (x, y) => y.kitap.yil - x.kitap.yil,
    eski: (x, y) => x.kitap.yil - y.kitap.yil,
  }[durum.siralama];

  return liste.sort(sirala).map(o => o.kitap);
}

function filtreleriSifirla() {
  Object.assign(durum, { sorgu: "", kategori: "", yazar: "", sadeceRafta: false, siralama: "alaka" });
  el.arama.value = "";
}

/* ================= Görünüm ================= */

const el = {
  arama: document.getElementById("arama"),
  izgara: document.getElementById("izgara"),
  sonucBilgi: document.getElementById("sonuc-bilgi"),
  oneriMetni: document.getElementById("oneri-metni"),
  kategoriler: document.getElementById("kategoriler"),
  yazar: document.getElementById("yazar"),
  rafta: document.getElementById("rafta"),
  siralama: document.getElementById("siralama"),
  temizle: document.getElementById("temizle"),
  favSayi: document.getElementById("fav-sayi"),
  filtreler: document.getElementById("filtreler"),
  filtreDugme: document.getElementById("filtre-dugme"),
  filtreSayi: document.getElementById("filtre-sayi"),
  tema: document.getElementById("tema"),
  duzen: document.querySelector(".duzen"),
  detay: document.getElementById("detay"),
  detayIcerik: document.getElementById("detay-icerik"),
  bildirim: document.getElementById("bildirim"),
};

// Her kategoriye ait kapak renk tonu (HSL ton açısı)
const KATEGORI_TONU = {
  "Türk Romanı": 14, "Dünya Klasikleri": 222, "Modern Roman": 196, "Bilim Kurgu": 186,
  "Fantastik": 142, "Polisiye ve Gerilim": 258, "Korku": 350, "Psikoloji ve Kişisel Gelişim": 170,
  "Bilim ve Doğa": 96, "Tarih ve Toplum": 30, "Biyografi ve Anı": 205, "Ekonomi ve İş": 48,
  "Çocuk ve Gençlik": 300, "Felsefe ve Düşünce": 236,
};

function kitapTonu(kitap) {
  return (KATEGORI_TONU[kitap.kategori] ?? 0) + ((kitap.id * 37) % 24) - 12;
}

function kapakHtml(kitap) {
  return `
    <span class="kapak" style="--ton:${kitapTonu(kitap)}" aria-hidden="true">
      <span class="kapak-baslik">${kac(kitap.baslik)}</span>
      <span class="kapak-yazar">${kac(kitap.yazar)}</span>
    </span>`;
}

function kartHtml(kitap, { terimler = [], neden = "" } = {}) {
  const o = oduncBilgisi(kitap);
  const fav = durum.favoriler.has(kitap.id);
  return `
    <article class="kart" style="--ton:${kitapTonu(kitap)}">
      <button class="kart-baslik" data-ac="detay" data-id="${kitap.id}">${vurgula(kitap.baslik, terimler)}</button>
      <p class="kart-yazar">${vurgula(kitap.yazar, terimler)}</p>
      ${neden ? `<p class="neden">${kac(neden)}</p>` : ""}
      <div class="kart-alt">
        <span class="rozet ${o.sinif}">${o.kisa}</span>
        <button class="fav ${fav ? "aktif" : ""}" data-ac="fav" data-id="${kitap.id}" aria-pressed="${fav}"
                aria-label="${kac(kitap.baslik)}: favori" title="${fav ? "Favorilerden çıkar" : "Favorilere ekle"}">${IKON.kalp}</button>
      </div>
    </article>`;
}

function bosHtml({ ikon, baslik, metin, dugme }) {
  return `
    <div class="bos">
      <span class="bos-ikon">${ikon}</span>
      <h3>${baslik}</h3>
      <p>${metin}</p>
      ${dugme ? `<button class="dugme" data-ac="${dugme.ac}">${dugme.metin}</button>` : ""}
    </div>`;
}

function filtreleriCiz() {
  // Kategoriler (sayılarıyla)
  const sayilar = {};
  KITAPLAR.forEach(k => { sayilar[k.kategori] = (sayilar[k.kategori] || 0) + 1; });
  el.kategoriler.innerHTML =
    `<button class="cip ${durum.kategori ? "" : "secili"}" data-ac="kategori" data-deger="">Tümü <small>${KITAPLAR.length}</small></button>` +
    Object.keys(sayilar).map(kat =>
      `<button class="cip ${durum.kategori === kat ? "secili" : ""}" data-ac="kategori" data-deger="${kac(kat)}">${kac(kat)} <small>${sayilar[kat]}</small></button>`
    ).join("");

  // Yazarlar: seçili kategoriye göre daraltılır
  const yazarlar = [...new Set(KITAPLAR
    .filter(k => !durum.kategori || k.kategori === durum.kategori)
    .map(k => k.yazar))].sort((a, b) => a.localeCompare(b, "tr"));
  if (durum.yazar && !yazarlar.includes(durum.yazar)) durum.yazar = "";
  el.yazar.innerHTML = `<option value="">Tüm yazarlar</option>` +
    yazarlar.map(y => `<option value="${kac(y)}" ${y === durum.yazar ? "selected" : ""}>${kac(y)}</option>`).join("");

  el.rafta.checked = durum.sadeceRafta;
  el.siralama.value = durum.siralama;

  const aktifFiltre = [durum.kategori, durum.yazar, durum.sadeceRafta].filter(Boolean).length;
  el.filtreSayi.hidden = aktifFiltre === 0;
  el.filtreSayi.textContent = aktifFiltre;
}

function katalogCiz() {
  const terimler = terimlereAyir(durum.sorgu);
  const liste = filtrelenmisKitaplar();

  const parcalar = [];
  if (durum.sorgu.trim()) parcalar.push(`“${kac(durum.sorgu.trim())}”`);
  if (durum.kategori) parcalar.push(kac(durum.kategori));
  if (durum.yazar) parcalar.push(kac(durum.yazar));
  if (durum.sadeceRafta) parcalar.push("Rafta olanlar");
  el.sonucBilgi.innerHTML = `<strong>${liste.length}</strong> kitap${parcalar.length ? " · " + parcalar.join(" · ") : ""}`;

  const oneri = terimler.length && liste.length === 0 ? yazimOnerisi(terimler) : null;
  el.oneriMetni.hidden = !oneri;
  if (oneri) {
    el.oneriMetni.innerHTML = `Bunu mu demek istediniz: <button class="metin-dugme" data-ac="ara" data-deger="${kac(oneri)}">${kac(oneri)}</button>?`;
  }

  el.izgara.innerHTML = liste.length
    ? liste.map(k => kartHtml(k, { terimler })).join("")
    : bosHtml({
        ikon: IKON.arama,
        baslik: "Sonuç bulunamadı",
        metin: "Farklı bir anahtar kelime deneyin ya da filtreleri temizleyin.",
        dugme: { ac: "tum-kitaplar", metin: "Tüm kitapları göster" },
      });
}

function favorilerCiz() {
  const liste = [...durum.favoriler].map(id => kitapHaritasi.get(id));
  el.sonucBilgi.innerHTML = `<strong>${liste.length}</strong> favori kitap`;
  el.oneriMetni.hidden = true;
  el.izgara.innerHTML = liste.length
    ? liste.map(k => kartHtml(k)).join("")
    : bosHtml({
        ikon: IKON.kalp,
        baslik: "Henüz favoriniz yok",
        metin: "Beğendiğiniz kitapları kalp simgesiyle favorilere ekleyin. Size özel öneriler de bunlara göre şekillenir.",
        dugme: { ac: "tum-kitaplar", metin: "Tüm kitaplara göz at" },
      });
}

function onerilerCiz() {
  const { kisisel, liste } = oneriler();
  el.sonucBilgi.innerHTML = kisisel
    ? `Favorilerinize, ödünç aldıklarınıza ve incelediğiniz kitaplara göre <strong>${liste.length}</strong> öneri`
    : "Henüz okuma geçmişiniz yok. Başlangıç için en beğenilen kitaplar:";
  el.oneriMetni.hidden = !kisisel || durum.gecmis.length === 0;
  el.oneriMetni.innerHTML = `<button class="metin-dugme" data-ac="gecmis-temizle">İnceleme geçmişini temizle</button>`;
  el.izgara.innerHTML = liste.length
    ? liste.map(o => kartHtml(o.kitap, { neden: o.neden })).join("")
    : bosHtml({
        ikon: IKON.yildiz,
        baslik: "Öneri bulunamadı",
        metin: "Daha fazla kitabı inceleyin ya da favorilere ekleyin.",
        dugme: { ac: "tum-kitaplar", metin: "Tüm kitaplara göz at" },
      });
}

function kesifBitisHtml() {
  const { kuyruk } = durum.kesif;
  const favoriSayisi = kuyruk.filter(o => durum.favoriler.has(o.id)).length;
  const ilgisizSayisi = kuyruk.filter(o => durum.ilgisiz.has(o.id)).length;
  const temizleme = [
    durum.aramalar.length ? `<button class="metin-dugme" data-ac="aramalar-temizle">Arama geçmişini temizle</button>` : "",
    durum.ilgisiz.size ? `<button class="metin-dugme" data-ac="ilgisiz-sifirla">İlgilenmediklerimi sıfırla (${durum.ilgisiz.size})</button>` : "",
  ].join("");
  return `
    <div class="bos kesif-bitis">
      <span class="bos-ikon">${IKON.tamam}</span>
      <h2>Keşif kuyruğu bitti</h2>
      <p>${kuyruk.length} kitap incelediniz: ${favoriSayisi} favori, ${ilgisizSayisi} ilgilenilmedi.</p>
      <div class="kesif-bitis-eylem">
        <button class="dugme" data-ac="kesif-yeni">Yeni kuyruk başlat</button>
        <button class="dugme ikincil" data-ac="sekme" data-deger="favoriler">Favorilerime git</button>
        <button class="dugme ikincil" data-ac="kesif-onceki">Son kitaba dön</button>
      </div>
      ${temizleme ? `<div class="kesif-temizleme">${temizleme}</div>` : ""}
    </div>`;
}

function kesifKartHtml(kitap, neden) {
  const o = oduncBilgisi(kitap);
  const fav = durum.favoriler.has(kitap.id);
  const ilgisiz = durum.ilgisiz.has(kitap.id);
  const { konum, kuyruk } = durum.kesif;
  return `
    <div class="kesif">
      <div class="kesif-ilerleme" aria-hidden="true"><span style="width:${(konum + 1) / kuyruk.length * 100}%"></span></div>
      <article class="kesif-kart">
        <div class="detay-ust">
          ${kapakHtml(kitap)}
          <div class="detay-bilgi">
            <p class="detay-kategori">${kac(kitap.kategori)}</p>
            <h2>${kac(kitap.baslik)}</h2>
            <p class="kesif-yazar">${kac(kitap.yazar)}</p>
            <dl class="meta">
              <div><dt>Yayın yılı</dt><dd>${yilYaz(kitap.yil)}</dd></div>
              <div><dt>Sayfa</dt><dd>${kitap.sayfa}</dd></div>
              <div><dt>Puan</dt><dd><span class="yildiz">★</span> ${kitap.puan.toFixed(1)}</dd></div>
              <div><dt>Raf</dt><dd>${kitap.raf}</dd></div>
            </dl>
          </div>
        </div>
        <p class="neden">${kac(neden)}</p>
        <div class="durum-kutu ${o.sinif}">
          <div class="durum-metin"><strong>${o.baslik}</strong><span>${o.alt}</span></div>
        </div>
        <section class="ozet">
          <h3 class="bolum-baslik">Özet</h3>
          <p>${kac(kitap.ozet)}</p>
        </section>
        <button class="metin-dugme kesif-ayrinti" data-ac="detay" data-id="${kitap.id}">Tüm ayrıntılar</button>
      </article>
      <div class="kesif-eylem">
        <button class="dugme ikincil ${ilgisiz ? "secili" : ""}" data-ac="kesif-ilgisiz" aria-pressed="${ilgisiz}">İlgilenmiyorum</button>
        <button class="dugme ikincil fav-dugme ${fav ? "aktif" : ""}" data-ac="fav" data-id="${kitap.id}" aria-pressed="${fav}">${IKON.kalp} ${fav ? "Favorilerde" : "Favorilere ekle"}</button>
        <button class="dugme ikincil" data-ac="kesif-onceki" ${konum === 0 ? "disabled" : ""}>Önceki</button>
        <button class="dugme" data-ac="kesif-sonraki">${konum === kuyruk.length - 1 ? "Bitir" : "Sonraki"}</button>
      </div>
    </div>`;
}

function kesifCiz() {
  const { kuyruk, konum, bitti } = durum.kesif;
  el.oneriMetni.hidden = true;
  if (!kuyruk.length) {
    el.sonucBilgi.innerHTML = "Keşif kuyruğu";
    el.izgara.innerHTML = bosHtml({
      ikon: IKON.tamam,
      baslik: "Önerilecek kitap kalmadı",
      metin: "Tüm kitapları favorilere ekleyip ödünç aldınız ya da ilgilenmediğinizi belirttiniz.",
      dugme: durum.ilgisiz.size
        ? { ac: "ilgisiz-sifirla", metin: "İlgilenmediklerimi sıfırla" }
        : { ac: "tum-kitaplar", metin: "Tüm kitaplara göz at" },
    });
    return;
  }
  if (bitti) {
    el.sonucBilgi.innerHTML = "Keşif kuyruğu tamamlandı";
    el.izgara.innerHTML = kesifBitisHtml();
    return;
  }
  const { id, neden } = kuyruk[konum];
  const kitap = kitapHaritasi.get(id);
  el.sonucBilgi.innerHTML = `Keşif kuyruğu · Kitap <strong>${konum + 1} / ${kuyruk.length}</strong><span class="gorunmez">: ${kac(kitap.baslik)}</span>`;
  el.izgara.innerHTML = kesifKartHtml(kitap, neden);
}

function ciz() {
  document.body.dataset.sekme = durum.sekme;
  document.querySelectorAll(".sekme").forEach(s => {
    const aktif = s.dataset.sekme === durum.sekme;
    s.classList.toggle("aktif", aktif);
    if (aktif) s.setAttribute("aria-current", "page");
    else s.removeAttribute("aria-current");
  });
  el.duzen.classList.toggle("filtresiz", durum.sekme !== "katalog");
  el.favSayi.textContent = durum.favoriler.size;
  if (durum.sekme === "katalog") { filtreleriCiz(); katalogCiz(); }
  else if (durum.sekme === "favoriler") favorilerCiz();
  else if (durum.sekme === "kesif") kesifCiz();
  else onerilerCiz();
}

/* ================= Detay penceresi ================= */

let detayKaynakId = null; // pencereyi açan kart; kapanınca odak ona döner

function detayAc(id) {
  const kitap = kitapHaritasi.get(id);
  if (!kitap) return;

  // İnceleme geçmişine ekle (öneri motoru kullanır)
  durum.gecmis = [id, ...durum.gecmis.filter(x => x !== id)].slice(0, GECMIS_LIMITI);
  yaz(ANAHTAR.gecmis, durum.gecmis);

  detayCiz(kitap);
  if (!el.detay.open) {
    detayKaynakId = id;
    el.detay.showModal();
  }
  // Odağı içeriğe ver; kapat düğmesinde gereksiz odak halkası çıkmasın
  el.detayIcerik.firstElementChild.focus({ preventScroll: true });
  el.detay.scrollTop = 0;
}

let detayGosterilenId = null;

function detayCiz(kitap) {
  detayGosterilenId = kitap.id;
  const o = oduncBilgisi(kitap);
  const fav = durum.favoriler.has(kitap.id);
  const oduncDugme = bendeMi(kitap)
    ? `<button class="dugme ikincil" data-ac="iade" data-id="${kitap.id}">İade et</button>`
    : `<button class="dugme" data-ac="odunc" data-id="${kitap.id}" ${mevcutKopya(kitap) > 0 ? "" : "disabled"}>Ödünç al</button>`;

  el.detayIcerik.innerHTML = `
    <div class="detay-ic" tabindex="-1">
      <div class="detay-ust">
        ${kapakHtml(kitap)}
        <div class="detay-bilgi">
          <p class="detay-kategori">${kac(kitap.kategori)}</p>
          <h2 id="detay-baslik">${kac(kitap.baslik)}</h2>
          <button class="yazar-bag" data-ac="yazar-filtre" data-deger="${kac(kitap.yazar)}" title="Yazarın tüm kitapları">${kac(kitap.yazar)}</button>
          <dl class="meta">
            <div><dt>Yayın yılı</dt><dd>${yilYaz(kitap.yil)}</dd></div>
            <div><dt>Sayfa</dt><dd>${kitap.sayfa}</dd></div>
            <div><dt>Puan</dt><dd><span class="yildiz">★</span> ${kitap.puan.toFixed(1)}</dd></div>
            <div><dt>Raf</dt><dd>${kitap.raf}</dd></div>
          </dl>
        </div>
      </div>

      <div class="durum-kutu ${o.sinif}">
        <div class="durum-metin"><strong>${o.baslik}</strong><span>${o.alt}</span></div>
        <div class="eylemler">
          ${oduncDugme}
          <button class="dugme ikincil fav-dugme ${fav ? "aktif" : ""}" data-ac="fav" data-id="${kitap.id}">
            ${IKON.kalp} ${fav ? "Favorilerde" : "Favorilere ekle"}
          </button>
        </div>
      </div>

      <section class="ozet">
        <h3 class="bolum-baslik">Özet</h3>
        <p>${kac(kitap.ozet)}</p>
        <div class="etiketler">
          ${kitap.etiketler.map(e => `<button class="etiket" data-ac="ara" data-deger="${kac(e)}">#${kac(e)}</button>`).join("")}
        </div>
      </section>

      <section class="benzerler">
        <h3 class="bolum-baslik">Benzer kitaplar</h3>
        <div class="benzer-liste">
          ${benzerKitaplar(kitap).map(b => `
            <button class="mini" data-ac="detay" data-id="${b.id}" title="${kac(b.baslik)} – ${kac(b.yazar)}">
              ${kapakHtml(b)}
              <span class="mini-baslik">${kac(b.baslik)}</span>
            </button>`).join("")}
        </div>
      </section>
    </div>`;
}

/* ================= Tema ================= */

const sistemKoyu = window.matchMedia("(prefers-color-scheme: dark)");

function aktifTema() {
  return document.documentElement.dataset.theme || (sistemKoyu.matches ? "dark" : "light");
}

function temaDugmesiniGuncelle() {
  const koyu = aktifTema() === "dark";
  const etiket = koyu ? "Açık moda geç" : "Koyu moda geç";
  el.tema.dataset.mod = koyu ? "koyu" : "acik";
  el.tema.setAttribute("aria-label", etiket);
  el.tema.title = etiket;
}

function temaDegistir() {
  const yeni = aktifTema() === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = yeni;
  try { localStorage.setItem(ANAHTAR.tema, yeni); } catch { /* yoksay */ }
  temaDugmesiniGuncelle();
}

/* ================= Eylemler ================= */

let bildirimZamanlayici;
function bildir(metin, geriAl) {
  // Modal pencere üst katmanda olduğundan bildirim açıkken onun içine taşınır; yoksa perdenin altında kalır
  (el.detay.open ? el.detay : document.body).appendChild(el.bildirim);
  el.bildirim.textContent = metin;
  if (geriAl) {
    const dugme = document.createElement("button");
    dugme.type = "button";
    dugme.textContent = "Geri al";
    dugme.addEventListener("click", () => {
      el.bildirim.classList.remove("goster");
      geriAl();
      ciz();
      if (el.detay.open) detayCiz(kitapHaritasi.get(detayGosterilenId));
    });
    el.bildirim.appendChild(dugme);
  }
  el.bildirim.classList.add("goster");
  clearTimeout(bildirimZamanlayici);
  bildirimZamanlayici = setTimeout(() => el.bildirim.classList.remove("goster"), geriAl ? 6000 : 2200);
}

function favoriDegistir(id) {
  const kitap = kitapHaritasi.get(id);
  if (durum.favoriler.has(id)) {
    durum.favoriler.delete(id);
    bildir(`“${kitap.baslik}” favorilerden çıkarıldı`, () => {
      durum.favoriler.add(id);
      yaz(ANAHTAR.favoriler, [...durum.favoriler]);
    });
  } else {
    durum.favoriler.add(id);
    // Favoriye eklenen kitap artık "ilgilenmiyorum" listesinde kalmaz
    if (durum.ilgisiz.delete(id)) yaz(ANAHTAR.ilgisiz, [...durum.ilgisiz]);
    bildir(`“${kitap.baslik}” favorilere eklendi`);
  }
  yaz(ANAHTAR.favoriler, [...durum.favoriler]);
}

function oduncAl(id) {
  const kitap = kitapHaritasi.get(id);
  if (bendeMi(kitap) || mevcutKopya(kitap) <= 0) return;
  durum.odunc[id] = gunSonra(ODUNC_SURESI_GUN).toISOString();
  bildir(`“${kitap.baslik}” ödünç alındı · ${ODUNC_SURESI_GUN} gün`);
  yaz(ANAHTAR.odunc, durum.odunc);
}

function iadeEt(id) {
  const eskiTarih = durum.odunc[id];
  delete durum.odunc[id];
  bildir(`“${kitapHaritasi.get(id).baslik}” iade edildi`, () => {
    durum.odunc[id] = eskiTarih;
    yaz(ANAHTAR.odunc, durum.odunc);
  });
  yaz(ANAHTAR.odunc, durum.odunc);
}

// Yeniden çizim tıklanan düğmeyi DOM'dan kaldırır; klavye odağı kaybolmasın diye eşini bulup odaklar.
function odagiGeriYukle(hedef) {
  if (hedef.isConnected) return;
  const { ac, id, deger } = hedef.dataset;
  let secici = `[data-ac="${ac}"]`;
  if (id !== undefined) secici += `[data-id="${CSS.escape(id)}"]`;
  if (deger !== undefined) secici += `[data-deger="${CSS.escape(deger)}"]`;
  secici += ":not(:disabled)";
  const yedek = el.detay.open
    ? el.detayIcerik.firstElementChild
    : document.querySelector('[data-ac="kesif-sonraki"], [data-ac="kesif-yeni"], .bos .dugme') || document.querySelector(".sekme.aktif");
  ((el.detay.open ? el.detay : document).querySelector(secici) || yedek).focus({ preventScroll: true });
}

function sekmeyeGec(sekme) {
  if (sekme === "kesif") kesifHazirla();
  durum.sekme = sekme;
  window.scrollTo({ top: 0 });
  ciz();
}

function aramaYap(metin) {
  durum.sorgu = metin;
  el.arama.value = metin;
  if (el.detay.open) el.detay.close();
  sekmeyeGec("katalog");
}

document.addEventListener("click", e => {
  const hedef = e.target.closest("[data-ac]");
  if (!hedef) return;
  const id = Number(hedef.dataset.id);
  const deger = hedef.dataset.deger;

  switch (hedef.dataset.ac) {
    case "detay": detayAc(id); return;
    case "kapat": el.detay.close(); return;
    case "fav": favoriDegistir(id); break;
    case "odunc": oduncAl(id); break;
    case "iade": iadeEt(id); break;
    case "kategori": durum.kategori = deger; break;
    case "ara":
      // Etiket araması tüm katalogda yapılır; önceki kategori/yazar seçimi sonucu daraltmasın
      durum.kategori = "";
      durum.yazar = "";
      aramaKaydet(deger);
      aramaYap(deger);
      return;
    case "yazar-filtre":
      durum.kategori = "";
      durum.yazar = deger;
      aramaYap("");
      return;
    case "tum-kitaplar":
      e.preventDefault();
      filtreleriSifirla();
      if (el.detay.open) el.detay.close();
      sekmeyeGec("katalog");
      return;
    case "gecmis-temizle": {
      const eskiGecmis = durum.gecmis;
      durum.gecmis = [];
      yaz(ANAHTAR.gecmis, []);
      bildir("İnceleme geçmişi temizlendi", () => {
        durum.gecmis = eskiGecmis;
        yaz(ANAHTAR.gecmis, eskiGecmis);
      });
      break;
    }
    case "sekme": sekmeyeGec(deger); return;
    case "kesif-ilgisiz": ilgisizDegistir(); break;
    case "kesif-onceki": kesifGeri(); break;
    case "kesif-sonraki": kesifIlerle(); break;
    case "kesif-yeni": yeniKuyruk(); break;
    case "aramalar-temizle": {
      const eskiAramalar = durum.aramalar;
      durum.aramalar = [];
      yaz(ANAHTAR.aramalar, []);
      bildir("Arama geçmişi temizlendi", () => {
        durum.aramalar = eskiAramalar;
        yaz(ANAHTAR.aramalar, eskiAramalar);
      });
      break;
    }
    case "ilgisiz-sifirla": {
      const eskiIlgisiz = [...durum.ilgisiz];
      durum.ilgisiz.clear();
      yaz(ANAHTAR.ilgisiz, []);
      if (!durum.kesif.kuyruk.length) kuyrukOlustur([]);
      bildir("İlgilenmedikleriniz sıfırlandı", () => {
        durum.ilgisiz = new Set(eskiIlgisiz);
        yaz(ANAHTAR.ilgisiz, eskiIlgisiz);
      });
      break;
    }
    default: return;
  }

  // Durum değişti: hem listeyi hem açık pencereyi tazele
  ciz();
  if (el.detay.open && kitapHaritasi.has(id)) detayCiz(kitapHaritasi.get(id));
  odagiGeriYukle(hedef);
});

document.querySelectorAll(".sekme").forEach(s =>
  s.addEventListener("click", () => sekmeyeGec(s.dataset.sekme)));

let aramaZamanlayici, aramaKayitZamanlayici;
el.arama.addEventListener("input", () => {
  clearTimeout(aramaZamanlayici);
  clearTimeout(aramaKayitZamanlayici);
  aramaZamanlayici = setTimeout(() => {
    durum.sorgu = el.arama.value;
    durum.sekme = "katalog";
    ciz();
  }, 150);
  // Yazma bitince geçmişe yaz; her harf ayrı arama sayılmasın
  aramaKayitZamanlayici = setTimeout(() => aramaKaydet(el.arama.value), 1200);
});

el.yazar.addEventListener("change", () => { durum.yazar = el.yazar.value; ciz(); });
el.rafta.addEventListener("change", () => { durum.sadeceRafta = el.rafta.checked; ciz(); });
el.siralama.addEventListener("change", () => { durum.siralama = el.siralama.value; ciz(); });
// Arama metni korunur: bu düğme yalnızca filtreleri temizler
el.temizle.addEventListener("click", () => {
  Object.assign(durum, { kategori: "", yazar: "", sadeceRafta: false, siralama: "alaka" });
  ciz();
});

el.filtreDugme.addEventListener("click", () => {
  const acik = el.filtreler.classList.toggle("acik");
  el.filtreDugme.setAttribute("aria-expanded", acik);
});

el.tema.addEventListener("click", temaDegistir);
sistemKoyu.addEventListener("change", temaDugmesiniGuncelle);

// Pencere dışına (arka perdeye) tıklayınca kapat
el.detay.addEventListener("click", e => { if (e.target === el.detay) el.detay.close(); });

// Pencere kapanınca bildirimi geri taşı ve odağı açan karta döndür
el.detay.addEventListener("close", () => {
  document.body.appendChild(el.bildirim);
  const kart = el.izgara.querySelector(`[data-ac="detay"][data-id="${detayKaynakId}"]`);
  if (kart) kart.focus({ preventScroll: true });
});

// "/" ile aramaya odaklan
document.addEventListener("keydown", e => {
  if (e.key === "/" && document.activeElement !== el.arama && !el.detay.open) {
    e.preventDefault();
    el.arama.focus();
  }
});

temaDugmesiniGuncelle();
ciz();
