export default function Table({ columns, children, footer, className = '' }) {
    return (
        <section className={`admin-panel ${className}`.trim()}>
            <div className="admin-table-wrap">
                <table className="admin-table">
                    <thead>
                        <tr>
                            {columns.map((column) => (
                                <th className={column.className} key={column.key}>{column.label}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>{children}</tbody>
                </table>
            </div>
            {footer && <div className="admin-table__footer">{footer}</div>}
        </section>
    );
}
