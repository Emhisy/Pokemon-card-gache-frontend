import { PokemonComponent } from './pokemon.component';

export const PokemonTeamComponent = ({ pokemons }) => {
    return (
        <div className="mx-auto  min-h-screen main-w sm:pt-20">
            <div className="flex flex-row gap-y-20 flex-wrap justify-around pb-28 items-center">
                {pokemons.map((pokemon) => (
                    <PokemonComponent pokemon={pokemon} />
                ))}
            </div>
        </div>
    );
};
