import './App.css';
import { useEffect, useState } from 'react';
import {
    CardOwnedComponent,
    ConnectionComponent,
    HeaderComponent,
    MainComponent,
} from './components';
import { getConnect } from './util';

function App() {
    const [isConnected, setIsConnected] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [header, setHeader] = useState('main');

    useEffect(() => {
        const loadInformation = async () => {
            setIsConnected(await getConnect());
            setIsLoading(false);
        };
        loadInformation();
    }, []);

    if (isLoading) {
        return <>loading</>;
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
            </>
        );
    if (header === 'my_cards')
        return (
            <>
                <HeaderComponent setHeader={setHeader} />
                <CardOwnedComponent />
            </>
        );
}

export default App;
