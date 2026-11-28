import Hero from './components/Hero.jsx';
import TrustedBy from './components/TrustedBy.jsx';
import About from './components/About.jsx';
import Features from './components/Features.jsx';
import Solutions from './components/Solutions.jsx';
import WhySolarPulse from './components/WhySolarPulse.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Sustainability from './components/Sustainability.jsx';
import Testimonials from './components/Testimonials.jsx';
import FAQ from './components/FAQ.jsx';
import CTA from './components/CTA.jsx';
import LandingLayout from './layout/LandingLayout.jsx';

export default function LandingPage({ lenisRef, reducedMotion }) {
    return (
        <LandingLayout lenisRef={lenisRef} reducedMotion={reducedMotion}>
            <main id="main-content">
                <Hero reducedMotion={reducedMotion} />
                <TrustedBy />
                <About />
                <Features />
                <Solutions />
                <WhySolarPulse />
                <HowItWorks reducedMotion={reducedMotion} />
                <Sustainability reducedMotion={reducedMotion} />
                <Testimonials />
                <FAQ />
                <CTA />
            </main>
        </LandingLayout>
    );
}
