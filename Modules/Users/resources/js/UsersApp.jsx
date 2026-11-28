import { useEffect, useState } from 'react';
import AdminLayout from '../../../../resources/js/admin/layouts/AdminLayout.jsx';
import Button from '../../../../resources/js/admin/components/Button.jsx';
import Form from '../../../../resources/js/admin/components/Form.jsx';
import Input from '../../../../resources/js/admin/components/common/Input.jsx';
import SearchInput from '../../../../resources/js/admin/components/common/SearchInput.jsx';
import Table from '../../../../resources/js/admin/components/Table.jsx';
import FormPageTemplate from '../../../../resources/js/admin/templates/FormPageTemplate.jsx';
import DetailsPageTemplate from '../../../../resources/js/admin/templates/DetailsPageTemplate.jsx';
import ListPageTemplate from '../../../../resources/js/admin/templates/ListPageTemplate.jsx';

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
    const [viewingUser, setViewingUser] = useState(null);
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
        setViewingUser(null);
        setForm(emptyUser);
        setError('');
        setIsFormOpen(true);
    }

    function openEditForm(user) {
        setViewingUser(null);
        setEditingUser(user);
        setForm({ ...emptyUser, name: user.name, email: user.email });
        setError('');
        setIsFormOpen(true);
    }

    function openViewDetails(user) {
        setIsFormOpen(false);
        setViewingUser(user);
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
        <AdminLayout title="Users" description="Manage the people who have access to your workspace.">
            <div className="users-page__actions">
                <span className="admin-eyebrow">PEOPLE</span>
                <Button type="button" onClick={openCreateForm}><span aria-hidden="true">+</span> Add user</Button>
            </div>

            <section className="admin-card users-summary" aria-label="User summary">
                <span className="users-summary__icon" aria-hidden="true">◎</span>
                <span><span className="users-summary__label">Total users</span><strong className="users-summary__value">{users.length}</strong></span>
                <span className="users-summary__note">Across your workspace</span>
            </section>

            {viewingUser && (
                <DetailsPageTemplate
                    className="users-details-panel"
                    title={`${viewingUser.name} details`}
                    actions={<Button variant="secondary" type="button" onClick={() => setViewingUser(null)}>Close</Button>}
                >
                    <dl className="admin-definition-list">
                        <div><dt>Full name</dt><dd>{viewingUser.name}</dd></div>
                        <div><dt>Email address</dt><dd>{viewingUser.email}</dd></div>
                        <div><dt>Date added</dt><dd>{viewingUser.created_at ? new Date(viewingUser.created_at).toLocaleDateString() : '—'}</dd></div>
                    </dl>
                </DetailsPageTemplate>
            )}

            {isFormOpen && (
                <FormPageTemplate
                    className="users-form__panel"
                    title={editingUser ? 'Edit user' : 'Add a user'}
                    description="Enter account details below."
                >
                    <Form onSubmit={saveUser}>
                        <div className="admin-form-grid">
                            <Input id="users-name" label="Full name" autoFocus name="name" value={form.name} onChange={updateField} placeholder="e.g. Asha Sharma" required maxLength="255" />
                            <Input id="users-email" label="Email address" name="email" type="email" value={form.email} onChange={updateField} placeholder="name@example.com" required maxLength="255" />
                            <Input id="users-password" label={editingUser ? 'New password (optional)' : 'Password'} name="password" type="password" value={form.password} onChange={updateField} placeholder="At least 8 characters" minLength="8" required={!editingUser} />
                            <Input id="users-password-confirmation" label="Confirm password" name="password_confirmation" type="password" value={form.password_confirmation} onChange={updateField} placeholder="Enter password again" minLength="8" required={!editingUser && Boolean(form.password)} />
                        </div>

                        {error && <p className="admin-notice admin-notice--danger" role="alert">{error}</p>}

                        <div className="admin-form-actions">
                            <Button variant="secondary" type="button" onClick={closeForm}>Cancel</Button>
                            <Button type="submit" disabled={isSaving}>{isSaving ? 'Saving…' : editingUser ? 'Save changes' : 'Create user'}</Button>
                        </div>
                    </Form>
                </FormPageTemplate>
            )}

            {notice && <div className="admin-notice" role="status">✓ {notice}</div>}
            {error && !isFormOpen && <div className="admin-notice admin-notice--danger" role="alert">{error}</div>}

            <ListPageTemplate
                toolbar={(
                    <>
                        <div>
                            <h2>All users <span className="admin-badge">{pagination.total}</span></h2>
                            <p>Manage user accounts and their details.</p>
                        </div>
                        <SearchInput aria-label="Search users" value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search users" />
                    </>
                )}
            >
                <Table
                    columns={[
                        { key: 'user', label: 'User' },
                        { key: 'date', label: 'Date added' },
                        { key: 'actions', label: 'Actions' },
                    ]}
                    footer={(
                        <>
                            <span>Showing <strong>{pagination.from ?? 0}–{pagination.to ?? 0}</strong> of <strong>{pagination.total}</strong> users</span>
                            <div className="admin-pagination">
                                <Button variant="secondary" type="button" disabled={pagination.current_page <= 1 || isLoading} onClick={() => setPage((currentPage) => Math.max(1, currentPage - 1))}>Previous</Button>
                                <span>Page {pagination.current_page} of {pagination.last_page}</span>
                                <Button variant="secondary" type="button" disabled={pagination.current_page >= pagination.last_page || isLoading} onClick={() => setPage((currentPage) => currentPage + 1)}>Next</Button>
                            </div>
                        </>
                    )}
                >
                    {isLoading && <tr><td className="admin-table__message" colSpan="3">Loading users…</td></tr>}
                    {!isLoading && users.length === 0 && (
                        <tr><td className="admin-table__message" colSpan="3">{search ? 'No users match your search.' : 'No users yet. Add your first user to get started.'}</td></tr>
                    )}
                    {!isLoading && users.map((user) => (
                        <tr key={user.id}>
                            <td>
                                <div className="users-cell">
                                    <span className="users-avatar">{user.name.slice(0, 1).toUpperCase()}</span>
                                    <span className="users-copy"><strong>{user.name}</strong><small>{user.email}</small></span>
                                </div>
                            </td>
                            <td>{user.created_at ? new Date(user.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '—'}</td>
                            <td>
                                <div className="users-actions">
                                    <button type="button" className="admin-text-button" onClick={() => openViewDetails(user)}>View</button>
                                    <button type="button" className="admin-text-button" onClick={() => openEditForm(user)}>Edit</button>
                                    <button type="button" className="admin-text-button admin-text-button--danger" onClick={() => deleteUser(user)}>Delete</button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </Table>
            </ListPageTemplate>
        </AdminLayout>
    );
}
