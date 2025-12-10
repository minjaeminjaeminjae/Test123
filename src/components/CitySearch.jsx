import { useState, useMemo } from 'react';
import { X, Search, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function CitySearch({ isOpen, onClose, onAdd }) {
    const [query, setQuery] = useState('');

    // Get all supported timezones
    const allZones = useMemo(() => {
        try {
            return Intl.supportedValuesOf('timeZone').map(zone => {
                const parts = zone.split('/');
                const city = parts[parts.length - 1].replace(/_/g, ' ');
                // Filter out non-city zones roughly (Antarctica, Etc, etc if wanted, but keeping simple for now)
                return { zone, city, region: parts[0] };
            });
        } catch (e) {
            return [];
        }
    }, []);

    const filteredZones = useMemo(() => {
        if (!query) return allZones.slice(0, 20); // Top 20 default
        const lowerQuery = query.toLowerCase();
        return allZones.filter(z =>
            z.city.toLowerCase().includes(lowerQuery) ||
            z.zone.toLowerCase().includes(lowerQuery)
        ).slice(0, 50);
    }, [allZones, query]);

    return (
        <AnimatePresence>
            {isOpen && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
                    />

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="glass-panel"
                        style={{ width: '100%', maxWidth: '500px', maxHeight: '80vh', display: 'flex', flexDirection: 'column', position: 'relative', background: '#1e293b', border: '1px solid var(--glass-border)' }}
                    >
                        <div style={{ padding: '1rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Search size={20} style={{ color: 'var(--text-secondary)' }} />
                            <input
                                autoFocus
                                type="text"
                                placeholder="Search city or timezone..."
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', fontSize: '1.1rem', width: '100%', outline: 'none' }}
                            />
                            <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                                <X size={20} />
                            </button>
                        </div>

                        <div style={{ overflowY: 'auto', padding: '0.5rem' }}>
                            {filteredZones.map((item) => (
                                <button
                                    key={item.zone}
                                    onClick={() => {
                                        onAdd(item);
                                        onClose();
                                    }}
                                    style={{ width: '100%', display: 'flex', justifyContent: 'space-between', padding: '12px', background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', textAlign: 'left', borderRadius: '8px', transition: 'background 0.2s' }}
                                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                                >
                                    <span style={{ fontWeight: '500' }}>{item.city}</span>
                                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{item.region}</span>
                                </button>
                            ))}
                            {filteredZones.length === 0 && (
                                <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                    No cities found
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
