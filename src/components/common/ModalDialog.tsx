import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
  hideHeader?: boolean;
  lightDismiss?: boolean;
}

export function ModalDialog({
  open,
  onClose,
  title,
  children,
  className = '',
  hideHeader = false,
  lightDismiss = true,
}: ModalDialogProps) {
  const ref = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (!lightDismiss) return;
      pressedOutsideRef.current = isOutside(e);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!lightDismiss) return;
      if (pressedOutsideRef.current && isOutside(e) && dialog.open) {
        dialog.close();
      }
      pressedOutsideRef.current = false;
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, [lightDismiss, onClose]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={hideHeader ? undefined : titleId}
      aria-label={hideHeader ? title : undefined}
      {...({ closedby: lightDismiss ? 'any' : 'closerequest' } as Record<string, string>)}
      className={className}
    >
      {!hideHeader && (
        <div
          className="flex items-center justify-between gap-3 px-5 py-4 border-b shrink-0"
          style={{ borderColor: 'var(--tv-border)' }}
        >
          <h1 id={titleId} className="text-base font-bold m-0 truncate">
            {title}
          </h1>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="關閉視窗"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:opacity-80 transition cursor-pointer shrink-0"
            style={{ backgroundColor: 'var(--tv-surface-muted)', color: 'var(--tv-text)' }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}
      {children}
    </dialog>
  );
}
