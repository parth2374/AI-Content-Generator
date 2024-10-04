// components/VideoBackground.js
import React from 'react';

const VideoBackground = () => {
    return (
        <video
            autoPlay
            loop
            muted
            className='absolute top-0 left-0 w-full h-full object-cover'
            style={{ zIndex: -1 }} // Ensure it stays in the background
        >
            <source src='/gradient.mp4' type='video/mp4' />
            Your browser does not support the video tag.
        </video>
    );
};

export default VideoBackground;
