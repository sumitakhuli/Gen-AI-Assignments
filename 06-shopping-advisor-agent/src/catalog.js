// Starter data: a fictional store's internal product catalog (prices in INR).
export const STORE_NAME = "TechKart";

export const catalog = [
  { id: "P100", name: "Sony WH-1000XM5", brand: "Sony", category: "headphones", price: 29990, rating: 4.7, inStock: true, warrantyMonths: 12, specs: { type: "over-ear", anc: true, batteryHours: 30, weightGrams: 250 } },
  { id: "P101", name: "Bose QuietComfort 45", brand: "Bose", category: "headphones", price: 24900, rating: 4.5, inStock: true, warrantyMonths: 12, specs: { type: "over-ear", anc: true, batteryHours: 24, weightGrams: 240 } },
  { id: "P102", name: "OnePlus Buds Pro 3", brand: "OnePlus", category: "headphones", price: 11999, rating: 4.3, inStock: true, warrantyMonths: 12, specs: { type: "in-ear", anc: true, batteryHours: 10, weightGrams: 5 } },
  { id: "P103", name: "boAt Rockerz 550", brand: "boAt", category: "headphones", price: 1799, rating: 4.0, inStock: false, warrantyMonths: 12, specs: { type: "over-ear", anc: false, batteryHours: 20, weightGrams: 210 } },
  { id: "P200", name: "Apple iPhone 16 (128 GB)", brand: "Apple", category: "smartphones", price: 69900, rating: 4.6, inStock: true, warrantyMonths: 12, specs: { display: "6.1-inch OLED", camera: "48 MP", batteryMah: 3561 } },
  { id: "P201", name: "Samsung Galaxy S24 FE (8/128 GB)", brand: "Samsung", category: "smartphones", price: 39999, rating: 4.4, inStock: true, warrantyMonths: 12, specs: { display: "6.7-inch AMOLED 120Hz", camera: "50 MP", batteryMah: 4700 } },
  { id: "P202", name: "Google Pixel 9a", brand: "Google", category: "smartphones", price: 49999, rating: 4.5, inStock: true, warrantyMonths: 12, specs: { display: "6.3-inch OLED 120Hz", camera: "48 MP", batteryMah: 5100 } },
  { id: "P203", name: "Redmi Note 14 Pro (8/256 GB)", brand: "Xiaomi", category: "smartphones", price: 24999, rating: 4.2, inStock: true, warrantyMonths: 12, specs: { display: "6.67-inch AMOLED 120Hz", camera: "50 MP", batteryMah: 5500 } },
  { id: "P300", name: "Apple MacBook Air M3 13-inch (8/256 GB)", brand: "Apple", category: "laptops", price: 99900, rating: 4.8, inStock: true, warrantyMonths: 12, specs: { cpu: "Apple M3", ramGb: 8, storageGb: 256, weightKg: 1.24 } },
  { id: "P301", name: "Dell Inspiron 14 (i5, 16/512 GB)", brand: "Dell", category: "laptops", price: 62990, rating: 4.3, inStock: true, warrantyMonths: 12, specs: { cpu: "Intel Core i5-1335U", ramGb: 16, storageGb: 512, weightKg: 1.54 } },
  { id: "P302", name: "Lenovo IdeaPad Slim 5 (Ryzen 7, 16/512 GB)", brand: "Lenovo", category: "laptops", price: 58990, rating: 4.4, inStock: true, warrantyMonths: 24, specs: { cpu: "AMD Ryzen 7 7730U", ramGb: 16, storageGb: 512, weightKg: 1.46 } },
  { id: "P400", name: "Apple Watch SE (2nd gen, 40 mm)", brand: "Apple", category: "smartwatches", price: 24900, rating: 4.5, inStock: true, warrantyMonths: 12, specs: { gps: true, batteryHours: 18 } },
  { id: "P401", name: "Samsung Galaxy Watch 7 (40 mm)", brand: "Samsung", category: "smartwatches", price: 29999, rating: 4.3, inStock: false, warrantyMonths: 12, specs: { gps: true, batteryHours: 40 } },
  { id: "P402", name: "Amazfit GTR 4", brand: "Amazfit", category: "smartwatches", price: 12999, rating: 4.1, inStock: true, warrantyMonths: 12, specs: { gps: true, batteryHours: 336 } },
];

export const CATEGORIES = [...new Set(catalog.map((p) => p.category))];
