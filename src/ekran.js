import { basliklar } from "./config.js";
import resimler from "./fotograflar.json";
export const alan = (id) => document.getElementById(id);
export function olustur(tur, yazi, sinif = "") {
  const oge = document.createElement(tur);
  oge.className = sinif;
  oge.textContent = yazi;
  return oge;
}
export function dugme(yazi, tikla, sinif = "") {
  const b = olustur("button", yazi, sinif);
  b.type = "button";
  b.addEventListener("click", tikla);
  return b;
}
function ucret(tutar, kur) {
  const cevir = (oran) => (tutar * oran).toFixed(2).replace(".", ",");
  let metin = tutar + " TL";
  if (kur)
    metin += " · ≈ " + cevir(kur.EUR) + " € · ≈ " + cevir(kur.USD) + " $";
  return metin;
}
export function kartlariGoster(liste, kur, ekle) {
  const bolum = alan("urunler");
  bolum.replaceChildren();
  alan("urun-sayisi").textContent = "(" + liste.length + ")";
  alan("sonuc-bilgi").textContent = liste.length
    ? "Ürün görselleri temsilidir."
    : "Aradığınız özelliklerde ürün bulunamadı.";
  for (const u of liste) {
    const kart = olustur("article", "", "urun-karti");
    const kategori = basliklar[u.kategori];
    const yedek = olustur("div", "☀  Golden Hour · " + kategori, "yedek");
    if (resimler[u.id]) {
      const foto = new Image();
      foto.loading = "lazy";
      foto.alt = kategori + " için temsili görsel";
      foto.className = "product-photo";
      foto.onerror = () => foto.replaceWith(yedek);
      foto.src =
        "https://images.unsplash.com/" +
        resimler[u.id] +
        "?auto=format&fit=crop&w=550&q=80";
      kart.append(foto);
    } else kart.append(yedek);
    kart.append(
      olustur("small", kategori + (u.vejetaryen ? " · Vejetaryen" : "")),
      olustur("h3", u.ad),
    );
    if (u.aciklama) kart.append(olustur("p", u.aciklama));
    const buton = dugme(
      u.stokta ? "Sepete ekle" : "Tükendi",
      () => ekle(u.id, 1),
      "btn",
    );
    buton.disabled = !u.stokta;
    kart.classList.toggle("bitti", !u.stokta);
    kart.append(olustur("strong", ucret(u.fiyat, kur)), buton);
    bolum.append(kart);
  }
}

const durumAdlari = {
  hazirlaniyor: "Hazırlanıyor",
  hazir: "Hazır",
  "teslim-edildi": "Teslim edildi",
};

export function siparisiGoster(alan, s) {
  const durum = olustur("span", durumAdlari[s.durum] || s.durum, "siparis-durum");
  durum.dataset.durum = s.durum;
  alan.replaceChildren(olustur("h3", "Sipariş #" + s.id), durum,
    olustur("p", "Masa " + s.masaNo));
  const liste = olustur("ul", "", "siparis-kalemleri");
  for (const k of s.kalemler) {
    liste.append(olustur("li", k.adet + " × " + k.ad + " · " + k.araToplam + " TL"));
  }
  alan.append(liste, olustur("strong", "Kesin tutar: " + s.toplam + " TL"));
}

export function hatayiGoster(alan, hata) {
  alan.replaceChildren(olustur("p", hata.durumKodu ? hata.message :
    "Sunucuya ulaşılamıyor. Biraz sonra tekrar deneyin.", "siparis-hata"));
  if (hata.ayrintilar?.length) {
    const liste = olustur("ul", "", "siparis-hata");
    for (const metin of hata.ayrintilar) liste.append(olustur("li", metin));
    alan.append(liste);
  }
}
