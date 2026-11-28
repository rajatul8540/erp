export default function Button({ variant = 'primary', className = '', children, ...buttonProps }) {
    return (
        <button className={`admin-button admin-button--${variant} ${className}`.trim()} {...buttonProps}>
            {children}
        </button>
    );
}
