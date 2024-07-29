import { useState } from 'react';
import { isMobile } from 'react-device-detect';

export function CardComponent({ card, flipped = true }) {
    // const [fromCenter, setFromCenter] = useState(0);
    const [fromTop, setFromTop] = useState(0);
    const [fromLeft, setFromLeft] = useState(0);
    const [x, setX] = useState('0%');
    const [y, setY] = useState('0%');
    const [bgX, setBgX] = useState('0%');
    const [bgY, setBgY] = useState('0%');
    const [rX, setRX] = useState('0deg');
    const [rY, setRY] = useState('0deg');
    const [pointerFromCenter, setPointerFromCenter] = useState('0');
    const [transition, setTransition] = useState('transform 0.4s ease-out');
    // const [transform, setTransform] = useState(`rotateX(0deg) rotateY(0deg)`);

    const cardRarityOpacity = {
        common: 1,
        uncommon: 2,
        rare: 2,
        double_rare: 2,
        illustration_rare: 2,
        hyper_rare: 5,
        ultra_rare: 2,
        special_illustration_rare: 2,
        'radiant rare': 2,
        'rare holo cosmos': 4,
        'trainer gallery rare holo': 3,
    };

    const onMouseMove = (e) => {
        setTransition('');
    };

    const onMouseLeave = () => {
        setTimeout(() => {}, 1000);
    };

    const [isFlipped, setIsFlipped] = useState(isMobile ? false : flipped);

    const [isClicked, setIsClicked] = useState(false);

    const handleCardHover = (e) => {
        if (isFlipped && !isMobile) {
            setIsFlipped(false);
        }
    };

    const handleCardClick = () => {
        if (!isMobile) {
            setIsClicked(!isClicked);
        }
    };

    return (
        <div
            className={`card  ${
                isClicked
                    ? 'fixed inset-0 flex items-center justify-center z-50'
                    : ''
            }`}
            style={{
                '--x': x,
                '--y': y,
                '--r-x': rX,
                '--r-y': rY,
                '--bg-x': x,
                '--bg-y': y,
                '--pointer-from-top': fromTop,
                '--pointer-from-left': fromLeft,
                '--pointer-from-center': pointerFromCenter,
            }}
            data-rarity={card.rarityEffect}
            data-effect={card.effect}
            data-series={card.series}
        >
            <div className="">
                <div
                    className={`card__rotate relative rounded-xl ${
                        isFlipped ? 'card__flip__rotate' : ''
                    }  `}
                    style={{
                        width: isClicked ? '' : 300,
                        transform: isClicked ? 'scale(0.8)' : '',
                        transition:
                            'transform 0.5s ease, width 0.5s ease, height 0.5s ease',
                    }}
                    onClick={handleCardClick}
                    onMouseEnter={handleCardHover}
                    onMouseMove={onMouseMove}
                    onMouseLeave={onMouseLeave}
                >
                    <div className="card__front__rotate">
                        <div className="card__image">
                            <img src={card.image} alt="front" />
                        </div>
                        <div className="card__layer1 absolute rounded-xl top-0 left-0 w-full h-full pointer-events-none"></div>
                        <div className="card__layer2 absolute rounded-xl top-0 left-0 w-full h-full pointer-events-none"></div>
                        <div className="card_rarity_shine absolute rounded-xl top-0 left-0 w-full h-full pointer-events-none"></div>
                    </div>

                    <div className="card__back__rotate absolute top-0 left-0 w-full h-full">
                        <div className="card__back__image">
                            <img src="./img/backside.png" alt="back" />
                        </div>
                        <div className="card__back__shine rounded-xl"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
