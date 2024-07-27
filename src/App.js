import './App.css';
import { useEffect, useState } from 'react';
import {
    MovingPokemonComponent,
    CardOwnedComponent,
    ConnectionComponent,
    HeaderComponent,
    MainComponent,
    VideoPlayer,
    PokemonComponent,
    LoadingComponent,
} from './components';
import { getConnect } from './util';
import { getPokemonUtil } from './util';

function App() {
    const [pokemon, setPokemon] = useState({});
    const [isConnected, setIsConnected] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [header, setHeader] = useState('main');

    useEffect(() => {
        const loadInformation = async () => {
            const response = await getConnect();
            setIsConnected(response);
            setIsLoading(false);

            if (response) {
                setPokemon(await getPokemonUtil());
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
                {Object.keys(pokemon).length &&
                (JSON.parse(localStorage.getItem('walking')) ?? true) ? (
                    <MovingPokemonComponent pokemon={pokemon} />
                ) : (
                    ''
                )}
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
                <PokemonComponent isConnected={isConnected} pokemon={pokemon} />
            </>
        );
}

export default App;
