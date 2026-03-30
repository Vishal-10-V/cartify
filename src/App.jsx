import { useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ProductGrid from "./components/ProductGrid";
import { ShopProvider, useShop } from "./context/ShopContext";
import { buildExpandedCatalog, categoryOrder, categoryTitles } from "./data/catalog";

const categoryVisuals = {
  all: { label: "For You", icon: "spark" },
  fashion: { label: "Fashion", icon: "fashion" },
  jewellery: { label: "Jewellery", icon: "jewellery" },
  electronics: { label: "Electronics", icon: "electronics" },
  women: { label: "Women", icon: "women" },
  men: { label: "Men", icon: "men" },
  travel: { label: "Travel", icon: "travel" },
  grocery: { label: "Grocery", icon: "grocery" },
};

const profileFields = [
  { name: "fullName", label: "Full name", type: "text" },
  { name: "email", label: "Email address", type: "email" },
  { name: "phone", label: "Phone number", type: "tel" },
  { name: "alternatePhone", label: "Alternate phone", type: "tel" },
  { name: "streetAddress", label: "Street address", type: "text" },
  { name: "apartment", label: "Apartment or landmark", type: "text" },
  { name: "city", label: "City", type: "text" },
  { name: "state", label: "State", type: "text" },
  { name: "pincode", label: "Pincode", type: "text" },
  { name: "country", label: "Country", type: "text" },
];

const requiredProfileFields = [
  "fullName",
  "email",
  "phone",
  "streetAddress",
  "city",
  "state",
  "pincode",
  "country",
];

const formatPrice = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const UtilityPanel = ({ title, open, onClose, children }) => {
  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 p-3 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-xl flex-col overflow-hidden rounded-[2rem] bg-[#fffdf8] shadow-2xl dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#eadfce] px-5 py-4 dark:border-slate-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#f3ebdf] px-3 py-2 text-sm font-semibold text-[#0f766e] dark:bg-slate-800 dark:text-slate-200"
          >
            Close
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
};

const ProductListPanel = ({
  items,
  emptyLabel,
  buttonLabel,
  onButtonClick,
  secondaryAction,
}) => {
  if (!items.length) {
    return (
      <div className="flex h-full min-h-[240px] flex-col items-center justify-center rounded-2xl bg-[#f7f2e8] p-6 text-center dark:bg-slate-800/70">
        <p className="text-lg font-bold text-slate-900 dark:text-white">
          {emptyLabel}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((product) => (
        <div
          key={product.id}
          className="flex gap-4 rounded-2xl border border-[#eadfce] p-4 dark:border-slate-800"
        >
          <img
            src={product.image}
            alt={product.title}
            className="h-20 w-20 rounded-xl bg-[#f7f2e8] object-contain p-2 dark:bg-slate-800"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9b8b77]">
              {categoryTitles[product.category] || product.category}
            </p>
            <h3 className="mt-1 text-sm font-semibold leading-6 text-slate-900 dark:text-white">
              {product.title}
            </h3>
            <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
              {formatPrice(product.price)}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onButtonClick(product)}
                className="rounded-full bg-[#0f766e] px-4 py-2 text-xs font-bold text-white"
              >
                {buttonLabel}
              </button>
              {secondaryAction ? (
                <button
                  type="button"
                  onClick={() => secondaryAction(product)}
                  className="rounded-full bg-[#f3ebdf] px-4 py-2 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  Remove
                </button>
              ) : null}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const CheckoutSummary = ({
  items,
  customerProfile,
  profileComplete,
  paymentMethod,
  paymentDetails,
  paymentErrors,
  onPaymentMethodChange,
  onPaymentFieldChange,
  onPlaceOrder,
}) => {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex gap-4 rounded-2xl border border-[#eadfce] p-4 dark:border-slate-800"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-20 w-20 rounded-xl bg-[#f7f2e8] object-contain p-2 dark:bg-slate-800"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9b8b77]">
                {categoryTitles[item.category] || item.category}
              </p>
              <h3 className="mt-1 text-sm font-semibold leading-6 text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                {formatPrice(item.price)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-[#f7f2e8] p-4 dark:bg-slate-800/70">
        <p className="text-sm font-semibold text-[#6e6255] dark:text-slate-300">
          Delivery details
        </p>
        {profileComplete ? (
          <div className="mt-3 space-y-1 text-sm text-slate-700 dark:text-slate-200">
            <p className="font-bold">{customerProfile.fullName}</p>
            <p>{customerProfile.streetAddress}</p>
            {customerProfile.apartment ? <p>{customerProfile.apartment}</p> : null}
            <p>
              {customerProfile.city}, {customerProfile.state} {customerProfile.pincode}
            </p>
            <p>{customerProfile.country}</p>
            <p>{customerProfile.phone}</p>
          </div>
        ) : (
          <p className="mt-3 text-sm font-medium text-[#9a5520] dark:text-[#fdba74]">
            Complete your customer account details before placing this order.
          </p>
        )}
      </div>

      <div className="rounded-2xl bg-[#f7f2e8] p-4 dark:bg-slate-800/70">
        <p className="text-sm font-semibold text-[#6e6255] dark:text-slate-300">
          Payment method
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            { id: "upi", label: "UPI" },
            { id: "netbanking", label: "Net Banking" },
            { id: "credit-card", label: "Credit Card" },
          ].map((method) => (
            <button
              key={method.id}
              type="button"
              onClick={() => onPaymentMethodChange(method.id)}
              className={`rounded-2xl border px-4 py-3 text-sm font-bold transition ${
                paymentMethod === method.id
                  ? "border-[#0f766e] bg-[#d8f2ed] text-[#0f766e]"
                  : "border-[#d9cbb8] bg-white text-slate-700"
              }`}
            >
              {method.label}
            </button>
          ))}
        </div>

        {paymentMethod === "upi" ? (
          <div className="mt-4">
            <input
              type="text"
              value={paymentDetails.upiId}
              onChange={(e) => onPaymentFieldChange("upiId", e.target.value)}
              placeholder="Enter UPI ID"
              className="w-full rounded-2xl border border-[#d9cbb8] px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-[#0f766e]"
            />
            {paymentErrors.upiId ? (
              <span className="mt-1 block text-xs font-semibold text-red-500">
                {paymentErrors.upiId}
              </span>
            ) : null}
          </div>
        ) : null}

        {paymentMethod === "netbanking" ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <input
                type="text"
                value={paymentDetails.bankName}
                onChange={(e) => onPaymentFieldChange("bankName", e.target.value)}
                placeholder="Bank name"
                className="w-full rounded-2xl border border-[#d9cbb8] px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-[#0f766e]"
              />
              {paymentErrors.bankName ? (
                <span className="mt-1 block text-xs font-semibold text-red-500">
                  {paymentErrors.bankName}
                </span>
              ) : null}
            </div>
            <div>
              <input
                type="text"
                value={paymentDetails.accountHolder}
                onChange={(e) =>
                  onPaymentFieldChange("accountHolder", e.target.value)
                }
                placeholder="Account holder name"
                className="w-full rounded-2xl border border-[#d9cbb8] px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-[#0f766e]"
              />
              {paymentErrors.accountHolder ? (
                <span className="mt-1 block text-xs font-semibold text-red-500">
                  {paymentErrors.accountHolder}
                </span>
              ) : null}
            </div>
          </div>
        ) : null}

        {paymentMethod === "credit-card" ? (
          <div className="mt-4 grid gap-3">
            <div>
              <input
                type="text"
                value={paymentDetails.cardName}
                onChange={(e) => onPaymentFieldChange("cardName", e.target.value)}
                placeholder="Name on card"
                className="w-full rounded-2xl border border-[#d9cbb8] px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-[#0f766e]"
              />
              {paymentErrors.cardName ? (
                <span className="mt-1 block text-xs font-semibold text-red-500">
                  {paymentErrors.cardName}
                </span>
              ) : null}
            </div>
            <div>
              <input
                type="text"
                value={paymentDetails.cardNumber}
                onChange={(e) =>
                  onPaymentFieldChange("cardNumber", e.target.value)
                }
                placeholder="Card number"
                className="w-full rounded-2xl border border-[#d9cbb8] px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-[#0f766e]"
              />
              {paymentErrors.cardNumber ? (
                <span className="mt-1 block text-xs font-semibold text-red-500">
                  {paymentErrors.cardNumber}
                </span>
              ) : null}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <input
                  type="text"
                  value={paymentDetails.expiry}
                  onChange={(e) => onPaymentFieldChange("expiry", e.target.value)}
                  placeholder="MM/YY"
                  className="w-full rounded-2xl border border-[#d9cbb8] px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-[#0f766e]"
                />
                {paymentErrors.expiry ? (
                  <span className="mt-1 block text-xs font-semibold text-red-500">
                    {paymentErrors.expiry}
                  </span>
                ) : null}
              </div>
              <div>
                <input
                  type="password"
                  value={paymentDetails.cvv}
                  onChange={(e) => onPaymentFieldChange("cvv", e.target.value)}
                  placeholder="CVV"
                  className="w-full rounded-2xl border border-[#d9cbb8] px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-[#0f766e]"
                />
                {paymentErrors.cvv ? (
                  <span className="mt-1 block text-xs font-semibold text-red-500">
                    {paymentErrors.cvv}
                  </span>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}
      </div>

      <div className="flex items-center justify-between rounded-2xl border border-[#eadfce] px-4 py-4 dark:border-slate-800">
        <span className="text-base font-semibold text-slate-700 dark:text-slate-200">
          Total amount
        </span>
        <span className="text-2xl font-black text-slate-900 dark:text-white">
          {formatPrice(total)}
        </span>
      </div>

      <button
        type="button"
        onClick={onPlaceOrder}
        disabled={!profileComplete || items.length === 0}
        className={`w-full rounded-2xl px-4 py-3 text-sm font-bold ${
          profileComplete && items.length
            ? "bg-[#0f766e] text-white"
            : "cursor-not-allowed bg-[#e7dfd4] text-[#8d8175] dark:bg-slate-800 dark:text-slate-400"
        }`}
      >
        Place order
      </button>
    </div>
  );
};

const QuickAddModal = ({ product, open, onClose, onViewCart, onBuyNow }) => {
  if (!open || !product) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/45 p-3 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-[2rem] bg-[#fffdf8] p-5 shadow-2xl dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-4">
          <img
            src={product.image}
            alt={product.title}
            className="h-24 w-24 rounded-2xl bg-[#f7f2e8] object-contain p-2 dark:bg-slate-800"
          />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-[#0f766e]">Added to cart</p>
            <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
              {product.title}
            </h3>
            <p className="mt-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              {formatPrice(product.price)}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#f3ebdf] px-4 py-3 text-sm font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            Continue
          </button>
          <button
            type="button"
            onClick={onViewCart}
            className="rounded-xl bg-[#c56a1b] px-4 py-3 text-sm font-bold text-white"
          >
            View cart
          </button>
          <button
            type="button"
            onClick={onBuyNow}
            className="rounded-xl bg-[#0f766e] px-4 py-3 text-sm font-bold text-white"
          >
            Buy now
          </button>
        </div>
      </div>
    </div>
  );
};

const validateProfile = (profile) => {
  const errors = {};

  requiredProfileFields.forEach((field) => {
    if (!profile[field]?.trim()) {
      errors[field] = "This field is required.";
    }
  });

  if (profile.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (profile.phone && !/^\d{10}$/.test(profile.phone.trim())) {
    errors.phone = "Phone number must be 10 digits.";
  }

  if (
    profile.alternatePhone &&
    profile.alternatePhone.trim() &&
    !/^\d{10}$/.test(profile.alternatePhone.trim())
  ) {
    errors.alternatePhone = "Alternate phone must be 10 digits.";
  }

  if (profile.pincode && !/^\d{6}$/.test(profile.pincode.trim())) {
    errors.pincode = "Pincode must be 6 digits.";
  }

  return errors;
};

const validatePayment = (paymentMethod, paymentDetails) => {
  const errors = {};

  if (paymentMethod === "upi") {
    if (!paymentDetails.upiId.trim() || !paymentDetails.upiId.includes("@")) {
      errors.upiId = "Enter a valid UPI ID.";
    }
  }

  if (paymentMethod === "netbanking") {
    if (!paymentDetails.bankName.trim()) {
      errors.bankName = "Enter your bank name.";
    }
    if (!paymentDetails.accountHolder.trim()) {
      errors.accountHolder = "Enter the account holder name.";
    }
  }

  if (paymentMethod === "credit-card") {
    if (!paymentDetails.cardName.trim()) {
      errors.cardName = "Enter the name on the card.";
    }
    if (!/^\d{16}$/.test(paymentDetails.cardNumber.replace(/\s+/g, ""))) {
      errors.cardNumber = "Card number must be 16 digits.";
    }
    if (!/^\d{2}\/\d{2}$/.test(paymentDetails.expiry.trim())) {
      errors.expiry = "Use MM/YY format.";
    }
    if (!/^\d{3}$/.test(paymentDetails.cvv.trim())) {
      errors.cvv = "CVV must be 3 digits.";
    }
  }

  return errors;
};

const AppContent = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedPrice, setSelectedPrice] = useState([0, 1000]);
  const [selectedRating, setSelectedRating] = useState(null);
  const [sort, setSort] = useState("none");
  const [activePanel, setActivePanel] = useState(null);
  const [locationInput, setLocationInput] = useState("");
  const [recentCartProduct, setRecentCartProduct] = useState(null);
  const [checkoutItems, setCheckoutItems] = useState([]);
  const [orderMessage, setOrderMessage] = useState("");
  const [latestOrder, setLatestOrder] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [paymentDetails, setPaymentDetails] = useState({
    upiId: "",
    bankName: "",
    accountHolder: "",
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });
  const [paymentErrors, setPaymentErrors] = useState({});

  const {
    cart,
    wishlist,
    addToCart,
    removeFromCart,
    clearCartItems,
    toggleWishlist,
    inCart,
    inWishlist,
    darkMode,
    toggleDarkMode,
    isLoggedIn,
    logout,
    deliveryLocation,
    updateDeliveryLocation,
    customerProfile,
    saveCustomerProfile,
  } = useShop();

  const [accountForm, setAccountForm] = useState(customerProfile);
  const [accountErrors, setAccountErrors] = useState({});

  useEffect(() => {
    setLoading(true);

    fetch("https://dummyjson.com/products?limit=194")
      .then((res) => res.json())
      .then((data) => {
        const expandedProducts = buildExpandedCatalog(data.products || []);
        setProducts(expandedProducts);
        if (expandedProducts.length) {
          const prices = expandedProducts.map((product) => product.price);
          const min = Math.floor(Math.min(...prices));
          const max = Math.ceil(Math.max(...prices));
          setPriceRange([min, max]);
          setSelectedPrice([min, max]);
        }
        setLoading(false);
      })
      .catch(() => {
        const expandedProducts = buildExpandedCatalog([]);
        setProducts(expandedProducts);
        if (expandedProducts.length) {
          const prices = expandedProducts.map((product) => product.price);
          const min = Math.floor(Math.min(...prices));
          const max = Math.ceil(Math.max(...prices));
          setPriceRange([min, max]);
          setSelectedPrice([min, max]);
        }
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    setLocationInput(deliveryLocation);
  }, [deliveryLocation]);

  useEffect(() => {
    setAccountForm(customerProfile);
  }, [customerProfile, activePanel]);

  const categories = useMemo(
    () =>
      categoryOrder.filter((category) =>
        products.some((product) => product.category === category)
      ),
    [products]
  );

  const categoryNavItems = useMemo(
    () => [
      { key: "all", label: "For You", icon: categoryVisuals.all.icon, value: null },
      ...categories.map((category) => ({
        key: category,
        label: categoryVisuals[category]?.label || category,
        icon: categoryVisuals[category]?.icon || "CT",
        value: category,
      })),
    ],
    [categories]
  );

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    let filtered = [...products];

    if (normalizedSearch) {
      filtered = filtered.filter((product) =>
        product.title.toLowerCase().includes(normalizedSearch)
      );
    }

    if (selectedCategories.length) {
      filtered = filtered.filter((product) =>
        selectedCategories.includes(product.category)
      );
    }

    filtered = filtered.filter(
      (product) =>
        product.price >= selectedPrice[0] && product.price <= selectedPrice[1]
    );

    if (selectedRating) {
      filtered = filtered.filter(
        (product) => Math.round(product.rating?.rate || 0) >= selectedRating
      );
    }

    if (sort === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      filtered.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
    }

    return filtered;
  }, [
    products,
    search,
    selectedCategories,
    selectedPrice,
    selectedRating,
    sort,
  ]);

  const heroProducts = useMemo(() => {
    if (!products.length) {
      return [];
    }

    const pool = filteredProducts.length >= 3 ? filteredProducts : products;
    return pool.slice(0, 3);
  }, [filteredProducts, products]);

  const cartProducts = useMemo(
    () => products.filter((product) => cart.includes(product.id)),
    [products, cart]
  );

  const wishlistProducts = useMemo(
    () => products.filter((product) => wishlist.includes(product.id)),
    [products, wishlist]
  );

  const profileComplete = requiredProfileFields.every(
    (field) => customerProfile[field]?.trim()
  );

  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
  };

  const handleCategoryQuickSelect = (category) => {
    if (!category) {
      setSelectedCategories([]);
      return;
    }

    setSelectedCategories([category]);
  };

  const handlePriceChange = (range) => {
    if (range[0] > range[1]) {
      return;
    }

    setSelectedPrice(range);
  };

  const handleClearFilters = () => {
    setSearch("");
    setSelectedCategories([]);
    setSelectedPrice(priceRange);
    setSelectedRating(null);
    setSort("none");
  };

  const handleTopLink = (key) => {
    if (key === "cartify") {
      handleClearFilters();
      return;
    }

    if (key === "travel" || key === "grocery") {
      setSelectedCategories([key]);
    }
  };

  const handleSaveLocation = () => {
    if (!locationInput.trim()) {
      return;
    }

    updateDeliveryLocation(locationInput.trim());
    setActivePanel(null);
  };

  const handleAccountInput = (field, value) => {
    setAccountForm((prev) => ({
      ...prev,
      [field]: value,
    }));
    setAccountErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  const handlePaymentMethodChange = (method) => {
    setPaymentMethod(method);
    setPaymentErrors({});
  };

  const handlePaymentFieldChange = (field, value) => {
    setPaymentDetails((prev) => ({
      ...prev,
      [field]: value,
    }));
    setPaymentErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  const handleSaveProfile = () => {
    const errors = validateProfile(accountForm);
    setAccountErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    saveCustomerProfile(accountForm);
    setActivePanel(null);
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    setRecentCartProduct(product);
    setOrderMessage("");
  };

  const openCheckout = (items) => {
    setCheckoutItems(items);
    setActivePanel("checkout");
    setRecentCartProduct(null);
    setOrderMessage("");
    setLatestOrder(null);
    setPaymentMethod("upi");
    setPaymentDetails({
      upiId: "",
      bankName: "",
      accountHolder: "",
      cardName: "",
      cardNumber: "",
      expiry: "",
      cvv: "",
    });
    setPaymentErrors({});
  };

  const handleBuyNow = (product) => {
    addToCart(product);
    openCheckout([product]);
  };

  const handlePlaceOrder = () => {
    const errors = validatePayment(paymentMethod, paymentDetails);
    setPaymentErrors(errors);

    if (!profileComplete || !checkoutItems.length || Object.keys(errors).length) {
      return;
    }

    clearCartItems(checkoutItems.map((item) => item.id));
    const orderId = `CTY${Date.now().toString().slice(-8)}`;
    const trackingId = `TRK${Math.floor(100000 + Math.random() * 900000)}`;
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 4);

    setLatestOrder({
      orderId,
      trackingId,
      courier: "Cartify Express",
      paymentMethod,
      eta: deliveryDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      items: checkoutItems,
      statusSteps: [
        { label: "Order confirmed", detail: "Your order was created successfully." },
        { label: "Payment confirmed", detail: "Payment was verified and recorded." },
        { label: "Packed", detail: "Your items are being packed at the warehouse." },
        { label: "Shipped", detail: "Shipment will move to the courier hub soon." },
        { label: "Out for delivery", detail: "Final delivery update will appear here." },
      ],
    });
    setOrderMessage(
      `Order placed successfully for ${checkoutItems.length} product${checkoutItems.length > 1 ? "s" : ""}.`
    );
    setCheckoutItems([]);
  };

  return (
    <div className="min-h-screen bg-[#f6f1ea] text-slate-900 transition-colors duration-300 dark:bg-[#101313] dark:text-slate-100">
      <Navbar
        brandName="Cartify"
        searchValue={search}
        onSearchChange={(e) => setSearch(e.target.value)}
        cartCount={cart.length}
        wishlistCount={wishlist.length}
        onToggleDarkMode={toggleDarkMode}
        darkMode={darkMode}
        categoryItems={categoryNavItems}
        activeCategories={selectedCategories}
        onCategorySelect={handleCategoryQuickSelect}
        onTopLinkClick={handleTopLink}
        deliveryLocation={deliveryLocation}
        isLoggedIn={isLoggedIn}
        onOpenLogin={() => setActivePanel("account")}
        onOpenWishlist={() => setActivePanel("wishlist")}
        onOpenCart={() => setActivePanel("cart")}
        onOpenLocation={() => setActivePanel("location")}
      />

      <main className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 px-3 pb-10 pt-4 sm:px-4 lg:px-6">
        <section className="grid gap-4 lg:grid-cols-[1.25fr_1.25fr_0.8fr]">
          {heroProducts.map((product, index) => {
            const cardStyles = [
              "from-[#0f766e] via-[#14b8a6] to-[#ccfbf1]",
              "from-[#f6d6b8] via-[#f3e3cf] to-[#fff7ed]",
              "from-[#f3ebe0] via-[#fffaf4] to-[#ede9e1]",
            ];

            const accentText = [
              "text-white",
              "text-slate-900",
              "text-slate-900",
            ];

            return (
              <article
                key={product.id}
                className={`overflow-hidden rounded-2xl bg-gradient-to-br ${cardStyles[index] || cardStyles[0]} shadow-sm`}
              >
                <div className="flex h-full min-h-[220px] flex-col justify-between p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className={accentText[index] || accentText[0]}>
                      <p className="text-xs font-bold uppercase tracking-[0.24em] opacity-80">
                        Cartify Select
                      </p>
                      <h2 className="mt-3 max-w-[260px] text-3xl font-black leading-tight">
                        {categoryTitles[product.category] || product.category}
                      </h2>
                      <p className="mt-3 text-lg font-semibold">
                        From {formatPrice(product.price)}
                      </p>
                      <p className="mt-2 max-w-[260px] text-sm opacity-80">
                        {product.title}
                      </p>
                    </div>

                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-36 w-36 object-contain drop-shadow-[0_18px_28px_rgba(15,23,42,0.22)]"
                    />
                  </div>

                  <div className="mt-4 inline-flex w-fit items-center rounded-full bg-white/85 px-4 py-2 text-sm font-bold text-slate-900 shadow-sm">
                    Explore now
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        <section className="rounded-2xl bg-[#fffdf8] px-4 py-4 shadow-sm dark:bg-slate-900">
          <div className="flex flex-col gap-2 border-b border-[#eadfce] pb-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Trending products
              </h2>
              <p className="text-sm text-[#8a7a67] dark:text-slate-400">
                Real travel essentials, grocery daily needs, and a proper customer profile for delivery.
              </p>
            </div>
            <div className="text-sm font-semibold text-[#6e6255] dark:text-slate-300">
              {loading ? "Loading..." : `${filteredProducts.length} items available`}
            </div>
          </div>

          <div className="mt-5 grid gap-5 xl:grid-cols-[280px_minmax(0,1fr)]">
            <div className="xl:sticky xl:top-6 xl:self-start">
              <Sidebar
                categories={categories}
                selectedCategories={selectedCategories}
                onCategoryChange={handleCategoryChange}
                priceRange={priceRange}
                selectedPrice={selectedPrice}
                onPriceChange={handlePriceChange}
                ratings={[5, 4, 3, 2, 1]}
                selectedRating={selectedRating}
                onRatingChange={setSelectedRating}
                sort={sort}
                onSortChange={setSort}
                onClearFilters={handleClearFilters}
              />
            </div>

            <div className="space-y-4">
              <div className="flex flex-col gap-3 rounded-2xl bg-[#f7f2e8] p-4 sm:flex-row sm:items-center sm:justify-between dark:bg-slate-800/70">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    Active view:
                  </span>
                  <span className="rounded-full bg-[#d8f2ed] px-3 py-1 text-xs font-bold text-[#0f766e] dark:bg-[#0f766e]/20 dark:text-[#7ce0d3]">
                    {selectedCategories.length
                      ? selectedCategories
                          .map((category) => categoryTitles[category] || category)
                          .join(", ")
                      : "For You"}
                  </span>
                  <span className="rounded-full bg-[#fff0df] px-3 py-1 text-xs font-bold text-[#c56a1b] dark:bg-[#f97316]/20 dark:text-[#fdba74]">
                    {selectedRating ? `${selectedRating}+ stars` : "Any rating"}
                  </span>
                  <span className="rounded-full bg-[#e8f5e8] px-3 py-1 text-xs font-bold text-[#1f7a4e] dark:bg-emerald-500/20 dark:text-emerald-300">
                    {formatPrice(selectedPrice[0])} - {formatPrice(selectedPrice[1])}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="inline-flex items-center justify-center rounded-full border border-[#d9cbb8] bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-[#fbf7f1] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  Reset all
                </button>
              </div>

              {!profileComplete ? (
                <div className="rounded-2xl border border-[#f5c9a3] bg-[#fff4ea] px-4 py-3 text-sm font-medium text-[#9a5520] dark:border-[#f97316]/30 dark:bg-[#f97316]/10 dark:text-[#fdba74]">
                  Complete your account details before delivery so every order has the correct customer name, phone number, and address.
                </div>
              ) : null}

              <ProductGrid
                products={filteredProducts}
                loading={loading}
                inCart={(product) => inCart(product)}
                inWishlist={(product) => inWishlist(product)}
                onAddToCart={handleAddToCart}
                onBuyNow={handleBuyNow}
                onToggleWishlist={toggleWishlist}
                onProductClick={null}
              />
            </div>
          </div>
        </section>
      </main>

      <UtilityPanel
        title={isLoggedIn ? "Customer Account" : "Create Account"}
        open={activePanel === "account"}
        onClose={() => setActivePanel(null)}
      >
        <div className="space-y-5">
          <div className="rounded-2xl bg-[#f7f2e8] p-4 dark:bg-slate-800/70">
            <p className="text-sm leading-6 text-[#6e6255] dark:text-slate-300">
              Fill in the customer details below so Cartify can deliver products to the correct address.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {profileFields.map((field) => (
              <label
                key={field.name}
                className={field.name === "streetAddress" ? "md:col-span-2" : ""}
              >
                <span className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {field.label}
                </span>
                <input
                  type={field.type}
                  value={accountForm[field.name] || ""}
                  onChange={(e) => handleAccountInput(field.name, e.target.value)}
                  className={`w-full rounded-2xl border px-4 py-3 text-sm font-medium text-slate-900 outline-none transition dark:bg-slate-950 dark:text-slate-100 ${
                    accountErrors[field.name]
                      ? "border-red-400 focus:border-red-500"
                      : "border-[#d9cbb8] focus:border-[#0f766e] dark:border-slate-700"
                  }`}
                />
                {accountErrors[field.name] ? (
                  <span className="mt-1 block text-xs font-semibold text-red-500">
                    {accountErrors[field.name]}
                  </span>
                ) : null}
              </label>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleSaveProfile}
              className="rounded-full bg-[#0f766e] px-5 py-3 text-sm font-bold text-white"
            >
              Save customer details
            </button>
            {isLoggedIn ? (
              <button
                type="button"
                onClick={() => {
                  logout();
                  setActivePanel(null);
                }}
                className="rounded-full bg-[#f3ebdf] px-5 py-3 text-sm font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                Logout
              </button>
            ) : null}
          </div>
        </div>
      </UtilityPanel>

      <UtilityPanel
        title="Delivery Location"
        open={activePanel === "location"}
        onClose={() => setActivePanel(null)}
      >
        <div className="space-y-4">
          <p className="text-sm leading-6 text-[#6e6255] dark:text-slate-400">
            Update your pincode or delivery area for more accurate availability.
          </p>
          <input
            type="text"
            value={locationInput}
            onChange={(e) => setLocationInput(e.target.value)}
            className="w-full rounded-2xl border border-[#d9cbb8] px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-[#0f766e] dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            placeholder="Enter pincode or area"
          />
          <button
            type="button"
            onClick={handleSaveLocation}
            className="w-full rounded-2xl bg-[#0f766e] px-4 py-3 text-sm font-bold text-white"
          >
            Save location
          </button>
        </div>
      </UtilityPanel>

      <UtilityPanel
        title="Wishlist"
        open={activePanel === "wishlist"}
        onClose={() => setActivePanel(null)}
      >
        <ProductListPanel
          items={wishlistProducts}
          emptyLabel="Your wishlist is empty."
          buttonLabel="Move to cart"
          onButtonClick={handleAddToCart}
          secondaryAction={toggleWishlist}
        />
      </UtilityPanel>

      <UtilityPanel
        title="Cart"
        open={activePanel === "cart"}
        onClose={() => setActivePanel(null)}
      >
        <div className="space-y-5">
          {!profileComplete ? (
            <div className="rounded-2xl border border-[#f5c9a3] bg-[#fff4ea] px-4 py-3 text-sm font-medium text-[#9a5520] dark:border-[#f97316]/30 dark:bg-[#f97316]/10 dark:text-[#fdba74]">
              Complete your customer profile with delivery address before placing an order.
            </div>
          ) : (
            <div className="rounded-2xl bg-[#eef8f3] p-4 text-sm font-medium text-[#136146] dark:bg-emerald-500/10 dark:text-emerald-300">
              Delivery ready for {customerProfile.fullName} at {customerProfile.streetAddress}, {customerProfile.city}, {customerProfile.state} {customerProfile.pincode}.
            </div>
          )}

          <ProductListPanel
            items={cartProducts}
            emptyLabel="Your cart is empty."
            buttonLabel="Buy this"
            onButtonClick={(product) => openCheckout([product])}
            secondaryAction={removeFromCart}
          />
          {cartProducts.length ? (
            <button
              type="button"
              onClick={() => openCheckout(cartProducts)}
              className="w-full rounded-2xl bg-[#0f766e] px-4 py-3 text-sm font-bold text-white"
            >
              Proceed to buy all cart items
            </button>
          ) : null}
        </div>
      </UtilityPanel>

      <UtilityPanel
        title="Checkout"
        open={activePanel === "checkout"}
        onClose={() => setActivePanel(null)}
      >
        {orderMessage ? (
          <div className="space-y-4">
            <div className="rounded-2xl bg-[#eef8f3] p-5 text-sm font-medium text-[#136146] dark:bg-emerald-500/10 dark:text-emerald-300">
              {orderMessage}
            </div>
            {latestOrder ? (
              <div className="space-y-4 rounded-2xl border border-[#eadfce] p-4 dark:border-slate-800">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-[#f7f2e8] p-4 dark:bg-slate-800/70">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9b8b77]">
                      Order ID
                    </p>
                    <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                      {latestOrder.orderId}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#f7f2e8] p-4 dark:bg-slate-800/70">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9b8b77]">
                      Tracking ID
                    </p>
                    <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                      {latestOrder.trackingId}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#f7f2e8] p-4 dark:bg-slate-800/70">
                  <p className="text-sm font-semibold text-[#6e6255] dark:text-slate-300">
                    Courier: {latestOrder.courier}
                  </p>
                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
                    Payment via {latestOrder.paymentMethod}
                  </p>
                  <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                    Expected delivery by {latestOrder.eta}
                  </p>
                </div>

                <div className="space-y-3">
                  {latestOrder.statusSteps.map((step, index) => (
                    <div
                      key={step.label}
                      className="flex gap-3 rounded-2xl border border-[#eadfce] p-4 dark:border-slate-800"
                    >
                      <div className="mt-1 h-3 w-3 rounded-full bg-[#0f766e]" />
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                          {step.label}
                        </p>
                        <p className="mt-1 text-sm text-[#6e6255] dark:text-slate-400">
                          {step.detail}
                        </p>
                        {index === 0 ? (
                          <p className="mt-1 text-xs font-semibold text-[#0f766e]">
                            Current status
                          </p>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
            <button
              type="button"
              onClick={() => {
                setActivePanel(null);
                setOrderMessage("");
              }}
              className="w-full rounded-2xl bg-[#0f766e] px-4 py-3 text-sm font-bold text-white"
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <CheckoutSummary
            items={checkoutItems}
            customerProfile={customerProfile}
            profileComplete={profileComplete}
            paymentMethod={paymentMethod}
            paymentDetails={paymentDetails}
            paymentErrors={paymentErrors}
            onPaymentMethodChange={handlePaymentMethodChange}
            onPaymentFieldChange={handlePaymentFieldChange}
            onPlaceOrder={handlePlaceOrder}
          />
        )}
      </UtilityPanel>

      <QuickAddModal
        product={recentCartProduct}
        open={Boolean(recentCartProduct)}
        onClose={() => setRecentCartProduct(null)}
        onViewCart={() => {
          setRecentCartProduct(null);
          setActivePanel("cart");
        }}
        onBuyNow={() => {
          if (recentCartProduct) {
            openCheckout([recentCartProduct]);
          }
        }}
      />
    </div>
  );
};

function App() {
  return (
    <ShopProvider>
      <AppContent />
    </ShopProvider>
  );
}

export default App;
