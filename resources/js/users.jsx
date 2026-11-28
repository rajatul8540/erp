import React from 'react';
import { createRoot } from 'react-dom/client';
import UsersApp from '../../Modules/Users/resources/assets/js/UsersApp.jsx';
import '../../Modules/Users/resources/assets/css/users.css';

const rootElement = document.getElementById('users-app');

if (rootElement) {
    createRoot(rootElement).render(
        <React.StrictMode>
            <UsersApp />
        </React.StrictMode>,
    );
}
