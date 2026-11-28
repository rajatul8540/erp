export default function FormPageTemplate({ title, description, children, className = '' }) {
    return (
        <section className={`admin-panel admin-form-panel ${className}`.trim()}>
            <header className="admin-panel__heading">
                <h2>{title}</h2>
                {description && <p>{description}</p>}
            </header>
            <div className="admin-panel__body">{children}</div>
        </section>
    );
}
