import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('cm_auth_user');
    const savedToken = localStorage.getItem('cm_auth_token');
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
      setToken(savedToken);
      setIsAuthenticated(true);
    }
  }, []);

  const login = (userData, jwtToken) => {
    setUser(userData);
    setToken(jwtToken);
    setIsAuthenticated(true);
    localStorage.setItem('cm_auth_user', JSON.stringify(userData));
    localStorage.setItem('cm_auth_token', jwtToken);
  };

  const updateUser = (patch) => {
    const next = { ...(user || {}), ...patch };
    setUser(next);
    try { localStorage.setItem('cm_auth_user', JSON.stringify(next)); } catch (e) {}
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
    localStorage.removeItem('cm_auth_user');
    localStorage.removeItem('cm_auth_token');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, token, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;