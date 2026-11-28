import { useMemo, useState } from 'react';
import { ChevronLeft, X } from 'lucide-react';
import SearchInput from './common/SearchInput.jsx';
import AdminMenuItem from './navigation/AdminMenuItem.jsx';
import { navigationFallback } from '../data/navigationFallback.js';

function filterMenus(menus, searchTerm) {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    if (!normalizedSearch) {
        return menus;
    }

    return menus.reduce((matchingMenus, menu) => {
        const matchingChildren = filterMenus(menu.children, normalizedSearch);
        const matchesName = menu.menuName.toLowerCase().includes(normalizedSearch);

        if (matchesName || matchingChildren.length > 0) {
            matchingMenus.push({ ...menu, children: matchingChildren });
        }

        return matchingMenus;
    }, []);
}

export default function Sidebar({ menus, isLoading, error, isOpen, isCollapsed, onClose, onRetry, onCollapse }) {
    const [menuSearch, setMenuSearch] = useState('');
    const navigationMenus = menus.length > 0 ? menus : navigationFallback;
    const visibleMenus = useMemo(() => filterMenus(navigationMenus, menuSearch), [navigationMenus, menuSearch]);

    return (
        <>
            <button className={`admin-sidebar__scrim ${isOpen ? 'is-visible' : ''}`} type="button" aria-label="Close navigation" onClick={onClose} />
            <aside className={`admin-sidebar ${isOpen ? 'is-open' : ''} ${isCollapsed ? 'is-collapsed' : ''}`}>
                <div className="admin-sidebar__brand">
                    <span className="admin-brand-mark" aria-hidden="true"><span /></span>
                    <span className="admin-sidebar__brand-name">{import.meta.env.VITE_APP_NAME || 'Admin Panel'}</span>
                    <button className="admin-icon-button admin-sidebar__close" type="button" aria-label="Close navigation" onClick={onClose}><X size={19} /></button>
                </div>
                <div className="admin-sidebar__caption">WORKSPACE</div>
                <div className="admin-sidebar__search"><SearchInput value={menuSearch} onChange={(event) => setMenuSearch(event.target.value)} placeholder="Type to search" /></div>
                <nav className="admin-nav" aria-label="Main navigation">
                    {isLoading && <div className="admin-nav-state" role="status">Loading navigation…</div>}
                    {!isLoading && error && (
                        <div className="admin-nav-state admin-nav-state--error" role="alert">
                            <span>{error}</span>
                            <button type="button" onClick={onRetry}>Try again</button>
                        </div>
                    )}
                    {visibleMenus.length > 0 && (
                        <ul className="admin-nav__list">
                            {visibleMenus.map((menu) => <AdminMenuItem key={menu.id} menu={menu} onNavigate={onClose} />)}
                        </ul>
                    )}
                    {!isLoading && visibleMenus.length === 0 && <div className="admin-nav-state">No matching menu items.</div>}
                </nav>
                <div className="admin-sidebar__bottom">
                    <button className="admin-collapse-button" type="button" onClick={onCollapse} aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
                        <ChevronLeft size={17} />
                        <span>Collapse menu</span>
                    </button>
                </div>
            </aside>
        </>
    );
}
