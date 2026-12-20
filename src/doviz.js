export async function kurlariAl() {
  const parametre = new URLSearchParams({ base: "TRY", quotes: "EUR,USD" });
  try {
    const cevap = await fetch(
      "https://api.frankfurter.dev/v2/rates?" + parametre,
      { signal: AbortSignal.timeout(6500) },
    );
    if (!cevap.ok) return null;
    const oranlar = await cevap.json();
    const kur = {};
    for (const satir of oranlar) {
      kur[satir.quote] = satir.rate;
      kur.tarih = satir.date;
    }
    return kur.USD && kur.EUR ? kur : null;
  } catch {
    return null;
  }
}
