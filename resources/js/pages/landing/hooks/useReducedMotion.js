import { useEffect, useState } from 'react';

const query = '(prefers-reduced-motion: reduce)';

export default function useReducedMotion() {
    const [reducedMotion, setReducedMotion] = useState(() => (
        typeof window !== 'undefined' && window.matchMedia(query).matches
    ));

    useEffect(() => {
        const mediaQuery = window.matchMedia(query);
        const updatePreference = (event) => setReducedMotion(event.matches);

        setReducedMotion(mediaQuery.matches);
        mediaQuery.addEventListener('change', updatePreference);

        return () => mediaQuery.removeEventListener('change', updatePreference);
    }, []);

    return reducedMotion;
}
