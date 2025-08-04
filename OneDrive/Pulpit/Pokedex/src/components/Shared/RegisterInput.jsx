import {
  StyledInput,
  StyledLabel,
  StyledP,
} from "../Styled Elements/StyledComponents";

const RegisterInput = ({ errors, ...rest }) => {
  return (
    <StyledLabel $input>
      <StyledInput {...rest} />
      <StyledP $error>{errors}</StyledP>
    </StyledLabel>
  );
};
export default RegisterInput;
