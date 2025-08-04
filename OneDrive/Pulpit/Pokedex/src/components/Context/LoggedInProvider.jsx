import { createContext, useContext, useEffect, useState } from "react";
import { useLocaleFetch } from "../Custom Hooks/useLocaleFetch";

const LoggedInContext = createContext();
export const LoggedContext = () => useContext(LoggedInContext);

const LoggedInProvider = ({ children }) => {
  const [loggedIn, setLoggedIn] = useState(null);
  const { sendRequest: checkLogged } = useLocaleFetch();
  const { sendRequest: logedOut } = useLocaleFetch("PATCH");
  useEffect(() => {
    const getUsers = async () => {
      const savedUser = localStorage.getItem("loggedUser");
      if (savedUser) {
        setLoggedIn(JSON.parse(savedUser));
        return;
      }
      const response = await checkLogged(
        "http://localhost:3001/Users?isLoggedIn=true"
      );
      setLoggedIn(response?.[0]);
    };
    getUsers();
  }, []);

  const logoff = async () => {
    if (!loggedIn) return;

    logedOut(`http://localhost:3001/Users/${loggedIn.id}`, {
      isLoggedIn: false,
    });

    setLoggedIn(null);
  };

  return (
    <LoggedInContext.Provider value={{ loggedIn, setLoggedIn, logoff }}>
      {children}
    </LoggedInContext.Provider>
  );
};
export default LoggedInProvider;
