import { useForm } from "react-hook-form";
import { useLocaleFetch } from "../Custom Hooks/useLocaleFetch";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSnackbar } from "notistack";
import { LoggedContext } from "../Context/LoggedInProvider";
import * as z from "zod/v4";
import {
  StyledDiv,
  StyledH1,
  StyledInput,
  StyledLabel,
} from "../Styled Elements/StyledComponents";
import Button from "../Shared/Button";
import capitalize from "../Utils/Capitalize";
import { useNavigate } from "react-router-dom";

const url = "http://localhost:3001/Users";

const Login = () => {
  const { sendRequest: fetchUsers } = useLocaleFetch();
  const { sendRequest: updateUser } = useLocaleFetch("PATCH");
  const { enqueueSnackbar } = useSnackbar();
  const { setLoggedIn } = LoggedContext();
  const navigate = useNavigate();

  const schema = z.object({
    email: z.string(),
    password: z.string(),
  });

  const { register, handleSubmit, reset } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (local) => {
    const users = await fetchUsers(url);
    if (!users) {
      enqueueSnackbar("Something went wrong with server", { variant: "error" });
      return;
    }

    const user = users.find(
      (u) => u.email === local.email && u.password === local.password
    );
    if (!user) {
      enqueueSnackbar("Invalid email or password", { variant: "error" });
      return;
    }

    await updateUser(`${url}/${user.id}`, {
      isLoggedIn: true,
    });
    setLoggedIn(user);
    localStorage.setItem("loggedUser", JSON.stringify(user));
    navigate("/");
    reset();

    enqueueSnackbar(`Login success! Welcome ${capitalize(user.name)}!`, {
      variant: "success",
    });
  };

  return (
    <StyledDiv $register>
      <StyledH1>Login</StyledH1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <StyledLabel $login>
          <StyledInput
            $register
            type="email"
            {...register("email")}
            placeholder="Email"
          />
          <StyledInput
            $register
            type="password"
            {...register("password")}
            placeholder="Password"
          />
        </StyledLabel>
        <StyledLabel>
          <Button type="submit" variant="contained">
            Zaloguj
          </Button>
        </StyledLabel>
      </form>
    </StyledDiv>
  );
};
export default Login;
