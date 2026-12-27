import { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { user } = useAuth();
  const storageKey = `snack_shop_wishlist_${user?.email || 'guest'}`;

  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      setWishlist(raw ? JSON.parse(raw) : []);
    } catch {
      setWishlist([]);
    }
  }, [storageKey]);

  const persist = (next) => {
    setWishlist(next);
    localStorage.setItem(storageKey, JSON.stringify(next));
  };

  const toggleWishlist = (product) => {
    const exists = wishlist.some((item) => item.id === product.id);
    if (exists) {
      persist(wishlist.filter((item) => item.id !== product.id));
    } else {
      persist([product, ...wishlist]);
    }
  };

  const isWishlisted = (id) => wishlist.some((item) => item.id === id);

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        wishlistCount: wishlist.length,
        toggleWishlist,
        isWishlisted,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);