import { useEffect } from 'react';
import { X } from 'lucide-react';
import Button from './Button.jsx';

function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  footer,
  size = 'md',
  closeOnBackdrop = true,
  children,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (event) => {
    if (closeOnBackdrop && event.target === event.currentTarget) {
      onClose?.();
    }
  };

  return (
    <div
      className="hf-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Dialog'}
      onClick={handleBackdropClick}
    >
      <div className={`hf-modal hf-modal--${size}`}>
        <div className="hf-modal__header">
          <div>
            {title && <h2 className="hf-modal__title">{title}</h2>}
            {subtitle && <p className="hf-modal__subtitle">{subtitle}</p>}
          </div>
          <Button
            variant="ghost"
            icon={X}
            aria-label="Close modal"
            onClick={onClose}
          />
        </div>
        <div className="hf-modal__body">{children}</div>
        {footer && <div className="hf-modal__footer">{footer}</div>}
      </div>
    </div>
  );
}

export default Modal;
