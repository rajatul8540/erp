import { Check } from 'lucide-react';
import { benefits } from '../data/benefits.js';
import Button from './Button.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function WhySolarPulse() {
    return (
        <section aria-labelledby="why-heading" className="relative overflow-hidden bg-light-green py-24 md:py-32">
            <div aria-hidden="true" className="absolute -right-28 top-10 size-[27rem] rounded-full border border-primary/10" />
            <div aria-hidden="true" className="absolute -right-16 top-24 size-[20rem] rounded-full border border-primary/10" />
            <div className="section-wrap relative grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
                <Reveal>
                    <div className="lg:sticky lg:top-32">
                        <SectionHeading
                            id="why-heading"
                            eyebrow="Why SolarPulse"
                            title="Everything You Need to Make Solar Smarter."
                            description="Good energy decisions start with a clear understanding of what your system is doing. SolarPulse brings the context and tools together to help you get there."
                        />
                        <Button href="#about" variant="secondary" arrow="up-right" className="mt-8">Why it matters</Button>
                    </div>
                </Reveal>

                <div className="grid gap-3 sm:grid-cols-2">
                    {benefits.map((benefit, index) => (
                        <Reveal key={benefit.title} delay={(index % 2) * 0.09}>
                            <article className="flex h-full min-h-[13rem] flex-col rounded-[1.5rem] border border-dark-green/[0.07] bg-white/85 p-6 md:p-7">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-semibold tracking-[0.15em] text-primary">{benefit.number}</span>
                                    <span className="grid size-8 place-items-center rounded-full bg-light-green text-primary"><Check aria-hidden="true" className="size-4" /></span>
                                </div>
                                <h3 className="mt-7 text-lg font-semibold tracking-[-0.04em] text-dark-green">{benefit.title}</h3>
                                <p className="mt-2 text-sm leading-6 text-muted">{benefit.description}</p>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
