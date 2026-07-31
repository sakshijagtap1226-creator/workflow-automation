import "./Common.css";

function Modal({ show, title, children, onClose }) {

    if (!show) return null;

    return (

        <div className="modal-overlay">

            <div className="modal-box">

                <h2>{title}</h2>

                {children}

                <button
                    className="common-btn"
                    onClick={onClose}
                >
                    Close
                </button>

            </div>

        </div>

    );

}
<Modal

show={showModal}

title="Add Invoice"

onClose={handleClose}

>

<InvoiceForm />

</Modal>

export default Modal;