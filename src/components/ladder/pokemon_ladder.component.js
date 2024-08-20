import { useEffect, useState } from 'react';
import { getPokemonLadderUtil } from '../../util/pokemon.util';
import { LoadingComponent } from '../global/loading.component';
import { PokemonComponent } from '../my_pokemons/pokemon.component';

const PokemonLadderComponent = () => {
  const [ladder, setLadder] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadInformation = async () => {
      setLadder(await getPokemonLadderUtil());
      setIsLoading(false);
    };
    loadInformation();
  }, []);

  if (isLoading) {
    return <LoadingComponent />;
  }

  return (
    <>
      <div className="mx-auto main-w sm:py-20 pb-28 pt-3">
        <div className="flex flex-col gap-y-20 flex-wrap justify-around items-center py-2 md:py-14">
          {Object.keys(ladder).map((user) => {
            return (
              <div className="bg-white w-full rounded-2xl">
                <div
                  className={`mb-4 px-4 w-fit bg-white text-lg text-gray-800 font-bold rounded shadow-md font-mono`}
                  id="username"
                >
                  {user}
                </div>
                <div className="flex flex-row gap-y-20 flex-wrap justify-around items-center py-2 md:py-14 rounded-2xl">
                  {ladder[user].map((pokemon) => (
                    <PokemonComponent pokemon={pokemon} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export { PokemonLadderComponent };
