import { keepPokemonUtil } from '../../util';
import { ShinyStarComponent } from '../pokemon/shiny_star.component';
import { SummonAnimationComponent } from './summun_animation.component';

export const SummonResultComponent = ({ pokemonSummoned }) => {
    const handleKeepClick = async () => {
        await keepPokemonUtil(pokemonSummoned.id);
        window.location.reload();
    };
    return (
        <>
            <SummonAnimationComponent
                status={pokemonSummoned.status}
                isShiny={pokemonSummoned.isShiny}
            />
            <div className="flex flex-col items-center justify-center p-6 min-h-screen">
                <div className="mb-8 text-2xl font-bold text-gray-800">
                    {pokemonSummoned.name}
                </div>

                <ShinyStarComponent isShiny={pokemonSummoned.isShiny} />
                <img
                    src={pokemonSummoned.artwork}
                    alt="full"
                    className="w-64 h-auto mb-4 border-4 border-gray-300 bg-gray-100 shadow-lg rounded-lg"
                />
                <img
                    src={pokemonSummoned.sprite}
                    alt="sprite"
                    className="w-32 h-auto border-2 border-gray-400 bg-gray-100 shadow-md rounded-full mb-8"
                />

                <div className="flex space-x-4">
                    <button
                        className="py-2 px-6 bg-white text-4xl text-gray-800 font-bold rounded border-b-2 border-green-500 hover:border-green-600 hover:bg-green-500 hover:text-white shadow-md inline-flex items-center font-space-mono"
                        onClick={handleKeepClick}
                    >
                        Garder
                    </button>
                    <button
                        className="py-2 px-6 bg-white text-4xl text-gray-800 font-bold rounded border-b-2 border-green-500 hover:border-green-600 hover:bg-green-500 hover:text-white shadow-md inline-flex items-center font-space-mono"
                        onClick={() => window.location.reload()}
                    >
                        Relâcher
                    </button>
                </div>
            </div>
        </>
    );
};
