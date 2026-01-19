import { useEffect, useState } from 'react';
import { getHeroes } from '../services/api';
import HeroCard from '../components/HeroCard';
import { Search } from 'lucide-react';
import './Heroes.css';

function Heroes() {
    const [heroes, setHeroes] = useState([]);
    const [filteredHeroes, setFilteredHeroes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [roleFilter, setRoleFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        async function loadData() {
            try {
                const data = await getHeroes();
                setHeroes(data);
                setFilteredHeroes(data);
            } catch (err) {
                setError('Failed to load heroes. The API might be down.');
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    useEffect(() => {
        let result = heroes;

        if (roleFilter !== 'all') {
            result = result.filter(h => h.role === roleFilter);
        }

        if (searchTerm) {
            result = result.filter(h => h.name.toLowerCase().includes(searchTerm.toLowerCase()));
        }

        setFilteredHeroes(result);
    }, [roleFilter, searchTerm, heroes]);

    const roles = ['all', 'tank', 'damage', 'support'];

    if (loading) return <div className="loading-state">Initializing Overwatch Database...</div>;
    if (error) return <div className="error-state">{error}</div>;

    return (
        <div className="heroes-page">
            <div className="page-header">
                <h1 className="page-title">Heroes</h1>

                <div className="filters">
                    <div className="role-filters">
                        {roles.map(role => (
                            <button
                                key={role}
                                className={`filter-btn ${roleFilter === role ? 'active' : ''}`}
                                onClick={() => setRoleFilter(role)}
                            >
                                {role.toUpperCase()}
                            </button>
                        ))}
                    </div>

                    <div className="search-box-small">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Search hero..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="heroes-grid">
                {filteredHeroes.map(hero => (
                    <HeroCard key={hero.key} hero={hero} />
                ))}
            </div>
        </div>
    );
}

export default Heroes;
