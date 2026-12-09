// ============================================================
// سياق المتجر (Store Context) - قلب التطبيق
// بيدير: المنيو والمناطق، السلة (مع حفظ 15 دقيقة)، المنطقة المختارة،
// حالة مفتوح/مغلق، الأوردر النشط، ونوافذ السلة والتخصيص.
// أي مكون يقدر يستخدمه عبر:  const { cart, addItem, ... } = useStore();
// ============================================================
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { storeConfig } from '../config/storeConfig';
import { categories as fbCategories, products as fbProducts, customizationGroups } from '../data/menuData';
import { fetchMenu, fetchZones } from '../services/dataService';
import { local, readJson, writeJson } from '../utils/storage';
import { getDefaultSelection, isStoreOpen, makeCartKey, selectionExtra, selectionLabels } from '../utils/helpers';

const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);

// مفاتيح التخزين في المتصفح
const CART_KEY = 'hs_cart_v1'; // السلة + وقت آخر تفاعل
const ORDER_KEY = 'hs_active_order'; // الأوردر النشط (يفضل لحد ما يتقفل)
const ZONE_KEY = 'hs_zone'; // المنطقة المختارة
const SESSION_MS = storeConfig.cartSessionMinutes * 60 * 1000;

// تحميل السلة: لو عدّت 15 دقيقة من آخر تفاعل نمسحها
function loadCart() {
  const raw = readJson(local, CART_KEY, null);
  if (!raw || Date.now() - raw.ts > SESSION_MS) {
    local.remove(CART_KEY);
    return [];
  }
  return Array.isArray(raw.items) ? raw.items : [];
}
const loadJson = (key) => readJson(local, key, null);

export function StoreProvider({ children }) {
  // ---------- المنيو والمناطق (نبدأ بالبيانات الاحتياطية فوراً ثم نحدّث من Supabase) ----------
  const [menu, setMenu] = useState({ categories: fbCategories, products: fbProducts, groups: customizationGroups });
  const [zones, setZones] = useState(storeConfig.zones);
  useEffect(() => {
    fetchMenu().then(setMenu);
    fetchZones().then(setZones);
  }, []);

  // ---------- المنطقة المختارة ----------
  const [zoneId, setZoneIdState] = useState(() => loadJson(ZONE_KEY) ?? storeConfig.zones[0].id);
  const setZoneId = (id) => {
    setZoneIdState(id);
    writeJson(local, ZONE_KEY, id);
  };
  const zone = zones.find((z) => String(z.id) === String(zoneId)) || zones[0] || storeConfig.zones[0]; // دايماً فيه منطقة

  // ---------- مفتوح / مغلق (يتحدث كل دقيقة) ----------
  const [storeOpen, setStoreOpen] = useState(isStoreOpen());
  useEffect(() => {
    const t = setInterval(() => setStoreOpen(isStoreOpen()), 60000);
    return () => clearInterval(t);
  }, []);

  // ---------- السلة ----------
  const [cart, setCart] = useState(loadCart);
  const lastActivity = useRef(Date.now());

  // حفظ السلة مع وقت آخر تفاعل كل ما تتغير
  useEffect(() => {
    if (cart.length === 0) {
      local.remove(CART_KEY);
      return;
    }
    lastActivity.current = Date.now();
    writeJson(local, CART_KEY, { items: cart, ts: lastActivity.current });
  }, [cart]);

  // مسح السلة تلقائياً لو عدّت 15 دقيقة بدون تفاعل
  useEffect(() => {
    const check = () => {
      if (Date.now() - lastActivity.current > SESSION_MS) setCart((c) => (c.length ? [] : c));
    };
    const t = setInterval(check, 20000);
    document.addEventListener('visibilitychange', check);
    return () => {
      clearInterval(t);
      document.removeEventListener('visibilitychange', check);
    };
  }, []);

  const [toast, setToast] = useState('');
  const toastTimer = useRef();
  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 1800);
  }, []);

  // إضافة عنصر للسلة (لو نفس المنتج بنفس الاختيارات بيزود الكمية)
  const addItem = useCallback(
    (item) => {
      setCart((prev) => {
        const found = prev.find((i) => i.key === item.key);
        if (found) return prev.map((i) => (i.key === item.key ? { ...i, qty: i.qty + item.qty } : i));
        return [...prev, item];
      });
      showToast(`تمت إضافة ${item.name} للسلة ✅`);
    },
    [showToast]
  );

  // إضافة سريعة بالاختيارات الافتراضية (من كروت الأكثر مبيعاً والمنيو)
  const quickAdd = useCallback(
    (product) => {
      const groups = product.custom ? menu.groups : [];
      const sel = getDefaultSelection(groups);
      const labels = selectionLabels(groups, sel);
      addItem({
        key: makeCartKey(product.id, labels, ''),
        productId: product.id,
        name: product.name,
        unitPrice: product.price + selectionExtra(groups, sel),
        qty: 1,
        options: labels,
        notes: '',
      });
    },
    [addItem, menu.groups]
  );

  const changeQty = (key, delta) =>
    setCart((prev) => prev.map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0));
  const removeItem = (key) => setCart((prev) => prev.filter((i) => i.key !== key));
  const clearCart = () => setCart([]);
  const replaceCart = (items) => setCart(items);

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);
  const cartSubtotal = useMemo(() => cart.reduce((s, i) => s + i.qty * i.unitPrice, 0), [cart]);

  // ---------- الأوردر النشط (محفوظ في المتصفح لحد ما يتقفل) ----------
  const [activeOrder, setActiveOrderState] = useState(() => loadJson(ORDER_KEY));
  const setActiveOrder = (o) => {
    setActiveOrderState(o);
    writeJson(local, ORDER_KEY, o);
  };
  const clearActiveOrder = () => {
    setActiveOrderState(null);
    local.remove(ORDER_KEY);
  };

  // ---------- النوافذ ----------
  const [cartOpen, setCartOpen] = useState(false);
  const [customizing, setCustomizing] = useState(null); // المنتج المفتوح في نافذة "ظبّط رغيفك"

  const value = {
    menu, zones, zone, zoneId, setZoneId,
    storeOpen,
    cart, cartCount, cartSubtotal, addItem, quickAdd, changeQty, removeItem, clearCart, replaceCart,
    activeOrder, setActiveOrder, clearActiveOrder,
    cartOpen, openCart: () => setCartOpen(true), closeCart: () => setCartOpen(false),
    customizing, openCustomize: setCustomizing, closeCustomize: () => setCustomizing(null),
    toast, showToast,
  };
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
