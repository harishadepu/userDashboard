import React from 'react';
import UserRow from './UserRow';
import './UserTable.css';

const SortIcon = ({ field, sortField, sortOrder }) => {
  const active = field === sortField;
  return (
    <span className={`sort-icon ${active ? 'active' : ''}`}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        {active && sortOrder === 'asc'
          ? <polyline points="18 15 12 9 6 15" />
          : active && sortOrder === 'desc'
          ? <polyline points="6 9 12 15 18 9" />
          : <><polyline points="18 15 12 9 6 15" opacity="0.4"/><polyline points="6 15 12 21 18 15" opacity="0.4"/></>
        }
      </svg>
    </span>
  );
};

const COLUMNS = [
  { key: 'id', label: 'ID', sortable: true },
  { key: 'firstName', label: 'First Name', sortable: true },
  { key: 'lastName', label: 'Last Name', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  { key: 'department', label: 'Department', sortable: true },
  { key: 'actions', label: 'Actions', sortable: false },
];

const UserTable = ({ users, sortField, sortOrder, onSort, onEdit, onDelete, loading }) => {
  if (loading) {
    return (
      <div className="table-wrap">
        <table className="user-table">
          <thead>
            <tr>{COLUMNS.map((c) => <th key={c.key}>{c.label}</th>)}</tr>
          </thead>
          <tbody>
            {Array.from({ length: 5 }).map((_, i) => (
              <tr key={i} className="skeleton-row">
                {COLUMNS.map((c) => (
                  <td key={c.key}><div className="skeleton" /></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (!users.length) {
    return (
      <div className="empty-state">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <line x1="23" y1="11" x2="17" y2="11"/>
        </svg>
        <p>No users found</p>
        <span>Try adjusting your search or filters</span>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="user-table">
        <thead>
          <tr>
            {COLUMNS.map((col) => (
              <th
                key={col.key}
                className={col.sortable ? 'sortable' : ''}
                onClick={() => col.sortable && onSort(col.key)}
              >
                <span>{col.label}</span>
                {col.sortable && <SortIcon field={col.key} sortField={sortField} sortOrder={sortOrder} />}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <UserRow
              key={user.id}
              user={user}
              onEdit={() => onEdit(user)}
              onDelete={() => onDelete(user)}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
