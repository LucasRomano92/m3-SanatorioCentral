import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const stored = localStorage.getItem('user');
  const parsed = stored ? JSON.parse(stored) : null;

  const [user, setUser] = useState(parsed);
  const [userAppointments, setUserAppointments] = useState(parsed?.appointments || []);

  const loginUser = async (userData) => {
    setUser(userData);
    setUserAppointments(userData.appointments || []);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logoutUser = () => {
    setUser(null);
    setUserAppointments([]);
    localStorage.removeItem('user');
  };

  const updateAppointments = (newAppointments) => {
    setUserAppointments(newAppointments);
    if (user) {
      const updatedUser = { ...user, appointments: newAppointments };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  return (
    <UserContext.Provider value={{
      user,
      setUser,
      userAppointments,
      setUserAppointments,
      loginUser,
      logoutUser,
      updateAppointments
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
