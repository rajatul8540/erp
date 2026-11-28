import { useCallback, useEffect, useState } from 'react';
import { fetchMenus, MENU_API_NOT_CONFIGURED } from '../services/menuService.js';

export default function useMenus() {
    const [menus, setMenus] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    const loadMenus = useCallback(async (signal) => {
        setIsLoading(true);
        setError('');

        try {
            const nextMenus = await fetchMenus({ signal });
            setMenus(nextMenus);
        } catch (requestError) {
            if (requestError.name !== 'AbortError') {
                setMenus([]);

                if (requestError.code !== MENU_API_NOT_CONFIGURED) {
                    setError(requestError.message || 'Menus could not be loaded.');
                }
            }
        } finally {
            if (!signal?.aborted) {
                setIsLoading(false);
            }
        }
    }, []);

    useEffect(() => {
        const controller = new AbortController();
        loadMenus(controller.signal);

        return () => controller.abort();
    }, [loadMenus]);

    const refreshMenus = useCallback(() => loadMenus(), [loadMenus]);

    return { menus, isLoading, error, refreshMenus };
}
