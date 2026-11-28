import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const variants = {
    primary: 'bg-primary text-white shadow-[0_12px_30px_rgba(22,167,101,0.19)] hover:bg-dark-green',
    secondary: 'border border-dark-green/15 bg-white/80 text-dark-green hover:border-primary/40 hover:bg-light-green',
    light: 'bg-white text-dark-green hover:bg-light-green',
    outlinedLight: 'border border-white/35 bg-white/5 text-white hover:bg-white/12',
};

export default function Button({
    children,
    href,
    variant = 'primary',
    className = '',
    arrow = 'right',
    ...props
}) {
    const Icon = arrow === 'up-right' ? ArrowUpRight : ArrowRight;

    return (
        <motion.a
            href={href}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/25 ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
            <Icon aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </motion.a>
    );
}
