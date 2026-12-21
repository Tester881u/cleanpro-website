export const ESTIMATE = {
  baseRate: 0.48,
  frequencyFactors: {
    "1x wöchentlich": 1,
    "2x wöchentlich": 1.75,
    "3x wöchentlich": 2.45,
    "5x wöchentlich": 3.8,
    Täglich: 5.2,
  },
  objectFactors: {
    Büro: 1,
    Praxis: 1.18,
    Treppenhaus: 0.72,
    Gewerbefläche: 1.08,
    Sonstiges: 1,
  },
  extraRatesPer100Sqm: {
    Fensterreinigung: 8,
    Grundreinigung: 22,
    Sanitärreinigung: 12,
    Küchenreinigung: 12,
  },
  minMonthly: 145,
};

export const euro = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});
