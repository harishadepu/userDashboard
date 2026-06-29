import React from 'react';

const Toast = ({ message, type = 'success', onClose }) => {
  return (
    <div className={`toast toast-${type}`} role="status" aria-live="polite">
      <span>{message}</span>
      <button className="toast-close" onClick={onClose} type="button" aria-label="Dismiss notification">
        ×
      </button>
    </div>
  );
};

export default Toast;
