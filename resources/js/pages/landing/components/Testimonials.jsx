import { Quote } from 'lucide-react';
import { testimonials } from '../data/testimonials.js';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function Testimonials() {
    return (
        <section aria-labelledby="testimonials-heading" className="bg-soft-background py-24 md:py-32">
            <div className="section-wrap">
                <Reveal>
                    <SectionHeading
                        id="testimonials-heading"
                        eyebrow="Voices from the field"
                        title="Thoughtful feedback starts with real experience."
                        description="These sample cards show how customer stories can appear. Replace each placeholder with an approved, genuine testimonial before publishing."
                        align="center"
                    />
                </Reveal>
                <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3">
                    {testimonials.map((testimonial, index) => (
                        <Reveal key={testimonial.name} delay={index * 0.08}>
                            <figure className="flex h-full flex-col rounded-card border border-dark-green/[0.07] bg-white p-6 md:p-7">
                                <figcaption className="flex items-center justify-between">
                                    <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-primary">Sample</span>
                                    <Quote aria-hidden="true" className="size-5 text-primary/30" />
                                </figcaption>
                                <blockquote className="mt-7 flex-1 text-[15px] leading-7 text-dark-green">
                                    “{testimonial.review}”
                                </blockquote>
                                <div className="mt-7 border-t border-dark-green/8 pt-5">
                                    <p className="text-sm font-semibold text-dark-green">{testimonial.name}</p>
                                    <p className="mt-1 text-xs leading-5 text-muted">{testimonial.designation}</p>
                                </div>
                            </figure>
                        </Reveal>
                    ))}
                </div>
                <p className="mt-5 text-center text-[11px] font-medium text-muted">Sample testimonials — replace with real customer reviews.</p>
            </div>
        </section>
    );
}
