import { useState } from 'react';
import { Bell, CircleHelp, Grid2X2, Menu, Moon, Search } from 'lucide-react';
import SearchInput from './common/SearchInput.jsx';

export default function Topbar({ onMenuToggle }) {
    const [isMobileSearchOpen, setMobileSearchOpen] = useState(false);

    return (
        <header className="admin-header">
            <button className="admin-icon-button admin-header__menu" type="button" onClick={onMenuToggle} aria-label="Toggle navigation">
                <Menu size={20} />
            </button>
            <div className="admin-header__brand"><span className="admin-brand-mark" aria-hidden="true"><span /></span><strong>{import.meta.env.VITE_APP_NAME || 'Admin Panel'}</strong></div>
            <div className={`admin-header__search ${isMobileSearchOpen ? 'is-open' : ''}`}>
                <SearchInput placeholder="Search workspace" />
            </div>
            <div className="admin-header__actions">
                <button className="admin-icon-button admin-header__wide-action" type="button" aria-label="Help"><CircleHelp size={19} /></button>
                <button className="admin-icon-button admin-header__wide-action" type="button" aria-label="Appearance"><Moon size={19} /></button>
                <button className="admin-icon-button admin-header__wide-action" type="button" aria-label="Apps"><Grid2X2 size={19} /></button>
                <button className="admin-icon-button admin-header__mobile-search" type="button" aria-label="Toggle search" aria-expanded={isMobileSearchOpen} onClick={() => setMobileSearchOpen((isOpen) => !isOpen)}>
                    <Search size={19} />
                </button>
                <button className="admin-icon-button admin-notification" type="button" aria-label="Notifications">
                    <Bell size={19} />
                    <span className="admin-notification__dot" />
                </button>
                <div className="admin-account">
                    <span className="admin-account__avatar" aria-hidden="true">A</span>
                    <span className="admin-account__details"><strong>Account</strong><small>Admin</small></span>
                </div>
            </div>
        </header>
    );
}
