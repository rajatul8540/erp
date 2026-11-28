import { X } from 'lucide-react';

export default function Modal({ title, onClose, children, footer }) {
    return (
        <div className="admin-modal-backdrop" role="presentation" onMouseDown={onClose}>
            <section
                className="admin-modal"
                role="dialog"
                aria-modal="true"
                aria-label={title}
                onMouseDown={(event) => event.stopPropagation()}
            >
                <header className="admin-modal__header">
                    <h2>{title}</h2>
                    <button className="admin-icon-button" type="button" onClick={onClose} aria-label="Close dialog"><X size={18} /></button>
                </header>
                <div className="admin-modal__body">{children}</div>
                {footer && <footer className="admin-modal__footer">{footer}</footer>}
            </section>
        </div>
    );
}
