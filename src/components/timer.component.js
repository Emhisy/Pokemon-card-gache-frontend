import React, { useState, useEffect } from 'react';

const TimerComponent = ({ endTimestamp }) => {
    const calculateTimeLeft = () => {
        const difference = endTimestamp - Math.floor(Date.now() / 1000);
        let timeLeft = {};

        if (difference > 0) {
            timeLeft = {
                // J: Math.floor(difference / (60 * 60 * 24)),
                H: Math.floor((difference / (60 * 60)) % 24),
                M: Math.floor((difference / 60) % 60),
                S: Math.floor(difference % 60),
            };
        }

        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
    const [categoryClasses, setCategoryClasses] = useState({});

    useEffect(() => {
        const timer = setInterval(() => {
            const timeLeft = calculateTimeLeft();
            setTimeLeft(timeLeft);

            if (Object.keys(timeLeft).length === 0) {
                clearInterval(timer);
                window.location.reload(); // Refresh the page when time is up
            }
        }, 1000);

        setCategoryClasses({
            H: `category-${Math.floor(Math.random() * 19) + 1}`,
            M: `category-${Math.floor(Math.random() * 19) + 1}`,
            S: `category-${Math.floor(Math.random() * 19) + 1}`,
        });

        return () => clearInterval(timer);
    }, [endTimestamp]);

    const padWithZero = (number) => {
        return number.toString().padStart(2, '0');
    };

    const timerComponents = Object.keys(timeLeft).map((interval) => (
        <div
            key={interval}
            className={`flex flex-col items-center p-2 sm:p-4 m-2 sm:m-4 w-24 h-24 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-lg justify-center ${categoryClasses[interval]}`}
        >
            <div className="overlay relative w-full h-full flex items-center justify-center">
                <span className="text-4xl sm:text-6xl md:text-8xl font-bold">
                    {padWithZero(timeLeft[interval])}
                </span>
            </div>
        </div>
    ));

    return (
        <div
            id="clock"
            className="flex items-center justify-center min-h-screen"
        >
            <div className="flex flex-wrap justify-center">
                {timerComponents.length ? (
                    timerComponents
                ) : (
                    <span>Time's up!</span>
                )}
            </div>
        </div>
    );
};

export { TimerComponent };
