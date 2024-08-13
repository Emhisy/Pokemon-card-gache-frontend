import { useEffect, useState } from 'react';
import './App.css';
import {
    CardOwnedComponent,
    ConnectionComponent,
    HeaderComponent,
    LoadingComponent,
    MainComponent,
    MovingPokemonComponent,
    PokemonComponent,
} from './components';
import { getPokemonUtil } from './util';
import { connect } from './util/connection.util';

function App() {
    const [pokemon, setPokemon] = useState({});
    const [isConnected, setIsConnected] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [header, setHeader] = useState('main');

    useEffect(() => {
        const loadInformation = async () => {
            const response = await connect();
            console.log(response);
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
