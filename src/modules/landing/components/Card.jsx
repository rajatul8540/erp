export default function Card({ children, className = '', hover = false, ...props }) {
    const hoverStyles = hover
        ? 'transition duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-[0_22px_50px_rgba(16,59,42,0.08)]'
        : '';

    return (
        <article
            className={`rounded-[1.5rem] border border-dark-green/[0.07] bg-white ${hoverStyles} ${className}`}
            {...props}
        >
            {children}
        </article>
    );
}
