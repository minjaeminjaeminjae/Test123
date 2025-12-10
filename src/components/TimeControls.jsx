import { RotateCcw, Play, Pause } from 'lucide-react';

export function TimeControls({ referenceTime, updateReferenceTime, isLive, setLive }) {
    // Convert current reference time to minutes for the slider (0-1440)
    const totalMinutes = referenceTime.getHours() * 60 + referenceTime.getMinutes();

    const handleSliderChange = (e) => {
        const newMinutes = parseInt(e.target.value);
        const newDate = new Date(referenceTime);
        newDate.setHours(Math.floor(newMinutes / 60));
        newDate.setMinutes(newMinutes % 60);
        updateReferenceTime(newDate);
    };

    return (
        <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.1rem', fontWeight: '600' }}>Time Travel</h2>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    {!isLive ? (
                        <button
                            onClick={setLive}
                            style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(56, 189, 248, 0.2)', color: 'var(--accent-color)', border: 'none', padding: '6px 12px', borderRadius: '20px', cursor: 'pointer', fontWeight: '600', fontSize: '0.9rem' }}
                        >
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'currentColor', boxShadow: '0 0 8px currentColor' }}></div>
                            Return to Now
                        </button>
                    ) : (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e' }}></div>
                            Live
                        </div>
                    )}
                </div>
            </div>

            <input
                type="range"
                min="0"
                max="1439"
                value={totalMinutes}
                onChange={handleSliderChange}
                style={{ width: '100%', cursor: 'pointer', accentColor: 'var(--accent-color)', height: '6px', borderRadius: '3px', background: 'var(--glass-border)', appearance: 'none' }}
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', marginTop: '0.5rem', fontSize: '0.8rem' }}>
                <span>00:00</span>
                <span>12:00</span>
                <span>23:59</span>
            </div>
        </div>
    );
}
