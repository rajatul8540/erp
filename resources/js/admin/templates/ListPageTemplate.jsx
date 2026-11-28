export default function ListPageTemplate({ toolbar, children, footer, className = '' }) {
    return (
        <div className={`admin-list-page ${className}`.trim()}>
            {toolbar && <div className="admin-list-toolbar">{toolbar}</div>}
            {children}
            {footer}
        </div>
    );
}
