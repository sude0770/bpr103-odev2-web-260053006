export const API = import.meta.env.VITE_API_URL || "http://localhost:3000";
export const kayitli = import.meta.env.PROD && !import.meta.env.VITE_API_URL;
export const basliklar = {
  "sicak-kahveler": "Sıcak Kahveler",
  "soguk-kahveler": "Soğuk Kahveler",
  caylar: "Çaylar",
  serinleticiler: "Serinleticiler",
  kahvalti: "Kahvaltı",
  sandvicler: "Sandviçler",
  salatalar: "Salatalar",
  tatlilar: "Tatlılar",
  atistirmaliklar: "Atıştırmalıklar",
  dondurma: "Dondurma",
  biralar: "Biralar",
  kokteyller: "Kokteyller",
  saraplar: "Şaraplar",
};
