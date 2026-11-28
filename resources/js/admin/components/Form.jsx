export default function Form({ className = '', children, ...formProps }) {
    return <form className={`admin-form ${className}`.trim()} {...formProps}>{children}</form>;
}
