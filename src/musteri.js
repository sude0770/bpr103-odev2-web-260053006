import { basliklar, kayitli } from "./config.js";
import { menuGetir, istekYolu } from "./api.js";
import { alan, dugme, kartlariGoster } from "./ekran.js";
import { kurlariAl } from "./doviz.js";
import { sepetKur } from "./sepet.js";
import { siparisKur } from "./siparis.js";

const bos = {
  kategori: "",
  stokta: false,
  vejetaryen: false,
  sirala: "",
  ara: "",
};
const secim = { ...bos };
let ekle, kur;
async function yenile() {
  const tuslar = document.querySelectorAll(
    'section[aria-label="Menü filtreleri"] button,section[aria-label="Menü filtreleri"] input',
  );
  for (const tus of tuslar) tus.disabled = true;
  alan("urunler").replaceChildren();
  alan("urun-sayisi").textContent = "";
  alan("sonuc-bilgi").textContent = "Yükleniyor...";
  alan("yol").textContent =
    (kayitli ? "Önizleme · " : "İstek: ") + istekYolu(secim);
  for (const b of alan("filtreler").children) {
    const aktif = b.value === secim.kategori;
    b.classList.toggle("selected", aktif);
    b.setAttribute("aria-pressed", String(aktif));
  }
  alan("ucuz").setAttribute(
    "aria-pressed",
    String(secim.sirala === "fiyat-artan"),
  );
  alan("pahali").setAttribute(
    "aria-pressed",
    String(secim.sirala === "fiyat-azalan"),
  );
  try {
    let liste;
    if (!ekle) {
      const [tamMenu, kurlar] = await Promise.all([
        menuGetir(bos),
        kurlariAl(),
      ]);
      const sepet = sepetKur(tamMenu);
      ekle = sepet.ekle;
      siparisKur(sepet);
      kur = kurlar;
      alan("kur").textContent = kur
        ? "Kur tarihi · " + kur.tarih
        : "Döviz kurları şu an alınamıyor.";
      if (istekYolu(secim) === istekYolu(bos)) liste = tamMenu;
    }
    if (!liste) liste = await menuGetir(secim);
    kartlariGoster(liste, kur, ekle);
  } catch (hata) {
    alan("sonuc-bilgi").textContent = hata.durumKodu
      ? hata.message
      : "Sunucuya ulaşılamıyor. Biraz sonra tekrar deneyin.";
  } finally {
    for (const tus of tuslar) tus.disabled = false;
  }
}
export function baslat() {
  alan("ara").hidden = kayitli;
  for (const [kod, ad] of Object.entries({ "": "Tümü", ...basliklar })) {
    const b = dugme(ad, () => {
      secim.kategori = kod;
      yenile();
    });
    b.value = kod;
    alan("filtreler").append(b);
  }
  alan("ara").onsubmit = (e) => {
    e.preventDefault();
    secim.ara = alan("arama").value.trim();
    yenile();
  };
  alan("stok").onchange = (e) => {
    secim.stokta = e.target.checked;
    yenile();
  };
  alan("sebze").onchange = (e) => {
    secim.vejetaryen = e.target.checked;
    yenile();
  };
  for (const [id, yon] of [
    ["ucuz", "fiyat-artan"],
    ["pahali", "fiyat-azalan"],
  ]) {
    alan(id).onclick = () => {
      secim.sirala = secim.sirala === yon ? "" : yon;
      yenile();
    };
  }
  alan("temiz").onclick = () => {
    Object.assign(secim, bos);
    alan("stok").checked = alan("sebze").checked = false;
    alan("arama").value = "";
    yenile();
  };
  yenile();
}

export function menuTazele() {
  ekle = undefined;
  return yenile();
}
