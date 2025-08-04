import {
  StyledDiv,
  StyledH2,
  StyledImg,
} from "../Styled Elements/StyledComponents";
import PokeDetails from "./PokeDetails";
import capitalize from "../Utils/Capitalize";

const Pokemon = ({ name, img, weight, height, baseExperience, abilities }) => {
  return (
    <StyledDiv $pokeBlock $pokePage>
      <StyledDiv $pokeBlock>
        <img src={img} />
        <StyledH2>{capitalize(name)}</StyledH2>
      </StyledDiv>
      <StyledDiv $pokeDetails>
        <PokeDetails greyed={height} title="Height" />
        <PokeDetails greyed={baseExperience} title={"Base experience"} />
        <PokeDetails greyed={weight} title="Weight" />
        <PokeDetails greyed={abilities} title="Abilities" />
      </StyledDiv>
    </StyledDiv>
  );
};
export default Pokemon;
