import { LoggedContext } from "./Context/LoggedInProvider.jsx";
import { useNavigate } from "react-router-dom";
import capitalize from "./Utils/Capitalize.js";
import { useSnackbar } from "notistack";
import Button from "./Shared/Button.jsx";
import {
  StyledDiv,
  StyledP,
  SliderInput,
  StyledLabel,
  SliderTrack,
  StyledH1,
} from "./Styled Elements/StyledComponents.js";

const Header = ({ darkMode, toggleTheme }) => {
  const navigate = useNavigate();
  const { loggedIn, logoff } = LoggedContext();
  const { enqueueSnackbar } = useSnackbar();
  const handleLogout = () => {
    logoff();
    localStorage.removeItem("loggedUser");
    navigate("/");
    enqueueSnackbar("Successfully logged out", { variant: "success" });
  };

  return (
    <StyledDiv $header>
      <StyledH1 $home onClick={() => navigate("/")}>
        Pokedex
      </StyledH1>
      <StyledDiv $headerSection>
        <StyledDiv $headerGap>
          {loggedIn && <StyledP>{capitalize(loggedIn.name)}</StyledP>}
          <StyledDiv $slider>
            <StyledLabel $slider>
              <SliderInput
                $slider
                type="checkbox"
                checked={darkMode}
                onChange={toggleTheme}
              />
              <SliderTrack $dark={darkMode} />
            </StyledLabel>
          </StyledDiv>
        </StyledDiv>

        {loggedIn && (
          <StyledDiv $headerGap>
            <Button variant="contained" sx={{ width: 150 }}>
              Ulubione
            </Button>
            <Button variant="contained" sx={{ width: 150 }}>
              Arena
            </Button>
            <Button variant="contained" sx={{ width: 150 }}>
              Ranking
            </Button>
            <Button variant="contained" sx={{ width: 150 }}>
              Edycja
            </Button>
            <Button
              onClick={handleLogout}
              variant="contained"
              sx={{ width: 150 }}
            >
              Wyloguj
            </Button>
          </StyledDiv>
        )}
        {!loggedIn && (
          <StyledDiv $headerGap>
            <Button
              onClick={() => navigate("/Login")}
              variant="contained"
              sx={{ width: 150 }}
            >
              Zaloguj
            </Button>
            <Button
              onClick={() => navigate("/Register")}
              variant="contained"
              sx={{ width: 150 }}
            >
              Rejestracja
            </Button>
          </StyledDiv>
        )}
      </StyledDiv>
    </StyledDiv>
  );
};
export default Header;
