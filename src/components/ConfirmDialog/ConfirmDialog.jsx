import React, { useEffect, useId, useRef } from "react";

const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  onSecondary,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  destructive = false,
}) => {
  const dialogRef = useRef(null);
  const titleId = useId();
  const messageId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleClose);

    let removeLightDismiss = null;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      removeLightDismiss = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (removeLightDismiss) removeLightDismiss();
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      className="apple-dialog"
      closedby="any"
      aria-labelledby={titleId}
      aria-describedby={messageId}
    >
      <h1 id={titleId} className="apple-dialog__title">
        {title}
      </h1>
      <p id={messageId} className="apple-dialog__message">
        {message}
      </p>
      <div className="apple-dialog__actions">
        <button
          type="button"
          className="button button--secondary"
          autoFocus
          onClick={() => {
            onSecondary?.();
            dialogRef.current?.close();
          }}
        >
          {cancelText}
        </button>
        <button
          type="button"
          className={`button${destructive ? " apple-dialog__confirm--danger" : ""}`}
          onClick={() => {
            onConfirm();
            dialogRef.current?.close();
          }}
        >
          {confirmText}
        </button>
      </div>
    </dialog>
  );
};

export default ConfirmDialog;
