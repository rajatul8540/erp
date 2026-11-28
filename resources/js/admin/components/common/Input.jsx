export default function Input({ label, id, className = '', ...inputProps }) {
    return (
        <label className={`admin-field ${className}`.trim()} htmlFor={id}>
            {label && <span className="admin-field__label">{label}</span>}
            <input className="admin-input" id={id} {...inputProps} />
        </label>
    );
}
