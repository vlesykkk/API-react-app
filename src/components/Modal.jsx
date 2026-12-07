// Reusable pop-up: dark overlay + white box with a gold border
const Modal = ({ title, children, onClose }) => {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <span className="star left">⭐</span>
        <span className="star right">⭐</span>
        <h2>{title}</h2>
        {children}
        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default Modal;
