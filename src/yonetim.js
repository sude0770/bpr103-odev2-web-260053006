import { basliklar, kayitli } from "./config.js";
import { alan, olustur, dugme, hatayiGoster, siparisiGoster } from "./ekran.js";
import { istek, kaydiDegistir, menuGetir } from "./api.js";

const form = alan("kayit");
const alanlar = form.elements;
let secilenId, seciliDurum = "";

function urunSatiri(u) {
  const satir = olustur("article", "");
  const metin = olustur("div", u.ad);
  metin.append(olustur("small", [basliklar[u.kategori], u.fiyat + " TL", u.stokta ? "Stokta" : "Tükendi"].join(" · ")));
  const duzenle = dugme("Düzenle", () => {
    secilenId = u.id;
    alan("mesaj").replaceChildren();
    for (const e of alanlar) {
      if (!e.name) continue;
      if (e.type === "checkbox") e.checked = u[e.name];
      else e.value = u[e.name];
    }
    alan("baslik").textContent = "Ürünü düzenle";
    alan("kaydet").textContent = "Güncelle";
    alanlar.ad.focus();
  }, "btn secondary");
  const sil = dugme("Sil", () => {
    if (confirm(u.ad + " menüden kaldırılsın mı?")) urunKaydet(u.id);
  }, "btn sil");
  sil.disabled = kayitli;
  satir.append(metin, duzenle, sil);
  return satir;
}

async function urunKaydet(id, veri) {
  const bilgi = alan("mesaj");
  bilgi.textContent = "Kaydediliyor…";
  form.inert = alan("liste").inert = alan("kaydet").disabled = true;
  try {
    await kaydiDegistir("urunler", id, veri);
    if (veri || id === secilenId) form.reset();
    bilgi.textContent = !veri ? "Ürün silindi." : id ? "Değişiklikler kaydedildi." : "Ürün eklendi.";
    await katalog();
  } catch (hata) {
    hatayiGoster(bilgi, hata);
  } finally {
    form.inert = alan("liste").inert = alan("kaydet").disabled = false;
  }
}

function ozetCiz(o) {
  const sayilar = alan("sayilar");
  sayilar.replaceChildren();
  for (const [etiket, deger] of [["Ürün", o.urunSayisi], ["Ortalama fiyat", o.ortalamaFiyat + " TL"], ["Tükenen", o.stoktaOlmayan]]) {
    const kart = olustur("div", etiket);
    kart.append(olustur("strong", deger));
    sayilar.append(kart);
  }
  for (const [kod, sayi] of Object.entries(o.kategoriler))
    alan("dagilim").append(olustur("div", basliklar[kod] + " (" + sayi + ")"));
}

let istekNo = 0;
async function katalog() {
  const no = ++istekNo;
  const liste = alan("liste"), ozet = alan("sayilar");
  liste.textContent = ozet.textContent = "Yükleniyor...";
  alan("dagilim").replaceChildren();
  const [urunler, istatistik] = await Promise.allSettled([
    menuGetir({ kategori: "", stokta: false, vejetaryen: false, sirala: "" }),
    kayitli ? null : istek("/api/urunler/istatistik")
  ]);
  if (no !== istekNo) return;
  if (urunler.status === "rejected") hatayiGoster(liste, urunler.reason);
  else if (!urunler.value.length) liste.textContent = "Menüde henüz ürün yok.";
  else liste.replaceChildren(...urunler.value.map(urunSatiri));
  if (kayitli) ozet.textContent = "Canlı istatistikler için API bağlantısı gerekiyor.";
  else if (istatistik.status === "rejected") hatayiGoster(ozet, istatistik.reason);
  else ozetCiz(istatistik.value);
}

function fis(s) {
  const kart = olustur("article", "");
  siparisiGoster(kart, s);
  kart.append(olustur("small", new Date(s.olusturmaTarihi).toLocaleString("tr-TR")));
  async function guncelle(durum) {
    if (!durum && !confirm("Bu siparişi iptal etmek istiyor musunuz?")) return;
    const tuslar = kart.querySelectorAll("button");
    tuslar.forEach(b => b.disabled = true);
    alan("islem").textContent = "İşleniyor…";
    try {
      await kaydiDegistir("siparisler", s.id, durum ? { durum } : null);
      alan("islem").textContent = "Sipariş #" + s.id + (durum ? " güncellendi." : " iptal edildi.");
      await servis();
    } catch (hata) {
      hatayiGoster(alan("islem"), hata);
    } finally { tuslar.forEach(b => b.disabled = false); }
  }
  if (s.durum === "hazirlaniyor") {
    kart.append(dugme("Hazır", () => guncelle("hazir"), "btn"),
      dugme("İptal et", () => guncelle(null), "btn sil"));
  } else if (s.durum === "hazir") {
    kart.append(dugme("Teslim edildi", () => guncelle("teslim-edildi"), "btn"));
  }
  return kart;
}

let tur = 0;
async function servis() {
  const liste = alan("siparisler");
  if (kayitli) {
    liste.textContent = "Siparişlere erişmek için API bağlantısı gerekiyor.";
    return;
  }
  const n = ++tur;
  const tuslar = alan("durumlar").querySelectorAll("button");
  tuslar.forEach(b => b.disabled = true);
  liste.textContent = "Yükleniyor...";
  try {
    const ek = seciliDurum ? "?" + new URLSearchParams({ durum: seciliDurum }) : "";
    const sonuc = await istek("/api/siparisler" + ek);
    if (n !== tur) return;
    if (sonuc.length) liste.replaceChildren(...sonuc.map(fis));
    else liste.textContent = "Bu durumda sipariş yok.";
  } catch (hata) {
    if (n === tur) hatayiGoster(liste, hata);
  } finally {
    if (n === tur) tuslar.forEach(b => b.disabled = false);
  }
}

export function panelKur() {
  if (kayitli) {
    alan("uyari").textContent = "Menü önizlemesi açık. Değişiklikler için canlı sunucu gerekli.";
    alan("kaydet").disabled = true;
  }
  for (const [kod, ad] of Object.entries(basliklar)) alanlar.kategori.add(new Option(ad, kod));
  form.onreset = () => {
    secilenId = undefined;
    alan("mesaj").replaceChildren();
    alan("baslik").textContent = "Ürün ekle";
    alan("kaydet").textContent = "Ekle";
  };
  form.onsubmit = e => {
    e.preventDefault();
    if (kayitli) return;
    const u = Object.fromEntries(new FormData(form));
    u.fiyat = Number(u.fiyat);
    u.stokta = alanlar.stokta.checked;
    u.vejetaryen = alanlar.vejetaryen.checked;
    urunKaydet(secilenId, u);
  };
  const grup = alan("durumlar");
  for (const [kod, etiket] of Object.entries({"":"Tümü", hazirlaniyor:"Hazırlanıyor", hazir:"Hazır", "teslim-edildi":"Teslim edildi"})) {
    const b = dugme(etiket, () => {
      seciliDurum = kod;
      for (const tus of grup.children) tus.classList.toggle("secili", tus === b);
      servis();
    });
    b.classList.toggle("secili", !kod);
    grup.append(b);
  }
  const tazele = () => Promise.all([servis(), katalog()]);
  grup.append(dugme("Yenile", tazele));
  return tazele;
}
