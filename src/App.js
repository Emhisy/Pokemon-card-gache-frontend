import './App.css';
import { useEffect, useState } from 'react';
import { ConnectionComponent } from './components/connection.component';
import { invocation } from './util/invocation.util';
import PreInvocationComponent from './components/pre_invocation.component';
import ResultInvocationComponent from './components/result_invocation.component';
import { ConnectionTemplate } from './template/connection.template';
import Timer from './util/timer.util';
import { getLadder } from './util/ladder.util';
import { Ladder } from './components/ladder.component';

function App() {
    const [results, setResults] = useState([]);
    const [isConnected, setIsConnected] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [ladder, setLadder] = useState([]);
    const pullTimer = 60 * 5;
    const isTooSoon =
        pullTimer >=
        Math.floor(Date.now() / 1000) - localStorage.getItem('lastTimePull');

    useEffect(() => {
        const loadInformation = async () => {
            if (await ConnectionComponent()) {
                setIsConnected(true);
            } else {
                setLadder(await getLadder());
            }
            setIsLoading(false);
        };
        loadInformation();
    }, []);

    const handleInvocationClick = () => {
        const loadInformation = async () => {
            setIsLoading(true);
            const response = await invocation();
            setResults(response);
            setIsLoading(false);
        };
        loadInformation();
    };

    const invocationButton = (
        <>
            <div className="flex flex-col justify-center items-center h-80">
                <button
                    className="py-2 px-6 bg-white text-4xl text-gray-800 font-bold rounded border-b-2 border-green-500 hover:border-green-600 hover:bg-green-500 hover:text-white shadow-md inline-flex items-center font-space-mono"
                    onClick={handleInvocationClick}
                >
                    <span className="mr-2">Invocation</span>
                </button>
                <a
                    href="https://www.pokecardex.com/series/TWM"
                    className="mb-5 text-center text-lg  mt-4 hover:text-blue-500"
                >
                    liste des cartes
                </a>
            </div>
        </>
    );

    if (isLoading) {
        return <>loading</>;
    }

    if (!isConnected) {
        return ConnectionTemplate();
    }
    if (isTooSoon) {
        return (
            <>
                <Timer
                    endTimestamp={
                        parseInt(localStorage.getItem('lastTimePull')) +
                        pullTimer
                    }
                />
                <div>
                    <Ladder results={ladder} />
                </div>
            </>
        );
    }
    if (!results.length) {
        return (
            <>
                <div>{PreInvocationComponent(invocationButton)}</div>
                <div>
                    <Ladder results={ladder} />
                </div>
            </>
        );
    } else {
        return (
            <>
                <div>{ResultInvocationComponent(results)}</div>
            </>
        );
    }
}

export default App;
