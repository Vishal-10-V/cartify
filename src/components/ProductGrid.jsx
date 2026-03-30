import ProductCard from "./ProductCard";

const ProductGrid = ({
  products = [],
  loading = false,
  inCart = () => false,
  inWishlist = () => false,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  onProductClick,
}) => {
  const skeletons = Array.from({ length: 8 });

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {skeletons.map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-[#eadfce] bg-[#fffdf8] shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="h-52 animate-pulse bg-[#f7f2e8] dark:bg-slate-800" />
            <div className="space-y-3 p-4">
              <div className="h-4 w-20 animate-pulse rounded-full bg-[#f7f2e8] dark:bg-slate-800" />
              <div className="h-4 w-5/6 animate-pulse rounded-full bg-[#f7f2e8] dark:bg-slate-800" />
              <div className="h-4 w-4/6 animate-pulse rounded-full bg-[#f7f2e8] dark:bg-slate-800" />
              <div className="h-10 w-full animate-pulse rounded-xl bg-[#f7f2e8] dark:bg-slate-800" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!products.length) {
    return (
      <div className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#d9cbb8] bg-[#fffdf8] p-8 text-center text-[#8c7b6c] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
        <div className="rounded-full bg-[#f3ebdf] px-4 py-3 text-sm font-black text-[#0f766e] dark:bg-slate-800 dark:text-slate-200">
          CT
        </div>
        <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
          No products found
        </h3>
        <p className="mt-2 max-w-md text-sm">
          Try changing the search, rating, category, or price range to see more results.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          inCart={inCart(product)}
          inWishlist={inWishlist(product)}
          onAddToCart={onAddToCart}
          onBuyNow={onBuyNow}
          onToggleWishlist={onToggleWishlist}
          onClick={() => onProductClick && onProductClick(product)}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
