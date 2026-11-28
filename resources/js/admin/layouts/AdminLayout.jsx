import { useMemo, useState } from 'react';
import { AlertCircle, ChevronRight, House } from 'lucide-react';
import useMenus from '../hooks/useMenus.js';
import Footer from '../components/Footer.jsx';
import Topbar from '../components/Topbar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import { navigationFallback } from '../data/navigationFallback.js';
import '../../../css/shared/theme.css';
import '../../../css/admin/admin.css';

function findActiveMenu(menus, currentPath) {
    for (const menu of menus) {
        const normalizedUrl = (menu.menuUrl || '').replace(/\/$/, '') || '/';
        if (currentPath === normalizedUrl) {
            return menu;
        }

        const childMatch = findActiveMenu(menu.children, currentPath);
        if (childMatch) {
            return childMatch;
        }

        if (currentPath.startsWith(`${normalizedUrl}/`)) {
            return menu;
        }
    }

    return null;
}

function buildBreadcrumbs(menus, currentPath) {
    const menuNamesByUrl = new Map();

    function collectMenuNames(items) {
        for (const item of items) {
            menuNamesByUrl.set(item.menuUrl.replace(/\/$/, '') || '/', item.menuName);
            collectMenuNames(item.children || []);
        }
    }

    collectMenuNames(menus);

    let path = '';

    return currentPath.split('/').filter(Boolean).map((segment) => {
        path += `/${segment}`;
        const label = menuNamesByUrl.get(path)
            || decodeURIComponent(segment).replace(/[-_]/g, ' ').replace(/\b\w/g, (character) => character.toUpperCase());

        return { label, href: path };
    });
}

export default function AdminLayout({ children, title, description, showPageHeading = true, showBreadcrumb = false }) {
    const { menus, isLoading, error, refreshMenus } = useMenus();
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);
    const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
    const navigationMenus = menus.length > 0 ? menus : navigationFallback;
    const activeMenu = useMemo(() => findActiveMenu(navigationMenus, currentPath), [navigationMenus, currentPath]);
    const breadcrumbs = useMemo(() => buildBreadcrumbs(navigationMenus, currentPath), [navigationMenus, currentPath]);

    function handleNavigationToggle() {
        if (window.matchMedia('(max-width: 900px)').matches) {
            setSidebarOpen((isOpen) => !isOpen);
            return;
        }

        setSidebarCollapsed((isCollapsed) => !isCollapsed);
    }

    return (
        <div className={`admin-shell ${isSidebarCollapsed ? 'admin-shell--collapsed' : ''}`}>
            <Topbar onMenuToggle={handleNavigationToggle} />
            <Sidebar
                menus={menus}
                isLoading={isLoading}
                error={error}
                isOpen={isSidebarOpen}
                isCollapsed={isSidebarCollapsed}
                onClose={() => setSidebarOpen(false)}
                onRetry={refreshMenus}
                onCollapse={() => setSidebarCollapsed((collapsed) => !collapsed)}
            />
            <div className="admin-main">
                <main className="admin-content">
                    {(showPageHeading || showBreadcrumb) && (
                        <div className="admin-page-heading">
                            <div>
                                {showBreadcrumb && (
                                    <nav className="admin-breadcrumb" aria-label="Breadcrumb">
                                        <ol>
                                            <li className="admin-breadcrumb__home">
                                                <a href={window.location.origin} aria-label="Home"><House size={16} aria-hidden="true" /></a>
                                            </li>
                                            {breadcrumbs.map((breadcrumb, index) => (
                                                <li className={index < breadcrumbs.length - 2 ? 'admin-breadcrumb__segment--middle' : ''} key={breadcrumb.href}>
                                                    <ChevronRight className="admin-breadcrumb__separator" size={14} aria-hidden="true" />
                                                    {index === breadcrumbs.length - 1
                                                        ? <span aria-current="page">{breadcrumb.label}</span>
                                                        : <a href={breadcrumb.href}>{breadcrumb.label}</a>}
                                                </li>
                                            ))}
                                        </ol>
                                    </nav>
                                )}
                                {showPageHeading && (
                                    <>
                                        <h1>{title || activeMenu?.menuName}</h1>
                                        {description && <p>{description}</p>}
                                    </>
                                )}
                            </div>
                            {showPageHeading && <div className="admin-page-heading__date">{new Intl.DateTimeFormat(undefined, { dateStyle: 'full' }).format(new Date())}</div>}
                        </div>
                    )}

                    {error && <div className="admin-inline-alert" role="alert"><AlertCircle size={17} /><span>{error}</span><button type="button" onClick={refreshMenus}>Retry</button></div>}
                    {!error && isLoading && <div className="admin-inline-status" role="status">Loading navigation…</div>}
                    {children}
                    <Footer />
                </main>
            </div>
        </div>
    );
}
