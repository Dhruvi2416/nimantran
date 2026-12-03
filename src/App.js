import React, { useCallback, useEffect, useRef, useState } from "react";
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
import { AuthModal, IntentModal, Toast } from "./components/Modals";
import { triggerConfettiBurst, triggerPetalShower } from "./utils/celebrations";

function App() {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [activeModal, setActiveModal] = useState(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [toastMessage, setToastMessage] = useState("");
    const toastTimerRef = useRef(null);

    const showToast = useCallback((message) => {
        setToastMessage(message);
        window.clearTimeout(toastTimerRef.current);
        toastTimerRef.current = window.setTimeout(() => {
            setToastMessage("");
        }, 2600);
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

    return (
        <>
            <Header
                isLoggedIn={isLoggedIn}
                onCartClick={() => showToast("Your cart is empty.")}
                onLoginClick={() => setActiveModal("auth")}
                onOpenDrawer={() => setDrawerOpen(true)}
            />

            <ToranGarland />

            <MobileDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />

            <main id="top">
                <HeroEnvelope onCelebrate={handleCelebrate} />
                <Ribbon />
                <CategoriesSection />
                <PopularDesigns />
                <HowItWorks />
                <FormatTabs />
                <FeaturesSection />
                <FaqSection />
                <TrustStrip />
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

            <Toast message={toastMessage} />
        </>
    );
}

export default App;
