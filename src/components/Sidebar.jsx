import { categoryTitles } from "../data/catalog";

const formatPrice = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const Sidebar = ({
  categories = [],
  selectedCategories = [],
  onCategoryChange,
  priceRange = [0, 1000],
  selectedPrice = [0, 1000],
  onPriceChange,
  ratings = [5, 4, 3, 2, 1],
  selectedRating,
  onRatingChange,
  sort,
  onSortChange,
  onClearFilters,
}) => {
  return (
    <aside className="rounded-2xl border border-[#eadfce] bg-[#fffdf8] p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between border-b border-[#eadfce] pb-4 dark:border-slate-800">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9b8b77] dark:text-slate-400">
            Filters
          </p>
          <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            Refine products
          </h2>
        </div>
        <button
          type="button"
          onClick={onClearFilters}
          className="text-sm font-semibold text-[#0f766e]"
        >
          Clear
        </button>
      </div>

      <div className="space-y-6 pt-5">
        <section>
          <label className="mb-2 block text-sm font-bold uppercase tracking-[0.18em] text-[#9b8b77] dark:text-slate-400">
            Sort
          </label>
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full rounded-xl border border-[#d9cbb8] bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-[#0f766e] dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            <option value="none">Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </section>

        <section>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#9b8b77] dark:text-slate-400">
            Category
          </p>
          <div className="space-y-2">
            {categories.map((category) => (
              <label
                key={category}
                className="flex items-center gap-3 rounded-xl px-2 py-2 text-sm font-medium text-slate-700 transition hover:bg-[#f7f2e8] dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => onCategoryChange(category)}
                  className="h-4 w-4 rounded border-[#d9cbb8] accent-[#0f766e]"
                />
                <span>{categoryTitles[category] || category}</span>
              </label>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#9b8b77] dark:text-slate-400">
              Price
            </p>
            <span className="text-xs font-semibold text-[#8c7b6c] dark:text-slate-400">
              {formatPrice(selectedPrice[0])} - {formatPrice(selectedPrice[1])}
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between text-xs text-[#9b8b77]">
                <span>Min</span>
                <span>{formatPrice(selectedPrice[0])}</span>
              </div>
              <input
                type="range"
                min={priceRange[0]}
                max={priceRange[1]}
                value={selectedPrice[0]}
                onChange={(e) =>
                  onPriceChange([Number(e.target.value), selectedPrice[1]])
                }
                className="range-thumb h-2 w-full cursor-pointer appearance-none rounded-full bg-[#e9ddcf] accent-[#0f766e] dark:bg-slate-700"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between text-xs text-[#9b8b77]">
                <span>Max</span>
                <span>{formatPrice(selectedPrice[1])}</span>
              </div>
              <input
                type="range"
                min={priceRange[0]}
                max={priceRange[1]}
                value={selectedPrice[1]}
                onChange={(e) =>
                  onPriceChange([selectedPrice[0], Number(e.target.value)])
                }
                className="range-thumb h-2 w-full cursor-pointer appearance-none rounded-full bg-[#e9ddcf] accent-[#0f766e] dark:bg-slate-700"
              />
            </div>
          </div>
        </section>

        <section>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#9b8b77] dark:text-slate-400">
            Rating
          </p>
          <div className="space-y-2">
            {ratings.map((rating) => (
              <button
                key={rating}
                type="button"
                onClick={() =>
                  onRatingChange(selectedRating === rating ? null : rating)
                }
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${
                  selectedRating === rating
                    ? "border-[#0f766e] bg-[#d8f2ed] text-[#0f766e] dark:bg-[#0f766e]/20"
                    : "border-[#eadfce] text-slate-700 hover:bg-[#f7f2e8] dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                }`}
              >
                <span>{rating} star & up</span>
                <svg
                  viewBox="0 0 20 20"
                  className="h-4 w-4 fill-[#c56a1b]"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 0 0 .95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 0 0-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 0 0-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 0 0-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 0 0 .95-.69l1.286-3.967Z" />
                </svg>
              </button>
            ))}
          </div>
        </section>
      </div>
    </aside>
  );
};

export default Sidebar;
