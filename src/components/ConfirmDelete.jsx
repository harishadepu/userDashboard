import React, { useEffect } from 'react';
import './ConfirmDelete.css';

const ConfirmDelete = ({ user, onConfirm, onCancel, loading }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <div className="confirm-overlay" onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="confirm-modal">
        <div className="confirm-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6l-1 14H6L5 6"/>
            <path d="M10 11v6"/><path d="M14 11v6"/>
            <path d="M9 6V4h6v2"/>
          </svg>
        </div>
        <h3 className="confirm-title">Delete User</h3>
        <p className="confirm-msg">
          Are you sure you want to delete <strong>{user?.firstName} {user?.lastName}</strong>?
          This action cannot be undone.
        </p>
        <div className="confirm-actions">
          <button className="btn-cancel-conf" onClick={onCancel} disabled={loading}>
            Cancel
          </button>
          <button className="btn-confirm-del" onClick={onConfirm} disabled={loading}>
            {loading ? <span className="spinner-sm" /> : null}
            {loading ? 'Deleting…' : 'Yes, Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDelete;
