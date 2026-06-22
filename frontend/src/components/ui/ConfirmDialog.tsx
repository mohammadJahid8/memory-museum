import { Modal } from './Modal';
import { Button } from './Button';

interface ConfirmDialogProps {
  title: string;
  message: string;
  confirmLabel?: string;
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  title,
  message,
  confirmLabel = 'Delete',
  busy = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Modal onClose={onCancel} labelledBy="confirm-title">
      <div className="max-w-115 p-8">
        <h2 id="confirm-title" className="mb-[0.6rem] text-[1.6rem]">
          {title}
        </h2>
        <p className="mb-6 leading-[1.6] text-muted">{message}</p>
        <div className="flex gap-3">
          <Button variant="danger" onClick={onConfirm} disabled={busy}>
            {busy ? 'Removing…' : confirmLabel}
          </Button>
          <Button variant="secondary" onClick={onCancel} disabled={busy}>
            Keep it
          </Button>
        </div>
      </div>
    </Modal>
  );
}
