export const getInitials = (firstName = '', lastName = '') => {
  const first = firstName.trim().charAt(0).toUpperCase();
  const last = lastName.trim().charAt(0).toUpperCase();
  return `${first}${last || ''}` || 'U';
};

const COLORS = [
  '#4f46e5',
  '#ec4899',
  '#f97316',
  '#22c55e',
  '#eab308',
  '#0ea5e9',
  '#8b5cf6',
  '#14b8a6',
];

export const avatarColor = (value) => {
  const index = Number(value) && Number(value) > 0 ? Number(value) - 1 : 0;
  return COLORS[index % COLORS.length];
};
