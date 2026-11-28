import AdminLayout from './layouts/AdminLayout.jsx';
import FormTemplates from './components/pages/FormTemplates.jsx';
import AnalyticsOverview from './components/pages/AnalyticsOverview.jsx';

export default function AdminApp() {
    const isFormTemplatesPage = window.location.pathname.replace(/\/$/, '') === '/form-templates';

    if (isFormTemplatesPage) {
        return (
            <AdminLayout title="Form Templates" description="Reusable controls for consistent admin pages." showBreadcrumb>
                <FormTemplates />
            </AdminLayout>
        );
    }

    return <AdminLayout showPageHeading={false} showBreadcrumb><AnalyticsOverview /></AdminLayout>;
}
