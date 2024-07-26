import React, { useEffect, useRef, useState } from 'react';

const getRandomPosition = (currentPosition, maxDistance) => {
    const h = window.innerHeight - 100; // Height of the viewport minus the height of the element
    const w = window.innerWidth - 100; // Width of the viewport minus the width of the element

    let nh =
        currentPosition[0] + (Math.random() * maxDistance * 2 - maxDistance);
    let nw =
        currentPosition[1] + (Math.random() * maxDistance * 2 - maxDistance);

    // Ensure the new position is within bounds
    nh = Math.max(0, Math.min(h, nh));
    nw = Math.max(0, Math.min(w, nw));

    return [nh, nw];
};

export const MovingPokemonComponent = ({ pokemon }) => {
    const img =
        JSON.parse(localStorage.getItem('sprite')) ?? true
            ? pokemon.sprite
            : pokemon.image;

    console.log(img, JSON.parse(localStorage.getItem('sprite')) ?? true);
    const refDiv = useRef(null);
    const [position, setPosition] = useState([
        window.innerHeight / 2 - 25,
        window.innerWidth / 2 - 25,
    ]);

    useEffect(() => {
        const maxDistance = 200; // Maximum distance the element can move in one step

        const animateDiv = () => {
            const newPosition = getRandomPosition(position, maxDistance);
            setPosition(newPosition);
        };

        if (refDiv.current) {
            refDiv.current.style.transition = 'top 3s, left 3s';
        }

        const interval = setInterval(() => {
            animateDiv();
        }, 3000);

        return () => clearInterval(interval);
    }, [position]);

    useEffect(() => {
        if (refDiv.current) {
            refDiv.current.style.top = `${position[0]}px`;
            refDiv.current.style.left = `${position[1]}px`;
        }
    }, [position]);

    return (
        <div>
            <img
                className="w-24 h-24"
                src={`${img}`}
                alt="pokemon"
                ref={refDiv}
                style={{
                    ...divStyle,
                    top: `${position[0]}px`,
                    left: `${position[1]}px`,
                }}
            />
        </div>
    );
};

const divStyle = {
    position: 'absolute',
};
