import { createContext, useState } from "react";

const Auth = createContext();

const AuthProvider = ({ children }) => {
  const [registeredUsers, setRegisteredUsers] = useState(
    JSON.parse(localStorage.getItem("registeredUsers")) || [],
  );

  const [loggedInUsers, setLoggedInUsers] = useState(
    JSON.parse(localStorage.getItem("loggedInUsers")),
  );

  return (
    <AuthProvider
      value={[
        registeredUsers,
        setRegisteredUsers,
        loggedInUsers,
        setLoggedInUsers,
      ]}
    >
      {children}
    </AuthProvider>
  );
};
