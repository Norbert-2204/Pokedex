import {
  StyledDiv,
  StyledH3,
  StyledP,
} from "../Styled Elements/StyledComponents";

const PokeDetails = ({ greyed, title }) => {
  return (
    <StyledDiv $info>
      <StyledP>{greyed}</StyledP>
      <StyledH3>{title}</StyledH3>
    </StyledDiv>
  );
};
export default PokeDetails;
