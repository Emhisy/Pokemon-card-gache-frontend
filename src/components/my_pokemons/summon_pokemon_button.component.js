export const SummonPokemonButtonComponent = ({ onClick }) => {
    return (
        <div className="main-w mx-auto flex flex-col items-center justify-center">
            <img
                src={`/img/banner/banner-${
                    Math.floor(Math.random() * 4) + 1
                }.gif`}
                alt="summon"
                className="max-w-[1240px] sm:w-[70vw] w-[90vw] h-auto"
            />
            <div className="flex flex-col justify-center items-center mt-4">
                <button
                    className="py-2 px-6 bg-white text-4xl text-gray-800 font-bold rounded border-b-2 border-green-500 hover:border-green-600 hover:bg-green-500 hover:text-white shadow-md inline-flex items-center font-space-mono"
                    onClick={onClick}
                >
                    <span>Invocation</span>
                </button>
            </div>
        </div>
    );
};
