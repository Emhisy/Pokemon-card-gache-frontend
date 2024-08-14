export const PokemonTeamComponent = ({ pokemons }) => {
    return (
        <div id="team" className="mx-auto  min-h-screen main-w pt-40">
            <div className="flex flex-row gap-y-20 flex-wrap justify-around pb-40 items-center">
                {pokemons.map((pokemon) => (
                    <PokemonSlotComponent pokemon={pokemon} />
                ))}
            </div>
        </div>
    );
};

const PokemonSlotComponent = ({ pokemon }) => {
    const getImageUrl = (pokemonId, isShiny = false) => {
        const baseUrl =
            'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/';
        return `${baseUrl}${isShiny ? 'shiny/' : ''}${pokemonId}.png`;
    };

    return (
        <div class="col w-72 m-4 ">
            <div
                class={`pokemon-element-teaser layout-0 type-${pokemon.types[0]}`}
            >
                <div class="overlay">
                    <span class="id-block">#{pokemon.id}</span>
                </div>
                <div class="teaser-top-block">
                    <span class="name">{pokemon.name}</span>
                    <span class="tag flex flex-row gap-2">
                        {pokemon.types.map((type) => (
                            <div
                                className={`text-center w-20 py-1 type-${type} rounded-lg font-bold`}
                            >
                                {type}
                            </div>
                        ))}
                    </span>
                </div>
                <div class="teaser-image-block">
                    <img
                        src={getImageUrl(pokemon.id, pokemon.isShiny)}
                        alt={pokemon.name}
                    />
                </div>
            </div>
        </div>
    );
};
