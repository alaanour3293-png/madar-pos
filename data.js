/* Madar POS demo — seeded catalogue, stock and one open day of sales. */
(function () {
  var now = Date.now();
  window.SEED = {
    store_ar: "صيدلية مَدار", store_en: "Madar Pharmacy",
    vatRate: 0,
    products: [
      { id: "pr1", barcode: "6221001111111", name_ar: "بنادول إكسترا ٢٤", name_en: "Panadol Extra 24", price: 45, cost: 32, stock: 48, unit_ar: "علبة", unit_en: "box" },
      { id: "pr2", barcode: "6221001111128", name_ar: "أوجمنتين ١ جم", name_en: "Augmentin 1g", price: 210, cost: 168, stock: 12, unit_ar: "علبة", unit_en: "box" },
      { id: "pr3", barcode: "6221001111135", name_ar: "فيتامين سي ١٠٠٠", name_en: "Vitamin C 1000", price: 70, cost: 48, stock: 30, unit_ar: "علبة", unit_en: "box" },
      { id: "pr4", barcode: "6221001111142", name_ar: "كمامات طبية (٥٠)", name_en: "Medical masks (50)", price: 60, cost: 41, stock: 22, unit_ar: "علبة", unit_en: "pack" },
      { id: "pr5", barcode: "6221001111159", name_ar: "كحول ٧٠٪ ١ لتر", name_en: "Alcohol 70% 1L", price: 38, cost: 24, stock: 6, unit_ar: "زجاجة", unit_en: "bottle" },
      { id: "pr6", barcode: "6221001111166", name_ar: "سرنجات ٥ سم (١٠٠)", name_en: "Syringes 5ml (100)", price: 95, cost: 70, stock: 15, unit_ar: "علبة", unit_en: "box" },
      { id: "pr7", barcode: "6221001111173", name_ar: "لصق جروح", name_en: "Adhesive plasters", price: 25, cost: 14, stock: 40, unit_ar: "علبة", unit_en: "box" },
      { id: "pr8", barcode: "6221001111180", name_ar: "شراب كحة للأطفال", name_en: "Kids cough syrup", price: 65, cost: 44, stock: 4, unit_ar: "زجاجة", unit_en: "bottle" },
      { id: "pr9", barcode: "6221001111197", name_ar: "ميزان حرارة رقمي", name_en: "Digital thermometer", price: 180, cost: 132, stock: 8, unit_ar: "قطعة", unit_en: "piece" },
      { id: "pr10", barcode: "6221001111203", name_ar: "مطهر أسطح ٧٥٠ مل", name_en: "Surface disinfectant 750ml", price: 55, cost: 36, stock: 18, unit_ar: "زجاجة", unit_en: "bottle" }
    ],
    sales: [
      { id: "sa1", no: "SL-3011", at: now - 190 * 60000, items: [{ productId: "pr1", qty: 2, price: 45 }, { productId: "pr7", qty: 1, price: 25 }], total: 115, pay: "cash", received: 150, change: 35 },
      { id: "sa2", no: "SL-3012", at: now - 140 * 60000, items: [{ productId: "pr3", qty: 1, price: 70 }], total: 70, pay: "card", received: 70, change: 0 },
      { id: "sa3", no: "SL-3013", at: now - 85 * 60000, items: [{ productId: "pr2", qty: 1, price: 210 }, { productId: "pr4", qty: 1, price: 60 }], total: 270, pay: "cash", received: 300, change: 30 },
      { id: "sa4", no: "SL-3014", at: now - 40 * 60000, items: [{ productId: "pr10", qty: 2, price: 55 }], total: 110, pay: "card", received: 110, change: 0 }
    ]
  };
})();
