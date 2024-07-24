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
            }
            setLadder(await getLadder());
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
        <div className="flex justify-center items-center h-80">
            <button
                className="text-gray-900 bg-white border border-gray-300 focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700"
                onClick={handleInvocationClick}
            >
                Invocation
            </button>
        </div>
    );

    if (isLoading) {
        return <>loading</>;
    }

    if (!isConnected) {
        return ConnectionTemplate();
    }
    if (isTooSoon) {
        return (
            <Timer
                endTimestamp={
                    parseInt(localStorage.getItem('lastTimePull')) + pullTimer
                }
            />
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
                <div>
                    <Ladder results={ladder} />
                </div>
            </>
        );
    }
}

export default App;
