import { saveToStorage, getFromStorage, removeFromStorage } from './localStorage';

const USERS_KEY = 'pkh_users';
const CURRENT_USER_KEY = 'pkh_current_user';

export const signup = (username, email, password) => {
  const users = getFromStorage(USERS_KEY, []);
  
  if (users.find(u => u.email === email)) {
    return { success: false, message: 'User with this email already exists' };
  }

  const newUser = {
    id: Date.now().toString(),
    username,
    email,
    password // In a real app, never store plain text passwords!
  };

  users.push(newUser);
  saveToStorage(USERS_KEY, users);
  
  // Auto login after signup
  saveToStorage(CURRENT_USER_KEY, { id: newUser.id, username: newUser.username, email: newUser.email });
  return { success: true };
};

export const login = (email, password) => {
  const users = getFromStorage(USERS_KEY, []);
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    saveToStorage(CURRENT_USER_KEY, { id: user.id, username: user.username, email: user.email });
    return { success: true };
  }
  
  return { success: false, message: 'Invalid email or password' };
};

export const logout = () => {
  removeFromStorage(CURRENT_USER_KEY);
};

export const getCurrentUser = () => {
  return getFromStorage(CURRENT_USER_KEY);
};

export const isAuthenticated = () => {
  return !!getCurrentUser();
};
