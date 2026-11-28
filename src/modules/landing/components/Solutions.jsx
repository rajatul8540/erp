import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { solutions } from '../data/solutions.js';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

function SolutionCard({ solution, index }) {
    const [imageFailed, setImageFailed] = useState(false);

    return (
        <Reveal delay={index * 0.1}>
            <article className="group relative isolate min-h-[27rem] overflow-hidden rounded-[2rem] bg-dark-green md:min-h-[34rem]">
                {!imageFailed && (
                    <img
                        src={solution.image}
                        srcSet={solution.imageSrcSet}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        alt={solution.alt}
                        width="1100"
                        height="900"
                        loading="lazy"
                        decoding="async"
                        onError={() => setImageFailed(true)}
                        className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    />
                )}
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0b291c]/90 via-[#0b291c]/28 to-[#0b291c]/5" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-9">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-lime-200">{solution.eyebrow}</p>
                    <h3 className="mt-3 max-w-md text-2xl font-semibold tracking-[-0.05em] md:text-[2rem]">{solution.title}</h3>
                    <p className="mt-3 max-w-md text-sm leading-6 text-white/75">{solution.description}</p>
                    <motion.a
                        whileHover={{ x: 3 }}
                        href={solution.href}
                        className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                    >
                        Explore solution <ArrowUpRight aria-hidden="true" className="size-4" />
                    </motion.a>
                </div>
                <span className="sr-only">{solution.theme} solar monitoring</span>
            </article>
        </Reveal>
    );
}

export default function Solutions() {
    return (
        <section id="solutions" aria-labelledby="solutions-heading" tabIndex="-1" className="bg-white py-24 md:py-32">
            <div className="section-wrap">
                <Reveal>
                    <SectionHeading
                        id="solutions-heading"
                        eyebrow="Solutions for every scale"
                        title="Solar monitoring that meets you where you are."
                        description="Different installations need different kinds of clarity. SolarPulse helps bring each system's production into view."
                    />
                </Reveal>
                <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2">
                    {solutions.map((solution, index) => <SolutionCard key={solution.title} solution={solution} index={index} />)}
                </div>
            </div>
        </section>
    );
}
