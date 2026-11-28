export default function Card({ children, className = '', hover = false, ...props }) {
    const hoverStyles = hover
        ? 'transition duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-[var(--theme-shadow-card-hover)]'
        : '';

    return (
        <article
            className={`rounded-card border border-dark-green/[0.07] bg-white ${hoverStyles} ${className}`}
            {...props}
        >
            {children}
        </article>
    );
}
