export const CardsPullButtonComponent = ({ onClick }) => {
    return (
        <div className="main-w mx-auto flex flex-col items-center justify-center">
            <a
                href={localStorage.getItem('setUrl')}
                target="_blank"
                rel="noreferrer"
            >
                <img src={'/img/banner/sv4pt5.jpg'} alt="summon" />
            </a>
            <div className="flex flex-col justify-center items-center mt-4">
                <button
                    className="py-2 px-6 bg-white text-4xl text-gray-800 font-bold rounded border-b-2 border-green-500 hover:border-green-600 hover:bg-green-500 hover:text-white shadow-md inline-flex items-center font-space-mono"
                    onClick={onClick}
                >
                    <span className="mr-2">Ouverture Booster</span>
                </button>
            </div>
        </div>
    );
};
