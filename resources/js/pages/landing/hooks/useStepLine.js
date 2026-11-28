import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function useStepLine(reducedMotion) {
    const scopeRef = useRef(null);

    useLayoutEffect(() => {
        if (reducedMotion || !scopeRef.current) {
            return undefined;
        }

        let media;
        const context = gsap.context(() => {
            const line = scopeRef.current.querySelector('[data-step-line]');

            if (!line) {
                return;
            }

            media = gsap.matchMedia(scopeRef.current);

            media.add('(min-width: 768px)', () => {
                gsap.fromTo(line, { scaleX: 0 }, {
                    scaleX: 1,
                    transformOrigin: 'left center',
                    ease: 'none',
                    scrollTrigger: {
                        trigger: scopeRef.current,
                        start: 'top 72%',
                        end: 'bottom 58%',
                        scrub: true,
                    },
                });
            });

            media.add('(max-width: 767px)', () => {
                gsap.fromTo(line, { scaleY: 0 }, {
                    scaleY: 1,
                    transformOrigin: 'top center',
                    ease: 'none',
                    scrollTrigger: {
                        trigger: scopeRef.current,
                        start: 'top 72%',
                        end: 'bottom 58%',
                        scrub: true,
                    },
                });
            });
        }, scopeRef);

        return () => {
            media?.revert();
            context.revert();
        };
    }, [reducedMotion]);

    return scopeRef;
}
