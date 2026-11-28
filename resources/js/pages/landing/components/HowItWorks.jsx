import { Cable, ChartNoAxesCombined, Eye } from 'lucide-react';
import { steps } from '../data/steps.js';
import useStepLine from '../hooks/useStepLine.js';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

const stepIcons = [Cable, Eye, ChartNoAxesCombined];

export default function HowItWorks({ reducedMotion }) {
    const stepsRef = useStepLine(reducedMotion);

    return (
        <section id="how-it-works" ref={stepsRef} aria-labelledby="how-heading" tabIndex="-1" className="bg-white py-24 md:py-32">
            <div className="section-wrap">
                <Reveal>
                    <SectionHeading
                        id="how-heading"
                        eyebrow="A simpler way to stay informed"
                        title="From connection to clarity."
                        description="Getting a useful view of your solar system can be a straightforward part of your energy routine."
                        align="center"
                    />
                </Reveal>

                <div className="relative mt-14 md:mt-20">
                    <div data-step-line aria-hidden="true" className="absolute bottom-10 left-[19px] top-8 w-px bg-primary/25 md:bottom-auto md:left-[16.66%] md:right-[16.66%] md:top-7 md:h-px md:w-auto" />
                    <ol className="relative grid gap-9 md:grid-cols-3 md:gap-7">
                        {steps.map((step, index) => {
                            const Icon = stepIcons[index];

                            return (
                                <Reveal key={step.number} delay={index * 0.1}>
                                    <li className="relative flex gap-5 md:block md:text-center">
                                        <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-primary/25 bg-white text-primary shadow-[0_0_0_8px_white] md:mx-auto md:size-14">
                                            <Icon aria-hidden="true" className="size-[18px] md:size-5" strokeWidth={1.7} />
                                        </span>
                                        <div className="pt-1 md:pt-6">
                                            <p className="text-[10px] font-semibold tracking-[0.17em] text-primary">STEP {step.number}</p>
                                            <h3 className="mt-2 text-lg font-semibold tracking-[-0.04em] text-dark-green">{step.title}</h3>
                                            <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-muted">{step.description}</p>
                                        </div>
                                    </li>
                                </Reveal>
                            );
                        })}
                    </ol>
                </div>
            </div>
        </section>
    );
}
