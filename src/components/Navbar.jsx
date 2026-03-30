const topQuickLinks = [{ key: "cartify", label: "Cartify", icon: "brand", highlight: true }];

const actionBaseClass =
  "flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-[#f3ebdf] dark:text-slate-200 dark:hover:bg-slate-800";

const IconTile = ({ icon }) => {
  const baseClass = "h-7 w-7";

  if (icon === "brand") {
    return (
      <svg viewBox="0 0 48 48" className={baseClass} fill="none">
        <rect x="4" y="6" width="40" height="36" rx="12" fill="white" fillOpacity="0.22" />
        <path
          d="M16 18h18l-2 11a4 4 0 0 1-3.94 3.29H20.8A3.8 3.8 0 0 1 17 29.1L16 18Z"
          fill="white"
        />
        <path
          d="M14 18h3l2.1 11.2A3.6 3.6 0 0 0 22.63 32H32"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="22" cy="36" r="2.5" fill="white" />
        <circle cx="31" cy="36" r="2.5" fill="white" />
      </svg>
    );
  }

  if (icon === "spark") {
    return (
      <svg viewBox="0 0 48 48" className={baseClass} fill="none">
        <path
          d="M24 8l3.7 8.3L36 20l-8.3 3.7L24 32l-3.7-8.3L12 20l8.3-3.7L24 8Z"
          fill="#0f766e"
        />
        <circle cx="35" cy="12" r="3" fill="#c56a1b" />
      </svg>
    );
  }

  if (icon === "fashion") {
    return (
      <svg viewBox="0 0 48 48" className={baseClass} fill="none">
        <path
          d="M18 12l6 4 6-4 6 8-5 4 2 12H15l2-12-5-4 6-8Z"
          fill="#c56a1b"
        />
        <path d="M24 16v20" stroke="#fffdf8" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (icon === "jewellery") {
    return (
      <svg viewBox="0 0 48 48" className={baseClass} fill="none">
        <path
          d="M24 10l10 8-10 20L14 18l10-8Z"
          fill="#0f766e"
        />
        <path d="M24 10v28M14 18h20" stroke="#fffdf8" strokeWidth="2.5" />
      </svg>
    );
  }

  if (icon === "electronics") {
    return (
      <svg viewBox="0 0 48 48" className={baseClass} fill="none">
        <rect x="9" y="12" width="30" height="18" rx="4" fill="#0f766e" />
        <rect x="18" y="32" width="12" height="3" rx="1.5" fill="#c56a1b" />
        <rect x="15" y="35" width="18" height="3" rx="1.5" fill="#c56a1b" />
      </svg>
    );
  }

  if (icon === "women") {
    return (
      <svg viewBox="0 0 48 48" className={baseClass} fill="none">
        <circle cx="24" cy="12" r="5" fill="#c56a1b" />
        <path
          d="M17 35l5-13-6-6h16l-6 6 5 13H17Z"
          fill="#0f766e"
        />
      </svg>
    );
  }

  if (icon === "men") {
    return (
      <svg viewBox="0 0 48 48" className={baseClass} fill="none">
        <circle cx="24" cy="12" r="5" fill="#0f766e" />
        <path
          d="M17 20h14l-2 16h-10l-2-16Z"
          fill="#c56a1b"
        />
        <path d="M16 20l8 7 8-7" stroke="#fffdf8" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (icon === "travel") {
    return (
      <svg viewBox="0 0 48 48" className={baseClass} fill="none">
        <rect x="15" y="10" width="18" height="25" rx="4" fill="#0f766e" />
        <path d="M20 10a4 4 0 0 1 8 0" stroke="#0f766e" strokeWidth="2.5" />
        <rect x="19" y="18" width="10" height="8" rx="2" fill="#fffdf8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" className={baseClass} fill="none">
      <rect x="10" y="13" width="28" height="20" rx="4" fill="#0f766e" />
      <path d="M18 13a6 6 0 0 1 12 0" stroke="#0f766e" strokeWidth="2.5" />
      <circle cx="20" cy="24" r="3" fill="#c56a1b" />
      <circle cx="28" cy="24" r="3" fill="#c56a1b" />
    </svg>
  );
};

const Navbar = ({
  brandName,
  searchValue,
  onSearchChange,
  cartCount,
  wishlistCount,
  onToggleDarkMode,
  darkMode,
  categoryItems,
  activeCategories,
  onCategorySelect,
  onTopLinkClick,
  deliveryLocation,
  isLoggedIn,
  onOpenLogin,
  onOpenWishlist,
  onOpenCart,
  onOpenLocation,
}) => {
  return (
    <header className="bg-[#fffdf8] shadow-sm dark:bg-slate-950 dark:shadow-none">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-3 py-4 sm:px-4 lg:px-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            {topQuickLinks.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => onTopLinkClick(item.key)}
                className={`flex items-center gap-3 rounded-2xl px-5 py-3 text-base font-bold transition ${
                  item.highlight
                    ? "bg-[#0f766e] text-white shadow-sm"
                    : "bg-[#f3ebdf] text-slate-800 hover:bg-[#eadfce] dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15">
                  <IconTile icon={item.icon} />
                </span>
                <span>{item.highlight ? brandName : item.label}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
            <button
              type="button"
              onClick={onOpenLocation}
              className="flex items-center gap-2 rounded-2xl bg-[#f7f2e8] px-4 py-3 transition hover:bg-[#efe4d4] dark:bg-slate-900 dark:hover:bg-slate-800"
            >
              <span className="rounded-full bg-[#0f766e] px-2 py-1 text-[10px] font-black uppercase text-white">
                PIN
              </span>
              <span>{deliveryLocation} delivery details</span>
            </button>
            <button
              type="button"
              onClick={onToggleDarkMode}
              className="rounded-2xl bg-[#f3ebdf] px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-[#eadfce] dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              {darkMode ? "Light mode" : "Dark mode"}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-b border-[#eadfce] pb-4 lg:flex-row lg:items-center dark:border-slate-800">
          <label className="relative flex-1">
            <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-sm font-black text-[#0f766e]">
              FIND
            </span>
            <input
              type="text"
              value={searchValue}
              onChange={onSearchChange}
              placeholder="Search for travel, grocery, fashion, electronics and more"
              className="w-full rounded-2xl border-2 border-[#0f766e] bg-white py-4 pl-20 pr-5 text-lg text-slate-900 outline-none placeholder:text-[#9c8b7b] focus:ring-4 focus:ring-[#0f766e]/10 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
          </label>

          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className={actionBaseClass} onClick={onOpenLogin}>
              <span className="rounded-full bg-[#f3ebdf] px-2 py-1 text-xs font-black text-[#0f766e] dark:bg-slate-800 dark:text-slate-200">
                AC
              </span>
              <span>{isLoggedIn ? "Account" : "Create Account"}</span>
            </button>
            <button
              type="button"
              className={actionBaseClass}
              onClick={onOpenWishlist}
            >
              <span className="rounded-full bg-[#f3ebdf] px-2 py-1 text-xs font-black text-[#0f766e] dark:bg-slate-800 dark:text-slate-200">
                WL
              </span>
              <span>Wishlist</span>
              {wishlistCount > 0 && (
                <span className="rounded-full bg-[#b45309] px-2 py-0.5 text-xs font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button type="button" className={actionBaseClass} onClick={onOpenCart}>
              <span className="rounded-full bg-[#f3ebdf] px-2 py-1 text-xs font-black text-[#0f766e] dark:bg-slate-800 dark:text-slate-200">
                CT
              </span>
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="rounded-full bg-[#0f766e] px-2 py-0.5 text-xs font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-1">
          {categoryItems.map((item) => {
            const active = item.value
              ? activeCategories.includes(item.value)
              : activeCategories.length === 0;

            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onCategorySelect(item.value)}
                className="group min-w-[92px] flex-shrink-0"
              >
                <div className="flex flex-col items-center gap-2 text-center">
                  <div
                    className={`grid h-16 w-16 place-items-center rounded-2xl transition ${
                      active
                        ? "bg-[#d8f2ed] ring-2 ring-[#0f766e] dark:bg-[#0f766e]/20"
                        : "bg-[#f3ebdf] group-hover:bg-[#eadfce] dark:bg-slate-900 dark:group-hover:bg-slate-800"
                    }`}
                  >
                    <IconTile icon={item.icon} />
                  </div>
                  <span
                    className={`text-sm font-semibold ${
                      active
                        ? "text-[#0f766e]"
                        : "text-slate-700 dark:text-slate-200"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
