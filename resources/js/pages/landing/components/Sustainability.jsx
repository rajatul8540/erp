import { useState } from 'react';
import { ArrowUpRight, Leaf, Sun } from 'lucide-react';
import { solarImages, solarImageSrcSets } from '../../../assets/solarImages.js';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function Sustainability() {
    const [imageFailed, setImageFailed] = useState(false);

    return (
        <section aria-labelledby="sustainability-heading" tabIndex="-1" className="relative overflow-hidden bg-dark-green py-24 md:py-32">
            <div aria-hidden="true" className="absolute -left-40 top-1/3 size-[30rem] rounded-full bg-primary/10 blur-[90px]" />
            <div className="section-wrap relative grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
                <Reveal>
                    <SectionHeading
                        id="sustainability-heading"
                        eyebrow="A brighter perspective"
                        title="Powering a Cleaner, Smarter Future."
                        description="Solar energy is part of a more thoughtful relationship with the power we use. SolarPulse helps make that experience more understandable, so households and organizations can stay connected to the energy their systems produce."
                        light
                    />
                    <a href="#contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-dark-green transition-colors hover:bg-lime-100">
                        Explore a brighter future <ArrowUpRight aria-hidden="true" className="size-4" />
                    </a>
                </Reveal>

                <Reveal delay={0.12}>
                    <div className="sustainability-image relative min-h-[25rem] overflow-hidden rounded-large md:min-h-[33rem]">
                        {!imageFailed && (
                            <img
                                src={solarImages.sustainability}
                                srcSet={solarImageSrcSets.sustainability}
                                sizes="(min-width: 1024px) 50vw, 100vw"
                                alt="Solar panels looking toward a green, sunlit horizon"
                                width="1500"
                                height="1100"
                                loading="lazy"
                                decoding="async"
                                onError={() => setImageFailed(true)}
                                className="absolute inset-0 size-full object-cover object-center"
                            />
                        )}
                        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-tr from-dark-green/80 via-dark-green/15 to-transparent" />
                        <div className="absolute bottom-5 left-5 right-5 flex flex-col gap-3 sm:bottom-7 sm:left-7 sm:right-7 sm:flex-row">
                            <div className="flex flex-1 items-center gap-3 rounded-2xl border border-white/25 bg-white/15 p-4 text-white backdrop-blur-xl">
                                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-lime-200 text-dark-green"><Sun aria-hidden="true" className="size-5" /></span>
                                <span><strong className="block text-sm font-semibold">Energy with perspective</strong><span className="mt-1 block text-xs text-white/70">Know what your system is producing.</span></span>
                            </div>
                            <div className="flex items-center gap-3 rounded-2xl border border-white/25 bg-white/15 p-4 text-white backdrop-blur-xl sm:max-w-[13rem]">
                                <Leaf aria-hidden="true" className="size-5 shrink-0 text-lime-200" />
                                <span className="text-xs leading-5 text-white/85">A more connected way to understand solar.</span>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
