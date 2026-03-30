import { categoryTitles } from "../data/catalog";

const formatPrice = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const ProductCard = ({
  product,
  inCart,
  inWishlist,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  onClick,
}) => {
  const rating = product.rating?.rate || 0;
  const reviews = product.rating?.count || 0;
  const discount = product.discount
    ? product.discount
    : Math.max(5, 10 + (product.id % 6) * 4);
  const originalPrice = product.price / (1 - discount / 100);

  return (
    <article
      className="group overflow-hidden rounded-2xl border border-[#eadfce] bg-[#fffdf8] shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
      onClick={onClick}
    >
      <div className="relative border-b border-[#efe4d4] bg-[#f7f2e8] p-4 dark:border-slate-800 dark:bg-slate-950">
        <button
          type="button"
          className={`absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border text-sm shadow-sm transition ${
            inWishlist
              ? "border-[#c56a1b] bg-[#c56a1b] text-white"
              : "border-[#eadfce] bg-white text-[#8c7b6c] hover:text-[#c56a1b] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          }`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          title={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          <svg
            viewBox="0 0 24 24"
            fill={inWishlist ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-4 w-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16.5 3.75A5.25 5.25 0 0 0 12 6.222a5.25 5.25 0 0 0-4.5-2.472A5.25 5.25 0 0 0 2.25 9c0 7.125 9.75 11.25 9.75 11.25S21.75 16.125 21.75 9a5.25 5.25 0 0 0-5.25-5.25Z"
            />
          </svg>
        </button>

        <div className="mb-3 inline-flex rounded-full bg-[#0f766e] px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-white">
          {discount}% off
        </div>

        <div className="flex h-52 items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="h-44 w-full object-contain transition duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      </div>

      <div className="space-y-3 p-4">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9b8b77]">
          {categoryTitles[product.category] || product.category}
        </p>

        <h3
          className="min-h-[48px] text-sm font-semibold leading-6 text-slate-800 dark:text-slate-100"
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {product.title}
        </h3>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-[#1f7a4e] px-2 py-1 text-xs font-bold text-white">
            {rating.toFixed(1)}
            <svg viewBox="0 0 20 20" className="h-3 w-3 fill-current">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 0 0 .95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 0 0-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 0 0-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 0 0-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 0 0 .95-.69l1.286-3.967Z" />
            </svg>
          </span>
          <span className="text-xs font-medium text-[#8c7b6c] dark:text-slate-400">
            {reviews} ratings
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-slate-900 dark:text-white">
            {formatPrice(product.price)}
          </span>
          <span className="text-sm text-[#ad9f90] line-through">
            {formatPrice(originalPrice)}
          </span>
        </div>

        <p className="text-sm font-medium text-[#1f7a4e] dark:text-emerald-400">
          Delivery available
        </p>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            type="button"
            className={`flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-bold transition ${
              inCart
                ? "cursor-not-allowed bg-[#e7dfd4] text-[#8d8175] dark:bg-slate-800 dark:text-slate-400"
                : "bg-[#c56a1b] text-white hover:bg-[#ab5710]"
            }`}
            onClick={(e) => {
              e.stopPropagation();
              if (!inCart) {
                onAddToCart(product);
              }
            }}
            disabled={inCart}
          >
            {inCart ? "Added" : "Add to cart"}
          </button>

          <button
            type="button"
            className="flex w-full items-center justify-center rounded-xl border border-[#0f766e] bg-white px-4 py-3 text-sm font-bold text-[#0f766e] transition hover:bg-[#eef8f3] dark:border-[#34d399] dark:bg-slate-950 dark:text-[#86efac] dark:hover:bg-slate-800"
            onClick={(e) => {
              e.stopPropagation();
              onBuyNow(product);
            }}
          >
            Buy now
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
