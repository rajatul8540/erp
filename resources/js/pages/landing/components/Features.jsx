import {
    Activity,
    BellRing,
    CalendarDays,
    ChartNoAxesCombined,
    PanelsTopLeft,
    Sun,
} from 'lucide-react';
import { features } from '../data/features.js';
import Card from './Card.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

const icons = { Sun, Activity, ChartNoAxesCombined, BellRing, CalendarDays, PanelsTopLeft };
const iconTints = {
    mint: 'bg-feature-mint text-feature-mint-ink',
    lime: 'bg-feature-lime text-feature-lime-ink',
    sky: 'bg-feature-sky text-feature-sky-ink',
    peach: 'bg-feature-peach text-feature-peach-ink',
    lavender: 'bg-feature-lavender text-feature-lavender-ink',
};

export default function Features() {
    return (
        <section id="features" aria-labelledby="features-heading" tabIndex="-1" className="bg-soft-background py-24 md:py-32">
            <div className="section-wrap">
                <Reveal>
                    <SectionHeading
                        id="features-heading"
                        eyebrow="Made for better visibility"
                        title="A thoughtful toolkit for every solar day."
                        description="From a quick production check to a deeper look at performance, SolarPulse gives you useful ways to stay connected to your system."
                    />
                </Reveal>

                <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
                    {features.map((feature, index) => {
                        const Icon = icons[feature.icon];

                        return (
                            <Reveal key={feature.title} delay={(index % 3) * 0.07}>
                                <Card hover className="group h-full p-6 shadow-[var(--theme-shadow-card)] md:p-7">
                                    <span className={`grid size-12 place-items-center rounded-2xl ${iconTints[feature.tint]} transition-transform duration-300 group-hover:scale-105`}>
                                        <Icon aria-hidden="true" className="size-[22px]" strokeWidth={1.7} />
                                    </span>
                                    <h3 className="mt-7 text-lg font-semibold tracking-[-0.04em] text-dark-green">{feature.title}</h3>
                                    <p className="mt-3 max-w-sm text-sm leading-6 text-muted">{feature.description}</p>
                                    <div aria-hidden="true" className="mt-7 h-px w-10 bg-primary/35 transition-all duration-300 group-hover:w-16 group-hover:bg-primary" />
                                </Card>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
