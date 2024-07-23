import './App.css';
import { useEffect, useState } from 'react';
import { ConnectionComponent } from './components/connection.component';
import { invocation } from './components/invocation.component';
import PreInvocationComponent from './components/pre_invocation.component';
import ResultInvocationComponent from './components/result_invocation.component';
import { ConnectionTemplate } from './template/connection.template';

function App() {
    const [results, setResults] = useState([]);
    const [isConnected, setIsConnected] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadInformation = async () => {
            if (await ConnectionComponent()) {
                setIsConnected(true);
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
        <button
            className="text-gray-900 bg-white border border-gray-300 focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700"
            onClick={handleInvocationClick}
        >
            invoke
        </button>
    );

    if (isLoading) {
        return <>loading</>;
    }

    if (!isConnected) {
        return ConnectionTemplate();
    }

    if (!results.length) {
        return <div>{PreInvocationComponent(invocationButton)}</div>;
    } else {
        return <div>{ResultInvocationComponent(results)}</div>;
    }
}

export default App;
