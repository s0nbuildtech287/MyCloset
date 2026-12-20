export const SUB_CATEGORIES_BY_CATEGORY: Record<string, string[]> = {
  top: ['Áo phông', 'Áo sơ mi', 'Áo hoodie', 'Áo polo', 'Áo len / Sweater'],
  outerwear: ['Áo khoác gió', 'Áo khoác denim', 'Áo khoác da', 'Blazer'],
  bottom: ['Quần dài', 'Quần jean', 'Quần ngắn / Short', 'Quần thể thao / Jogger', 'Quần tây / Kaki'],
  shoes: ['Sneaker', 'Boot', 'Dép / Sandal', 'Giày tây'],
  accessory: ['Mũ / Nón', 'Kính', 'Túi', 'Thắt lưng'],
};

export const ALL_SUB_CATEGORIES = Object.values(SUB_CATEGORIES_BY_CATEGORY).flat();
