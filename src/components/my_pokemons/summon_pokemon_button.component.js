import { ButtonComponent } from '../global/button.component';

export const SummonPokemonButtonComponent = ({ onClick }) => {
  return (
    <div className="main-w mr-0 flex flex-col">
      <img
        src={`/img/banner/banner-${Math.floor(Math.random() * 4) + 1}.gif`}
        alt="summon"
        className="max-w-[1240px] w-full  h-auto mx-auto"
      />

      <ButtonComponent onClick={onClick} label="Invocation" />
    </div>
  );
};
