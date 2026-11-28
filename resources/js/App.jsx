import LandingPage from './pages/landing/LandingPage.jsx';
import LoginPage from './pages/login/LoginPage.jsx';
import AdminApp from './admin/AdminApp.jsx';

export default function App({ lenisRef, reducedMotion }) {
    const currentPath = window.location.pathname.replace(/\/$/, '') || '/';

    if (currentPath === '/login') {
        return <LoginPage reducedMotion={reducedMotion} />;
    }

    if (currentPath === '/') {
        return <LandingPage lenisRef={lenisRef} reducedMotion={reducedMotion} />;
    }

    return <AdminApp />;
}
