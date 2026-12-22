import "./style.css";
import { baslat, menuTazele } from "./musteri.js";
import { oku, kaydet } from "./ortak.js";
import { alan } from "./ekran.js";
import { panelKur } from "./yonetim.js";

const anahtar = "odev2-goldenHourSekme";
const panel = panelKur();
let ilk = true;
function goster(secim) {
  const yonetim = secim === "ekip";
  alan("yonetim").hidden = !yonetim;
  alan("musteri").hidden = yonetim;
  for (const id of ["misafir", "ekip"]) {
    alan(id).classList.toggle("secili", secim === id);
    alan(id).setAttribute("aria-pressed", String(secim === id));
  }
  kaydet(anahtar, secim);
  if (yonetim) return panel();
  if (ilk) {
    ilk = false;
    baslat();
  } else menuTazele();
}
alan("ekip").onclick = () => goster("ekip");
alan("misafir").onclick = () => goster("misafir");
goster(oku(anahtar, "misafir") === "ekip" ? "ekip" : "misafir");
