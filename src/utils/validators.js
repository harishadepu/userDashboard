export const validateForm = (form) => {
  const errors = {};

  if (!form.firstName?.trim()) {
    errors.firstName = 'First name is required.';
  }

  if (!form.lastName?.trim()) {
    errors.lastName = 'Last name is required.';
  }

  if (!form.email?.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!form.department) {
    errors.department = 'Please choose a department.';
  }

  return errors;
};

export const hasErrors = (errors) => Object.values(errors).some(Boolean);
