import ReactDOM from "react-dom";
import Card from "./Card";
import "./ConfirmationModal.css";

const overlayRoot = document.getElementById("overlay-root");

const Backdrop = (props) => {
  return <div className="confirmation-modal__backdrop" onClick={props.onCancel} />;
};

const ModalOverlay = (props) => {
  return (
    <Card className="confirmation-modal">
      <h2>{props.title}</h2>
      <p>{props.message}</p>
      <div className="confirmation-modal__actions">
        <button
          type="button"
          className="confirmation-modal__button confirmation-modal__button--cancel"
          onClick={props.onCancel}
        >
          {props.cancelText || "Cancel"}
        </button>
        <button
          type="button"
          className="confirmation-modal__button confirmation-modal__button--confirm"
          onClick={props.onConfirm}
        >
          {props.confirmText || "Confirm"}
        </button>
      </div>
    </Card>
  );
};

const ConfirmationModal = (props) => {
  return (
    <>
      {ReactDOM.createPortal(
        <Backdrop onCancel={props.onCancel} />,
        overlayRoot,
      )}
      {ReactDOM.createPortal(
        <ModalOverlay
          title={props.title}
          message={props.message}
          confirmText={props.confirmText}
          cancelText={props.cancelText}
          onCancel={props.onCancel}
          onConfirm={props.onConfirm}
        />,
        overlayRoot,
      )}
    </>
  );
};

export default ConfirmationModal;
