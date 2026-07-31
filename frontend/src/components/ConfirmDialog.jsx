function ConfirmDialog({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
}) {

  if (!isOpen) return null;

  return (

    <div className="modal-overlay">

      <div className="confirm-dialog">

        <h2>{title}</h2>

        <p>{message}</p>

        <div className="dialog-buttons">

          <button
            className="btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            className="btn-danger"
            onClick={onConfirm}
          >
            Confirm
          </button>

        </div>

      </div>

    </div>

  );

}

export default ConfirmDialog;