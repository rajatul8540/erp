export default function DetailsPageTemplate({ title, actions, children, className = '' }) {
    return (
        <section className={`admin-panel ${className}`.trim()}>
            <header className="admin-panel__heading admin-row admin-row--between">
                <h2>{title}</h2>
                {actions}
            </header>
            <div className="admin-panel__body">{children}</div>
        </section>
    );
}
