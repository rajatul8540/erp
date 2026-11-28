import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function useLenis(reducedMotion) {
    const lenisRef = useRef(null);

    useEffect(() => {
        if (reducedMotion || window.location.pathname.replace(/\/$/, '') === '/login') {
            return undefined;
        }

        const lenis = new Lenis({
            autoRaf: false,
            anchors: true,
            duration: 1.05,
            smoothWheel: true,
        });
        const updateScrollTrigger = () => ScrollTrigger.update();
        const updateLenis = (time) => lenis.raf(time * 1000);

        lenisRef.current = lenis;
        lenis.on('scroll', updateScrollTrigger);
        gsap.ticker.add(updateLenis);
        gsap.ticker.lagSmoothing(0);

        return () => {
            lenis.off('scroll', updateScrollTrigger);
            gsap.ticker.remove(updateLenis);
            gsap.ticker.lagSmoothing(500, 33);
            lenis.destroy();
            lenisRef.current = null;
        };
    }, [reducedMotion]);

    return lenisRef;
}
