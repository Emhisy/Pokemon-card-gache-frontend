import { useState } from 'react';
import { ButtonComponent } from '../global/button.component';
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
      icon: (
        <img
          src={`/img/icon/${localStorage.getItem('setId')}.png`}
          alt="Booster"
          className="w-24 -mt-5"
        />
      ),
      content: !isTooSoonToPull ? (
        <CardsPullButtonComponent onClick={handlePullClick} />
      ) : (
        <div>
          <ButtonComponent
            onClick={() => setHeader('cards_set')}
            label={'voir le set'}
          />
          <TimerComponent endTimestamp={lastTimePull + pullTimer} />
        </div>
      ),
    },
    {
      id: 'tabs-profile',
      icon: (
        <img src="/img/icon/pokemon.png" alt="Booster" className="w-16 -mt-6" />
      ),
      content: !isTooSoonToSummon ? (
        <SummonPokemonButtonComponent onClick={handleSummonClick} />
      ) : (
        <TimerComponent endTimestamp={lastTimeSummon + summonTimer} />
      ),
    },
  ];

  return (
    <div className="mx-auto sm:pt-24 sm:mt-0 mt-12 main-w ">
      <div className="mb-5 flex flex-row mx-auto justify-center">
        {tabs.map((tab, index) => (
          <div
            key={tab.id}
            className={`mx-2 rounded-lg px-7 text-xs font-medium uppercase cursor-pointer h-10 ${
              current === index ? 'bg-yellow-100' : 'bg-white'
            } `}
            aria-selected={current === index}
            onClick={() => setCurrent(index)}
          >
            {tab.icon}
          </div>
        ))}
      </div>

      <div>
        {tabs.map((tab, index) => (
          <div
            key={tab.id}
            className={`hidden ${
              current === index ? 'data-[twe-tab-active]:block' : ''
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
