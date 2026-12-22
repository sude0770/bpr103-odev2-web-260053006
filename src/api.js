import { API, kayitli } from "./config.js";
export function istekYolu(filtre) {
  const sorgu = new URLSearchParams();
  for (const ad in filtre) if (filtre[ad]) sorgu.set(ad, filtre[ad]);
  return "/api/urunler" + (sorgu.size ? "?" + sorgu.toString() : "");
}
export async function istek(yol, ayarlar = {}) {
  const cevap = await fetch(API + yol, ayarlar);
  if (cevap.status === 204) return null;
  const sonuc = await cevap.json();
  if (cevap.ok) return sonuc;
  const hata = new Error(sonuc.hata);
  hata.ayrintilar = sonuc.ayrintilar || [];
  hata.durumKodu = cevap.status;
  throw hata;
}
export async function menuGetir(f) {
  if (!kayitli) return istek(istekYolu(f));
  const { default: veri } = await import("./onizleme.json");
  const anahtar = [f.kategori, f.stokta, f.vejetaryen, f.sirala].join("|");
  return veri.secimler[anahtar].map((id) => veri.menu.find((u) => u.id === id));
}

export function siparisOlustur(masaNo, kalemler) {
  return istek("/api/siparisler", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ masaNo, kalemler }),
  });
}
export function siparisiGetir(id) {
  return istek("/api/siparisler/" + encodeURIComponent(id));
}

export function kaydiDegistir(kaynak, id, veri) {
  const yol = "/api/" + kaynak + (id ? "/" + id : "");
  if (!veri) return istek(yol, { method: "DELETE" });
  return istek(yol, {
    method: id ? "PUT" : "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(veri)
  });
}
