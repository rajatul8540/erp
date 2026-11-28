import { solarImages, solarImageSrcSets } from '../../../assets/solarImages.js';

export const solutions = [
    {
        eyebrow: 'FOR HOMEOWNERS',
        title: 'Residential Solar Solutions',
        description: 'Understand the energy your home produces with a clear view of everyday solar performance.',
        image: solarImages.residential,
        imageSrcSet: solarImageSrcSets.residential,
        alt: 'Residential rooftop solar panels among green trees',
        href: '#contact',
        theme: 'residential',
    },
    {
        eyebrow: 'FOR ORGANIZATIONS',
        title: 'Commercial Solar Solutions',
        description: 'Bring your commercial installations into one place and make system performance easier to follow.',
        image: solarImages.commercial,
        imageSrcSet: solarImageSrcSets.commercial,
        alt: 'Rows of solar panels across a wide commercial installation',
        href: '#contact',
        theme: 'commercial',
    },
];
