import React, { useState, useRef, useEffect } from 'react';

export const SummonAnimationComponent = () => {
    const [isVisible, setIsVisible] = useState(true);
    const videoRef = useRef(null);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.addEventListener('ended', handleVideoEnded);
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
                        <source src="/video/summon.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                </div>
            )}
        </>
    );
};
