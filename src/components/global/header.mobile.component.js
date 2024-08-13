import { useState } from 'react';

export const HeaderMobileComponent = ({ setHeader }) => {
    const handleDisconnectClick = () => {
        localStorage.clear();
        window.location.reload();
    };

    return (
        <div className="fixed z-50 w-80 h-16 max-w-lg -translate-x-1/2 bg-white border border-gray-200 rounded-full bottom-4 left-1/2 dark:bg-gray-700 dark:border-gray-600">
            <div className="grid h-full max-w-lg grid-cols-5 mx-auto ">
                <div></div>
                <button
                    data-tooltip-target="tooltip-home"
                    type="button"
                    className="inline-flex flex-col items-center justify-center px-5 rounded-s-full hover:bg-gray-50 dark:hover:bg-gray-800 group"
                    onClick={() => setHeader('my_cards')}
                >
                    {/* CARDS */}
                    <svg
                        viewBox="0 0 256 256"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-8 h-8 mb-1 text-gray-500 dark:text-gray-400 "
                    >
                        <rect
                            fill="none"
                            height="128"
                            rx="8"
                            stroke="#000"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="24"
                            width="160"
                            x="28"
                            y="84"
                        />
                        <path
                            d="M64,44H220a8,8,0,0,1,8,8V176"
                            fill="none"
                            stroke="#000"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="24"
                        />
                    </svg>
                    <span className="sr-only">Cards</span>
                </button>
                <div
                    id="tooltip-home"
                    role="tooltip"
                    className="absolute z-10 invisible inline-block px-3 py-2 text-sm font-medium text-white transition-opacity duration-300 bg-gray-900 rounded-lg shadow-sm opacity-0 tooltip dark:bg-gray-700"
                >
                    Cards
                    <div className="tooltip-arrow" data-popper-arrow></div>
                </div>

                {/* HOME */}
                <div className="flex items-center justify-center">
                    <button
                        data-tooltip-target="tooltip-new"
                        type="button"
                        className="inline-flex items-center justify-center w-10 h-10 font-medium bg-blue-600 rounded-full hover:bg-blue-700 group focus:ring-4 focus:ring-blue-300 focus:outline-none dark:focus:ring-blue-800"
                        onClick={() => window.location.reload()}
                    >
                        <svg
                            className="w-5 h-5 mb-1 text-white dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-500"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                        >
                            <path d="m19.707 9.293-2-2-7-7a1 1 0 0 0-1.414 0l-7 7-2 2a1 1 0 0 0 1.414 1.414L2 10.414V18a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7.586l.293.293a1 1 0 0 0 1.414-1.414Z" />
                        </svg>
                        <span className="sr-only">New item</span>
                    </button>
                </div>
                <div
                    id="tooltip-new"
                    role="tooltip"
                    className="absolute z-10 invisible inline-block px-3 py-2 text-sm font-medium text-white transition-opacity duration-300 bg-gray-900 rounded-lg shadow-sm opacity-0 tooltip dark:bg-gray-700"
                >
                    Home
                    <div className="tooltip-arrow" data-popper-arrow></div>
                </div>

                {/* POKEMONS */}
                <button
                    data-tooltip-target="tooltip-profile"
                    type="button"
                    className="inline-flex flex-col items-center justify-center px-5 rounded-e-full hover:bg-gray-50 dark:hover:bg-gray-800 group"
                    onClick={() => setHeader('my_pokemon')}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="#000000"
                        width="40px"
                        viewBox="0 0 512 512"
                        data-name="Layer 1"
                        id="Layer_1"
                    >
                        <title />
                        <path d="M450.46,256.09C449.35,175.17,399.81,102.71,324,73.79,247.59,44.67,157.49,69,105.82,132.13,54.4,195,46.61,285.58,88.49,355.68c41.8,69.95,123.74,106,203.55,91.63,91-16.37,156.14-98.12,158.35-189.14A20.16,20.16,0,0,0,450.46,256.09ZM119.05,174.38C152.76,118,220.23,87,285,99.43c69.4,13.29,120.43,70.47,128.83,139H318.41c-8.26-27.36-32-48-62.62-48-29.65,0-55.15,20.65-63.11,48H97.74A158,158,0,0,1,119.05,174.38ZM286.13,256.1c-2,38.75-60.67,39.4-60.67,0S284.17,217.33,286.13,256.1Zm24,149.79C246.85,428.58,175,408.74,132.3,356.82a157.53,157.53,0,0,1-34.57-83H192.6c7.91,27.39,33.7,48,63.19,48,30.67,0,54.36-20.68,62.62-48h95.45C406.61,333,367.54,385.32,310.14,405.89Z" />
                    </svg>
                    <span className="sr-only">Pokemon</span>
                </button>
                <div
                    id="tooltip-profile"
                    role="tooltip"
                    className="absolute z-10 invisible inline-block px-3 py-2 text-sm font-medium text-white transition-opacity duration-300 bg-gray-900 rounded-lg shadow-sm opacity-0 tooltip dark:bg-gray-700"
                >
                    Pokemon
                    <div className="tooltip-arrow" data-popper-arrow></div>
                </div>

                {/* LOG OUT */}
                <button
                    data-tooltip-target="tooltip-profile"
                    type="button"
                    className="inline-flex flex-col items-center justify-center px-5 rounded-e-full hover:bg-gray-50 dark:hover:bg-gray-800 group"
                    onClick={handleDisconnectClick}
                >
                    <svg
                        className="w-7 h-7 mb-1 text-gray-500 dark:text-gray-400 "
                        version="1.1"
                        viewBox="0 0 18 18"
                        width="18px"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <title />
                        <desc />
                        <defs />
                        <g
                            fill="none"
                            fillRule="evenodd"
                            id="Page-1"
                            stroke="none"
                            strokeWidth="1"
                        >
                            <g
                                fill="#000000"
                                id="Core"
                                transform="translate(-87.000000, -213.000000)"
                            >
                                <g
                                    id="exit-to-app"
                                    transform="translate(87.000000, 213.000000)"
                                >
                                    <path
                                        d="M7.1,12.6 L8.5,14 L13.5,9 L8.5,4 L7.1,5.4 L9.7,8 L0,8 L0,10 L9.7,10 L7.1,12.6 L7.1,12.6 Z M16,0 L2,0 C0.9,0 0,0.9 0,2 L0,6 L2,6 L2,2 L16,2 L16,16 L2,16 L2,12 L0,12 L0,16 C0,17.1 0.9,18 2,18 L16,18 C17.1,18 18,17.1 18,16 L18,2 C18,0.9 17.1,0 16,0 L16,0 Z"
                                        id="Shape"
                                    />
                                </g>
                            </g>
                        </g>
                    </svg>
                    <span className="sr-only">Log out</span>
                </button>
                <div
                    id="tooltip-profile"
                    role="tooltip"
                    className="absolute z-10 invisible inline-block px-3 py-2 text-sm font-medium text-white transition-opacity duration-300 bg-gray-900 rounded-lg shadow-sm opacity-0 tooltip dark:bg-gray-700"
                >
                    Log out
                    <div className="tooltip-arrow" data-popper-arrow></div>
                </div>
            </div>
        </div>
    );
};
