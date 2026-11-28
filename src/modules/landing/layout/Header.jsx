import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Sun, X } from 'lucide-react';
import { navLinks } from '../data/nav.js';
import Button from '../components/Button.jsx';

function Brand() {
    return (
        <a href="#home" className="inline-flex items-center gap-2.5 rounded-full text-dark-green" aria-label="SolarPulse home">
            <span className="grid size-9 place-items-center rounded-full bg-dark-green text-lime-200">
                <Sun aria-hidden="true" className="size-[19px]" strokeWidth={1.8} />
            </span>
            <span className="font-sans text-[17px] font-semibold tracking-[-0.055em]">SolarPulse</span>
        </a>
    );
}

export default function Header({ lenisRef, reducedMotion }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const menuButtonRef = useRef(null);
    const menuPanelRef = useRef(null);

    useEffect(() => {
        const updateScrollState = () => setIsScrolled(window.scrollY > 16);

        updateScrollState();
        window.addEventListener('scroll', updateScrollState, { passive: true });

        return () => window.removeEventListener('scroll', updateScrollState);
    }, []);

    useEffect(() => {
        if (!menuOpen) {
            return undefined;
        }

        document.body.classList.add('mobile-menu-open');
        lenisRef.current?.stop();

        const frame = window.requestAnimationFrame(() => {
            menuPanelRef.current?.querySelector('a')?.focus();
        });

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                setMenuOpen(false);
                menuButtonRef.current?.focus();
                return;
            }

            if (event.key !== 'Tab' || !menuPanelRef.current) {
                return;
            }

            const focusable = menuPanelRef.current.querySelectorAll('a[href], button:not([disabled])');
            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last?.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first?.focus();
            }
        };

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            window.cancelAnimationFrame(frame);
            document.body.classList.remove('mobile-menu-open');
            lenisRef.current?.start();
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [lenisRef, menuOpen]);

    function handleMenuLinkClick(href) {
        setMenuOpen(false);
        const section = document.querySelector(href);

        window.setTimeout(() => section?.focus({ preventScroll: true }), reducedMotion ? 0 : 220);
    }

    return (
        <header className="isolate fixed inset-x-0 top-0 z-50 border-b border-dark-green/[0.06] backdrop-blur-xl">
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-white shadow-[0_8px_30px_rgba(17,53,36,0.07)]"
                animate={{ opacity: isScrolled ? 0.96 : 0.68 }}
                transition={{ duration: reducedMotion ? 0 : 0.24 }}
            />
            <div className="section-wrap relative flex h-[76px] items-center justify-between">
                <Brand />

                <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <a key={link.href} href={link.href} className="text-[13px] font-medium text-muted transition-colors hover:text-dark-green focus-visible:rounded-sm">
                            {link.label}
                        </a>
                    ))}
                </nav>

                <div className="hidden md:block">
                    <Button href="/login" className="min-h-10 px-4 text-xs" arrow="up-right">Login</Button>
                </div>

                <button
                    ref={menuButtonRef}
                    type="button"
                    className="grid size-11 place-items-center rounded-full border border-dark-green/10 text-dark-green md:hidden"
                    aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
                </button>
            </div>

            <AnimatePresence>
                {menuOpen && (
                    <>
                        <motion.button
                            type="button"
                            aria-label="Close navigation menu"
                            className="fixed inset-0 z-40 cursor-default bg-dark-green/20 backdrop-blur-[2px] md:hidden"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: reducedMotion ? 0 : 0.18 }}
                            onClick={() => setMenuOpen(false)}
                        />
                        <motion.nav
                            ref={menuPanelRef}
                            id="mobile-navigation"
                            aria-label="Mobile navigation"
                            className="absolute inset-x-4 top-[68px] z-50 flex flex-col rounded-3xl border border-dark-green/10 bg-white p-5 shadow-[0_25px_80px_rgba(16,59,42,0.18)] md:hidden"
                            initial={reducedMotion ? false : { opacity: 0, y: -8, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -8, scale: 0.98 }}
                            transition={{ duration: reducedMotion ? 0 : 0.2, ease: 'easeOut' }}
                        >
                            <div className="mb-3 flex items-center justify-between border-b border-dark-green/10 pb-4">
                                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Explore SolarPulse</span>
                                <Sun aria-hidden="true" className="size-4 text-primary" />
                            </div>
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => handleMenuLinkClick(link.href)}
                                    className="rounded-xl px-3 py-3 text-[15px] font-medium text-dark-green hover:bg-light-green focus-visible:bg-light-green"
                                >
                                    {link.label}
                                </a>
                            ))}
                            <Button href="/login" className="mt-3 w-full" arrow="up-right">Login</Button>
                        </motion.nav>
                    </>
                )}
            </AnimatePresence>
        </header>
    );
}
