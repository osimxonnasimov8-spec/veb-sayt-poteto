import { createContext, useContext, useEffect, useState } from 'react';

const StoreContext = createContext(null);

const PRODUCTS_KEY = 'snack_shop_products';
const ORDERS_KEY = 'snack_shop_orders';
const SETTINGS_KEY = 'snack_shop_settings';

const DEFAULT_PRODUCTS = [
  {
    id: 'demo-1',
    title: 'Trufel Chips Box',
    price: 24000,
    category: 'Snacks',
    image:
      'https://images.unsplash.com/photo-1621447504864-d8686e12698c?w=600&auto=format&fit=crop',
    description: 'Qarsildoq trufel ta’mli chips',
  },
  {
    id: 'demo-2',
    title: 'Artisan Kakao Baton',
    price: 18000,
    category: 'Shirinlik',
    image:
      'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=600&auto=format&fit=crop',
    description: 'Tabiiy kakaoli shokolad baton',
  },
  {
    id: 'demo-3',
    title: 'Roasted Pistachio Mix',
    price: 42000,
    category: 'Yong‘oq',
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop',
    description: 'Qovurilgan pista va yong‘oq aralashmasi',
  },
];

const DEFAULT_SETTINGS = {
  badge: 'Yangi drop • Tezkor yetkazish',
  title: 'Kundalik kayfiyat uchun tanlangan mahsulotlar',
  subtitle: 'Qidiruv, kategoriya filtri va bir bosishda savatga qo‘shish.',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() =>
    readStorage(PRODUCTS_KEY, DEFAULT_PRODUCTS)
  );
  const [orders, setOrders] = useState(() => readStorage(ORDERS_KEY, []));
  const [settings, setSettings] = useState(() =>
    readStorage(SETTINGS_KEY, DEFAULT_SETTINGS)
  );

  useEffect(() => {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  const addProduct = (data) => {
    const newItem = { ...data, id: `prod-${Date.now()}` };
    setProducts((prev) => [newItem, ...prev]);
  };

  const updateProduct = (id, data) => {
    setProducts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...data } : item))
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  const createOrder = (orderData) => {
    const newOrder = {
      id: `ORD-${Date.now().toString().slice(-5)}`,
      status: 'Yangi',
      createdAt: new Date().toLocaleString('uz-UZ'),
      ...orderData,
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrderStatus = (id, status) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === id ? { ...order, status } : order))
    );
  };

  const deleteOrder = (id) => {
    setOrders((prev) => prev.filter((order) => order.id !== id));
  };

  const updateSettings = (next) => {
    setSettings((prev) => ({ ...prev, ...next }));
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        orders,
        createOrder,
        updateOrderStatus,
        deleteOrder,
        settings,
        updateSettings,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);