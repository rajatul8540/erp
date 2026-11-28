import React from 'react';
import { createRoot } from 'react-dom/client';
import '../css/shared/theme.css';
import UsersApp from '../../Modules/Users/resources/js/UsersApp.jsx';
import '../../Modules/Users/resources/css/users.css';

const rootElement = document.getElementById('users-app');

if (rootElement) {
    createRoot(rootElement).render(
        <React.StrictMode>
            <UsersApp />
        </React.StrictMode>,
    );
}
