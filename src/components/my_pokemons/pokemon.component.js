import { PokemonTeamComponent } from './pokemon_team.component';

export const PokemonComponent = ({ pokemons }) => {
    return (
        <>
            <PokemonTeamComponent pokemons={pokemons} />
        </>
    );
};
