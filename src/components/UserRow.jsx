import React from 'react';
import { getInitials, avatarColor } from '../utils/helpers';
import './UserRow.css';

const DEPT_COLORS = {
  Engineering: '#6366f1', Marketing: '#ec4899', Sales: '#f97316',
  HR: '#22c55e', Finance: '#eab308', IT: '#3b82f6',
  Operations: '#8b5cf6', Design: '#06b6d4',
};

const UserRow = ({ user, onEdit, onDelete }) => {
  const initials = getInitials(user.firstName, user.lastName);
  const color = avatarColor(user.id);
  const deptColor = DEPT_COLORS[user.department] || '#6366f1';

  return (
    <tr>
      <td>
        <span className="user-id">#{user.id}</span>
      </td>
      <td>
        <div className="user-name-cell">
          <div className="avatar" style={{ background: color }}>
            {initials}
          </div>
          <span className="user-fname">{user.firstName}</span>
        </div>
      </td>
      <td className="text-secondary">{user.lastName}</td>
      <td>
        <a href={`mailto:${user.email}`} className="email-link">{user.email}</a>
      </td>
      <td>
        <span className="dept-badge" style={{ '--dept-color': deptColor }}>
          {user.department}
        </span>
      </td>
      <td>
        <div className="row-actions">
          <button className="btn-edit" onClick={onEdit} title="Edit user">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
            Edit
          </button>
          <button className="btn-delete" onClick={onDelete} title="Delete user">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14H6L5 6"/>
              <path d="M10 11v6"/><path d="M14 11v6"/>
              <path d="M9 6V4h6v2"/>
            </svg>
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
};

export default UserRow;
