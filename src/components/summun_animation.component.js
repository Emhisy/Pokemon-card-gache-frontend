import React, { useState, useRef, useEffect } from 'react';

export const SummonAnimationComponent = ({ status, isShiny }) => {
    const [isVisible, setIsVisible] = useState(true);
    const [source, setSource] = useState('/video/summon_commun.mp4');
    const videoRef = useRef(null);

    useEffect(() => {
        switch (`${isShiny ? 'shiny' : ''} ${status}`) {
            case ' legendary':
                setSource('/video/summon_legendary.mp4');
                break;
            case ' fabulous':
                setSource('/video/summon_fabulous.mp4');
                break;
            case 'shiny legendary':
                setSource('/video/summon_legendary_shiny.mp4');
                break;
            case 'shiny fabulous':
                setSource('/video/summon_fabulous_shiny.mp4');
                break;
            case 'shiny commun':
                setSource('/video/summon_commun_shiny.mp4');
                break;
            default:
                break;
        }

        return () => {
            if (videoRef.current) {
                videoRef.current.removeEventListener('ended', handleVideoEnded);
            }
        };
    }, []);

    const handleVideoEnded = () => {
        setIsVisible(false);
    };

    return (
        <>
            {isVisible && (
                <div className="video-container">
                    <video
                        ref={videoRef}
                        autoPlay
                        muted
                        onEnded={handleVideoEnded}
                        className="video-player"
                    >
                        <source src={source} type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                </div>
            )}
        </>
    );
};
