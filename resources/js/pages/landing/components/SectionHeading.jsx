export default function SectionHeading({
    id,
    eyebrow,
    title,
    description,
    align = 'left',
    light = false,
}) {
    const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'items-start text-left';
    const titleColor = light ? 'text-white' : 'text-brand-text';
    const descriptionColor = light ? 'text-white/70' : 'text-muted';

    return (
        <div className={`flex max-w-2xl flex-col ${alignment}`}>
            {eyebrow && (
                <p className={`mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] ${light ? 'text-lime-200' : 'text-primary'}`}>
                    <span aria-hidden="true" className={`h-px w-6 ${light ? 'bg-lime-200/70' : 'bg-primary/60'}`} />
                    {eyebrow}
                </p>
            )}
            <h2 id={id} className={`text-balance font-sans text-[clamp(2rem,4.5vw,3.55rem)] font-semibold leading-[1.08] tracking-[-0.055em] ${titleColor}`}>
                {title}
            </h2>
            {description && (
                <p className={`mt-5 max-w-xl text-[15px] leading-7 md:text-base ${descriptionColor}`}>
                    {description}
                </p>
            )}
        </div>
    );
}
