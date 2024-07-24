import React, { useState, useEffect } from 'react';

const Timer = ({ endTimestamp }) => {
    const calculateTimeLeft = () => {
        const difference = endTimestamp - Math.floor(Date.now() / 1000);
        let timeLeft = {};

        if (difference > 0) {
            timeLeft = {
                J: Math.floor(difference / (60 * 60 * 24)),
                H: Math.floor((difference / (60 * 60)) % 24),
                M: Math.floor((difference / 60) % 60),
                S: Math.floor(difference % 60),
            };
        }

        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, [endTimestamp]);

    const timerComponents = [];

    const timeLeftKeys = Object.keys(timeLeft);

    timeLeftKeys.forEach((interval, index) => {
        if (!timeLeft[interval]) {
            return;
        }

        timerComponents.push(
            <span key={interval}>
                {timeLeft[interval]}
                {index < timeLeftKeys.length - 1 ? ':' : ''}
            </span>
        );
    });

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-lg">
                <h1 className="text-2xl font-bold mb-4 text-center">
                    Temps Restant
                </h1>
                <div className="text-4xl font-bold text-center">
                    {timerComponents.length ? (
                        timerComponents
                    ) : (
                        <span>Time's up!</span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Timer;
