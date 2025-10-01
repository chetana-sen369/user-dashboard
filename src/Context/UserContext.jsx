import React, { createContext } from "react";
import UseUsers from "../hooks/UseUsers";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const { users, loading, error } = UseUsers();

  return (
    <UserContext.Provider value={{ users, loading, error }}>
      {children}
    </UserContext.Provider>
  );
};