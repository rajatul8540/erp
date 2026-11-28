import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function useParallax(reducedMotion) {
    const scopeRef = useRef(null);

    useLayoutEffect(() => {
        if (reducedMotion || !scopeRef.current) {
            return undefined;
        }

        const context = gsap.context(() => {
            const image = scopeRef.current.querySelector('[data-parallax-image]');

            if (image) {
                gsap.to(image, {
                    yPercent: 12,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: scopeRef.current,
                        start: 'top top',
                        end: 'bottom top',
                        scrub: true,
                    },
                });
            }
        }, scopeRef);

        return () => context.revert();
    }, [reducedMotion]);

    return scopeRef;
}
