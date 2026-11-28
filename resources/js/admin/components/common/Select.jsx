export default function Select({ label, id, options, className = '', ...selectProps }) {
    return (
        <label className={`admin-field ${className}`.trim()} htmlFor={id}>
            {label && <span className="admin-field__label">{label}</span>}
            <select className="admin-select" id={id} {...selectProps}>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                ))}
            </select>
        </label>
    );
}
