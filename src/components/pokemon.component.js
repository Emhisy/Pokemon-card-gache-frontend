import { useState } from 'react';
import {
    TimerComponent,
    SummonPokemonButtonComponent,
    PokemonDetail,
    SummonResultComponent,
    LoadingComponent,
} from '../components/index';
import { summonPokemonUtil } from '../util';

export const PokemonComponent = ({ isConnected, pokemon }) => {
    const pullTimer = parseInt(localStorage.getItem('summonTimer'));
    const lastTimeSummon = parseInt(localStorage.getItem('lastTimeSummon'), 10);
    const isTooSoon =
        pullTimer >= Math.floor(Date.now() / 1000) - lastTimeSummon;
    const [isLoading, setIsLoading] = useState(false);
    const [pokemonSummoned, setPokemonSummoned] = useState({});

    const handleInvocationClick = async () => {
        setIsLoading(true);
        setPokemonSummoned(await summonPokemonUtil());
        setIsLoading(false);
    };

    if (!Object.keys(pokemonSummoned).length) {
        return (
            <>
                <div className="pt-20">
                    {isLoading ? <LoadingComponent /> : ''}
                    {isTooSoon ? (
                        <TimerComponent
                            endTimestamp={lastTimeSummon + pullTimer}
                        />
                    ) : (
                        <SummonPokemonButtonComponent
                            onClick={handleInvocationClick}
                        />
                    )}
                </div>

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
        <div className="pt-20">
            {isLoading ? <LoadingComponent /> : ''}
            <SummonResultComponent pokemonSummoned={pokemonSummoned} />
        </div>
    );
};
