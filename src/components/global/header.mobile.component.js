export const HeaderMobileComponent = ({ setHeader }) => {
    const navbar = [
        {
            onClick: () => setHeader('main'),
            label: 'Accueil',
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-house"
                >
                    <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                    <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                </svg>
            ),
        },
        {
            onClick: () => setHeader('ladders'),
            label: 'Ladder',
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-history"
                >
                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                    <path d="M3 3v5h5" />
                    <path d="M12 7v5l4 2" />
                </svg>
            ),
        },
        {
            onClick: () => setHeader('my_cards'),
            label: 'Cartes',
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-gallery-horizontal-end"
                >
                    <path d="M2 7v10" />
                    <path d="M6 5v14" />
                    <rect width="12" height="18" x="10" y="3" rx="2" />
                </svg>
            ),
        },
        {
            onClick: () => setHeader('my_pokemon'),
            label: 'Poké',
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-circle-stop"
                >
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="4" />
                    <line x1="2" x2="7" y1="12" y2="12" />
                    <line x1="17" x2="22" y1="12" y2="12" />
                </svg>
            ),
        },
    ];

    return (
        <div className="fixed bottom-0 w-full z-50">
            <div className="px-7 bg-white shadow-lg">
                <div className="flex">
                    {navbar.map((tile, index) => (
                        <div key={index} className="flex-1 group">
                            <div
                                className="flex flex-col items-center justify-center text-center mx-auto px-4 pt-2 w-full text-gray-400 group-hover:text-indigo-500 cursor-pointer"
                                onClick={tile.onClick}
                            >
                                <i className="text-2xl mb-1">{tile.icon}</i>
                                <span className="block text-xs pb-2">
                                    {tile.label}
                                </span>
                                <span className="block w-5 mx-auto h-1 group-hover:bg-indigo-500 rounded-full"></span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
