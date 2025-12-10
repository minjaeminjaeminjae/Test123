import { useState, useEffect, useCallback } from 'react';
import { toZonedTime, format } from 'date-fns-tz';

const INITIAL_ZONES = [
    { city: 'Seoul', zone: 'Asia/Seoul', label: 'Home' },
    { city: 'New York', zone: 'America/New_York', label: 'Work' },
    { city: 'London', zone: 'Europe/London', label: 'Team' },
];

export function useWorldTime() {
    // The master reference time (default to current local time)
    const [referenceTime, setReferenceTime] = useState(new Date());

    // Is the clock running in real-time?
    const [isLive, setIsLive] = useState(true);

    // Selected timezones
    const [zones, setZones] = useState(INITIAL_ZONES);

    // Update time every second if live
    useEffect(() => {
        let interval;
        if (isLive) {
            interval = setInterval(() => {
                setReferenceTime(new Date());
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isLive]);

    // Manually update time (pauses live mode)
    const updateReferenceTime = useCallback((newDate) => {
        setIsLive(false);
        setReferenceTime(newDate);
    }, []);

    // Return to live mode
    const setLive = useCallback(() => {
        setIsLive(true);
        setReferenceTime(new Date());
    }, []);

    const addZone = useCallback((cityData) => {
        setZones(prev => {
            if (prev.find(z => z.zone === cityData.zone)) return prev;
            return [...prev, cityData];
        });
    }, []);

    const removeZone = useCallback((zoneId) => {
        setZones(prev => prev.filter(z => z.zone !== zoneId));
    }, []);

    // Helper to format time for a specific zone based on referenceTime
    const getTimeInZone = useCallback((zone) => {
        return toZonedTime(referenceTime, zone);
    }, [referenceTime]);

    return {
        referenceTime,
        isLive,
        zones,
        updateReferenceTime,
        setLive,
        addZone,
        removeZone,
        getTimeInZone
    };
}
