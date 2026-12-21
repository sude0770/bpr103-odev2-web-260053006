import confetti from "canvas-confetti";
import { siparisOlustur, siparisiGetir } from "./api.js";
import { kayitli } from "./config.js";
import { alan, siparisiGoster, hatayiGoster } from "./ekran.js";
import { oku, kaydet } from "./ortak.js";

const anahtar = "odev2-goldenHourSonSiparis";

export function siparisKur(sepet) {
  const gonder = alan("siparis-gonder");
  const sorgula = alan("takip-dugme");
  const sonuc = alan("siparis-sonuc");
  const takip = alan("takip-sonuc");
  alan("takip-no").value = oku(anahtar, "");
  if (kayitli) {
    sonuc.textContent = "Kayıtlı menü önizlemesi. Sipariş göndermek için canlı API bağlantısı gereklidir.";
    sorgula.disabled = true;
  }

  alan("siparis-form").onsubmit = async (e) => {
    e.preventDefault();
    if (kayitli || gonder.disabled) return;
    const kalemler = sepet.kalemler();
    const masaNo = Number(alan("masa-no").value);
    sepet.kilitle(true);
    alan("masa-no").disabled = true;
    sonuc.textContent = "Yükleniyor...";
    try {
      const siparis = await siparisOlustur(masaNo, kalemler);
      kaydet(anahtar, siparis.id);
      alan("takip-no").value = siparis.id;
      siparisiGoster(sonuc, siparis);
      siparisiGoster(takip, siparis);
      sepet.temizle();
      confetti({ particleCount: 65, spread: 55, disableForReducedMotion: true });
    } catch (hata) {
      hatayiGoster(sonuc, hata);
    } finally {
      sepet.kilitle(false);
      alan("masa-no").disabled = false;
    }
  };

  alan("takip-form").onsubmit = async (e) => {
    e.preventDefault();
    if (kayitli || sorgula.disabled) return;
    sorgula.disabled = true;
    alan("takip-no").disabled = true;
    takip.textContent = "Yükleniyor...";
    try {
      const siparis = await siparisiGetir(alan("takip-no").value);
      siparisiGoster(takip, siparis);
    } catch (hata) {
      hatayiGoster(takip, hata);
    } finally {
      sorgula.disabled = false;
      alan("takip-no").disabled = false;
    }
  };
}
