import { ArrowUpRight, Compass, Leaf, SunMedium } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

const values = [
    { icon: SunMedium, label: 'Production', note: 'What your system is generating' },
    { icon: Compass, label: 'Performance', note: 'How your installation is doing' },
    { icon: Leaf, label: 'Perspective', note: 'What your energy story means' },
];

export default function About() {
    return (
        <section id="about" aria-labelledby="about-heading" tabIndex="-1" className="bg-white py-24 md:py-32">
            <div className="section-wrap grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
                <Reveal>
                    <SectionHeading
                        id="about-heading"
                        eyebrow="A clearer connection to your energy"
                        title="Smarter Solar Monitoring. Better Energy Decisions."
                        description="SolarPulse brings solar production information into a thoughtful, easy-to-understand experience. Whether you manage a home installation or a commercial site, you can spend less time piecing information together and more time understanding how your system performs."
                    />
                    <motion.a whileHover={{ x: 3 }} href="#features" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-dark-green">
                        Discover the platform <ArrowUpRight aria-hidden="true" className="size-4 text-primary" />
                    </motion.a>
                </Reveal>

                <Reveal delay={0.12}>
                    <div className="relative overflow-hidden rounded-[2rem] bg-light-green p-7 md:p-10">
                        <div aria-hidden="true" className="absolute -right-16 -top-20 size-64 rounded-full bg-white/70 blur-2xl" />
                        <div className="relative flex items-start justify-between gap-6">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Energy, understood</p>
                                <h3 className="mt-3 max-w-xs text-2xl font-semibold leading-tight tracking-[-0.045em] text-dark-green md:text-3xl">Everything in its right place.</h3>
                            </div>
                            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-dark-green text-lime-200">
                                <SunMedium aria-hidden="true" className="size-6" />
                            </span>
                        </div>
                        <div className="relative mt-9 overflow-hidden rounded-2xl border border-white/80 bg-white/85 p-5 shadow-[0_18px_48px_rgba(16,59,42,0.06)] md:p-6">
                            {values.map(({ icon: Icon, label, note }, index) => (
                                <div key={label} className={`flex items-center gap-4 py-4 ${index < values.length - 1 ? 'border-b border-dark-green/8' : ''}`}>
                                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-light-green text-primary">
                                        <Icon aria-hidden="true" className="size-5" strokeWidth={1.7} />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <strong className="block text-sm font-semibold text-dark-green">{label}</strong>
                                        <span className="mt-1 block text-xs text-muted">{note}</span>
                                    </span>
                                    <span aria-hidden="true" className="size-2 rounded-full bg-primary/70" />
                                </div>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
