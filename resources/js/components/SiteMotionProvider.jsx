import App from '../App.jsx';
import useLenis from '../pages/landing/hooks/useLenis.js';
import useReducedMotion from '../pages/landing/hooks/useReducedMotion.js';

export default function SiteMotionProvider() {
    const reducedMotion = useReducedMotion();
    const lenisRef = useLenis(reducedMotion);

    return <App lenisRef={lenisRef} reducedMotion={reducedMotion} />;
}
