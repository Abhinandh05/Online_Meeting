
"use client"
import React, { useEffect, useState } from 'react'

const useCurrentTime = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const updateTime = () => setTime(new Date());
        const intervalId = setInterval(updateTime, 1000);
        return () => clearInterval(intervalId);
    }, []);

    return time;
};

const TimeDisplay = () => {
    const currentTime = useCurrentTime();

    const timeString = currentTime.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    });

    const getGreeting = () => {
        const hour = currentTime.getHours();
        if (hour < 12) return 'Good Morning 🌇';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    const dateString = currentTime.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });

    return (
        <div className='flex flex-col gap-2'>
            <h1 className='text-4xl font-extrabold lg:text-7xl'>
                {timeString}
            </h1>
            <p className='text-lg font-medium text-sky-1 lg:text-2xl'>{dateString}</p>
            <p className='text-lg font-medium text-sky-2 lg:text-2xl'>{getGreeting()}</p>
        </div>
    );
};

export default TimeDisplay;