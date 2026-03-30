import React, { createContext, useContext, useMemo, useState } from "react";

const ShopContext = createContext();

const defaultProfile = {
  fullName: "",
  email: "",
  phone: "",
  alternatePhone: "",
  streetAddress: "",
  apartment: "",
  city: "",
  state: "",
  pincode: "",
  country: "India",
};

export const ShopProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("darkMode") === "true";
    }

    return false;
  });
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("isLoggedIn") === "true";
    }

    return false;
  });
  const [deliveryLocation, setDeliveryLocation] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("deliveryLocation") || "Bengaluru 560001";
    }

    return "Bengaluru 560001";
  });
  const [customerProfile, setCustomerProfile] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("customerProfile");
      return stored ? JSON.parse(stored) : defaultProfile;
    }

    return defaultProfile;
  });

  const addToCart = (product) => {
    setCart((prev) =>
      prev.includes(product.id) ? prev : [...prev, product.id]
    );
  };

  const removeFromCart = (product) => {
    setCart((prev) => prev.filter((id) => id !== product.id));
  };

  const clearCartItems = (productIds) => {
    setCart((prev) => prev.filter((id) => !productIds.includes(id)));
  };

  const inCart = (product) => cart.includes(product.id);

  const toggleWishlist = (product) => {
    setWishlist((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    );
  };

  const inWishlist = (product) => wishlist.includes(product.id);

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      localStorage.setItem("darkMode", String(!prev));
      return !prev;
    });
  };

  const login = () => {
    setIsLoggedIn(true);
    localStorage.setItem("isLoggedIn", "true");
  };

  const logout = () => {
    setIsLoggedIn(false);
    localStorage.setItem("isLoggedIn", "false");
  };

  const updateDeliveryLocation = (value) => {
    setDeliveryLocation(value);
    localStorage.setItem("deliveryLocation", value);
  };

  const saveCustomerProfile = (profile) => {
    setCustomerProfile(profile);
    setIsLoggedIn(true);
    localStorage.setItem("customerProfile", JSON.stringify(profile));
    localStorage.setItem("isLoggedIn", "true");

    const profileLocation = [profile.city, profile.pincode].filter(Boolean).join(" ");
    if (profileLocation) {
      setDeliveryLocation(profileLocation);
      localStorage.setItem("deliveryLocation", profileLocation);
    }
  };

  const value = useMemo(
    () => ({
      cart,
      addToCart,
      removeFromCart,
      clearCartItems,
      inCart,
      wishlist,
      toggleWishlist,
      inWishlist,
      darkMode,
      toggleDarkMode,
      isLoggedIn,
      login,
      logout,
      deliveryLocation,
      updateDeliveryLocation,
      customerProfile,
      saveCustomerProfile,
    }),
    [cart, wishlist, darkMode, isLoggedIn, deliveryLocation, customerProfile]
  );

  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export const useShop = () => useContext(ShopContext);
