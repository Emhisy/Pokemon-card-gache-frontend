import { useEffect, useState } from 'react';
import { LoadingComponent } from '../';
import { getLadder } from '../../util';
import { UserCardComponent } from '../card/user_card.component';

const LadderComponent = () => {
    const [ladder, setLadder] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadInformation = async () => {
            setLadder(await getLadder());
            setIsLoading(false);
        };
        loadInformation();
    }, []);

    if (isLoading) {
        return <LoadingComponent />;
    }

    return (
        <>
            <div className="flex justify-center items-center min-h-screen ">
                <div className="flex flex-wrap gap-6 justify-center">
                    {ladder.map((card, index) => (
                        <UserCardComponent key={index} card={card} />
                    ))}
                </div>
            </div>
        </>
    );
};
export { LadderComponent };
