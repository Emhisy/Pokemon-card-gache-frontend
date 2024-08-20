import { PokemonComponent } from './pokemon.component';

export const PokemonTeamComponent = ({ pokemons }) => {
    return (
        <div className="mx-auto min-h-screen main-w sm:py-20 pb-28 pt-3">
            <div className="flex flex-row gap-y-20 flex-wrap justify-around items-center py-2 md:py-14 rounded-2xl">
                {pokemons.map((pokemon) => (
                    <PokemonComponent pokemon={pokemon} />
                ))}
            </div>
        </div>
    );
};
