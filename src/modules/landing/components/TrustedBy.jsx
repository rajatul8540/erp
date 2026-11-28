import { partnerPlaceholders } from '../data/trusted.js';
import Reveal from './Reveal.jsx';

export default function TrustedBy() {
    return (
        <section id="trusted" aria-labelledby="trusted-heading" tabIndex="-1" className="border-b border-dark-green/[0.06] bg-white py-12 md:py-16">
            <div className="section-wrap">
                <Reveal>
                    <p id="trusted-heading" className="text-center text-[11px] font-medium uppercase tracking-[0.19em] text-muted">
                        Trusted by solar professionals
                    </p>
                    <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
                        {partnerPlaceholders.map((partner, index) => (
                            <div key={partner} className="flex min-h-10 items-center justify-center gap-2 text-center text-xs font-semibold tracking-[-0.02em] text-dark-green/45">
                                <span aria-hidden="true" className={`grid size-6 place-items-center rounded-md ${index % 2 ? 'bg-light-green' : 'bg-primary/10'}`}>
                                    <span className="size-2 rounded-full bg-primary/65" />
                                </span>
                                {partner}
                            </div>
                        ))}
                    </div>
                    <p className="mt-3 text-center text-[10px] text-muted/70">Generic placeholders — replace with approved partner logos.</p>
                </Reveal>
            </div>
        </section>
    );
}
