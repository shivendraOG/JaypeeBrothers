const AUTH_CHANGE_EVENT = 'auth-change';

const dispatchAuthChange = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  }
};

export const getToken = () => {
  return localStorage.getItem('token');
};

export const setToken = (token) => {
  localStorage.setItem('token', token);
  dispatchAuthChange();
};

export const removeToken = () => {
  localStorage.removeItem('token');
  dispatchAuthChange();
};

export const getUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const setUser = (user) => {
  localStorage.setItem('user', JSON.stringify(user));
  dispatchAuthChange();
};

export const removeUser = () => {
  localStorage.removeItem('user');
  dispatchAuthChange();
};

export const logout = () => {
  removeToken();
  removeUser();
};

export const isAuthenticated = () => {
  return !!getToken();
};

export const getUserRole = () => {
  const user = getUser();
  return user?.role;
};

export const isDoctor = () => {
  return getUserRole() === 'doctor';
};

export const isPatient = () => {
  return getUserRole() === 'patient';
};

export const onAuthChange = (callback) => {
  if (typeof window !== 'undefined') {
    window.addEventListener(AUTH_CHANGE_EVENT, callback);
  }
};

export const offAuthChange = (callback) => {
  if (typeof window !== 'undefined') {
    window.removeEventListener(AUTH_CHANGE_EVENT, callback);
  }
};
