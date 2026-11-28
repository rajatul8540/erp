import { useEffect, useState } from 'react';

const emptyUser = {
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
};

async function requestUsers(path, options = {}) {
    const response = await fetch(path, {
        ...options,
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            ...options.headers,
        },
    });

    if (response.status === 204) {
        return null;
    }

    const payload = await response.json();

    if (!response.ok) {
        const firstError = Object.values(payload.errors ?? {})[0]?.[0];
        throw new Error(firstError ?? payload.message ?? 'Something went wrong. Please try again.');
    }

    return payload;
}

export default function UsersApp() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({ current_page: 1, last_page: 1, from: 0, to: 0, total: 0 });
    const [form, setForm] = useState(emptyUser);
    const [editingUser, setEditingUser] = useState(null);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [notice, setNotice] = useState('');
    const [error, setError] = useState('');

    async function loadUsers(pageNumber = page, searchTerm = search) {
        setIsLoading(true);
        setError('');

        try {
            const query = new URLSearchParams({ page: String(pageNumber), search: searchTerm });
            const payload = await requestUsers(`/api/v1/users?${query}`);
            setUsers(payload.data);
            setPagination(payload.meta);
        } catch (requestError) {
            setError(requestError.message);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        loadUsers(page, search);
    }, [page, search]);

    function openCreateForm() {
        setEditingUser(null);
        setForm(emptyUser);
        setError('');
        setIsFormOpen(true);
    }

    function openEditForm(user) {
        setEditingUser(user);
        setForm({ ...emptyUser, name: user.name, email: user.email });
        setError('');
        setIsFormOpen(true);
    }

    function closeForm() {
        setIsFormOpen(false);
        setEditingUser(null);
        setForm(emptyUser);
    }

    function updateField(event) {
        setForm((currentForm) => ({ ...currentForm, [event.target.name]: event.target.value }));
    }

    async function saveUser(event) {
        event.preventDefault();
        setIsSaving(true);
        setError('');

        const isEditing = Boolean(editingUser);
        const body = { name: form.name, email: form.email };

        if (form.password) {
            body.password = form.password;
            body.password_confirmation = form.password_confirmation;
        }

        try {
            await requestUsers(isEditing ? `/api/v1/users/${editingUser.id}` : '/api/v1/users', {
                method: isEditing ? 'PATCH' : 'POST',
                body: JSON.stringify(body),
            });
            await loadUsers(1, search);
            setPage(1);
            closeForm();
            setNotice(isEditing ? 'User details updated.' : 'User added successfully.');
            window.setTimeout(() => setNotice(''), 3000);
        } catch (requestError) {
            setError(requestError.message);
        } finally {
            setIsSaving(false);
        }
    }

    async function deleteUser(user) {
        if (!window.confirm(`Delete ${user.name}? This action cannot be undone.`)) {
            return;
        }

        try {
            await requestUsers(`/api/v1/users/${user.id}`, { method: 'DELETE' });
            await loadUsers(page, search);
            if (users.length === 1 && page > 1) {
                setPage((currentPage) => currentPage - 1);
            }
            setNotice('User deleted.');
            window.setTimeout(() => setNotice(''), 3000);
        } catch (requestError) {
            setError(requestError.message);
        }
    }

    return (
        <main className="users-shell">
            <header className="topbar">
                <a className="brand" href="/" aria-label="JREDA home">
                    <span className="brand-mark">J</span>
                    <span>JREDA<span className="brand-dot">.</span></span>
                </a>
                <div className="topbar-right">
                    <span className="workspace-label"><span className="workspace-dot" /> Workspace</span>
                    <span className="profile-avatar">A</span>
                </div>
            </header>

            <div className="page-content">
                <div className="breadcrumbs"><span>Workspace</span><span className="crumb-divider">/</span><strong>Users</strong></div>

                <section className="page-heading">
                    <div>
                        <p className="eyebrow">PEOPLE</p>
                        <h1>Users</h1>
                        <p className="page-subtitle">Manage the people who have access to your workspace.</p>
                    </div>
                    <button className="button button-primary" type="button" onClick={openCreateForm}>
                        <span className="plus-icon">+</span> Add user
                    </button>
                </section>

                <section className="summary-card" aria-label="User summary">
                    <div className="summary-icon">◎</div>
                    <div>
                        <p className="summary-label">Total users</p>
                        <p className="summary-value">{users.length}</p>
                    </div>
                    <div className="summary-note">Across your workspace</div>
                </section>

                {isFormOpen && (
                    <section className="form-card">
                        <div className="form-heading">
                            <div>
                                <p className="eyebrow">USER DETAILS</p>
                                <h2>{editingUser ? 'Edit user' : 'Add a user'}</h2>
                            </div>
                            <button className="icon-button" type="button" onClick={closeForm} aria-label="Close form">×</button>
                        </div>

                        <form onSubmit={saveUser}>
                            <div className="form-grid">
                                <label className="field">
                                    <span>Full name</span>
                                    <input autoFocus name="name" value={form.name} onChange={updateField} placeholder="e.g. Asha Sharma" required maxLength="255" />
                                </label>
                                <label className="field">
                                    <span>Email address</span>
                                    <input name="email" type="email" value={form.email} onChange={updateField} placeholder="name@example.com" required maxLength="255" />
                                </label>
                                <label className="field">
                                    <span>{editingUser ? 'New password (optional)' : 'Password'}</span>
                                    <input name="password" type="password" value={form.password} onChange={updateField} placeholder="At least 8 characters" minLength="8" required={!editingUser} />
                                </label>
                                <label className="field">
                                    <span>Confirm password</span>
                                    <input name="password_confirmation" type="password" value={form.password_confirmation} onChange={updateField} placeholder="Enter password again" minLength="8" required={!editingUser && Boolean(form.password)} />
                                </label>
                            </div>

                            {error && <p className="form-error" role="alert">{error}</p>}

                            <div className="form-actions">
                                <button className="button button-secondary" type="button" onClick={closeForm}>Cancel</button>
                                <button className="button button-primary" type="submit" disabled={isSaving}>
                                    {isSaving ? 'Saving…' : editingUser ? 'Save changes' : 'Create user'}
                                </button>
                            </div>
                        </form>
                    </section>
                )}

                {notice && <div className="notice" role="status">✓ {notice}</div>}
                {error && !isFormOpen && <div className="notice notice-error" role="alert">{error}</div>}

                <section className="table-card">
                    <div className="table-toolbar">
                        <div>
                        <h2>All users <span className="count-badge">{pagination.total}</span></h2>
                            <p>Manage user accounts and their details.</p>
                        </div>
                        <label className="search-field">
                            <span aria-hidden="true">⌕</span>
                            <input aria-label="Search users" value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search users" />
                            <kbd>⌘ K</kbd>
                        </label>
                    </div>

                    <div className="table-scroll">
                        <table>
                            <thead>
                                <tr><th>USER</th><th>DATE ADDED</th><th className="actions-heading">ACTIONS</th></tr>
                            </thead>
                            <tbody>
                                {isLoading && <tr><td className="table-message" colSpan="3">Loading users…</td></tr>}
                                {!isLoading && users.length === 0 && (
                                    <tr><td className="table-message" colSpan="3">{search ? 'No users match your search.' : 'No users yet. Add your first user to get started.'}</td></tr>
                                )}
                                {!isLoading && users.map((user, index) => (
                                    <tr key={user.id}>
                                        <td>
                                            <div className="user-cell">
                                                <span className={`user-avatar avatar-${index % 5}`}>{user.name.slice(0, 1).toUpperCase()}</span>
                                                <span className="user-copy"><strong>{user.name}</strong><small>{user.email}</small></span>
                                            </div>
                                        </td>
                                        <td className="date-cell">{user.created_at ? new Date(user.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '—'}</td>
                                        <td>
                                            <div className="row-actions">
                                                <button type="button" className="text-action" onClick={() => openEditForm(user)}>Edit</button>
                                                <button type="button" className="text-action text-action-danger" onClick={() => deleteUser(user)}>Delete</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <footer className="table-footer">
                        <span>Showing <strong>{pagination.from ?? 0}–{pagination.to ?? 0}</strong> of <strong>{pagination.total}</strong> users</span>
                        <div className="pagination-actions">
                            <button type="button" className="button button-secondary" disabled={pagination.current_page <= 1 || isLoading} onClick={() => setPage((currentPage) => Math.max(1, currentPage - 1))}>Previous</button>
                            <span>Page {pagination.current_page} of {pagination.last_page}</span>
                            <button type="button" className="button button-secondary" disabled={pagination.current_page >= pagination.last_page || isLoading} onClick={() => setPage((currentPage) => currentPage + 1)}>Next</button>
                        </div>
                    </footer>
                </section>
                <footer className="page-footer">JREDA Workspace <span>·</span> Users module</footer>
            </div>
        </main>
    );
}
