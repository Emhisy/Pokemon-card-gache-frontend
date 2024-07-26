import { useState } from 'react';
import {
    TimerComponent,
    SummonPokemonButtonComponent,
    PokemonDetail,
    SummonResultComponent,
} from '../components/index';
import { summonPokemonUtil } from '../util';

export const PokemonComponent = ({ isConnected, pokemon }) => {
    const pullTimer = 60 * 60 * 24;
    const lastTimeSummon =
        parseInt(localStorage.getItem('lastTimeSummon'), 10) ?? 0;
    const isTooSoon =
        pullTimer >= Math.floor(Date.now() / 1000) - lastTimeSummon;
    const [isLoading, setIsLoading] = useState(false);
    const [pokemonSummoned, setPokemonSummoned] = useState({});

    const handleInvocationClick = async () => {
        setIsLoading(true);
        setPokemonSummoned(await summonPokemonUtil());
        setIsLoading(false);
    };

    // console.log(isTooSoon, )
    if (!Object.keys(pokemonSummoned).length) {
        return (
            <>
                {isTooSoon ? (
                    <TimerComponent endTimestamp={lastTimeSummon + pullTimer} />
                ) : (
                    <SummonPokemonButtonComponent
                        onClick={handleInvocationClick}
                    />
                )}

                {Object.keys(pokemon).length ? (
                    <div>
                        <PokemonDetail pokemon={pokemon} />
                    </div>
                ) : (
                    ''
                )}
            </>
        );
    }
    return (
        <div>
            <SummonResultComponent pokemonSummoned={pokemonSummoned} />
        </div>
    );
};
