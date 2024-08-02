import { useEffect } from 'react';
import { getLadder, drawCardUtil } from '../util/index';
import {
    LadderComponent,
    TimerComponent,
    CardsPullButtonComponent,
    CardsPullResultComponent,
    LoadingComponent,
} from '../components/index';
import { useState } from 'react';

export const MainComponent = ({ isConnected }) => {
    const pullTimer = 60 * 30;
    const lastTimePull = parseInt(localStorage.getItem('lastTimePull'), 10);
    const isTooSoon = pullTimer >= Math.floor(Date.now() / 1000) - lastTimePull;
    const [hasSummoned, setHasSummoned] = useState(false);
    const [results, setResults] = useState([]);
    const [ladder, setLadder] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (isConnected) {
            const loadInformation = async () => {
                setLadder(await getLadder());
            };
            loadInformation();
        }
    }, [isConnected]);

    const handleInvocationClick = async () => {
        setIsLoading(true);
        setResults(await drawCardUtil());
        setIsLoading(false);

        // localStorage.setItem('lastTimePull', Math.floor(Date.now() / 1000));
    };

    if (isTooSoon) {
        return (
            <>
                <TimerComponent endTimestamp={lastTimePull + pullTimer} />
                <div>
                    <LadderComponent results={ladder} />
                </div>
            </>
        );
    }

    if (!results.length) {
        return (
            <>
                <div className="pt-20">
                    {isLoading ? (
                        <LoadingComponent />
                    ) : (
                        <CardsPullButtonComponent
                            onClick={handleInvocationClick}
                        />
                    )}
                </div>
                <div>
                    <LadderComponent results={ladder} />
                </div>
            </>
        );
    } else {
        if (isLoading) {
            return <LoadingComponent />;
        }
        return <CardsPullResultComponent results={results} />;
    }
};
