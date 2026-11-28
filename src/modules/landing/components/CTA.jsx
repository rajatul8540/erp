import { ArrowUpRight, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from './Button.jsx';
import Reveal from './Reveal.jsx';

export default function CTA() {
    return (
        <section id="contact" aria-labelledby="cta-heading" tabIndex="-1" className="relative isolate overflow-hidden bg-dark-green py-20 md:py-28">
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_18%_0%,rgba(22,167,101,0.22),transparent_38%),radial-gradient(ellipse_at_90%_100%,rgba(201,244,125,0.12),transparent_36%)]" />
            <div aria-hidden="true" className="absolute -right-16 -top-36 -z-10 size-[28rem] rounded-full border border-white/10" />
            <div aria-hidden="true" className="absolute -right-5 -top-24 -z-10 size-[20rem] rounded-full border border-white/10" />
            <div className="section-wrap">
                <Reveal>
                    <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
                        <span className="grid size-12 place-items-center rounded-full border border-white/20 bg-white/10 text-lime-200">
                            <Sun aria-hidden="true" className="size-6" />
                        </span>
                        <h2 id="cta-heading" className="mt-7 text-balance font-sans text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.065em] text-white">
                            Your Solar Energy. Smarter Than Ever.
                        </h2>
                        <p className="mt-5 max-w-xl text-sm leading-7 text-white/70 md:text-base">
                            Take control of your solar performance with SolarPulse.
                        </p>
                        <div className="mt-8 flex flex-wrap justify-center gap-3">
                            <Button href="mailto:hello@solarpulse.example" variant="light" arrow="up-right">Get Started</Button>
                            <Button href="mailto:hello@solarpulse.example" variant="outlinedLight" arrow="right">Contact Us</Button>
                        </div>
                        <motion.a whileHover={{ x: 3 }} href="#home" className="mt-10 inline-flex items-center gap-2 text-xs font-medium text-white/55 hover:text-white">
                            Back to top <ArrowUpRight aria-hidden="true" className="size-3.5" />
                        </motion.a>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
