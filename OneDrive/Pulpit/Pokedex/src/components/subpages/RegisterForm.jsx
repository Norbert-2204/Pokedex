import { useForm } from "react-hook-form";
import { useLocaleFetch } from "../Custom Hooks/useLocaleFetch";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSnackbar } from "notistack";
import * as z from "zod/v4";
import {
  StyledDiv,
  StyledH1,
  StyledLabel,
} from "../Styled Elements/StyledComponents";
import RegisterInput from "../Shared/RegisterInput";
import Button from "../Shared/Button";

const url = "http://localhost:3001/Users";

const RegisterForm = () => {
  const { sendRequest } = useLocaleFetch("POST");
  const { enqueueSnackbar } = useSnackbar();

  const schema = z
    .object({
      name: z.string().min(3, "Name must have at least 3 letters."),
      email: z.string().email("Wrong email."),
      password: z
        .string()
        .regex(
          /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
          "Password must be at least 8 characters long and include at least one uppercase letter, number and special character."
        ),
      confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "Password must match.",
      path: ["confirmPassword"],
    });

  const {
    register,
    handleSubmit,
    formState: { errors },
    resetField,
    reset,
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      const res = await fetch(url);
      const Users = await res.json();

      const emailExist = Users.some((user) => user.email === data.email);
      if (emailExist) {
        enqueueSnackbar("This email already exist", { variant: "warning" });
        resetField("email");
        return;
      }

      sendRequest(url, {
        name: data.name,
        email: data.email,
        password: data.password,
        isLoggedIn: false,
      });
      enqueueSnackbar("Registration successful!", { variant: "success" });
      reset();
    } catch (error) {
      enqueueSnackbar(`Something went wrong with server: ${error.message}`, {
        variant: "error",
      });
    }
  };

  return (
    <StyledDiv $register>
      <StyledH1>Register Account</StyledH1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <StyledLabel $register>
          <RegisterInput
            $register
            type="text"
            {...register("name")}
            placeholder="Name"
            errors={errors.name?.message}
          />
          <RegisterInput
            $register
            type={"email"}
            {...register("email")}
            placeholder="Email"
            errors={errors.email?.message}
          />
          <RegisterInput
            $register
            type={"password"}
            {...register("password")}
            placeholder="Password"
            errors={errors.password?.message}
          />
          <RegisterInput
            $register
            type={"password"}
            {...register("confirmPassword")}
            placeholder="Repeat password"
            errors={errors.confirmPassword?.message}
          />
        </StyledLabel>
        <Button type="submit" variant="contained" sx={{ width: 150 }}>
          Confirm
        </Button>
      </form>
    </StyledDiv>
  );
};
export default RegisterForm;
