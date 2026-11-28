import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { getMenuIcon } from '../../utils/iconMapper.jsx';

function isCurrentPath(menuUrl) {
    const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
    const targetPath = (menuUrl || '').replace(/\/$/, '') || '/';

    return currentPath === targetPath;
}

function currentPathIsNested(menuUrl) {
    const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
    const targetPath = (menuUrl || '').replace(/\/$/, '') || '/';

    return currentPath.startsWith(`${targetPath}/`);
}

function hasCurrentDescendant(menus) {
    return menus.some((menu) => isCurrentPath(menu.menuUrl) || currentPathIsNested(menu.menuUrl) || hasCurrentDescendant(menu.children));
}

export default function AdminMenuItem({ menu, onNavigate }) {
    const hasChildren = menu.children.length > 0;
    const isExactActive = isCurrentPath(menu.menuUrl);
    const isActive = isExactActive || (!hasChildren && currentPathIsNested(menu.menuUrl));
    const [isExpanded, setIsExpanded] = useState(isActive || hasCurrentDescendant(menu.children));
    const Icon = getMenuIcon(menu.icon);

    return (
        <li className="admin-nav__branch">
            <div className={`admin-nav__row ${isActive ? 'is-active' : ''}`}>
                <a
                    className="admin-nav__link"
                    href={menu.menuUrl}
                    title={menu.menuName}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={onNavigate}
                >
                    <Icon className="admin-nav__icon" size={18} strokeWidth={1.8} aria-hidden="true" />
                    <span className="admin-nav__label">{menu.menuName}</span>
                </a>
                {hasChildren && (
                    <button
                        className="admin-nav__expand"
                        type="button"
                        aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${menu.menuName}`}
                        aria-expanded={isExpanded}
                        onClick={() => setIsExpanded((expanded) => !expanded)}
                    >
                        <ChevronDown size={15} />
                    </button>
                )}
            </div>
            {hasChildren && isExpanded && (
                <ul className="admin-nav__children">
                    {menu.children.map((child) => <AdminMenuItem key={child.id} menu={child} onNavigate={onNavigate} />)}
                </ul>
            )}
        </li>
    );
}
