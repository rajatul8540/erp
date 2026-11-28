import { Camera, CirclePlay, Mail, Network, Sun } from 'lucide-react';
import { navLinks } from '../data/nav.js';

const socialLinks = [
    { label: 'Photo social link placeholder', icon: Camera },
    { label: 'Professional network link placeholder', icon: Network },
    { label: 'Video social link placeholder', icon: CirclePlay },
];

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[#0b2d20] text-white">
            <div className="section-wrap grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.9fr_1fr] lg:gap-10 lg:py-16">
                <div className="max-w-sm">
                    <a href="#home" className="inline-flex items-center gap-2.5 rounded-full text-white" aria-label="SolarPulse home">
                        <span className="grid size-9 place-items-center rounded-full bg-primary text-lime-100"><Sun aria-hidden="true" className="size-[19px]" /></span>
                        <span className="font-sans text-[17px] font-semibold tracking-[-0.055em]">SolarPulse</span>
                    </a>
                    <p className="mt-5 max-w-xs text-sm leading-6 text-white/60">
                        Clearer solar monitoring for people who want to understand the energy their systems produce.
                    </p>
                    <div className="mt-6 flex gap-2.5" aria-label="Social platform icon placeholders">
                        {socialLinks.map(({ label, icon: Icon }) => (
                            <span key={label} aria-label={label} title={label} className="grid size-9 place-items-center rounded-full border border-white/15 text-white/65">
                                <Icon aria-hidden="true" className="size-4" />
                            </span>
                        ))}
                    </div>
                    <p className="mt-2 text-[10px] text-white/35">Social destinations are placeholders.</p>
                </div>

                <div>
                    <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/45">Explore</h2>
                    <ul className="mt-5 space-y-3">
                        {navLinks.slice(0, 4).map((link) => (
                            <li key={link.href}><a href={link.href} className="text-sm text-white/75 transition-colors hover:text-lime-200">{link.label}</a></li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/45">Solutions</h2>
                    <ul className="mt-5 space-y-3">
                        <li><a href="#solutions" className="text-sm text-white/75 transition-colors hover:text-lime-200">Residential Solar</a></li>
                        <li><a href="#solutions" className="text-sm text-white/75 transition-colors hover:text-lime-200">Commercial Solar</a></li>
                        <li><a href="#features" className="text-sm text-white/75 transition-colors hover:text-lime-200">Platform Features</a></li>
                        <li><a href="#how-it-works" className="text-sm text-white/75 transition-colors hover:text-lime-200">How It Works</a></li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/45">Get in touch</h2>
                    <p className="mt-5 text-sm leading-6 text-white/65">Contact details are placeholders. Replace them with your team's approved information.</p>
                    <a href="mailto:hello@solarpulse.example" className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-white hover:text-lime-200">
                        <Mail aria-hidden="true" className="size-4 text-lime-200" /> hello@solarpulse.example
                    </a>
                    <p className="mt-2 text-sm text-white/65">+1 (000) 000-0000</p>
                </div>
            </div>

            <div className="border-t border-white/10">
                <div className="section-wrap flex flex-col gap-4 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
                    <p>© {currentYear} SolarPulse. All rights reserved.</p>
                    <div className="flex gap-5">
                        <a href="mailto:legal@solarpulse.example?subject=Privacy%20Policy" className="hover:text-white">Privacy Policy</a>
                        <a href="mailto:legal@solarpulse.example?subject=Terms%20and%20Conditions" className="hover:text-white">Terms &amp; Conditions</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
