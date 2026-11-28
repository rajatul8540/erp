const photo = (id, width = 1600) => (
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
);

const responsiveSet = (id) => [640, 960, 1440, 2000]
    .map((width) => `${photo(id, width)} ${width}w`)
    .join(', ');

export const solarImages = {
    hero: photo('photo-1509391366360-2e959784a276', 2000),
    residential: photo('photo-1497435334941-8c899ee9e8e9', 1100),
    commercial: photo('photo-1508514177221-188b1cf16e9d', 1100),
    sustainability: photo('photo-1509391366360-2e959784a276', 1500),
};

export const solarImageSrcSets = {
    hero: responsiveSet('photo-1509391366360-2e959784a276'),
    residential: responsiveSet('photo-1497435334941-8c899ee9e8e9'),
    commercial: responsiveSet('photo-1508514177221-188b1cf16e9d'),
    sustainability: responsiveSet('photo-1509391366360-2e959784a276'),
};
