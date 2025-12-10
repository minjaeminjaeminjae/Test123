import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useWorldTime } from './hooks/useWorldTime';
import { ClockCard } from './components/ClockCard';
import { TimeControls } from './components/TimeControls';
import { CitySearch } from './components/CitySearch';
import { AnimatePresence } from 'framer-motion';

function App() {
  const {
    referenceTime,
    zones,
    updateReferenceTime,
    isLive,
    setLive,
    addZone,
    removeZone
  } = useWorldTime();

  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
      <header style={{ marginBottom: '3rem', textAlign: 'center', position: 'relative' }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '0.5rem', background: 'linear-gradient(135deg, #fff 0%, #94a3b8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-0.05em' }}>
          World Time
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>
          Sync your world.
        </p>
      </header>

      <main style={{ maxWidth: '800px', margin: '0 auto' }}>
        <TimeControls
          referenceTime={referenceTime}
          updateReferenceTime={updateReferenceTime}
          isLive={isLive}
          setLive={setLive}
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <AnimatePresence mode='popLayout'>
            {zones.map((item) => (
              <ClockCard
                key={item.zone}
                city={item.city || item.label}
                zone={item.zone}
                referenceTime={referenceTime}
                onDelete={() => removeZone(item.zone)}
                isHome={zones.indexOf(item) === 0}
              />
            ))}

            <button
              onClick={() => setIsSearchOpen(true)}
              className="glass-card"
              style={{ minHeight: '160px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderStyle: 'dashed', cursor: 'pointer', color: 'var(--text-secondary)', gap: '12px' }}
            >
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--glass-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Plus size={24} />
              </div>
              <span>Add City</span>
            </button>
          </AnimatePresence>
        </div>
      </main>

      <CitySearch
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onAdd={(data) => addZone({ city: data.city, zone: data.zone, label: data.city })}
      />
    </div>
  )
}

export default App
