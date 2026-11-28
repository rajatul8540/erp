import '../../../../css/public/landing.css';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

export default function LandingLayout({ children, lenisRef, reducedMotion }) {
    return (
        <>
            <a className="skip-link" href="#main-content">Skip to content</a>
            <Header lenisRef={lenisRef} reducedMotion={reducedMotion} />
            {children}
            <Footer />
        </>
    );
}
