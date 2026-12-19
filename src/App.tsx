import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { OrderBagDrawer } from './components/OrderBagDrawer';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ShopPage } from './pages/ShopPage';
import { HennaProduct, OrderBagItem, PageRoute, ServicePackage } from './types';

const BAG_STORAGE_KEY = 'syeda_henna_bag_v1';

const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  services: '/services',
  gallery: '/gallery',
  shop: '/shop',
  contact: '/contact',
};

function getRouteFromPath(pathname: string): PageRoute {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (normalized === '/services') return 'services';
  if (normalized === '/gallery') return 'gallery';
  if (normalized === '/shop') return 'shop';
  if (normalized === '/contact') return 'contact';
  return 'home';
}

function loadSavedBag(): OrderBagItem[] {
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    getRouteFromPath(window.location.pathname)
  );
  const [bagItems, setBagItems] = useState<OrderBagItem[]>(loadSavedBag);
  const [bagOpen, setBagOpen] = useState(false);
  const [addedNotice, setAddedNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // ignore storage quota failures
    }
  }, [bagItems]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    const targetPath = ROUTE_PATHS[page];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (label: string) => {
    setAddedNotice(label);
    window.setTimeout(() => {
      setAddedNotice((current) => (current === label ? null : current));
    }, 3200);
  };

  const addItemToBag = (newItem: Omit<OrderBagItem, 'quantity'>) => {
    setBagItems((prev) => {
      const existing = prev.find((i) => i.key === newItem.key);
      if (existing) {
        return prev.map((i) =>
          i.key === newItem.key ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...newItem, quantity: 1 }];
    });
    showToast(`${newItem.title} added to bag`);
  };

  const handleAddService = (pkg: ServicePackage) => {
    addItemToBag({
      key: `service:${pkg.id}`,
      itemId: pkg.id,
      type: 'service',
      title: pkg.title,
      variantLabel: pkg.duration,
      unitPrice: pkg.price,
      image: pkg.image,
    });
  };

  const handleAddProduct = (product: HennaProduct, variantIndex: number) => {
    const variant = product.variants[variantIndex] || product.variants[0];
    addItemToBag({
      key: `product:${product.id}:${variant.label}`,
      itemId: product.id,
      type: 'product',
      title: product.title,
      variantLabel: variant.label,
      unitPrice: variant.price,
      image: product.image,
    });
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F9FC] text-[#3B2113]">
      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        bagCount={totalBagCount}
        onOpenBag={() => setBagOpen(true)}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onAddServiceToBag={handleAddService}
            onAddProductToBag={handleAddProduct}
          />
        )}
        {currentPage === 'services' && (
          <ServicesPage onAddServiceToBag={handleAddService} />
        )}
        {currentPage === 'gallery' && <GalleryPage />}
        {currentPage === 'shop' && (
          <ShopPage onAddProductToBag={handleAddProduct} />
        )}
        {currentPage === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigateTo} />

      <OrderBagDrawer
        isOpen={bagOpen}
        onClose={() => setBagOpen(false)}
        items={bagItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBagItems([])}
        onBrowseShop={() => navigateTo('shop')}
      />

      {/* Non-intrusive Bag Notification Toast */}
      {addedNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-40 flex items-center gap-3 rounded-xl border border-[#C4DDF0] bg-[#3B2113] px-4 py-3 text-xs font-medium text-white shadow-lg"
        >
          <span>{addedNotice}</span>
          <button
            type="button"
            onClick={() => {
              setAddedNotice(null);
              setBagOpen(true);
            }}
            className="rounded-md bg-[#0284C7] px-2.5 py-1 font-semibold text-white cursor-pointer hover:bg-[#0369A1]"
          >
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}
