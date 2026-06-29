import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import FilterPopup from '../components/FilterPopup';
import UserTable from '../components/UserTable';
import Pagination from '../components/Pagination';
import UserForm from '../components/UserForm';
import ConfirmDelete from '../components/ConfirmDelete';
import Toast from '../components/Toast';
import { INITIAL_USERS } from '../utils/constants';
import './UsersPage.css';

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({ firstName: '', lastName: '', email: '', department: '' });
  const [sortField, setSortField] = useState('id');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [formMode, setFormMode] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setUsers(INITIAL_USERS);
      setLoading(false);
    }, 350);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleSearch = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleFilter = (updatedFilters) => {
    setFilters(updatedFilters);
    setCurrentPage(1);
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handleAdd = () => {
    setSelectedUser(null);
    setFormMode('add');
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setFormMode('edit');
  };

  const handleDeleteClick = (user) => {
    setDeleteTarget(user);
  };

  const handleSave = (formData) => {
    setActionLoading(true);

    setTimeout(() => {
      setUsers((prevUsers) => {
        if (formMode === 'edit' && selectedUser) {
          return prevUsers.map((item) => (item.id === selectedUser.id ? { ...item, ...formData } : item));
        }

        const nextId = Math.max(0, ...prevUsers.map((item) => item.id)) + 1;
        return [...prevUsers, { id: nextId, ...formData }];
      });

      setFormMode(null);
      setSelectedUser(null);
      setActionLoading(false);
      setToast({ message: formMode === 'edit' ? 'User updated successfully.' : 'User added successfully.', type: 'success' });
    }, 400);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;

    setActionLoading(true);
    setTimeout(() => {
      setUsers((prevUsers) => prevUsers.filter((user) => user.id !== deleteTarget.id));
      setDeleteTarget(null);
      setActionLoading(false);
      setToast({ message: 'User deleted successfully.', type: 'success' });
    }, 400);
  };

  const refetch = () => {
    setError(null);
    setLoading(true);
    setTimeout(() => {
      setUsers(INITIAL_USERS);
      setLoading(false);
      setToast({ message: 'Users refreshed.', type: 'success' });
    }, 400);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredUsers = users.filter((user) => {
    const matchesSearch = [user.firstName, user.lastName, user.email, user.department]
      .join(' ')
      .toLowerCase()
      .includes(normalizedQuery);

    const matchesFilters =
      (!filters.firstName || user.firstName.toLowerCase().includes(filters.firstName.toLowerCase())) &&
      (!filters.lastName || user.lastName.toLowerCase().includes(filters.lastName.toLowerCase())) &&
      (!filters.email || user.email.toLowerCase().includes(filters.email.toLowerCase())) &&
      (!filters.department || user.department === filters.department);

    return matchesSearch && matchesFilters;
  });

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    const valueA = String(a[sortField] ?? '').toLowerCase();
    const valueB = String(b[sortField] ?? '').toLowerCase();

    if (valueA < valueB) return sortOrder === 'asc' ? -1 : 1;
    if (valueA > valueB) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  const totalUsers = sortedUsers.length;
  const totalPages = Math.max(1, Math.ceil(totalUsers / pageSize));
  const currentPageSafe = Math.min(currentPage, totalPages);
  const paginatedUsers = sortedUsers.slice((currentPageSafe - 1) * pageSize, currentPageSafe * pageSize);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const handlePageSize = (size) => {
    setPageSize(size);
    setCurrentPage(1);
  };

  return (
    <div className="users-page">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="users-header">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">
            {loading ? 'Loading…' : `${totalUsers} user${totalUsers !== 1 ? 's' : ''} found`}
          </p>
        </div>
        <button className="btn-primary" onClick={handleAdd}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add User
        </button>
      </div>

      {error && (
        <div className="error-banner">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {error}
          <button onClick={refetch} className="retry-btn">Retry</button>
        </div>
      )}

      <div className="toolbar">
        <SearchBar value={searchQuery} onChange={handleSearch} />
        <FilterPopup filters={filters} onApply={handleFilter} />
      </div>

      <UserTable
        users={paginatedUsers}
        sortField={sortField}
        sortOrder={sortOrder}
        onSort={handleSort}
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
        loading={loading}
      />

      {!loading && totalUsers > 0 && (
        <Pagination
          currentPage={currentPageSafe}
          totalPages={totalPages}
          totalUsers={totalUsers}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={handlePageSize}
        />
      )}

      {(formMode === 'add' || formMode === 'edit') && (
        <UserForm
          user={formMode === 'edit' ? selectedUser : null}
          onSave={handleSave}
          onClose={() => {
            setFormMode(null);
            setSelectedUser(null);
          }}
          loading={actionLoading}
        />
      )}

      {deleteTarget && (
        <ConfirmDelete
          user={deleteTarget}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteTarget(null)}
          loading={actionLoading}
        />
      )}
    </div>
  );
};

export default UsersPage;
