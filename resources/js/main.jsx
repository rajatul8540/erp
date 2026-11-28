import React from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import SiteMotionProvider from './components/SiteMotionProvider.jsx';
import '../css/shared/theme.css';
import 'lenis/dist/lenis.css';

const rootElement = document.getElementById('root');

if (rootElement) {
    createRoot(rootElement).render(
        <React.StrictMode>
            <MotionConfig reducedMotion="user">
                <SiteMotionProvider />
            </MotionConfig>
        </React.StrictMode>,
    );
}
