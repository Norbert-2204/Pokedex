import Pokemon from "../Shared/Pokemon";
import { StyledDiv, StyledH1 } from "../Styled Elements/StyledComponents";
import { useFetch } from "../Custom Hooks/useFetch";

const url = "https://pokeapi.co/api/v2/pokemon?limit=150";

const MainPage = () => {
  const { pokemon, isLoading } = useFetch(url);

  return (
    <StyledDiv $main>
      {isLoading && <StyledH1>Searching for pokemons...</StyledH1>}
      {!isLoading &&
        pokemon.map((pok) => {
          return (
            <Pokemon
              key={pok.name}
              name={pok.name}
              img={pok.img}
              weight={pok.weight}
              height={pok.height}
              baseExperience={pok.baseExperience}
              abilities={pok.abilities}
            />
          );
        })}
    </StyledDiv>
  );
};
export default MainPage;
