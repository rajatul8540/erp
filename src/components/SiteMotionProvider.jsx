import App from '../App.jsx';
import useLenis from '../modules/landing/hooks/useLenis.js';
import useReducedMotion from '../modules/landing/hooks/useReducedMotion.js';

export default function SiteMotionProvider() {
    const reducedMotion = useReducedMotion();
    const lenisRef = useLenis(reducedMotion);

    return <App lenisRef={lenisRef} reducedMotion={reducedMotion} />;
}
