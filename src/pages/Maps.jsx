import { useEffect, useState } from 'react';
import { getMaps } from '../services/api'; // We'll implement this next
import './Maps.css';
import { Map, MapPin, Grid, Layers, Search } from 'lucide-react';
import classNames from 'classnames';

function Maps() {
    const [maps, setMaps] = useState([]);
    const [filteredMaps, setFilteredMaps] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterMode, setFilterMode] = useState('all'); // all, escort, hybrid, etc.
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        async function loadMaps() {
            setLoading(true);
            try {
                const data = await getMaps();
                setMaps(data);
                setFilteredMaps(data);
            } catch (err) {
                console.error("Failed to load maps", err);
            } finally {
                setLoading(false);
            }
        }
        loadMaps();
    }, []);

    useEffect(() => {
        let results = maps;

        if (filterMode !== 'all') {
            results = results.filter(m => m.gamemodes.includes(filterMode));
        }

        if (searchTerm) {
            results = results.filter(m => m.name.toLowerCase().includes(searchTerm.toLowerCase()));
        }

        setFilteredMaps(results);
    }, [maps, filterMode, searchTerm]);

    const gamemodes = ['escort', 'hybrid', 'push', 'control', 'flashpoint', 'clash'];

    if (loading) return (
        <div className="maps-loading">
            <div className="loader-glitch" data-text="LOADING MAP DATA...">LOADING MAP DATA...</div>
        </div>
    );

    return (
        <div className="maps-page">
            <div className="maps-header">
                <h1 className="glitch-text" data-text="MAP DATABASE">MAP DATABASE</h1>
                <p className="subtitle">TACTICAL BLUEPRINTS & LOCATIONS</p>

                <div className="maps-controls skew-box">
                    <div className="search-wrapper">
                        <Search className="search-icon" size={20} />
                        <input
                            type="text"
                            placeholder="SEARCH LOCATION..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="mode-filters">
                        <button
                            className={classNames('filter-btn', { active: filterMode === 'all' })}
                            onClick={() => setFilterMode('all')}
                        >
                            ALL
                        </button>
                        {gamemodes.map(mode => (
                            <button
                                key={mode}
                                className={classNames('filter-btn', { active: filterMode === mode })}
                                onClick={() => setFilterMode(mode)}
                            >
                                {mode.toUpperCase()}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="maps-grid">
                {filteredMaps.map(map => (
                    <div key={map.name} className="map-card">
                        <div className="map-image-container">
                            <img src={map.screenshot} alt={map.name} className="map-image" />
                            <div className="map-overlay"></div>
                            <div className="blueprint-lines"></div>
                        </div>
                        <div className="map-info">
                            <h3 className="map-name">{map.name}</h3>
                            <div className="map-meta">
                                <span className="meta-item"><MapPin size={14} /> {map.location}</span>
                                <span className="meta-item"><Grid size={14} /> {map.gamemodes.join(' / ').toUpperCase()}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Maps;
