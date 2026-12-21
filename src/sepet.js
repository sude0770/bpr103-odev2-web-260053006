import { kayitli } from "./config.js";
import { oku, kaydet } from "./ortak.js";
import { alan, dugme, olustur } from "./ekran.js";
export function sepetKur(menu) {
  const anahtar = "odev2-goldenHourSepet";
  const kayit = oku(anahtar, []);
  const sepet = new Map();
  if (Array.isArray(kayit))
    for (const k of kayit) {
      if (
        k &&
        Number.isInteger(k.adet) &&
        k.adet > 0 &&
        k.adet <= 10 &&
        menu.find((u) => u.id === k.urunId)
      )
        sepet.set(k.urunId, k.adet);
    }
  let kilitli = false;
  function yenile() {
    const liste = alan("sepet-listesi");
    liste.replaceChildren();
    let tutar = 0,
      sayi = 0;
    const satirlar = [];
    for (const [urunId, adet] of sepet) {
      const urun = menu.find((u) => u.id === urunId);
      const satir = olustur("div", "", "cart-item");
      const arti = dugme("+", () => degistir(urunId, 1));
      arti.disabled = kilitli || adet >= 10 || !urun.stokta;
      const tuslar = olustur("span", "");
      tuslar.append(
        dugme("−", () => degistir(urunId, -1)),
        arti,
        dugme("Çıkar", () => degistir(urunId, -adet)),
      );
      for (const tus of tuslar.children) if (kilitli) tus.disabled = true;
      satir.append(
        olustur(
          "span",
          urun.ad + " × " + adet + " · " + adet * urun.fiyat + " TL",
        ),
        tuslar,
      );
      liste.append(satir);
      sayi += adet;
      tutar += adet * urun.fiyat;
      satirlar.push({ urunId, adet });
    }
    kaydet(anahtar, satirlar);
    if (!sayi) liste.textContent = "Sepetiniz boş.";
    alan("sepet-adet").textContent = sayi;
    alan("sepet-toplam").textContent = tutar + " TL";
    alan("sepet-temizle").disabled = kilitli || !sayi;
    alan("siparis-gonder").disabled = kilitli || !sayi || kayitli;
  }
  function degistir(id, fark) {
    if (kilitli) return;
    const yeni = (sepet.get(id) || 0) + fark;
    if (yeni > 10) {
      alan("sonuc-bilgi").textContent =
        "Bir üründen en fazla 10 adet seçebilirsiniz.";
      return;
    }
    if (yeni > 0) sepet.set(id, yeni);
    else sepet.delete(id);
    yenile();
  }
  alan("sepet-temizle").onclick = () => {
    sepet.clear();
    yenile();
  };
  yenile();
  return {
    ekle: degistir,
    kalemler: () => Array.from(sepet, ([urunId, adet]) => ({ urunId, adet })),
    temizle: () => { sepet.clear(); yenile(); },
    kilitle: (durum) => { kilitli = durum; yenile(); },
  };
}
