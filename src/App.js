import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Header, MobileDrawer } from "./components/Header";
import { ToranGarland } from "./components/ToranGarland";
import { HeroEnvelope } from "./components/HeroEnvelope";
import { CategoriesSection } from "./components/CategoriesSection";
import { PopularDesigns } from "./components/PopularDesigns";
import {
  FaqSection,
  FeaturesSection,
  Footer,
  FormatTabs,
  HowItWorks,
  Ribbon,
  TrustStrip,
} from "./components/InfoSections";
import { AuthModal, CartModal, IntentModal, Toast } from "./components/Modals";
import { CategoryPage } from "./components/CategoryPage";
import { TemplatePreviewModal } from "./components/TemplatePreviewModal";
import {
  CATEGORY_CATALOG,
  parseCatalogRoute,
} from "./data/celebrationCatalogData";
import { subscribeToAuthState } from "./services/firebaseAuth";
import { triggerConfettiBurst, triggerPetalShower } from "./utils/celebrations";

function App() {
  const [route, setRoute] = useState(() =>
    parseCatalogRoute(typeof window !== "undefined" ? window.location.hash : "")
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [previewState, setPreviewState] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [user, setUser] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const toastTimerRef = useRef(null);

  const cartIds = useMemo(
    () => new Set(cartItems.map((item) => item.id)),
    [cartItems]
  );

  const showToast = useCallback((message) => {
    setToastMessage(message);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage("");
    }, 2600);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseCatalogRoute(window.location.hash));
      setDrawerOpen(false);
      setActiveModal(null);
      setPreviewState(null);
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    if (route.page === "category") {
      const category = CATEGORY_CATALOG[route.categorySlug];
      const sub = category?.subcategories.find((s) => s.slug === route.subSlug);
      document.title = `${sub ? sub.title : category?.title || "Designs"} – Nimantran`;
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    document.title = "Nimantran – Digital invitations for every celebration";
    if (route.section === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (route.section && route.section !== "soon") {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(route.section);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      });
    }
  }, [route]);

  useEffect(() => {
    return subscribeToAuthState((nextUser) => {
      setUser(nextUser);
    });
  }, []);

  useEffect(() => {
    window.onPurchaseComplete = () => triggerPetalShower(45);
    return () => {
      delete window.onPurchaseComplete;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveModal(null);
        setDrawerOpen(false);
        setPreviewState(null);
      }
    };

    const handleDocumentClick = (e) => {
      const confettiTarget = e.target.closest?.(".cta, .ib.pri, .cat, .tab");
      if (confettiTarget) {
        let x = e.clientX;
        let y = e.clientY;
        if (!e.detail) {
          const rect = confettiTarget.getBoundingClientRect();
          x = rect.left + rect.width / 2;
          y = rect.top + rect.height / 2;
        }
        triggerConfettiBurst(x, y, 24, false);
      }

      const topLink = e.target.closest?.('a[href="#top"]');
      if (topLink) {
        e.preventDefault();
        setActiveModal(null);
        setDrawerOpen(false);
        if (window.location.hash && window.location.hash !== "#top") {
          window.location.hash = "#top";
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }

      const soonLink = e.target.closest?.('a[href="#soon"]');
      if (soonLink) {
        e.preventDefault();
        setActiveModal(null);
        setDrawerOpen(false);
        showToast("That page is coming next.");
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleDocumentClick);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleDocumentClick);
    };
  }, [showToast]);

  useEffect(() => {
    let timer;
    try {
      if (!sessionStorage.getItem("seen")) {
        timer = window.setTimeout(() => {
          setActiveModal((current) => {
            if (current) return current;
            sessionStorage.setItem("seen", "1");
            return "intent";
          });
        }, 6000);
      }
    } catch (e) {
      // Ignore storage access errors in restricted environments.
    }

    return () => window.clearTimeout(timer);
  }, []);

  const handleCelebrate = () => {
    triggerConfettiBurst(0, 0, 80, true);
    showToast("Mubarak ho! 🎉");
  };

  const handleAddToCart = (template) => {
    if (cartIds.has(template.id)) {
      setActiveModal("cart");
      return;
    }
    setCartItems((prev) => [...prev, template]);
    showToast(`${template.name} added to cart.`);
  };

  const handleRemoveFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCartCheckout = () => {
    setCartItems([]);
    setActiveModal(null);
    triggerPetalShower(45);
    showToast("Order placed (demo)! 🎉");
  };

  const handleDemoPurchase = (template) => {
    setPreviewState(null);
    triggerPetalShower(45);
    showToast(`Preview unlocked for ${template.name} (demo)! 🎉`);
  };

  return (
    <>
      <div id="top" />
      <Header
        cartCount={cartItems.length}
        user={user}
        onCartClick={() => {
          if (cartItems.length === 0) {
            showToast("Your cart is empty.");
          } else {
            setActiveModal("cart");
          }
        }}
        onLoginClick={() => setActiveModal("auth")}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      <ToranGarland />

      <MobileDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <main>
        {route.page === "category" ? (
          <CategoryPage
            categorySlug={route.categorySlug}
            subcategorySlug={route.subSlug}
            cartIds={cartIds}
            onPreviewTemplate={(template, category, preferredLanguage) =>
              setPreviewState({ template, category, preferredLanguage })
            }
            onAddToCart={handleAddToCart}
          />
        ) : (
          <>
            <HeroEnvelope onCelebrate={handleCelebrate} />
            <Ribbon />
            <CategoriesSection />
            <PopularDesigns />
            <HowItWorks />
            <FormatTabs />
            <FeaturesSection />
            <FaqSection />
            <TrustStrip />
          </>
        )}
      </main>

      <Footer />

      <IntentModal
        isOpen={activeModal === "intent"}
        onClose={() => setActiveModal(null)}
      />

      <AuthModal
        isOpen={activeModal === "auth"}
        user={user}
        onClose={() => setActiveModal(null)}
        onToast={showToast}
      />

      <CartModal
        isOpen={activeModal === "cart"}
        items={cartItems}
        onClose={() => setActiveModal(null)}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={handleCartCheckout}
      />

      <TemplatePreviewModal
        template={previewState?.template || null}
        categoryMeta={previewState?.category || null}
        preferredLanguage={previewState?.preferredLanguage}
        inCart={
          previewState?.template ? cartIds.has(previewState.template.id) : false
        }
        onClose={() => setPreviewState(null)}
        onAddToCart={handleAddToCart}
        onDemoPurchase={handleDemoPurchase}
      />

      <Toast message={toastMessage} />
    </>
  );
}

export default App;
