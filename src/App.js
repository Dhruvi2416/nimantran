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
import { WeddingPage } from "./components/WeddingPage";
import { TemplatePreviewModal } from "./components/TemplatePreviewModal";
import { WEDDING_SUBCATEGORY_MAP } from "./data/weddingData";
import { triggerConfettiBurst, triggerPetalShower } from "./utils/celebrations";

function parseRoute(hash) {
  const clean = (hash || "").replace(/^#/, "");
  if (clean === "/wedding" || clean === "/wedding/all") {
    return { page: "wedding", slug: "all" };
  }
  if (clean.startsWith("/wedding/")) {
    const slug = clean.slice("/wedding/".length);
    return {
      page: "wedding",
      slug: WEDDING_SUBCATEGORY_MAP[slug] ? slug : "all",
    };
  }
  return { page: "home", section: clean };
}

function App() {
  const [route, setRoute] = useState(() =>
    parseRoute(typeof window !== "undefined" ? window.location.hash : "")
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [previewTemplate, setPreviewTemplate] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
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
      setRoute(parseRoute(window.location.hash));
      setDrawerOpen(false);
      setActiveModal(null);
      setPreviewTemplate(null);
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    if (route.page === "wedding") {
      const sub = WEDDING_SUBCATEGORY_MAP[route.slug];
      document.title = `${sub ? sub.title : "Wedding Invitations"} – Nimantran`;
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
        setPreviewTemplate(null);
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
    setPreviewTemplate(null);
    triggerPetalShower(45);
    showToast(`Preview unlocked for ${template.name} (demo)! 🎉`);
  };

  return (
    <>
      <div id="top" />
      <Header
        cartCount={cartItems.length}
        isLoggedIn={isLoggedIn}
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
        {route.page === "wedding" ? (
          <WeddingPage
            subcategorySlug={route.slug}
            cartIds={cartIds}
            onPreviewTemplate={(template) => setPreviewTemplate(template)}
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
        onClose={() => setActiveModal(null)}
        onToast={showToast}
        onLoginSuccess={() => setIsLoggedIn(true)}
      />

      <CartModal
        isOpen={activeModal === "cart"}
        items={cartItems}
        onClose={() => setActiveModal(null)}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={handleCartCheckout}
      />

      <TemplatePreviewModal
        template={previewTemplate}
        inCart={previewTemplate ? cartIds.has(previewTemplate.id) : false}
        onClose={() => setPreviewTemplate(null)}
        onAddToCart={handleAddToCart}
        onDemoPurchase={handleDemoPurchase}
      />

      <Toast message={toastMessage} />
    </>
  );
}

export default App;
