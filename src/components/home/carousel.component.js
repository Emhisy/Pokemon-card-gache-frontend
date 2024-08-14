import { useState } from 'react';
import { TimerComponent } from '../global/timer.component';
import { CardsPullButtonComponent } from '../my_cards/cards_pull_button.component';
import { SummonPokemonButtonComponent } from '../my_pokemons/summon_pokemon_button.component';

export const CarouselComponent = ({ handlePullClick, handleSummonClick }) => {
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
                <CardsPullButtonComponent onClick={handlePullClick} />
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
        <>
            <ul
                className="mb-5 flex list-none flex-row flex-wrap border-b-0 ps-0 pt-20"
                role="tablist"
            >
                {tabs.map((tab, index) => (
                    <li role="presentation" key={tab.id}>
                        <div
                            className={`my-2 mx-2 rounded-lg px-7 pb-3.5 pt-4 text-xs font-medium uppercase cursor-pointer bg-white ${
                                current === index ? 'bg-blue-300' : ''
                            } `}
                            aria-selected={current === index}
                            onClick={() => setCurrent(index)}
                        >
                            {tab.label}
                        </div>
                    </li>
                ))}
            </ul>

            <div className="mb-6">
                {tabs.map((tab, index) => (
                    <div
                        key={tab.id}
                        className={`hidden opacity-0 transition-opacity duration-150 ease-linear ${
                            current === index
                                ? 'data-[twe-tab-active]:block opacity-100'
                                : ''
                        }`}
                        id={tab.id}
                        role="tabpanel"
                        aria-labelledby={`${tab.id}-tab`}
                        data-twe-tab-active={current === index}
                    >
                        <div className="">{tab.content}</div>
                    </div>
                ))}
            </div>
        </>
    );
};
