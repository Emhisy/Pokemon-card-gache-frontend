import { useEffect, useState } from 'react';
import './App.css';
import {
    CardOwnedComponent,
    ConnectionComponent,
    HeaderComponent,
    LadderComponent,
    LoadingComponent,
    MainComponent,
    PokemonComponent,
} from './components';
import { getPokemonUtil, loginToBackend } from './util';

function App() {
    const [pokemons, setPokemons] = useState({});
    const [isConnected, setIsConnected] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [header, setHeader] = useState('main');

    useEffect(() => {
        const loadInformation = async () => {
            const response = await loginToBackend();
            setIsConnected(response);
            setIsLoading(false);

            if (response) {
                setPokemons(await getPokemonUtil());
            }
        };
        loadInformation();
    }, []);

    if (isLoading) {
        return <LoadingComponent />;
    }

    if (!isConnected) {
        return <ConnectionComponent />;
    }

    if (header === 'main')
        return (
            <>
                <HeaderComponent setHeader={setHeader} />
                <MainComponent
                    setIsLoading={isConnected}
                    isConnected={isConnected}
                />
                {/* {Object.keys(pokemon).length &&
                (JSON.parse(localStorage.getItem('walking')) ?? true) ? (
                    <MovingPokemonComponent pokemon={pokemon} />
                ) : (
                    ''
                )} */}
            </>
        );
    if (header === 'my_cards')
        return (
            <>
                <HeaderComponent setHeader={setHeader} />
                <CardOwnedComponent />
            </>
        );
    if (header === 'my_pokemon')
        return (
            <>
                <HeaderComponent setHeader={setHeader} />
                <PokemonComponent
                    isConnected={isConnected}
                    pokemons={pokemons}
                />
            </>
        );
    if (header === 'ladders')
        return (
            <>
                <HeaderComponent setHeader={setHeader} />
                <LadderComponent />
            </>
        );
}

export default App;
