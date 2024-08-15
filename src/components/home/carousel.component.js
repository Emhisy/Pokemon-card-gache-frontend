import { useState } from 'react';
import { TimerComponent } from '../global/timer.component';
import { CardsPullButtonComponent } from '../my_cards/cards_pull_button.component';
import { SummonPokemonButtonComponent } from '../my_pokemons/summon_pokemon_button.component';

export const CarouselComponent = ({
    handlePullClick,
    handleSummonClick,
    setHeader,
}) => {
    const [current, setCurrent] = useState(0);

    const summonTimer = parseInt(localStorage.getItem('summonTimer'));
    const lastTimeSummon = parseInt(localStorage.getItem('lastTimeSummon'), 10);
    const isTooSoonToSummon =
        summonTimer >= Math.floor(Date.now() / 1000) - lastTimeSummon;

    const pullTimer = parseInt(localStorage.getItem('pullTimer'));
    const lastTimePull = parseInt(localStorage.getItem('lastTimePull'), 10);
    const isTooSoonToPull =
        pullTimer >= Math.floor(Date.now() / 1000) - lastTimePull;

    const tabs = [
        {
            id: 'tabs-home',
            label: 'Booster',
            content: !isTooSoonToPull ? (
                <CardsPullButtonComponent
                    onClick={handlePullClick}
                    setHeader={setHeader}
                />
            ) : (
                <TimerComponent endTimestamp={lastTimePull + pullTimer} />
            ),
        },
        {
            id: 'tabs-profile',
            label: 'Pokémon',
            content: !isTooSoonToSummon ? (
                <SummonPokemonButtonComponent onClick={handleSummonClick} />
            ) : (
                <TimerComponent endTimestamp={lastTimeSummon + summonTimer} />
            ),
        },
    ];

    return (
        <div className=" mx-auto sm:pt-20 sm:mt-0 mt-4 main-w ">
            <div className="mb-5 flex flex-row">
                {tabs.map((tab, index) => (
                    <div
                        key={tab.id}
                        className={`mx-2 rounded-lg px-7 py-4 text-xs font-medium uppercase cursor-pointer ${
                            current === index ? 'bg-blue-300' : 'bg-white'
                        } `}
                        aria-selected={current === index}
                        onClick={() => setCurrent(index)}
                    >
                        {tab.label}
                    </div>
                ))}
            </div>

            <div>
                {tabs.map((tab, index) => (
                    <div
                        key={tab.id}
                        className={`hidden ${
                            current === index
                                ? 'data-[twe-tab-active]:block'
                                : ''
                        }`}
                        data-twe-tab-active={current === index}
                    >
                        {tab.content}
                    </div>
                ))}
            </div>
        </div>
    );
};
