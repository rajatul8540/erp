import LandingPage from './modules/landing/LandingPage.jsx';
import LoginPage from './modules/login/LoginPage.jsx';

export default function App({ lenisRef, reducedMotion }) {
    if (window.location.pathname.replace(/\/$/, '') === '/login') {
        return <LoginPage reducedMotion={reducedMotion} />;
    }

    return <LandingPage lenisRef={lenisRef} reducedMotion={reducedMotion} />;
}
