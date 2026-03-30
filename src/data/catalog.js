const sourceToCategory = {
  beauty: "fashion",
  fragrances: "fashion",
  "mens-shirts": "men",
  "mens-shoes": "men",
  "mens-watches": "men",
  "womens-dresses": "women",
  "womens-shoes": "women",
  "womens-watches": "women",
  "womens-bags": "women",
  tops: "women",
  "womens-jewellery": "jewellery",
  smartphones: "electronics",
  laptops: "electronics",
  tablets: "electronics",
  "mobile-accessories": "electronics",
  groceries: "grocery",
  "kitchen-accessories": "grocery",
  furniture: "grocery",
  "home-decoration": "grocery",
  "skin-care": "fashion",
  "sports-accessories": "travel",
  sunglasses: "travel",
  motorcycle: "travel",
  vehicle: "travel",
};

const categoryTitles = {
  men: "Men",
  women: "Women",
  fashion: "Fashion",
  jewellery: "Jewellery",
  electronics: "Electronics",
  travel: "Travel",
  grocery: "Grocery",
};

const categoryOrder = [
  "fashion",
  "jewellery",
  "electronics",
  "women",
  "men",
  "travel",
  "grocery",
];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const roundPrice = (value) => Math.round(value * 100) / 100;

const createVariant = ({
  product,
  id,
  category,
  title,
  multiplier,
  offset,
  discount,
}) => ({
  ...product,
  id,
  category,
  displayCategory: categoryTitles[category] || category,
  title,
  price: roundPrice(product.price * multiplier + offset),
  rating: {
    rate: clamp((product.rating?.rate || 4) + 0.2, 3.8, 5),
    count: (product.rating?.count || 50) + 20,
  },
  discount,
});

const buildBaseProducts = (products) =>
  products.map((product, index) => {
    const category = sourceToCategory[product.category] || "fashion";

    return {
      id: product.id,
      title: product.title,
      description: product.description,
      category,
      displayCategory: categoryTitles[category] || category,
      brand: product.brand,
      image: product.thumbnail || product.images?.[0] || "",
      images: product.images || [],
      price: roundPrice(product.price),
      rating: {
        rate: clamp(product.rating || 4, 1, 5),
        count: product.reviews?.length
          ? product.reviews.length * 34
          : 90 + (index % 9) * 23,
      },
      discount:
        product.discountPercentage != null
          ? Math.max(5, Math.round(product.discountPercentage))
          : 10 + (index % 7) * 3,
      stock: product.stock,
      sourceCategory: product.category,
    };
  });

const variantPlans = {
  fashion: { count: 18, multiplier: 0.93, offsetStep: 4, baseDiscount: 14, prefix: "Fashion Drop" },
  jewellery: { count: 12, multiplier: 0.98, offsetStep: 8, baseDiscount: 10, prefix: "Jewellery Pick" },
  electronics: { count: 16, multiplier: 0.96, offsetStep: 12, baseDiscount: 12, prefix: "Tech Deal" },
  women: { count: 16, multiplier: 0.94, offsetStep: 5, baseDiscount: 13, prefix: "Women Select" },
  men: { count: 16, multiplier: 0.94, offsetStep: 5, baseDiscount: 12, prefix: "Men Select" },
  travel: { count: 16, multiplier: 0.95, offsetStep: 6, baseDiscount: 15, prefix: "Travel Essential" },
  grocery: { count: 18, multiplier: 0.97, offsetStep: 2, baseDiscount: 8, prefix: "Daily Need" },
};

const buildVariants = (baseProducts) => {
  const nextIdRef = { current: 10000 };

  return Object.entries(variantPlans).flatMap(([category, plan]) => {
    const seeds = baseProducts.filter((product) => product.category === category);

    if (!seeds.length) {
      return [];
    }

    return Array.from({ length: plan.count }, (_, index) => {
      const seed = seeds[index % seeds.length];

      return createVariant({
        product: seed,
        id: nextIdRef.current++,
        category,
        title: `${plan.prefix} ${index + 1} - ${seed.title}`,
        multiplier: plan.multiplier,
        offset: index * plan.offsetStep,
        discount: plan.baseDiscount + (index % 6) * 3,
      });
    });
  });
};

export const buildExpandedCatalog = (products = []) => {
  if (!products.length) {
    return [];
  }

  const baseProducts = buildBaseProducts(products);
  const variants = buildVariants(baseProducts);

  return [...baseProducts, ...variants];
};

export { categoryOrder, categoryTitles };
