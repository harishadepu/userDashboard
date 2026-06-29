import React, { useState, useEffect, useRef } from 'react';
import { DEPARTMENTS } from '../utils/constants';
import { validateForm, hasErrors } from '../utils/validators';
import './UserForm.css';

const EMPTY = { firstName: '', lastName: '', email: '', department: '' };

const UserForm = ({ user, onSave, onClose, loading }) => {
  const isEdit = Boolean(user);
  const firstInputRef = useRef(null);

  const [form, setForm] = useState(() =>
    isEdit
      ? {
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          department: user.department,
        }
      : { ...EMPTY }
  );
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Reset form when user changes
  useEffect(() => {
    setForm(
      user
        ? {
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            department: user.department,
          }
        : { ...EMPTY }
    );
    setErrors({});
    setTouched({});
    if (firstInputRef.current) {
      firstInputRef.current.focus();
    }
  }, [user]);

  // Prevent background scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const handleChange = (field, value) => {
    setForm((prevForm) => {
      const updatedForm = { ...prevForm, [field]: value };
      if (touched[field]) {
        const errs = validateForm(updatedForm);
        setErrors((prev) => ({ ...prev, [field]: errs[field] }));
      }
      return updatedForm;
    });
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const errs = validateForm(form);
    setErrors((prev) => ({ ...prev, [field]: errs[field] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // ✅ prevent page reload
    const allTouched = {
      firstName: true,
      lastName: true,
      email: true,
      department: true,
    };
    setTouched(allTouched);
    const errs = validateForm(form);
    setErrors(errs);
    if (hasErrors(errs)) return;
    onSave(form);
  };

  const Field = ({ name, label, type = 'text', children }) => (
    <div
      className={`form-field ${
        errors[name] && touched[name] ? 'has-error' : ''
      }`}
    >
      <label className="form-label">
        {label} <span className="required">*</span>
      </label>
      {children || (
        <input
          ref={name === 'firstName' ? firstInputRef : null}
          className="form-input"
          type={type}
          value={form[name] || ''}
          onChange={(e) => handleChange(name, e.target.value)}
          onBlur={() => handleBlur(name)}
          placeholder={label}
        />
      )}
      {errors[name] && touched[name] && (
        <span className="form-error">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {errors[name]}
        </span>
      )}
    </div>
  );

  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal">
        <div className="modal-header">
          <div>
            <h2 className="modal-title">
              {isEdit ? 'Edit User' : 'Add New User'}
            </h2>
            <p className="modal-subtitle">
              {isEdit
                ? `Editing ${user.firstName} ${user.lastName}`
                : 'Fill in the details below'}
            </p>
          </div>
          <button className="modal-close" onClick={onClose}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* ✅ Wrapped in <form> */}
        <form className="modal-body" onSubmit={handleSubmit}>
          <div className="form-row">
            <Field name="firstName" label="First Name" />
            <Field name="lastName" label="Last Name" />
          </div>

          <Field name="email" label="Email Address" type="email" />

          <Field name="department" label="Department">
            <select
              className={`form-input ${
                errors.department && touched.department ? 'error' : ''
              }`}
              value={form.department}
              onChange={(e) => handleChange('department', e.target.value)}
              onBlur={() => handleBlur('department')}
            >
              <option value="">Select department…</option>
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            {errors.department && touched.department && (
              <span className="form-error">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {errors.department}
              </span>
            )}
          </Field>

          <div className="modal-footer">
            <button
              type="button"
              className="btn-cancel"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
            <button type="submit" className="btn-save" disabled={loading}>
              {loading ? (
                <span className="spinner" />
              ) : (
                <>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    {isEdit ? (
                      <>
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </>
                    ) : (
                      <>
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </>
                    )}
                  </svg>
                  {isEdit ? 'Save Changes' : 'Create User'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserForm;
