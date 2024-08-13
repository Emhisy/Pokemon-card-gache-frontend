import { useState } from 'react';
import { ShinyStarComponent } from './shiny_start.component';

export const PokemonDetail = ({ pokemon }) => {
    const [isWalking, setIsWalking] = useState(
        JSON.parse(localStorage.getItem('walking')) ?? true
    );
    const [isSprite, setIsSprite] = useState(
        JSON.parse(localStorage.getItem('sprite')) ?? false
    );
    const handleSpriteClick = () => {
        localStorage.setItem('sprite', !isSprite);
        setIsSprite(!isSprite);
    };
    const handleWalkingClick = () => {
        localStorage.setItem('walking', !isWalking);
        setIsWalking(!isWalking);
    };
    return (
        <div className="flex flex-col items-center justify-center p-4 ">
            <div
                className="mb-5 py-2 px-6 bg-white text-xl text-gray-800 font-bold rounded border-b-2 border-green-500  shadow-md items-center font-space-mono"
                id="name"
            >
                {pokemon.name}
            </div>
            <ShinyStarComponent isShiny={pokemon.isShiny} />
            <img
                src={pokemon.artwork}
                alt="full"
                className="w-64 h-auto mb-4 border-4 border-gray-300 bg-gray-100 shadow-lg rounded-lg"
            />
            <img
                src={pokemon.sprite}
                alt="sprite"
                className="w-32 h-auto border-2 border-gray-400 bg-gray-100 shadow-md rounded-full"
            />
            <div className="flex flex-col space-y-4 mt-4">
                <div className="flex items-center">
                    <label className="mb-2 py-2 px-6 bg-white text-xl text-gray-800 font-bold rounded border-b-2 border-green-500 shadow-md items-center font-space-mono inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            className="sr-only peer"
                            onChange={handleSpriteClick}
                            checked={isSprite}
                        />
                        <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                        <span className="ml-3 text-sm font-medium text-gray-900">
                            Utiliser le sprite
                        </span>
                    </label>
                </div>

                <div className="flex items-center">
                    <label className="mb-2 py-2 px-6 bg-white text-xl text-gray-800 font-bold rounded border-b-2 border-green-500 shadow-md items-center font-space-mono inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            className="sr-only peer"
                            onChange={handleWalkingClick}
                            checked={isWalking}
                        />
                        <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                        <span className="ml-3 text-sm font-medium text-gray-900">
                            Activer la promenade
                        </span>
                    </label>
                </div>
            </div>
        </div>
    );
};
