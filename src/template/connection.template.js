import { ConnectionComponent } from '../components/connection.component';

export const ConnectionTemplate = () => {
    // const [token, setToken] = useState('');

    const handleSignUpClick = () => {
        window.location.href =
            'https://discord.com/oauth2/authorize?client_id=1265107855753740368&response_type=code&redirect_uri=https%3A%2F%2Franni.quest%2Fapi%2Fdiscord%2Foauth&scope=identify+connections';
    };

    const handleConnectionClick = async (e) => {
        e.preventDefault();
        const token = document.getElementById('token').value;
        await ConnectionComponent(token);
        window.location.reload();
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-sm">
                <h2 className="text-2xl font-bold mb-6 text-center">
                    Se Connecter
                </h2>
                <div className="mb-4">
                    <label
                        htmlFor="token"
                        className="block text-sm font-medium text-gray-700 mb-1"
                    >
                        Token
                    </label>
                    <input
                        id="token"
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Entrez votre Token"
                        // onChange={(e) => setToken(e.target.value)}
                    />
                </div>
                <div className="flex justify-between items-center mb-4">
                    <button
                        type="button"
                        className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        onClick={handleConnectionClick}
                    >
                        Connexion
                    </button>
                    <button
                        type="button"
                        className="w-full bg-gray-200 text-gray-700 py-2 px-4 rounded-md shadow-sm hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 ml-2"
                        onClick={handleSignUpClick}
                    >
                        S'inscrire
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConnectionTemplate;
