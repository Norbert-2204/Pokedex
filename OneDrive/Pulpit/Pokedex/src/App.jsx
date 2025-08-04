import { useState } from "react";
import { ThemeProvider, createGlobalStyle } from "styled-components";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoggedInProvider from "./components/Context/LoggedInProvider";
import Header from "./components/Header";
import Login from "./components/subpages/Login";
import MainPage from "./components/subpages/MainPage";
import RegisterForm from "./components/subpages/RegisterForm";

const light = {
  background: "#fff",
  color: "#000",
  header: "#d1d1d1ff",
  register: "#ffffffff",
  border: "#000000",
};

const dark = {
  background: "#374151",
  color: "#fff",
  header: "#3f3f3fff",
  register: "#374151",
  border: "#c9c9c9ff",
};

const GlobalStyle = createGlobalStyle`

body {
background-color: ${(props) => props.theme.background};
color: ${(props) => props.theme.color};
}
`;

function App() {
  const [darkMode, setDarkMode] = useState(null);

  const toggleTheme = () => setDarkMode((prev) => !prev);

  return (
    <>
      <BrowserRouter>
        <LoggedInProvider>
          <ThemeProvider theme={darkMode ? dark : light}>
            <GlobalStyle />
            <Header darkMode={darkMode} toggleTheme={toggleTheme} />
            <Routes>
              <Route path="/" element={<MainPage />} />
              <Route path="/Register" element={<RegisterForm />} />
              <Route path="/Login" element={<Login />} />
            </Routes>
          </ThemeProvider>
        </LoggedInProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
