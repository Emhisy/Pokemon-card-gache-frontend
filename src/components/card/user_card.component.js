import { CardComponent } from './card.component';

export const UserCardComponent = ({ index, card }) => {
    return (
        <div key={index}>
            {!card.pseudo ? (
                <div className="py-2 mb-12 h-11"></div>
            ) : (
                <div
                    className="mb-12 py-2 px-6 bg-white text-xl text-gray-800 font-bold rounded border-b-2 border-green-500  shadow-md items-center font-space-mono"
                    id="username"
                >
                    {card.pseudo.substr(0, 15)}
                </div>
            )}
            <CardComponent card={card} flipped={false} />
        </div>
    );
};
