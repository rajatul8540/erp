import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Check, Leaf } from 'lucide-react';
import { solarImages, solarImageSrcSets } from '../../../assets/solarImages.js';
import Button from './Button.jsx';
import useParallax from '../hooks/useParallax.js';

const headline = 'The Future of Solar Energy Starts Here.';

export default function Hero({ reducedMotion }) {
    const [imageFailed, setImageFailed] = useState(false);
    const sectionRef = useParallax(reducedMotion);
    const words = headline.split(' ');

    return (
        <section
            id="home"
            ref={sectionRef}
            tabIndex="-1"
            aria-labelledby="hero-heading"
            className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_5%_18%,rgba(212,240,220,0.7),transparent_32%),linear-gradient(180deg,#fbfdfb_0%,#f0f8f3_100%)] pt-28 md:pt-36"
        >
            <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-28 size-80 rounded-full bg-primary/5 blur-3xl" />
            <div className="section-wrap relative grid min-h-[calc(100svh-5.5rem)] items-center gap-12 pb-16 pt-8 lg:grid-cols-[0.94fr_1.06fr] lg:gap-14 lg:pb-24 lg:pt-5">
                <div className="relative z-10 max-w-[38rem]">
                    <motion.div
                        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : 0.08 }}
                        className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/75 px-3.5 py-2 text-[11px] font-semibold tracking-[0.015em] text-dark-green shadow-sm shadow-dark-green/5"
                    >
                        <span className="grid size-5 place-items-center rounded-full bg-light-green text-primary"><Check aria-hidden="true" className="size-3" strokeWidth={2.6} /></span>
                        Solar insights, made clearer
                    </motion.div>

                    <h1 id="hero-heading" aria-label={headline} className="max-w-[11ch] text-balance font-sans text-[clamp(3.25rem,7vw,6.25rem)] font-semibold leading-[0.98] tracking-[-0.075em] text-brand-text">
                        {words.map((word, index) => (
                            <motion.span
                                key={`${word}-${index}`}
                                aria-hidden="true"
                                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: reducedMotion ? 0 : 0.62, delay: reducedMotion ? 0 : 0.13 + index * 0.055, ease: [0.22, 1, 0.36, 1] }}
                                className={`mr-[0.22em] inline-block ${word === 'Solar' ? 'text-primary' : ''}`}
                            >
                                {word}
                            </motion.span>
                        ))}
                    </h1>

                    <motion.p
                        initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : 0.58 }}
                        className="mt-7 max-w-[31rem] text-[15px] leading-7 text-muted md:text-[17px] md:leading-8"
                    >
                        Monitor, understand, and optimize your solar energy production with intelligent real-time insights.
                    </motion.p>

                    <motion.div
                        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.72 }}
                        className="mt-8 flex flex-wrap gap-3"
                    >
                        <Button href="#features">Explore Platform</Button>
                        <Button href="#contact" variant="secondary" arrow="up-right">Book a Demo</Button>
                    </motion.div>

                    <div className="mt-10 flex items-center gap-2.5 text-xs text-muted">
                        <span className="grid size-8 place-items-center rounded-full bg-white text-primary shadow-sm" aria-hidden="true">
                            <Leaf className="size-4" />
                        </span>
                        <span>Made for a clearer connection to your energy</span>
                    </div>
                </div>

                <motion.div
                    initial={reducedMotion ? false : { opacity: 0, scale: 0.97, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.9, delay: reducedMotion ? 0 : 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="relative mx-auto w-full max-w-[46rem] lg:ml-auto"
                >
                    <div className="hero-image-fallback relative aspect-[1.12/1] overflow-hidden rounded-[2rem] shadow-[0_32px_80px_rgba(16,59,42,0.18)] md:aspect-[1.13/0.92] md:rounded-[2.5rem]">
                        {!imageFailed && (
                            <img
                                data-parallax-image
                                src={solarImages.hero}
                                srcSet={solarImageSrcSets.hero}
                                sizes="(min-width: 1024px) 52vw, 100vw"
                                alt="Sunlit rows of solar panels set in a green landscape"
                                width="1600"
                                height="1300"
                                fetchPriority="high"
                                decoding="async"
                                onError={() => setImageFailed(true)}
                                className="absolute inset-0 size-full scale-[1.08] object-cover object-center"
                            />
                        )}
                        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-dark-green/45 via-transparent to-dark-green/5" />
                        <div aria-hidden="true" className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/30" />

                        <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 md:bottom-8 md:left-8 md:right-8">
                            <div className="max-w-[15rem] rounded-2xl border border-white/50 bg-white/80 p-4 shadow-lg shadow-dark-green/10 backdrop-blur-xl md:p-5">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">Designed for clarity</p>
                                <p className="mt-1.5 text-sm font-medium leading-5 text-dark-green md:text-base">A clearer view of your solar energy.</p>
                            </div>
                            <div className="hidden max-w-[12rem] rounded-full border border-white/50 bg-white/75 px-4 py-3 text-xs font-medium text-dark-green shadow-lg shadow-dark-green/10 backdrop-blur-xl sm:block">
                                Thoughtful insights, all in one place
                            </div>
                        </div>
                    </div>
                    <div aria-hidden="true" className="absolute -right-3 -top-5 -z-10 size-28 rounded-full border border-primary/15 md:-right-7 md:-top-8 md:size-40" />
                    <div aria-hidden="true" className="absolute -bottom-7 -left-6 -z-10 h-24 w-32 rounded-[2rem] bg-primary/10 blur-2xl" />
                </motion.div>
            </div>

            <a href="#trusted" className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-muted/80 lg:flex">
                Scroll to explore <ArrowDown aria-hidden="true" className="size-3.5" />
            </a>
        </section>
    );
}
