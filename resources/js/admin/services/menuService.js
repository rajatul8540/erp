import { getJson } from './apiClient.js';

const menuApiUrl = import.meta.env.VITE_MENU_API_URL;
export const MENU_API_NOT_CONFIGURED = 'MENU_API_NOT_CONFIGURED';

export async function fetchMenus({ signal } = {}) {
    if (!menuApiUrl) {
        const error = new Error('Menu API is not configured.');
        error.code = MENU_API_NOT_CONFIGURED;
        throw error;
    }

    const response = await getJson(menuApiUrl, { signal });

    if (response?.success !== true || !Array.isArray(response.data)) {
        throw new Error(response?.message || 'The menu service returned an unexpected response.');
    }

    return sortAndFilterMenus(response.data);
}

function sortAndFilterMenus(menus) {
    return menus
        .filter((menu) => menu?.isActive === true && isInternalMenuPath(menu.menuUrl))
        .map((menu) => ({
            ...menu,
            children: sortAndFilterMenus(Array.isArray(menu.children) ? menu.children : []),
        }))
        .sort((firstMenu, secondMenu) => (firstMenu.sortOrder ?? 0) - (secondMenu.sortOrder ?? 0));
}

function isInternalMenuPath(menuUrl) {
    return typeof menuUrl === 'string' && menuUrl.startsWith('/') && !menuUrl.startsWith('//');
}
