import React, { useState, useEffect, useRef } from 'react';
import { DEPARTMENTS } from '../utils/constants';
import './FilterPopup.css';

const FilterPopup = ({ filters, onApply }) => {
  const [open, setOpen] = useState(false);
  const [local, setLocal] = useState(filters);
  const ref = useRef(null);

  const activeCount = Object.values(filters).filter(Boolean).length;

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleApply = () => {
    onApply(local);
    setOpen(false);
  };

  const handleReset = () => {
    const empty = { firstName: '', lastName: '', email: '', department: '' };
    setLocal(empty);
    onApply(empty);
    setOpen(false);
  };

  return (
    <div className="filter-wrapper" ref={ref}>
      <button
        className={`btn-filter ${activeCount > 0 ? 'active' : ''}`}
        onClick={() => { setLocal(filters); setOpen(!open); }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
        </svg>
        Filters
        {activeCount > 0 && <span className="filter-badge">{activeCount}</span>}
      </button>

      {open && (
        <div className="filter-popup">
          <div className="filter-header">
            <span>Filter Users</span>
            <button className="filter-close" onClick={() => setOpen(false)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          <div className="filter-body">
            <label className="filter-label">First Name</label>
            <input
              className="filter-input"
              value={local.firstName}
              onChange={(e) => setLocal({ ...local, firstName: e.target.value })}
              placeholder="e.g. John"
            />

            <label className="filter-label">Last Name</label>
            <input
              className="filter-input"
              value={local.lastName}
              onChange={(e) => setLocal({ ...local, lastName: e.target.value })}
              placeholder="e.g. Doe"
            />

            <label className="filter-label">Email</label>
            <input
              className="filter-input"
              value={local.email}
              onChange={(e) => setLocal({ ...local, email: e.target.value })}
              placeholder="e.g. john@example.com"
            />

            <label className="filter-label">Department</label>
            <select
              className="filter-input"
              value={local.department}
              onChange={(e) => setLocal({ ...local, department: e.target.value })}
            >
              <option value="">All Departments</option>
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <div className="filter-footer">
            <button className="btn-reset" onClick={handleReset}>Reset</button>
            <button className="btn-apply" onClick={handleApply}>Apply Filters</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterPopup;
