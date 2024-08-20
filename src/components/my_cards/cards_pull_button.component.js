import { ButtonComponent } from '../global/button.component';

export const CardsPullButtonComponent = ({ onClick }) => {
  return (
    <div className="main-w mx-auto flex flex-col items-center justify-center">
      <img
        src={`/img/banner/${localStorage.getItem('setId')}.jpg`}
        alt="summon"
      />
      <ButtonComponent onClick={onClick} label="Ouverture Booster" />
    </div>
  );
};
