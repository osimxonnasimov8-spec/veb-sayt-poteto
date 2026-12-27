import { useState } from 'react';
import {
  FiShoppingBag,
  FiPackage,
  FiSettings,
  FiUsers,
  FiKey,
  FiUploadCloud,
  FiEdit2,
  FiTrash2,
  FiPlus,
  FiX,
} from 'react-icons/fi';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';
import styles from './Admin.module.css';

const emptyForm = {
  title: '',
  price: '',
  category: '',
  image: '',
  description: '',
};

export default function Admin() {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    orders,
    updateOrderStatus,
    deleteOrder,
    settings,
    updateSettings,
  } = useStore();

  const { adminAccount, updateAdminCredentials } = useAuth();

  const [tab, setTab] = useState('orders');
  const [form, setForm] = useState(emptyForm);
  const [fileName, setFileName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [bannerForm, setBannerForm] = useState(settings);
  const [authForm, setAuthForm] = useState({
    name: adminAccount?.name || 'Admin',
    email: adminAccount?.email || 'admin@snack.uz',
    password: adminAccount?.password || 'Admin#2026!',
  });
  const [message, setMessage] = useState('');

  const users = (() => {
    try {
      const raw = localStorage.getItem('snack_shop_users');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  })();

  const totalRevenue = orders.reduce(
    (sum, order) => sum + Number(order.total || 0),
    0
  );

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, image: String(reader.result || '') }));
      setFileName(file.name);
    };
    reader.readAsDataURL(file);
  };

  const handleProductSubmit = (e) => {
    e.preventDefault();
    if (!form.image) {
      setMessage('Rasm tanlang yoki URL kiriting');
      return;
    }

    const payload = {
      title: form.title.trim(),
      price: Number(form.price) || 0,
      category: form.category.trim(),
      image: form.image,
      description: form.description.trim(),
    };

    if (editingId) {
      updateProduct(editingId, payload);
      setMessage('Mahsulot yangilandi');
    } else {
      addProduct(payload);
      setMessage('Yangi mahsulot qo‘shildi');
    }

    setForm(emptyForm);
    setFileName('');
    setEditingId(null);
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFileName('');
    setForm({
      title: item.title || '',
      price: item.price ?? '',
      category: item.category || '',
      image: item.image || '',
      description: item.description || '',
    });
    setTab('products');
  };

  const handleSaveBanner = (e) => {
    e.preventDefault();
    updateSettings(bannerForm);
    setMessage('Bosh sahifa banneri yangilandi');
  };

  const handleSaveAuth = (e) => {
    e.preventDefault();
    try {
      updateAdminCredentials(authForm);
      setMessage('Admin login va paroli muvaffaqiyatli yangilandi');
    } catch (err) {
      setMessage(err.message || 'Yangilashda xato');
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.stats}>
        <div className={styles.statCard}>
          <span>Jami buyurtmalar</span>
          <strong>{orders.length}</strong>
        </div>
        <div className={styles.statCard}>
          <span>Mahsulotlar</span>
          <strong>{products.length}</strong>
        </div>
        <div className={styles.statCard}>
          <span>Jami tushum</span>
          <strong>{totalRevenue.toLocaleString()} so‘m</strong>
        </div>
        <div className={styles.statCard}>
          <span>Foydalanuvchilar</span>
          <strong>{users.length}</strong>
        </div>
      </div>

      <div className={styles.tabs}>
        <button
          type="button"
          className={`${styles.tabBtn} ${tab === 'orders' ? styles.tabActive : ''}`}
          onClick={() => setTab('orders')}
        >
          <FiShoppingBag size={16} />
          <span>Buyurtmalar ({orders.length})</span>
        </button>
        <button
          type="button"
          className={`${styles.tabBtn} ${tab === 'products' ? styles.tabActive : ''}`}
          onClick={() => setTab('products')}
        >
          <FiPackage size={16} />
          <span>Mahsulotlar</span>
        </button>
        <button
          type="button"
          className={`${styles.tabBtn} ${tab === 'settings' ? styles.tabActive : ''}`}
          onClick={() => setTab('settings')}
        >
          <FiSettings size={16} />
          <span>Sayt sozlamalari</span>
        </button>
        <button
          type="button"
          className={`${styles.tabBtn} ${tab === 'users' ? styles.tabActive : ''}`}
          onClick={() => setTab('users')}
        >
          <FiUsers size={16} />
          <span>Foydalanuvchilar</span>
        </button>
        <button
          type="button"
          className={`${styles.tabBtn} ${tab === 'security' ? styles.tabActive : ''}`}
          onClick={() => setTab('security')}
        >
          <FiKey size={16} />
          <span>Admin login / parol</span>
        </button>
      </div>

      {message && <p className={styles.message}>{message}</p>}

      {tab === 'orders' && (
        <div className={styles.card}>
          <h2 className={styles.title}>Tushgan buyurtmalar</h2>
          {orders.length === 0 ? (
            <p>Hozircha buyurtma yo‘q.</p>
          ) : (
            <div className={styles.list}>
              {orders.map((order) => (
                <div className={styles.orderCard} key={order.id}>
                  <div className={styles.orderTop}>
                    <div>
                      <strong>{order.id}</strong> — {order.customerName} ({order.phone})
                      <div className={styles.muted}>
                        {order.address} • {order.createdAt}
                      </div>
                    </div>
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                      className={styles.select}
                    >
                      <option value="Yangi">Yangi</option>
                      <option value="Tayyorlanmoqda">Tayyorlanmoqda</option>
                      <option value="Yetkazildi">Yetkazildi</option>
                    </select>
                  </div>

                  <div className={styles.orderItems}>
                    {order.items?.map((i) => (
                      <div key={i.id}>
                        {i.title} × {i.qty} = {(i.price * i.qty).toLocaleString()} so‘m
                      </div>
                    ))}
                  </div>

                  <div className={styles.orderBottom}>
                    <strong>Jami: {Number(order.total).toLocaleString()} so‘m</strong>
                    <button
                      type="button"
                      className={styles.deleteBtn}
                      onClick={() => deleteOrder(order.id)}
                    >
                      <FiTrash2 size={14} /> O‘chirish
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'products' && (
        <>
          <div className={styles.card}>
            <h2 className={styles.title}>
              {editingId ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot qo‘shish'}
            </h2>
            <form className={styles.form} onSubmit={handleProductSubmit}>
              <input
                className={styles.input}
                placeholder="Mahsulot nomi"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
              <input
                className={styles.input}
                type="number"
                placeholder="Narxi (so‘m)"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                required
              />
              <input
                className={styles.input}
                placeholder="Kategoriya"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                required
              />
              <input
                className={styles.input}
                placeholder="Rasm URL (ixtiyoriy)"
                value={form.image.startsWith('data:') ? '' : form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
              />

              <label className={styles.uploadBox}>
                <FiUploadCloud size={20} />
                <span>{fileName || 'Kompyuterdan rasm yuklash'}</span>
                <input type="file" accept="image/*" onChange={handleFileChange} hidden />
              </label>

              {form.image && (
                <div className={styles.previewBox}>
                  <img src={form.image} alt="Preview" className={styles.previewImg} />
                </div>
              )}

              <input
                className={styles.input}
                style={{ gridColumn: '1 / -1' }}
                placeholder="Mahsulot tavsifi (foydalanuvchi bosganda ko‘rinadi)"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />

              <div className={styles.actions}>
                <button type="submit" className={styles.primaryBtn}>
                  <FiPlus size={16} />
                  <span>{editingId ? 'Saqlash' : 'Qo‘shish'}</span>
                </button>
                {editingId && (
                  <button
                    type="button"
                    className={styles.secondaryBtn}
                    onClick={() => {
                      setEditingId(null);
                      setForm(emptyForm);
                      setFileName('');
                    }}
                  >
                    <FiX size={16} />
                    <span>Bekor qilish</span>
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className={styles.card}>
            <h2 className={styles.title}>Barcha mahsulotlar ({products.length})</h2>
            <div className={styles.list}>
              {products.map((item) => (
                <div className={styles.item} key={item.id}>
                  <img className={styles.thumb} src={item.image} alt={item.title} />
                  <div className={styles.meta}>
                    <h3>{item.title}</h3>
                    <p>
                      {item.category} — {Number(item.price).toLocaleString()} so‘m
                    </p>
                  </div>
                  <div className={styles.rowActions}>
                    <button
                      type="button"
                      className={styles.primaryBtn}
                      onClick={() => handleEdit(item)}
                    >
                      <FiEdit2 size={15} />
                    </button>
                    <button
                      type="button"
                      className={styles.deleteBtn}
                      onClick={() => deleteProduct(item.id)}
                    >
                      <FiTrash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {tab === 'settings' && (
        <div className={styles.card}>
          <h2 className={styles.title}>Bosh sahifa bannerini boshqarish</h2>
          <form className={styles.form} onSubmit={handleSaveBanner}>
            <input
              className={styles.input}
              placeholder="Yuqori kichik yozuv"
              value={bannerForm.badge}
              onChange={(e) =>
                setBannerForm({ ...bannerForm, badge: e.target.value })
              }
            />
            <input
              className={styles.input}
              placeholder="Asosiy sarlavha"
              value={bannerForm.title}
              onChange={(e) =>
                setBannerForm({ ...bannerForm, title: e.target.value })
              }
            />
            <input
              className={styles.input}
              style={{ gridColumn: '1 / -1' }}
              placeholder="Taglavha"
              value={bannerForm.subtitle}
              onChange={(e) =>
                setBannerForm({ ...bannerForm, subtitle: e.target.value })
              }
            />
            <div className={styles.actions}>
              <button type="submit" className={styles.primaryBtn}>
                Saqlash
              </button>
            </div>
          </form>
        </div>
      )}

      {tab === 'users' && (
        <div className={styles.card}>
          <h2 className={styles.title}>Ro‘yxatdan o‘tgan foydalanuvchilar</h2>
          {users.length === 0 ? (
            <p>Hozircha foydalanuvchi yo‘q.</p>
          ) : (
            <div className={styles.list}>
              {users.map((u) => (
                <div className={styles.item} key={u.id}>
                  <div className={styles.meta}>
                    <h3>{u.name}</h3>
                    <p>{u.email}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'security' && (
        <div className={styles.card}>
          <h2 className={styles.title}>Admin login va parolini almashtirish</h2>
          <form className={styles.form} onSubmit={handleSaveAuth}>
            <input
              className={styles.input}
              placeholder="Admin ismi"
              value={authForm.name}
              onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
              required
            />
            <input
              className={styles.input}
              type="email"
              placeholder="Yangi admin email (login)"
              value={authForm.email}
              onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
              required
            />
            <input
              className={styles.input}
              type="text"
              placeholder="Yangi parol (kamida 6 belgi)"
              value={authForm.password}
              onChange={(e) =>
                setAuthForm({ ...authForm, password: e.target.value })
              }
              minLength={6}
              required
            />
            <div className={styles.actions}>
              <button type="submit" className={styles.primaryBtn}>
                Login va parolni saqlash
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}