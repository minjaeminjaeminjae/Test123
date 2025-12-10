import { format } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import { X, Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

export function ClockCard({ city, zone, referenceTime, onDelete, isHome }) {
    const zonedTime = toZonedTime(referenceTime, zone);
    const hour = zonedTime.getHours();
    const isNight = hour < 6 || hour > 18;

    // Calculate relative day (Yesterday, Today, Tomorrow)
    const homeTime = new Date(referenceTime); // Assuming reference is "Home" roughly, or specific comparison needed
    const dayDiff = zonedTime.getDate() - homeTime.getDate();
    let dayLabel = '';
    if (dayDiff === 1 || dayDiff < -20) dayLabel = '+1 Day'; // Simplified logic, robust would compare midnight timestamps
    if (dayDiff === -1 || dayDiff > 20) dayLabel = '-1 Day';

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="glass-card"
            style={{ padding: '1.5rem', position: 'relative', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--text-primary)' }}>{city}</h3>
                {!isHome && (
                    <button
                        onClick={onDelete}
                        style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '4px' }}
                    >
                        <X size={16} />
                    </button>
                )}
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--text-primary)', fontVariantNumeric: 'tabular-nums' }}>
                    {format(zonedTime, 'HH:mm')}
                </span>
                <span style={{ color: 'var(--text-secondary)' }}>
                    {format(zonedTime, 'a')}
                </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {dayLabel || 'Today'} • {format(zonedTime, 'MMM d, EEE')}
                </span>
                <div style={{ color: isNight ? '#94a3b8' : '#fbbf24' }}>
                    {isNight ? <Moon size={18} /> : <Sun size={18} />}
                </div>
            </div>
        </motion.div>
    );
}
