import { useState } from 'react';
import { isMobile } from 'react-device-detect';

export function CardComponent({ imageUrl, CardRarity, flipped = true }) {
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
        speciale_illustration_rare: 2,
        'radiant rare': 2,
        'rare holo cosmos': 4,
        'trainer gallery rare holo': 3,
    };

    const onMouseMove = (e) => {
        const card = e.currentTarget;
        const box = card.getBoundingClientRect();
        const w = card.clientWidth;
        const h = card.clientHeight;
        let fromTop = e.clientY - box.top;
        let fromLeft = e.clientX - box.left;
        let X = fromLeft / w;
        let Y = fromTop / h;
        let rX = -(X - 0.5) * 26;
        let rY = (Y - 0.5) * 26;
        let bgX = 40 + 20 * X;
        let bgY = 40 + 20 * Y;

        setFromLeft(fromLeft);
        setFromTop(fromTop);
        setX(X);
        setY(Y);
        setRX(rX + 'deg');
        setRY(rY + 'deg');
        setBgX(bgX);
        setBgY(bgY);
        // console.log(X, Y, rX, rY, bgX, bgY);

        const centerX = box.width / 2;
        const centerY = box.height / 2;
        setPointerFromCenter(
            (
                (Math.abs(centerX - fromLeft) / centerX +
                    Math.abs(centerY - fromTop) / centerY) /
                2
            ).toFixed(2)
        );
        setTransition('');
    };

    const onMouseLeave = () => {
        setTimeout(() => {
            setFromLeft(0);
            setFromTop(0);
            setX('0%');
            setY('0%');
            setRX('0deg');
            setRY('0deg');
            setBgX('0%');
            setBgY('0%');
            setPointerFromCenter('0');
            setTransition('transform 0.4s ease-out');
        }, 1000);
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
            className={` ${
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
        >
            <div className="card__3d">
                <div
                    className={`card card__rotate relative x ${
                        isFlipped ? 'card__flip__rotate' : ''
                    }  relative rounded-xl`}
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
                    data-rarity={CardRarity}
                    data-series="scarlet_purple"
                >
                    <div className="card__front__rotate">
                        <div className="card__image">
                            <img src={imageUrl} alt="front" />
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
