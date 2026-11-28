import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../data/faq.js';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import useReducedMotion from '../hooks/useReducedMotion.js';

export default function FAQ() {
    const [openQuestion, setOpenQuestion] = useState(null);
    const reducedMotion = useReducedMotion();

    return (
        <section aria-labelledby="faq-heading" className="bg-white py-24 md:py-32">
            <div className="section-wrap grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
                <Reveal>
                    <div className="lg:sticky lg:top-32">
                        <SectionHeading
                            id="faq-heading"
                            eyebrow="Questions, answered"
                            title="A little more clarity."
                            description="A few helpful details about SolarPulse and getting started with solar monitoring."
                        />
                        <p className="mt-7 text-sm text-muted">Still curious? <a className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary" href="#contact">Talk with our team.</a></p>
                    </div>
                </Reveal>

                <div className="divide-y divide-dark-green/10 border-y border-dark-green/10">
                    {faqs.map((item, index) => {
                        const isOpen = openQuestion === index;
                        const answerId = `faq-answer-${index + 1}`;

                        return (
                            <Reveal key={item.question} delay={index * 0.035}>
                                <div className="py-1">
                                    <h3>
                                        <button
                                            type="button"
                                            aria-expanded={isOpen}
                                            aria-controls={answerId}
                                            onClick={() => setOpenQuestion(isOpen ? null : index)}
                                            className="flex w-full items-center justify-between gap-6 py-5 text-left text-[15px] font-semibold tracking-[-0.025em] text-dark-green md:py-6 md:text-base"
                                        >
                                            {item.question}
                                            <span className={`grid size-8 shrink-0 place-items-center rounded-full transition-colors ${isOpen ? 'bg-primary text-white' : 'bg-light-green text-dark-green'}`}>
                                                <ChevronDown aria-hidden="true" className={`size-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                                            </span>
                                        </button>
                                    </h3>
                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                id={answerId}
                                                key={answerId}
                                                role="region"
                                                aria-label={item.question}
                                                initial={reducedMotion ? false : { opacity: 0, y: -5 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -5 }}
                                                transition={{ duration: reducedMotion ? 0 : 0.2, ease: 'easeOut' }}
                                            >
                                                <p className="max-w-2xl pb-6 pr-12 text-sm leading-7 text-muted">{item.answer}</p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
